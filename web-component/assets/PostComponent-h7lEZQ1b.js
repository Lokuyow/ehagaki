import { $a as e, $l as t, $r as n, $t as r, Ac as i, Ai as a, Bl as o, Bs as s, Cc as c, Ds as l, Dt as u, Fc as d, Fr as f, G as p, Gl as m, Gr as h, Ha as g, Ic as _, Ir as ee, Is as v, J as y, Jl as b, Jr as x, K as S, L as C, Lc as te, Mc as w, Mi as T, Mr as ne, Ms as re, Nc as ie, Ni as ae, Nr as oe, Oi as se, Pc as ce, Pr as le, Q as E, Ql as ue, R as de, Rc as et, Rs as tt, So as D, Sr as O, Tr as nt, Ul as rt, Ur as it, Va as k, W as at, Wr as ot, X as st, Xi as A, Yc as ct, Yl as lt, Z as j, Zi as ut, Zl as dt, _a as en, _i as tn, _r as nn, ac as rn, ai as an, al as on, an as sn, as as cn, br as ln, cc as un, cn as dn, cs as er, d as tr, di as nr, dr as M, ea as N, el as rr, en as ir, f as ar, fr as or, gc as sr, gi as cr, gr as lr, hc as ur, hi as dr, hl as ei, hr as ti, i as ni, ic as ri, ii, il as ai, in as oi, is as si, jc as ci, ji as li, jr as ui, js as di, kc as ea, ki as ta, lc as na, li as ra, ll as ia, ln as aa, lr as oa, ls as sa, ma as ca, mc as la, mi as ua, mr as da, na as P, ni as eo, nl as to, nn as no, oc as ro, oi as io, ot as ao, pi as oo, pl as so, pr as co, qr as lo, r as uo, ri as es, sa as ts, sc as ns, si as rs, sn as is, so as as, ti as os, tn as ss, uc as cs, ui as ls, ul as us, ur as F, vc as ds, vi as ec, vr as tc, wr as nc, xr as rc, yr as ic, z as ac, zc as I, zl as oc, zs as sc } from "./App-B3jIg9zH.js";
import { $ as L, At as cc, D as lc, E as uc, F as dc, It as el, J as R, K as z, M as tl, Nt as B, O as nl, Q as rl, U as il, V, _t as al, et as H, f as ol, gt as U, ht as sl, it as W, j as cl, kt as ll, lt as ul, mt as dl, n as eu, o as tu, ot as nu, pt as G, q as ru, r as iu, s as au, t as ou, ut as K, wt as q, x as J, xt as Y, yt as X } from "./index-client-B10c4WQM.js";
import { t as su } from "./nostrHexUtils-BhxhwxcH.js";
import { n as Z } from "./relayConfigUtils-BsaTexZJ.js";
import { n as cu } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { a as lu } from "./esm-BEXCbRCR.js";
var uu = class {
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
}, du = 3e3, ed = 3e4;
function td(e) {
	return JSON.stringify({
		reply: e.reply?.eventId ?? null,
		quotes: e.quotes.map((e) => e.eventId)
	});
}
function nd() {
	return {
		authorWrite: !1,
		additional: !1,
		recipients: /* @__PURE__ */ new Set()
	};
}
function rd(e, t, n = !1, r = !1) {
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
var id = class {
	deps;
	rxNostr = null;
	eventSender = null;
	activeNip65Operations = /* @__PURE__ */ new Set();
	operationGeneration = 0;
	constructor(e, t = {}) {
		this.deps = t, e && this.setRxNostr(e), this.deps.console = t.console || (typeof window < "u" ? window.console : {}), this.deps.authStateStore = t.authStateStore || ai, this.deps.hashtagStore = t.hashtagStore || d, this.deps.mediaFreePlacementStore = t.mediaFreePlacementStore || i, this.deps.mediaGalleryStore = t.mediaGalleryStore || I, this.deps.contentWarningStore = t.contentWarningStore || ie, this.deps.contentWarningReasonStore = t.contentWarningReasonStore || w, this.deps.keyManager = t.keyManager || ds, this.deps.createImetaTagFn = t.createImetaTagFn || ln, this.deps.settingsStore = t.settingsStore || ea, this.deps.writeRelaysStore = t.writeRelaysStore || rr, this.deps.replyQuoteState = t.replyQuoteState || S, this.deps.getClientTagFn = t.getClientTagFn || (() => sr(this.deps.settingsStore?.clientTagEnabled ?? !0)), this.deps.seckeySignerFn = t.seckeySignerFn || oc, this.deps.extractContentWithImagesFn = t.extractContentWithImagesFn, this.deps.extractContentWithEmojiTagsFn = t.extractContentWithEmojiTagsFn || (t.extractContentWithImagesFn ? (e) => ({
			content: t.extractContentWithImagesFn(e),
			emojiTags: []
		}) : tn), this.deps.extractImageBlurhashMapFn = t.extractImageBlurhashMapFn || rc, this.deps.resetEditorStateFn = t.resetEditorStateFn || co, this.deps.resetPostStatusFn = t.resetPostStatusFn || da, this.deps.notificationPort = t.iframeMessageService || t.notificationPort || P, this.deps.iframeMessageService = this.deps.notificationPort, this.deps.hashtagPinStore = t.hashtagPinStore || _, this.deps.saveHashtagsToHistoryFn = t.saveHashtagsToHistoryFn || lo, this.deps.clearReplyQuoteFn = t.clearReplyQuoteFn || p, this.deps.saveSensitivePayloadFn = t.saveSensitivePayloadFn || ((e) => er.putCandidate(e));
	}
	setRxNostr(e) {
		this.eventSender && this.cancelActiveNip65Operations(!0), this.rxNostr = e, this.eventSender = new rn(e, this.deps.console || console);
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
		return td(this.deps.replyQuoteState.value);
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
			...await ri.buildEvent(e.processedContent, e.hashtags, e.tags, e.pubkey, e.imageImetaMap, this.deps.createImetaTagFn, this.deps.getClientTagFn, e.contentWarningEnabled, e.contentWarningReason, e.replyQuoteTags, e.channelContext, e.emojiTags, e.failClosedContentWarning, e.publicationKind),
			pubkey: e.pubkey
		};
	}
	async buildNip22ReplyTags(e, t) {
		return v(e, t);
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
		let t = Z.sanitizeExternalRelayUrls(e.result.acceptedRelays), n = Z.sanitizeExternalRelayUrls([
			...t,
			...e.additionalWriteRelays ?? [],
			...e.writeRelayHintSnapshot
		], { limit: 3 });
		try {
			let r = await ia(us, e.event.pubkey);
			await this.deps.savePostHistoryFn({
				event: e.event,
				attestation: e.attestation,
				acceptedRelays: t,
				relayHints: n
			}), on(e.event.id, e.event.pubkey, e.result, r).catch(() => void 0);
		} catch {
			this.deps.console?.warn?.("post_history_save_failed", {
				stage: "post-history",
				reason: "unexpected"
			});
		}
	}
	captureAuthorWriteRelays() {
		return Object.freeze(Z.sanitizeExternalRelayUrls([...Object.values(this.rxNostr?.getDefaultRelays() ?? {}).filter((e) => e.write).map((e) => e.url), ...this.deps.writeRelaysStore?.value ?? []]));
	}
	async publishSignedEvent(e) {
		let t = ei(e.event);
		return e.isCurrent?.() === !1 || !t || t.event.pubkey !== e.sessionPubkey ? {
			success: !1,
			error: "post_error"
		} : this.publishNip65Event({
			...e,
			event: t.event
		});
	}
	async publishNip65Event(e) {
		let n = !1, r, i, a, o = new Promise((e) => {
			i = e;
		}), s = new Promise((e) => {
			a = e;
		});
		return (async () => {
			let a = this.eventSender, o = this.rxNostr;
			if (!a || !o) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let c = this.deps.authStateStore, l = c.value, d = this.operationGeneration, f = Date.now(), p = f + du, m = f + ed, h = e.authorWriteRelaySnapshot;
			if (to() && h.length === 0) return {
				success: !1,
				fullyDelivered: !1,
				error: "no_write_relays",
				acceptedRelays: [],
				delivery: {
					authorWrite: rd([], /* @__PURE__ */ new Map(), !0),
					taggedUserRead: {},
					additional: []
				}
			};
			let g = Z.sanitizeExternalRelayUrls([...e.additionalWriteRelays ?? []]), _ = Array.from(new Set((e.sensitive?.structureTemplate.tags ?? e.event.tags ?? []).flatMap((e) => {
				if (!Array.isArray(e) || e[0] !== "p") return [];
				let t = e[1];
				return su(t) ? [t] : [];
			}))), ee = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), te = Promise.resolve(), w;
			e.event?.pubkey && ia(us, e.event.pubkey).then((e) => {
				w = e;
			});
			let T, ne, re, ie = !1, ae = /* @__PURE__ */ new Set(), oe = [], se = !0, ce = !0, le = !1, E, ue = !1, de = na(o, [...h, ...g], _.length > 0), et = () => de.update([
				...h,
				...g,
				...ae
			], [...b].filter(([, e]) => e.accepted).map(([e]) => e), se && _.length > 0, h.length === 0 || !se && _.some((e) => y.get(e) !== "found")), tt = new AbortController(), D, O = new Promise((e) => {
				D = e;
			}), nt, rt = new Promise((e) => {
				nt = e;
			}), it = () => {
				ce = !1, se = !1, tt.abort();
				for (let e of ae) {
					let t = b.get(e);
					!t?.accepted && !t?.rejected && b.set(e, {
						...t,
						unconfirmed: !0,
						...le ? {} : { timedOut: !0 }
					});
				}
				ue = !0, et(), de.finish(le), nt();
			}, k = new cs(12e3, (e) => {
				e === "cancelled" && (le = !0), it();
			});
			un(o, k);
			let at = {
				acknowledged: () => n,
				cancel: () => {
					ce && (ce = !1, le = !0, se = !1, D(), k.finish("cancelled"));
				}
			};
			this.activeNip65Operations.add(at);
			let ot = () => {
				if (!ce || ue || ie || Date.now() >= m) return !1;
				let r = c.value;
				return d !== this.operationGeneration || this.rxNostr !== o || this.eventSender !== a || !t(r, l) || !r.isAuthenticated || r.pubkey !== e.sessionPubkey || !n && e.isCurrent?.() === !1 ? (at.cancel(), !1) : !0;
			}, st = (e) => {
				let t = ee.get(e);
				return t || (t = nd(), ee.set(e, t)), t;
			};
			h.forEach((e) => {
				st(e).authorWrite = !0;
			}), g.forEach((e) => {
				st(e).additional = !0;
			});
			let A = (t, a, o = !0, c = b) => {
				if (ue) return;
				o && t.error && (E = t.error);
				let l = new Set(Z.sanitizeExternalRelayUrls(t.acceptedRelays)), u = new Map((t.rejectedRelays ?? []).map((e) => [Z.normalizeExternalRelayUrl(e.relay) ?? e.relay, e])), d = new Set(Z.sanitizeExternalRelayUrls(t.timedOutRelays)), f = new Set(Z.sanitizeExternalRelayUrls(t.authRequiredRelays));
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
				if (c === x) for (let e of a) {
					let t = x.get(e);
					S.has(e) || b.set(e, t?.accepted ? { unconfirmed: !0 } : { ...t }), t?.accepted && ct(e);
				}
				c === b && !n && [...b.values()].some((e) => e.accepted) && (n = !0, r = {
					success: !0,
					eventId: re?.id ?? e.event.id,
					acceptedRelays: [...b].filter(([, e]) => e.accepted).map(([e]) => e),
					deliveryPending: !0,
					deliverySettled: s
				}, i(r)), et();
			}, ct = (t) => {
				let n = e.sensitive;
				if (!n || C.has(t)) return;
				C.add(t), ne ??= t;
				let r = [...x].filter(([, e]) => e.accepted).map(([e]) => e), i = te.then(async () => {
					try {
						await this.deps.saveSensitivePayloadFn?.({
							event: e.event,
							attestation: n.payloadAttestation,
							acceptedRelays: r,
							relayHints: [...ee.keys()],
							...typeof w == "number" ? { localWriteScope: {
								ownerPubkeyHex: e.event.pubkey,
								expectedRevision: w,
								isActive: () => ot()
							} } : {}
						});
					} catch {
						this.deps.console?.warn?.("sensitive_payload_cache_save_failed", {
							stage: "payload-publish",
							reason: "storage"
						});
					}
				});
				te = i, T ??= i.then(async () => {
					if (!ot()) return null;
					try {
						let e = await n.signStructure(ne);
						return ot() ? (re = e, e) : null;
					} catch {
						return ie = !0, E = "post_error", null;
					}
				});
				let o = (async () => {
					if (await i, !ot()) return;
					let e = await T;
					if (!e || !ot() || S.has(t)) return;
					S.add(t), b.set(t, { unconfirmed: !0 });
					let n = await a.sendEvent(e, {
						targetRelays: [t],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: m,
						settleSignal: tt.signal,
						operation: k,
						onProgress: (e) => A(e, [t], !1)
					});
					A(n, [t]);
				})().catch(() => {
					E = "post_network_error";
				});
				oe.push(o);
			}, lt = (t) => {
				for (let n of Z.sanitizeExternalRelayUrls(t)) {
					if (!ot() || ae.has(n)) continue;
					ae.add(n), et();
					let t = a.sendEvent(e.event, {
						targetRelays: [n],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: m,
						settleSignal: tt.signal,
						operation: k,
						onProgress: (e) => A(e, [n], !1, x)
					}).then((e) => A(e, [n], !0, x)).catch(() => A({
						success: !1,
						error: "post_network_error"
					}, [n], !0, x));
					oe.push(t);
				}
			}, j = (t) => {
				if (!ot() || !se) return;
				if (e.sensitive) {
					lt(t);
					return;
				}
				let n = Z.sanitizeExternalRelayUrls(t).filter((e) => !ae.has(e));
				if (n.length === 0) return;
				n.forEach((e) => ae.add(e)), et();
				let r = a.sendEvent(e.event, {
					targetRelays: n,
					includeDefaultWriteRelays: !1,
					waitForAllRelays: !0,
					authDeadlineAt: m,
					settleSignal: tt.signal,
					operation: k,
					onProgress: (e) => A(e, n, !1)
				}).then((e) => A(e, n)).catch(() => {
					E = "post_network_error";
					for (let e of n) b.has(e) || b.set(e, { unconfirmed: !0 });
				});
				oe.push(r);
			};
			try {
				let t = Z.sanitizeExternalRelayUrls([...h, ...g]);
				if (e.sensitive) t.length === 0 && (E = "no_write_relays"), lt(t);
				else {
					t.forEach((e) => ae.add(e));
					let n = a.sendEvent(e.event, {
						targetRelays: t,
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: m,
						settleSignal: tt.signal,
						operation: k,
						onProgress: (e) => A(e, t, !1)
					}).then((e) => A(e, t)).catch(() => {
						E = "post_network_error";
						for (let e of t) b.has(e) || b.set(e, { unconfirmed: !0 });
					});
					oe.push(n);
				}
				let n = _.map(async (t) => {
					try {
						let n = this.deps.nip65ReadRelayLookupFn ? await this.deps.nip65ReadRelayLookupFn(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: p,
							operation: k,
							resolveOnReadRoute: !0
						}) : await u(o).lookup(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: p,
							operation: k,
							resolveOnReadRoute: !0
						});
						if (!se || !ot()) return;
						let r = Z.sanitizeExternalRelayUrls(n.readRelays);
						v.set(t, new Set(r)), y.set(t, r.length > 0 ? "found" : "unavailable"), r.forEach((e) => st(e).recipients.add(t)), j(r);
					} catch {
						se && ot() && (v.set(t, /* @__PURE__ */ new Set()), y.set(t, "unavailable"));
					}
				}), r = {};
				n.length > 0 && await Promise.race([
					Promise.all(n),
					O,
					rt,
					new Promise((e) => {
						k.schedule(r, p, e);
					})
				]), k.unschedule(r), se = !1;
				for (let e of _) y.has(e) || (v.set(e, /* @__PURE__ */ new Set()), y.set(e, le ? "cancelled" : "unavailable"));
				et(), await Promise.race([(async () => {
					let e = 0;
					for (; e < oe.length;) {
						let t = oe.slice(e);
						e = oe.length, await Promise.all(t);
					}
				})(), rt]), it(), await te;
				let i = (t, n = !1, r = !1) => rd(t, b, n, r || e.sensitive !== void 0 && le), s = i(h, h.length === 0), c = Object.fromEntries(_.map((e) => {
					let t = [...v.get(e) ?? []], n = y.get(e);
					return [e, i(t, n === "unavailable", n === "cancelled")];
				})), l = g.length > 0 ? [i(g)] : [], d = {
					authorWrite: s,
					taggedUserRead: c,
					additional: l
				}, f = Z.sanitizeExternalRelayUrls([...b.entries()].filter(([, e]) => e.accepted).map(([e]) => e)), ee = [...b.values()].flatMap((e) => e.rejected ? [e.rejected] : []), S = [...b.entries()].filter(([, e]) => e.timedOut).map(([e]) => e), C = [...b.entries()].filter(([, e]) => e.authRequired).map(([e]) => e), w = f.length > 0, T = s.acceptedRelays.length > 0 && Object.values(c).every((e) => e.acceptedRelays.length > 0) && l.every((e) => e.acceptedRelays.length > 0), ne = S.length > 0 || [...b.values()].some((e) => e.unconfirmed), ie = w ? void 0 : e.sensitive && [...x.values()].some((e) => e.accepted) ? "postComponent.error.sensitive_partial_publish" : E ?? (ne ? "post_timeout" : "post_rejected");
				return {
					success: w,
					fullyDelivered: T,
					...ie ? { error: ie } : {},
					...w ? { eventId: re?.id ?? e.event.id } : {},
					acceptedRelays: f,
					...ee.length ? { rejectedRelays: ee } : {},
					...S.length ? { timedOutRelays: S } : {},
					...C.length ? { authRequiredRelays: C } : {},
					delivery: d
				};
			} finally {
				ue = !0, k.finish("complete"), at.cancel(), this.activeNip65Operations.delete(at);
			}
		})().then(a, () => a(r ? {
			...r,
			deliveryPending: !1,
			deliverySettled: void 0,
			fullyDelivered: !1
		} : {
			success: !1,
			error: "post_network_error"
		})), Promise.race([o, s]);
	}
	async sendPreparedEvent(e) {
		this.deps.console?.debug?.("[PostManager] sendPreparedEvent start", { eventKind: e.event?.kind });
		let n = this.eventSender, r = this.rxNostr, i = this.deps.authStateStore.value, a = this.operationGeneration, o = e.signEvent ?? (typeof e.signer?.signEvent == "function" ? e.signer.signEvent.bind(e.signer) : void 0);
		if (e.signer && !o) return this.notifyPostFailure("nostr_sign_event_not_supported");
		let s = () => {
			let o = this.deps.authStateStore.value;
			return t(o, i) && o.isAuthenticated && o.pubkey === e.sessionPubkey && this.rxNostr === r && this.eventSender === n && this.operationGeneration === a;
		}, c = async (t) => {
			if (dt(this.deps.authStateStore, e.sessionPubkey), !s()) throw Error("post_event_runtime_changed");
			if (e.signer && !o) throw Error("nostr_sign_event_not_supported");
			let n = si(t), r = o ? await o(n.signerTemplate) : t;
			if (!s()) throw Error("post_event_session_changed");
			let i = cn(n.expectedTemplate, r, e.sessionPubkey), a = ei(i);
			if (!a) throw Error("post_error");
			return a;
		}, l = e.splitSensitiveContent && e.event.tags.some((e) => e[0] === "content-warning"), u = null, d;
		try {
			d = await c(l ? di(e.event.kind, e.event.content, e.sessionPubkey, e.event.created_at) : e.event);
		} catch (e) {
			return this.notifyPostFailure(lt(e) ?? "post_error");
		}
		l || (u = d);
		let f = await this.publishNip65Event({
			event: d.event,
			authorWriteRelaySnapshot: e.authorWriteRelaySnapshot,
			sessionPubkey: e.sessionPubkey,
			additionalWriteRelays: e.additionalWriteRelays,
			discoveryRelaysByRecipient: e.discoveryRelaysByRecipient,
			...l ? { sensitive: {
				structureTemplate: e.event,
				payloadAttestation: d.attestation,
				signStructure: async (t) => {
					let n = await c(re(e.event, d.event.id, t));
					return u = n, n.event;
				}
			} } : {}
		});
		if (f.error === "postComponent.error.sensitive_partial_publish") return this.deps.notificationPort?.notifyPostError({ code: "sensitive_partial_publish" }), f;
		let p = u, m = f.success && p ? {
			...f,
			eventId: p.event.id,
			event: p.event
		} : f;
		if (f.success && p) try {
			Promise.resolve(this.deps.storeSignedEventsFn?.(l ? [d, p] : [d], s)).catch(() => void 0);
		} catch {}
		p && await this.saveSubmittedPostHistory({
			event: p.event,
			attestation: p.attestation,
			result: m,
			additionalWriteRelays: e.additionalWriteRelays,
			writeRelayHintSnapshot: e.writeRelayHintSnapshot
		});
		let h = !s();
		return this.finalizeSubmittedPost(h ? {
			...m,
			preserveComposerContent: !0
		} : m, e.hashtags, e.rqNotifyOptions, !h && this.getReplyQuoteIdentity() === e.replyQuoteIdentity);
	}
	validatePost(e) {
		let t = this.deps.authStateStore;
		return ro.validatePost(e, t.value.isAuthenticated, !!this.rxNostr);
	}
	async resolveSubmissionSigner(e) {
		let { auth: t, sessionPubkey: n, keyManager: r, windowObj: i } = e, a = () => rt({
			auth: t,
			pubkey: t.pubkey,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => i?.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn?.(e),
				parentClient: () => this.deps.getParentClientSignerFn?.(),
				nosskey: (e, t) => m(this.deps.authStateStore, e, t),
				getSecretKey: (e) => o(r, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn ? this.deps.seckeySignerFn(e) : oc(e)
			}
		}), s = (e, t, n) => e.ok ? {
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
				return t.pubkey ? s(await a(), t.pubkey, e) : { failure: this.notifyPostFailure("pubkey_not_found") };
			} catch {
				return { failure: this.handleSubmissionError(e) };
			}
		}
		if (t.type === "nip46") {
			let e = "NIP-46での投稿エラー:";
			try {
				let n = t.pubkey;
				return n ? s(await a(), n, e) : { failure: this.notifyPostFailure("pubkey_not_found") };
			} catch {
				return { failure: this.handleSubmissionError(e) };
			}
		}
		if (t.type === "parentClient") {
			let e = await a();
			return e.ok ? t.pubkey ? s(e, t.pubkey, "親クライアント連携での投稿エラー:") : { failure: this.notifyPostFailure("pubkey_not_found") } : { failure: this.notifyPostFailure(e.error) };
		}
		return s(await a(), n, "投稿エラー:");
	}
	async submitPost(e, t, n = []) {
		let r = ns(e), i = this.deps.settingsStore.quoteNotificationEnabled, a = this.deps.replyQuoteService?.extractInlineQuoteTags?.(r, i) ?? new C().extractInlineQuoteTags(r, i), o = this.deps.replyQuoteState.value;
		if (o.quotes.length > 0) {
			let e = this.deps.replyQuoteService || new C(), t = new Set(a.filter((e) => e[0] === "q").map((e) => e[1])), n = o.quotes.filter((e) => !t.has(ac(e))).map((t) => de(t) ?? e.generateNostrUri(t.eventId, t.relayHints, t.authorPubkey));
			n.length > 0 && (r = `${r.trimEnd()}
${n.join("\n")}`.trim());
		}
		let s = this.validatePost(r);
		if (!s.valid) return this.notifyPostFailure(s.error);
		if (!this.eventSender) return this.notifyPostFailure("nostr_not_ready");
		try {
			let e = this.deps.authStateStore, i = ue(e), o = e.value, s = this.deps.hashtagStore, { hashtags: c, tags: l } = this.getHashtagArrays(s), u = this.deps.keyManager, d = this.deps.window || (typeof window < "u" ? window : void 0), f = this.deps.contentWarningStore.value, p = this.deps.contentWarningReasonStore.value, m = this.deps.settingsStore.failClosedContentWarning === !0, h = this.deps.channelContextState?.value ?? null, g = Object.freeze(Z.sanitizeExternalRelayUrls(h?.channelRelays)), _ = this.captureAuthorWriteRelays();
			if (to() && _.length === 0) return this.notifyPostFailure("no_write_relays");
			let ee = Z.sanitizeExternalRelayUrls(this.deps.writeRelaysStore?.value ?? []), v = this.deps.replyQuoteState.value, y, b = this.getReplyQuoteNotifyOptions(), x = v.reply?.referencedEvent ?? null;
			if (v.reply && !h && (!x || x.id !== v.reply.eventId || v.reply.authorPubkey && x.pubkey !== v.reply.authorPubkey)) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			let S = tt({
				channel: !!h,
				hasReply: !!v.reply,
				...x ? { replyKind: x.kind } : {}
			});
			if (S === null) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			if (v.reply || v.quotes.length > 0) {
				let e = this.deps.replyQuoteService || new C();
				if (y = [], v.reply) {
					if (h) y.push([
						"e",
						v.reply.eventId,
						v.reply.relayHints[0] || "",
						"reply",
						...v.reply.authorPubkey ? [v.reply.authorPubkey] : []
					]), e.buildReplyTags(v.reply).filter((e) => e[0] === "p").forEach((e) => {
						y.push(e);
					});
					else if (S === 1111) {
						let t = x ? await this.buildNip22ReplyTags(x, v.reply.relayHints[0] ?? "") : null;
						if (!t) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
						if (y.push(...t), S === 1111) {
							let t = new Set(y.filter((e) => e[0] === "p").map((e) => e[1]));
							e.buildReplyTags(v.reply).filter((e) => e[0] === "p").forEach((e) => {
								t.has(e[1]) || (t.add(e[1]), y.push(e));
							});
						}
					} else y.push(...e.buildReplyTags(v.reply));
				}
				let t = /* @__PURE__ */ new Set(), n = new Set(y.filter((e) => e[0] === "p").map((e) => e[1]));
				v.quotes.forEach((r) => {
					e.buildQuoteTags(r, r.quoteNotificationEnabled).forEach((e) => {
						if (e[0] === "q") {
							if (t.has(e[1])) return;
							t.add(e[1]);
						}
						if (e[0] === "p") {
							if (n.has(e[1])) return;
							n.add(e[1]);
						}
						y.push(e);
					});
				});
			}
			let te = {}, w = (e, t, n) => {
				e && n.some((t) => t[0] === "p" && t[1] === e) && (te[e] = Z.sanitizeExternalRelayUrls([...te[e] ?? [], ...t]));
			}, T = this.deps.replyQuoteService || new C();
			v.reply && w(v.reply.authorPubkey, v.reply.relayHints, T.buildReplyTags(v.reply));
			for (let e of v.quotes) e.quoteNotificationEnabled && w(e.authorPubkey, e.relayHints, T.buildQuoteTags(e, !0));
			if (a.length > 0) {
				y ||= [];
				let e = new Set(y.filter((e) => e[0] === "q").map((e) => e[1])), t = new Set(y.filter((e) => e[0] === "p").map((e) => e[1]));
				for (let n of a) n[0] === "q" && !e.has(n[1]) ? (y.push(n), e.add(n[1])) : n[0] === "p" && !t.has(n[1]) && (y.push(n), t.add(n[1]));
			}
			let ne = N(r);
			if (ne.length) {
				y ??= [];
				let e = new Set([...y, ...l].filter((e) => e[0] === "p").map((e) => e[1]));
				for (let { pubkey: t, relayHints: n } of ne) e.has(t) || (y.push(["p", t]), e.add(t)), w(t, n, [["p", t]]);
			}
			let re = await this.resolveSubmissionSigner({
				auth: o.type === "nosskey" ? o : e.value,
				sessionPubkey: i,
				keyManager: u,
				windowObj: d
			});
			if ("failure" in re) return re.failure;
			try {
				let e = await this.buildSubmissionEvent({
					processedContent: r,
					hashtags: c,
					tags: l,
					pubkey: re.pubkey,
					imageImetaMap: t,
					contentWarningEnabled: f,
					contentWarningReason: p,
					failClosedContentWarning: m,
					publicationKind: S,
					replyQuoteTags: y,
					channelContext: h,
					emojiTags: n
				});
				return await this.sendPreparedEvent({
					event: e,
					sessionPubkey: i,
					hashtags: c,
					rqNotifyOptions: b,
					...re.credentials,
					additionalWriteRelays: g,
					discoveryRelaysByRecipient: te,
					splitSensitiveContent: m,
					authorWriteRelaySnapshot: _,
					writeRelayHintSnapshot: ee,
					replyQuoteIdentity: td(v)
				});
			} catch (e) {
				let t = lt(e);
				return t ? this.notifyPostFailure(t) : this.handleSubmissionError(re.errorLabel);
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
		if (t === d) try {
			let e = ce();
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
			m: r[e]?.m ?? O(e),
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
		let t = this.deps.hashtagPinStore, n = et(this.getHashtagArrays(this.deps.hashtagStore).hashtags, t);
		if (t.replace(n), this.applyEmptyStateToEditor(e), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), n.length > 0) {
			let t = " " + n.map((e) => "#" + e).join(" ");
			e.commands.insertContent(t);
		}
		e.commands.setTextSelection(1);
	}
};
function ad(e) {
	let t = null, n = null, r = (t) => e.getEditor() === t.editor && !t.editor.isDestroyed, i = (t) => r(t) && e.getAuth() === t.auth && e.getRuntime() === t.runtime && e.getEnvironment?.() === t.environment && E.value?.sessionToken === t.token, a = (i) => {
		let a = t;
		if (!a) return;
		t = null;
		let o = n;
		n = null, o?.abort(), o && e.onUploadEnd();
		let s = e.getItems().filter((e) => a.ownedIds.has(e.id)), c = (i === "cancel" || i === "ownership") && r(a), l = s.filter((e) => !e.isPlaceholder), u = new Set(c && e.isFreePlacement() && l.length ? e.restoreItems(a.editor, l) : []);
		for (let t of s) (!c || u.has(t.id) || t.isPlaceholder) && (e.removeItem(t.id), e.removePlaceholderSize(t.id));
		e.onChange();
	}, o = (n = E.value, r = "cancel") => {
		if (t && (!n || n.sessionToken !== t.token) && a(r), t && !i(t)) {
			st("ownership"), a("ownership");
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
	}, s = j((e, t) => o(e, t));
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
			return le(this.getContext());
		},
		addImageUrls(r) {
			o();
			let a = t, s = r.map((e) => li(e) ? e : null);
			if (!a || n || !i(a) || !s.length || s.some((e) => e === null)) return !1;
			for (let t of s) {
				let n = ca();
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
			t && E.value?.sessionToken === t.token && st("ownership"), a("ownership"), s();
		}
	};
}
function od(e, t, n) {
	e.isUploading = t, n !== void 0 && (e.uploadErrorMessage = n);
}
function sd({ getCurrentEditor: e, getFileInput: t, getImageOxMap: n, getImageXMap: r, getUploadFailedText: i, updateUploadState: a, setUploadErrorMessage: o, uploadFiles: s }) {
	let c = async (c, l) => c && c.length > 0 ? await s({
		files: c,
		currentEditor: e(),
		fileInput: l ?? t(),
		updateUploadState: a,
		setUploadErrorMessage: o,
		imageOxMap: n(),
		imageXMap: r(),
		getUploadFailedText: i
	}) ?? null : null;
	return {
		performUpload: c,
		handleFileSelect: (e) => {
			let t = function(e) {
				let t = e.target;
				return t?.files?.length ? t.files : void 0;
			}(e);
			if (t) {
				let n = e.target instanceof HTMLInputElement ? e.target : void 0;
				c(t, n);
			}
		}
	};
}
var Q = al({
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
}), cd;
function ld() {
	cd !== void 0 && (clearTimeout(cd), cd = void 0);
}
var ud = {
	get value() {
		return Q;
	},
	showSecretKeyDialog: (e, t = []) => {
		Q.pendingPost = e, Q.pendingEmojiTags = t.map((e) => [...e]), Q.showSecretKeyDialog = !0;
	},
	hideSecretKeyDialog: () => {
		Q.showSecretKeyDialog = !1, Q.pendingPost = "", Q.pendingEmojiTags = [];
	},
	getPendingPost: () => Q.pendingPost,
	getPendingEmojiTags: () => Q.pendingEmojiTags.map((e) => [...e]),
	showImageFullscreen: (e, t = "", n = "") => {
		Q.fullscreenMediaId = n, Q.fullscreenImageSrc = e, Q.fullscreenImageAlt = t, Q.showImageFullscreen = !0;
	},
	hideImageFullscreen: () => {
		Q.showImageFullscreen = !1, Q.fullscreenMediaId = "", Q.fullscreenImageSrc = "", Q.fullscreenImageAlt = "";
	},
	showFloatingMessage: (e, t, n, r = 1800) => {
		ld(), Q.floatingMessageX = e, Q.floatingMessageY = t, Q.floatingMessageText = n, Q.showFloatingMessage = !0, cd = setTimeout(() => {
			Q.showFloatingMessage = !1, cd = void 0;
		}, r);
	},
	hideFloatingMessage: () => {
		ld(), Q.showFloatingMessage = !1;
	}
}, $ = R("<div class=\"video-wrapper svelte-aw59wn\"><video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\" class=\"gallery-video svelte-aw59wn\" draggable=\"false\"><track kind=\"captions\"/></video>  <div class=\"video-drag-overlay svelte-aw59wn\" aria-hidden=\"true\"></div></div>", 2), dd = R("<div class=\"audio-card svelte-aw59wn\"><div class=\"audio-drag-handle svelte-aw59wn\"><span class=\"audio-badge svelte-aw59wn\"> </span> <span class=\"audio-name svelte-aw59wn\"> </span></div> <audio controls=\"\" preload=\"metadata\" class=\"gallery-audio svelte-aw59wn\" draggable=\"false\"> </audio></div>"), ef = R("<div role=\"group\"><div><!> <!> <!> <!></div> <!></div>"), tf = {
	hash: "svelte-aw59wn",
	code: ".gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .video-wrapper.svelte-aw59wn {position:relative;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-touch-callout:none;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-user-select:none;user-select:none;}.gallery-item.svelte-aw59wn,\n    .video-drag-overlay.svelte-aw59wn {cursor:grab;}.gallery-item.svelte-aw59wn:active,\n    .video-drag-overlay.svelte-aw59wn:active {cursor:grabbing;}.gallery-item.is-disabled.svelte-aw59wn,\n    .gallery-item.is-disabled.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn),\n    .gallery-item.is-disabled.svelte-aw59wn .video-drag-overlay:where(.svelte-aw59wn) {cursor:not-allowed;}.gallery-item.is-disabled.svelte-aw59wn {opacity:0.72;}.gallery-item.svelte-aw59wn {display:inline-flex;flex-shrink:0;height:var(--media-gallery-item-height, 180px);overflow:visible;transition:transform 0.15s ease,\n            opacity 0.15s ease;.circle {width:40px;height:40px;}}.gallery-item-media.svelte-aw59wn {height:100%;border-radius:var(--radius);overflow:hidden;display:flex;align-items:center;justify-content:center;}.gallery-item-media[role=\"button\"].svelte-aw59wn {cursor:pointer;background-color:transparent;}.gallery-video.svelte-aw59wn {object-fit:cover;display:block;height:100%;}.gallery-item-media.svelte-aw59wn .gallery-image,\n    .is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {min-width:100px;max-width:var(--media-gallery-max-width, 180px);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {aspect-ratio:var(--gallery-placeholder-aspect-ratio, auto);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn):not(.has-placeholder-dimensions) {width:var(--media-gallery-max-width, 180px);}.gallery-item-media.svelte-aw59wn .gallery-image {-webkit-drag:none;}.gallery-item-media.svelte-aw59wn .gallery-image.image-loading {opacity:0;}.video-wrapper.svelte-aw59wn {width:var(--media-gallery-max-width, 180px);height:100%;}.gallery-video.svelte-aw59wn {width:100%;}.video-drag-overlay.svelte-aw59wn {position:absolute;inset:0 0 50px;z-index:1;}.audio-card.svelte-aw59wn {box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:8px;width:var(--media-gallery-max-width, 180px);height:100%;padding:8px;background-color:light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));}.audio-drag-handle.svelte-aw59wn {display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:0;\n        /* 右上の削除ボタン・コピーボタンを避ける */padding-right:44px;overflow:hidden;}.audio-badge.svelte-aw59wn {padding:2px 8px;border-radius:999px;font-size:0.75rem;line-height:1.5;background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));}.audio-name.svelte-aw59wn {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.8125rem;}.gallery-audio.svelte-aw59wn {display:block;width:100%;min-width:0;}\n\n    @media (hover: none) and (pointer: coarse) {.video-drag-overlay.svelte-aw59wn {display:none;}\n    }"
};
function nf(e, t) {
	cc(t, !0), tl(e, tf);
	let n = () => au(ct, "$_", r), [r, i] = tu(), a = iu(t, "disabled", 3, !1), o = Y(void 0), s = Y(void 0), c = es();
	eo(() => W(o), { onLongPress: (e, n) => {
		a() || t.onTouchDragStart?.(t.index, e, n);
	} });
	let l = q(() => !t.item.isPlaceholder && t.item.type === "image" && !!t.item.src), u = q(() => !t.item.isPlaceholder && t.item.type === "video" && !!t.item.src), d = q(() => !t.item.isPlaceholder && t.item.type === "audio" && !!t.item.src), f = q(() => t.item.type === "audio" ? "audioContextMenu" : "imageContextMenu"), p = q(() => {
		let e = t.item.dimensions;
		if (t.item.isPlaceholder && e && e.width > 0 && e.height > 0) return e.width / e.height;
	});
	function m() {
		t.item.isPlaceholder || t.item.type !== "image" || ud.showImageFullscreen(t.item.src, t.item.alt || "", t.item.id);
	}
	function h(e) {
		if (a()) e.preventDefault();
		else {
			if (W(o) && e.dataTransfer) {
				let t = W(o).getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
				e.dataTransfer.setDragImage(W(o), n, r);
			}
			t.onDragStart(t.index, e);
		}
	}
	function g(e) {
		e.stopPropagation(), W(s) && (W(s).paused ? W(s).play() : W(s).pause());
	}
	var _ = ef();
	let ee;
	var v = G(_);
	let y;
	var b = G(v), x = (e) => {
		{
			let r = q(() => t.item.type === "video" ? n()("videoNode.uploading") : t.item.type === "audio" ? n()("audioNode.uploading") : n()("imageNode.uploading"));
			en(e, {
				get text() {
					return W(r);
				},
				showLoader: !0
			});
		}
	};
	V(b, (e) => {
		t.item.isPlaceholder && e(x);
	});
	var S = U(b, 2), C = (e) => {
		{
			let n = q(() => t.item.alt || ""), r = q(() => ["gallery-image", { "image-loading": !c.isLoaded }]);
			ir(e, {
				get src() {
					return t.item.src;
				},
				get alt() {
					return W(n);
				},
				get class() {
					return W(r);
				},
				get onload() {
					return c.handleLoad;
				},
				get onerror() {
					return c.handleError;
				},
				oncontextmenu: (e) => e.preventDefault()
			});
		}
	};
	V(S, (e) => {
		W(l) && e(C);
	});
	var te = U(S, 2), w = (e) => {
		var n = $(), r = G(n);
		r.muted = !0, ol(r, (e) => X(s, e), () => W(s));
		var i = U(r, 2);
		B(n), ul(() => {
			J(r, "src", t.item.src), J(i, "draggable", !a());
		}), L("contextmenu", r, (e) => e.preventDefault()), H("dragstart", i, h), L("click", i, g), z(e, n);
	};
	V(te, (e) => {
		W(u) && e(w);
	});
	var T = U(te, 2), ne = (e) => {
		var r = dd(), i = G(r), o = G(i), s = sl(o, !0), c = U(o, 2), l = sl(c, !0);
		B(i);
		var u = U(i, 2), d = sl(u, !0);
		B(r), ul((e, n, r) => {
			J(i, "draggable", !a()), il(s, e), J(c, "title", t.item.src), il(l, n), J(u, "src", t.item.src), il(d, r);
		}, [
			() => n()("audioNode.label"),
			() => os(t.item.src),
			() => n()("audioNode.not_supported")
		]), H("dragstart", i, h), z(e, r);
	};
	V(T, (e) => {
		W(d) && e(ne);
	}), B(v);
	var re = U(v, 2), ie = (e) => {
		{
			let r = q(() => n()(`${W(f)}.delete`)), i = q(() => n()(`${W(f)}.copyUrl`)), o = q(() => n()(`${W(f)}.copySuccess`));
			ii(e, {
				get src() {
					return t.item.src;
				},
				onDelete: () => t.onDelete(t.item.id),
				get deleteAriaLabel() {
					return W(r);
				},
				get copyAriaLabel() {
					return W(i);
				},
				get copySuccessMessage() {
					return W(o);
				},
				layout: "gallery",
				get deleteDisabled() {
					return a();
				}
			});
		}
	};
	V(re, (e) => {
		t.item.isPlaceholder || e(ie);
	}), B(_), ol(_, (e) => X(o, e), () => W(o)), ul(() => {
		ee = lc(_, 1, "gallery-item svelte-aw59wn", null, ee, {
			"is-placeholder": t.item.isPlaceholder,
			"is-disabled": a()
		}), J(_, "draggable", !a() && (t.item.type !== "video" && t.item.type !== "audio" || t.item.isPlaceholder)), lc(v, 1, nl(["gallery-item-media", { "has-placeholder-dimensions": W(p) !== void 0 }]), "svelte-aw59wn"), J(v, "role", t.item.type === "image" && !t.item.isPlaceholder ? "button" : void 0), J(v, "tabindex", t.item.type === "image" && !t.item.isPlaceholder ? 0 : void 0), J(v, "aria-label", t.item.alt || t.item.src), y = uc(v, "", y, { "--gallery-placeholder-aspect-ratio": W(p) });
	}), H("dragstart", _, h), H("dragover", _, function(e) {
		e.preventDefault(), a() || t.onDragOver(t.index, e);
	}), H("drop", _, function(e) {
		e.preventDefault(), a() || t.onDrop(t.index);
	}), H("dragend", _, () => t.onDragEnd()), L("click", v, function(...e) {
		(t.item.type === "image" && !t.item.isPlaceholder ? m : void 0)?.apply(this, e);
	}), L("keydown", v, function(e) {
		t.item.type !== "image" || t.item.isPlaceholder || (e.key === "Enter" || e.key === " " || e.key === "Spacebar") && (e.preventDefault(), m());
	}), z(e, _), ll(), i();
}
rl([
	"click",
	"keydown",
	"contextmenu"
]);
var rf = R("<div><!></div>"), af = {
	hash: "svelte-1d262pa",
	code: ".media-gallery.sending {background-color:color-mix(\n            in srgb,\n            var(--window) 82%,\n            var(--surface-button) 18%\n        );cursor:not-allowed;}.media-gallery.sending .gallery-item {cursor:not-allowed;}.gallery-item-wrapper.svelte-1d262pa {height:100%;position:relative;display:inline-flex;align-items:center;}\n\n    /* 挿入位置インジケーターバー */.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before,\n    .gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {content:\"\";position:absolute;top:0;bottom:0;width:8px;background:var(--theme, #2196f3);border-radius:var(--radius);z-index:10;pointer-events:none;}.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before {left:-5px;}.gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {right:-5px;}"
};
function of(e, t) {
	cc(t, !0), tl(e, af);
	let n = Y(-1), r = Y(-1), i = Y(-1), a = Y(-1), o = null, s = 60, c = 60, l = Y(void 0), u = null, d = q(() => I.items), f = q(() => M.postStatus.sending), p = q(() => {
		let e = W(n) === -1 ? W(i) : W(n), t = W(n) === -1 ? W(a) : W(r);
		return e === -1 || t === -1 || t === e || t === e + 1 ? -1 : t;
	});
	function m(e, t) {
		W(f) ? t.preventDefault() : (X(n, e, !0), t.dataTransfer?.setData("text/plain", String(e)), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
	}
	function h(e, t) {
		if (t.preventDefault(), W(f)) return;
		let n = W(l)?.querySelectorAll(".gallery-item-wrapper")?.[e];
		if (n) {
			let i = n.getBoundingClientRect();
			X(r, t.clientX < i.left + i.width / 2 ? e : e + 1, !0);
		} else X(r, e, !0);
	}
	function g() {
		y(), X(n, -1), X(r, -1);
	}
	function _(e) {}
	function ee(e) {
		W(f) || I.removeItem(e);
	}
	function v(e, t) {
		if (!W(l)) return;
		u !== null && (cancelAnimationFrame(u), u = null);
		let n = W(l).getBoundingClientRect(), r = e === "left" ? t - n.left : n.right - t, i = 1 + 9 * (1 - Math.max(0, Math.min(1, r / 100))), a = () => {
			if (!W(l)) return;
			let t = W(l).scrollWidth - W(l).clientWidth;
			e === "left" && W(l).scrollLeft > 0 ? (W(l).scrollLeft = Math.max(0, W(l).scrollLeft - i), u = requestAnimationFrame(a)) : e === "right" && W(l).scrollLeft < t ? (W(l).scrollLeft = Math.min(t, W(l).scrollLeft + i), u = requestAnimationFrame(a)) : u = null;
		};
		u = requestAnimationFrame(a);
	}
	function y() {
		u !== null && (cancelAnimationFrame(u), u = null);
	}
	function b(e, t, n) {
		if (W(f)) return;
		X(i, e, !0), C();
		let r = W(l)?.querySelectorAll(".gallery-item-wrapper")[e];
		if (r) {
			let e = r.getBoundingClientRect(), i = Math.min(120 / e.width, 120 / e.height);
			s = e.width * i / 2, c = e.height * i / 2, o = r.cloneNode(!0), o.style.cssText = `
                position: fixed;
                left: ${t - s}px;
                top: ${n - c}px;
                width: ${e.width}px;
                height: ${e.height}px;
                transform-origin: top left;
                transform: scale(${i});
                opacity: 0.75;
                pointer-events: none;
                z-index: 9999;
                border-radius: var(--radius);
            `, cu().overlayTarget.appendChild(o);
		}
		document.addEventListener("touchmove", x, { passive: !1 }), document.addEventListener("touchend", S, { passive: !1 });
	}
	function x(e) {
		if (W(i) === -1 || e.touches.length !== 1) return;
		if (e.preventDefault(), W(f)) {
			y(), X(a, -1);
			return;
		}
		let t = e.touches[0];
		o && (o.style.left = `${t.clientX - s}px`, o.style.top = `${t.clientY - c}px`), o && (o.style.display = "none");
		let n = document.elementFromPoint(t.clientX, t.clientY);
		o && (o.style.display = "");
		let r = n?.closest(".gallery-item-wrapper");
		if (r && W(l)) {
			let e = W(l).querySelectorAll(".gallery-item-wrapper"), n = Array.from(e).indexOf(r);
			if (n !== -1) {
				let e = r.getBoundingClientRect();
				X(a, t.clientX < e.left + e.width / 2 ? n : n + 1, !0);
			}
		} else if (W(l)) {
			let e = W(l).querySelectorAll(".gallery-item-wrapper");
			if (e.length > 0) {
				let n = e[0].getBoundingClientRect(), r = e[e.length - 1].getBoundingClientRect();
				t.clientX <= n.left ? X(a, 0) : t.clientX >= r.right && X(a, W(d).length, !0);
			}
		}
		if (W(l)) {
			let e = W(l).getBoundingClientRect();
			t.clientX - e.left < 100 ? v("left", t.clientX) : e.right - t.clientX < 100 ? v("right", t.clientX) : y();
		}
	}
	function S() {
		if (document.removeEventListener("touchmove", x), document.removeEventListener("touchend", S), y(), W(f)) {
			C(), X(i, -1), X(a, -1);
			return;
		}
		let e = W(a);
		if (W(i) !== -1 && e !== -1 && e !== W(i) && e !== W(i) + 1) {
			let t = W(i) < e ? e - 1 : e;
			I.reorderItems(W(i), t);
		}
		C(), X(i, -1), X(a, -1);
	}
	function C() {
		o &&= (o.remove(), null);
	}
	function te(e) {
		if (!W(l)) return;
		let t = W(l).closest(".composer-scroll-region");
		no(W(l), e, t instanceof HTMLElement ? t : null) && e.preventDefault();
	}
	K(() => {
		let e = W(l);
		if (e) return e.addEventListener("wheel", te, { passive: !1 }), () => e.removeEventListener("wheel", te);
	});
	{
		let t = (e, t = el, n = el) => {
			var r = rf();
			nf(G(r), {
				get item() {
					return t();
				},
				get index() {
					return n();
				},
				onDelete: ee,
				onDragStart: m,
				onDragOver: h,
				onDragEnd: g,
				onDrop: _,
				onTouchDragStart: b,
				get disabled() {
					return W(f);
				}
			}), B(r), ul(() => lc(r, 1, nl(["gallery-item-wrapper", {
				"insert-bar-left": W(p) === n(),
				"insert-bar-right": W(p) === W(d).length && n() === W(d).length - 1
			}]), "svelte-1d262pa")), z(e, r);
		}, i = q(() => W(f) ? "sending" : void 0), a = q(() => W(n) !== -1);
		ss(e, {
			get items() {
				return W(d);
			},
			get class() {
				return W(i);
			},
			get dragging() {
				return W(a);
			},
			ondragover: function(e) {
				if (W(n) === -1) return;
				if (e.preventDefault(), W(f)) {
					y(), X(r, -1);
					return;
				}
				let t = W(l)?.querySelectorAll(".gallery-item-wrapper");
				if (t && t.length > 0) {
					let n = t[0].getBoundingClientRect(), i = t[t.length - 1].getBoundingClientRect();
					e.clientX < n.left ? X(r, 0) : e.clientX > i.right && X(r, W(d).length, !0);
				}
				if (W(l)) {
					let t = W(l).getBoundingClientRect();
					e.clientX - t.left < 100 ? v("left", e.clientX) : t.right - e.clientX < 100 ? v("right", e.clientX) : y();
				}
			},
			ondrop: function(e) {
				if (e.preventDefault(), y(), W(f)) {
					X(n, -1), X(r, -1);
					return;
				}
				let t = W(r);
				if (W(n) !== -1 && t !== -1 && t !== W(n) && t !== W(n) + 1) {
					let e = W(n) < t ? t - 1 : t;
					I.reorderItems(W(n), e);
				}
				X(n, -1), X(r, -1);
			},
			get element() {
				return W(l);
			},
			set element(e) {
				X(l, e, !0);
			},
			renderItem: t,
			$$slots: { renderItem: !0 }
		});
	}
	ll();
}
function sf(e) {
	if (!e || !e.types) return !1;
	try {
		return Array.from(e.types).some((e) => e === "application/x-tiptap-node");
	} catch {
		return !1;
	}
}
function cf(e) {
	if (!e) return !1;
	try {
		return Array.from(e.types).includes("Files") || e.files && e.files.length > 0;
	} catch {
		return !!(e.files && e.files.length > 0);
	}
}
function lf(e) {
	let t = e.__postStatus;
	return (typeof t == "function" ? t() : t)?.sending === !0;
}
function uf(e) {
	return typeof e.__uploadFiles == "function";
}
function df(e) {
	let t = Y(!1);
	function n(n) {
		if (lf(e) || !uf(e)) {
			n.preventDefault(), X(t, !1), e.classList.remove("drag-over");
			return;
		}
		let r = n.dataTransfer, i = sf(r);
		cf(r) && !i ? (n.preventDefault(), W(t) || (X(t, !0), e.classList.add("drag-over"))) : W(t) && (X(t, !1), e.classList.remove("drag-over"));
	}
	function r(n) {
		W(t) && (X(t, !1), e.classList.remove("drag-over"));
	}
	async function i(n) {
		if (X(t, !1), e.classList.remove("drag-over"), lf(e) || !uf(e)) {
			n.preventDefault();
			return;
		}
		let r = n.dataTransfer;
		if (!sf(r) && r?.files && r.files.length > 0) {
			let t = e;
			typeof t.__uploadFiles == "function" && (n.preventDefault(), t.__uploadFiles(r.files));
		}
	}
	return e.addEventListener("dragover", n), e.addEventListener("dragleave", r), e.addEventListener("drop", i), { destroy() {
		e.removeEventListener("dragover", n), e.removeEventListener("dragleave", r), e.removeEventListener("drop", i);
	} };
}
function ep(e, t) {
	let n = df(e);
	function r(n) {
		if (lf(e) || !uf(e)) {
			n.preventDefault(), t.dragOver(!1);
			return;
		}
		let r = n.dataTransfer, i = sf(r);
		cf(r) && !i ? t.dragOver(!0) : t.dragOver(!1);
	}
	function i(e) {
		t.dragOver(!1);
	}
	function a(n) {
		t.dragOver(!1), (lf(e) || !uf(e)) && n.preventDefault();
	}
	return e.addEventListener("dragover", r), e.addEventListener("dragleave", i), e.addEventListener("drop", a), { destroy() {
		n?.destroy?.(), e.removeEventListener("dragover", r), e.removeEventListener("dragleave", i), e.removeEventListener("drop", a);
	} };
}
function tp(e) {
	function t(t) {
		if (lf(e)) {
			t.preventDefault();
			return;
		}
		if (!t.clipboardData) return;
		let n = nr(t.clipboardData);
		n.length !== 0 && (t.preventDefault(), uf(e) && e.__uploadFiles?.(n));
	}
	return e.addEventListener("paste", t), { destroy() {
		e.removeEventListener("paste", t);
	} };
}
function np(e) {
	function t(e) {
		let t = e.target;
		if (t && (t.closest(".editor-image-button[data-dragging=\"true\"]") || t.closest(".custom-emoji-drag-target[data-dragging=\"true\"]"))) {
			let t = e.touches[0], n = rs.querySelector(".tiptap-editor");
			if (n) {
				let r = n.getBoundingClientRect(), i = t.clientY < r.top + 120, a = t.clientY > r.bottom - 120;
				if (!i && !a) return e.preventDefault(), !1;
			}
		}
	}
	function n(e) {
		let t = rs.querySelectorAll(".drop-zone-indicator");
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
function rp(e, t = !0) {
	function n(n) {
		if (t && !n.defaultPrevented && (n.ctrlKey || n.metaKey) && (n.key === "Enter" || n.key === "NumpadEnter")) {
			let t = e, r = t.__currentEditor, i = typeof r == "function" ? r() : r;
			if (it(n, i?.view)) return;
			n.preventDefault();
			let a = t.__hasPostingCapability, o = typeof a == "function" ? a() : a, s = t.__hasStoredKey, c = typeof s == "function" ? s() : s, l = t.__postStatus, u = typeof l == "function" ? l() : l, d = i ? cr(i) : "";
			!u?.sending && d.trim() && (o ?? c) && t.__submitPost?.();
		}
	}
	return e.addEventListener("keydown", n), { destroy() {
		e.removeEventListener("keydown", n);
	} };
}
function ip(e) {
	let t = !1;
	return e?.descendants((e) => {
		if (t) return !1;
		a(e.type.name) && (t = !0);
	}), t;
}
function ap(e) {
	let { currentEditor: t, editorContainerEl: n, callbacks: r } = e, i = (e) => {
		let n = e.detail.plainText, i = t ? ip(t.state?.doc) : !1;
		r.onContentUpdate?.(n, i);
	}, a = (e) => {
		let t = e;
		r.onImageFullscreenRequest?.(t.detail.src, t.detail.alt || "", t.detail.mediaId);
	}, o = (e) => {
		let n = e?.detail?.pos;
		if (n != null && t && t.view) {
			try {
				"ontouchstart" in window || navigator.maxTouchPoints > 0 || t.view.focus();
				let e = T.create(t.state.doc, n);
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
function op(e, t) {
	window.removeEventListener("editor-content-changed", e.handleContentUpdate), window.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), window.removeEventListener("select-image-node", e.handleSelectImageNode), t && (t.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), t.removeEventListener("select-image-node", e.handleSelectImageNode));
}
function sp({ updatePostStatus: e, clearContentAfterSuccess: t, onPostSuccess: n }) {
	return {
		markSending: () => {
			e({
				sending: !0,
				success: !1,
				error: !1,
				message: "",
				completed: !1
			});
		},
		markSuccess: (r) => {
			e({
				sending: !1,
				success: !0,
				error: !1,
				message: "postComponent.post_success",
				completed: !0
			}), r?.preserveComposerContent || (t(), n?.(r));
		},
		markFailure: (t) => {
			e(function(e) {
				return {
					sending: !1,
					success: !1,
					error: !0,
					message: e || "postComponent.post_error",
					completed: !1
				};
			}(t));
		}
	};
}
async function cp(e) {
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
function lp(e) {
	return e.dimensions && e.dimensions.width > 0 && e.dimensions.height > 0 ? {
		width: e.dimensions.width,
		height: e.dimensions.height
	} : io(e.dim) || {};
}
function up(e) {
	if (!e.mediaFreePlacement) return e.galleryItems.filter((e) => !e.isPlaceholder && e.type !== "audio").map((e) => {
		let t = lp({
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
			let n = lp({ dim: e.attrs.dim });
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
	}), e.includeTemporaryGallery ? [...t, ...up({
		...e,
		mediaFreePlacement: !1
	})] : t;
}
function dp(e, t, n) {
	if (t) {
		let n = e.findIndex((e) => e.id === t);
		if (n >= 0) return n;
	}
	return n ? e.findIndex((e) => e.src === n) : -1;
}
function em(e) {
	let t = function(e) {
		let t = [];
		return e.state.doc.descendants((e, n) => {
			a(e.type.name) && !e.attrs.isPlaceholder && t.push({
				node: e,
				pos: n
			});
		}), t;
	}(e.currentEditor);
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
function tm(e) {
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
async function nm(e) {
	let { input: t, postHistoryRepositoryImpl: n = sa, postMediaCacheRepositoryImpl: i = r } = e;
	await n.putPostedEvent(t);
	let a = l(t.event).map((e) => e.url).filter(Boolean);
	a.length !== 0 && await i.linkEventIdByUrls({
		eventId: t.event.id,
		urls: a
	});
}
function rm(e) {
	let { placeholderText: t, editorContainerEl: n, hasStoredKey: r, hasPostingCapability: i, submitPost: a, onCustomEmojiSelect: o, getCustomEmojiItems: s, getProfileMentionItems: c, profileMentionSource: l, resolvePollQuote: u, enterKeyBehavior: d, hostOwnedLite: f, submitShortcuts: p, uploadFiles: m, eventCallbacks: h } = e;
	or.value = t;
	let g = nc({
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
			F.set(e);
		}
	}), _ = null, ee = g.subscribe((e) => {
		_ = e;
	}), v = ap({
		currentEditor: _,
		editorContainerEl: n,
		callbacks: h
	});
	return ti(a), n && Object.assign(n, {
		__uploadFiles: m,
		__currentEditor: () => _,
		__hasStoredKey: () => r,
		__hasPostingCapability: () => i ?? r,
		__postStatus: () => M.postStatus,
		__submitPost: a
	}), {
		editor: g,
		unsubscribe: ee,
		handlers: v
	};
}
function im(e) {
	let { unsubscribe: t, componentUnsubscribe: n, handlers: r, currentEditor: i, editorContainerEl: a, submitPost: o } = e;
	if (op(r, a), F.value === i && F.set(null), oa(o), n(), t(), i && !i.isDestroyed && i.destroy(), a) {
		let e = a;
		delete e.__uploadFiles, delete e.__currentEditor, delete e.__hasStoredKey, delete e.__hasPostingCapability, delete e.__postStatus, delete e.__submitPost;
	}
}
function am() {
	throw Error("Host-owned Composer behavior is unavailable in the Full Web Component.");
}
var om = am, sm = am;
function cm(e) {
	let { selection: t } = e;
	if (!t.empty) return null;
	let n = t.$from, r = n.parent;
	if (!r.isTextblock) return null;
	let i = n.start(), a = n.pos;
	for (let e of ua(r)) {
		let t = i + e.from, n = i + e.to;
		if (a > t && a <= n) return {
			from: t,
			to: n,
			hashtag: e.hashtag
		};
	}
	return null;
}
function lm(e) {
	if (!e || e.isDestroyed) return;
	let t = e.state.tr.setMeta(oo, !0).setMeta("addToHistory", !1);
	e.dispatch(t);
}
function um(e, t) {
	if (!e || e.isDestroyed) return;
	let { doc: n } = e.state;
	if (t.from < 0 || t.to > n.content.size || t.from >= t.to) return;
	let r = t.from > 0 ? n.textBetween(t.from - 1, t.from) : "", i = t.to < n.content.size ? n.textBetween(t.to, t.to + 1) : "", a = (e) => e === " " || e === "　", o = t.from, s = t.to;
	a(i) ? s += 1 : a(r) && --o, e.dispatch(e.state.tr.delete(o, s).scrollIntoView());
}
var dm = R("<div class=\"hashtag-actions svelte-1l9ykoa\"><button type=\"button\"><span aria-hidden=\"true\"></span></button> <button type=\"button\" class=\"hashtag-action-button hashtag-delete-button svelte-1l9ykoa\"><span class=\"svg-icon hashtag-action-icon hashtag-delete-icon svelte-1l9ykoa\" aria-hidden=\"true\"></span></button></div>"), eh = {
	hash: "svelte-1l9ykoa",
	code: ".hashtag-pin-popover {z-index:96;outline:none;}.hashtag-actions.svelte-1l9ykoa {display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);}.hashtag-action-button.svelte-1l9ykoa {display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:none;border-radius:var(--radius);background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}.hashtag-action-button.svelte-1l9ykoa:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}\n\n    @media (hover: hover) {.hashtag-action-button.svelte-1l9ykoa:hover {background:var(--btn-bg);}\n    }.hashtag-action-icon.svelte-1l9ykoa {width:22px;height:22px;}.hashtag-pin-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-6b6565705f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-pin-icon.pinned.svelte-1l9ykoa {--svg: var(--theme);mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-delete-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function th(t, n) {
	cc(n, !0), tl(t, eh);
	let r = () => au(ct, "$_", i), [i, a] = tu(), o = iu(n, "enabled", 3, !0), s = iu(n, "disabled", 3, !1), c = cu().overlayTarget, l = Y(null), u = q(() => W(l) ? _.has(W(l).hashtag) : !1), d = q(() => o() && !s() && W(l) !== null);
	K(() => {
		let e = n.editor;
		if (!e || !o()) {
			X(l, null);
			return;
		}
		let t = () => {
			if (e.isDestroyed || !e.isEditable || !e.isFocused || e.view.composing) {
				X(l, null);
				return;
			}
			let t = cm(e.state);
			(function(e, t) {
				return e === t || !!e && !!t && e.from === t.from && e.to === t.to && e.hashtag === t.hashtag;
			})(W(l), t) || X(l, t, !0);
		};
		return e.on("selectionUpdate", t), e.on("transaction", t), e.on("focus", t), e.on("blur", t), t(), () => {
			e.off("selectionUpdate", t), e.off("transaction", t), e.off("focus", t), e.off("blur", t);
		};
	});
	let f = q(() => {
		let e = W(l), t = n.editor;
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
	function p() {
		let e = W(l);
		e && n.editor && !s() && (_.toggle(e.hashtag), lm(n.editor.view));
	}
	function m() {
		let e = W(l);
		e && n.editor && !s() && um(n.editor.view, e);
	}
	function h(e) {
		e.preventDefault();
	}
	var g = ru(), ee = dl(g), v = (t) => {
		var n = ru(), i = dl(n);
		dc(i, () => e, (e, t) => {
			t(e, {
				get open() {
					return W(d);
				},
				children: (e, t) => {
					var n = ru(), i = dl(n);
					dc(i, () => D, (e, t) => {
						t(e, {
							get to() {
								return c;
							},
							children: (e, t) => {
								var n = ru(), i = dl(n);
								dc(i, () => as, (e, t) => {
									t(e, {
										class: "hashtag-pin-popover",
										get customAnchor() {
											return W(f);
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
										children: (e, t) => {
											var n = dm(), i = G(n);
											let a;
											var o = G(i);
											let s;
											B(i);
											var c = U(i, 2);
											B(n), ul((e, t, n, r) => {
												a = lc(i, 1, "hashtag-action-button hashtag-pin-toggle svelte-1l9ykoa", null, a, { pinned: W(u) }), J(i, "aria-pressed", W(u)), J(i, "aria-label", e), J(i, "title", t), s = lc(o, 1, "svg-icon hashtag-action-icon hashtag-pin-icon svelte-1l9ykoa", null, s, { pinned: W(u) }), J(c, "aria-label", n), J(c, "title", r);
											}, [
												() => W(u) ? r()("hashtagPin.unpin", { values: { hashtag: W(l)?.hashtag ?? "" } }) : r()("hashtagPin.pin", { values: { hashtag: W(l)?.hashtag ?? "" } }),
												() => W(u) ? r()("hashtagPin.unpin_tooltip") : r()("hashtagPin.pin_tooltip"),
												() => r()("hashtagPin.delete", { values: { hashtag: W(l)?.hashtag ?? "" } }),
												() => r()("hashtagPin.delete_tooltip")
											]), L("pointerdown", i, h), L("mousedown", i, h), L("click", i, p), L("pointerdown", c, h), L("mousedown", c, h), L("click", c, m), z(e, n);
										},
										$$slots: { default: !0 }
									});
								}), z(e, n);
							},
							$$slots: { default: !0 }
						});
					}), z(e, n);
				},
				$$slots: { default: !0 }
			});
		}), z(t, n);
	};
	V(ee, (e) => {
		W(f) && e(v);
	}), z(t, g), ll(), a();
}
rl([
	"pointerdown",
	"mousedown",
	"click"
]);
var nh = 200, rh;
function ih(e, t, n) {
	return (rh ??= new so(us)).save(e, t, n);
}
var ah = new class {
	pending = !1;
	votePending = /* @__PURE__ */ new Set();
	lastVoteCreatedAt = /* @__PURE__ */ new Map();
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? ai,
			keyManager: e.keyManager ?? ds,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => ur.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => la.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? oc,
			getClientTag: e.getClientTag ?? (() => sr(ea.clientTagEnabled)),
			now: e.now ?? Date.now,
			saveEvent: e.saveEvent ?? ih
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
				build: ({ pubkey: t, authorWriteRelays: n, createdAt: r, clientTag: i }) => sc({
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
			let n = Z.sanitizeExternalRelayUrls([...e.pollRelays], { limit: Z.EXTERNAL_INPUT_RELAY_LIMIT });
			return await this.signAndPublish({
				publisher: e.publisher,
				isCurrent: e.isCurrent,
				invalidError: "poll_vote_invalid",
				additionalWriteRelays: n,
				build: ({ pubkey: n, createdAt: r, clientTag: i }) => {
					let a = `${n}:${t}`, o = this.lastVoteCreatedAt.get(a), c = s({
						vote: e.vote,
						pubkey: n,
						clientTag: i,
						createdAt: o === void 0 ? r : Math.max(r, o + 1)
					});
					return c && A(this.lastVoteCreatedAt, a, c.created_at, nh), c;
				}
			});
		} finally {
			this.votePending.delete(t);
		}
	}
	async signAndPublish(e) {
		try {
			let n = this.deps.authStateStore.value, r = n.pubkey;
			if (!n.isAuthenticated || n.type === "npub" || !r) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let i = () => t(this.deps.authStateStore.value, n) && n.isAuthenticated && n.pubkey === r && e.isCurrent(), a = () => {
				if (!i()) throw Error("poll_stale");
			};
			a();
			let s = Object.freeze([...e.publisher.captureAuthorWriteRelays()]);
			if (s.length === 0) return {
				success: !1,
				error: "no_write_relays"
			};
			let c = e.build({
				pubkey: r,
				authorWriteRelays: s,
				createdAt: Math.floor(this.deps.now() / 1e3),
				clientTag: this.deps.getClientTag()
			});
			if (!c) return {
				success: !1,
				error: e.invalidError
			};
			let l = rt({
				auth: n,
				pubkey: r,
				isActive: i,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => m(this.deps.authStateStore, e, t),
					getSecretKey: (e) => o(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), u = l instanceof Promise ? await l : l;
			if (a(), !u.ok) throw Error("nostr_sign_event_not_supported");
			let d = si(c), f = await u.signer.signEvent(d.signerTemplate);
			a();
			let p = cn(d.expectedTemplate, f, r);
			a();
			let h = await e.publisher.publishSignedEvent({
				event: p,
				sessionPubkey: r,
				authorWriteRelaySnapshot: s,
				isCurrent: i,
				...e.additionalWriteRelays?.length ? { additionalWriteRelays: e.additionalWriteRelays } : {}
			});
			return h.success ? (e.onPublished?.(p, h, s, i), {
				...h,
				eventId: p.id,
				event: p
			}) : h;
		} catch (e) {
			let t = lt(e);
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
}(), oh = R("<div class=\"editor-account-placeholder svelte-15ticnd\" aria-hidden=\"true\"><!></div>"), sh = R("<!> <!>", 1), ch = R("<div class=\"plane-icon svg-icon svelte-15ticnd\"></div>"), lh = R("<div class=\"editor-submit-button-container svelte-15ticnd\"><!></div>"), uh = R("<input type=\"file\" data-file-picker=\"attachment\" multiple=\"\" style=\"display: none;\" class=\"svelte-15ticnd\"/>"), dh = R("<input type=\"file\" data-file-picker=\"media\" style=\"display: none;\" class=\"svelte-15ticnd\"/> <!>", 1), eg = R("<div class=\"upload-error svelte-15ticnd\"> </div>"), tg = R("<div class=\"svelte-15ticnd\"> </div>"), ng = R("<div data-post-editor-root=\"\"><div role=\"textbox\" tabindex=\"-1\"><!> <!> <!></div> <!> <!> <!></div> <!> <!> <!>", 1), rg = {
	hash: "svelte-15ticnd",
	code: ".editor-profile-mention {color:var(--accent-color, currentColor);font-weight:600;overflow-wrap:anywhere;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {width:100%;flex:1 1 auto;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content {display:flex;flex-direction:column;}.post-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {min-height:0;}.editor-content,\n  .tiptap-editor {height:100%;}.post-container.svelte-15ticnd {max-width:800px;align-items:stretch;overflow:visible;--post-editor-block-padding: 10px;--post-editor-line-height: 30px;--post-editor-submit-button-size: 40px;--post-editor-submit-button-inline-inset: 14px;}.upload-error.svelte-15ticnd {color:#c62828;font-size:0.9rem;margin-bottom:10px;width:100%;text-align:left;}.editor-container.svelte-15ticnd {min-height:var(--post-editor-min-height, 92px);height:var(--post-editor-target-height, auto);max-height:var(--post-editor-target-height, auto);position:relative;cursor:text;outline:none;background:var(--surface-editor);-webkit-tap-highlight-color:transparent;overflow:hidden;}.post-container.editor-auto-grow.svelte-15ticnd,\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {flex:0 0 auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {height:auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd) {min-height:0;max-height:none;}.post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {min-height:calc(\n      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );max-height:calc(\n      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );}.editor-account-placeholder {position:absolute;top:11px;left:14px;z-index:3;width:28px;height:28px;pointer-events:none;user-select:none;-webkit-user-select:none;}.editor-account-placeholder-avatar {display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--radius);}.editor-account-placeholder-image,\n  .editor-account-placeholder-fallback {display:block;width:100%;height:100%;border-radius:var(--radius);}.editor-account-placeholder-image {opacity:0.5;object-fit:cover;}.editor-account-placeholder-fallback[data-loading=\"true\"] {visibility:hidden;\n    animation: none;}.editor-container.account-avatar-placeholder.svelte-15ticnd\n    p.is-editor-empty:first-child::before {padding-left:38px;}.editor-container.sending.svelte-15ticnd {background:color-mix(\n      in srgb,\n      var(--surface-editor) 82%,\n      var(--surface-button) 18%\n    );cursor:not-allowed;}.editor-container.sending.svelte-15ticnd .tiptap-editor {cursor:not-allowed;opacity:0.72;}.editor-container.editor-submit-enabled.sending.svelte-15ticnd .tiptap-editor {pointer-events:none;}.editor-container.sending.svelte-15ticnd .editor-image-button,\n  .editor-container.sending.svelte-15ticnd .custom-emoji-drag-target,\n  .editor-container.sending.svelte-15ticnd .media-delete-btn {pointer-events:none;}.editor-container.editor-submit-enabled.svelte-15ticnd .tiptap-editor {padding-inline-end:calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));}.editor-submit-button-container.svelte-15ticnd {position:absolute;inset-inline-end:var(--post-editor-submit-button-inline-inset);bottom:var(--post-editor-block-padding);z-index:4;}.post-container.editor-auto-grow.svelte-15ticnd .editor-submit-button-container:where(.svelte-15ticnd) {bottom:calc(\n      var(--post-editor-block-padding) +\n        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /\n        2\n    );}.editor-submit-button {width:var(--post-editor-submit-button-size);height:var(--post-editor-submit-button-size);flex:0 0 var(--post-editor-submit-button-size);}button.editor-submit-button .plane-icon.svg-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-70617065722d706c616e652d736f6c69642d66756c6c2e737667);margin-inline-end:1px;margin-top:1px;}\n\n  /* 中身がずれないよう、border ではなく内側の outline で囲む */.editor-container.drag-over.svelte-15ticnd {outline:3px dashed var(--theme);outline-offset:-6px;background:color-mix(in srgb, var(--surface-editor), var(--theme) 8%);}\n\n  /* 画像・アンケートカードのドラッグ中は行間のバーで位置を示すため、テキスト用のドロップカーソルを隠す */.block-node-dragging > .tiptap-dropcursor {display:none !important;}\n\n  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */.editor-container.gallery-mode.svelte-15ticnd .tiptap-dropcursor {display:none !important;}\n\n  /* Tiptapエディターのスタイル */.tiptap-editor {display:block;padding:var(--post-editor-block-padding);font-family:inherit;font-size:1.25rem;line-height:var(--post-editor-line-height);outline:none;overflow-y:auto;overflow-x:hidden;scroll-padding-bottom:16px;scroll-behavior:auto;will-change:scroll-position;transform:translateZ(0);-webkit-tap-highlight-color:transparent;.editor-paragraph {margin:0;padding:0;color:var(--text);position:relative;z-index:2;word-break:normal;overflow-wrap:anywhere;line-break:loose;white-space:break-spaces;}.hashtag {color:var(--hashtag-text);font-weight:600;background:var(--hashtag-bg);padding:2px 4px;border-radius:var(--radius);word-break:break-all;}\n\n    /* 下辺の角丸を消し、固定中の下線を端までまっすぐにする */.hashtag.pinned {box-shadow:inset 0 -2px 0 var(--theme);border-end-start-radius:0;border-end-end-radius:0;}\n\n    /* 入力中のサジェスト装飾で分割された span を1つのハッシュタグとしてつなげる */.hashtag.hashtag-split-head {padding-inline-end:0;border-start-end-radius:0;border-end-end-radius:0;}.hashtag.hashtag-split-tail {padding-inline-start:0;border-start-start-radius:0;border-end-start-radius:0;}.preview-link {color:var(--link);word-break:break-all;}.preview-link:visited {color:var(--link-visited);}p.is-editor-empty:first-child::before {color:var(--text);content:attr(data-placeholder);float:left;height:0;pointer-events:none;opacity:0.6;\n      animation: svelte-15ticnd-editor-placeholder-enter var(--motion-enter) ease-out;}.toolbar-caret {display:inline-block;width:0;height:1.5em;margin-left:-1px;border-left:2px solid var(--text);vertical-align:-0.25em;pointer-events:none;\n      animation: svelte-15ticnd-toolbar-caret-blink 1s steps(1) infinite;}}\n\n  @keyframes svelte-15ticnd-editor-placeholder-enter {\n    from {\n      opacity: 0;\n    }\n  }\n\n  @keyframes svelte-15ticnd-toolbar-caret-blink {\n    0%,\n    49% {\n      opacity: 1;\n    }\n    50%,\n    100% {\n      opacity: 0;\n    }\n  }\n\n  /* ドロップゾーンのフェードアウトアニメーション（改善版） */.drop-zone-fade-out {\n    animation: svelte-15ticnd-dropZoneFadeOut 0.3s ease-out forwards;}\n\n  @keyframes svelte-15ticnd-dropZoneFadeOut {\n    from {\n      opacity: 0.9;\n      transform: scale(1);\n    }\n    to {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n  }\n\n  /* タッチデバイス用の追加スタイル */\n  @media (hover: none) and (pointer: coarse) {.editor-container.svelte-15ticnd {-webkit-tap-highlight-color:transparent;will-change:scroll-position;}\n\n    /* ドラッグ中の視覚フィードバック強化 */.editor-image-button[data-dragging=\"true\"] {z-index:1;}.tiptap-editor {-webkit-user-select:text;user-select:text;-webkit-transform:translateZ(0);transform:translateZ(0);backface-visibility:hidden;}\n  }\n\n  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */.tiptap-editor .ProseMirror-gapcursor:after,\n  .tiptap-editor .ProseMirror-gapcursor:before {border-top-color:light-dark(black, white);}"
};
function ig(e, r) {
	cc(r, !0), tl(e, rg);
	let a = () => au(ct, "$_", o), [o, s] = tu(), l = iu(r, "hasPostingCapability", 19, () => r.hasStoredKey), u = iu(r, "isSwitchingAccount", 3, !1), d = iu(r, "profilePending", 3, !1), m = iu(r, "availableComposerHeight", 3, 152), v = iu(r, "minEditorHeight", 3, 152);
	iu(r, "hostCustomEmojiItems", 19, () => []);
	let T = q(() => !0), re = q(() => !0), le = q(() => M.isUploading), ue = q(() => M.canPost), de = q(() => !1), tt = Y(null), D = Y(null), O = Y(null), rt = Y(!1), it = Y(!1), A = Y(void 0), lt = Y(void 0), j = Y(void 0), dt = !1, en = Y(al({})), tn = Y(al({})), rn = q(() => i.value), on = q(() => !W(rn) || !!E.value), cn = Y(0), ln = q(() => (W(cn), un?.getInputMode() ?? "singleValue")), un = ad({
		getEditor: () => F.value,
		getAuth: () => ai.value,
		getRuntime: () => r.rxNostr,
		getEnvironment: cu,
		isFreePlacement: () => i.value,
		getItems: () => I.getItems(),
		addItem: (e) => I.addItem(e),
		removeItem: (e) => I.removeItem(e),
		removePlaceholderSize: (e) => te.update((t) => {
			let n = { ...t };
			return delete n[e], n;
		}),
		restoreItems: (e, t) => {
			W(ua)?.editor === e && !W(ua).isCurrent() && (X(ua, null), W(j)?.cancelActiveNip65Operations(), M.isSubmitPending = !1, M.postStatus.sending && da());
			let n = tm({
				currentEditor: e,
				items: t
			});
			return Object.assign(W(en), n.imageOxMap), Object.assign(W(tn), n.imageXMap), n.movedItemIds;
		},
		onChange: () => {
			X(cn, W(cn) + 1);
		},
		onUploadEnd: () => od(M, !1, "")
	});
	function er(e) {
		return W(cn), f(e.state.doc, un?.getContext() ?? !1);
	}
	function nr(e) {
		return !!er(e).value && (!oe(e) && !e.view.composing || ee(e.state.doc));
	}
	K(() => {
		ai.value, r.rxNostr, F.value, E.value, nu(() => un?.sync());
	}), K(() => {
		ci.value && nu(() => un?.abortUpload());
	});
	let N = q(() => M.postStatus), rr = q(() => M.uploadErrorMessage), ir = q(() => dn.value), or = q(() => aa.value), sr = q(() => is.value), cr = Y(!0), ei = !1, ti = q(() => r.hasStoredKey && !u() && W(or) && !W(sr) && W(cr)), ri = null, ii = null, si = null, li = null, di = Y(al(152)), ea = q(() => !1), na = q(() => W(ea) ? `--post-editor-auto-grow-min-lines: ${r.hostOwnedConfig.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${r.hostOwnedConfig.editorMaxLines}lh;` : `--post-editor-min-height: ${v()}px; --post-editor-target-height: ${W(di)}px;`), ia = q(() => E.value && W(ln) === "uploadedShortcode" ? a()("reaction.shortcode_hint") : a()("postComponent.enter_your_text") || "テキストを入力してください");
	K(() => {
		oa(W(D), I.hasNonPlaceholderItems());
	});
	function oa(e, t) {
		let n = E.value && e ? er(e).value : null;
		nn(e, t, E.value ? !!(e && nr(e)) : void 0, n?.type === "text" && n.text === "+" ? "favorite" : "plane");
	}
	let ua = Y(null);
	K(() => {
		let e = W(ua);
		e && !e.isCurrent() && (X(ua, null), nu(() => {
			W(j)?.cancelActiveNip65Operations(), F.value === e.editor && (M.isSubmitPending = !1, M.postStatus.sending && da());
		}));
	});
	function P() {
		return W(N).sending || W(rt);
	}
	K(() => {
		W(D), tc(W(ia));
	}), K(() => {});
	function eo() {
		if (W(ea)) return;
		let e = v();
		if (!ri || !ii) {
			X(di, e, !0);
			return;
		}
		let t = Array.from(ri.children).reduce((e, t) => t === ii ? e : e + tr(t), 0), n = ar({
			availableComposerHeight: m(),
			nonEditorHeight: t,
			minHeight: e
		});
		W(di) !== n && X(di, n, !0);
	}
	function to(e) {
		let t = W(O)?.isCompositionInputAllowed() && e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "insertFromComposition");
		P() && !t && (e.preventDefault(), e.stopPropagation());
	}
	function no(e) {
		e.preventDefault();
	}
	function ro(e) {
		let t = W(D)?.view.dom;
		W(de) && t && e.relatedTarget === t && t.focus({ preventScroll: !0 });
	}
	let io = q(() => ud.value), oo = q(() => W(io).showSecretKeyDialog), so = q(() => W(io).showImageFullscreen), co = q(() => W(io).fullscreenMediaId), lo = q(() => W(io).fullscreenImageSrc), es = q(() => W(io).fullscreenImageAlt), ns = q(() => W(io).showFloatingMessage), rs = q(() => W(io).floatingMessageX), as = q(() => W(io).floatingMessageY), os = q(() => W(io).floatingMessageText);
	K(() => {
		r.rxNostr && (W(j) ? W(j).setRxNostr(r.rxNostr) : X(j, new id(r.rxNostr, {
			getNip46SignerForSessionFn: (e) => ur.getSignerForSession(e),
			getParentClientSignerFn: () => la.getSigner(),
			channelContextState: at,
			replyQuoteState: S,
			replyQuoteService: new C(),
			clearReplyQuoteFn: p,
			savePostHistoryFn: (e) => nm({
				input: e,
				postHistoryRepositoryImpl: sa
			}),
			notificationPort: r.notificationPort,
			storeSignedEventsFn: (e, t) => r.storeSignedEventsFn?.(e, t)
		}), !0));
	});
	let ss = sd({
		getCurrentEditor: () => W(D),
		getFileInput: () => W(A),
		getImageOxMap: () => W(en),
		getImageXMap: () => W(tn),
		getUploadFailedText: (e) => a()(e),
		updateUploadState: (e, t) => {
			od(M, e, t);
		},
		setUploadErrorMessage: (e) => {
			M.uploadErrorMessage = e;
		},
		uploadFiles: async (e) => {
			if (P() || M.isSubmitPending || M.isUploading) return null;
			{
				let t = E.value;
				if (t && (e.files.length !== 1 || !e.files[0].type.startsWith("image/") && !n(e.files[0]))) return M.uploadErrorMessage = a()("postComponent.reactionUnsupportedImage"), null;
				let i = t ? un?.beginUpload() : void 0;
				if (t && !i) return null;
				i && ci.reset(), od(M, !0, "");
				try {
					let t = r.normalUploadFiles ?? (await import("./normalUploadHelper-DO2VvM7J.js")).uploadFiles;
					return i && (!i.isCurrent() || i.signal.aborted) ? null : await t({
						...e,
						...i ? { reactionUpload: i } : {}
					});
				} finally {
					i ? (i.isCurrent() && od(M, !1), un?.endUpload(i)) : od(M, !1);
				}
			}
			if (!r.hostOwnedConfig?.uploadMedia) return od(M, !1, a()("postComponent.media_not_supported")), null;
			od(M, !0, "");
			let t = sm({
				uploadMedia: r.hostOwnedConfig.uploadMedia,
				signal: r.hostOwnedConfig.signal
			});
			try {
				return await ni({
					...e,
					showUploadError: (e, t) => uo(e, t, {
						updateUploadState: (e, t) => {
							od(M, e, t);
						},
						setUploadErrorMessage: (e) => {
							M.uploadErrorMessage = e;
						},
						keepUploading: !0
					}),
					setUploadErrorMessage: (e) => {
						M.uploadErrorMessage = e;
					},
					devMode: !1,
					dependencies: om(t.fileUploadManager),
					prepareFiles: t.prepareFiles,
					uploadPreparedFiles: t.uploadPreparedFiles,
					fileUploadManager: t.fileUploadManager,
					fileUploadManagerInstance: new t.fileUploadManager(),
					deferUploadStateClear: !0,
					isUploadAborted: () => !!r.hostOwnedConfig.signal.aborted
				});
			} finally {
				od(M, !1);
			}
		}
	}), cs = sp({
		updatePostStatus: ic,
		clearContentAfterSuccess: function() {
			let e = !!(W(D)?.view.composing && sn());
			e && W(D)?.view.dom.blur(), rl(), e ? W(O)?.retire() : W(O)?.markStale();
		},
		onPostSuccess: (e) => {
			e?.event?.kind === 7 ? r.onReactionResult?.(e) : r.onPostSuccess?.(e);
		}
	});
	ou(() => {
		un?.dispose(), dt = !0, X(R, null), st("ownership"), W(j)?.cancelActiveNip65Operations();
	});
	function us(e) {
		W(O)?.markFailure(), cs.markFailure(e);
	}
	K(() => {
		W(ea) || (m(), v(), W(on), W(rr), W(D), W(on) && I.items.length, typeof window > "u" ? X(di, 152, !0) : nu(() => eo()));
	});
	let ds = null, nc = /* @__PURE__ */ new Set();
	function rc() {
		if (!ds || !ri) return;
		let e = /* @__PURE__ */ new Set();
		for (let t of Array.from(ri.children)) t !== ii && (e.add(t), nc.has(t) || (ds.observe(t), nc.add(t)));
		for (let t of Array.from(nc)) e.has(t) || (ds.unobserve?.(t), nc.delete(t));
	}
	K(() => {
		if (W(ea) || !ri || typeof ResizeObserver > "u") return;
		let e = null, t = () => {
			e === null && (e = window.requestAnimationFrame(() => {
				e = null, eo();
			}));
		}, n = new ResizeObserver(t);
		return ds = n, t(), n.observe(ri), nu(() => rc()), () => {
			ds === n && (ds = null), nc.clear(), n.disconnect(), e !== null && window.cancelAnimationFrame(e);
		};
	}), K(() => {
		W(ea) || (W(on), W(on) && I.items.length, W(rr), W(T), nu(() => rc()));
	}), eu(() => {
		X(rt, !1), X(O, new uu((e) => {
			X(rt, e === "stale");
		}), !0), si = rm({
			isReactionMode: () => E.value !== null,
			onReactionImageUrls: (e) => {
				P() || M.isSubmitPending || M.isUploading || un?.addImageUrls(e);
			},
			getReactionInputMode: () => un?.getInputMode() ?? "singleValue",
			isInputBlocked: P,
			isCompositionInputAllowed: () => !!W(O)?.isCompositionInputAllowed(),
			compositionController: W(O) ?? void 0,
			placeholderText: W(ia),
			editorContainerEl: ii,
			currentEditor: W(D),
			hasStoredKey: r.hasStoredKey,
			hasPostingCapability: l(),
			submitPost: nl,
			onCustomEmojiSelect: r.onCustomEmojiSelect,
			getCustomEmojiItems: void 0,
			getProfileMentionItems: r.getProfileMentionItems,
			profileMentionSource: r.profileMentionSource,
			resolvePollQuote: r.resolvePollQuote,
			enterKeyBehavior: void 0,
			hostOwnedLite: !1,
			submitShortcuts: void 0,
			uploadFiles: W(T) ? (e) => {
				P() || ss.performUpload(e);
			} : void 0,
			eventCallbacks: {
				onContentUpdate: (e, t) => {
					lr(e, t), r.onEditorContentUpdate?.();
				},
				onImageFullscreenRequest: (e, t, n) => {
					ud.showImageFullscreen(e, t, n || "");
				},
				onSelectImageNode: (e) => {}
			}
		}), X(tt, si.editor, !0);
		let e = null, t = (e) => {
			let t = e.isEmpty, n = !ei || W(cr) !== t;
			X(cr, t, !0), ei = !0, n && r.onEditorEmptyChange?.(t);
		}, n = (e) => {
			oa(e, I.hasNonPlaceholderItems());
		}, i = ({ editor: e }) => {
			t(e), n(e);
		};
		li = W(tt).subscribe((r) => {
			r !== null && r === e ? X(D, r, !0) : (e && e.off("transaction", i), e = r, X(D, r, !0), r ? (W(O)?.attach(r), t(r), n(r)) : (W(O)?.detach(), nn(null, !1)), r?.on("transaction", i), F.set(r));
		});
		let a = (e) => {
			let { src: t, alt: n, mediaId: r } = e.detail;
			ud.showImageFullscreen(t, n, r || "");
		};
		return window.addEventListener("image-fullscreen-request", a), () => {
			un?.dispose(), W(O)?.destroy(), X(O, null), X(rt, !1), nn(null, !1), F.value === W(D) && (M.isSubmitPending = !1, ud.hideSecretKeyDialog()), window.removeEventListener("image-fullscreen-request", a), si && (e && e.off("transaction", i), im({
				unsubscribe: si.unsubscribe,
				componentUnsubscribe: li ?? (() => {}),
				handlers: si.handlers,
				currentEditor: W(D),
				editorContainerEl: ii,
				submitPost: nl
			}), li = null);
		};
	});
	let ac = ss.handleFileSelect;
	function oc() {
		W(D) && (x(W(D).view.dom) || h(W(D)));
	}
	function sc(e) {
		if (!W(D) || P()) return;
		oc();
		let { state: t, view: n } = W(D), r = e < 0 ? t.selection.from : t.selection.to, i = Math.max(0, Math.min(t.doc.content.size, r + e));
		if (i === r) return;
		let a = ae.near(t.doc.resolve(i), e);
		n.dispatch(t.tr.setSelection(a).scrollIntoView().setMeta("addToHistory", !1));
	}
	function dc(e, t) {
		let { state: n } = e, { from: r, to: i } = n.selection, a = r > 1 ? n.doc.textBetween(r - 1, r, "\n", "\n") : "", o = i < n.doc.content.size - 1 ? n.doc.textBetween(i, i + 1, "\n", "\n") : "", s = a && !/\s/.test(a) ? " " : "", c = o && /\s/.test(o) ? "" : " ";
		e.chain().focus().insertContentAt({
			from: r,
			to: i
		}, `${s}${t}${c}`).scrollIntoView().run();
	}
	function el() {
		return !!W(D) && !!W(j) && !u() && !W(N).sending && !M.isUploading && !W(N).completed && l();
	}
	let R = Y(null);
	async function nl(e) {
		if (!W(D) || !(el() && (E.value && W(D) ? nr(W(D)) : ec(W(D), I.hasNonPlaceholderItems())) && !M.isSubmitPending && !W(oo)) || !W(j)) return;
		let n = W(D), i = E.value;
		if (i) {
			let e = er(n).value;
			if (!e) return;
			let a = r.rxNostr, o = ai.value, s = () => !dt && F.value === n && r.rxNostr === a && t(ai.value, o) && E.value === i, c = {
				editor: n,
				isCurrent: s
			};
			X(ua, c);
			let l = !1;
			M.isSubmitPending = !0, cs.markSending();
			try {
				let t = await y.react({
					target: i.event,
					relayHints: i.relayHints,
					value: e,
					publisher: W(j),
					isCurrent: s
				});
				if (!s()) return;
				l = !0, t.success ? (st("success"), cs.markSuccess(t)) : us(b(t.error) ? t.error : "reaction.failed");
			} finally {
				W(ua) === c && (l || s()) && (X(ua, null), !dt && F.value === n && (M.isSubmitPending = !1));
			}
		} else {
			M.isSubmitPending = !0;
			try {
				if (n.isDestroyed || F.value !== n || !el()) return;
				let e = W(j).preparePostPayload(n);
				if (dr(n.state.doc), c(e.content)) {
					ud.showSecretKeyDialog(e.content, e.emojiTags), M.isSubmitPending = !1;
					return;
				}
				n.view.composing && W(O)?.startSession(ot.getState(n.state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await W(j).performPostSubmission(n, e, W(en), W(tn), () => {
					dt || (cs.markSending(), M.isSubmitPending = !1);
				}, (e) => {
					dt || cs.markSuccess(e);
				}, (e) => {
					dt || us(e);
				});
			} finally {
				!dt && F.value === n && (M.isSubmitPending = !1);
			}
		}
	}
	function rl() {
		if (st("success"), W(j) && W(D)) W(j).clearContentAfterSuccess(W(D));
		else if (W(D)) {
			let e = r.hostOwnedConfig?.hashtagPinEnabled === !0 ? et(ce().hashtags) : [];
			_.replace(e), W(D).chain().clearContent().run(), ie.reset(), w.reset(), I.clearAll(), X(en, {}, !0), X(tn, {}, !0), p(), e.length > 0 && W(D).commands.insertContent(` ${e.map((e) => `#${e}`).join(" ")}`), W(D).commands.focus("start");
		}
	}
	async function ru() {
		if (!W(oo) || !el()) return;
		let e = ud.getPendingPost(), t = ud.getPendingEmojiTags();
		e.trim() && W(j) && W(D) && (W(D).view.composing && W(O)?.startSession(ot.getState(W(D).state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await cp({
			postManager: W(j),
			currentEditor: W(D),
			imageOxMap: W(en),
			imageXMap: W(tn),
			pendingPost: e,
			pendingEmojiTags: t,
			onStart: () => {
				cs.markSending(), ud.hideSecretKeyDialog();
			},
			onSuccess: cs.markSuccess,
			onFailure: us
		}));
	}
	let su = ud.hideSecretKeyDialog, Z = ud.hideImageFullscreen, du = q(() => up({
		mediaFreePlacement: W(rn),
		includeTemporaryGallery: W(rn) && !!E.value,
		galleryItems: I.items,
		currentEditor: W(D)
	})), ed = q(() => dp(W(du), W(co), W(lo)));
	K(() => {
		W(N).error && W(D) && W(j) && W(j).preparePostContent(W(D)) !== M.content && ic({
			...W(N),
			error: !1,
			message: ""
		});
	});
	let td = !0, nd = !i.value;
	K(() => {
		let e = !i.value;
		if (E.value) return;
		if (td) {
			td = !1, nd = e;
			return;
		}
		if (!W(D) || nd === e) return;
		nd = e;
		let t = W(D);
		if (e) nu(() => em({
			currentEditor: t,
			imageOxMap: W(en),
			imageXMap: W(tn),
			addGalleryItem: (e) => I.addItem(e),
			createMediaItemId: ca
		})) && nu(() => {
			X(en, {}, !0), X(tn, {}, !0);
		});
		else {
			let e = tm({
				currentEditor: t,
				items: nu(() => I.getItems())
			});
			e.hadItems && nu(() => {
				X(en, e.imageOxMap, !0), X(tn, e.imageXMap, !0);
			}), nu(() => I.clearAll());
		}
	});
	var rd = {
		uploadFiles: async function(e) {
			return P() ? null : await ss.performUpload(e);
		},
		focusEditor: function() {
			W(D)?.commands.focus();
		},
		blurEditor: function() {
			W(D)?.commands.blur();
		},
		insertTextContent: function(e) {
			if (!W(D) || !e || P()) return;
			let t = W(D), n = e.split("\n").map((e) => ({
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
		},
		appendSharedTextContent: function(e) {
			if (!W(D) || !e || P()) return !1;
			let t = e.split("\n").map((e) => ({
				type: "paragraph",
				content: e ? [{
					type: "text",
					text: e
				}] : void 0
			}));
			return W(D).isEmpty ? W(D).commands.setContent({
				type: "doc",
				content: t
			}) : W(D).chain().focus("end").insertContent([{ type: "paragraph" }, ...t]).run(), W(D).commands.focus("end"), !0;
		},
		loadDraftContent: function(e) {
			if (!W(D) || !e || P()) return;
			let t = ao(e);
			W(D).commands.setContent(t || "<p></p>"), W(D).commands.focus("end");
		},
		getEditorHtml: function() {
			return W(D) ? W(D).getHTML() : "";
		},
		appendMediaToEditor: function(e) {
			if (!W(D) || e.length === 0 || P()) return;
			let { schema: t } = W(D).state, n = W(D).state.tr, r = W(D).state.doc.content.size;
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
					n = n.insert(r, a), r += a.nodeSize, e.ox && X(en, {
						...W(en),
						[i]: e.ox
					}, !0), e.x && X(tn, {
						...W(tn),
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
			}), W(D).view.dispatch(n), W(D).commands.focus("end");
		},
		insertCustomEmoji: function(e) {
			if (!W(D) || P()) return !1;
			let t = W(D).state.doc;
			return function(e, t) {
				let n = e.view.dom;
				ls() && document.activeElement !== n ? e.commands.insertCustomEmoji(t) : e.chain().focus().insertCustomEmoji(t).run();
			}(W(D), e), !t.eq(W(D).state.doc);
		},
		insertProfileMention: function(e) {
			return !(!W(D) || E.value || P() || !ui(W(D), e));
		},
		moveCaretLeft: function() {
			sc(-1);
		},
		moveCaretRight: function() {
			sc(1);
		},
		deleteBackward: function() {
			if (!W(D) || P()) return;
			oc();
			let { state: e, view: t } = W(D), { selection: n } = e;
			if (!n.empty) {
				W(D).commands.deleteSelection();
				return;
			}
			let r = n.$from.nodeBefore;
			if (r) {
				let i = r.isText ? Array.from(r.text ?? "").at(-1)?.length ?? 0 : r.nodeSize;
				i > 0 && t.dispatch(e.tr.delete(n.from - i, n.from).scrollIntoView());
			} else W(D).commands.first(({ commands: e }) => [() => e.joinBackward(), () => e.selectNodeBackward()]);
		},
		publishPoll: async function(e) {
			let n = W(j);
			if (!n || !el()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let r = W(D);
			if (!r || r.isDestroyed || P() || E.value) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let i = ai.value, a = await ah.publish({
				draft: e,
				publisher: n,
				isCurrent: () => !dt && W(j) === n && t(ai.value, i)
			});
			if (!a.success || !a.event) return a;
			let o = lu.neventEncode({
				id: a.event.id,
				relays: (a.acceptedRelays ?? []).slice(0, 3),
				author: a.event.pubkey,
				kind: a.event.kind
			});
			if (r && !r.isDestroyed && W(D) === r && !P()) {
				let e = `nostr:${o}`, t = ut(a.event, e);
				t && nt(r, t) || dc(r, e);
			}
			return a;
		},
		votePoll: async function(e) {
			let n = W(j);
			if (!n || u() || !l()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let r = ai.value;
			return ah.vote({
				vote: {
					pollId: e.pollId,
					pollType: e.pollType,
					optionIds: e.optionIds,
					responses: e.responses,
					endsAt: e.endsAt
				},
				pollRelays: e.relays,
				publisher: n,
				isCurrent: () => !dt && W(j) === n && t(ai.value, r)
			});
		},
		insertLineBreak: function() {
			W(D) && !P() && (oc(), W(D).commands.keyboardShortcut("Enter"));
		},
		submitPost: nl,
		resetPostContent: function() {
			st("reset"), W(D) && (W(j) ? W(j).resetPostContent(W(D)) : W(D).chain().clearContent().run());
		},
		clearContentAfterSuccess: rl,
		openFileDialog: function() {
			!W(T) || P() || M.isSubmitPending || M.isUploading || W(A)?.click();
		},
		openAttachmentFileDialog: function() {
			!W(T) || E.value || P() || M.isSubmitPending || M.isUploading || W(lt)?.click();
		}
	}, Q = ng(), cd = dl(Q);
	let ld;
	var $ = G(cd);
	let dd;
	var ef = G($), tf = (e) => {
		var t = oh(), n = G(t);
		{
			let e = q(() => W(ir)?.displayName), t = q(() => W(ir)?.name), r = q(() => W(ir)?.picture || "");
			ne(n, {
				get pubkeyHex() {
					return ai.value.pubkey;
				},
				get displayName() {
					return W(e);
				},
				get name() {
					return W(t);
				},
				showLoadingIndicator: !0,
				get pending() {
					return d();
				},
				get src() {
					return W(r);
				},
				alt: "",
				fallbackAriaLabel: "",
				rootClassName: "editor-account-placeholder-avatar",
				imageClassName: "editor-account-placeholder-image",
				fallbackClassName: "editor-account-placeholder-fallback"
			});
		}
		B(t), z(e, t);
	};
	V(ef, (e) => {
		W(ti) && e(tf);
	});
	var nf = U(ef, 2), rf = (e) => {
		var t = sh(), n = dl(t);
		an(n, {
			get editor() {
				return W(D);
			},
			class: "editor-content"
		});
		var r = U(n, 2);
		{
			let e = q(() => W(N).sending || W(rt));
			th(r, {
				get editor() {
					return W(D);
				},
				get enabled() {
					return W(re);
				},
				get disabled() {
					return W(e);
				}
			});
		}
		z(e, t);
	};
	V(nf, (e) => {
		W(tt) && W(D) && e(rf);
	});
	var af = U(nf, 2), sf = (e) => {
		var t = lh(), n = G(t);
		{
			let e = q(() => !W(ue) || W(N).sending || W(le) || !l() || W(N).completed), t = q(() => a()("postComponent.post"));
			k(n, {
				variant: "primary",
				shape: "circle",
				contentLayout: "icon",
				className: "editor-submit-button",
				get disabled() {
					return W(e);
				},
				onClick: () => {
					!W(ue) || W(N).sending || W(le) || !l() || W(N).completed || nl();
				},
				onfocus: ro,
				get ariaLabel() {
					return W(t);
				},
				children: (e, t) => {
					var n = ch();
					z(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		B(t), H("pointerdown", t, no, !0), z(e, t);
	};
	V(af, (e) => {
		W(de) && e(sf);
	}), B($), cl($, (e, t) => ep?.(e, t), () => ({ dragOver: (e) => X(it, e, !0) })), cl($, (e) => tp?.(e)), cl($, (e) => np?.(e)), cl($, (e, t) => rp?.(e, t), () => !0), ol($, (e) => ii = e, () => ii);
	var cf = U($, 2), lf = (e) => {
		of(e, {});
	};
	V(cf, (e) => {
		W(on) && e(lf);
	});
	var uf = U(cf, 2), df = (e) => {
		var t = dh(), n = dl(t);
		ol(n, (e) => X(A, e), () => W(A));
		var r = U(n, 2), i = (e) => {
			var t = uh();
			ol(t, (e) => X(lt, e), () => W(lt)), ul((e) => J(t, "accept", e), [() => se.join(",")]), L("change", t, ac), z(e, t);
		};
		V(r, (e) => {
			E.value || e(i);
		}), ul((e) => {
			J(n, "accept", e), n.multiple = !E.value;
		}, [() => E.value ? "image/png,image/jpeg,image/webp,image/gif,image/avif,.avif" : ta.join(",")]), L("change", n, ac), z(e, t);
	};
	V(uf, (e) => {
		W(T) && e(df);
	});
	var ip = U(uf, 2), ap = (e) => {
		var t = eg(), n = sl(t, !0);
		ul(() => il(n, W(rr))), z(e, t);
	};
	V(ip, (e) => {
		W(rr) && e(ap);
	}), B(cd), ol(cd, (e) => ri = e, () => ri);
	var op = U(cd, 2);
	{
		let e = q(() => W(oo)), t = q(() => a()("postComponent.secret_key_title")), n = q(() => a()("postComponent.secret_key_detected")), r = q(() => a()("postComponent.secret_key_post")), i = q(() => a()("postComponent.cancel")), o = q(() => ru), s = q(() => su);
		ts(op, {
			get open() {
				return W(e);
			},
			get title() {
				return W(t);
			},
			get description() {
				return W(n);
			},
			get confirmLabel() {
				return W(r);
			},
			get cancelLabel() {
				return W(i);
			},
			confirmVariant: "danger",
			get onConfirm() {
				return W(o);
			},
			get onCancel() {
				return W(s);
			},
			contentClass: "secretkey-warning-dialog"
		});
	}
	var lp = U(op, 2);
	oi(lp, {
		get src() {
			return W(lo);
		},
		get alt() {
			return W(es);
		},
		get onClose() {
			return Z;
		},
		get mediaList() {
			return W(du);
		},
		get currentIndex() {
			return W(ed);
		},
		onNavigate: function(e) {
			let t = function(e, t) {
				return e[t];
			}(W(du), e);
			t && ud.showImageFullscreen(t.src, t.alt ?? "", t.id ?? "");
		},
		get show() {
			return W(so);
		},
		set show(e) {
			X(so, e);
		}
	});
	var am = U(lp, 2), cm = (e) => {
		g(e, {
			get show() {
				return W(ns);
			},
			get x() {
				return W(rs);
			},
			get y() {
				return W(as);
			},
			children: (e, t) => {
				var n = tg(), r = sl(n, !0);
				ul(() => il(r, W(os))), z(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	V(am, (e) => {
		W(ns) && e(cm);
	}), ul((e) => {
		ld = lc(cd, 1, "post-container svelte-15ticnd", null, ld, { "editor-auto-grow": W(ea) }), uc(cd, W(na)), dd = lc($, 1, "editor-container svelte-15ticnd", null, dd, {
			"drag-over": W(it),
			"gallery-mode": W(on),
			sending: W(N).sending || W(rt),
			"editor-submit-enabled": W(de),
			"account-avatar-placeholder": W(ti)
		}), J($, "aria-label", e), J($, "aria-readonly", W(N).sending || W(rt) ? "true" : void 0), J($, "aria-disabled", void 0);
	}, [() => a()("postComponent.editor_label")]), L("click", $, function(e) {
		P() ? e.preventDefault() : e.target instanceof HTMLElement && W(D) && (ra(e.target) || W(D).commands.focus("end"));
	}), H("keydown", $, function(e) {
		P() && (!W(O)?.isCompositionInputAllowed() || !e.isComposing && e.keyCode !== 229) && (e.preventDefault(), e.stopPropagation());
	}, !0), L("keydown", $, function(e) {
		!W(D) || e.currentTarget !== e.target || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), W(D).commands.focus("end"));
	}), H("beforeinput", $, to, !0), H("paste", $, to, !0), H("cut", $, to, !0), H("drop", $, to, !0), z(e, Q);
	var lm = ll(rd);
	return s(), lm;
}
rl([
	"click",
	"keydown",
	"change"
]);
export { ig as default };

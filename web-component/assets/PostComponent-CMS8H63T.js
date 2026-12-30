import { $, $l as sl, B as cp, Bc as rh, Bi as i, Br as a, Cc as o, Ci as s, Cr as c, Do as l, Dr as u, Er as d, Fc as f, Fi as p, G, Gc as h, Gs as g, Hc as _, Hr as v, Ic as y, Ii as b, Is as x, Ja as S, K, Lc as w, Li as T, Ls as E, Mc as ee, Mr as te, Ms as ne, Oc as re, Or as ie, Ot as ae, Q as oe, Qr as se, R, Rc as ce, Ri as le, Rr as ue, Si as de, Sl as et, Sr as tt, Ti as nt, Tr as rt, Uc as it, Ur as O, Us as at, Vc as k, Vr as ot, Vs as A, Wc as st, Ws as ct, Xl as lt, Xr as ut, Y as dt, Ya as en, Yl as tn, Z as nn, Zr as rn, _i as eo, _l as j, _r as M, an, au as sn, bc as nr, bi as ra, bl as un, br as dn, ci, cl as tr, cn, cu as rr, d as ir, dc as ar, di as or, dn as sr, ei as cr, f as lr, fc as ur, fi as dr, fl as ei, fn as ns, fo as ni, gi as ri, gl as ii, gr as ai, hc as N, i as ua, ia as si, in as er, iu, jr as os, kr as di, la as ea, lc as ta, li, ln, ls as ia, lu, ma as oa, mc as sa, mi as ca, ms as la, oi, ol as da, on, oo, pc as no, pi as ro, pn as io, ps as ao, q as to, r as so, ra as co, rn as lo, sa as uo, st as es, su as ts, ti, tl, tu as is, uc as as, ui, ul, us as cs, vi as P, vr as F, wa as ls, wi as us, wr as ds, xa as ec, xc as tc, xi as nc, xr as rc, yc as ic, yr as ac, z as oc, zc as sc, zi as cc, zr as lc } from "./App-BWe8HNPG.js";
import { $ as e, B as uc, C as dc, Et as L, F as el, H, Ht as z, J as rs, M as nl, O as rl, Ot as B, Pt as V, Rt as il, St as al, W as ol, Y as t, _t as D, at as U, bt as cl, et as W, f as ll, j as ss, k as dl, mt as m, n as eu, o as tu, pt as nu, q, qt as ru, r as na, s as au, st as ou, t as su, tt as C, vt as cu, x as J, xt as Y, zt as aa } from "./index-client-w1jwvPgF.js";
import { t as uu } from "./nostrHexUtils-BhxhwxcH.js";
import { n as X } from "./relayConfigUtils-2eD6VlSs.js";
import { n as du } from "./appRuntimeEnvironment-DpZHE72H.js";
import { a as ed } from "./esm-3UplZROY.js";
var td = class {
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
}, nd = 3e3, rd = 3e4;
function id(e) {
	return JSON.stringify({
		reply: e.reply?.eventId ?? null,
		quotes: e.quotes.map((e) => e.eventId)
	});
}
function ad(e, t, n = !1, r = !1) {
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
var od = class {
	deps;
	rxNostr = null;
	eventSender = null;
	activeNip65Operations = /* @__PURE__ */ new Set();
	operationGeneration = 0;
	constructor(e, t = {}) {
		this.deps = t, e && this.setRxNostr(e), this.deps.console = t.console || (typeof window < "u" ? window.console : {}), this.deps.authStateStore = t.authStateStore || ul, this.deps.hashtagStore = t.hashtagStore || k, this.deps.mediaFreePlacementStore = t.mediaFreePlacementStore || y, this.deps.mediaGalleryStore = t.mediaGalleryStore || h, this.deps.contentWarningStore = t.contentWarningStore || sc, this.deps.contentWarningReasonStore = t.contentWarningReasonStore || ce, this.deps.keyManager = t.keyManager || o, this.deps.createImetaTagFn = t.createImetaTagFn || u, this.deps.settingsStore = t.settingsStore || f, this.deps.writeRelaysStore = t.writeRelaysStore || da, this.deps.replyQuoteState = t.replyQuoteState || to, this.deps.getClientTagFn = t.getClientTagFn || (() => tc(this.deps.settingsStore?.clientTagEnabled ?? !0)), this.deps.seckeySignerFn = t.seckeySignerFn || tn, this.deps.extractContentWithImagesFn = t.extractContentWithImagesFn, this.deps.extractContentWithEmojiTagsFn = t.extractContentWithEmojiTagsFn || (t.extractContentWithImagesFn ? (e) => ({
			content: t.extractContentWithImagesFn(e),
			emojiTags: []
		}) : us), this.deps.extractImageBlurhashMapFn = t.extractImageBlurhashMapFn || ie, this.deps.resetEditorStateFn = t.resetEditorStateFn || dn, this.deps.resetPostStatusFn = t.resetPostStatusFn || rc, this.deps.notificationPort = t.iframeMessageService || t.notificationPort || ea, this.deps.iframeMessageService = this.deps.notificationPort, this.deps.hashtagPinStore = t.hashtagPinStore || _, this.deps.saveHashtagsToHistoryFn = t.saveHashtagsToHistoryFn || cr, this.deps.clearReplyQuoteFn = t.clearReplyQuoteFn || K, this.deps.saveSensitivePayloadFn = t.saveSensitivePayloadFn || ((e) => ao.putCandidate(e));
	}
	setRxNostr(e) {
		this.eventSender && this.cancelActiveNip65Operations(!0), this.rxNostr = e, this.eventSender = new as(e, this.deps.console || console);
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
		return id(this.deps.replyQuoteState.value);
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
			...await ta.buildEvent(e.processedContent, e.hashtags, e.tags, e.pubkey, e.imageImetaMap, this.deps.createImetaTagFn, this.deps.getClientTagFn, e.contentWarningEnabled, e.contentWarningReason, e.replyQuoteTags, e.channelContext, e.emojiTags, e.failClosedContentWarning, e.publicationKind),
			pubkey: e.pubkey
		};
	}
	async buildNip22ReplyTags(e, t) {
		return A(e, t);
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
		})) : this.deps.notificationPort?.notifyPostError(e.error), e;
	}
	async saveSubmittedPostHistory(e) {
		if (!e.result.success || !this.deps.savePostHistoryFn) return;
		let t = X.sanitizeExternalRelayUrls(e.result.acceptedRelays), n = X.sanitizeExternalRelayUrls([
			...t,
			...e.additionalWriteRelays ?? [],
			...e.writeRelayHintSnapshot
		], { limit: 3 });
		try {
			let r = await ii(j, e.event.pubkey);
			await this.deps.savePostHistoryFn({
				event: e.event,
				attestation: e.attestation,
				acceptedRelays: t,
				relayHints: n
			}), ei(e.event.id, e.event.pubkey, e.result, r).catch(() => void 0);
		} catch {
			this.deps.console?.warn?.("post_history_save_failed", {
				stage: "post-history",
				reason: "unexpected"
			});
		}
	}
	captureAuthorWriteRelays() {
		return Object.freeze(X.sanitizeExternalRelayUrls([...Object.values(this.rxNostr?.getDefaultRelays() ?? {}).filter((e) => e.write).map((e) => e.url), ...this.deps.writeRelaysStore?.value ?? []]));
	}
	async publishSignedEvent(e) {
		let t = et(e.event);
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
			let s = this.deps.authStateStore, c = s.value, l = this.operationGeneration, u = Date.now(), d = u + nd, f = u + rd, p = e.authorWriteRelaySnapshot;
			if (tr() && p.length === 0) return {
				success: !1,
				fullyDelivered: !1,
				error: "no_write_relays",
				acceptedRelays: [],
				delivery: {
					authorWrite: ad([], /* @__PURE__ */ new Map(), !0),
					taggedUserRead: {},
					additional: []
				}
			};
			let G = X.sanitizeExternalRelayUrls([...e.additionalWriteRelays ?? []]), h = Array.from(new Set((e.sensitive?.structureTemplate.tags ?? e.event.tags ?? []).flatMap((e) => {
				if (!Array.isArray(e) || e[0] !== "p") return [];
				let t = e[1];
				return uu(t) ? [t] : [];
			}))), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), K = Promise.resolve(), w;
			e.event?.pubkey && ii(j, e.event.pubkey).then((e) => {
				w = e;
			});
			let T, E, ee, te = !1, ne = /* @__PURE__ */ new Set(), re = [], ie = !0, oe = !0, se = !1, R, ce = !1, le = sa(a, [...p, ...G], h.length > 0), ue = () => le.update([
				...p,
				...G,
				...ne
			], [...y].filter(([, e]) => e.accepted).map(([e]) => e), ie && h.length > 0, p.length === 0 || !ie && h.some((e) => v.get(e) !== "found")), de = new AbortController(), et, tt = new Promise((e) => {
				et = e;
			}), nt, rt = new Promise((e) => {
				nt = e;
			}), it = () => {
				oe = !1, ie = !1, de.abort();
				for (let e of ne) {
					let t = y.get(e);
					!t?.accepted && !t?.rejected && y.set(e, {
						...t,
						unconfirmed: !0,
						...se ? {} : { timedOut: !0 }
					});
				}
				ce = !0, ue(), le.finish(se), nt();
			}, O = new N(12e3, (e) => {
				e === "cancelled" && (se = !0), it();
			});
			no(a, O);
			let at = {
				acknowledged: () => t,
				cancel: () => {
					oe && (oe = !1, se = !0, ie = !1, et(), O.finish("cancelled"));
				}
			};
			this.activeNip65Operations.add(at);
			let k = () => {
				if (!oe || ce || te || Date.now() >= f) return !1;
				let n = s.value;
				return l !== this.operationGeneration || this.rxNostr !== a || this.eventSender !== i || !lu(n, c) || !n.isAuthenticated || n.pubkey !== e.sessionPubkey || !t && e.isCurrent?.() === !1 ? (at.cancel(), !1) : !0;
			}, ot = (e) => {
				let t = g.get(e);
				return t || (t = {
					authorWrite: !1,
					additional: !1,
					recipients: /* @__PURE__ */ new Set()
				}, g.set(e, t)), t;
			};
			p.forEach((e) => {
				ot(e).authorWrite = !0;
			}), G.forEach((e) => {
				ot(e).additional = !0;
			});
			let A = (i, a, s = !0, c = y) => {
				if (ce) return;
				s && i.error && (R = i.error);
				let l = new Set(X.sanitizeExternalRelayUrls(i.acceptedRelays)), u = new Map((i.rejectedRelays ?? []).map((e) => [X.normalizeExternalRelayUrl(e.relay) ?? e.relay, e])), d = new Set(X.sanitizeExternalRelayUrls(i.timedOutRelays)), f = new Set(X.sanitizeExternalRelayUrls(i.authRequiredRelays));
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
					x.has(e) || y.set(e, t?.accepted ? { unconfirmed: !0 } : { ...t }), t?.accepted && st(e);
				}
				c === y && !t && [...y.values()].some((e) => e.accepted) && (t = !0, n = {
					success: !0,
					eventId: ee?.id ?? e.event.id,
					acceptedRelays: [...y].filter(([, e]) => e.accepted).map(([e]) => e),
					deliveryPending: !0,
					deliverySettled: o
				}, r(n)), ue();
			}, st = (t) => {
				let n = e.sensitive;
				if (!n || S.has(t)) return;
				S.add(t), E ??= t;
				let r = [...b].filter(([, e]) => e.accepted).map(([e]) => e), a = K.then(async () => {
					try {
						await this.deps.saveSensitivePayloadFn?.({
							event: e.event,
							attestation: n.payloadAttestation,
							acceptedRelays: r,
							relayHints: [...g.keys()],
							...typeof w == "number" ? { localWriteScope: {
								ownerPubkeyHex: e.event.pubkey,
								expectedRevision: w,
								isActive: () => k()
							} } : {}
						});
					} catch {
						this.deps.console?.warn?.("sensitive_payload_cache_save_failed", {
							stage: "payload-publish",
							reason: "storage"
						});
					}
				});
				K = a, T ??= a.then(async () => {
					if (!k()) return null;
					try {
						let e = await n.signStructure(E);
						return k() ? (ee = e, e) : null;
					} catch {
						return te = !0, R = "post_error", null;
					}
				});
				let o = (async () => {
					if (await a, !k()) return;
					let e = await T;
					if (!e || !k() || x.has(t)) return;
					x.add(t), y.set(t, { unconfirmed: !0 });
					let n = await i.sendEvent(e, {
						targetRelays: [t],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: de.signal,
						operation: O,
						onProgress: (e) => A(e, [t], !1)
					});
					A(n, [t]);
				})().catch(() => {
					R = "post_network_error";
				});
				re.push(o);
			}, ct = (t) => {
				for (let n of X.sanitizeExternalRelayUrls(t)) {
					if (!k() || ne.has(n)) continue;
					ne.add(n), ue();
					let t = i.sendEvent(e.event, {
						targetRelays: [n],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: de.signal,
						operation: O,
						onProgress: (e) => A(e, [n], !1, b)
					}).then((e) => A(e, [n], !0, b)).catch(() => A({
						success: !1,
						error: "post_network_error"
					}, [n], !0, b));
					re.push(t);
				}
			}, lt = (t) => {
				if (!k() || !ie) return;
				if (e.sensitive) {
					ct(t);
					return;
				}
				let n = X.sanitizeExternalRelayUrls(t).filter((e) => !ne.has(e));
				if (n.length === 0) return;
				n.forEach((e) => ne.add(e)), ue();
				let r = i.sendEvent(e.event, {
					targetRelays: n,
					includeDefaultWriteRelays: !1,
					waitForAllRelays: !0,
					authDeadlineAt: f,
					settleSignal: de.signal,
					operation: O,
					onProgress: (e) => A(e, n, !1)
				}).then((e) => A(e, n)).catch(() => {
					R = "post_network_error";
					for (let e of n) y.has(e) || y.set(e, { unconfirmed: !0 });
				});
				re.push(r);
			};
			try {
				let t = X.sanitizeExternalRelayUrls([...p, ...G]);
				if (e.sensitive) t.length === 0 && (R = "no_write_relays"), ct(t);
				else {
					t.forEach((e) => ne.add(e));
					let n = i.sendEvent(e.event, {
						targetRelays: t,
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: f,
						settleSignal: de.signal,
						operation: O,
						onProgress: (e) => A(e, t, !1)
					}).then((e) => A(e, t)).catch(() => {
						R = "post_network_error";
						for (let e of t) y.has(e) || y.set(e, { unconfirmed: !0 });
					});
					re.push(n);
				}
				let n = h.map(async (t) => {
					try {
						let n = this.deps.nip65ReadRelayLookupFn ? await this.deps.nip65ReadRelayLookupFn(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: O,
							resolveOnReadRoute: !0
						}) : await ae(a).lookup(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: d,
							operation: O,
							resolveOnReadRoute: !0
						});
						if (!ie || !k()) return;
						let r = X.sanitizeExternalRelayUrls(n.readRelays);
						_.set(t, new Set(r)), v.set(t, r.length > 0 ? "found" : "unavailable"), r.forEach((e) => ot(e).recipients.add(t)), lt(r);
					} catch {
						ie && k() && (_.set(t, /* @__PURE__ */ new Set()), v.set(t, "unavailable"));
					}
				}), r = {};
				n.length > 0 && await Promise.race([
					Promise.all(n),
					tt,
					rt,
					new Promise((e) => {
						O.schedule(r, d, e);
					})
				]), O.unschedule(r), ie = !1;
				for (let e of h) v.has(e) || (_.set(e, /* @__PURE__ */ new Set()), v.set(e, se ? "cancelled" : "unavailable"));
				ue(), await Promise.race([(async () => {
					let e = 0;
					for (; e < re.length;) {
						let t = re.slice(e);
						e = re.length, await Promise.all(t);
					}
				})(), rt]), it(), await K;
				let o = (t, n = !1, r = !1) => ad(t, y, n, r || e.sensitive !== void 0 && se), s = o(p, p.length === 0), c = Object.fromEntries(h.map((e) => {
					let t = [..._.get(e) ?? []], n = v.get(e);
					return [e, o(t, n === "unavailable", n === "cancelled")];
				})), l = G.length > 0 ? [o(G)] : [], u = {
					authorWrite: s,
					taggedUserRead: c,
					additional: l
				}, g = X.sanitizeExternalRelayUrls([...y.entries()].filter(([, e]) => e.accepted).map(([e]) => e)), x = [...y.values()].flatMap((e) => e.rejected ? [e.rejected] : []), S = [...y.entries()].filter(([, e]) => e.timedOut).map(([e]) => e), w = [...y.entries()].filter(([, e]) => e.authRequired).map(([e]) => e), T = g.length > 0, E = s.acceptedRelays.length > 0 && Object.values(c).every((e) => e.acceptedRelays.length > 0) && l.every((e) => e.acceptedRelays.length > 0), te = S.length > 0 || [...y.values()].some((e) => e.unconfirmed), oe = T ? void 0 : e.sensitive && [...b.values()].some((e) => e.accepted) ? "postComponent.error.sensitive_partial_publish" : R ?? (te ? "post_timeout" : "post_rejected");
				return {
					success: T,
					fullyDelivered: E,
					...oe ? { error: oe } : {},
					...T ? { eventId: ee?.id ?? e.event.id } : {},
					acceptedRelays: g,
					...x.length ? { rejectedRelays: x } : {},
					...S.length ? { timedOutRelays: S } : {},
					...w.length ? { authRequiredRelays: w } : {},
					delivery: u
				};
			} finally {
				ce = !0, O.finish("complete"), at.cancel(), this.activeNip65Operations.delete(at);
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
			return lu(a, r) && a.isAuthenticated && a.pubkey === e.sessionPubkey && this.rxNostr === n && this.eventSender === t && this.operationGeneration === i;
		}, s = async (t) => {
			if (ts(this.deps.authStateStore, e.sessionPubkey), !o()) throw Error("post_event_runtime_changed");
			if (e.signer && !a) throw Error("nostr_sign_event_not_supported");
			let n = ia(t), r = a ? await a(n.signerTemplate) : t;
			if (!o()) throw Error("post_event_session_changed");
			let i = cs(n.expectedTemplate, r, e.sessionPubkey), s = et(i);
			if (!s) throw Error("post_error");
			return s;
		}, c = e.splitSensitiveContent && e.event.tags.some((e) => e[0] === "content-warning"), l = null, u;
		try {
			u = await s(c ? x(e.event.kind, e.event.content, e.sessionPubkey, e.event.created_at) : e.event);
		} catch (e) {
			return this.notifyPostFailure(sn(e) ?? "post_error");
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
					let n = await s(E(e.event, u.event.id, t));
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
		let G = !o();
		return this.finalizeSubmittedPost(G ? {
			...p,
			preserveComposerContent: !0
		} : p, e.hashtags, e.rqNotifyOptions, !G && this.getReplyQuoteIdentity() === e.replyQuoteIdentity);
	}
	validatePost(e) {
		let t = this.deps.authStateStore;
		return ar.validatePost(e, t.value.isAuthenticated, !!this.rxNostr);
	}
	async resolveSubmissionSigner(e) {
		let { auth: t, sessionPubkey: n, keyManager: r, windowObj: i } = e, a = () => sl({
			auth: t,
			pubkey: t.pubkey,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => i?.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn?.(e),
				parentClient: () => this.deps.getParentClientSignerFn?.(),
				nosskey: (e, t) => is(this.deps.authStateStore, e, t),
				getSecretKey: (e) => lt(r, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn ? this.deps.seckeySignerFn(e) : tn(e)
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
		let r = ur(e), i = this.deps.settingsStore.quoteNotificationEnabled, a = this.deps.replyQuoteService?.extractInlineQuoteTags?.(r, i) ?? new R().extractInlineQuoteTags(r, i), o = this.deps.replyQuoteState.value;
		if (o.quotes.length > 0) {
			let e = this.deps.replyQuoteService || new R(), t = new Set(a.filter((e) => e[0] === "q").map((e) => e[1])), n = o.quotes.filter((e) => !t.has(cp(e))).map((t) => oc(t) ?? e.generateNostrUri(t.eventId, t.relayHints, t.authorPubkey));
			n.length > 0 && (r = `${r.trimEnd()}
${n.join("\n")}`.trim());
		}
		let s = this.validatePost(r);
		if (!s.valid) return this.notifyPostFailure(s.error);
		if (!this.eventSender) return this.notifyPostFailure("nostr_not_ready");
		try {
			let e = this.deps.authStateStore, i = rr(e), o = e.value, s = this.deps.hashtagStore, { hashtags: c, tags: l } = this.getHashtagArrays(s), u = this.deps.keyManager, d = this.deps.window || (typeof window < "u" ? window : void 0), f = this.deps.contentWarningStore.value, p = this.deps.contentWarningReasonStore.value, G = this.deps.settingsStore.failClosedContentWarning === !0, h = this.deps.channelContextState?.value ?? null, g = Object.freeze(X.sanitizeExternalRelayUrls(h?.channelRelays)), _ = this.captureAuthorWriteRelays();
			if (tr() && _.length === 0) return this.notifyPostFailure("no_write_relays");
			let v = X.sanitizeExternalRelayUrls(this.deps.writeRelaysStore?.value ?? []), y = this.deps.replyQuoteState.value, b, x = this.getReplyQuoteNotifyOptions(), S = y.reply?.referencedEvent ?? null;
			if (y.reply && !h && (!S || S.id !== y.reply.eventId || y.reply.authorPubkey && S.pubkey !== y.reply.authorPubkey)) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			let K = at({
				channel: !!h,
				hasReply: !!y.reply,
				...S ? { replyKind: S.kind } : {}
			});
			if (K === null) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			if (y.reply || y.quotes.length > 0) {
				let e = this.deps.replyQuoteService || new R();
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
					else if (K === 1111) {
						let t = S ? await this.buildNip22ReplyTags(S, y.reply.relayHints[0] ?? "") : null;
						if (!t) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
						if (b.push(...t), K === 1111) {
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
				e && n.some((t) => t[0] === "p" && t[1] === e) && (w[e] = X.sanitizeExternalRelayUrls([...w[e] ?? [], ...t]));
			}, E = this.deps.replyQuoteService || new R();
			y.reply && T(y.reply.authorPubkey, y.reply.relayHints, E.buildReplyTags(y.reply));
			for (let e of y.quotes) e.quoteNotificationEnabled && T(e.authorPubkey, e.relayHints, E.buildQuoteTags(e, !0));
			if (a.length > 0) {
				b ||= [];
				let e = new Set(b.filter((e) => e[0] === "q").map((e) => e[1])), t = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
				for (let n of a) n[0] === "q" && !e.has(n[1]) ? (b.push(n), e.add(n[1])) : n[0] === "p" && !t.has(n[1]) && (b.push(n), t.add(n[1]));
			}
			let ee = uo(r);
			if (ee.length) {
				b ??= [];
				let e = new Set([...b, ...l].filter((e) => e[0] === "p").map((e) => e[1]));
				for (let { pubkey: t, relayHints: n } of ee) e.has(t) || (b.push(["p", t]), e.add(t)), T(t, n, [["p", t]]);
			}
			let te = await this.resolveSubmissionSigner({
				auth: o.type === "nosskey" ? o : e.value,
				sessionPubkey: i,
				keyManager: u,
				windowObj: d
			});
			if ("failure" in te) return te.failure;
			try {
				let e = await this.buildSubmissionEvent({
					processedContent: r,
					hashtags: c,
					tags: l,
					pubkey: te.pubkey,
					imageImetaMap: t,
					contentWarningEnabled: f,
					contentWarningReason: p,
					failClosedContentWarning: G,
					publicationKind: K,
					replyQuoteTags: b,
					channelContext: h,
					emojiTags: n
				});
				return await this.sendPreparedEvent({
					event: e,
					sessionPubkey: i,
					hashtags: c,
					rqNotifyOptions: x,
					...te.credentials,
					additionalWriteRelays: g,
					discoveryRelaysByRecipient: w,
					splitSensitiveContent: G,
					authorWriteRelaySnapshot: _,
					writeRelayHintSnapshot: v,
					replyQuoteIdentity: id(y)
				});
			} catch (e) {
				let t = sn(e);
				return t ? this.notifyPostFailure(t) : this.handleSubmissionError(te.errorLabel);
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
		if (t === k) try {
			let e = rh();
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
			m: r[e]?.m ?? di(e),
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
		let t = this.deps.hashtagPinStore, n = st(this.getHashtagArrays(this.deps.hashtagStore).hashtags, t);
		if (t.replace(n), this.applyEmptyStateToEditor(e), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), n.length > 0) {
			let t = " " + n.map((e) => "#" + e).join(" ");
			e.commands.insertContent(t);
		}
		e.commands.setTextSelection(1);
	}
};
function sd(e, t, n) {
	e.isUploading = t, n !== void 0 && (e.uploadErrorMessage = n);
}
function cd({ getCurrentEditor: e, getFileInput: t, getImageOxMap: n, getImageXMap: r, getUploadFailedText: i, updateUploadState: a, setUploadErrorMessage: o, uploadFiles: s }) {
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
var Z = al({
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
}), ld;
function ud() {
	ld !== void 0 && (clearTimeout(ld), ld = void 0);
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
		ud(), Z.floatingMessageX = e, Z.floatingMessageY = t, Z.floatingMessageText = n, Z.showFloatingMessage = !0, ld = setTimeout(() => {
			Z.showFloatingMessage = !1, ld = void 0;
		}, r);
	},
	hideFloatingMessage: () => {
		ud(), Z.showFloatingMessage = !1;
	}
}, dd = t("<div class=\"video-wrapper svelte-aw59wn\"><video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\" class=\"gallery-video svelte-aw59wn\" draggable=\"false\"><track kind=\"captions\"/></video>  <div class=\"video-drag-overlay svelte-aw59wn\" aria-hidden=\"true\"></div></div>"), ef = t("<div class=\"audio-card svelte-aw59wn\"><div class=\"audio-drag-handle svelte-aw59wn\"><span class=\"audio-badge svelte-aw59wn\"> </span> <span class=\"audio-name svelte-aw59wn\"> </span></div> <audio controls=\"\" preload=\"metadata\" class=\"gallery-audio svelte-aw59wn\" draggable=\"false\"> </audio></div>"), tf = t("<div role=\"group\"><div><!> <!> <!> <!></div> <!></div>"), nf = {
	hash: "svelte-aw59wn",
	code: ".gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .video-wrapper.svelte-aw59wn {position:relative;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-touch-callout:none;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-user-select:none;user-select:none;}.gallery-item.svelte-aw59wn,\n    .video-drag-overlay.svelte-aw59wn {cursor:grab;}.gallery-item.svelte-aw59wn:active,\n    .video-drag-overlay.svelte-aw59wn:active {cursor:grabbing;}.gallery-item.is-disabled.svelte-aw59wn,\n    .gallery-item.is-disabled.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn),\n    .gallery-item.is-disabled.svelte-aw59wn .video-drag-overlay:where(.svelte-aw59wn) {cursor:not-allowed;}.gallery-item.is-disabled.svelte-aw59wn {opacity:0.72;}.gallery-item.svelte-aw59wn {display:inline-flex;flex-shrink:0;height:var(--media-gallery-item-height, 180px);overflow:visible;transition:transform 0.15s ease,\n            opacity 0.15s ease;.circle {width:40px;height:40px;}}.gallery-item-media.svelte-aw59wn {height:100%;border-radius:var(--radius);overflow:hidden;display:flex;align-items:center;justify-content:center;}.gallery-item-media[role=\"button\"].svelte-aw59wn {cursor:pointer;background-color:transparent;}.gallery-video.svelte-aw59wn {object-fit:cover;display:block;height:100%;}.gallery-item-media.svelte-aw59wn .gallery-image,\n    .is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {min-width:100px;max-width:var(--media-gallery-max-width, 180px);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {aspect-ratio:var(--gallery-placeholder-aspect-ratio, auto);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn):not(.has-placeholder-dimensions) {width:var(--media-gallery-max-width, 180px);}.gallery-item-media.svelte-aw59wn .gallery-image {-webkit-drag:none;}.gallery-item-media.svelte-aw59wn .gallery-image.image-loading {opacity:0;}.video-wrapper.svelte-aw59wn {width:var(--media-gallery-max-width, 180px);height:100%;}.gallery-video.svelte-aw59wn {width:100%;}.video-drag-overlay.svelte-aw59wn {position:absolute;inset:0 0 50px;z-index:1;}.audio-card.svelte-aw59wn {box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:8px;width:var(--media-gallery-max-width, 180px);height:100%;padding:8px;background-color:light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));}.audio-drag-handle.svelte-aw59wn {display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:0;\n        /* 右上の削除ボタン・コピーボタンを避ける */padding-right:44px;overflow:hidden;}.audio-badge.svelte-aw59wn {padding:2px 8px;border-radius:999px;font-size:0.75rem;line-height:1.5;background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));}.audio-name.svelte-aw59wn {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.8125rem;}.gallery-audio.svelte-aw59wn {display:block;width:100%;min-width:0;}\n\n    @media (hover: none) and (pointer: coarse) {.video-drag-overlay.svelte-aw59wn {display:none;}\n    }"
};
e([
	"click",
	"keydown",
	"contextmenu"
]);
var rf = t("<div><!></div>"), af = {
	hash: "svelte-1d262pa",
	code: ".media-gallery.sending {background-color:color-mix(\n            in srgb,\n            var(--window) 82%,\n            var(--surface-button) 18%\n        );cursor:not-allowed;}.media-gallery.sending .gallery-item {cursor:not-allowed;}.gallery-item-wrapper.svelte-1d262pa {height:100%;position:relative;display:inline-flex;align-items:center;}\n\n    /* 挿入位置インジケーターバー */.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before,\n    .gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {content:\"\";position:absolute;top:0;bottom:0;width:8px;background:var(--theme, #2196f3);border-radius:var(--radius);z-index:10;pointer-events:none;}.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before {left:-5px;}.gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {right:-5px;}"
};
function of(e) {
	if (!e || !e.types) return !1;
	try {
		return Array.from(e.types).some((e) => e === "application/x-tiptap-node");
	} catch {
		return !1;
	}
}
function sf(e) {
	if (!e) return !1;
	try {
		return Array.from(e.types).includes("Files") || e.files && e.files.length > 0;
	} catch {
		return !!(e.files && e.files.length > 0);
	}
}
function cf(e) {
	let t = e.__postStatus;
	return (typeof t == "function" ? t() : t)?.sending === !0;
}
function lf(e) {
	return typeof e.__uploadFiles == "function";
}
function uf(e, t) {
	let n = function(e) {
		let t = B(!1);
		function n(n) {
			if (cf(e) || !lf(e)) {
				n.preventDefault(), L(t, !1), e.classList.remove("drag-over");
				return;
			}
			let r = n.dataTransfer, i = of(r);
			sf(r) && !i ? (n.preventDefault(), U(t) || (L(t, !0), e.classList.add("drag-over"))) : U(t) && (L(t, !1), e.classList.remove("drag-over"));
		}
		function r(n) {
			U(t) && (L(t, !1), e.classList.remove("drag-over"));
		}
		async function i(n) {
			if (L(t, !1), e.classList.remove("drag-over"), cf(e) || !lf(e)) {
				n.preventDefault();
				return;
			}
			let r = n.dataTransfer;
			if (!of(r) && r?.files && r.files.length > 0) {
				let t = e;
				typeof t.__uploadFiles == "function" && (n.preventDefault(), t.__uploadFiles(r.files));
			}
		}
		return e.addEventListener("dragover", n), e.addEventListener("dragleave", r), e.addEventListener("drop", i), { destroy() {
			e.removeEventListener("dragover", n), e.removeEventListener("dragleave", r), e.removeEventListener("drop", i);
		} };
	}(e);
	function r(n) {
		if (cf(e) || !lf(e)) {
			n.preventDefault(), t.dragOver(!1);
			return;
		}
		let r = n.dataTransfer, i = of(r);
		sf(r) && !i ? t.dragOver(!0) : t.dragOver(!1);
	}
	function i(e) {
		t.dragOver(!1);
	}
	function a(n) {
		t.dragOver(!1), (cf(e) || !lf(e)) && n.preventDefault();
	}
	return e.addEventListener("dragover", r), e.addEventListener("dragleave", i), e.addEventListener("drop", a), { destroy() {
		n?.destroy?.(), e.removeEventListener("dragover", r), e.removeEventListener("dragleave", i), e.removeEventListener("drop", a);
	} };
}
function df(e) {
	function t(t) {
		if (cf(e)) {
			t.preventDefault();
			return;
		}
		if (!t.clipboardData) return;
		let n = P(t.clipboardData);
		n.length !== 0 && (t.preventDefault(), lf(e) && e.__uploadFiles?.(n));
	}
	return e.addEventListener("paste", t), { destroy() {
		e.removeEventListener("paste", t);
	} };
}
function ep(e) {
	function t(e) {
		let t = e.target;
		if (t && (t.closest(".editor-image-button[data-dragging=\"true\"]") || t.closest(".custom-emoji-drag-target[data-dragging=\"true\"]"))) {
			let t = e.touches[0], n = ca.querySelector(".tiptap-editor");
			if (n) {
				let r = n.getBoundingClientRect(), i = t.clientY < r.top + 120, a = t.clientY > r.bottom - 120;
				if (!i && !a) return e.preventDefault(), !1;
			}
		}
	}
	function n(e) {
		let t = ca.querySelectorAll(".drop-zone-indicator");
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
function tp(e, t = !0) {
	function n(n) {
		if (t && !n.defaultPrevented && (n.ctrlKey || n.metaKey) && (n.key === "Enter" || n.key === "NumpadEnter")) {
			let t = e, r = t.__currentEditor, i = typeof r == "function" ? r() : r;
			if (ut(n, i?.view)) return;
			n.preventDefault();
			let a = t.__hasPostingCapability, o = typeof a == "function" ? a() : a, c = t.__hasStoredKey, l = typeof c == "function" ? c() : c, u = t.__postStatus, d = typeof u == "function" ? u() : u, f = i ? s(i) : "";
			!d?.sending && f.trim() && (o ?? l) && t.__submitPost?.();
		}
	}
	return e.addEventListener("keydown", n), { destroy() {
		e.removeEventListener("keydown", n);
	} };
}
function np({ updatePostStatus: e, clearContentAfterSuccess: t, onPostSuccess: n }) {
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
async function rp(e) {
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
function ip(e) {
	return e.dimensions && e.dimensions.width > 0 && e.dimensions.height > 0 ? {
		width: e.dimensions.width,
		height: e.dimensions.height
	} : ro(e.dim) || {};
}
function ap(e) {
	if (!e.mediaFreePlacement) return e.galleryItems.filter((e) => !e.isPlaceholder && e.type !== "audio").map((e) => {
		let t = ip({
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
			let n = ip({ dim: e.attrs.dim });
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
	}), e.includeTemporaryGallery ? [...t, ...ap({
		...e,
		mediaFreePlacement: !1
	})] : t;
}
function op(e) {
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
async function sp(e) {
	let { input: t, postHistoryRepositoryImpl: n = la, postMediaCacheRepositoryImpl: r = lo } = e;
	await n.putPostedEvent(t);
	let i = ne(t.event).map((e) => e.url).filter(Boolean);
	i.length !== 0 && await r.linkEventIdByUrls({
		eventId: t.event.id,
		urls: i
	});
}
function n() {
	throw Error("Host-owned Composer behavior is unavailable in the Full Web Component.");
}
var lp = n, up = n, dp = t("<div class=\"hashtag-actions svelte-1l9ykoa\"><button type=\"button\"><span aria-hidden=\"true\"></span></button> <button type=\"button\" class=\"hashtag-action-button hashtag-delete-button svelte-1l9ykoa\"><span class=\"svg-icon hashtag-action-icon hashtag-delete-icon svelte-1l9ykoa\" aria-hidden=\"true\"></span></button></div>"), em = {
	hash: "svelte-1l9ykoa",
	code: ".hashtag-pin-popover {z-index:96;outline:none;}.hashtag-actions.svelte-1l9ykoa {display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);}.hashtag-action-button.svelte-1l9ykoa {display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:none;border-radius:var(--radius);background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}.hashtag-action-button.svelte-1l9ykoa:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}\n\n    @media (hover: hover) {.hashtag-action-button.svelte-1l9ykoa:hover {background:var(--btn-bg);}\n    }.hashtag-action-icon.svelte-1l9ykoa {width:22px;height:22px;}.hashtag-pin-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-6b6565705f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-pin-icon.pinned.svelte-1l9ykoa {--svg: var(--theme);mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-delete-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
e([
	"pointerdown",
	"mousedown",
	"click"
]);
var tm = 200, nm;
function rm(e, t, n) {
	return (nm ??= new un(j)).save(e, t, n);
}
var im = new class {
	pending = !1;
	votePending = /* @__PURE__ */ new Set();
	lastVoteCreatedAt = /* @__PURE__ */ new Map();
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? ul,
			keyManager: e.keyManager ?? o,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => nr.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => ic.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? tn,
			getClientTag: e.getClientTag ?? (() => tc(f.clientTagEnabled)),
			now: e.now ?? Date.now,
			saveEvent: e.saveEvent ?? rm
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
				build: ({ pubkey: t, authorWriteRelays: n, createdAt: r, clientTag: i }) => ct({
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
			let n = X.sanitizeExternalRelayUrls([...e.pollRelays], { limit: X.EXTERNAL_INPUT_RELAY_LIMIT });
			return await this.signAndPublish({
				publisher: e.publisher,
				isCurrent: e.isCurrent,
				invalidError: "poll_vote_invalid",
				additionalWriteRelays: n,
				build: ({ pubkey: n, createdAt: r, clientTag: i }) => {
					let a = `${n}:${t}`, o = this.lastVoteCreatedAt.get(a), s = g({
						vote: e.vote,
						pubkey: n,
						clientTag: i,
						createdAt: o === void 0 ? r : Math.max(r, o + 1)
					});
					return s && co(this.lastVoteCreatedAt, a, s.created_at, tm), s;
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
			let r = () => lu(this.deps.authStateStore.value, t) && t.isAuthenticated && t.pubkey === n && e.isCurrent(), i = () => {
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
			let s = sl({
				auth: t,
				pubkey: n,
				isActive: r,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => is(this.deps.authStateStore, e, t),
					getSecretKey: (e) => lt(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), c = s instanceof Promise ? await s : s;
			if (i(), !c.ok) throw Error("nostr_sign_event_not_supported");
			let l = ia(o), u = await c.signer.signEvent(l.signerTemplate);
			i();
			let d = cs(l.expectedTemplate, u, n);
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
			let t = sn(e);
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
}(), am = t("<div class=\"editor-account-placeholder svelte-15ticnd\" aria-hidden=\"true\"><!></div>"), om = t("<!> <!>", 1), sm = t("<div class=\"plane-icon svg-icon svelte-15ticnd\"></div>"), cm = t("<div class=\"editor-submit-button-container svelte-15ticnd\"><!></div>"), lm = t("<input type=\"file\" data-file-picker=\"attachment\" multiple=\"\" style=\"display: none;\" class=\"svelte-15ticnd\"/>"), um = t("<input type=\"file\" data-file-picker=\"media\" style=\"display: none;\" class=\"svelte-15ticnd\"/> <!>", 1), dm = t("<div class=\"upload-error svelte-15ticnd\"> </div>"), eh = t("<div class=\"svelte-15ticnd\"> </div>"), th = t("<div data-post-editor-root=\"\"><div role=\"textbox\" tabindex=\"-1\"><!> <!> <!></div> <!> <!> <!></div> <!> <!> <!>", 1), nh = {
	hash: "svelte-15ticnd",
	code: ".editor-profile-mention {color:var(--accent-color, currentColor);font-weight:600;overflow-wrap:anywhere;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {width:100%;flex:1 1 auto;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content {display:flex;flex-direction:column;}.post-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {min-height:0;}.editor-content,\n  .tiptap-editor {height:100%;}.post-container.svelte-15ticnd {max-width:800px;align-items:stretch;overflow:visible;--post-editor-block-padding: 10px;--post-editor-line-height: 30px;--post-editor-submit-button-size: 40px;--post-editor-submit-button-inline-inset: 14px;}.upload-error.svelte-15ticnd {color:#c62828;font-size:0.9rem;margin-bottom:10px;width:100%;text-align:left;}.editor-container.svelte-15ticnd {min-height:var(--post-editor-min-height, 92px);height:var(--post-editor-target-height, auto);max-height:var(--post-editor-target-height, auto);position:relative;cursor:text;outline:none;background:var(--surface-editor);-webkit-tap-highlight-color:transparent;overflow:hidden;}.post-container.editor-auto-grow.svelte-15ticnd,\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {flex:0 0 auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {height:auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd) {min-height:0;max-height:none;}.post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {min-height:calc(\n      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );max-height:calc(\n      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );}.editor-account-placeholder {position:absolute;top:11px;left:14px;z-index:3;width:28px;height:28px;pointer-events:none;user-select:none;-webkit-user-select:none;}.editor-account-placeholder-avatar {display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--radius);}.editor-account-placeholder-image,\n  .editor-account-placeholder-fallback {display:block;width:100%;height:100%;border-radius:var(--radius);}.editor-account-placeholder-image {opacity:0.5;object-fit:cover;}.editor-account-placeholder-fallback[data-loading=\"true\"] {visibility:hidden;\n    animation: none;}.editor-container.account-avatar-placeholder.svelte-15ticnd\n    p.is-editor-empty:first-child::before {padding-left:38px;}.editor-container.sending.svelte-15ticnd {background:color-mix(\n      in srgb,\n      var(--surface-editor) 82%,\n      var(--surface-button) 18%\n    );cursor:not-allowed;}.editor-container.sending.svelte-15ticnd .tiptap-editor {cursor:not-allowed;opacity:0.72;}.editor-container.editor-submit-enabled.sending.svelte-15ticnd .tiptap-editor {pointer-events:none;}.editor-container.sending.svelte-15ticnd .editor-image-button,\n  .editor-container.sending.svelte-15ticnd .custom-emoji-drag-target,\n  .editor-container.sending.svelte-15ticnd .media-delete-btn {pointer-events:none;}.editor-container.editor-submit-enabled.svelte-15ticnd .tiptap-editor {padding-inline-end:calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));}.editor-submit-button-container.svelte-15ticnd {position:absolute;inset-inline-end:var(--post-editor-submit-button-inline-inset);bottom:var(--post-editor-block-padding);z-index:4;}.post-container.editor-auto-grow.svelte-15ticnd .editor-submit-button-container:where(.svelte-15ticnd) {bottom:calc(\n      var(--post-editor-block-padding) +\n        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /\n        2\n    );}.editor-submit-button {width:var(--post-editor-submit-button-size);height:var(--post-editor-submit-button-size);flex:0 0 var(--post-editor-submit-button-size);}button.editor-submit-button .plane-icon.svg-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-70617065722d706c616e652d736f6c69642d66756c6c2e737667);margin-inline-end:1px;margin-top:1px;}\n\n  /* 中身がずれないよう、border ではなく内側の outline で囲む */.editor-container.drag-over.svelte-15ticnd {outline:3px dashed var(--theme);outline-offset:-6px;background:color-mix(in srgb, var(--surface-editor), var(--theme) 8%);}\n\n  /* 画像・アンケートカードのドラッグ中は行間のバーで位置を示すため、テキスト用のドロップカーソルを隠す */.block-node-dragging > .tiptap-dropcursor {display:none !important;}\n\n  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */.editor-container.gallery-mode.svelte-15ticnd .tiptap-dropcursor {display:none !important;}\n\n  /* Tiptapエディターのスタイル */.tiptap-editor {display:block;padding:var(--post-editor-block-padding);font-family:inherit;font-size:1.25rem;line-height:var(--post-editor-line-height);outline:none;overflow-y:auto;overflow-x:hidden;scroll-padding-bottom:16px;scroll-behavior:auto;will-change:scroll-position;transform:translateZ(0);-webkit-tap-highlight-color:transparent;.editor-paragraph {margin:0;padding:0;color:var(--text);position:relative;z-index:2;word-break:normal;overflow-wrap:anywhere;line-break:loose;white-space:break-spaces;}.hashtag {color:var(--hashtag-text);font-weight:600;background:var(--hashtag-bg);padding:2px 4px;border-radius:var(--radius);word-break:break-all;}\n\n    /* 下辺の角丸を消し、固定中の下線を端までまっすぐにする */.hashtag.pinned {box-shadow:inset 0 -2px 0 var(--theme);border-end-start-radius:0;border-end-end-radius:0;}\n\n    /* 入力中のサジェスト装飾で分割された span を1つのハッシュタグとしてつなげる */.hashtag.hashtag-split-head {padding-inline-end:0;border-start-end-radius:0;border-end-end-radius:0;}.hashtag.hashtag-split-tail {padding-inline-start:0;border-start-start-radius:0;border-end-start-radius:0;}.preview-link {color:var(--link);word-break:break-all;}.preview-link:visited {color:var(--link-visited);}p.is-editor-empty:first-child::before {color:var(--text);content:attr(data-placeholder);float:left;height:0;pointer-events:none;opacity:0.6;\n      animation: svelte-15ticnd-editor-placeholder-enter var(--motion-enter) ease-out;}.toolbar-caret {display:inline-block;width:0;height:1.5em;margin-left:-1px;border-left:2px solid var(--text);vertical-align:-0.25em;pointer-events:none;\n      animation: svelte-15ticnd-toolbar-caret-blink 1s steps(1) infinite;}}\n\n  @keyframes svelte-15ticnd-editor-placeholder-enter {\n    from {\n      opacity: 0;\n    }\n  }\n\n  @keyframes svelte-15ticnd-toolbar-caret-blink {\n    0%,\n    49% {\n      opacity: 1;\n    }\n    50%,\n    100% {\n      opacity: 0;\n    }\n  }\n\n  /* ドロップゾーンのフェードアウトアニメーション（改善版） */.drop-zone-fade-out {\n    animation: svelte-15ticnd-dropZoneFadeOut 0.3s ease-out forwards;}\n\n  @keyframes svelte-15ticnd-dropZoneFadeOut {\n    from {\n      opacity: 0.9;\n      transform: scale(1);\n    }\n    to {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n  }\n\n  /* タッチデバイス用の追加スタイル */\n  @media (hover: none) and (pointer: coarse) {.editor-container.svelte-15ticnd {-webkit-tap-highlight-color:transparent;will-change:scroll-position;}\n\n    /* ドラッグ中の視覚フィードバック強化 */.editor-image-button[data-dragging=\"true\"] {z-index:1;}.tiptap-editor {-webkit-user-select:text;user-select:text;-webkit-transform:translateZ(0);transform:translateZ(0);backface-visibility:hidden;}\n  }\n\n  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */.tiptap-editor .ProseMirror-gapcursor:after,\n  .tiptap-editor .ProseMirror-gapcursor:before {border-top-color:light-dark(black, white);}"
};
function r(e, t) {
	aa(t, !0), nl(e, nh);
	let n = () => au(tl, "$_", r), [r, o] = tu(), s = na(t, "hasPostingCapability", 19, () => t.hasStoredKey), u = na(t, "isSwitchingAccount", 3, !1), f = na(t, "profilePending", 3, !1), g = na(t, "availableComposerHeight", 3, 152), x = na(t, "minEditorHeight", 3, 152);
	na(t, "hostCustomEmojiItems", 19, () => []);
	let E = V(() => !0), ne = V(() => !0), ie = V(() => F.isUploading), ae = V(() => F.canPost), et = V(() => !1), at = B(null), k = B(null), A = B(null), ct = B(!1), lt = B(!1), ut = B(void 0), tn = B(void 0), j = B(void 0), sn = !1, un = B(al({})), dn = B(al({})), tr = V(() => y.value), rr = V(() => !U(tr) || !!$.value), ar = B(0), cr = V(() => (U(ar), ur?.getInputMode() ?? "singleValue")), ur = function(e) {
		let t = null, n = null, r = (t) => e.getEditor() === t.editor && !t.editor.isDestroyed, i = (t) => r(t) && e.getAuth() === t.auth && e.getRuntime() === t.runtime && e.getEnvironment?.() === t.environment && $.value?.sessionToken === t.token, a = (i) => {
			let a = t;
			if (!a) return;
			t = null;
			let o = n;
			n = null, o?.abort(), o && e.onUploadEnd();
			let s = e.getItems().filter((e) => a.ownedIds.has(e.id)), c = (i === "cancel" || i === "ownership") && r(a), l = s.filter((e) => !e.isPlaceholder), u = new Set(c && e.isFreePlacement() && l.length ? e.restoreItems(a.editor, l) : []);
			for (let t of s) (!c || u.has(t.id) || t.isPlaceholder) && (e.removeItem(t.id), e.removePlaceholderSize(t.id));
			e.onChange();
		}, o = (n = $.value, r = "cancel") => {
			if (t && (!n || n.sessionToken !== t.token) && a(r), t && !i(t)) {
				nn("ownership"), a("ownership");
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
		}, s = oe((e, t) => o(e, t));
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
				return ot(this.getContext());
			},
			addImageUrls(r) {
				o();
				let a = t, s = r.map((e) => le(e) ? e : null);
				if (!a || n || !i(a) || !s.length || s.some((e) => e === null)) return !1;
				for (let t of s) {
					let n = ec();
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
				t && $.value?.sessionToken === t.token && nn("ownership"), a("ownership"), s();
			}
		};
	}({
		getEditor: () => M.value,
		getAuth: () => ul.value,
		getRuntime: () => t.rxNostr,
		getEnvironment: du,
		isFreePlacement: () => y.value,
		getItems: () => h.getItems(),
		addItem: (e) => h.addItem(e),
		removeItem: (e) => h.removeItem(e),
		removePlaceholderSize: (e) => it.update((t) => {
			let n = { ...t };
			return delete n[e], n;
		}),
		restoreItems: (e, t) => {
			U(cs)?.editor === e && !U(cs).isCurrent() && (L(cs, null), U(j)?.cancelActiveNip65Operations(), F.isSubmitPending = !1, F.postStatus.sending && rc());
			let n = op({
				currentEditor: e,
				items: t
			});
			return Object.assign(U(un), n.imageOxMap), Object.assign(U(dn), n.imageXMap), n.movedItemIds;
		},
		onChange: () => {
			L(ar, U(ar) + 1);
		},
		onUploadEnd: () => sd(F, !1, "")
	});
	function ei(e) {
		return U(ar), v(e.state.doc, ur?.getContext() ?? !1);
	}
	function ii(e) {
		return !!ei(e).value && (!a(e) && !e.view.composing || O(e.state.doc));
	}
	m(() => {
		ul.value, t.rxNostr, M.value, $.value, ou(() => ur?.sync());
	}), m(() => {
		w.value && ou(() => ur?.abortUpload());
	});
	let N = V(() => F.postStatus), di = V(() => F.uploadErrorMessage), ea = V(() => ns.value), ta = V(() => io.value), ia = V(() => sr.value), sa = B(!0), ca = !1, da = V(() => t.hasStoredKey && !u() && U(ta) && !U(ia) && U(sa)), no = null, ro = null, ao = null, co = null, lo = B(al(152)), uo = V(() => !1), ts = V(() => U(uo) ? `--post-editor-auto-grow-min-lines: ${t.hostOwnedConfig.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${t.hostOwnedConfig.editorMaxLines}lh;` : `--post-editor-min-height: ${x()}px; --post-editor-target-height: ${U(lo)}px;`), is = V(() => $.value && U(cr) === "uploadedShortcode" ? n()("reaction.shortcode_hint") : n()("postComponent.enter_your_text") || "テキストを入力してください");
	m(() => {
		as(U(k), h.hasNonPlaceholderItems());
	});
	function as(e, t) {
		let n = $.value && e ? ei(e).value : null;
		ds(e, t, $.value ? !!(e && ii(e)) : void 0, n?.type === "text" && n.text === "+" ? "favorite" : "plane");
	}
	let cs = B(null);
	function P() {
		return U(N).sending || U(ct);
	}
	m(() => {
		let e = U(cs);
		e && !e.isCurrent() && (L(cs, null), ou(() => {
			U(j)?.cancelActiveNip65Operations(), M.value === e.editor && (F.isSubmitPending = !1, F.postStatus.sending && rc());
		}));
	}), m(() => {
		U(k), rt(U(is));
	}), m(() => {});
	function us() {
		if (U(uo)) return;
		let e = x();
		if (!no || !ro) {
			L(lo, e, !0);
			return;
		}
		let t = Array.from(no.children).reduce((e, t) => t === ro ? e : e + ir(t), 0), n = lr({
			availableComposerHeight: g(),
			nonEditorHeight: t,
			minHeight: e
		});
		U(lo) !== n && L(lo, n, !0);
	}
	function tc(e) {
		let t = U(A)?.isCompositionInputAllowed() && e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "insertFromComposition");
		P() && !t && (e.preventDefault(), e.stopPropagation());
	}
	function oc(e) {
		e.preventDefault();
	}
	function sl(e) {
		let t = U(k)?.view.dom;
		U(et) && t && e.relatedTarget === t && t.focus({ preventScroll: !0 });
	}
	let uu = V(() => Q.value), X = V(() => U(uu).showSecretKeyDialog), nd = V(() => U(uu).showImageFullscreen), rd = V(() => U(uu).fullscreenMediaId), id = V(() => U(uu).fullscreenImageSrc), ad = V(() => U(uu).fullscreenImageAlt), Z = V(() => U(uu).showFloatingMessage), ld = V(() => U(uu).floatingMessageX), ud = V(() => U(uu).floatingMessageY), of = V(() => U(uu).floatingMessageText);
	m(() => {
		t.rxNostr && (U(j) ? U(j).setRxNostr(t.rxNostr) : L(j, new od(t.rxNostr, {
			getNip46SignerForSessionFn: (e) => nr.getSignerForSession(e),
			getParentClientSignerFn: () => ic.getSigner(),
			channelContextState: G,
			replyQuoteState: to,
			replyQuoteService: new R(),
			clearReplyQuoteFn: K,
			savePostHistoryFn: (e) => sp({
				input: e,
				postHistoryRepositoryImpl: la
			}),
			notificationPort: t.notificationPort,
			storeSignedEventsFn: (e, n) => t.storeSignedEventsFn?.(e, n)
		}), !0));
	});
	let sf = cd({
		getCurrentEditor: () => U(k),
		getFileInput: () => U(ut),
		getImageOxMap: () => U(un),
		getImageXMap: () => U(dn),
		getUploadFailedText: (e) => n()(e),
		updateUploadState: (e, t) => {
			sd(F, e, t);
		},
		setUploadErrorMessage: (e) => {
			F.uploadErrorMessage = e;
		},
		uploadFiles: async (e) => {
			if (P() || F.isSubmitPending || F.isUploading) return null;
			{
				let r = $.value;
				if (r && (e.files.length !== 1 || !e.files[0].type.startsWith("image/") && !oi(e.files[0]))) return F.uploadErrorMessage = n()("postComponent.reactionUnsupportedImage"), null;
				let i = r ? ur?.beginUpload() : void 0;
				if (r && !i) return null;
				i && w.reset(), sd(F, !0, "");
				try {
					let n = t.normalUploadFiles ?? (await import("./normalUploadHelper-PuL3l4-B.js")).uploadFiles;
					return i && (!i.isCurrent() || i.signal.aborted) ? null : await n({
						...e,
						...i ? { reactionUpload: i } : {}
					});
				} finally {
					i ? (i.isCurrent() && sd(F, !1), ur?.endUpload(i)) : sd(F, !1);
				}
			}
			if (!t.hostOwnedConfig?.uploadMedia) return sd(F, !1, n()("postComponent.media_not_supported")), null;
			sd(F, !0, "");
			let r = up({
				uploadMedia: t.hostOwnedConfig.uploadMedia,
				signal: t.hostOwnedConfig.signal
			});
			try {
				return await ua({
					...e,
					showUploadError: (e, t) => so(e, t, {
						updateUploadState: (e, t) => {
							sd(F, e, t);
						},
						setUploadErrorMessage: (e) => {
							F.uploadErrorMessage = e;
						},
						keepUploading: !0
					}),
					setUploadErrorMessage: (e) => {
						F.uploadErrorMessage = e;
					},
					devMode: !1,
					dependencies: lp(r.fileUploadManager),
					prepareFiles: r.prepareFiles,
					uploadPreparedFiles: r.uploadPreparedFiles,
					fileUploadManager: r.fileUploadManager,
					fileUploadManagerInstance: new r.fileUploadManager(),
					deferUploadStateClear: !0,
					isUploadAborted: () => !!t.hostOwnedConfig.signal.aborted
				});
			} finally {
				sd(F, !1);
			}
		}
	}), cf = np({
		updatePostStatus: d,
		clearContentAfterSuccess: function() {
			let e = !!(U(k)?.view.composing && ln());
			e && U(k)?.view.dom.blur(), ch(), e ? U(A)?.retire() : U(A)?.markStale();
		},
		onPostSuccess: (e) => {
			e?.event?.kind === 7 ? t.onReactionResult?.(e) : t.onPostSuccess?.(e);
		}
	});
	function lf(e) {
		U(A)?.markFailure(), cf.markFailure(e);
	}
	su(() => {
		ur?.dispose(), sn = !0, L(oh, null), nn("ownership"), U(j)?.cancelActiveNip65Operations();
	}), m(() => {
		U(uo) || (g(), x(), U(rr), U(di), U(k), U(rr) && h.items.length, typeof window > "u" ? L(lo, 152, !0) : ou(() => us()));
	});
	let ip = null, cp = /* @__PURE__ */ new Set();
	function tm() {
		if (!ip || !no) return;
		let e = /* @__PURE__ */ new Set();
		for (let t of Array.from(no.children)) t !== ro && (e.add(t), cp.has(t) || (ip.observe(t), cp.add(t)));
		for (let t of Array.from(cp)) e.has(t) || (ip.unobserve?.(t), cp.delete(t));
	}
	m(() => {
		if (U(uo) || !no || typeof ResizeObserver > "u") return;
		let e = null, t = () => {
			e === null && (e = window.requestAnimationFrame(() => {
				e = null, us();
			}));
		}, n = new ResizeObserver(t);
		return ip = n, t(), n.observe(no), ou(() => tm()), () => {
			ip === n && (ip = null), cp.clear(), n.disconnect(), e !== null && window.cancelAnimationFrame(e);
		};
	}), m(() => {
		U(uo) || (U(rr), U(rr) && h.items.length, U(di), U(E), ou(() => tm()));
	}), eu(() => {
		L(ct, !1), L(A, new td((e) => {
			L(ct, e === "stale");
		}), !0), ao = function(e) {
			let { placeholderText: t, editorContainerEl: n, hasStoredKey: r, hasPostingCapability: i, submitPost: a, onCustomEmojiSelect: o, getCustomEmojiItems: s, getProfileMentionItems: c, profileMentionSource: l, resolvePollQuote: u, enterKeyBehavior: d, hostOwnedLite: f, submitShortcuts: p, uploadFiles: G, eventCallbacks: h } = e;
			ac.value = t;
			let g = os({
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
					M.set(e);
				}
			}), _ = null, v = g.subscribe((e) => {
				_ = e;
			}), y = function(e) {
				let { currentEditor: t, editorContainerEl: n, callbacks: r } = e, i = (e) => {
					let n = e.detail.plainText, i = t ? function(e) {
						let t = !1;
						return e?.descendants((e) => {
							if (t) return !1;
							T(e.type.name) && (t = !0);
						}), t;
					}(t.state?.doc) : !1;
					r.onContentUpdate?.(n, i);
				}, a = (e) => {
					r.onImageFullscreenRequest?.(e.detail.src, e.detail.alt || "", e.detail.mediaId);
				}, o = (e) => {
					let n = e?.detail?.pos;
					if (n != null && t && t.view) {
						try {
							"ontouchstart" in window || navigator.maxTouchPoints > 0 || t.view.focus();
							let e = cc.create(t.state.doc, n);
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
			}({
				currentEditor: _,
				editorContainerEl: n,
				callbacks: h
			});
			return tt(a), n && Object.assign(n, {
				__uploadFiles: G,
				__currentEditor: () => _,
				__hasStoredKey: () => r,
				__hasPostingCapability: () => i ?? r,
				__postStatus: () => F.postStatus,
				__submitPost: a
			}), {
				editor: g,
				unsubscribe: v,
				handlers: y
			};
		}({
			isReactionMode: () => $.value !== null,
			onReactionImageUrls: (e) => {
				P() || F.isSubmitPending || F.isUploading || ur?.addImageUrls(e);
			},
			getReactionInputMode: () => ur?.getInputMode() ?? "singleValue",
			isInputBlocked: P,
			isCompositionInputAllowed: () => !!U(A)?.isCompositionInputAllowed(),
			compositionController: U(A) ?? void 0,
			placeholderText: U(is),
			editorContainerEl: ro,
			currentEditor: U(k),
			hasStoredKey: t.hasStoredKey,
			hasPostingCapability: s(),
			submitPost: sh,
			onCustomEmojiSelect: t.onCustomEmojiSelect,
			getCustomEmojiItems: void 0,
			getProfileMentionItems: t.getProfileMentionItems,
			profileMentionSource: t.profileMentionSource,
			resolvePollQuote: t.resolvePollQuote,
			enterKeyBehavior: void 0,
			hostOwnedLite: !1,
			submitShortcuts: void 0,
			uploadFiles: U(E) ? (e) => {
				P() || sf.performUpload(e);
			} : void 0,
			eventCallbacks: {
				onContentUpdate: (e, n) => {
					c(e, n), t.onEditorContentUpdate?.();
				},
				onImageFullscreenRequest: (e, t, n) => {
					Q.showImageFullscreen(e, t, n || "");
				},
				onSelectImageNode: (e) => {}
			}
		}), L(at, ao.editor, !0);
		let e = null, n = (e) => {
			let n = e.isEmpty, r = !ca || U(sa) !== n;
			L(sa, n, !0), ca = !0, r && t.onEditorEmptyChange?.(n);
		}, r = (e) => {
			as(e, h.hasNonPlaceholderItems());
		}, i = ({ editor: e }) => {
			n(e), r(e);
		};
		co = U(at).subscribe((t) => {
			t !== null && t === e ? L(k, t, !0) : (e && e.off("transaction", i), e = t, L(k, t, !0), t ? (U(A)?.attach(t), n(t), r(t)) : (U(A)?.detach(), ds(null, !1)), t?.on("transaction", i), M.set(t));
		});
		let a = (e) => {
			let { src: t, alt: n, mediaId: r } = e.detail;
			Q.showImageFullscreen(t, n, r || "");
		};
		return window.addEventListener("image-fullscreen-request", a), () => {
			ur?.dispose(), U(A)?.destroy(), L(A, null), L(ct, !1), ds(null, !1), M.value === U(k) && (F.isSubmitPending = !1, Q.hideSecretKeyDialog()), window.removeEventListener("image-fullscreen-request", a), ao && (e && e.off("transaction", i), function(e) {
				let { unsubscribe: t, componentUnsubscribe: n, handlers: r, currentEditor: i, editorContainerEl: a, submitPost: o } = e;
				if (function(e, t) {
					window.removeEventListener("editor-content-changed", e.handleContentUpdate), window.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), window.removeEventListener("select-image-node", e.handleSelectImageNode), t && (t.removeEventListener("image-fullscreen-request", e.handleImageFullscreenRequest), t.removeEventListener("select-image-node", e.handleSelectImageNode));
				}(r, a), M.value === i && M.set(null), ai(o), n(), t(), i && !i.isDestroyed && i.destroy(), a) {
					let e = a;
					delete e.__uploadFiles, delete e.__currentEditor, delete e.__hasStoredKey, delete e.__hasPostingCapability, delete e.__postStatus, delete e.__submitPost;
				}
			}({
				unsubscribe: ao.unsubscribe,
				componentUnsubscribe: co ?? (() => {}),
				handlers: ao.handlers,
				currentEditor: U(k),
				editorContainerEl: ro,
				submitPost: sh
			}), co = null);
		};
	});
	let nm = sf.handleFileSelect;
	function rm() {
		U(k) && (ti(U(k).view.dom) || se(U(k)));
	}
	function ih(e) {
		if (!U(k) || P()) return;
		rm();
		let { state: t, view: n } = U(k), r = e < 0 ? t.selection.from : t.selection.to, a = Math.max(0, Math.min(t.doc.content.size, r + e));
		if (a === r) return;
		let o = i.near(t.doc.resolve(a), e);
		n.dispatch(t.tr.setSelection(o).scrollIntoView().setMeta("addToHistory", !1));
	}
	function ah() {
		return !!U(k) && !!U(j) && !u() && !U(N).sending && !F.isUploading && !U(N).completed && s();
	}
	let oh = B(null);
	async function sh(e) {
		if (!U(k) || !(ah() && ($.value && U(k) ? ii(U(k)) : nt(U(k), h.hasNonPlaceholderItems())) && !F.isSubmitPending && !U(X)) || !U(j)) return;
		let n = U(k), r = $.value;
		if (r) {
			let e = ei(n).value;
			if (!e) return;
			let i = t.rxNostr, a = ul.value, o = () => !sn && M.value === n && t.rxNostr === i && lu(ul.value, a) && $.value === r, s = {
				editor: n,
				isCurrent: o
			};
			L(cs, s);
			let c = !1;
			F.isSubmitPending = !0, cf.markSending();
			try {
				let t = await dt.react({
					target: r.event,
					relayHints: r.relayHints,
					value: e,
					publisher: U(j),
					isCurrent: o
				});
				if (!o()) return;
				c = !0, t.success ? (nn("success"), cf.markSuccess(t)) : lf(iu(t.error) ? t.error : "reaction.failed");
			} finally {
				U(cs) === s && (c || o()) && (L(cs, null), !sn && M.value === n && (F.isSubmitPending = !1));
			}
		} else {
			F.isSubmitPending = !0;
			try {
				if (n.isDestroyed || M.value !== n || !ah()) return;
				let e = U(j).preparePostPayload(n);
				if (de(n.state.doc), re(e.content)) {
					Q.showSecretKeyDialog(e.content, e.emojiTags), F.isSubmitPending = !1;
					return;
				}
				n.view.composing && U(A)?.startSession(rn.getState(n.state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await U(j).performPostSubmission(n, e, U(un), U(dn), () => {
					sn || (cf.markSending(), F.isSubmitPending = !1);
				}, (e) => {
					sn || cf.markSuccess(e);
				}, (e) => {
					sn || lf(e);
				});
			} finally {
				!sn && M.value === n && (F.isSubmitPending = !1);
			}
		}
	}
	function ch() {
		if (nn("success"), U(j) && U(k)) U(j).clearContentAfterSuccess(U(k));
		else if (U(k)) {
			let e = t.hostOwnedConfig?.hashtagPinEnabled === !0 ? st(rh().hashtags) : [];
			_.replace(e), U(k).chain().clearContent().run(), sc.reset(), ce.reset(), h.clearAll(), L(un, {}, !0), L(dn, {}, !0), K(), e.length > 0 && U(k).commands.insertContent(` ${e.map((e) => `#${e}`).join(" ")}`), U(k).commands.focus("start");
		}
	}
	async function lh() {
		if (!U(X) || !ah()) return;
		let e = Q.getPendingPost(), t = Q.getPendingEmojiTags();
		e.trim() && U(j) && U(k) && (U(k).view.composing && U(A)?.startSession(rn.getState(U(k).state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await rp({
			postManager: U(j),
			currentEditor: U(k),
			imageOxMap: U(un),
			imageXMap: U(dn),
			pendingPost: e,
			pendingEmojiTags: t,
			onStart: () => {
				cf.markSending(), Q.hideSecretKeyDialog();
			},
			onSuccess: cf.markSuccess,
			onFailure: lf
		}));
	}
	let uh = Q.hideSecretKeyDialog, dh = Q.hideImageFullscreen, eg = V(() => ap({
		mediaFreePlacement: U(tr),
		includeTemporaryGallery: U(tr) && !!$.value,
		galleryItems: h.items,
		currentEditor: U(k)
	})), tg = V(() => function(e, t, n) {
		if (t) {
			let n = e.findIndex((e) => e.id === t);
			if (n >= 0) return n;
		}
		return n ? e.findIndex((e) => e.src === n) : -1;
	}(U(eg), U(rd), U(id)));
	m(() => {
		U(N).error && U(k) && U(j) && U(j).preparePostContent(U(k)) !== F.content && d({
			...U(N),
			error: !1,
			message: ""
		});
	});
	let ng = !0, rg = !y.value;
	m(() => {
		let e = !y.value;
		if ($.value) return;
		if (ng) {
			ng = !1, rg = e;
			return;
		}
		if (!U(k) || rg === e) return;
		rg = e;
		let t = U(k);
		if (e) ou(() => function(e) {
			let t = function(e) {
				let t = [];
				return e.state.doc.descendants((e, n) => {
					T(e.type.name) && !e.attrs.isPlaceholder && t.push({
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
		}({
			currentEditor: t,
			imageOxMap: U(un),
			imageXMap: U(dn),
			addGalleryItem: (e) => h.addItem(e),
			createMediaItemId: ec
		})) && ou(() => {
			L(un, {}, !0), L(dn, {}, !0);
		});
		else {
			let e = op({
				currentEditor: t,
				items: ou(() => h.getItems())
			});
			e.hadItems && ou(() => {
				L(un, e.imageOxMap, !0), L(dn, e.imageXMap, !0);
			}), ou(() => h.clearAll());
		}
	});
	var ig = {
		uploadFiles: async function(e) {
			return P() ? null : await sf.performUpload(e);
		},
		focusEditor: function() {
			U(k)?.commands.focus();
		},
		blurEditor: function() {
			U(k)?.commands.blur();
		},
		insertTextContent: function(e) {
			if (!U(k) || !e || P()) return;
			let t = U(k), n = e.split("\n").map((e) => ({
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
			if (!U(k) || !e || P()) return !1;
			let t = e.split("\n").map((e) => ({
				type: "paragraph",
				content: e ? [{
					type: "text",
					text: e
				}] : void 0
			}));
			return U(k).isEmpty ? U(k).commands.setContent({
				type: "doc",
				content: t
			}) : U(k).chain().focus("end").insertContent([{ type: "paragraph" }, ...t]).run(), U(k).commands.focus("end"), !0;
		},
		loadDraftContent: function(e) {
			if (!U(k) || !e || P()) return;
			let t = es(e);
			U(k).commands.setContent(t || "<p></p>"), U(k).commands.focus("end");
		},
		getEditorHtml: function() {
			return U(k) ? U(k).getHTML() : "";
		},
		appendMediaToEditor: function(e) {
			if (!U(k) || e.length === 0 || P()) return;
			let { schema: t } = U(k).state, n = U(k).state.tr, r = U(k).state.doc.content.size;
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
					n = n.insert(r, a), r += a.nodeSize, e.ox && L(un, {
						...U(un),
						[i]: e.ox
					}, !0), e.x && L(dn, {
						...U(dn),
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
			}), U(k).view.dispatch(n), U(k).commands.focus("end");
		},
		insertCustomEmoji: function(e) {
			if (!U(k) || P()) return !1;
			let t = U(k).state.doc;
			return function(e, t) {
				let n = e.view.dom;
				eo() && document.activeElement !== n ? e.commands.insertCustomEmoji(t) : e.chain().focus().insertCustomEmoji(t).run();
			}(U(k), e), !t.eq(U(k).state.doc);
		},
		insertProfileMention: function(e) {
			return !(!U(k) || $.value || P() || !ue(U(k), e));
		},
		moveCaretLeft: function() {
			ih(-1);
		},
		moveCaretRight: function() {
			ih(1);
		},
		deleteBackward: function() {
			if (!U(k) || P()) return;
			rm();
			let { state: e, view: t } = U(k), { selection: n } = e;
			if (!n.empty) {
				U(k).commands.deleteSelection();
				return;
			}
			let r = n.$from.nodeBefore;
			if (r) {
				let i = r.isText ? Array.from(r.text ?? "").at(-1)?.length ?? 0 : r.nodeSize;
				i > 0 && t.dispatch(e.tr.delete(n.from - i, n.from).scrollIntoView());
			} else U(k).commands.first(({ commands: e }) => [() => e.joinBackward(), () => e.selectNodeBackward()]);
		},
		publishPoll: async function(e) {
			let t = U(j);
			if (!t || !ah()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let n = U(k);
			if (!n || n.isDestroyed || P() || $.value) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let r = ul.value, i = await im.publish({
				draft: e,
				publisher: t,
				isCurrent: () => !sn && U(j) === t && lu(ul.value, r)
			});
			if (!i.success || !i.event) return i;
			let a = ed.neventEncode({
				id: i.event.id,
				relays: ee(i.acceptedRelays ?? []).slice(0, 3),
				author: i.event.pubkey,
				kind: i.event.kind
			});
			if (n && !n.isDestroyed && U(k) === n && !P()) {
				let e = `nostr:${a}`, t = si(i.event, e);
				t && te(n, t) || function(e, t) {
					let { state: n } = e, { from: r, to: i } = n.selection, a = r > 1 ? n.doc.textBetween(r - 1, r, "\n", "\n") : "", o = i < n.doc.content.size - 1 ? n.doc.textBetween(i, i + 1, "\n", "\n") : "", s = a && !/\s/.test(a) ? " " : "", c = o && /\s/.test(o) ? "" : " ";
					e.chain().focus().insertContentAt({
						from: r,
						to: i
					}, `${s}${t}${c}`).scrollIntoView().run();
				}(n, e);
			}
			return i;
		},
		votePoll: async function(e) {
			let t = U(j);
			if (!t || u() || !s()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let n = ul.value;
			return im.vote({
				vote: {
					pollId: e.pollId,
					pollType: e.pollType,
					optionIds: e.optionIds,
					responses: e.responses,
					endsAt: e.endsAt
				},
				pollRelays: e.relays,
				publisher: t,
				isCurrent: () => !sn && U(j) === t && lu(ul.value, n)
			});
		},
		insertLineBreak: function() {
			U(k) && !P() && (rm(), U(k).commands.keyboardShortcut("Enter"));
		},
		submitPost: sh,
		resetPostContent: function() {
			nn("reset"), U(k) && (U(j) ? U(j).resetPostContent(U(k)) : U(k).chain().clearContent().run());
		},
		clearContentAfterSuccess: ch,
		openFileDialog: function() {
			!U(E) || P() || F.isSubmitPending || F.isUploading || U(ut)?.click();
		},
		openAttachmentFileDialog: function() {
			!U(E) || $.value || P() || F.isSubmitPending || F.isUploading || U(tn)?.click();
		}
	}, ag = th(), og = cu(ag);
	let sg;
	var I = D(og);
	let cg;
	var lg = D(I), ug = (e) => {
		var t = am(), n = D(t);
		{
			let e = V(() => U(ea)?.displayName), t = V(() => U(ea)?.name), r = V(() => U(ea)?.picture || "");
			lc(n, {
				get pubkeyHex() {
					return ul.value.pubkey;
				},
				get displayName() {
					return U(e);
				},
				get name() {
					return U(t);
				},
				showLoadingIndicator: !0,
				get pending() {
					return f();
				},
				get src() {
					return U(r);
				},
				alt: "",
				fallbackAriaLabel: "",
				rootClassName: "editor-account-placeholder-avatar",
				imageClassName: "editor-account-placeholder-image",
				fallbackClassName: "editor-account-placeholder-fallback"
			});
		}
		z(t), q(e, t);
	};
	H(lg, (e) => {
		U(da) && e(ug);
	});
	var dg = Y(lg, 2), e_ = (e) => {
		var t = om(), n = cu(t);
		dr(n, {
			get editor() {
				return U(k);
			},
			class: "editor-content"
		});
		var r = Y(n, 2);
		{
			let e = V(() => U(N).sending || U(ct));
			(function(e, t) {
				aa(t, !0), nl(e, em);
				let n = () => au(tl, "$_", r), [r, i] = tu(), a = na(t, "enabled", 3, !0), o = na(t, "disabled", 3, !1), s = du().overlayTarget, c = B(null), u = V(() => U(c) ? _.has(U(c).hashtag) : !1), d = V(() => a() && !o() && U(c) !== null);
				m(() => {
					let e = t.editor;
					if (!e || !a()) {
						L(c, null);
						return;
					}
					let n = () => {
						if (e.isDestroyed || !e.isEditable || !e.isFocused || e.view.composing) {
							L(c, null);
							return;
						}
						let t = function(e) {
							let { selection: t } = e;
							if (!t.empty) return null;
							let n = t.$from, r = n.parent;
							if (!r.isTextblock) return null;
							let i = n.start(), a = n.pos;
							for (let e of nc(r)) {
								let t = i + e.from, n = i + e.to;
								if (a > t && a <= n) return {
									from: t,
									to: n,
									hashtag: e.hashtag
								};
							}
							return null;
						}(e.state);
						(function(e, t) {
							return e === t || !!e && !!t && e.from === t.from && e.to === t.to && e.hashtag === t.hashtag;
						})(U(c), t) || L(c, t, !0);
					};
					return e.on("selectionUpdate", n), e.on("transaction", n), e.on("focus", n), e.on("blur", n), n(), () => {
						e.off("selectionUpdate", n), e.off("transaction", n), e.off("focus", n), e.off("blur", n);
					};
				});
				let f = V(() => {
					let e = U(c), n = t.editor;
					return !e || !n || n.isDestroyed ? null : {
						contextElement: n.view.dom,
						getBoundingClientRect() {
							let t = n.view;
							try {
								let n = t.coordsAtPos(e.from, 1), r = t.coordsAtPos(e.to, -1), i = n.top === r.top ? r.right : n.right;
								return new DOMRect(n.left, n.top, Math.max(0, i - n.left), n.bottom - n.top);
							} catch {
								return t.dom.getBoundingClientRect();
							}
						}
					};
				});
				function p() {
					let e = U(c);
					e && t.editor && !o() && (_.toggle(e.hashtag), function(e) {
						if (!e || e.isDestroyed) return;
						let t = e.state.tr.setMeta(ra, !0).setMeta("addToHistory", !1);
						e.dispatch(t);
					}(t.editor.view));
				}
				function G() {
					let e = U(c);
					e && t.editor && !o() && function(e, t) {
						if (!e || e.isDestroyed) return;
						let { doc: n } = e.state;
						if (t.from < 0 || t.to > n.content.size || t.from >= t.to) return;
						let r = t.from > 0 ? n.textBetween(t.from - 1, t.from) : "", i = t.to < n.content.size ? n.textBetween(t.to, t.to + 1) : "", a = (e) => e === " " || e === "　", o = t.from, s = t.to;
						a(i) ? s += 1 : a(r) && --o, e.dispatch(e.state.tr.delete(o, s).scrollIntoView());
					}(t.editor.view, e);
				}
				function h(e) {
					e.preventDefault();
				}
				var g = rs(), v = cu(g), y = (e) => {
					var t = rs(), r = cu(t);
					el(r, () => oo, (e, t) => {
						t(e, {
							get open() {
								return U(d);
							},
							children: (e, t) => {
								var r = rs(), i = cu(r);
								el(i, () => l, (e, t) => {
									t(e, {
										get to() {
											return s;
										},
										children: (e, t) => {
											var r = rs(), i = cu(r);
											el(i, () => ni, (e, t) => {
												t(e, {
													class: "hashtag-pin-popover",
													get customAnchor() {
														return U(f);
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
														var r = dp(), i = D(r);
														let a;
														var o = D(i);
														let s;
														z(i);
														var l = Y(i, 2);
														z(r), nu((e, t, n, r) => {
															a = dl(i, 1, "hashtag-action-button hashtag-pin-toggle svelte-1l9ykoa", null, a, { pinned: U(u) }), J(i, "aria-pressed", U(u)), J(i, "aria-label", e), J(i, "title", t), s = dl(o, 1, "svg-icon hashtag-action-icon hashtag-pin-icon svelte-1l9ykoa", null, s, { pinned: U(u) }), J(l, "aria-label", n), J(l, "title", r);
														}, [
															() => U(u) ? n()("hashtagPin.unpin", { values: { hashtag: U(c)?.hashtag ?? "" } }) : n()("hashtagPin.pin", { values: { hashtag: U(c)?.hashtag ?? "" } }),
															() => U(u) ? n()("hashtagPin.unpin_tooltip") : n()("hashtagPin.pin_tooltip"),
															() => n()("hashtagPin.delete", { values: { hashtag: U(c)?.hashtag ?? "" } }),
															() => n()("hashtagPin.delete_tooltip")
														]), W("pointerdown", i, h), W("mousedown", i, h), W("click", i, p), W("pointerdown", l, h), W("mousedown", l, h), W("click", l, G), q(e, r);
													},
													$$slots: { default: !0 }
												});
											}), q(e, r);
										},
										$$slots: { default: !0 }
									});
								}), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}), q(e, t);
				};
				H(v, (e) => {
					U(f) && e(y);
				}), q(e, g), il(), i();
			})(r, {
				get editor() {
					return U(k);
				},
				get enabled() {
					return U(ne);
				},
				get disabled() {
					return U(e);
				}
			});
		}
		q(e, t);
	};
	H(dg, (e) => {
		U(at) && U(k) && e(e_);
	});
	var t_ = Y(dg, 2), n_ = (e) => {
		var t = cm(), r = D(t);
		{
			let e = V(() => !U(ae) || U(N).sending || U(ie) || !s() || U(N).completed), t = V(() => n()("postComponent.post"));
			S(r, {
				variant: "primary",
				shape: "circle",
				contentLayout: "icon",
				className: "editor-submit-button",
				get disabled() {
					return U(e);
				},
				onClick: () => {
					!U(ae) || U(N).sending || U(ie) || !s() || U(N).completed || sh();
				},
				onfocus: sl,
				get ariaLabel() {
					return U(t);
				},
				children: (e, t) => {
					var n = sm();
					q(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		z(t), C("pointerdown", t, oc, !0), q(e, t);
	};
	H(t_, (e) => {
		U(et) && e(n_);
	}), z(I), ss(I, (e, t) => uf?.(e, t), () => ({ dragOver: (e) => L(lt, e, !0) })), ss(I, (e) => df?.(e)), ss(I, (e) => ep?.(e)), ss(I, (e, t) => tp?.(e, t), () => !0), ll(I, (e) => ro = e, () => ro);
	var r_ = Y(I, 2), i_ = (e) => {
		(function(e, t) {
			aa(t, !0), nl(e, af);
			let n = B(-1), r = B(-1), i = B(-1), a = B(-1), o = null, s = 60, c = 60, l = B(void 0), u = null, d = V(() => h.items), f = V(() => F.postStatus.sending), p = V(() => {
				let e = U(n) === -1 ? U(i) : U(n), t = U(n) === -1 ? U(a) : U(r);
				return e === -1 || t === -1 || t === e || t === e + 1 ? -1 : t;
			});
			function G(e, t) {
				U(f) ? t.preventDefault() : (L(n, e, !0), t.dataTransfer?.setData("text/plain", String(e)), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
			}
			function g(e, t) {
				if (t.preventDefault(), U(f)) return;
				let n = U(l)?.querySelectorAll(".gallery-item-wrapper")?.[e];
				if (n) {
					let i = n.getBoundingClientRect();
					L(r, t.clientX < i.left + i.width / 2 ? e : e + 1, !0);
				} else L(r, e, !0);
			}
			function _() {
				x(), L(n, -1), L(r, -1);
			}
			function v(e) {}
			function y(e) {
				U(f) || h.removeItem(e);
			}
			function b(e, t) {
				if (!U(l)) return;
				u !== null && (cancelAnimationFrame(u), u = null);
				let n = U(l).getBoundingClientRect(), r = e === "left" ? t - n.left : n.right - t, i = 1 + 9 * (1 - Math.max(0, Math.min(1, r / 100))), a = () => {
					if (!U(l)) return;
					let t = U(l).scrollWidth - U(l).clientWidth;
					e === "left" && U(l).scrollLeft > 0 ? (U(l).scrollLeft = Math.max(0, U(l).scrollLeft - i), u = requestAnimationFrame(a)) : e === "right" && U(l).scrollLeft < t ? (U(l).scrollLeft = Math.min(t, U(l).scrollLeft + i), u = requestAnimationFrame(a)) : u = null;
				};
				u = requestAnimationFrame(a);
			}
			function x() {
				u !== null && (cancelAnimationFrame(u), u = null);
			}
			function S(e, t, n) {
				if (U(f)) return;
				L(i, e, !0), T();
				let r = U(l)?.querySelectorAll(".gallery-item-wrapper")[e];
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
            `, du().overlayTarget.appendChild(o);
				}
				document.addEventListener("touchmove", K, { passive: !1 }), document.addEventListener("touchend", w, { passive: !1 });
			}
			function K(e) {
				if (U(i) === -1 || e.touches.length !== 1) return;
				if (e.preventDefault(), U(f)) {
					x(), L(a, -1);
					return;
				}
				let t = e.touches[0];
				o && (o.style.left = `${t.clientX - s}px`, o.style.top = `${t.clientY - c}px`), o && (o.style.display = "none");
				let n = document.elementFromPoint(t.clientX, t.clientY);
				o && (o.style.display = "");
				let r = n?.closest(".gallery-item-wrapper");
				if (r && U(l)) {
					let e = U(l).querySelectorAll(".gallery-item-wrapper"), n = Array.from(e).indexOf(r);
					if (n !== -1) {
						let e = r.getBoundingClientRect();
						L(a, t.clientX < e.left + e.width / 2 ? n : n + 1, !0);
					}
				} else if (U(l)) {
					let e = U(l).querySelectorAll(".gallery-item-wrapper");
					if (e.length > 0) {
						let n = e[0].getBoundingClientRect(), r = e[e.length - 1].getBoundingClientRect();
						t.clientX <= n.left ? L(a, 0) : t.clientX >= r.right && L(a, U(d).length, !0);
					}
				}
				if (U(l)) {
					let e = U(l).getBoundingClientRect();
					t.clientX - e.left < 100 ? b("left", t.clientX) : e.right - t.clientX < 100 ? b("right", t.clientX) : x();
				}
			}
			function w() {
				if (document.removeEventListener("touchmove", K), document.removeEventListener("touchend", w), x(), U(f)) {
					T(), L(i, -1), L(a, -1);
					return;
				}
				let e = U(a);
				if (U(i) !== -1 && e !== -1 && e !== U(i) && e !== U(i) + 1) {
					let t = U(i) < e ? e - 1 : e;
					h.reorderItems(U(i), t);
				}
				T(), L(i, -1), L(a, -1);
			}
			function T() {
				o &&= (o.remove(), null);
			}
			function E(e) {
				if (!U(l)) return;
				let t = U(l).closest(".composer-scroll-region");
				on(U(l), e, t instanceof HTMLElement ? t : null) && e.preventDefault();
			}
			m(() => {
				let e = U(l);
				if (e) return e.addEventListener("wheel", E, { passive: !1 }), () => e.removeEventListener("wheel", E);
			});
			{
				let t = (e, t = ru, n = ru) => {
					var r = rf();
					(function(e, t) {
						aa(t, !0), nl(e, nf);
						let n = () => au(tl, "$_", r), [r, i] = tu(), a = na(t, "disabled", 3, !1), o = B(void 0), s = B(void 0), c = ui();
						li(() => U(o), { onLongPress: (e, n) => {
							a() || t.onTouchDragStart?.(t.index, e, n);
						} });
						let l = V(() => !t.item.isPlaceholder && t.item.type === "image" && !!t.item.src), u = V(() => !t.item.isPlaceholder && t.item.type === "video" && !!t.item.src), d = V(() => !t.item.isPlaceholder && t.item.type === "audio" && !!t.item.src), f = V(() => t.item.type === "audio" ? "audioContextMenu" : "imageContextMenu"), p = V(() => {
							let e = t.item.dimensions;
							if (t.item.isPlaceholder && e && e.width > 0 && e.height > 0) return e.width / e.height;
						});
						function G() {
							t.item.isPlaceholder || t.item.type !== "image" || Q.showImageFullscreen(t.item.src, t.item.alt || "", t.item.id);
						}
						function h(e) {
							if (a()) e.preventDefault();
							else {
								if (U(o) && e.dataTransfer) {
									let t = U(o).getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
									e.dataTransfer.setDragImage(U(o), n, r);
								}
								t.onDragStart(t.index, e);
							}
						}
						function g(e) {
							e.stopPropagation(), U(s) && (U(s).paused ? U(s).play() : U(s).pause());
						}
						var _ = tf();
						let v;
						var y = D(_);
						let b;
						var x = D(y), S = (e) => {
							{
								let r = V(() => t.item.type === "video" ? n()("videoNode.uploading") : t.item.type === "audio" ? n()("audioNode.uploading") : n()("imageNode.uploading"));
								ls(e, {
									get text() {
										return U(r);
									},
									showLoader: !0
								});
							}
						};
						H(x, (e) => {
							t.item.isPlaceholder && e(S);
						});
						var K = Y(x, 2), w = (e) => {
							{
								let n = V(() => t.item.alt || ""), r = V(() => ["gallery-image", { "image-loading": !c.isLoaded }]);
								er(e, {
									get src() {
										return t.item.src;
									},
									get alt() {
										return U(n);
									},
									get class() {
										return U(r);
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
						H(K, (e) => {
							U(l) && e(w);
						});
						var T = Y(K, 2), E = (e) => {
							var n = dd(), r = D(n);
							dc(r, "muted", !0), ll(r, (e) => L(s, e), () => U(s));
							var i = Y(r, 2);
							z(n), nu(() => {
								J(r, "src", t.item.src), J(i, "draggable", !a());
							}), W("contextmenu", r, (e) => e.preventDefault()), C("dragstart", i, h), W("click", i, g), q(e, n);
						};
						H(T, (e) => {
							U(u) && e(E);
						});
						var ee = Y(T, 2), te = (e) => {
							var r = ef(), i = D(r), o = D(i), s = cl(o, !0), c = Y(o, 2), l = cl(c, !0);
							z(i);
							var u = Y(i, 2), d = cl(u, !0);
							z(r), nu((e, n, r) => {
								J(i, "draggable", !a()), ol(s, e), J(c, "title", t.item.src), ol(l, n), J(u, "src", t.item.src), ol(d, r);
							}, [
								() => n()("audioNode.label"),
								() => ci(t.item.src),
								() => n()("audioNode.not_supported")
							]), C("dragstart", i, h), q(e, r);
						};
						H(ee, (e) => {
							U(d) && e(te);
						}), z(y);
						var ne = Y(y, 2), re = (e) => {
							{
								let r = V(() => n()(`${U(f)}.delete`)), i = V(() => n()(`${U(f)}.copyUrl`)), o = V(() => n()(`${U(f)}.copySuccess`));
								or(e, {
									get src() {
										return t.item.src;
									},
									onDelete: () => t.onDelete(t.item.id),
									get deleteAriaLabel() {
										return U(r);
									},
									get copyAriaLabel() {
										return U(i);
									},
									get copySuccessMessage() {
										return U(o);
									},
									layout: "gallery",
									get deleteDisabled() {
										return a();
									}
								});
							}
						};
						H(ne, (e) => {
							t.item.isPlaceholder || e(re);
						}), z(_), ll(_, (e) => L(o, e), () => U(o)), nu(() => {
							v = dl(_, 1, "gallery-item svelte-aw59wn", null, v, {
								"is-placeholder": t.item.isPlaceholder,
								"is-disabled": a()
							}), J(_, "draggable", !a() && (t.item.type !== "video" && t.item.type !== "audio" || t.item.isPlaceholder)), dl(y, 1, uc(["gallery-item-media", { "has-placeholder-dimensions": U(p) !== void 0 }]), "svelte-aw59wn"), J(y, "role", t.item.type === "image" && !t.item.isPlaceholder ? "button" : void 0), J(y, "tabindex", t.item.type === "image" && !t.item.isPlaceholder ? 0 : void 0), J(y, "aria-label", t.item.alt || t.item.src), b = rl(y, "", b, { "--gallery-placeholder-aspect-ratio": U(p) });
						}), C("dragstart", _, h), C("dragover", _, function(e) {
							e.preventDefault(), a() || t.onDragOver(t.index, e);
						}), C("drop", _, function(e) {
							e.preventDefault(), a() || t.onDrop(t.index);
						}), C("dragend", _, () => t.onDragEnd()), W("click", y, function(...e) {
							(t.item.type === "image" && !t.item.isPlaceholder ? G : void 0)?.apply(this, e);
						}), W("keydown", y, function(e) {
							t.item.type !== "image" || t.item.isPlaceholder || (e.key === "Enter" || e.key === " " || e.key === "Spacebar") && (e.preventDefault(), G());
						}), q(e, _), il(), i();
					})(D(r), {
						get item() {
							return t();
						},
						get index() {
							return n();
						},
						onDelete: y,
						onDragStart: G,
						onDragOver: g,
						onDragEnd: _,
						onDrop: v,
						onTouchDragStart: S,
						get disabled() {
							return U(f);
						}
					}), z(r), nu(() => dl(r, 1, uc(["gallery-item-wrapper", {
						"insert-bar-left": U(p) === n(),
						"insert-bar-right": U(p) === U(d).length && n() === U(d).length - 1
					}]), "svelte-1d262pa")), q(e, r);
				}, i = V(() => U(f) ? "sending" : void 0), a = V(() => U(n) !== -1);
				an(e, {
					get items() {
						return U(d);
					},
					get class() {
						return U(i);
					},
					get dragging() {
						return U(a);
					},
					ondragover: function(e) {
						if (U(n) === -1) return;
						if (e.preventDefault(), U(f)) {
							x(), L(r, -1);
							return;
						}
						let t = U(l)?.querySelectorAll(".gallery-item-wrapper");
						if (t && t.length > 0) {
							let n = t[0].getBoundingClientRect(), i = t[t.length - 1].getBoundingClientRect();
							e.clientX < n.left ? L(r, 0) : e.clientX > i.right && L(r, U(d).length, !0);
						}
						if (U(l)) {
							let t = U(l).getBoundingClientRect();
							e.clientX - t.left < 100 ? b("left", e.clientX) : t.right - e.clientX < 100 ? b("right", e.clientX) : x();
						}
					},
					ondrop: function(e) {
						if (e.preventDefault(), x(), U(f)) {
							L(n, -1), L(r, -1);
							return;
						}
						let t = U(r);
						if (U(n) !== -1 && t !== -1 && t !== U(n) && t !== U(n) + 1) {
							let e = U(n) < t ? t - 1 : t;
							h.reorderItems(U(n), e);
						}
						L(n, -1), L(r, -1);
					},
					get element() {
						return U(l);
					},
					set element(e) {
						L(l, e, !0);
					},
					renderItem: t,
					$$slots: { renderItem: !0 }
				});
			}
			il();
		})(e, {});
	};
	H(r_, (e) => {
		U(rr) && e(i_);
	});
	var a_ = Y(r_, 2), o_ = (e) => {
		var t = um(), n = cu(t);
		ll(n, (e) => L(ut, e), () => U(ut));
		var r = Y(n, 2), i = (e) => {
			var t = lm();
			ll(t, (e) => L(tn, e), () => U(tn)), nu((e) => J(t, "accept", e), [() => p.join(",")]), W("change", t, nm), q(e, t);
		};
		H(r, (e) => {
			$.value || e(i);
		}), nu((e) => {
			J(n, "accept", e), dc(n, "multiple", !$.value);
		}, [() => $.value ? "image/png,image/jpeg,image/webp,image/gif,image/avif,.avif" : b.join(",")]), W("change", n, nm), q(e, t);
	};
	H(a_, (e) => {
		U(E) && e(o_);
	});
	var s_ = Y(a_, 2), c_ = (e) => {
		var t = dm(), n = cl(t, !0);
		nu(() => ol(n, U(di))), q(e, t);
	};
	H(s_, (e) => {
		U(di) && e(c_);
	}), z(og), ll(og, (e) => no = e, () => no);
	var l_ = Y(og, 2);
	{
		let e = V(() => U(X)), t = V(() => n()("postComponent.secret_key_title")), r = V(() => n()("postComponent.secret_key_detected")), i = V(() => n()("postComponent.secret_key_post")), a = V(() => n()("postComponent.cancel")), o = V(() => lh), s = V(() => uh);
		oa(l_, {
			get open() {
				return U(e);
			},
			get title() {
				return U(t);
			},
			get description() {
				return U(r);
			},
			get confirmLabel() {
				return U(i);
			},
			get cancelLabel() {
				return U(a);
			},
			confirmVariant: "danger",
			get onConfirm() {
				return U(o);
			},
			get onCancel() {
				return U(s);
			},
			contentClass: "secretkey-warning-dialog"
		});
	}
	var u_ = Y(l_, 2);
	cn(u_, {
		get src() {
			return U(id);
		},
		get alt() {
			return U(ad);
		},
		get onClose() {
			return dh;
		},
		get mediaList() {
			return U(eg);
		},
		get currentIndex() {
			return U(tg);
		},
		onNavigate: function(e) {
			let t = function(e, t) {
				return e[t];
			}(U(eg), e);
			t && Q.showImageFullscreen(t.src, t.alt ?? "", t.id ?? "");
		},
		get show() {
			return U(nd);
		},
		set show(e) {
			L(nd, e);
		}
	});
	var d_ = Y(u_, 2), e1 = (e) => {
		en(e, {
			get show() {
				return U(Z);
			},
			get x() {
				return U(ld);
			},
			get y() {
				return U(ud);
			},
			children: (e, t) => {
				var n = eh(), r = cl(n, !0);
				nu(() => ol(r, U(of))), q(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	H(d_, (e) => {
		U(Z) && e(e1);
	}), nu((e) => {
		sg = dl(og, 1, "post-container svelte-15ticnd", null, sg, { "editor-auto-grow": U(uo) }), rl(og, U(ts)), cg = dl(I, 1, "editor-container svelte-15ticnd", null, cg, {
			"drag-over": U(lt),
			"gallery-mode": U(rr),
			sending: U(N).sending || U(ct),
			"editor-submit-enabled": U(et),
			"account-avatar-placeholder": U(da)
		}), J(I, "aria-label", e), J(I, "aria-readonly", U(N).sending || U(ct) ? "true" : void 0), J(I, "aria-disabled", void 0);
	}, [() => n()("postComponent.editor_label")]), W("click", I, function(e) {
		P() ? e.preventDefault() : e.target instanceof HTMLElement && U(k) && (ri(e.target) || U(k).commands.focus("end"));
	}), C("keydown", I, function(e) {
		P() && (!U(A)?.isCompositionInputAllowed() || !e.isComposing && e.keyCode !== 229) && (e.preventDefault(), e.stopPropagation());
	}, !0), W("keydown", I, function(e) {
		!U(k) || e.currentTarget !== e.target || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), U(k).commands.focus("end"));
	}), C("beforeinput", I, tc, !0), C("paste", I, tc, !0), C("cut", I, tc, !0), C("drop", I, tc, !0), q(e, ag);
	var t1 = il(ig);
	return o(), t1;
}
e([
	"click",
	"keydown",
	"change"
]);
export { r as default };

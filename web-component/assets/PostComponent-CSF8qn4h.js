import { $r as e, $t as t, Ac as n, Ai as r, Ar as i, Cr as a, Cs as o, Dc as s, Di as c, Ds as l, Dt as u, Ec as d, Ei as f, Fc as p, Fl as m, Fr as h, Fs as g, G as _, Gc as ee, Gl as v, Hr as y, Il as b, Is as te, J as x, Ji as S, Jl as C, K as w, Kr as T, L as ne, La as re, Mc as E, Mr as D, Ms as O, Nc as ie, Nr as k, Oc as ae, Oi as A, Os as oe, Pc as se, Pr as ce, Ps as le, Q as j, Qc as ue, Qi as M, R as de, Ra as et, Tc as N, Ur as tt, Vl as P, W as nt, Wl as rt, Wr as it, X as at, Xc as ot, Ya as st, Yi as ct, Yl as lt, Z as ut, Zr as dt, _r as en, aa as tn, ac as nn, ai as F, al as rn, an, as as on, br as sn, ci as cn, cn as ln, cr as I, d as un, dc as dn, di as er, dl as tr, dr as nr, ea as rr, ec as ir, ei as ar, el as or, en as sr, es as cr, f as lr, fc as ur, fi as dr, fr as ei, gi as ti, gr as ni, hi as ri, hr as ii, i as ai, ic as oi, ii as si, in as ci, is as li, jc as ui, ji as di, jr as ea, kc as ta, ki as na, li as L, ll as ra, lr as ia, mc as aa, mi as oa, mr as sa, nc as ca, ni as la, nn as ua, oc as da, ol as eo, on as to, ot as no, pa as ro, pi as io, pr as ao, ql as oo, qr as so, r as co, rc as lo, ri as uo, ro as es, si as ts, sn as ns, tc as rs, ti as is, tl as as, tn as os, ts as ss, ua as cs, uc as ls, ur as R, vo as us, vr as ds, wr as ec, xr as tc, yc as nc, yr as rc, z as ic, zl as ac } from "./App-UDTR5mux.js";
import { $ as z, At as oc, D as sc, E as cc, F as lc, It as uc, J as B, K as V, M as dc, Nt as H, O as el, Q as tl, U as nl, V as U, _t as rl, et as il, f as al, gt as W, ht as ol, it as G, j as sl, kt as cl, lt as ll, mt as ul, n as dl, o as eu, ot as tu, pt as nu, q as ru, r as iu, s as au, t as ou, ut as K, wt as q, x as J, xt as Y, yt as X } from "./index-client-B10c4WQM.js";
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
		this.deps = t, e && this.setRxNostr(e), this.deps.console = t.console || (typeof window < "u" ? window.console : {}), this.deps.authStateStore = t.authStateStore || or, this.deps.hashtagStore = t.hashtagStore || ui, this.deps.mediaFreePlacementStore = t.mediaFreePlacementStore || d, this.deps.mediaGalleryStore = t.mediaGalleryStore || p, this.deps.contentWarningStore = t.contentWarningStore || ta, this.deps.contentWarningReasonStore = t.contentWarningReasonStore || ae, this.deps.keyManager = t.keyManager || aa, this.deps.createImetaTagFn = t.createImetaTagFn || rc, this.deps.settingsStore = t.settingsStore || N, this.deps.writeRelaysStore = t.writeRelaysStore || ot, this.deps.replyQuoteState = t.replyQuoteState || w, this.deps.getClientTagFn = t.getClientTagFn || (() => ur(this.deps.settingsStore?.clientTagEnabled ?? !0)), this.deps.seckeySignerFn = t.seckeySignerFn || m, this.deps.extractContentWithImagesFn = t.extractContentWithImagesFn, this.deps.extractContentWithEmojiTagsFn = t.extractContentWithEmojiTagsFn || (t.extractContentWithImagesFn ? (e) => ({
			content: t.extractContentWithImagesFn(e),
			emojiTags: []
		}) : ri), this.deps.extractImageBlurhashMapFn = t.extractImageBlurhashMapFn || sn, this.deps.resetEditorStateFn = t.resetEditorStateFn || ei, this.deps.resetPostStatusFn = t.resetPostStatusFn || ao, this.deps.notificationPort = t.iframeMessageService || t.notificationPort || rr, this.deps.iframeMessageService = this.deps.notificationPort, this.deps.hashtagPinStore = t.hashtagPinStore || E, this.deps.saveHashtagsToHistoryFn = t.saveHashtagsToHistoryFn || T, this.deps.clearReplyQuoteFn = t.clearReplyQuoteFn || _, this.deps.saveSensitivePayloadFn = t.saveSensitivePayloadFn || ((e) => li.putCandidate(e));
	}
	setRxNostr(e) {
		this.eventSender && this.cancelActiveNip65Operations(!0), this.rxNostr = e, this.eventSender = new rs(e, this.deps.console || console);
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
			...await ir.buildEvent(e.processedContent, e.hashtags, e.tags, e.pubkey, e.imageImetaMap, this.deps.createImetaTagFn, this.deps.getClientTagFn, e.contentWarningEnabled, e.contentWarningReason, e.replyQuoteTags, e.channelContext, e.emojiTags, e.failClosedContentWarning, e.publicationKind),
			pubkey: e.pubkey
		};
	}
	async buildNip22ReplyTags(e, t) {
		return O(e, t);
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
			let r = await rn(eo, e.event.pubkey);
			await this.deps.savePostHistoryFn({
				event: e.event,
				attestation: e.attestation,
				acceptedRelays: t,
				relayHints: n
			}), as(e.event.id, e.event.pubkey, e.result, r).catch(() => void 0);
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
		let t = tr(e.event);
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
			let s = this.deps.authStateStore, c = s.value, l = this.operationGeneration, d = Date.now(), f = d + du, p = d + ed, m = e.authorWriteRelaySnapshot;
			if (ue() && m.length === 0) return {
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
			let h = Z.sanitizeExternalRelayUrls([...e.additionalWriteRelays ?? []]), g = Array.from(new Set((e.sensitive?.structureTemplate.tags ?? e.event.tags ?? []).flatMap((e) => {
				if (!Array.isArray(e) || e[0] !== "p") return [];
				let t = e[1];
				return su(t) ? [t] : [];
			}))), _ = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), S = Promise.resolve(), C;
			e.event?.pubkey && rn(eo, e.event.pubkey).then((e) => {
				C = e;
			});
			let w, T, ne, re = !1, E = /* @__PURE__ */ new Set(), D = [], O = !0, ie = !0, k = !1, ae, A = !1, oe = nn(a, [...m, ...h], g.length > 0), se = () => oe.update([
				...m,
				...h,
				...E
			], [...y].filter(([, e]) => e.accepted).map(([e]) => e), O && g.length > 0, m.length === 0 || !O && g.some((e) => v.get(e) !== "found")), ce = new AbortController(), le, j = new Promise((e) => {
				le = e;
			}), M, de = new Promise((e) => {
				M = e;
			}), et = () => {
				ie = !1, O = !1, ce.abort();
				for (let e of E) {
					let t = y.get(e);
					!t?.accepted && !t?.rejected && y.set(e, {
						...t,
						unconfirmed: !0,
						...k ? {} : { timedOut: !0 }
					});
				}
				A = !0, se(), oe.finish(k), M();
			}, N = new da(12e3, (e) => {
				e === "cancelled" && (k = !0), et();
			});
			oi(a, N);
			let tt = {
				acknowledged: () => t,
				cancel: () => {
					ie && (ie = !1, k = !0, O = !1, le(), N.finish("cancelled"));
				}
			};
			this.activeNip65Operations.add(tt);
			let P = () => {
				if (!ie || A || re || Date.now() >= p) return !1;
				let n = s.value;
				return l !== this.operationGeneration || this.rxNostr !== a || this.eventSender !== i || !lt(n, c) || !n.isAuthenticated || n.pubkey !== e.sessionPubkey || !t && e.isCurrent?.() === !1 ? (tt.cancel(), !1) : !0;
			}, nt = (e) => {
				let t = _.get(e);
				return t || (t = nd(), _.set(e, t)), t;
			};
			m.forEach((e) => {
				nt(e).authorWrite = !0;
			}), h.forEach((e) => {
				nt(e).additional = !0;
			});
			let rt = (i, a, s = !0, c = y) => {
				if (A) return;
				s && i.error && (ae = i.error);
				let l = new Set(Z.sanitizeExternalRelayUrls(i.acceptedRelays)), u = new Map((i.rejectedRelays ?? []).map((e) => [Z.normalizeExternalRelayUrl(e.relay) ?? e.relay, e])), d = new Set(Z.sanitizeExternalRelayUrls(i.timedOutRelays)), f = new Set(Z.sanitizeExternalRelayUrls(i.authRequiredRelays));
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
					te.has(e) || y.set(e, t?.accepted ? { unconfirmed: !0 } : { ...t }), t?.accepted && it(e);
				}
				c === y && !t && [...y.values()].some((e) => e.accepted) && (t = !0, n = {
					success: !0,
					eventId: ne?.id ?? e.event.id,
					acceptedRelays: [...y].filter(([, e]) => e.accepted).map(([e]) => e),
					deliveryPending: !0,
					deliverySettled: o
				}, r(n)), se();
			}, it = (t) => {
				let n = e.sensitive;
				if (!n || x.has(t)) return;
				x.add(t), T ??= t;
				let r = [...b].filter(([, e]) => e.accepted).map(([e]) => e), a = S.then(async () => {
					try {
						await this.deps.saveSensitivePayloadFn?.({
							event: e.event,
							attestation: n.payloadAttestation,
							acceptedRelays: r,
							relayHints: [..._.keys()],
							...typeof C == "number" ? { localWriteScope: {
								ownerPubkeyHex: e.event.pubkey,
								expectedRevision: C,
								isActive: () => P()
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
					if (!P()) return null;
					try {
						let e = await n.signStructure(T);
						return P() ? (ne = e, e) : null;
					} catch {
						return re = !0, ae = "post_error", null;
					}
				});
				let o = (async () => {
					if (await a, !P()) return;
					let e = await w;
					if (!e || !P() || te.has(t)) return;
					te.add(t), y.set(t, { unconfirmed: !0 });
					let n = await i.sendEvent(e, {
						targetRelays: [t],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: p,
						settleSignal: ce.signal,
						operation: N,
						onProgress: (e) => rt(e, [t], !1)
					});
					rt(n, [t]);
				})().catch(() => {
					ae = "post_network_error";
				});
				D.push(o);
			}, at = (t) => {
				for (let n of Z.sanitizeExternalRelayUrls(t)) {
					if (!P() || E.has(n)) continue;
					E.add(n), se();
					let t = i.sendEvent(e.event, {
						targetRelays: [n],
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: p,
						settleSignal: ce.signal,
						operation: N,
						onProgress: (e) => rt(e, [n], !1, b)
					}).then((e) => rt(e, [n], !0, b)).catch(() => rt({
						success: !1,
						error: "post_network_error"
					}, [n], !0, b));
					D.push(t);
				}
			}, ot = (t) => {
				if (!P() || !O) return;
				if (e.sensitive) {
					at(t);
					return;
				}
				let n = Z.sanitizeExternalRelayUrls(t).filter((e) => !E.has(e));
				if (n.length === 0) return;
				n.forEach((e) => E.add(e)), se();
				let r = i.sendEvent(e.event, {
					targetRelays: n,
					includeDefaultWriteRelays: !1,
					waitForAllRelays: !0,
					authDeadlineAt: p,
					settleSignal: ce.signal,
					operation: N,
					onProgress: (e) => rt(e, n, !1)
				}).then((e) => rt(e, n)).catch(() => {
					ae = "post_network_error";
					for (let e of n) y.has(e) || y.set(e, { unconfirmed: !0 });
				});
				D.push(r);
			};
			try {
				let t = Z.sanitizeExternalRelayUrls([...m, ...h]);
				if (e.sensitive) t.length === 0 && (ae = "no_write_relays"), at(t);
				else {
					t.forEach((e) => E.add(e));
					let n = i.sendEvent(e.event, {
						targetRelays: t,
						includeDefaultWriteRelays: !1,
						waitForAllRelays: !0,
						authDeadlineAt: p,
						settleSignal: ce.signal,
						operation: N,
						onProgress: (e) => rt(e, t, !1)
					}).then((e) => rt(e, t)).catch(() => {
						ae = "post_network_error";
						for (let e of t) y.has(e) || y.set(e, { unconfirmed: !0 });
					});
					D.push(n);
				}
				let n = g.map(async (t) => {
					try {
						let n = this.deps.nip65ReadRelayLookupFn ? await this.deps.nip65ReadRelayLookupFn(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: f,
							operation: N,
							resolveOnReadRoute: !0
						}) : await u(a).lookup(t, {
							discoveryRelays: e.discoveryRelaysByRecipient?.[t],
							deadlineAt: f,
							operation: N,
							resolveOnReadRoute: !0
						});
						if (!O || !P()) return;
						let r = Z.sanitizeExternalRelayUrls(n.readRelays);
						ee.set(t, new Set(r)), v.set(t, r.length > 0 ? "found" : "unavailable"), r.forEach((e) => nt(e).recipients.add(t)), ot(r);
					} catch {
						O && P() && (ee.set(t, /* @__PURE__ */ new Set()), v.set(t, "unavailable"));
					}
				}), r = {};
				n.length > 0 && await Promise.race([
					Promise.all(n),
					j,
					de,
					new Promise((e) => {
						N.schedule(r, f, e);
					})
				]), N.unschedule(r), O = !1;
				for (let e of g) v.has(e) || (ee.set(e, /* @__PURE__ */ new Set()), v.set(e, k ? "cancelled" : "unavailable"));
				se(), await Promise.race([(async () => {
					let e = 0;
					for (; e < D.length;) {
						let t = D.slice(e);
						e = D.length, await Promise.all(t);
					}
				})(), de]), et(), await S;
				let o = (t, n = !1, r = !1) => rd(t, y, n, r || e.sensitive !== void 0 && k), s = o(m, m.length === 0), c = Object.fromEntries(g.map((e) => {
					let t = [...ee.get(e) ?? []], n = v.get(e);
					return [e, o(t, n === "unavailable", n === "cancelled")];
				})), l = h.length > 0 ? [o(h)] : [], d = {
					authorWrite: s,
					taggedUserRead: c,
					additional: l
				}, _ = Z.sanitizeExternalRelayUrls([...y.entries()].filter(([, e]) => e.accepted).map(([e]) => e)), te = [...y.values()].flatMap((e) => e.rejected ? [e.rejected] : []), x = [...y.entries()].filter(([, e]) => e.timedOut).map(([e]) => e), C = [...y.entries()].filter(([, e]) => e.authRequired).map(([e]) => e), w = _.length > 0, T = s.acceptedRelays.length > 0 && Object.values(c).every((e) => e.acceptedRelays.length > 0) && l.every((e) => e.acceptedRelays.length > 0), re = x.length > 0 || [...y.values()].some((e) => e.unconfirmed), ie = w ? void 0 : e.sensitive && [...b.values()].some((e) => e.accepted) ? "postComponent.error.sensitive_partial_publish" : ae ?? (re ? "post_timeout" : "post_rejected");
				return {
					success: w,
					fullyDelivered: T,
					...ie ? { error: ie } : {},
					...w ? { eventId: ne?.id ?? e.event.id } : {},
					acceptedRelays: _,
					...te.length ? { rejectedRelays: te } : {},
					...x.length ? { timedOutRelays: x } : {},
					...C.length ? { authRequiredRelays: C } : {},
					delivery: d
				};
			} finally {
				A = !0, N.finish("complete"), tt.cancel(), this.activeNip65Operations.delete(tt);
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
			return lt(a, r) && a.isAuthenticated && a.pubkey === e.sessionPubkey && this.rxNostr === n && this.eventSender === t && this.operationGeneration === i;
		}, s = async (t) => {
			if (oo(this.deps.authStateStore, e.sessionPubkey), !o()) throw Error("post_event_runtime_changed");
			if (e.signer && !a) throw Error("nostr_sign_event_not_supported");
			let n = cr(t), r = a ? await a(n.signerTemplate) : t;
			if (!o()) throw Error("post_event_session_changed");
			let i = ss(n.expectedTemplate, r, e.sessionPubkey), s = tr(i);
			if (!s) throw Error("post_error");
			return s;
		}, c = e.splitSensitiveContent && e.event.tags.some((e) => e[0] === "content-warning"), u = null, d;
		try {
			d = await s(c ? l(e.event.kind, e.event.content, e.sessionPubkey, e.event.created_at) : e.event);
		} catch (e) {
			return this.notifyPostFailure(v(e) ?? "post_error");
		}
		c || (u = d);
		let f = await this.publishNip65Event({
			event: d.event,
			authorWriteRelaySnapshot: e.authorWriteRelaySnapshot,
			sessionPubkey: e.sessionPubkey,
			additionalWriteRelays: e.additionalWriteRelays,
			discoveryRelaysByRecipient: e.discoveryRelaysByRecipient,
			...c ? { sensitive: {
				structureTemplate: e.event,
				payloadAttestation: d.attestation,
				signStructure: async (t) => {
					let n = await s(oe(e.event, d.event.id, t));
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
			Promise.resolve(this.deps.storeSignedEventsFn?.(c ? [d, p] : [d], o)).catch(() => void 0);
		} catch {}
		p && await this.saveSubmittedPostHistory({
			event: p.event,
			attestation: p.attestation,
			result: m,
			additionalWriteRelays: e.additionalWriteRelays,
			writeRelayHintSnapshot: e.writeRelayHintSnapshot
		});
		let h = !o();
		return this.finalizeSubmittedPost(h ? {
			...m,
			preserveComposerContent: !0
		} : m, e.hashtags, e.rqNotifyOptions, !h && this.getReplyQuoteIdentity() === e.replyQuoteIdentity);
	}
	validatePost(e) {
		let t = this.deps.authStateStore;
		return ca.validatePost(e, t.value.isAuthenticated, !!this.rxNostr);
	}
	async resolveSubmissionSigner(e) {
		let { auth: t, sessionPubkey: n, keyManager: r, windowObj: i } = e, a = () => ac({
			auth: t,
			pubkey: t.pubkey,
			getCurrentAuth: () => this.deps.authStateStore.value,
			providers: {
				nip07: () => i?.nostr,
				nip46: (e) => this.deps.getNip46SignerForSessionFn?.(e),
				parentClient: () => this.deps.getParentClientSignerFn?.(),
				nosskey: (e, t) => P(this.deps.authStateStore, e, t),
				getSecretKey: (e) => b(r, e),
				createSecretKeySigner: (e) => this.deps.seckeySignerFn ? this.deps.seckeySignerFn(e) : m(e)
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
		let r = lo(e), i = this.deps.settingsStore.quoteNotificationEnabled, a = this.deps.replyQuoteService?.extractInlineQuoteTags?.(r, i) ?? new ne().extractInlineQuoteTags(r, i), o = this.deps.replyQuoteState.value;
		if (o.quotes.length > 0) {
			let e = this.deps.replyQuoteService || new ne(), t = new Set(a.filter((e) => e[0] === "q").map((e) => e[1])), n = o.quotes.filter((e) => !t.has(ic(e))).map((t) => de(t) ?? e.generateNostrUri(t.eventId, t.relayHints, t.authorPubkey));
			n.length > 0 && (r = `${r.trimEnd()}
${n.join("\n")}`.trim());
		}
		let s = this.validatePost(r);
		if (!s.valid) return this.notifyPostFailure(s.error);
		if (!this.eventSender) return this.notifyPostFailure("nostr_not_ready");
		try {
			let e = this.deps.authStateStore, i = C(e), o = e.value, s = this.deps.hashtagStore, { hashtags: c, tags: l } = this.getHashtagArrays(s), u = this.deps.keyManager, d = this.deps.window || (typeof window < "u" ? window : void 0), f = this.deps.contentWarningStore.value, p = this.deps.contentWarningReasonStore.value, m = this.deps.settingsStore.failClosedContentWarning === !0, h = this.deps.channelContextState?.value ?? null, g = Object.freeze(Z.sanitizeExternalRelayUrls(h?.channelRelays)), _ = this.captureAuthorWriteRelays();
			if (ue() && _.length === 0) return this.notifyPostFailure("no_write_relays");
			let ee = Z.sanitizeExternalRelayUrls(this.deps.writeRelaysStore?.value ?? []), y = this.deps.replyQuoteState.value, b, te = this.getReplyQuoteNotifyOptions(), x = y.reply?.referencedEvent ?? null;
			if (y.reply && !h && (!x || x.id !== y.reply.eventId || y.reply.authorPubkey && x.pubkey !== y.reply.authorPubkey)) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			let S = le({
				channel: !!h,
				hasReply: !!y.reply,
				...x ? { replyKind: x.kind } : {}
			});
			if (S === null) return this.notifyPostFailure("postComponent.error.reply_target_event_unavailable");
			if (y.reply || y.quotes.length > 0) {
				let e = this.deps.replyQuoteService || new ne();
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
			let w = {}, T = (e, t, n) => {
				e && n.some((t) => t[0] === "p" && t[1] === e) && (w[e] = Z.sanitizeExternalRelayUrls([...w[e] ?? [], ...t]));
			}, re = this.deps.replyQuoteService || new ne();
			y.reply && T(y.reply.authorPubkey, y.reply.relayHints, re.buildReplyTags(y.reply));
			for (let e of y.quotes) e.quoteNotificationEnabled && T(e.authorPubkey, e.relayHints, re.buildQuoteTags(e, !0));
			if (a.length > 0) {
				b ||= [];
				let e = new Set(b.filter((e) => e[0] === "q").map((e) => e[1])), t = new Set(b.filter((e) => e[0] === "p").map((e) => e[1]));
				for (let n of a) n[0] === "q" && !e.has(n[1]) ? (b.push(n), e.add(n[1])) : n[0] === "p" && !t.has(n[1]) && (b.push(n), t.add(n[1]));
			}
			let E = M(r);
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
					publicationKind: S,
					replyQuoteTags: b,
					channelContext: h,
					emojiTags: n
				});
				return await this.sendPreparedEvent({
					event: e,
					sessionPubkey: i,
					hashtags: c,
					rqNotifyOptions: te,
					...D.credentials,
					additionalWriteRelays: g,
					discoveryRelaysByRecipient: w,
					splitSensitiveContent: m,
					authorWriteRelaySnapshot: _,
					writeRelayHintSnapshot: ee,
					replyQuoteIdentity: td(y)
				});
			} catch (e) {
				let t = v(e);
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
		let t = e || this.deps.hashtagStore, r = this.deps.hashtagSnapshotFn;
		if (r) {
			let e = r(t);
			return {
				hashtags: Array.isArray(e?.hashtags) ? [...e.hashtags] : [],
				tags: Array.isArray(e?.tags) ? e.tags.map((e) => [...e]) : []
			};
		}
		if (t === ui) try {
			let e = n();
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
			m: r[e]?.m ?? tc(e),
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
		let t = this.deps.hashtagPinStore, n = se(this.getHashtagArrays(this.deps.hashtagStore).hashtags, t);
		if (t.replace(n), this.applyEmptyStateToEditor(e), this.deps.contentWarningStore.reset(), this.deps.contentWarningReasonStore.reset(), this.deps.mediaGalleryStore.clearAll(), n.length > 0) {
			let t = " " + n.map((e) => "#" + e).join(" ");
			e.commands.insertContent(t);
		}
		e.commands.setTextSelection(1);
	}
};
function ad(e) {
	let t = null, n = null, r = (t) => e.getEditor() === t.editor && !t.editor.isDestroyed, i = (t) => r(t) && e.getAuth() === t.auth && e.getRuntime() === t.runtime && e.getEnvironment?.() === t.environment && j.value?.sessionToken === t.token, a = (i) => {
		let a = t;
		if (!a) return;
		t = null;
		let o = n;
		n = null, o?.abort(), o && e.onUploadEnd();
		let s = e.getItems().filter((e) => a.ownedIds.has(e.id)), c = (i === "cancel" || i === "ownership") && r(a), l = s.filter((e) => !e.isPlaceholder), u = new Set(c && e.isFreePlacement() && l.length ? e.restoreItems(a.editor, l) : []);
		for (let t of s) (!c || u.has(t.id) || t.isPlaceholder) && (e.removeItem(t.id), e.removePlaceholderSize(t.id));
		e.onChange();
	}, o = (n = j.value, r = "cancel") => {
		if (t && (!n || n.sessionToken !== t.token) && a(r), t && !i(t)) {
			at("ownership"), a("ownership");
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
	}, s = ut((e, t) => o(e, t));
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
			return k(this.getContext());
		},
		addImageUrls(r) {
			o();
			let a = t, s = r.map((e) => na(e) ? e : null);
			if (!a || n || !i(a) || !s.length || s.some((e) => e === null)) return !1;
			for (let t of s) {
				let n = cs();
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
			t && j.value?.sessionToken === t.token && at("ownership"), a("ownership"), s();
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
var Q = rl({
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
}, $ = B("<div class=\"video-wrapper svelte-aw59wn\"><video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\" class=\"gallery-video svelte-aw59wn\" draggable=\"false\"><track kind=\"captions\"/></video>  <div class=\"video-drag-overlay svelte-aw59wn\" aria-hidden=\"true\"></div></div>", 2), dd = B("<div class=\"audio-card svelte-aw59wn\"><div class=\"audio-drag-handle svelte-aw59wn\"><span class=\"audio-badge svelte-aw59wn\"> </span> <span class=\"audio-name svelte-aw59wn\"> </span></div> <audio controls=\"\" preload=\"metadata\" class=\"gallery-audio svelte-aw59wn\" draggable=\"false\"> </audio></div>"), ef = B("<div role=\"group\"><div><!> <!> <!> <!></div> <!></div>"), tf = {
	hash: "svelte-aw59wn",
	code: ".gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .video-wrapper.svelte-aw59wn {position:relative;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-touch-callout:none;}.gallery-item.svelte-aw59wn,\n    .gallery-item-media.svelte-aw59wn .gallery-image,\n    .gallery-video.svelte-aw59wn {-webkit-user-select:none;user-select:none;}.gallery-item.svelte-aw59wn,\n    .video-drag-overlay.svelte-aw59wn {cursor:grab;}.gallery-item.svelte-aw59wn:active,\n    .video-drag-overlay.svelte-aw59wn:active {cursor:grabbing;}.gallery-item.is-disabled.svelte-aw59wn,\n    .gallery-item.is-disabled.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn),\n    .gallery-item.is-disabled.svelte-aw59wn .video-drag-overlay:where(.svelte-aw59wn) {cursor:not-allowed;}.gallery-item.is-disabled.svelte-aw59wn {opacity:0.72;}.gallery-item.svelte-aw59wn {display:inline-flex;flex-shrink:0;height:var(--media-gallery-item-height, 180px);overflow:visible;transition:transform 0.15s ease,\n            opacity 0.15s ease;.circle {width:40px;height:40px;}}.gallery-item-media.svelte-aw59wn {height:100%;border-radius:var(--radius);overflow:hidden;display:flex;align-items:center;justify-content:center;}.gallery-item-media[role=\"button\"].svelte-aw59wn {cursor:pointer;background-color:transparent;}.gallery-video.svelte-aw59wn {object-fit:cover;display:block;height:100%;}.gallery-item-media.svelte-aw59wn .gallery-image,\n    .is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {min-width:100px;max-width:var(--media-gallery-max-width, 180px);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn) {aspect-ratio:var(--gallery-placeholder-aspect-ratio, auto);}.is-placeholder.svelte-aw59wn .gallery-item-media:where(.svelte-aw59wn):not(.has-placeholder-dimensions) {width:var(--media-gallery-max-width, 180px);}.gallery-item-media.svelte-aw59wn .gallery-image {-webkit-drag:none;}.gallery-item-media.svelte-aw59wn .gallery-image.image-loading {opacity:0;}.video-wrapper.svelte-aw59wn {width:var(--media-gallery-max-width, 180px);height:100%;}.gallery-video.svelte-aw59wn {width:100%;}.video-drag-overlay.svelte-aw59wn {position:absolute;inset:0 0 50px;z-index:1;}.audio-card.svelte-aw59wn {box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:8px;width:var(--media-gallery-max-width, 180px);height:100%;padding:8px;background-color:light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));}.audio-drag-handle.svelte-aw59wn {display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:0;\n        /* 右上の削除ボタン・コピーボタンを避ける */padding-right:44px;overflow:hidden;}.audio-badge.svelte-aw59wn {padding:2px 8px;border-radius:999px;font-size:0.75rem;line-height:1.5;background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));}.audio-name.svelte-aw59wn {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.8125rem;}.gallery-audio.svelte-aw59wn {display:block;width:100%;min-width:0;}\n\n    @media (hover: none) and (pointer: coarse) {.video-drag-overlay.svelte-aw59wn {display:none;}\n    }"
};
function nf(t, n) {
	oc(n, !0), dc(t, tf);
	let r = () => au(ee, "$_", i), [i, a] = eu(), o = iu(n, "disabled", 3, !1), s = Y(void 0), c = Y(void 0), l = is();
	ar(() => G(s), { onLongPress: (e, t) => {
		o() || n.onTouchDragStart?.(n.index, e, t);
	} });
	let u = q(() => !n.item.isPlaceholder && n.item.type === "image" && !!n.item.src), d = q(() => !n.item.isPlaceholder && n.item.type === "video" && !!n.item.src), f = q(() => !n.item.isPlaceholder && n.item.type === "audio" && !!n.item.src), p = q(() => n.item.type === "audio" ? "audioContextMenu" : "imageContextMenu"), m = q(() => {
		let e = n.item.dimensions;
		if (n.item.isPlaceholder && e && e.width > 0 && e.height > 0) return e.width / e.height;
	});
	function h() {
		n.item.isPlaceholder || n.item.type !== "image" || ud.showImageFullscreen(n.item.src, n.item.alt || "", n.item.id);
	}
	function g(e) {
		if (o()) e.preventDefault();
		else {
			if (G(s) && e.dataTransfer) {
				let t = G(s).getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
				e.dataTransfer.setDragImage(G(s), n, r);
			}
			n.onDragStart(n.index, e);
		}
	}
	function _(e) {
		e.stopPropagation(), G(c) && (G(c).paused ? G(c).play() : G(c).pause());
	}
	var v = ef();
	let y;
	var b = nu(v);
	let te;
	var x = nu(b), S = (e) => {
		{
			let t = q(() => n.item.type === "video" ? r()("videoNode.uploading") : n.item.type === "audio" ? r()("audioNode.uploading") : r()("imageNode.uploading"));
			ro(e, {
				get text() {
					return G(t);
				},
				showLoader: !0
			});
		}
	};
	U(x, (e) => {
		n.item.isPlaceholder && e(S);
	});
	var C = W(x, 2), w = (e) => {
		{
			let t = q(() => n.item.alt || ""), r = q(() => ["gallery-image", { "image-loading": !l.isLoaded }]);
			sr(e, {
				get src() {
					return n.item.src;
				},
				get alt() {
					return G(t);
				},
				get class() {
					return G(r);
				},
				get onload() {
					return l.handleLoad;
				},
				get onerror() {
					return l.handleError;
				},
				oncontextmenu: (e) => e.preventDefault()
			});
		}
	};
	U(C, (e) => {
		G(u) && e(w);
	});
	var T = W(C, 2), ne = (e) => {
		var t = $(), r = nu(t);
		r.muted = !0, al(r, (e) => X(c, e), () => G(c));
		var i = W(r, 2);
		H(t), ll(() => {
			J(r, "src", n.item.src), J(i, "draggable", !o());
		}), z("contextmenu", r, (e) => e.preventDefault()), il("dragstart", i, g), z("click", i, _), V(e, t);
	};
	U(T, (e) => {
		G(d) && e(ne);
	});
	var re = W(T, 2), E = (t) => {
		var i = dd(), a = nu(i), s = nu(a), c = ol(s, !0), l = W(s, 2), u = ol(l, !0);
		H(a);
		var d = W(a, 2), f = ol(d, !0);
		H(i), ll((e, t, r) => {
			J(a, "draggable", !o()), nl(c, e), J(l, "title", n.item.src), nl(u, t), J(d, "src", n.item.src), nl(f, r);
		}, [
			() => r()("audioNode.label"),
			() => e(n.item.src),
			() => r()("audioNode.not_supported")
		]), il("dragstart", a, g), V(t, i);
	};
	U(re, (e) => {
		G(f) && e(E);
	}), H(b);
	var D = W(b, 2), O = (e) => {
		{
			let t = q(() => r()(`${G(p)}.delete`)), i = q(() => r()(`${G(p)}.copyUrl`)), a = q(() => r()(`${G(p)}.copySuccess`));
			la(e, {
				get src() {
					return n.item.src;
				},
				onDelete: () => n.onDelete(n.item.id),
				get deleteAriaLabel() {
					return G(t);
				},
				get copyAriaLabel() {
					return G(i);
				},
				get copySuccessMessage() {
					return G(a);
				},
				layout: "gallery",
				get deleteDisabled() {
					return o();
				}
			});
		}
	};
	U(D, (e) => {
		n.item.isPlaceholder || e(O);
	}), H(v), al(v, (e) => X(s, e), () => G(s)), ll(() => {
		y = sc(v, 1, "gallery-item svelte-aw59wn", null, y, {
			"is-placeholder": n.item.isPlaceholder,
			"is-disabled": o()
		}), J(v, "draggable", !o() && (n.item.type !== "video" && n.item.type !== "audio" || n.item.isPlaceholder)), sc(b, 1, el(["gallery-item-media", { "has-placeholder-dimensions": G(m) !== void 0 }]), "svelte-aw59wn"), J(b, "role", n.item.type === "image" && !n.item.isPlaceholder ? "button" : void 0), J(b, "tabindex", n.item.type === "image" && !n.item.isPlaceholder ? 0 : void 0), J(b, "aria-label", n.item.alt || n.item.src), te = cc(b, "", te, { "--gallery-placeholder-aspect-ratio": G(m) });
	}), il("dragstart", v, g), il("dragover", v, function(e) {
		e.preventDefault(), o() || n.onDragOver(n.index, e);
	}), il("drop", v, function(e) {
		e.preventDefault(), o() || n.onDrop(n.index);
	}), il("dragend", v, () => n.onDragEnd()), z("click", b, function(...e) {
		(n.item.type === "image" && !n.item.isPlaceholder ? h : void 0)?.apply(this, e);
	}), z("keydown", b, function(e) {
		n.item.type !== "image" || n.item.isPlaceholder || (e.key === "Enter" || e.key === " " || e.key === "Spacebar") && (e.preventDefault(), h());
	}), V(t, v), cl(), a();
}
tl([
	"click",
	"keydown",
	"contextmenu"
]);
var rf = B("<div><!></div>"), af = {
	hash: "svelte-1d262pa",
	code: ".media-gallery.sending {background-color:color-mix(\n            in srgb,\n            var(--window) 82%,\n            var(--surface-button) 18%\n        );cursor:not-allowed;}.media-gallery.sending .gallery-item {cursor:not-allowed;}.gallery-item-wrapper.svelte-1d262pa {height:100%;position:relative;display:inline-flex;align-items:center;}\n\n    /* 挿入位置インジケーターバー */.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before,\n    .gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {content:\"\";position:absolute;top:0;bottom:0;width:8px;background:var(--theme, #2196f3);border-radius:var(--radius);z-index:10;pointer-events:none;}.gallery-item-wrapper.insert-bar-left.svelte-1d262pa::before {left:-5px;}.gallery-item-wrapper.insert-bar-right.svelte-1d262pa::after {right:-5px;}"
};
function of(e, t) {
	oc(t, !0), dc(e, af);
	let n = Y(-1), r = Y(-1), i = Y(-1), a = Y(-1), o = null, s = 60, c = 60, l = Y(void 0), u = null, d = q(() => p.items), f = q(() => R.postStatus.sending), m = q(() => {
		let e = G(n) === -1 ? G(i) : G(n), t = G(n) === -1 ? G(a) : G(r);
		return e === -1 || t === -1 || t === e || t === e + 1 ? -1 : t;
	});
	function h(e, t) {
		G(f) ? t.preventDefault() : (X(n, e, !0), t.dataTransfer?.setData("text/plain", String(e)), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
	}
	function g(e, t) {
		if (t.preventDefault(), G(f)) return;
		let n = G(l)?.querySelectorAll(".gallery-item-wrapper")?.[e];
		if (n) {
			let i = n.getBoundingClientRect();
			X(r, t.clientX < i.left + i.width / 2 ? e : e + 1, !0);
		} else X(r, e, !0);
	}
	function _() {
		b(), X(n, -1), X(r, -1);
	}
	function ee(e) {}
	function v(e) {
		G(f) || p.removeItem(e);
	}
	function y(e, t) {
		if (!G(l)) return;
		u !== null && (cancelAnimationFrame(u), u = null);
		let n = G(l).getBoundingClientRect(), r = e === "left" ? t - n.left : n.right - t, i = 1 + 9 * (1 - Math.max(0, Math.min(1, r / 100))), a = () => {
			if (!G(l)) return;
			let t = G(l).scrollWidth - G(l).clientWidth;
			e === "left" && G(l).scrollLeft > 0 ? (G(l).scrollLeft = Math.max(0, G(l).scrollLeft - i), u = requestAnimationFrame(a)) : e === "right" && G(l).scrollLeft < t ? (G(l).scrollLeft = Math.min(t, G(l).scrollLeft + i), u = requestAnimationFrame(a)) : u = null;
		};
		u = requestAnimationFrame(a);
	}
	function b() {
		u !== null && (cancelAnimationFrame(u), u = null);
	}
	function te(e, t, n) {
		if (G(f)) return;
		X(i, e, !0), C();
		let r = G(l)?.querySelectorAll(".gallery-item-wrapper")[e];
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
		if (G(i) === -1 || e.touches.length !== 1) return;
		if (e.preventDefault(), G(f)) {
			b(), X(a, -1);
			return;
		}
		let t = e.touches[0];
		o && (o.style.left = `${t.clientX - s}px`, o.style.top = `${t.clientY - c}px`), o && (o.style.display = "none");
		let n = document.elementFromPoint(t.clientX, t.clientY);
		o && (o.style.display = "");
		let r = n?.closest(".gallery-item-wrapper");
		if (r && G(l)) {
			let e = G(l).querySelectorAll(".gallery-item-wrapper"), n = Array.from(e).indexOf(r);
			if (n !== -1) {
				let e = r.getBoundingClientRect();
				X(a, t.clientX < e.left + e.width / 2 ? n : n + 1, !0);
			}
		} else if (G(l)) {
			let e = G(l).querySelectorAll(".gallery-item-wrapper");
			if (e.length > 0) {
				let n = e[0].getBoundingClientRect(), r = e[e.length - 1].getBoundingClientRect();
				t.clientX <= n.left ? X(a, 0) : t.clientX >= r.right && X(a, G(d).length, !0);
			}
		}
		if (G(l)) {
			let e = G(l).getBoundingClientRect();
			t.clientX - e.left < 100 ? y("left", t.clientX) : e.right - t.clientX < 100 ? y("right", t.clientX) : b();
		}
	}
	function S() {
		if (document.removeEventListener("touchmove", x), document.removeEventListener("touchend", S), b(), G(f)) {
			C(), X(i, -1), X(a, -1);
			return;
		}
		let e = G(a);
		if (G(i) !== -1 && e !== -1 && e !== G(i) && e !== G(i) + 1) {
			let t = G(i) < e ? e - 1 : e;
			p.reorderItems(G(i), t);
		}
		C(), X(i, -1), X(a, -1);
	}
	function C() {
		o &&= (o.remove(), null);
	}
	function w(e) {
		if (!G(l)) return;
		let t = G(l).closest(".composer-scroll-region");
		ua(G(l), e, t instanceof HTMLElement ? t : null) && e.preventDefault();
	}
	K(() => {
		let e = G(l);
		if (e) return e.addEventListener("wheel", w, { passive: !1 }), () => e.removeEventListener("wheel", w);
	});
	{
		let t = (e, t = uc, n = uc) => {
			var r = rf();
			nf(nu(r), {
				get item() {
					return t();
				},
				get index() {
					return n();
				},
				onDelete: v,
				onDragStart: h,
				onDragOver: g,
				onDragEnd: _,
				onDrop: ee,
				onTouchDragStart: te,
				get disabled() {
					return G(f);
				}
			}), H(r), ll(() => sc(r, 1, el(["gallery-item-wrapper", {
				"insert-bar-left": G(m) === n(),
				"insert-bar-right": G(m) === G(d).length && n() === G(d).length - 1
			}]), "svelte-1d262pa")), V(e, r);
		}, i = q(() => G(f) ? "sending" : void 0), a = q(() => G(n) !== -1);
		os(e, {
			get items() {
				return G(d);
			},
			get class() {
				return G(i);
			},
			get dragging() {
				return G(a);
			},
			ondragover: function(e) {
				if (G(n) === -1) return;
				if (e.preventDefault(), G(f)) {
					b(), X(r, -1);
					return;
				}
				let t = G(l)?.querySelectorAll(".gallery-item-wrapper");
				if (t && t.length > 0) {
					let n = t[0].getBoundingClientRect(), i = t[t.length - 1].getBoundingClientRect();
					e.clientX < n.left ? X(r, 0) : e.clientX > i.right && X(r, G(d).length, !0);
				}
				if (G(l)) {
					let t = G(l).getBoundingClientRect();
					e.clientX - t.left < 100 ? y("left", e.clientX) : t.right - e.clientX < 100 ? y("right", e.clientX) : b();
				}
			},
			ondrop: function(e) {
				if (e.preventDefault(), b(), G(f)) {
					X(n, -1), X(r, -1);
					return;
				}
				let t = G(r);
				if (G(n) !== -1 && t !== -1 && t !== G(n) && t !== G(n) + 1) {
					let e = G(n) < t ? t - 1 : t;
					p.reorderItems(G(n), e);
				}
				X(n, -1), X(r, -1);
			},
			get element() {
				return G(l);
			},
			set element(e) {
				X(l, e, !0);
			},
			renderItem: t,
			$$slots: { renderItem: !0 }
		});
	}
	cl();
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
		cf(r) && !i ? (n.preventDefault(), G(t) || (X(t, !0), e.classList.add("drag-over"))) : G(t) && (X(t, !1), e.classList.remove("drag-over"));
	}
	function r(n) {
		G(t) && (X(t, !1), e.classList.remove("drag-over"));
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
		let n = L(t.clipboardData);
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
			let t = e.touches[0], n = F.querySelector(".tiptap-editor");
			if (n) {
				let r = n.getBoundingClientRect(), i = t.clientY < r.top + 120, a = t.clientY > r.bottom - 120;
				if (!i && !a) return e.preventDefault(), !1;
			}
		}
	}
	function n(e) {
		let t = F.querySelectorAll(".drop-zone-indicator");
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
			if (y(n, i?.view)) return;
			n.preventDefault();
			let a = t.__hasPostingCapability, o = typeof a == "function" ? a() : a, s = t.__hasStoredKey, c = typeof s == "function" ? s() : s, l = t.__postStatus, u = typeof l == "function" ? l() : l, d = i ? oa(i) : "";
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
		A(e.type.name) && (t = !0);
	}), t;
}
function ap(e) {
	let { currentEditor: t, editorContainerEl: n, callbacks: i } = e, a = (e) => {
		let n = e.detail.plainText, r = t ? ip(t.state?.doc) : !1;
		i.onContentUpdate?.(n, r);
	}, o = (e) => {
		let t = e;
		i.onImageFullscreenRequest?.(t.detail.src, t.detail.alt || "", t.detail.mediaId);
	}, s = (e) => {
		let n = e?.detail?.pos;
		if (n != null && t && t.view) {
			try {
				"ontouchstart" in window || navigator.maxTouchPoints > 0 || t.view.focus();
				let e = r.create(t.state.doc, n);
				t.view.dispatch(t.state.tr.setSelection(e).scrollIntoView());
			} catch (e) {
				console.warn("select-image-node handler failed:", e);
			}
			i.onSelectImageNode?.(n);
		}
	};
	return window.addEventListener("editor-content-changed", a), window.addEventListener("image-fullscreen-request", o), window.addEventListener("select-image-node", s), n && (n.addEventListener("image-fullscreen-request", o), n.addEventListener("select-image-node", s)), {
		handleContentUpdate: a,
		handleImageFullscreenRequest: o,
		handleSelectImageNode: s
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
	} : si(e.dim) || {};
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
			A(e.type.name) && !e.attrs.isPlaceholder && t.push({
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
	let { input: n, postHistoryRepositoryImpl: r = on, postMediaCacheRepositoryImpl: i = t } = e;
	await r.putPostedEvent(n);
	let a = o(n.event).map((e) => e.url).filter(Boolean);
	a.length !== 0 && await i.linkEventIdByUrls({
		eventId: n.event.id,
		urls: a
	});
}
function rm(e) {
	let { placeholderText: t, editorContainerEl: n, hasStoredKey: r, hasPostingCapability: i, submitPost: o, onCustomEmojiSelect: s, getCustomEmojiItems: c, getProfileMentionItems: l, profileMentionSource: u, resolvePollQuote: d, enterKeyBehavior: f, hostOwnedLite: p, submitShortcuts: m, uploadFiles: h, eventCallbacks: g } = e;
	nr.value = t;
	let _ = a({
		isReactionMode: e.isReactionMode,
		onReactionImageUrls: e.onReactionImageUrls,
		getReactionInputMode: e.getReactionInputMode,
		isInputBlocked: e.isInputBlocked,
		isCompositionInputAllowed: e.isCompositionInputAllowed,
		compositionController: e.compositionController,
		placeholderText: t,
		onSubmitPost: o,
		onCustomEmojiSelect: s,
		getCustomEmojiItems: c,
		getProfileMentionItems: l,
		profileMentionSource: u,
		resolvePollQuote: d,
		enterKeyBehavior: f,
		hostOwnedLite: p,
		submitShortcuts: m,
		onCreate: (e) => {
			ia.set(e);
		}
	}), ee = null, v = _.subscribe((e) => {
		ee = e;
	}), y = ap({
		currentEditor: ee,
		editorContainerEl: n,
		callbacks: g
	});
	return sa(o), n && Object.assign(n, {
		__uploadFiles: h,
		__currentEditor: () => ee,
		__hasStoredKey: () => r,
		__hasPostingCapability: () => i ?? r,
		__postStatus: () => R.postStatus,
		__submitPost: o
	}), {
		editor: _,
		unsubscribe: v,
		handlers: y
	};
}
function im(e) {
	let { unsubscribe: t, componentUnsubscribe: n, handlers: r, currentEditor: i, editorContainerEl: a, submitPost: o } = e;
	if (op(r, a), ia.value === i && ia.set(null), I(o), n(), t(), i && !i.isDestroyed && i.destroy(), a) {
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
	for (let e of dr(r)) {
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
	let t = e.state.tr.setMeta(er, !0).setMeta("addToHistory", !1);
	e.dispatch(t);
}
function um(e, t) {
	if (!e || e.isDestroyed) return;
	let { doc: n } = e.state;
	if (t.from < 0 || t.to > n.content.size || t.from >= t.to) return;
	let r = t.from > 0 ? n.textBetween(t.from - 1, t.from) : "", i = t.to < n.content.size ? n.textBetween(t.to, t.to + 1) : "", a = (e) => e === " " || e === "　", o = t.from, s = t.to;
	a(i) ? s += 1 : a(r) && --o, e.dispatch(e.state.tr.delete(o, s).scrollIntoView());
}
var dm = B("<div class=\"hashtag-actions svelte-1l9ykoa\"><button type=\"button\"><span aria-hidden=\"true\"></span></button> <button type=\"button\" class=\"hashtag-action-button hashtag-delete-button svelte-1l9ykoa\"><span class=\"svg-icon hashtag-action-icon hashtag-delete-icon svelte-1l9ykoa\" aria-hidden=\"true\"></span></button></div>"), eh = {
	hash: "svelte-1l9ykoa",
	code: ".hashtag-pin-popover {z-index:96;outline:none;}.hashtag-actions.svelte-1l9ykoa {display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-input);}.hashtag-action-button.svelte-1l9ykoa {display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:none;border-radius:var(--radius);background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}.hashtag-action-button.svelte-1l9ykoa:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}\n\n    @media (hover: hover) {.hashtag-action-button.svelte-1l9ykoa:hover {background:var(--btn-bg);}\n    }.hashtag-action-icon.svelte-1l9ykoa {width:22px;height:22px;}.hashtag-pin-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-6b6565705f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-pin-icon.pinned.svelte-1l9ykoa {--svg: var(--theme);mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hashtag-delete-icon.svelte-1l9ykoa {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function th(e, t) {
	oc(t, !0), dc(e, eh);
	let n = () => au(ee, "$_", r), [r, i] = eu(), a = iu(t, "enabled", 3, !0), o = iu(t, "disabled", 3, !1), s = cu().overlayTarget, c = Y(null), l = q(() => G(c) ? E.has(G(c).hashtag) : !1), u = q(() => a() && !o() && G(c) !== null);
	K(() => {
		let e = t.editor;
		if (!e || !a()) {
			X(c, null);
			return;
		}
		let n = () => {
			if (e.isDestroyed || !e.isEditable || !e.isFocused || e.view.composing) {
				X(c, null);
				return;
			}
			let t = cm(e.state);
			(function(e, t) {
				return e === t || !!e && !!t && e.from === t.from && e.to === t.to && e.hashtag === t.hashtag;
			})(G(c), t) || X(c, t, !0);
		};
		return e.on("selectionUpdate", n), e.on("transaction", n), e.on("focus", n), e.on("blur", n), n(), () => {
			e.off("selectionUpdate", n), e.off("transaction", n), e.off("focus", n), e.off("blur", n);
		};
	});
	let d = q(() => {
		let e = G(c), n = t.editor;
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
	function f() {
		let e = G(c);
		e && t.editor && !o() && (E.toggle(e.hashtag), lm(t.editor.view));
	}
	function p() {
		let e = G(c);
		e && t.editor && !o() && um(t.editor.view, e);
	}
	function m(e) {
		e.preventDefault();
	}
	var h = ru(), g = ul(h), _ = (e) => {
		var t = ru(), r = ul(t);
		lc(r, () => st, (e, t) => {
			t(e, {
				get open() {
					return G(u);
				},
				children: (e, t) => {
					var r = ru(), i = ul(r);
					lc(i, () => us, (e, t) => {
						t(e, {
							get to() {
								return s;
							},
							children: (e, t) => {
								var r = ru(), i = ul(r);
								lc(i, () => es, (e, t) => {
									t(e, {
										class: "hashtag-pin-popover",
										get customAnchor() {
											return G(d);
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
											var r = dm(), i = nu(r);
											let a;
											var o = nu(i);
											let s;
											H(i);
											var u = W(i, 2);
											H(r), ll((e, t, n, r) => {
												a = sc(i, 1, "hashtag-action-button hashtag-pin-toggle svelte-1l9ykoa", null, a, { pinned: G(l) }), J(i, "aria-pressed", G(l)), J(i, "aria-label", e), J(i, "title", t), s = sc(o, 1, "svg-icon hashtag-action-icon hashtag-pin-icon svelte-1l9ykoa", null, s, { pinned: G(l) }), J(u, "aria-label", n), J(u, "title", r);
											}, [
												() => G(l) ? n()("hashtagPin.unpin", { values: { hashtag: G(c)?.hashtag ?? "" } }) : n()("hashtagPin.pin", { values: { hashtag: G(c)?.hashtag ?? "" } }),
												() => G(l) ? n()("hashtagPin.unpin_tooltip") : n()("hashtagPin.pin_tooltip"),
												() => n()("hashtagPin.delete", { values: { hashtag: G(c)?.hashtag ?? "" } }),
												() => n()("hashtagPin.delete_tooltip")
											]), z("pointerdown", i, m), z("mousedown", i, m), z("click", i, f), z("pointerdown", u, m), z("mousedown", u, m), z("click", u, p), V(e, r);
										},
										$$slots: { default: !0 }
									});
								}), V(e, r);
							},
							$$slots: { default: !0 }
						});
					}), V(e, r);
				},
				$$slots: { default: !0 }
			});
		}), V(e, t);
	};
	U(g, (e) => {
		G(d) && e(_);
	}), V(e, h), cl(), i();
}
tl([
	"pointerdown",
	"mousedown",
	"click"
]);
var nh = 200, rh;
function ih(e, t, n) {
	return (rh ??= new ra(eo)).save(e, t, n);
}
var ah = new class {
	pending = !1;
	votePending = /* @__PURE__ */ new Set();
	lastVoteCreatedAt = /* @__PURE__ */ new Map();
	deps;
	constructor(e = {}) {
		this.deps = {
			authStateStore: e.authStateStore ?? or,
			keyManager: e.keyManager ?? aa,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => dn.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => ls.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? m,
			getClientTag: e.getClientTag ?? (() => ur(N.clientTagEnabled)),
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
				build: ({ pubkey: t, authorWriteRelays: n, createdAt: r, clientTag: i }) => g({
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
					let a = `${n}:${t}`, o = this.lastVoteCreatedAt.get(a), s = te({
						vote: e.vote,
						pubkey: n,
						clientTag: i,
						createdAt: o === void 0 ? r : Math.max(r, o + 1)
					});
					return s && S(this.lastVoteCreatedAt, a, s.created_at, nh), s;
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
			let r = () => lt(this.deps.authStateStore.value, t) && t.isAuthenticated && t.pubkey === n && e.isCurrent(), i = () => {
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
			let s = ac({
				auth: t,
				pubkey: n,
				isActive: r,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => P(this.deps.authStateStore, e, t),
					getSecretKey: (e) => b(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), c = s instanceof Promise ? await s : s;
			if (i(), !c.ok) throw Error("nostr_sign_event_not_supported");
			let l = cr(o), u = await c.signer.signEvent(l.signerTemplate);
			i();
			let d = ss(l.expectedTemplate, u, n);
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
			let t = v(e);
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
}(), oh = B("<div class=\"editor-account-placeholder svelte-15ticnd\" aria-hidden=\"true\"><!></div>"), sh = B("<!> <!>", 1), ch = B("<div class=\"plane-icon svg-icon svelte-15ticnd\"></div>"), lh = B("<div class=\"editor-submit-button-container svelte-15ticnd\"><!></div>"), uh = B("<input type=\"file\" data-file-picker=\"attachment\" multiple=\"\" style=\"display: none;\" class=\"svelte-15ticnd\"/>"), dh = B("<input type=\"file\" data-file-picker=\"media\" style=\"display: none;\" class=\"svelte-15ticnd\"/> <!>", 1), eg = B("<div class=\"upload-error svelte-15ticnd\"> </div>"), tg = B("<div class=\"svelte-15ticnd\"> </div>"), ng = B("<div data-post-editor-root=\"\"><div role=\"textbox\" tabindex=\"-1\"><!> <!> <!></div> <!> <!> <!></div> <!> <!> <!>", 1), rg = {
	hash: "svelte-15ticnd",
	code: ".editor-profile-mention {color:var(--accent-color, currentColor);font-weight:600;overflow-wrap:anywhere;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {width:100%;flex:1 1 auto;}.post-container.svelte-15ticnd,\n  .editor-container.svelte-15ticnd,\n  .editor-content {display:flex;flex-direction:column;}.post-container.svelte-15ticnd,\n  .editor-content,\n  .tiptap-editor {min-height:0;}.editor-content,\n  .tiptap-editor {height:100%;}.post-container.svelte-15ticnd {max-width:800px;align-items:stretch;overflow:visible;--post-editor-block-padding: 10px;--post-editor-line-height: 30px;--post-editor-submit-button-size: 40px;--post-editor-submit-button-inline-inset: 14px;}.upload-error.svelte-15ticnd {color:#c62828;font-size:0.9rem;margin-bottom:10px;width:100%;text-align:left;}.editor-container.svelte-15ticnd {min-height:var(--post-editor-min-height, 92px);height:var(--post-editor-target-height, auto);max-height:var(--post-editor-target-height, auto);position:relative;cursor:text;outline:none;background:var(--surface-editor);-webkit-tap-highlight-color:transparent;overflow:hidden;}.post-container.editor-auto-grow.svelte-15ticnd,\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {flex:0 0 auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd),\n  .post-container.editor-auto-grow.svelte-15ticnd .editor-content,\n  .post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {height:auto;}.post-container.editor-auto-grow.svelte-15ticnd .editor-container:where(.svelte-15ticnd) {min-height:0;max-height:none;}.post-container.editor-auto-grow.svelte-15ticnd .tiptap-editor {min-height:calc(\n      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );max-height:calc(\n      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +\n        var(--post-editor-block-padding)\n    );}.editor-account-placeholder {position:absolute;top:11px;left:14px;z-index:3;width:28px;height:28px;pointer-events:none;user-select:none;-webkit-user-select:none;}.editor-account-placeholder-avatar {display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--radius);}.editor-account-placeholder-image,\n  .editor-account-placeholder-fallback {display:block;width:100%;height:100%;border-radius:var(--radius);}.editor-account-placeholder-image {opacity:0.5;object-fit:cover;}.editor-account-placeholder-fallback[data-loading=\"true\"] {visibility:hidden;\n    animation: none;}.editor-container.account-avatar-placeholder.svelte-15ticnd\n    p.is-editor-empty:first-child::before {padding-left:38px;}.editor-container.sending.svelte-15ticnd {background:color-mix(\n      in srgb,\n      var(--surface-editor) 82%,\n      var(--surface-button) 18%\n    );cursor:not-allowed;}.editor-container.sending.svelte-15ticnd .tiptap-editor {cursor:not-allowed;opacity:0.72;}.editor-container.editor-submit-enabled.sending.svelte-15ticnd .tiptap-editor {pointer-events:none;}.editor-container.sending.svelte-15ticnd .editor-image-button,\n  .editor-container.sending.svelte-15ticnd .custom-emoji-drag-target,\n  .editor-container.sending.svelte-15ticnd .media-delete-btn {pointer-events:none;}.editor-container.editor-submit-enabled.svelte-15ticnd .tiptap-editor {padding-inline-end:calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));}.editor-submit-button-container.svelte-15ticnd {position:absolute;inset-inline-end:var(--post-editor-submit-button-inline-inset);bottom:var(--post-editor-block-padding);z-index:4;}.post-container.editor-auto-grow.svelte-15ticnd .editor-submit-button-container:where(.svelte-15ticnd) {bottom:calc(\n      var(--post-editor-block-padding) +\n        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /\n        2\n    );}.editor-submit-button {width:var(--post-editor-submit-button-size);height:var(--post-editor-submit-button-size);flex:0 0 var(--post-editor-submit-button-size);}button.editor-submit-button .plane-icon.svg-icon {width:22px;height:22px;mask-image:var(--ehagaki-icon-70617065722d706c616e652d736f6c69642d66756c6c2e737667);margin-inline-end:1px;margin-top:1px;}\n\n  /* 中身がずれないよう、border ではなく内側の outline で囲む */.editor-container.drag-over.svelte-15ticnd {outline:3px dashed var(--theme);outline-offset:-6px;background:color-mix(in srgb, var(--surface-editor), var(--theme) 8%);}\n\n  /* 画像・アンケートカードのドラッグ中は行間のバーで位置を示すため、テキスト用のドロップカーソルを隠す */.block-node-dragging > .tiptap-dropcursor {display:none !important;}\n\n  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */.editor-container.gallery-mode.svelte-15ticnd .tiptap-dropcursor {display:none !important;}\n\n  /* Tiptapエディターのスタイル */.tiptap-editor {display:block;padding:var(--post-editor-block-padding);font-family:inherit;font-size:1.25rem;line-height:var(--post-editor-line-height);caret-color:var(--theme);outline:none;overflow-y:auto;overflow-x:hidden;scroll-padding-bottom:16px;scroll-behavior:auto;will-change:scroll-position;transform:translateZ(0);-webkit-tap-highlight-color:transparent;.editor-paragraph {margin:0;padding:0;color:var(--text);position:relative;z-index:2;word-break:normal;overflow-wrap:anywhere;line-break:loose;white-space:break-spaces;}.hashtag {color:var(--hashtag-text);font-weight:600;background:var(--hashtag-bg);padding:2px 4px;border-radius:var(--radius);word-break:break-all;}\n\n    /* 下辺の角丸を消し、固定中の下線を端までまっすぐにする */.hashtag.pinned {box-shadow:inset 0 -2px 0 var(--theme);border-end-start-radius:0;border-end-end-radius:0;}\n\n    /* 入力中のサジェスト装飾で分割された span を1つのハッシュタグとしてつなげる */.hashtag.hashtag-split-head {padding-inline-end:0;border-start-end-radius:0;border-end-end-radius:0;}.hashtag.hashtag-split-tail {padding-inline-start:0;border-start-start-radius:0;border-end-start-radius:0;}.preview-link {color:var(--link);word-break:break-all;}.preview-link:visited {color:var(--link-visited);}p.is-editor-empty:first-child::before {color:var(--text);content:attr(data-placeholder);float:left;height:0;pointer-events:none;opacity:0.6;\n      animation: svelte-15ticnd-editor-placeholder-enter var(--motion-enter) ease-out;}.toolbar-caret {display:inline-block;width:0;height:1.5em;margin-left:-1px;border-left:2px solid var(--text);vertical-align:-0.25em;pointer-events:none;\n      animation: svelte-15ticnd-toolbar-caret-blink 1s steps(1) infinite;}}\n\n  @keyframes svelte-15ticnd-editor-placeholder-enter {\n    from {\n      opacity: 0;\n    }\n  }\n\n  @keyframes svelte-15ticnd-toolbar-caret-blink {\n    0%,\n    49% {\n      opacity: 1;\n    }\n    50%,\n    100% {\n      opacity: 0;\n    }\n  }\n\n  /* ドロップゾーンのフェードアウトアニメーション（改善版） */.drop-zone-fade-out {\n    animation: svelte-15ticnd-dropZoneFadeOut 0.3s ease-out forwards;}\n\n  @keyframes svelte-15ticnd-dropZoneFadeOut {\n    from {\n      opacity: 0.9;\n      transform: scale(1);\n    }\n    to {\n      opacity: 0;\n      transform: scale(0.8);\n    }\n  }\n\n  /* タッチデバイス用の追加スタイル */\n  @media (hover: none) and (pointer: coarse) {.editor-container.svelte-15ticnd {-webkit-tap-highlight-color:transparent;will-change:scroll-position;}\n\n    /* ドラッグ中の視覚フィードバック強化 */.editor-image-button[data-dragging=\"true\"] {z-index:1;}.tiptap-editor {-webkit-user-select:text;user-select:text;-webkit-transform:translateZ(0);transform:translateZ(0);backface-visibility:hidden;}\n  }\n\n  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */.tiptap-editor .ProseMirror-gapcursor:after,\n  .tiptap-editor .ProseMirror-gapcursor:before {border-top-color:light-dark(black, white);}"
};
function ig(e, t) {
	oc(t, !0), dc(e, rg);
	let r = () => au(ee, "$_", a), [a, o] = eu(), l = iu(t, "hasPostingCapability", 19, () => t.hasStoredKey), u = iu(t, "isSwitchingAccount", 3, !1), m = iu(t, "profilePending", 3, !1), g = iu(t, "availableComposerHeight", 3, 152), v = iu(t, "minEditorHeight", 3, 152);
	iu(t, "hostCustomEmojiItems", 19, () => []);
	let y = q(() => !0), b = q(() => !0), te = q(() => R.isUploading), S = q(() => R.canPost), C = q(() => !1), T = Y(null), O = Y(null), k = Y(null), A = Y(!1), oe = Y(!1), le = Y(void 0), ue = Y(void 0), M = Y(void 0), de = !1, N = Y(rl({})), P = Y(rl({})), ot = q(() => d.value), st = q(() => !G(ot) || !!j.value), ut = Y(0), nn = q(() => (G(ut), F?.getInputMode() ?? "singleValue")), F = ad({
		getEditor: () => ia.value,
		getAuth: () => or.value,
		getRuntime: () => t.rxNostr,
		getEnvironment: cu,
		isFreePlacement: () => d.value,
		getItems: () => p.getItems(),
		addItem: (e) => p.addItem(e),
		removeItem: (e) => p.removeItem(e),
		removePlaceholderSize: (e) => ie.update((t) => {
			let n = { ...t };
			return delete n[e], n;
		}),
		restoreItems: (e, t) => {
			G(na)?.editor === e && !G(na).isCurrent() && (X(na, null), G(M)?.cancelActiveNip65Operations(), R.isSubmitPending = !1, R.postStatus.sending && ao());
			let n = tm({
				currentEditor: e,
				items: t
			});
			return Object.assign(G(N), n.imageOxMap), Object.assign(G(P), n.imageXMap), n.movedItemIds;
		},
		onChange: () => {
			X(ut, G(ut) + 1);
		},
		onUploadEnd: () => od(R, !1, "")
	});
	function rn(e) {
		return G(ut), ce(e.state.doc, F?.getContext() ?? !1);
	}
	function sn(e) {
		return !!rn(e).value && (!D(e) && !e.view.composing || h(e.state.doc));
	}
	K(() => {
		or.value, t.rxNostr, ia.value, j.value, tu(() => F?.sync());
	}), K(() => {
		s.value && tu(() => F?.abortUpload());
	});
	let I = q(() => R.postStatus), er = q(() => R.uploadErrorMessage), tr = q(() => ns.value), nr = q(() => ln.value), rr = q(() => to.value), ir = Y(!0), ar = !1, sr = q(() => t.hasStoredKey && !u() && G(nr) && !G(rr) && G(ir)), cr = null, ur = null, dr = null, ei = null, ri = Y(rl(152)), oi = q(() => !1), si = q(() => G(oi) ? `--post-editor-auto-grow-min-lines: ${t.hostOwnedConfig.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${t.hostOwnedConfig.editorMaxLines}lh;` : `--post-editor-min-height: ${v()}px; --post-editor-target-height: ${G(ri)}px;`), li = q(() => j.value && G(nn) === "uploadedShortcode" ? r()("reaction.shortcode_hint") : r()("postComponent.enter_your_text") || "テキストを入力してください");
	K(() => {
		ui(G(O), p.hasNonPlaceholderItems());
	});
	function ui(e, t) {
		let n = j.value && e ? rn(e).value : null;
		ni(e, t, j.value ? !!(e && sn(e)) : void 0, n?.type === "text" && n.text === "+" ? "favorite" : "plane");
	}
	let na = Y(null);
	K(() => {
		let e = G(na);
		e && !e.isCurrent() && (X(na, null), tu(() => {
			G(M)?.cancelActiveNip65Operations(), ia.value === e.editor && (R.isSubmitPending = !1, R.postStatus.sending && ao());
		}));
	});
	function L() {
		return G(I).sending || G(A);
	}
	K(() => {
		G(O), en(G(li));
	}), K(() => {});
	function ra() {
		if (G(oi)) return;
		let e = v();
		if (!cr || !ur) {
			X(ri, e, !0);
			return;
		}
		let t = Array.from(cr.children).reduce((e, t) => t === ur ? e : e + un(t), 0), n = lr({
			availableComposerHeight: g(),
			nonEditorHeight: t,
			minHeight: e
		});
		G(ri) !== n && X(ri, n, !0);
	}
	function aa(e) {
		let t = G(k)?.isCompositionInputAllowed() && e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "insertFromComposition");
		L() && !t && (e.preventDefault(), e.stopPropagation());
	}
	function oa(e) {
		e.preventDefault();
	}
	function sa(e) {
		let t = G(O)?.view.dom;
		G(C) && t && e.relatedTarget === t && t.focus({ preventScroll: !0 });
	}
	let ca = q(() => ud.value), la = q(() => G(ca).showSecretKeyDialog), ua = q(() => G(ca).showImageFullscreen), da = q(() => G(ca).fullscreenMediaId), eo = q(() => G(ca).fullscreenImageSrc), ro = q(() => G(ca).fullscreenImageAlt), oo = q(() => G(ca).showFloatingMessage), lo = q(() => G(ca).floatingMessageX), es = q(() => G(ca).floatingMessageY), rs = q(() => G(ca).floatingMessageText);
	K(() => {
		t.rxNostr && (G(M) ? G(M).setRxNostr(t.rxNostr) : X(M, new id(t.rxNostr, {
			getNip46SignerForSessionFn: (e) => dn.getSignerForSession(e),
			getParentClientSignerFn: () => ls.getSigner(),
			channelContextState: nt,
			replyQuoteState: w,
			replyQuoteService: new ne(),
			clearReplyQuoteFn: _,
			savePostHistoryFn: (e) => nm({
				input: e,
				postHistoryRepositoryImpl: on
			}),
			notificationPort: t.notificationPort,
			storeSignedEventsFn: (e, n) => t.storeSignedEventsFn?.(e, n)
		}), !0));
	});
	let is = sd({
		getCurrentEditor: () => G(O),
		getFileInput: () => G(le),
		getImageOxMap: () => G(N),
		getImageXMap: () => G(P),
		getUploadFailedText: (e) => r()(e),
		updateUploadState: (e, t) => {
			od(R, e, t);
		},
		setUploadErrorMessage: (e) => {
			R.uploadErrorMessage = e;
		},
		uploadFiles: async (e) => {
			if (L() || R.isSubmitPending || R.isUploading) return null;
			{
				let n = j.value;
				if (n && (e.files.length !== 1 || !e.files[0].type.startsWith("image/") && !dt(e.files[0]))) return R.uploadErrorMessage = r()("postComponent.reactionUnsupportedImage"), null;
				let i = n ? F?.beginUpload() : void 0;
				if (n && !i) return null;
				i && s.reset(), od(R, !0, "");
				try {
					let n = t.normalUploadFiles ?? (await import("./normalUploadHelper-154tC4AI.js")).uploadFiles;
					return i && (!i.isCurrent() || i.signal.aborted) ? null : await n({
						...e,
						...i ? { reactionUpload: i } : {}
					});
				} finally {
					i ? (i.isCurrent() && od(R, !1), F?.endUpload(i)) : od(R, !1);
				}
			}
			if (!t.hostOwnedConfig?.uploadMedia) return od(R, !1, r()("postComponent.media_not_supported")), null;
			od(R, !0, "");
			let n = sm({
				uploadMedia: t.hostOwnedConfig.uploadMedia,
				signal: t.hostOwnedConfig.signal
			});
			try {
				return await ai({
					...e,
					showUploadError: (e, t) => co(e, t, {
						updateUploadState: (e, t) => {
							od(R, e, t);
						},
						setUploadErrorMessage: (e) => {
							R.uploadErrorMessage = e;
						},
						keepUploading: !0
					}),
					setUploadErrorMessage: (e) => {
						R.uploadErrorMessage = e;
					},
					devMode: !1,
					dependencies: om(n.fileUploadManager),
					prepareFiles: n.prepareFiles,
					uploadPreparedFiles: n.uploadPreparedFiles,
					fileUploadManager: n.fileUploadManager,
					fileUploadManagerInstance: new n.fileUploadManager(),
					deferUploadStateClear: !0,
					isUploadAborted: () => !!t.hostOwnedConfig.signal.aborted
				});
			} finally {
				od(R, !1);
			}
		}
	}), as = sp({
		updatePostStatus: ds,
		clearContentAfterSuccess: function() {
			let e = !!(G(O)?.view.composing && an());
			e && G(O)?.view.dom.blur(), tl(), e ? G(k)?.retire() : G(k)?.markStale();
		},
		onPostSuccess: (e) => {
			e?.event?.kind === 7 ? t.onReactionResult?.(e) : t.onPostSuccess?.(e);
		}
	});
	ou(() => {
		F?.dispose(), de = !0, X(B, null), at("ownership"), G(M)?.cancelActiveNip65Operations();
	});
	function os(e) {
		G(k)?.markFailure(), as.markFailure(e);
	}
	K(() => {
		G(oi) || (g(), v(), G(st), G(er), G(O), G(st) && p.items.length, typeof window > "u" ? X(ri, 152, !0) : tu(() => ra()));
	});
	let ss = null, us = /* @__PURE__ */ new Set();
	function tc() {
		if (!ss || !cr) return;
		let e = /* @__PURE__ */ new Set();
		for (let t of Array.from(cr.children)) t !== ur && (e.add(t), us.has(t) || (ss.observe(t), us.add(t)));
		for (let t of Array.from(us)) e.has(t) || (ss.unobserve?.(t), us.delete(t));
	}
	K(() => {
		if (G(oi) || !cr || typeof ResizeObserver > "u") return;
		let e = null, t = () => {
			e === null && (e = window.requestAnimationFrame(() => {
				e = null, ra();
			}));
		}, n = new ResizeObserver(t);
		return ss = n, t(), n.observe(cr), tu(() => tc()), () => {
			ss === n && (ss = null), us.clear(), n.disconnect(), e !== null && window.cancelAnimationFrame(e);
		};
	}), K(() => {
		G(oi) || (G(st), G(st) && p.items.length, G(er), G(y), tu(() => tc()));
	}), dl(() => {
		X(A, !1), X(k, new uu((e) => {
			X(A, e === "stale");
		}), !0), dr = rm({
			isReactionMode: () => j.value !== null,
			onReactionImageUrls: (e) => {
				L() || R.isSubmitPending || R.isUploading || F?.addImageUrls(e);
			},
			getReactionInputMode: () => F?.getInputMode() ?? "singleValue",
			isInputBlocked: L,
			isCompositionInputAllowed: () => !!G(k)?.isCompositionInputAllowed(),
			compositionController: G(k) ?? void 0,
			placeholderText: G(li),
			editorContainerEl: ur,
			currentEditor: G(O),
			hasStoredKey: t.hasStoredKey,
			hasPostingCapability: l(),
			submitPost: el,
			onCustomEmojiSelect: t.onCustomEmojiSelect,
			getCustomEmojiItems: void 0,
			getProfileMentionItems: t.getProfileMentionItems,
			profileMentionSource: t.profileMentionSource,
			resolvePollQuote: t.resolvePollQuote,
			enterKeyBehavior: void 0,
			hostOwnedLite: !1,
			submitShortcuts: void 0,
			uploadFiles: G(y) ? (e) => {
				L() || is.performUpload(e);
			} : void 0,
			eventCallbacks: {
				onContentUpdate: (e, n) => {
					ii(e, n), t.onEditorContentUpdate?.();
				},
				onImageFullscreenRequest: (e, t, n) => {
					ud.showImageFullscreen(e, t, n || "");
				},
				onSelectImageNode: (e) => {}
			}
		}), X(T, dr.editor, !0);
		let e = null, n = (e) => {
			let n = e.isEmpty, r = !ar || G(ir) !== n;
			X(ir, n, !0), ar = !0, r && t.onEditorEmptyChange?.(n);
		}, r = (e) => {
			ui(e, p.hasNonPlaceholderItems());
		}, i = ({ editor: e }) => {
			n(e), r(e);
		};
		ei = G(T).subscribe((t) => {
			t !== null && t === e ? X(O, t, !0) : (e && e.off("transaction", i), e = t, X(O, t, !0), t ? (G(k)?.attach(t), n(t), r(t)) : (G(k)?.detach(), ni(null, !1)), t?.on("transaction", i), ia.set(t));
		});
		let a = (e) => {
			let { src: t, alt: n, mediaId: r } = e.detail;
			ud.showImageFullscreen(t, n, r || "");
		};
		return window.addEventListener("image-fullscreen-request", a), () => {
			F?.dispose(), G(k)?.destroy(), X(k, null), X(A, !1), ni(null, !1), ia.value === G(O) && (R.isSubmitPending = !1, ud.hideSecretKeyDialog()), window.removeEventListener("image-fullscreen-request", a), dr && (e && e.off("transaction", i), im({
				unsubscribe: dr.unsubscribe,
				componentUnsubscribe: ei ?? (() => {}),
				handlers: dr.handlers,
				currentEditor: G(O),
				editorContainerEl: ur,
				submitPost: el
			}), ei = null);
		};
	});
	let rc = is.handleFileSelect;
	function ic() {
		G(O) && (so(G(O).view.dom) || it(G(O)));
	}
	function ac(e) {
		if (!G(O) || L()) return;
		ic();
		let { state: t, view: n } = G(O), r = e < 0 ? t.selection.from : t.selection.to, i = Math.max(0, Math.min(t.doc.content.size, r + e));
		if (i === r) return;
		let a = di.near(t.doc.resolve(i), e);
		n.dispatch(t.tr.setSelection(a).scrollIntoView().setMeta("addToHistory", !1));
	}
	function lc(e, t) {
		let { state: n } = e, { from: r, to: i } = n.selection, a = r > 1 ? n.doc.textBetween(r - 1, r, "\n", "\n") : "", o = i < n.doc.content.size - 1 ? n.doc.textBetween(i, i + 1, "\n", "\n") : "", s = a && !/\s/.test(a) ? " " : "", c = o && /\s/.test(o) ? "" : " ";
		e.chain().focus().insertContentAt({
			from: r,
			to: i
		}, `${s}${t}${c}`).scrollIntoView().run();
	}
	function uc() {
		return !!G(O) && !!G(M) && !u() && !G(I).sending && !R.isUploading && !G(I).completed && l();
	}
	let B = Y(null);
	async function el(e) {
		if (!G(O) || !(uc() && (j.value && G(O) ? sn(G(O)) : ti(G(O), p.hasNonPlaceholderItems())) && !R.isSubmitPending && !G(la)) || !G(M)) return;
		let n = G(O), r = j.value;
		if (r) {
			let e = rn(n).value;
			if (!e) return;
			let i = t.rxNostr, a = or.value, o = () => !de && ia.value === n && t.rxNostr === i && lt(or.value, a) && j.value === r, s = {
				editor: n,
				isCurrent: o
			};
			X(na, s);
			let c = !1;
			R.isSubmitPending = !0, as.markSending();
			try {
				let t = await x.react({
					target: r.event,
					relayHints: r.relayHints,
					value: e,
					publisher: G(M),
					isCurrent: o
				});
				if (!o()) return;
				c = !0, t.success ? (at("success"), as.markSuccess(t)) : os(rt(t.error) ? t.error : "reaction.failed");
			} finally {
				G(na) === s && (c || o()) && (X(na, null), !de && ia.value === n && (R.isSubmitPending = !1));
			}
		} else {
			R.isSubmitPending = !0;
			try {
				if (n.isDestroyed || ia.value !== n || !uc()) return;
				let e = G(M).preparePostPayload(n);
				if (io(n.state.doc), nc(e.content)) {
					ud.showSecretKeyDialog(e.content, e.emojiTags), R.isSubmitPending = !1;
					return;
				}
				n.view.composing && G(k)?.startSession(tt.getState(n.state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await G(M).performPostSubmission(n, e, G(N), G(P), () => {
					de || (as.markSending(), R.isSubmitPending = !1);
				}, (e) => {
					de || as.markSuccess(e);
				}, (e) => {
					de || os(e);
				});
			} finally {
				!de && ia.value === n && (R.isSubmitPending = !1);
			}
		}
	}
	function tl() {
		if (at("success"), G(M) && G(O)) G(M).clearContentAfterSuccess(G(O));
		else if (G(O)) {
			let e = t.hostOwnedConfig?.hashtagPinEnabled === !0 ? se(n().hashtags) : [];
			E.replace(e), G(O).chain().clearContent().run(), ta.reset(), ae.reset(), p.clearAll(), X(N, {}, !0), X(P, {}, !0), _(), e.length > 0 && G(O).commands.insertContent(` ${e.map((e) => `#${e}`).join(" ")}`), G(O).commands.focus("start");
		}
	}
	async function ru() {
		if (!G(la) || !uc()) return;
		let e = ud.getPendingPost(), t = ud.getPendingEmojiTags();
		e.trim() && G(M) && G(O) && (G(O).view.composing && G(k)?.startSession(tt.getState(G(O).state) ?? { idsByGeneration: /* @__PURE__ */ new Map() }), await cp({
			postManager: G(M),
			currentEditor: G(O),
			imageOxMap: G(N),
			imageXMap: G(P),
			pendingPost: e,
			pendingEmojiTags: t,
			onStart: () => {
				as.markSending(), ud.hideSecretKeyDialog();
			},
			onSuccess: as.markSuccess,
			onFailure: os
		}));
	}
	let su = ud.hideSecretKeyDialog, Z = ud.hideImageFullscreen, du = q(() => up({
		mediaFreePlacement: G(ot),
		includeTemporaryGallery: G(ot) && !!j.value,
		galleryItems: p.items,
		currentEditor: G(O)
	})), ed = q(() => dp(G(du), G(da), G(eo)));
	K(() => {
		G(I).error && G(O) && G(M) && G(M).preparePostContent(G(O)) !== R.content && ds({
			...G(I),
			error: !1,
			message: ""
		});
	});
	let td = !0, nd = !d.value;
	K(() => {
		let e = !d.value;
		if (j.value) return;
		if (td) {
			td = !1, nd = e;
			return;
		}
		if (!G(O) || nd === e) return;
		nd = e;
		let t = G(O);
		if (e) tu(() => em({
			currentEditor: t,
			imageOxMap: G(N),
			imageXMap: G(P),
			addGalleryItem: (e) => p.addItem(e),
			createMediaItemId: cs
		})) && tu(() => {
			X(N, {}, !0), X(P, {}, !0);
		});
		else {
			let e = tm({
				currentEditor: t,
				items: tu(() => p.getItems())
			});
			e.hadItems && tu(() => {
				X(N, e.imageOxMap, !0), X(P, e.imageXMap, !0);
			}), tu(() => p.clearAll());
		}
	});
	var rd = {
		uploadFiles: async function(e) {
			return L() ? null : await is.performUpload(e);
		},
		focusEditor: function() {
			G(O)?.commands.focus();
		},
		blurEditor: function() {
			G(O)?.commands.blur();
		},
		insertTextContent: function(e) {
			if (!G(O) || !e || L()) return;
			let t = G(O), n = e.split("\n").map((e) => ({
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
			if (!G(O) || !e || L()) return !1;
			let t = e.split("\n").map((e) => ({
				type: "paragraph",
				content: e ? [{
					type: "text",
					text: e
				}] : void 0
			}));
			return G(O).isEmpty ? G(O).commands.setContent({
				type: "doc",
				content: t
			}) : G(O).chain().focus("end").insertContent([{ type: "paragraph" }, ...t]).run(), G(O).commands.focus("end"), !0;
		},
		loadDraftContent: function(e) {
			if (!G(O) || !e || L()) return;
			let t = no(e);
			G(O).commands.setContent(t || "<p></p>"), G(O).commands.focus("end");
		},
		getEditorHtml: function() {
			return G(O) ? G(O).getHTML() : "";
		},
		appendMediaToEditor: function(e) {
			if (!G(O) || e.length === 0 || L()) return;
			let { schema: t } = G(O).state, n = G(O).state.tr, r = G(O).state.doc.content.size;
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
					n = n.insert(r, a), r += a.nodeSize, e.ox && X(N, {
						...G(N),
						[i]: e.ox
					}, !0), e.x && X(P, {
						...G(P),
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
			}), G(O).view.dispatch(n), G(O).commands.focus("end");
		},
		insertCustomEmoji: function(e) {
			if (!G(O) || L()) return !1;
			let t = G(O).state.doc;
			return function(e, t) {
				let n = e.view.dom;
				cn() && document.activeElement !== n ? e.commands.insertCustomEmoji(t) : e.chain().focus().insertCustomEmoji(t).run();
			}(G(O), e), !t.eq(G(O).state.doc);
		},
		insertProfileMention: function(e) {
			return !(!G(O) || j.value || L() || !i(G(O), e));
		},
		moveCaretLeft: function() {
			ac(-1);
		},
		moveCaretRight: function() {
			ac(1);
		},
		deleteBackward: function() {
			if (!G(O) || L()) return;
			ic();
			let { state: e, view: t } = G(O), { selection: n } = e;
			if (!n.empty) {
				G(O).commands.deleteSelection();
				return;
			}
			let r = n.$from.nodeBefore;
			if (r) {
				let i = r.isText ? Array.from(r.text ?? "").at(-1)?.length ?? 0 : r.nodeSize;
				i > 0 && t.dispatch(e.tr.delete(n.from - i, n.from).scrollIntoView());
			} else G(O).commands.first(({ commands: e }) => [() => e.joinBackward(), () => e.selectNodeBackward()]);
		},
		publishPoll: async function(e) {
			let t = G(M);
			if (!t || !uc()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let n = G(O);
			if (!n || n.isDestroyed || L() || j.value) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let r = or.value, i = await ah.publish({
				draft: e,
				publisher: t,
				isCurrent: () => !de && G(M) === t && lt(or.value, r)
			});
			if (!i.success || !i.event) return i;
			let a = lu.neventEncode({
				id: i.event.id,
				relays: (i.acceptedRelays ?? []).slice(0, 3),
				author: i.event.pubkey,
				kind: i.event.kind
			});
			if (n && !n.isDestroyed && G(O) === n && !L()) {
				let e = `nostr:${a}`, t = ct(i.event, e);
				t && ec(n, t) || lc(n, e);
			}
			return i;
		},
		votePoll: async function(e) {
			let t = G(M);
			if (!t || u() || !l()) return {
				success: !1,
				error: "nostr_not_ready"
			};
			let n = or.value;
			return ah.vote({
				vote: {
					pollId: e.pollId,
					pollType: e.pollType,
					optionIds: e.optionIds,
					responses: e.responses,
					endsAt: e.endsAt
				},
				pollRelays: e.relays,
				publisher: t,
				isCurrent: () => !de && G(M) === t && lt(or.value, n)
			});
		},
		insertLineBreak: function() {
			G(O) && !L() && (ic(), G(O).commands.keyboardShortcut("Enter"));
		},
		submitPost: el,
		resetPostContent: function() {
			at("reset"), G(O) && (G(M) ? G(M).resetPostContent(G(O)) : G(O).chain().clearContent().run());
		},
		clearContentAfterSuccess: tl,
		openFileDialog: function() {
			!G(y) || L() || R.isSubmitPending || R.isUploading || G(le)?.click();
		},
		openAttachmentFileDialog: function() {
			!G(y) || j.value || L() || R.isSubmitPending || R.isUploading || G(ue)?.click();
		}
	}, Q = ng(), cd = ul(Q);
	let ld;
	var $ = nu(cd);
	let dd;
	var ef = nu($), tf = (e) => {
		var t = oh(), n = nu(t);
		{
			let e = q(() => G(tr)?.displayName), t = q(() => G(tr)?.name), r = q(() => G(tr)?.picture || "");
			ea(n, {
				get pubkeyHex() {
					return or.value.pubkey;
				},
				get displayName() {
					return G(e);
				},
				get name() {
					return G(t);
				},
				showLoadingIndicator: !0,
				get pending() {
					return m();
				},
				get src() {
					return G(r);
				},
				alt: "",
				fallbackAriaLabel: "",
				rootClassName: "editor-account-placeholder-avatar",
				imageClassName: "editor-account-placeholder-image",
				fallbackClassName: "editor-account-placeholder-fallback"
			});
		}
		H(t), V(e, t);
	};
	U(ef, (e) => {
		G(sr) && e(tf);
	});
	var nf = W(ef, 2), rf = (e) => {
		var t = sh(), n = ul(t);
		uo(n, {
			get editor() {
				return G(O);
			},
			class: "editor-content"
		});
		var r = W(n, 2);
		{
			let e = q(() => G(I).sending || G(A));
			th(r, {
				get editor() {
					return G(O);
				},
				get enabled() {
					return G(b);
				},
				get disabled() {
					return G(e);
				}
			});
		}
		V(e, t);
	};
	U(nf, (e) => {
		G(T) && G(O) && e(rf);
	});
	var af = W(nf, 2), sf = (e) => {
		var t = lh(), n = nu(t);
		{
			let e = q(() => !G(S) || G(I).sending || G(te) || !l() || G(I).completed), t = q(() => r()("postComponent.post"));
			re(n, {
				variant: "primary",
				shape: "circle",
				contentLayout: "icon",
				className: "editor-submit-button",
				get disabled() {
					return G(e);
				},
				onClick: () => {
					!G(S) || G(I).sending || G(te) || !l() || G(I).completed || el();
				},
				onfocus: sa,
				get ariaLabel() {
					return G(t);
				},
				children: (e, t) => {
					var n = ch();
					V(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		H(t), il("pointerdown", t, oa, !0), V(e, t);
	};
	U(af, (e) => {
		G(C) && e(sf);
	}), H($), sl($, (e, t) => ep?.(e, t), () => ({ dragOver: (e) => X(oe, e, !0) })), sl($, (e) => tp?.(e)), sl($, (e) => np?.(e)), sl($, (e, t) => rp?.(e, t), () => !0), al($, (e) => ur = e, () => ur);
	var cf = W($, 2), lf = (e) => {
		of(e, {});
	};
	U(cf, (e) => {
		G(st) && e(lf);
	});
	var uf = W(cf, 2), df = (e) => {
		var t = dh(), n = ul(t);
		al(n, (e) => X(le, e), () => G(le));
		var r = W(n, 2), i = (e) => {
			var t = uh();
			al(t, (e) => X(ue, e), () => G(ue)), ll((e) => J(t, "accept", e), [() => f.join(",")]), z("change", t, rc), V(e, t);
		};
		U(r, (e) => {
			j.value || e(i);
		}), ll((e) => {
			J(n, "accept", e), n.multiple = !j.value;
		}, [() => j.value ? "image/png,image/jpeg,image/webp,image/gif,image/avif,.avif" : c.join(",")]), z("change", n, rc), V(e, t);
	};
	U(uf, (e) => {
		G(y) && e(df);
	});
	var ip = W(uf, 2), ap = (e) => {
		var t = eg(), n = ol(t, !0);
		ll(() => nl(n, G(er))), V(e, t);
	};
	U(ip, (e) => {
		G(er) && e(ap);
	}), H(cd), al(cd, (e) => cr = e, () => cr);
	var op = W(cd, 2);
	{
		let e = q(() => G(la)), t = q(() => r()("postComponent.secret_key_title")), n = q(() => r()("postComponent.secret_key_detected")), i = q(() => r()("postComponent.secret_key_post")), a = q(() => r()("postComponent.cancel")), o = q(() => ru), s = q(() => su);
		tn(op, {
			get open() {
				return G(e);
			},
			get title() {
				return G(t);
			},
			get description() {
				return G(n);
			},
			get confirmLabel() {
				return G(i);
			},
			get cancelLabel() {
				return G(a);
			},
			confirmVariant: "danger",
			get onConfirm() {
				return G(o);
			},
			get onCancel() {
				return G(s);
			},
			contentClass: "secretkey-warning-dialog"
		});
	}
	var lp = W(op, 2);
	ci(lp, {
		get src() {
			return G(eo);
		},
		get alt() {
			return G(ro);
		},
		get onClose() {
			return Z;
		},
		get mediaList() {
			return G(du);
		},
		get currentIndex() {
			return G(ed);
		},
		onNavigate: function(e) {
			let t = function(e, t) {
				return e[t];
			}(G(du), e);
			t && ud.showImageFullscreen(t.src, t.alt ?? "", t.id ?? "");
		},
		get show() {
			return G(ua);
		},
		set show(e) {
			X(ua, e);
		}
	});
	var am = W(lp, 2), cm = (e) => {
		et(e, {
			get show() {
				return G(oo);
			},
			get x() {
				return G(lo);
			},
			get y() {
				return G(es);
			},
			children: (e, t) => {
				var n = tg(), r = ol(n, !0);
				ll(() => nl(r, G(rs))), V(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	U(am, (e) => {
		G(oo) && e(cm);
	}), ll((e) => {
		ld = sc(cd, 1, "post-container svelte-15ticnd", null, ld, { "editor-auto-grow": G(oi) }), cc(cd, G(si)), dd = sc($, 1, "editor-container svelte-15ticnd", null, dd, {
			"drag-over": G(oe),
			"gallery-mode": G(st),
			sending: G(I).sending || G(A),
			"editor-submit-enabled": G(C),
			"account-avatar-placeholder": G(sr)
		}), J($, "aria-label", e), J($, "aria-readonly", G(I).sending || G(A) ? "true" : void 0), J($, "aria-disabled", void 0);
	}, [() => r()("postComponent.editor_label")]), z("click", $, function(e) {
		L() ? e.preventDefault() : e.target instanceof HTMLElement && G(O) && (ts(e.target) || G(O).commands.focus("end"));
	}), il("keydown", $, function(e) {
		L() && (!G(k)?.isCompositionInputAllowed() || !e.isComposing && e.keyCode !== 229) && (e.preventDefault(), e.stopPropagation());
	}, !0), z("keydown", $, function(e) {
		!G(O) || e.currentTarget !== e.target || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), G(O).commands.focus("end"));
	}), il("beforeinput", $, aa, !0), il("paste", $, aa, !0), il("cut", $, aa, !0), il("drop", $, aa, !0), V(e, Q);
	var lm = cl(rd);
	return o(), lm;
}
tl([
	"click",
	"keydown",
	"change"
]);
export { ig as default };

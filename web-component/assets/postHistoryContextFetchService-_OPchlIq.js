import { n as e } from "./appRuntimeEnvironment-COhOGhyf.js";
import { f as t, i as n } from "./esm-D0lnBI_d.js";
import { i as r, n as i } from "./relayConfigUtils-DCjtcA7g.js";
import { a, o, s } from "./postHistoryEventUtils-CRavKef0.js";
import { f as c, n as l } from "./ehagakiDb-Db6fb6pk.js";
import { n as u, r as d } from "./operation-BvvVb9hz.js";
import { i as f, l as p, s as m, t as h } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { $ as g, A as _, B as v, D as y, H as b, I as x, J as ee, K as te, M as S, O as C, R as w, T, U as E, W as D, Z as O, a as k, c as A, i as j, j as M, k as N, t as P, tt as F, w as I } from "./postHistoryRepository-Copm-rT-.js";
import { a as L, i as R, r as z } from "./hostRelayRuntime-IBhotscs.js";
import { t as B } from "./localRelayUrl-BJIlpJNU.js";
import { i as V, n as ne, o as re, s as ie } from "./query-ek3--mC4.js";
import { r as ae } from "./publish-CF-7eYDS.js";
import { t as oe } from "./sensitivePayloadRepository-DY_T1ofC.js";
import { t as se } from "./nip65RelayDirectory-CPoI7TIK.js";
function H(e) {
	if (R()) return z();
	let t = i.sanitizeExternalRelayUrls(e ? [...i.extractWriteRelays(e), ...i.extractReadRelays(e)] : []);
	return t.length ? t : i.sanitizeExternalRelayUrls(r);
}
function ce(e) {
	return JSON.stringify([
		R(),
		H(e),
		e ?? null
	]);
}
function le(e, t) {
	if (R()) return z();
	let n = e ? [...i.extractReadRelays(e), ...i.extractWriteRelays(e)] : [], a = i.sanitizeExternalRelayUrls(n, { limit: t });
	return a.length > 0 ? a : i.sanitizeExternalRelayUrls(r, { limit: t });
}
var U = 6e3, W = 6e3, G = 6e3, K = 35e3, ue = 6e4;
function q(e) {
	return Array.from(e).sort((e, t) => e.localeCompare(t));
}
function de() {
	let e = Math.random().toString(36).slice(2, 10);
	return `post-history-repair-${Date.now().toString(36)}-${e}`;
}
function fe(e, t) {
	let n = (() => {
		switch (e) {
			case "dialog-open-refresh":
			case "visibility-resume":
			case "foreground-periodic": return 30;
			case "dialog-open-catchup":
			case "older-backfill": return 150;
			case "repair-visible-range": return 250;
			default: return 150;
		}
	})();
	return Number.isFinite(t) ? Math.max(1, Math.trunc(t ?? n)) : n;
}
function pe(e, t) {
	if (Number.isFinite(t)) return Math.max(1, Math.trunc(t ?? 1));
	switch (e) {
		case "dialog-open-refresh":
		case "dialog-open-catchup":
		case "visibility-resume":
		case "foreground-periodic": return W;
		case "older-backfill": return G;
		case "repair-visible-range": return K;
		default: return U;
	}
}
function me(e, t = !1) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls),
		...t ? { attestation: e.attestation } : {}
	})).sort((e, t) => t.event.created_at - e.event.created_at);
}
var J = new class {
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now;
	}
	fetchLatest(e, t) {
		return this.fetch(e, t);
	}
	fetchRelayPage(e, t) {
		return this.fetch(e, t, t.relayUrl, t.ids);
	}
	fetch(e, t, n, r) {
		let a = r && new Set(r), s = this.now(), c = t.kinds ?? [...b], l = fe(t.reason, t.limit), f = Math.min(t.reason === "repair-visible-range" || n ? Infinity : 6e3, pe(t.reason, t.timeoutMs)), m = n === void 0 ? H(t.relayConfig) : i.sanitizeExternalRelayUrls([n]), h = [
			"dialog-open-refresh",
			"visibility-resume",
			"foreground-periodic"
		].includes(t.reason ?? ""), g = !n && h && !R() ? m.slice(0, 4) : m, _ = t.until ?? Math.max(0, Math.floor(s / 1e3)), v = /* @__PURE__ */ new Map(), y = g.map((e) => {
			let t = de();
			return {
				relayUrl: e,
				subId: `${t}:0`,
				request: V(t),
				rawCount: 0,
				eventIds: /* @__PURE__ */ new Set(),
				oldestCreatedAt: null,
				newestCreatedAt: null,
				eoseReceived: !1,
				verificationDrained: !1,
				finished: !1,
				failed: !1,
				hints: [],
				authRequired: !1,
				authAutoResent: !1,
				requestCount: 0
			};
		}), x = new Map(y.map((e) => [e.relayUrl, e])), S = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), D = [], O = !1, k, A, j = () => {}, M = () => {}, N = !1, P = !1, F = !1, I = () => void 0, L = () => {
			y.forEach((e) => e.subscription?.unsubscribe?.()), D.forEach((e) => e.unsubscribe?.());
		}, z = (e) => {
			let r = me(v, n !== void 0), i = r.map(({ event: e }) => e.created_at), o = i.length ? Math.min(...i) : null, s = i.length ? Math.max(...i) : null, c = y.map((t) => ({
				relayUrl: t.relayUrl,
				eoseReceived: t.eoseReceived,
				verificationDrained: t.verificationDrained,
				termination: e === "cancelled" ? "cancelled" : t.eoseReceived && t.verificationDrained ? "eose" : t.failed ? "error" : A === "quorum" ? "early-stop" : "timeout",
				rawCount: t.rawCount,
				oldestCreatedAt: t.oldestCreatedAt,
				saturated: t.rawCount >= l
			})), u = a ? [] : te({
				since: t.since,
				until: _,
				oldestCreatedAt: o,
				outcomes: c,
				cancelled: e === "cancelled"
			}), d = y.filter((e) => e.eoseReceived).map((e) => e.relayUrl), f = c.filter((e) => e.termination === "eose"), p = m.length > 0 && f.length >= Math.ceil(m.length / 2), h = t.since !== void 0 && ee(u, m).some((e) => e.since <= t.since && e.until >= _), b = y.filter((e) => e.rawCount || e.eventIds.size).map((e) => ({
				relayUrl: e.relayUrl,
				rawCount: e.rawCount,
				uniqueCount: e.eventIds.size
			})).sort((e, t) => e.relayUrl.localeCompare(t.relayUrl)), x = y.flatMap((e) => e.oldestCreatedAt === null ? [] : [e.oldestCreatedAt]), D = y.reduce((e, t) => e + t.rawCount, 0), O = c.some((e) => e.saturated), k = S.size > 0 || d.length > 0 || w.size > 0, j = y.length > 0 && !k && y.every((e) => e.failed);
			return {
				status: e,
				completionReason: A,
				events: r,
				fetchedAt: this.now(),
				nextUntil: x.length ? Math.max(...x) : null,
				hasMore: O,
				relayUrls: g,
				observedRelayUrls: b.map((e) => e.relayUrl),
				rawCount: D,
				uniqueCount: r.length,
				duplicateCount: Math.max(0, D - r.length),
				perRelayCounts: b,
				oldestCreatedAt: o,
				newestCreatedAt: s,
				requestedRelayUrls: g,
				eventRelayUrls: q(S),
				eoseRelayUrls: d,
				closedRelayUrls: q(C),
				errorRelayUrls: q(T),
				downRelayUrls: q(E),
				completedByRxNostr: N,
				completedByLocalTimeout: P,
				hasAnyRelayResponse: k,
				allRelaysFailed: j,
				canonicalRelayUrls: m,
				relayOutcomes: c,
				relayFetchCoverage: u,
				coverageRequestRange: {
					since: t.since ?? null,
					until: _
				},
				...n && y[0] ? { page: {
					subscriptionId: y[0].subId,
					hints: y[0].hints,
					authRequired: y[0].authRequired,
					authAutoResent: y[0].authAutoResent,
					bufferLimited: F,
					requestCount: y[0].requestCount,
					eoseReceivedAt: y[0].eoseReceivedAt
				} } : {},
				...t.reason === "repair-visible-range" ? {
					coverageRelayUrls: m,
					coverageEoseRelayUrls: f.map((e) => e.relayUrl),
					bestEffortRelayUrls: [],
					coverageComplete: p && h,
					coverageSaturated: O && !h,
					allCoverageRelaysFailed: j
				} : {}
			};
		}, B = (e) => {
			let t = i.sanitizeExternalRelayUrls(e ? [e] : [])[0];
			return t ? x.get(t) : void 0;
		};
		return {
			promise: new Promise((i) => {
				I = (e) => {
					O || (O = !0, A ??= e === "success" ? "complete" : e, L(), j(), t.operation || k?.finish(A), i(z(e)));
				};
				let s = (e) => {
					A = e, P = e === "timeout", N = e === "complete", I(e === "cancelled" ? "cancelled" : e === "timeout" ? "timeout" : y.length && y.every((e) => e.failed) ? "error" : "success");
				};
				k = t.operation ?? new u(f, s, {
					now: this.now,
					setTimeoutFn: this.setTimeoutFn,
					clearTimeoutFn: this.clearTimeoutFn
				}), j = k.add(() => s(k.reason ?? "cancelled"));
				let m = !n && (t.quorumEarlyStop ?? t.reason !== "repair-visible-range");
				if (M = d(k, y, m, s), !O) {
					if (!y.length || a && !a.size) I("error");
					else try {
						let i = (e, t) => {
							e && D.push(e.subscribe({ next: t }));
						};
						i(e.createAllMessageObservable?.(), (e) => {
							let t = B(e.from);
							if (t && !O) {
								if (e.type === "NOTICE") w.add(t.relayUrl);
								else if (e.subId === t.subId) {
									if (e.type === "EVENT") t.finished || (t.rawCount += 1), n && t.rawCount > l * 4 && (F = !0, I("error"));
									else if (e.type === "EOSE") {
										t.eoseReceived = !0, t.eoseReceivedAt = this.now();
										let n = e.message;
										t.hints = Array.isArray(n) && Array.isArray(n[2]) ? n[2].filter((e) => typeof e == "string" && [
											"finish",
											"more",
											"auth"
										].includes(e)) : [];
									} else e.type === "CLOSED" && (C.add(t.relayUrl), e.notice?.startsWith("auth-required:") ? t.authRequired = !0 : t.failed = !0);
								}
							}
						}), n && e.createOutgoingMessageObservable && D.push(e.createOutgoingMessageObservable().subscribe({ next: (e) => {
							let t = e.message, n = B(e.to);
							n && Array.isArray(t) && t[0] === "REQ" && t[1] === n.subId && (n.requestCount++, n.authRequired && (n.authAutoResent = !0));
						} })), i(e.createAllErrorObservable?.(), (e) => {
							let t = B(e.from);
							t && !t.finished && (t.failed = !0, T.add(t.relayUrl));
						}), i(e.createConnectionStateObservable?.(), (e) => {
							let t = B(e.from);
							t && !t.finished && [
								"error",
								"rejected",
								"terminated"
							].includes(e.state) && (t.failed = !0, E.add(t.relayUrl));
						});
						for (let i of y) {
							if (i.subscription = p(e, i.request, { on: { relays: [i.relayUrl] } }).subscribe({
								next: (r) => {
									if (O) return;
									let s = r.event;
									if (s.pubkey !== t.pubkeyHex || !c.includes(s.kind) || t.since !== void 0 && s.created_at < t.since || t.until !== void 0 && s.created_at > t.until || a && (!a.has(s.id) || B(r.from) !== i)) return;
									S.add(i.relayUrl), i.eventIds.add(s.id), i.oldestCreatedAt = Math.min(i.oldestCreatedAt ?? s.created_at, s.created_at), i.newestCreatedAt = Math.max(i.newestCreatedAt ?? s.created_at, s.created_at), e.createAllMessageObservable || (i.rawCount += 1);
									let u = v.get(s.id);
									if (u) o(u.event, s) && u.relayUrls.add(i.relayUrl);
									else {
										if (n && v.size >= l) {
											F = !0, I("error");
											return;
										}
										v.set(s.id, {
											event: s,
											relayUrls: /* @__PURE__ */ new Set([i.relayUrl]),
											attestation: r.attestation
										});
									}
								},
								complete: () => {
									i.verificationDrained = !0, i.finished = !0, M();
								},
								error: () => {
									i.finished = !0, i.failed = !0, T.add(i.relayUrl), M();
								}
							}), O) {
								i.subscription?.unsubscribe?.();
								break;
							}
							i.finished || (i.request.emit({
								authors: [t.pubkeyHex],
								kinds: c,
								limit: l,
								...r ? { ids: r } : {},
								...t.since === void 0 ? {} : { since: t.since },
								...t.until === void 0 ? {} : { until: t.until }
							}), i.request.over());
						}
						M();
					} catch {
						I("error");
					}
				}
			}),
			cancel: () => I("cancelled")
		};
	}
}(), he = class {
	createClient;
	constructor(e = re) {
		this.createClient = e;
	}
	run(e, t, n) {
		let r = new AbortController(), i = () => r.abort(), a, o, s = () => void 0, l = new Promise((e) => {
			s = e;
		});
		return r.signal.addEventListener("abort", () => s(null), { once: !0 }), t.addEventListener("abort", i, { once: !0 }), t.aborted && i(), {
			promise: (async () => {
				if (r.signal.aborted) return null;
				try {
					return a = this.createClient({
						verifier: c,
						signer: ie(),
						skipVerify: !1,
						skipFetchNip11: !0,
						retry: { strategy: "off" }
					}), o = a.createAllMessageObservable().subscribe(({ message: e }) => {
						Array.isArray(e) && e[0] === "CLOSED" && typeof e[2] == "string" && e[2].startsWith("auth-required:") && i();
					}), await Promise.race([n(a, r.signal), l]);
				} catch {
					return null;
				} finally {
					i(), t.removeEventListener("abort", i), o?.unsubscribe(), a?.dispose();
				}
			})(),
			cancel: i
		};
	}
	fetchAuthored(e, t, n, r) {
		return this.run(e, n, async (n, i) => {
			let a = J.fetchRelayPage(n, {
				...t,
				relayUrl: e,
				timeoutMs: W,
				operation: r
			}), o = () => a.cancel();
			i.addEventListener("abort", o, { once: !0 }), i.aborted && o();
			let s = await a.promise.finally(() => i.removeEventListener("abort", o));
			if (s.status !== "success") throw Error("local_relay_fetch_failed");
			return {
				events: s.events.flatMap(({ event: e, attestation: t }) => t ? [{
					event: e,
					attestation: t
				}] : []),
				fetchedAt: s.fetchedAt,
				nextUntil: s.nextUntil,
				hasMore: s.hasMore,
				browsingRanges: s.relayFetchCoverage?.flatMap(({ ranges: e }) => e) ?? []
			};
		});
	}
	fetchRelated(e, t, r, i) {
		return this.run(e, r, async (r, a) => {
			let o = V(), s = /* @__PURE__ */ new Map();
			return new Promise((c) => {
				let l, u = () => {
					l?.unsubscribe(), a.removeEventListener("abort", u), c([...s.values()]);
				};
				a.addEventListener("abort", u, { once: !0 }), l = ne(r, o, { on: { relays: [e] } }, {
					operation: i,
					quorum: !1,
					timeoutMs: W,
					source: (e, t) => p(r, e, t)
				}).subscribe({
					next: ({ event: e, attestation: r }) => {
						!a.aborted && n(t, e) && s.size < (t.limit ?? 150) && s.set(e.id, {
							event: e,
							attestation: r
						});
					},
					complete: u,
					error: u
				}), a.aborted ? u() : (o.emit(t), o.over());
			});
		});
	}
	storeSignedEvent(e, t, n) {
		return this.storeSignedEvents(e, [t], n);
	}
	storeSignedEvents(e, t, n) {
		let r = [...new Map(t.map((e) => [e.id, e])).values()];
		return r.length ? this.run(e, n, async (t, n) => {
			let i = new u(W, () => void 0);
			i.bind(n);
			try {
				let n = await Promise.all(r.map((n) => ae(t, n, {
					targetRelays: [e],
					on: { relays: [e] },
					operation: i
				}).settled));
				if (n.some((e) => e.error === "post_timeout")) throw Error("local_relay_publish_timeout");
				return n.every((e) => e.success);
			} finally {
				i.finish();
			}
		}) : {
			promise: Promise.resolve(!n.aborted || null),
			cancel() {}
		};
	}
}, ge = /^(0|[1-9]\d{0,4})$/, Y = {
	status: "valid",
	ruleVersion: 1
};
function _e(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function X(e, t) {
	return m(e, t) ? {
		event: e,
		attestation: t
	} : f(e);
}
function ve(e) {
	if (typeof e != "string" || !ge.test(e)) return null;
	let t = Number(e);
	return Number.isInteger(t) && t >= 0 && t <= 65535 ? t : null;
}
function ye(e) {
	let t = e.tags.filter((e) => e[0] === "k");
	if (t.length === 0) return !0;
	let n = t.map((e) => ve(e[1]));
	return n.some((e) => e === null) ? !0 : n.some((e) => e !== null && C(e));
}
function be(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) n?.id && n.pubkey && t.set(n.id, n);
	return t;
}
function xe(e, t) {
	let n = e.get(t.targetAuthorPubkey) ?? /* @__PURE__ */ new Set();
	n.add(t.targetEventId), e.set(t.targetAuthorPubkey, n);
}
function Z(e, t) {
	return e.targetAuthorPubkey !== t.targetAuthorPubkey || e.targetEventId !== t.targetEventId || e.schemaVersion !== t.schemaVersion || e.deletionEventId !== t.deletionEventId || e.deletionEventPubkey !== t.deletionEventPubkey || y(e) !== y(t) || e.deletedAt !== t.deletedAt || e.reason !== t.reason || !o(e.rawEvent, t.rawEvent) || e.rawEventVerification?.status !== t.rawEventVerification?.status || e.rawEventVerification?.ruleVersion !== t.rawEventVerification?.ruleVersion || !h(e.relayUrls, t.relayUrls);
}
function Q(e, t, n) {
	let r = _e(e.rawEventVerification) && !o(e.rawEvent, t.rawEvent);
	return {
		...t,
		...r ? {
			rawEvent: e.rawEvent,
			rawEventVerification: e.rawEventVerification
		} : {},
		targetVerified: y(e) || y(t),
		relayUrls: i.sanitizeExternalRelayUrls([...e.relayUrls, ...t.relayUrls]),
		fetchedAt: Math.max(e.fetchedAt, t.fetchedAt),
		updatedAt: n(),
		schemaVersion: 2
	};
}
var Se = new class {
	db;
	now;
	constructor(e = l, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getDeletedTargets(e) {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = [];
		for (let t of e) {
			if (!t.targetAuthorPubkey || !t.targetEventId) continue;
			let e = `${t.targetAuthorPubkey}\n${t.targetEventId}`;
			n.has(e) || (n.add(e), r.push([t.targetAuthorPubkey, t.targetEventId]));
		}
		if (r.length === 0) return t;
		let i = await this.db.postHistoryDeletionRequests.where("[targetAuthorPubkey+targetEventId]").anyOf(r).toArray();
		for (let e of i) y(e) && xe(t, e);
		return t;
	}
	async getAllForTargetAuthorPubkey(e) {
		return e ? this.db.postHistoryDeletionRequests.where("targetAuthorPubkey").equals(e).toArray().then((e) => F(this.db, "postHistoryDeletionRequests").hydrate(e)) : [];
	}
	async saveLocalDeletion(e) {
		let n = X(e.deletionEvent, e.attestation);
		if (!n) throw Error("invalid_local_deletion_event");
		let r = n.event, i = Array.from(/* @__PURE__ */ new Set([...e.targetEventId ? [e.targetEventId] : [], ...e.targetEventIds ?? []]));
		if (i.length === 0 || r.kind !== 5 || !t(r.id)) throw Error("invalid_local_deletion_event");
		let a = e.fetchedAt ?? this.now(), o = null;
		await this.db.transaction("rw", this.db.events, this.db.postHistoryDeletionRequests, this.db.postHistory, this.db.sensitivePayloads, async () => {
			let t = await F(this.db, "postHistory").get(i[0]), n = !t && e.targetEvent ? f(e.targetEvent)?.event : null, c = t ?? (n && n.id === i[0] ? {
				eventId: n.id,
				pubkeyHex: n.pubkey,
				kind: n.kind,
				rawEvent: n
			} : void 0);
			if (!c || !C(c.kind) || !N(r, {
				id: c.eventId,
				pubkey: c.pubkeyHex
			})) throw Error("local_deletion_target_not_found");
			let l = c.rawEvent, u = s(l) ? x(l) : null, d = (u && v(l) ? u : null)?.eventId, p, m = [];
			for (let t of i) {
				let n = !1;
				if (t === c.eventId) n = N(r, {
					id: c.eventId,
					pubkey: c.pubkeyHex
				});
				else if (t === d) {
					let e = await F(this.db, "sensitivePayloads").get(t);
					n = !!e && e.deletedAt === void 0 && e.pubkeyHex === c.pubkeyHex && w(l, e.rawEvent, t) && N(r, {
						id: t,
						pubkey: c.pubkeyHex
					}), n && (p = e);
				}
				if (!n) continue;
				let i = M({
					deletionEvent: r,
					targetEventId: t,
					targetVerified: !0,
					relayUrls: e.relayUrls,
					fetchedAt: a
				}, this.now);
				i.rawEventVerification = { ...Y }, m.push(i);
			}
			if (m.length > 0) {
				let e = await F(this.db, "postHistoryDeletionRequests").bulkGet(m.map((e) => e.id)), t = m.map((t, n) => {
					let r = e[n];
					return r ? Q(r, t, this.now) : t;
				});
				await F(this.db, "postHistoryDeletionRequests").bulkPut(t);
			}
			p && await F(this.db, "sensitivePayloads").put({
				...p,
				deletedAt: e.deletedAt,
				deletionEventId: r.id,
				updatedAt: this.now()
			}), t && (t.deletedAt !== e.deletedAt || t.deletionEventId !== r.id) && (await F(this.db, "postHistory").put({
				...t,
				deletedAt: e.deletedAt,
				deletionEventId: r.id,
				updatedAt: this.now()
			}), o = c.pubkeyHex);
		}), o && A(o);
	}
	async upsertValidDeletionRequests(e) {
		if (e.targetEvents.length === 0 || e.deletionEvents.length === 0) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			ignoredCount: e.deletionEvents.length
		};
		let t = e.deletionEvents.flatMap((e) => {
			let t = X(e.event, e.attestation);
			return t ? [{
				...e,
				event: t.event,
				attestation: t.attestation
			}] : [];
		}), n = be(e.targetEvents), r = e.fetchedAt ?? this.now(), a = /* @__PURE__ */ new Map(), o = e.deletionEvents.length - t.length;
		for (let e of t) {
			let t = e.event.tags.filter((e) => e[0] === "e" && typeof e[1] == "string").map((e) => e[1]), s = !1;
			for (let o of t) {
				let t = n.get(o);
				if (!t) continue;
				let c = a.get(I(t.pubkey, t.id, e.event.id)), l = _({
					deletionEvent: e.event,
					targetEvent: t,
					relayUrls: i.sanitizeExternalRelayUrls([...c?.relayUrls ?? [], ...e.relayUrls ?? []]),
					fetchedAt: r
				}, this.now);
				l && (l.rawEventVerification = { ...Y }, a.set(l.id, l), s = !0);
			}
			s || (o += 1);
		}
		let s = Array.from(a.values());
		if (s.length === 0) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			ignoredCount: o
		};
		let c = 0, l = 0, u = 0;
		return await this.db.transaction("rw", this.db.events, this.db.postHistoryDeletionRequests, async () => {
			let e = await F(this.db, "postHistoryDeletionRequests").bulkGet(s.map((e) => e.id)), t = /* @__PURE__ */ new Map();
			e.forEach((e) => {
				e && t.set(e.id, e);
			});
			let n = [];
			for (let e of s) {
				let r = t.get(e.id);
				if (!r) {
					c += 1, n.push(e);
					continue;
				}
				let i = Q(r, e, this.now);
				Z(r, i) ? (l += 1, n.push(i)) : u += 1;
			}
			n.length > 0 && await F(this.db, "postHistoryDeletionRequests").bulkPut(n);
		}), {
			insertedCount: c,
			updatedCount: l,
			unchangedCount: u,
			ignoredCount: o
		};
	}
	async upsertImportedDeletionEvents(e) {
		let n = e.fetchedAt ?? this.now(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), o = 0;
		for (let a of e.deletionEvents) {
			let s = X(a.event, a.attestation);
			if (!s) {
				o += 1;
				continue;
			}
			let c = s.event;
			if (c.kind !== 5 || c.pubkey !== e.ownerPubkeyHex || !t(c.id)) {
				o += 1;
				continue;
			}
			let l = c.tags.filter((e) => e[0] === "e" && typeof e[1] == "string" && t(e[1])).map((e) => e[1]), u = Array.from(new Set(l));
			if (u.length === 0) {
				o += 1;
				continue;
			}
			let d = ye(c);
			i.add(c.id);
			for (let e of u) {
				let t = M({
					deletionEvent: c,
					targetEventId: e,
					targetVerified: !1,
					relayUrls: [],
					fetchedAt: n
				}, this.now);
				t.rawEventVerification = { ...Y }, r.set(t.id, {
					record: t,
					shouldStoreWithoutTarget: d
				});
			}
		}
		let s = Array.from(r.values());
		if (s.length === 0) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			ignoredCount: o,
			appliedDeletionCount: 0
		};
		let c = 0, l = 0, u = 0, d = 0, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
		await this.db.transaction("rw", [
			this.db.events,
			this.db.postHistoryDeletionRequests,
			this.db.postHistory,
			...e.localWriteScope ? [this.db.postHistoryWriteGeneration] : []
		], async () => {
			await O(this.db, e.localWriteScope);
			let t = await F(this.db, "postHistoryDeletionRequests").bulkGet(s.map((e) => e.record.id)), n = Array.from(new Set(s.map((e) => e.record.targetEventId))), r = await F(this.db, "postHistory").bulkGet(n), h = new Map(r.filter((e) => !!e).map((e) => [e.eventId, e])), g = [], _ = /* @__PURE__ */ new Set();
			s.forEach((e, n) => {
				let { record: r } = e, i = h.get(r.targetEventId);
				if (i && !C(i.kind) || !i && !e.shouldStoreWithoutTarget) return;
				i && i.deletedAt !== void 0 && i.rawEventVerification?.status === "valid" && i.rawEventVerification.ruleVersion === 1 && a(i.rawEvent, i) && !x(i.rawEvent) && m.add(r.targetEventId);
				let o = !!i && C(i.kind) && i.pubkeyHex === r.targetAuthorPubkey && i.pubkeyHex === r.deletionEventPubkey, s = {
					...r,
					targetVerified: o
				};
				f.add(r.targetEventId), _.add(r.deletionEventId);
				let d = t[n];
				if (!d) {
					c += 1, p.add(r.targetEventId), g.push(s);
					return;
				}
				let v = Q(d, s, this.now);
				Z(d, v) ? (l += 1, p.add(r.targetEventId), g.push(v)) : u += 1;
			});
			for (let e of i) _.has(e) || (o += 1);
			g.length > 0 && await F(this.db, "postHistoryDeletionRequests").bulkPut(g);
			let v = n.filter((e) => {
				let t = h.get(e);
				return !!t && C(t.kind) && t.deletedAt === void 0;
			});
			if (v.length > 0) {
				let e = await this.db.postHistoryDeletionRequests.where("targetEventId").anyOf(v).toArray(), t = /* @__PURE__ */ new Map();
				for (let n of e) {
					let e = t.get(n.targetEventId);
					e ? e.push(n) : t.set(n.targetEventId, [n]);
				}
				let n = [];
				for (let e of v) {
					let r = h.get(e), i = (t.get(e) ?? []).filter((e) => y(e) && e.targetAuthorPubkey === r.pubkeyHex && e.deletionEventPubkey === r.pubkeyHex).sort(T)[0];
					i && n.push({
						...r,
						...S(i),
						updatedAt: this.now()
					});
				}
				n.length > 0 && (await F(this.db, "postHistory").bulkPut(n), d += n.length);
			}
			await O(this.db, e.localWriteScope);
		});
		let h = Array.from(new Set(s.map((e) => e.record.targetEventId)));
		for (let e of h) f.has(e) && !p.has(e) && m.has(e) || (await j(e, this.db, this.now), await k(e, this.db, this.now));
		return {
			insertedCount: c,
			updatedCount: l,
			unchangedCount: u,
			ignoredCount: o,
			appliedDeletionCount: d
		};
	}
}(), Ce = new class {
	session = null;
	sessionGeneration = 0;
	sessionListeners = /* @__PURE__ */ new Set();
	stores = /* @__PURE__ */ new Map();
	transport;
	repository;
	payloads;
	deletions;
	getLocalRevision;
	runtimeKind;
	constructor(t = {}) {
		this.transport = t.transport, this.repository = t.repository ?? P, this.payloads = t.payloads ?? oe, this.deletions = t.deletions ?? Se, this.getLocalRevision = t.getLocalRevision ?? ((e) => g(l, e)), this.runtimeKind = t.runtimeKind ?? (() => e().runtimeKind);
	}
	getTransport() {
		return this.transport ??= new he();
	}
	configureSession(e) {
		this.cancelSession();
		let t = e.url && B(e.url);
		if (this.runtimeKind() !== "standalone" || !e.ownerPubkeyHex || !t) return () => void 0;
		let n = {
			generation: this.sessionGeneration,
			ownerPubkeyHex: e.ownerPubkeyHex,
			url: t,
			isActive: e.isActive,
			abort: new AbortController()
		};
		return this.session = n, () => {
			this.session === n && this.cancelSession();
		};
	}
	cancelSession() {
		this.session?.abort.abort(), this.session = null, this.stores.clear(), this.sessionGeneration += 1;
		for (let e of this.sessionListeners) e();
	}
	getSessionGeneration() {
		return this.sessionGeneration;
	}
	onSessionInvalidated(e) {
		return this.sessionListeners.add(e), () => {
			this.sessionListeners.delete(e);
		};
	}
	isConfigured(e) {
		return !!this.currentSession(e);
	}
	currentSession(e) {
		let t = this.session;
		return t && this.runtimeKind() === "standalone" && t.ownerPubkeyHex === e && !t.abort.signal.aborted && t.isActive() ? t : null;
	}
	isCurrent(e) {
		return this.currentSession(e.ownerPubkeyHex) === e;
	}
	storeSignedEventBestEffort(e, t = () => !0) {
		this.storeSignedEventsBestEffort([e], t);
	}
	storeSignedEventsBestEffort(e, t = () => !0) {
		let n = e.length ? this.currentSession(e[0].event.pubkey) : null;
		n && this.storeBatch(n, e, t);
	}
	storeBatch(e, t, n) {
		if (!this.isCurrent(e) || !n()) return;
		let r = [...new Map(t.filter(({ event: t, attestation: n }) => t.pubkey === e.ownerPubkeyHex && (D(t.kind) || t.kind === 5 || t.kind === 36) && m(t, n) && !this.stores.has(`${e.url}:${t.id}`)).map((e) => [e.event.id, e])).values()];
		if (!r.length) return;
		let i = r.map(({ event: t }) => `${e.url}:${t.id}`), a = Promise.resolve().then(async () => {
			if (!this.isCurrent(e) || !n()) return;
			let t = r.filter(({ event: e, attestation: t }) => m(e, t)).map(({ event: e }) => e);
			t.length && await this.getTransport().storeSignedEvents(e.url, t, e.abort.signal).promise;
		}).catch(() => void 0).finally(() => {
			for (let e of i) this.stores.get(e) === a && this.stores.delete(e);
		});
		for (let e of i) this.stores.set(e, a);
	}
	read(e) {
		let t = this.currentSession(e.pubkeyHex);
		if (!t) return {
			promise: Promise.resolve(null),
			cancel: () => void 0
		};
		let n = new AbortController(), r = !1, i = () => {
			r = !0, n.abort();
		};
		t.abort.signal.addEventListener("abort", i, { once: !0 });
		let a = new u(W, () => n.abort());
		a.bind(n.signal);
		let o = () => !n.signal.aborted && this.isCurrent(t) && e.isActive();
		return {
			promise: (async () => {
				let i = await this.getLocalRevision(t.ownerPubkeyHex);
				if (!o()) return null;
				let s = {
					ownerPubkeyHex: t.ownerPubkeyHex,
					expectedRevision: i,
					isActive: o
				}, c = await this.getTransport().fetchAuthored(t.url, e, n.signal, a).promise;
				if (!c || !o()) return null;
				let l = c.nextUntil ?? e.until, u = await this.repository.upsertFetchedEvents({
					events: c.events.map((e) => ({
						...e,
						relayUrls: []
					})),
					fetchedAt: c.fetchedAt,
					localWriteScope: s,
					localBrowsingWrite: {
						...s,
						kindsKey: E,
						localRelayUrl: t.url,
						browsingRanges: c.browsingRanges,
						...e.reason !== "repair-visible-range" && l != null ? {
							resumeHint: { nextUntil: l },
							initializeResumeHintOnly: e.reason !== "older-backfill"
						} : {}
					}
				});
				if (u.applied === !1 || !o()) return null;
				let d = u.insertedCount + u.updatedCount + u.appliedDeletionCount > 0, f = [...new Map([...c.events.map(({ event: e }) => e), ...e.targets ?? []].filter((e) => e.pubkey === t.ownerPubkeyHex && D(e.kind)).map((e) => [e.id, e])).values()], p = f.flatMap((e) => {
					let t = x(e);
					return t ? [t.eventId] : [];
				}), m = [...f.map((e) => e.id), ...p], h = await Promise.allSettled([p.length ? this.getTransport().fetchRelated(t.url, {
					ids: [...new Set(p)],
					authors: [t.ownerPubkeyHex],
					kinds: [36],
					limit: p.length
				}, n.signal, a).promise : Promise.resolve([]), m.length ? this.getTransport().fetchRelated(t.url, {
					authors: [t.ownerPubkeyHex],
					kinds: [5],
					"#e": [...new Set(m)],
					limit: e.limit ?? 150
				}, n.signal, a).promise : Promise.resolve([])]);
				if (o()) {
					let e = h[0].status === "fulfilled" ? h[0].value ?? [] : [];
					for (let t of e) {
						if (!o()) break;
						f.some((e) => w(e, t.event)) && (await this.payloads.putCandidate({
							...t,
							localWriteScope: s
						}), d = !0);
					}
					let n = h[1].status === "fulfilled" ? h[1].value ?? [] : [];
					if (o() && n.length) {
						let e = await this.deletions.upsertImportedDeletionEvents({
							ownerPubkeyHex: t.ownerPubkeyHex,
							deletionEvents: n,
							fetchedAt: c.fetchedAt,
							localWriteScope: s
						});
						d ||= e.appliedDeletionCount > 0;
					}
				}
				return r || !this.isCurrent(t) || !e.isActive() || await this.getLocalRevision(t.ownerPubkeyHex) !== i ? null : {
					ownerPubkeyHex: t.ownerPubkeyHex,
					sessionGeneration: t.generation,
					localRevision: i,
					changed: d,
					browsingRanges: c.browsingRanges,
					eventIds: c.events.map(({ event: e }) => e.id),
					nextUntil: c.nextUntil,
					hasMore: c.hasMore
				};
			})().catch(() => null).finally(() => {
				a.finish(), i(), t.abort.signal.removeEventListener("abort", i);
			}),
			cancel: i
		};
	}
	archiveAdoptedAuthored(e, t) {
		let n = this.currentSession(t.ownerPubkeyHex);
		return !n || !t.isActive() || t.expectedRevision === void 0 ? Promise.resolve() : (async () => {
			let r = t.expectedRevision, i = () => this.isCurrent(n) && t.isActive(), a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (!i()) return;
				if (a.has(n.event.id) || n.event.pubkey !== t.ownerPubkeyHex || !D(n.event.kind)) continue;
				let e = await this.repository.getByEventId(n.event.id);
				if (!i() || await this.getLocalRevision(t.ownerPubkeyHex) !== r) return;
				if (!e || e.pubkeyHex !== t.ownerPubkeyHex || !o(e.rawEvent, n.event)) continue;
				let l = m(n.event, n.attestation) ? {
					event: n.event,
					attestation: n.attestation
				} : f(e.rawEvent);
				if (!l) continue;
				a.set(l.event.id, l.event), e.deletedAt === void 0 && s.set(l.event.id, l);
				let u = x(l.event);
				if (u) {
					let t = c.get(u.eventId) ?? [];
					t.push({
						event: l.event,
						deleted: e.deletedAt !== void 0
					}), c.set(u.eventId, t);
				}
			}
			if (!a.size || !i()) return;
			let l = await this.payloads.getByIds([...c.keys()]);
			if (!i() || await this.getLocalRevision(t.ownerPubkeyHex) !== r) return;
			for (let e of l) {
				let t = c.get(e.id)?.filter(({ event: t }) => w(t, e.rawEvent)) ?? [], n = t.length ? f(e.rawEvent) : null;
				n && (a.set(n.event.id, n.event), e.deletedAt === void 0 && t.some(({ deleted: e }) => !e) && s.set(n.event.id, n));
			}
			let u = await this.deletions.getAllForTargetAuthorPubkey(t.ownerPubkeyHex);
			if (i() && await this.getLocalRevision(t.ownerPubkeyHex) === r) {
				for (let e of u) {
					if (![...a.values()].some((t) => N(e.rawEvent, t))) continue;
					let t = f(e.rawEvent);
					t && s.set(t.event.id, t);
				}
				this.storeBatch(n, [...s.values()], i);
			}
		})().catch(() => void 0);
	}
}(), we = 5e3, $ = 8, Te = new class {
	console;
	setTimeoutFn;
	clearTimeoutFn;
	lookupAuthorWriteRelaysFn;
	constructor(e = {}) {
		this.console = e.console ?? (typeof console < "u" ? console : {
			log: () => void 0,
			warn: () => void 0,
			error: () => void 0
		}), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.lookupAuthorWriteRelaysFn = e.lookupAuthorWriteRelaysFn;
	}
	fetchEventById(e, t) {
		let n = !1, r = /* @__PURE__ */ new Set(), i, a, o = /* @__PURE__ */ new Set(), s = !1, c = !t.authorHint, l = !0, d = () => {
			for (let e of r) e.unsubscribe?.();
			r.clear();
		}, f = (e) => (t) => {
			n || (n = !0, i?.finish(), e(t));
		};
		return {
			promise: new Promise((m) => {
				let h = f(m);
				a = h, i = new u(Math.min(6e3, t.timeoutMs ?? we), () => {
					h({
						event: null,
						relayUrl: null
					});
				}, {
					setTimeoutFn: this.setTimeoutFn,
					clearTimeoutFn: this.clearTimeoutFn
				}), i.add(d);
				let g = () => {
					s && c && l && h({
						event: null,
						relayUrl: null
					});
				}, _ = (i, a) => {
					if (n) return;
					let c = i.filter((e) => !o.has(e));
					if (c.forEach((e) => o.add(e)), c.length === 0) {
						a === "base" ? s = !0 : l = !0, g();
						return;
					}
					let u = V(), f = !1, m = () => {
						f || (f = !0, a === "base" ? s = !0 : l = !0, g());
					};
					try {
						let i = p(e, u, { on: { relays: c } }).subscribe({
							next: (e) => {
								e.event?.id === t.eventId && h({
									event: e.event,
									relayUrl: typeof e.from == "string" ? e.from : null
								});
							},
							complete: m,
							error: (e) => {
								this.console.error("post_history_context_fetch_error", e), m();
							}
						});
						if (r.add(i), n) {
							d();
							return;
						}
						u.emit({ ids: [t.eventId] }), u.over();
					} catch (e) {
						this.console.error("post_history_context_fetch_request_error", e), m();
					}
				};
				_(this.resolveRelayUrls(t.relayHints, t.relayConfig), "base"), t.authorHint && (this.lookupAuthorWriteRelaysFn ? this.lookupAuthorWriteRelaysFn(t.authorHint) : se(e).lookup(t.authorHint).then((e) => e.writeRelays)).then((e) => {
					if (c = !0, n) return;
					let r = this.resolveRelayUrls(e, t.relayConfig);
					l = !1, _(r, "author");
				}).catch(() => {
					c = !0, g();
				});
			}),
			cancel: () => {
				a?.({
					event: null,
					relayUrl: null
				});
			}
		};
	}
	resolveRelayUrls(e, t) {
		let n = L(e, $);
		if (n) return n;
		let a = t ? [...i.extractReadRelays(t), ...i.extractWriteRelays(t)] : [], o = i.sanitizeExternalRelayUrls([...e ?? [], ...a], { limit: $ });
		return o.length > 0 ? o : i.sanitizeExternalRelayUrls(r, { limit: $ });
	}
}();
export { W as a, K as c, H as d, le as f, U as i, J as l, Ce as n, ue as o, Se as r, G as s, Te as t, ce as u };

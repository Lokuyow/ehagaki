import { n as e } from "./relayConfigUtils-DCjtcA7g.js";
import { o as t, u as n } from "./postHistoryEventUtils-CRavKef0.js";
import { n as r } from "./ehagakiDb-Db6fb6pk.js";
import { l as i, r as a } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { H as o, Q as s, o as c, t as l, tt as u } from "./postHistoryRepository-Copm-rT-.js";
import { i as d, n as f } from "./query-ek3--mC4.js";
import { f as p, l as m, n as h, u as g } from "./postHistoryContextFetchService-_OPchlIq.js";
import { F as _, L as v, P as y } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { c as b, s as x, t as ee } from "./zapReceipt-B7TKK55k.js";
import { i as S } from "./profileMention-CqIJe0O0.js";
import { c as C, l as te, o as ne, u as w } from "./postReactionUtils-DxrPJTZW.js";
var T = !0, E = /* @__PURE__ */ new Set();
function D() {
	return T;
}
function O(e) {
	if (T !== e) {
		T = e;
		for (let e of [...E]) e();
	}
}
function k(e) {
	return E.add(e), () => {
		E.delete(e);
	};
}
function A(e) {
	let t = e(T), n = 0, r = !0, i = k(() => {
		n++, t.cancel();
	}), a = (async () => {
		try {
			for (;;) {
				let i = n;
				try {
					let e = await t.promise;
					if (!r || i === n) return e;
				} catch (e) {
					if (!r || i === n) throw e;
				}
				t = e(T);
			}
		} finally {
			i();
		}
	})(), o = {
		...t,
		promise: a,
		cancel: () => {
			r = !1, i(), t.cancel();
		}
	};
	return "joinedExisting" in t && Object.defineProperty(o, "joinedExisting", { get: () => t.joinedExisting }), o;
}
var j = [
	1,
	6,
	7,
	16,
	42,
	1111
], M = 604800;
function N(e, t) {
	if (e.kind === 9735) {
		let n = x(e);
		return !!n && n.recipientPubkey === t && n.senderPubkey !== t;
	}
	return e.pubkey !== t && j.includes(e.kind) && e.tags.some((e) => e[0] === "p" && e[1] === t);
}
function P(e, t) {
	if (e.kind === 9735) return "zap";
	if (e.kind === 7) return "reaction";
	if (e.kind === 6 || e.kind === 16) return "repost";
	let r = v(e), i = n(e);
	if (t && S(e, t)) {
		let e = i.parentPubkey ?? (i.replyId ? i.replyAuthorHint : i.rootAuthorHint);
		return r.some((e) => e.authorHint === t) ? "quote" : i.parentId && e === t ? "reply" : "mention";
	}
	return r.length ? "quote" : i.parentId ? "reply" : "mention";
}
var F = new class {
	db;
	now;
	constructor(e = r, t = Date.now) {
		this.db = e, this.now = t;
	}
	async upsert(t, n, r = () => !0) {
		let i = n.filter((e) => N(e.event, t)).flatMap((e) => {
			let t = a(e.event);
			return t ? [{
				...e,
				event: t.event
			}] : [];
		});
		if (!i.length || !r()) return;
		let o = /* @__PURE__ */ new Map();
		for (let e of i) {
			let t = o.get(e.event.id);
			o.set(e.event.id, {
				event: t?.event ?? e.event,
				relayUrls: [...t?.relayUrls ?? [], ...e.relayUrls ?? []]
			});
		}
		let s = [...o.values()];
		await this.db.transaction("rw", this.db.events, this.db.notifications, async (n) => {
			if (!r()) {
				n.abort();
				return;
			}
			let i = s.map((e) => `${t}:${e.event.id}`), a = await this.db.notifications.bulkGet(i);
			if (!r()) {
				n.abort();
				return;
			}
			let o = this.now();
			await u(this.db, "notifications").bulkPut(s.map((n, r) => ({
				id: i[r],
				ownerPubkeyHex: t,
				eventId: n.event.id,
				createdAt: n.event.created_at,
				event: n.event,
				relayUrls: e.sanitizeExternalRelayUrls(n.relayUrls),
				receivedAt: a[r]?.receivedAt ?? o,
				unread: a[r]?.unread ?? 1
			}))), r() || n.abort();
		});
	}
	list(e, t = 100) {
		return this.db.notifications.where("[ownerPubkeyHex+createdAt+eventId]").between([
			e,
			-Infinity,
			""
		], [
			e,
			Infinity,
			"￿"
		]).reverse().limit(t).toArray().then((e) => u(this.db, "notifications").hydrate(e)).then((t) => t.filter((t) => t.event && N(t.event, e)));
	}
	async requiredLimitForEvent(e, t) {
		let n = await this.db.notifications.get(`${e}:${t}`);
		return n ? this.db.notifications.where("[ownerPubkeyHex+createdAt+eventId]").between([
			e,
			n.createdAt,
			t
		], [
			e,
			Infinity,
			"￿"
		], !0, !0).count() : null;
	}
	async hasUnread(e) {
		return !!await this.db.notifications.where("[ownerPubkeyHex+unread]").equals([e, 1]).first();
	}
	async unreadEventIds(e) {
		return (await this.db.notifications.where("[ownerPubkeyHex+unread]").equals([e, 1]).primaryKeys()).map((t) => t.slice(e.length + 1));
	}
	async markRead(e, t, n = () => !0) {
		await this.db.transaction("rw", this.db.notifications, async () => {
			n() && await this.db.notifications.where("id").anyOf(t.map((t) => `${e}:${t}`)).modify({ unread: 0 });
		});
	}
	getSyncState(e) {
		return this.db.notificationSyncState.get(e);
	}
	async updateSyncState(e, t, n = () => !0) {
		return this.db.transaction("rw", this.db.notificationSyncState, async () => {
			let r = await this.db.notificationSyncState.get(e);
			if (!n()) return r;
			let i = t(r);
			return await this.db.notificationSyncState.put(i), i;
		});
	}
}();
function I(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) Number.isFinite(n) && t.add(Math.trunc(n));
	return [...t].sort((e, t) => e - t).join(",");
}
var re = new class {
	db;
	now;
	constructor(e = r, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		return null;
	}
	async save(e) {
		return {
			...e,
			updatedAt: this.now()
		};
	}
	async clear(e, t) {}
	async clearForPubkey(e) {}
}(), L = {
	insertedCount: 0,
	updatedCount: 0,
	unchangedCount: 0,
	appliedDeletionCount: 0,
	applied: !1
};
async function R(e) {
	let t = g(e.relayConfig), n = await c.getLocalRevision(e.ownerPubkeyHex);
	return {
		ownerPubkeyHex: e.ownerPubkeyHex,
		kindsKey: I(e.kinds),
		expectedRevision: n,
		isActive: () => e.isActive() && g(e.getRelayConfig()) === t
	};
}
async function z(e, t, n = l) {
	return !t.isActive() || e.status === "cancelled" ? L : B(e.events, e.fetchedAt, e.relayFetchCoverage ?? [], t, n);
}
async function B(e, t, n, r, i = l) {
	if (!r.isActive()) return L;
	if (!e.length && !n.length) {
		let e = await c.getLocalRevision(r.ownerPubkeyHex);
		return {
			...L,
			applied: r.isActive() && e === r.expectedRevision
		};
	}
	let a = await i.upsertFetchedEvents({
		events: e,
		fetchedAt: t,
		relayFetchCoverage: {
			...r,
			relays: n
		}
	});
	return a.applied !== !1 && r.isActive() && h.archiveAdoptedAuthored(e, r), a;
}
function V(e, t) {
	return e.tags.some((e) => e[0] === "p" && e[1] === t);
}
function H(e, t) {
	return e.tags.some((e) => e[0] === "P" && e[1] === t);
}
function U(e) {
	let { event: t, ownerPubkeyHex: r, ownerPostEventIds: i } = e;
	if (t.kind === 7) {
		let e = w(t);
		return {
			type: e.reference ? "reaction" : "unsupported",
			event: t,
			references: null,
			parentEventId: null,
			rootEventId: null,
			targetEventId: e.reference?.eventId ?? null,
			targetAuthorPubkey: e.reference?.authorHint ?? null,
			reason: e.reference ? "owner-post-reaction" : e.status
		};
	}
	if (t.kind === 9735) {
		let e = x(t), n = e?.recipientPubkey === r && e.senderPubkey !== r ? b(t).reference : null;
		return {
			type: n ? "reaction" : "unsupported",
			event: t,
			references: null,
			parentEventId: null,
			rootEventId: null,
			targetEventId: n?.eventId ?? null,
			targetAuthorPubkey: n?.authorHint ?? null,
			reason: n ? "owner-post-zap" : "unsupported-zap-receipt"
		};
	}
	if (t.kind !== 1 && t.kind !== 42 && t.kind !== 1111) return {
		type: "unsupported",
		event: t,
		references: null,
		parentEventId: null,
		rootEventId: null,
		targetEventId: null,
		targetAuthorPubkey: null,
		reason: "unsupported-kind"
	};
	let a = n(t), o = V(t, r), s = H(t, r);
	if (!o && !s) return {
		type: "unsupported",
		event: t,
		references: a,
		parentEventId: a.parentId,
		rootEventId: a.rootId,
		targetEventId: a.parentId,
		targetAuthorPubkey: r,
		reason: "missing-owner-p-tag"
	};
	if (a.parentId && a.parentId !== t.id) {
		let e = i.has(a.parentId), n = t.kind === 1111, s = a.replyId ? a.replyAuthorHint : a.rootAuthorHint;
		if (e || (n ? a.parentPubkey === r : o && (s === r || !S(t, r)))) return {
			type: e ? "direct-reply" : "direct-reply-candidate",
			event: t,
			references: a,
			parentEventId: a.parentId,
			rootEventId: a.rootId,
			targetEventId: a.parentId,
			targetAuthorPubkey: r,
			reason: e ? "owner-post-parent" : "owner-post-parent-unconfirmed"
		};
	}
	return {
		type: "mention-like",
		event: t,
		references: a,
		parentEventId: a.parentId,
		rootEventId: a.rootId,
		targetEventId: a.parentId ?? a.rootId,
		targetAuthorPubkey: r,
		reason: a.rootId ? "root-only-or-parent-missing" : "mention-without-thread-parent"
	};
}
function W(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.ownerPubkeyHex == "string" && (typeof t.lastSyncedAt == "number" || t.lastSyncedAt === null) && (typeof t.lastSeenCreatedAt == "number" || t.lastSeenCreatedAt === null) && (typeof t.lastDialogRefreshAt == "number" || t.lastDialogRefreshAt === null) && typeof t.saturated == "boolean" && typeof t.maybeIncomplete == "boolean" && typeof t.schemaVersion == "number";
}
function G(e) {
	return {
		ownerPubkeyHex: e,
		lastSyncedAt: null,
		lastSeenCreatedAt: null,
		lastDialogRefreshAt: null,
		saturated: !1,
		maybeIncomplete: !1,
		schemaVersion: 1
	};
}
var K = new class {
	db;
	now;
	constructor(e = r, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e) {
		if (!e) return null;
		let t = await this.db.postHistoryInboundSyncCursor.get(e);
		return !t || !W(t.value) ? null : {
			...t.value,
			updatedAt: t.updatedAt
		};
	}
	async save(e, t) {
		let n = await this.get(e), r = this.now(), i = Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0)), a = {
			...(n ? {
				ownerPubkeyHex: n.ownerPubkeyHex,
				lastSyncedAt: n.lastSyncedAt,
				lastSeenCreatedAt: n.lastSeenCreatedAt,
				lastDialogRefreshAt: n.lastDialogRefreshAt,
				saturated: n.saturated,
				maybeIncomplete: n.maybeIncomplete,
				schemaVersion: n.schemaVersion
			} : null) ?? G(e),
			...i,
			ownerPubkeyHex: e,
			schemaVersion: 1
		};
		return await this.db.postHistoryInboundSyncCursor.put({
			id: e,
			value: a,
			updatedAt: r
		}), {
			...a,
			updatedAt: r
		};
	}
	async clearForPubkey(e) {
		e && await this.db.postHistoryInboundSyncCursor.delete(e);
	}
}(), q = 604800, J = 1e4, Y = 5e3, ie = 6e4;
function ae(e, t) {
	let n = e === "dialog-open-refresh" || e === "foreground-periodic" || e === "visibility-resume" ? 100 : 150;
	return Number.isFinite(t) ? Math.max(1, Math.trunc(t ?? n)) : n;
}
function oe(e, t) {
	return Number.isFinite(t) ? Math.max(1, Math.trunc(t ?? 1)) : e === "dialog-open-refresh" || e === "foreground-periodic" || e === "visibility-resume" ? Y : J;
}
function X(e, t) {
	let n = e === "dialog-open-refresh" || e === "foreground-periodic" || e === "visibility-resume" ? 4 : 6;
	return Number.isFinite(t) ? Math.max(1, Math.trunc(t ?? n)) : n;
}
function se(e) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => t.event.created_at - e.event.created_at);
}
var Z = new class {
	postHistoryRepository;
	postHistoryChildInteractionsRepository;
	syncStateRepository;
	notificationRepository;
	getChildWriteGeneration;
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.postHistoryRepository = e.postHistoryRepository ?? l, this.postHistoryChildInteractionsRepository = e.postHistoryChildInteractionsRepository ?? ne, this.syncStateRepository = e.syncStateRepository ?? K, this.notificationRepository = e.notificationRepository ?? F, this.getChildWriteGeneration = e.getChildWriteGeneration ?? (() => s(r)), this.console = e.console ?? (globalThis.console === void 0 ? {
			warn: () => void 0,
			error: () => void 0
		} : globalThis.console), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now;
	}
	syncRecent(e, t) {
		if (t.includeNotifications === void 0) return A((n) => this.syncRecent(e, {
			...t,
			includeNotifications: n
		}));
		let n = !1, r, a, o, s = this.getChildWriteGeneration(), c = (async () => {
			let c = await this.syncStateRepository.get(t.ownerPubkeyHex), l = ae(t.reason, t.limit), u = oe(t.reason, t.timeoutMs), m = p(t.relayConfig, X(t.reason, t.relayLimit)), h = Number.isFinite(t.since) ? Math.max(0, Math.trunc(t.since ?? 0)) : this.resolveSince(c?.lastSeenCreatedAt ?? null), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = 0, y = !1, b = () => {
				a?.unsubscribe?.(), a = void 0;
			}, x = await new Promise((s) => {
				let c = (e) => {
					y || (y = !0, b(), s(e));
				};
				if (o = c, n || t.isActive?.() === !1) c("cancelled");
				else try {
					if (typeof e.use != "function") {
						c("cancelled");
						return;
					}
					let n = d();
					a = f(e, n, { on: m.length > 0 ? { relays: m } : { defaultReadRelays: !0 } }, {
						timeoutMs: Math.min(6e3, u),
						quorum: !0,
						source: (t, n) => i(e, t, n),
						setTimeoutFn: this.setTimeoutFn,
						clearTimeoutFn: this.clearTimeoutFn,
						onEnd: (e) => {
							r = e;
						}
					}).subscribe({
						next: (e) => {
							if (v = this.handlePacket(g, v, e), e.event) {
								let t = JSON.stringify([e.from ?? "", e.subId ?? ""]), n = _.get(t) ?? /* @__PURE__ */ new Map();
								n.set(e.event.id, e.event.created_at), _.set(t, n);
							}
						},
						complete: () => c(r && !r.complete ? "timeout" : "success"),
						error: (e) => {
							this.console.error("post_history_inbound_interactions_sync_error", e), c("error");
						}
					}), n.emit({
						kinds: t.includeNotifications ? [...j] : [
							1,
							42,
							1111,
							7
						],
						"#p": [t.ownerPubkeyHex],
						since: h,
						...t.until === void 0 ? {} : { until: t.until },
						limit: l
					}), n.emit({
						kinds: [1111],
						"#P": [t.ownerPubkeyHex],
						since: h,
						...t.until === void 0 ? {} : { until: t.until },
						limit: l
					}), n.emit({
						kinds: [ee],
						"#p": [t.ownerPubkeyHex],
						since: h,
						...t.until === void 0 ? {} : { until: t.until },
						limit: l
					}), n.over();
				} catch (e) {
					this.console.error("post_history_inbound_interactions_sync_request_error", e), c("error");
				}
			});
			if (n || x === "cancelled" || t.isActive?.() === !1) return this.buildCancelledResult({
				since: h,
				limit: l,
				relayUrls: m,
				rawCount: v,
				uniqueCount: g.size
			});
			let S = [..._.values()].filter((e) => e.size >= l), C = S.length ? Math.max(...S.map((e) => Math.min(...e.values()))) : g.size ? Math.min(...[...g.values()].map((e) => e.event.created_at)) : null;
			return this.processFetchedEvents({
				ownerPubkeyHex: t.ownerPubkeyHex,
				reason: t.reason,
				status: x,
				fetchedAt: this.now(),
				since: h,
				limit: l,
				relayUrls: m,
				rawCount: v,
				events: se(g),
				reconcileDirectReplyCandidates: t.reconcileDirectReplyCandidates,
				pageBoundary: C,
				saturated: S.length > 0,
				expectedChildGeneration: await s,
				includeNotifications: t.includeNotifications,
				isActive: () => !n && t.isActive?.() !== !1
			});
		})(), l = k(() => {
			n = !0, o?.("cancelled");
		});
		return {
			promise: c.finally(l),
			cancel: () => {
				n = !0, o?.("cancelled");
			}
		};
	}
	async processFetchedEvents(e) {
		if (!e.isActive() || (e.includeNotifications && await this.notificationRepository.upsert(e.ownerPubkeyHex, e.events, e.isActive), !e.isActive())) return this.buildCancelledResultFromFetchedEvents(e);
		let t = {
			"direct-reply": 0,
			"direct-reply-candidate": 0,
			"mention-like": 0,
			reaction: 0,
			unsupported: 0
		}, n = e.events.reduce((e, t) => e === null || t.event.created_at > e ? t.event.created_at : e, null), r = Array.from(new Set(e.events.map((e) => e.event).map((t) => U({
			event: t,
			ownerPubkeyHex: e.ownerPubkeyHex,
			ownerPostEventIds: /* @__PURE__ */ new Set()
		})).map((e) => e.type === "direct-reply-candidate" || e.type === "reaction" ? e.targetEventId : null).filter((e) => !!e))), i = new Set(await this.postHistoryRepository.getExistingEventIdsForPubkey({
			pubkeyHex: e.ownerPubkeyHex,
			eventIds: r
		}));
		if (!e.isActive()) return this.buildCancelledResultFromFetchedEvents(e);
		let a = (await Promise.all(Array.from(i).map((e) => this.postHistoryRepository.getByEventId(e)))).filter((e) => e != null), o = new Map(a.map((t) => [t.eventId, {
			eventId: t.eventId,
			targetAuthorPubkey: e.ownerPubkeyHex,
			targetKind: t.kind
		}])), s = new Map(a.flatMap((e) => {
			let t = e.eventId, n = y({
				event: {
					id: e.eventId,
					kind: e.kind,
					tags: e.tags,
					created_at: e.createdAt
				},
				relayHints: [
					...e.relayHints,
					...e.acceptedRelays,
					...e.fetchedRelays ?? []
				]
			});
			return n ? [[t, n]] : [];
		}));
		if (!e.isActive()) return this.buildCancelledResultFromFetchedEvents(e);
		let c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = [];
		for (let n of e.events) {
			let r = U({
				event: n.event,
				ownerPubkeyHex: e.ownerPubkeyHex,
				ownerPostEventIds: i
			});
			if (t[r.type] += 1, (r.type === "direct-reply" || r.type === "direct-reply-candidate") && r.parentEventId) {
				if (r.type === "direct-reply") {
					let e = s.get(r.parentEventId);
					if (!e || !_({
						child: n.event,
						parent: e
					}).valid) continue;
				}
				u.push({
					classification: r,
					event: n.event,
					relayUrls: n.relayUrls,
					expectedChildGeneration: e.expectedChildGeneration
				});
			}
			if (r.type !== "direct-reply" || !r.parentEventId) {
				if (r.type !== "reaction" || !r.targetEventId || !i.has(r.targetEventId)) continue;
				let e = C(n.event).reference, t = o.get(r.targetEventId);
				if (!e || !t || !te(e, t)) continue;
				let a = l.get(r.targetEventId) ?? [];
				a.push({
					event: n.event,
					relayUrls: n.relayUrls
				}), l.set(r.targetEventId, a);
				continue;
			}
			let a = c.get(r.parentEventId) ?? [];
			a.push({
				event: n.event,
				relayUrls: n.relayUrls
			}), c.set(r.parentEventId, a);
		}
		let d = 0, f = [];
		if (e.reconcileDirectReplyCandidates) {
			let t = await e.reconcileDirectReplyCandidates(u);
			if (!e.isActive()) return this.buildCancelledResultFromFetchedEvents(e);
			f = t.changedParentEventIds, d = t.savedDirectReplyCount;
		} else for (let [t, n] of c.entries()) {
			let r = await this.postHistoryChildInteractionsRepository.upsertChildInteractions({
				parentEventId: t,
				events: n,
				fetchedAt: e.fetchedAt,
				expectedChildGeneration: e.expectedChildGeneration
			});
			if (!e.isActive()) return this.buildCancelledResultFromFetchedEvents(e);
			r.insertedCount + r.updatedCount + r.unchangedCount > 0 && f.push(t), d += r.insertedCount + r.updatedCount + r.unchangedCount;
		}
		let p = new Set(f);
		for (let [t, n] of l.entries()) {
			let r = await this.postHistoryChildInteractionsRepository.upsertChildInteractions({
				parentEventId: t,
				events: n,
				fetchedAt: e.fetchedAt,
				expectedChildGeneration: e.expectedChildGeneration
			});
			if (!e.isActive()) return this.buildCancelledResultFromFetchedEvents(e);
			r.insertedCount + r.updatedCount + r.unchangedCount > 0 && p.add(t);
		}
		f = Array.from(p);
		let m = e.saturated, h = m || e.status !== "success";
		return !e.isActive() || (e.reason.startsWith("notification-") || await this.syncStateRepository.save(e.ownerPubkeyHex, {
			lastSyncedAt: e.fetchedAt,
			lastDialogRefreshAt: e.reason === "dialog-open-refresh" ? e.fetchedAt : void 0,
			lastSeenCreatedAt: m || e.status !== "success" ? void 0 : n,
			saturated: m,
			maybeIncomplete: h
		}), !e.isActive()) ? this.buildCancelledResultFromFetchedEvents(e) : {
			status: e.status,
			fetchedAt: e.fetchedAt,
			since: e.since,
			limit: e.limit,
			relayUrls: e.relayUrls,
			rawCount: e.rawCount,
			uniqueCount: e.events.length,
			saturated: m,
			maybeIncomplete: h,
			newestSeenCreatedAt: n,
			oldestSeenCreatedAt: e.pageBoundary,
			changedParentEventIds: f,
			savedDirectReplyCount: d,
			classifications: t
		};
	}
	buildCancelledResult(e) {
		return {
			status: "cancelled",
			fetchedAt: this.now(),
			since: e.since,
			limit: e.limit,
			relayUrls: e.relayUrls,
			rawCount: e.rawCount,
			uniqueCount: e.uniqueCount,
			saturated: !1,
			maybeIncomplete: !1,
			newestSeenCreatedAt: null,
			changedParentEventIds: [],
			savedDirectReplyCount: 0,
			classifications: {
				"direct-reply": 0,
				"direct-reply-candidate": 0,
				"mention-like": 0,
				reaction: 0,
				unsupported: 0
			}
		};
	}
	buildCancelledResultFromFetchedEvents(e) {
		return this.buildCancelledResult({
			since: e.since,
			limit: e.limit,
			relayUrls: e.relayUrls,
			rawCount: e.rawCount,
			uniqueCount: e.events.length
		});
	}
	resolveSince(e) {
		return typeof e == "number" ? Math.max(0, e - 300) : Math.max(0, Math.floor(this.now() / 1e3) - q);
	}
	handlePacket(n, r, i) {
		let a = i.event;
		if (!a?.id) return r;
		let o = e.sanitizeExternalRelayUrls(typeof i.from == "string" ? [i.from] : [], { limit: 1 })[0], s = n.get(a.id), c = r + 1;
		return s ? t(s.event, a) ? (o && s.relayUrls.add(o), c) : (this.console.warn("post_history_inbound_interaction_conflict", a.id), c) : (n.set(a.id, {
			event: a,
			relayUrls: new Set(o ? [o] : [])
		}), c);
	}
}();
function Q(e) {
	return typeof e == "number" || e === null;
}
function ce(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.since == "number" && typeof t.until == "number" && typeof t.targetUpperBoundTimestamp == "number" && Q(t.cursorUntil) && typeof t.boundaryMaybeIncomplete == "boolean";
}
function le(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.ownerPubkeyHex == "string" && Q(t.completedThroughTimestamp) && Q(t.latestObservedCreatedAt) && Q(t.lastPeriodicSyncAt) && (t.pendingCatchup === null || ce(t.pendingCatchup)) && typeof t.saturated == "boolean" && typeof t.maybeIncomplete == "boolean" && typeof t.schemaVersion == "number";
}
function ue(e) {
	return {
		ownerPubkeyHex: e,
		completedThroughTimestamp: null,
		latestObservedCreatedAt: null,
		lastPeriodicSyncAt: null,
		pendingCatchup: null,
		saturated: !1,
		maybeIncomplete: !1,
		schemaVersion: 1
	};
}
var $ = new class {
	db;
	now;
	constructor(e = r, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e) {
		if (!e) return null;
		let t = await this.db.postHistoryAuthoredSyncCursor.get(e);
		return !t || !le(t.value) ? null : {
			...t.value,
			updatedAt: t.updatedAt
		};
	}
	async save(e, t) {
		let n = await this.get(e), r = this.now(), i = Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0)), a = {
			...(n ? {
				ownerPubkeyHex: n.ownerPubkeyHex,
				completedThroughTimestamp: n.completedThroughTimestamp,
				latestObservedCreatedAt: n.latestObservedCreatedAt,
				lastPeriodicSyncAt: n.lastPeriodicSyncAt,
				pendingCatchup: n.pendingCatchup,
				saturated: n.saturated,
				maybeIncomplete: n.maybeIncomplete,
				schemaVersion: n.schemaVersion
			} : null) ?? ue(e),
			...i,
			ownerPubkeyHex: e,
			schemaVersion: 1
		};
		return await this.db.postHistoryAuthoredSyncCursor.put({
			id: e,
			value: a,
			updatedAt: r
		}), {
			...a,
			updatedAt: r
		};
	}
	async saveLatestObservedCreatedAt(e, t) {
		if (!e || typeof t != "number") return null;
		let n = await this.get(e), r = n?.latestObservedCreatedAt ?? null;
		return typeof r == "number" && r >= t ? n : this.save(e, { latestObservedCreatedAt: t });
	}
	async clearForPubkey(e) {
		e && await this.db.postHistoryAuthoredSyncCursor.delete(e);
	}
}(), de = {
	insertedCount: 0,
	updatedCount: 0,
	unchangedCount: 0,
	appliedDeletionCount: 0
};
function fe(e) {
	return e.events.map((e) => e.event.id).filter((e) => !!e);
}
var pe = new class {
	postHistoryRelayFetchService;
	postHistoryInboundInteractionsSyncService;
	postHistoryRepository;
	authoredSyncStateRepository;
	now;
	inFlightAuthored = /* @__PURE__ */ new Map();
	runtimeIds = /* @__PURE__ */ new WeakMap();
	nextRuntimeId = 0;
	ownerCancellationRevisions = /* @__PURE__ */ new Map();
	inFlightInbound = /* @__PURE__ */ new Map();
	latestSuccessfulAuthoredAtByOwner = /* @__PURE__ */ new Map();
	latestSuccessfulInboundAtByOwner = /* @__PURE__ */ new Map();
	constructor(e = {}) {
		this.postHistoryRelayFetchService = e.postHistoryRelayFetchService ?? m, this.postHistoryInboundInteractionsSyncService = e.postHistoryInboundInteractionsSyncService ?? Z, this.postHistoryRepository = e.postHistoryRepository ?? l, this.authoredSyncStateRepository = e.authoredSyncStateRepository ?? $, this.now = e.now ?? Date.now;
	}
	runAuthored(e, t) {
		let n = Symbol("post-history-authored-lease"), r = !0, i = !1, a = null, s = "", c = g(t.relayConfig), l = this.ownerCancellationRevisions.get(t.ownerPubkeyHex) ?? 0, u = () => r && l === (this.ownerCancellationRevisions.get(t.ownerPubkeyHex) ?? 0) && t.isActive?.() !== !1 && g(t.getRelayConfig ? t.getRelayConfig() : t.relayConfig) === c, d = () => ({
			fetchResult: {
				status: "cancelled",
				events: [],
				fetchedAt: this.now(),
				nextUntil: null,
				hasMore: !1,
				relayUrls: [],
				observedRelayUrls: [],
				rawCount: 0,
				uniqueCount: 0,
				duplicateCount: 0,
				perRelayCounts: [],
				oldestCreatedAt: null,
				newestCreatedAt: null,
				requestedRelayUrls: [],
				eventRelayUrls: [],
				eoseRelayUrls: [],
				closedRelayUrls: [],
				errorRelayUrls: [],
				downRelayUrls: [],
				completedByRxNostr: !1,
				completedByLocalTimeout: !1,
				hasAnyRelayResponse: !1,
				allRelaysFailed: !1
			},
			upsertSummary: L,
			savedSelfPostEventIds: []
		});
		return {
			promise: (async () => {
				let r = await R({
					ownerPubkeyHex: t.ownerPubkeyHex,
					rxNostr: e,
					kinds: t.kinds ?? [...o],
					relayConfig: t.relayConfig,
					getRelayConfig: t.getRelayConfig ?? (() => t.relayConfig),
					isActive: u
				});
				if (!r.isActive() || t.expectedLocalRevision !== void 0 && r.expectedRevision !== t.expectedLocalRevision) return d();
				let l = this.runtimeIds.get(e);
				l === void 0 && (l = ++this.nextRuntimeId, this.runtimeIds.set(e, l)), s = JSON.stringify([
					t.ownerPubkeyHex,
					l,
					r.expectedRevision,
					c,
					r.kindsKey,
					t.reason,
					t.since ?? null,
					t.until ?? null,
					t.limit ?? null,
					t.timeoutMs ?? null
				]);
				let f = this.inFlightAuthored.get(s), p = {
					...t,
					isActive: u
				};
				if (f) a = f, f.leases.add(n), f.consumers.set(n, p), i = !0;
				else {
					let i = !0, o = /* @__PURE__ */ new Map([[n, p]]), c = () => i && [...o.values()].some((e) => e.isActive?.() !== !1), l = this.postHistoryRelayFetchService.fetchLatest(e, {
						pubkeyHex: t.ownerPubkeyHex,
						relayConfig: t.relayConfig,
						reason: t.reason,
						...t.kinds ? { kinds: t.kinds } : {},
						...t.since === void 0 ? {} : { since: t.since },
						...t.until === void 0 ? {} : { until: t.until },
						...t.limit === void 0 ? {} : { limit: t.limit },
						...t.timeoutMs === void 0 ? {} : { timeoutMs: t.timeoutMs }
					}), u = {
						...r,
						isActive: c
					}, d = {
						...t,
						onSavedSelfPosts: (e) => [...o.values()].find((e) => e.isActive?.() !== !1)?.onSavedSelfPosts?.(e)
					}, f = this.saveAuthored(l, d, c, u).finally(() => {
						this.inFlightAuthored.get(s)?.promise === f && this.inFlightAuthored.delete(s);
					});
					a = {
						ownerPubkeyHex: t.ownerPubkeyHex,
						sourceTask: l,
						promise: f,
						consumers: o,
						leases: /* @__PURE__ */ new Set([n]),
						cancelSource: () => {
							i = !1, l.cancel();
						}
					}, this.inFlightAuthored.set(s, a);
				}
				let m = await a.promise;
				return u() ? m : d();
			})(),
			get joinedExisting() {
				return i;
			},
			cancel: () => {
				r = !1, a && (a.consumers.delete(n), this.releaseAuthored(s, a, n));
			}
		};
	}
	runInbound(e, t) {
		if (t.includeNotifications === void 0) return A((n) => this.runInbound(e, {
			...t,
			includeNotifications: n
		}));
		let n = this.runtimeIds.get(e);
		n === void 0 && (n = ++this.nextRuntimeId, this.runtimeIds.set(e, n));
		let r = JSON.stringify([
			t.ownerPubkeyHex,
			n,
			t.includeNotifications,
			g(t.relayConfig),
			t.reason,
			t.since ?? null,
			t.until ?? null,
			t.limit ?? null,
			t.timeoutMs ?? null,
			t.relayLimit ?? null
		]), i = Symbol("inbound-consumer"), a = !0, o = {
			...t,
			isActive: () => a && t.isActive?.() !== !1
		}, s = this.inFlightInbound.get(r), c = !!s;
		if (s) s.leases.add(i), s.consumers.set(i, o);
		else {
			let n = !0, a = /* @__PURE__ */ new Map([[i, o]]), c = () => n && [...a.values()].some((e) => e.isActive?.()), l = this.postHistoryInboundInteractionsSyncService.syncRecent(e, {
				...t,
				isActive: c,
				reconcileDirectReplyCandidates: t.reconcileDirectReplyCandidates ? (e) => [...a.values()].find((e) => e.isActive?.() && e.reconcileDirectReplyCandidates)?.reconcileDirectReplyCandidates?.(e) ?? Promise.resolve({
					changedParentEventIds: [],
					savedDirectReplyCount: 0,
					unresolvedParentEventIds: []
				}) : void 0
			}), u = l.promise.then((e) => (e.status === "success" && !e.maybeIncomplete && c() && this.latestSuccessfulInboundAtByOwner.set(t.ownerPubkeyHex, e.fetchedAt), e)).finally(() => {
				this.inFlightInbound.get(r)?.promise === u && this.inFlightInbound.delete(r);
			});
			s = {
				ownerPubkeyHex: t.ownerPubkeyHex,
				sourceTask: l,
				promise: u,
				consumers: a,
				leases: /* @__PURE__ */ new Set([i]),
				cancelSource: () => {
					n = !1, l.cancel();
				}
			}, this.inFlightInbound.set(r, s);
		}
		let l = s;
		return {
			joinedExisting: c,
			promise: s.promise.then((e) => o.isActive() ? e : {
				...e,
				status: "cancelled"
			}),
			cancel: () => {
				a = !1, l.consumers.delete(i), this.releaseInbound(r, l, i);
			}
		};
	}
	isForegroundPeriodicCooldownActive(e, t, n = this.now()) {
		let r = t === "authored" ? this.latestSuccessfulAuthoredAtByOwner.get(e) : this.latestSuccessfulInboundAtByOwner.get(e);
		return typeof r == "number" && n - r < 12e4;
	}
	cancelOwnerTasks(e) {
		this.ownerCancellationRevisions.set(e, (this.ownerCancellationRevisions.get(e) ?? 0) + 1);
		for (let [t, n] of this.inFlightAuthored) n.ownerPubkeyHex === e && (n.cancelSource(), this.inFlightAuthored.delete(t));
		for (let [t, n] of this.inFlightInbound) n.ownerPubkeyHex === e && (n.cancelSource(), this.inFlightInbound.delete(t));
	}
	async saveAuthored(e, t, n, r) {
		let i = await e.promise;
		if (!n() || i.status === "cancelled") return {
			fetchResult: {
				...i,
				status: "cancelled"
			},
			upsertSummary: de,
			savedSelfPostEventIds: []
		};
		let a = await z(i, r, this.postHistoryRepository);
		if (a.applied === !1 || !n() || (i.status === "success" && await this.authoredSyncStateRepository.saveLatestObservedCreatedAt(t.ownerPubkeyHex, i.newestCreatedAt), !n())) return {
			fetchResult: {
				...i,
				status: "cancelled"
			},
			upsertSummary: a,
			savedSelfPostEventIds: []
		};
		let o = fe(i);
		return o.length > 0 && await t.onSavedSelfPosts?.(o), i.status === "success" && n() && this.latestSuccessfulAuthoredAtByOwner.set(t.ownerPubkeyHex, i.fetchedAt), {
			fetchResult: i,
			upsertSummary: a,
			savedSelfPostEventIds: o
		};
	}
	releaseAuthored(e, t, n) {
		t.leases.delete(n), !(t.leases.size > 0) && (t.cancelSource(), this.inFlightAuthored.get(e) === t && this.inFlightAuthored.delete(e));
	}
	releaseInbound(e, t, n) {
		t.leases.delete(n), !(t.leases.size > 0) && (t.cancelSource(), this.inFlightInbound.get(e) === t && this.inFlightInbound.delete(e));
	}
}();
export { D as _, K as a, B as c, re as d, F as f, O as g, P as h, Z as i, z as l, M as m, $ as n, U as o, j as p, ie as r, R as s, pe as t, I as u };

import "./index-client-BT0G1IZp.js";
import { a as e } from "./appRuntimeEnvironment-COhOGhyf.js";
import { f as t } from "./esm-D0lnBI_d.js";
import { i as n, n as r, r as i } from "./relayConfigUtils-DCjtcA7g.js";
import { n as a } from "./profilePictureUrlUtils-BfvLmPOl.js";
import { P as o } from "./create-id-CKC7oW-9.js";
import { C as s } from "./constants-81dMk1ua.js";
import { d as c, u as l } from "./nostrUtils-CQaga5_m.js";
import { r as u } from "./ehagakiDb-Db6fb6pk.js";
import { d, t as f } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { s as p } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { i as m } from "./hostRelayRuntime-IBhotscs.js";
import { i as h, n as ee } from "./query-ek3--mC4.js";
import { f as g, p as _, v } from "./zapReceipt-B7TKK55k.js";
import { l as y } from "./profileMention-CqIJe0O0.js";
var te = [
	1,
	42,
	1111
];
function b(e) {
	return te.includes(e);
}
function ne(e) {
	if (typeof e != "string" || !e) return null;
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return null;
	}
	if (!t || typeof t != "object" || Array.isArray(t)) return null;
	let { lud16: n, lud06: r } = t;
	return typeof n == "string" && n.trim() ? {
		type: "lud16",
		value: n.trim()
	} : typeof r == "string" && r.trim() ? {
		type: "lud06",
		value: r.trim()
	} : null;
}
function re(e) {
	return t(e.sourceEventId) && Number.isSafeInteger(e.updatedAtFromEvent) && e.updatedAtFromEvent >= 0;
}
function ie(e, t) {
	return t.sourceEventId === e.sourceEventId ? "same-event" : t.updatedAtFromEvent > e.updatedAtFromEvent ? "candidate-newer" : t.updatedAtFromEvent < e.updatedAtFromEvent ? "candidate-older" : t.sourceEventId < e.sourceEventId ? "candidate-wins-tie-break" : "candidate-loses-tie-break";
}
var x = 2;
function S(e) {
	return {
		name: e.name,
		displayName: e.displayName,
		...e.nip05 !== void 0 && { nip05: e.nip05 },
		picture: e.pictureUrl,
		npub: e.npub,
		nprofile: e.nprofile,
		profileRelays: e.profileRelays?.length ? e.profileRelays : void 0,
		fetchedAt: e.fetchedAt,
		updatedAtFromEvent: e.updatedAtFromEvent
	};
}
function C(e, t, n) {
	let r = n();
	return {
		pubkeyHex: e,
		name: t.name || "",
		displayName: t.displayName || "",
		...t.nip05 !== void 0 && { nip05: t.nip05 },
		pictureUrl: t.picture || "",
		npub: t.npub || "",
		nprofile: t.nprofile || "",
		profileRelays: t.profileRelays?.length ? t.profileRelays : void 0,
		fetchedAt: t.fetchedAt || r,
		updatedAtFromEvent: t.updatedAtFromEvent,
		updatedAt: r,
		schemaVersion: x
	};
}
function ae(...e) {
	let t = r.sanitizeExternalRelayUrls(e.flatMap((e) => e ?? []));
	return t.length > 0 ? t : void 0;
}
function oe(e) {
	return e.sourceEventId !== void 0 && e.updatedAtFromEvent !== void 0 && re({
		sourceEventId: e.sourceEventId,
		updatedAtFromEvent: e.updatedAtFromEvent
	});
}
function se(e, t) {
	return e.length > 0 && t.pubkeyHex === e && re(t) && Number.isFinite(t.fetchedAt) && t.fetchedAt >= 0;
}
function ce(e, t, n) {
	let r = ae(t.profile.profileRelays, t.observedRelays);
	return {
		pubkeyHex: e,
		name: t.profile.name || "",
		displayName: t.profile.displayName || "",
		...t.profile.nip05 !== void 0 && { nip05: t.profile.nip05 },
		pictureUrl: t.profile.picture || "",
		npub: t.profile.npub || "",
		nprofile: t.profile.nprofile || "",
		profileRelays: r,
		fetchedAt: t.fetchedAt,
		updatedAtFromEvent: t.updatedAtFromEvent,
		sourceEventId: t.sourceEventId,
		updatedAt: n,
		schemaVersion: x
	};
}
function w(e, t) {
	return {
		decision: e,
		acceptedRecord: t,
		acceptedProfile: t ? S(t) : null,
		currentEventConfirmed: e === "inserted" || e === "replaced" || e === "kept-existing" || e === "merged-same-event"
	};
}
function le(e, t, n, r) {
	if (!se(e, t)) return {
		result: w("rejected-invalid", n),
		recordToWrite: null
	};
	if (!n || !oe(n)) {
		let i = ce(e, t, r());
		return {
			result: w(n ? "replaced" : "inserted", i),
			recordToWrite: i
		};
	}
	let i = ie(n, t);
	if (i === "candidate-older") return {
		result: w("rejected-older", n),
		recordToWrite: null
	};
	if (i === "candidate-loses-tie-break") return {
		result: w("rejected-tie-break", n),
		recordToWrite: null
	};
	if (i === "candidate-newer" || i === "candidate-wins-tie-break") {
		let n = ce(e, t, r());
		return {
			result: w("replaced", n),
			recordToWrite: n
		};
	}
	let a = ae(n.profileRelays, t.profile.profileRelays, t.observedRelays), o = Math.max(n.fetchedAt, t.fetchedAt), s = n.nip05 === void 0 ? t.profile.nip05 : n.nip05;
	if (o === n.fetchedAt && s === n.nip05 && f(n.profileRelays, a)) return {
		result: w("kept-existing", n),
		recordToWrite: null
	};
	let c = {
		...n,
		...s !== void 0 && { nip05: s },
		profileRelays: a,
		fetchedAt: o,
		updatedAt: r(),
		schemaVersion: x
	};
	return {
		result: w("merged-same-event", c),
		recordToWrite: c
	};
}
function T(e, t) {
	let n = t.getItem(s.NOSTR_PROFILE + e);
	if (!n) return null;
	try {
		let e = JSON.parse(n);
		return !e || typeof e != "object" ? null : {
			name: typeof e.name == "string" ? e.name : "",
			displayName: typeof e.displayName == "string" ? e.displayName : "",
			picture: typeof e.picture == "string" ? e.picture : "",
			npub: typeof e.npub == "string" ? e.npub : "",
			nprofile: typeof e.nprofile == "string" ? e.nprofile : "",
			profileRelays: Array.isArray(e.profileRelays) ? e.profileRelays.filter((e) => typeof e == "string") : void 0,
			fetchedAt: typeof e.fetchedAt == "number" ? e.fetchedAt : void 0,
			updatedAtFromEvent: typeof e.updatedAtFromEvent == "number" ? e.updatedAtFromEvent : void 0
		};
	} catch {
		return null;
	}
}
var E = new class {
	db;
	now;
	getStorage;
	legacyImportDoneIds = /* @__PURE__ */ new Set();
	constructor(t = u, n = Date.now, r = () => e()) {
		this.db = t, this.now = n, this.getStorage = r;
	}
	async get(e) {
		if (!e) return null;
		let t = p(e), n;
		try {
			n = await this.db.profiles.get(e);
		} catch {
			return T(e, this.getStorage());
		}
		if (n) return this.legacyImportDoneIds.has(t) || await this.markLegacyProfileImported(t).catch(() => void 0), S(n);
		if (this.legacyImportDoneIds.has(t)) return null;
		let r = !1;
		try {
			r = (await this.db.legacyImportState.get(t))?.done === !0;
		} catch {
			return T(e, this.getStorage());
		}
		if (r) return this.legacyImportDoneIds.add(t), null;
		let i = this.getStorage();
		if (i.getItem(s.NOSTR_PROFILE + e) === null) return this.legacyImportDoneIds.add(t), null;
		let a = T(e, i);
		if (!a) return null;
		try {
			await this.db.transaction("rw", this.db.profiles, this.db.legacyImportState, async () => {
				(await this.db.legacyImportState.get(t))?.done !== !0 && (await this.db.profiles.get(e) || await this.db.profiles.put(C(e, a, this.now)), await this.db.legacyImportState.put({
					id: t,
					done: !0,
					updatedAt: this.now()
				}));
			}), this.legacyImportDoneIds.add(t);
			try {
				i.removeItem(s.NOSTR_PROFILE + e);
			} catch {}
		} catch {
			return a;
		}
		return a;
	}
	async markLegacyProfileImported(e) {
		this.legacyImportDoneIds.has(e) || ((await this.db.legacyImportState.get(e))?.done === !0 || await this.db.legacyImportState.put({
			id: e,
			done: !0,
			updatedAt: this.now()
		}), this.legacyImportDoneIds.add(e));
	}
	async getRecord(e) {
		return await this.db.profiles.get(e) ?? null;
	}
	async bulkGetRecords(e) {
		return e.length === 0 ? [] : (await this.db.profiles.bulkGet(e)).map((e) => e ?? null);
	}
	async put(e, t) {
		e && await this.db.profiles.put(C(e, t, this.now));
	}
	async upsertCandidate(e, t) {
		return this.db.transaction("rw", this.db.profiles, async () => {
			let { result: n, recordToWrite: r } = le(e, t, await this.db.profiles.get(e) ?? null, this.now);
			return r && await this.db.profiles.put(r), n;
		});
	}
	async upsertCandidates(e) {
		if (e.length === 0) return [];
		let t = Array.from(new Set(e.map((e) => e.pubkeyHex).filter((e) => e.length > 0)));
		return this.db.transaction("rw", this.db.profiles, async () => {
			let n = /* @__PURE__ */ new Map();
			if (t.length > 0) {
				let e = await this.db.profiles.bulkGet(t);
				t.forEach((t, r) => {
					n.set(t, e[r] ?? null);
				});
			}
			let r = /* @__PURE__ */ new Map(), i = e.map(({ pubkeyHex: e, candidate: t }) => {
				let { result: i, recordToWrite: a } = le(e, t, e ? n.get(e) ?? null : null, this.now);
				return a && (n.set(e, a), r.set(e, a)), i;
			});
			return r.size > 0 && await this.db.profiles.bulkPut(Array.from(r.values())), i;
		});
	}
	async delete(e) {
		if (e) {
			await this.db.profiles.delete(e);
			try {
				this.getStorage().removeItem(s.NOSTR_PROFILE + e);
			} catch {}
		}
	}
}();
function ue(e) {
	let t = m(), a = t ? [] : r.sanitizeExternalRelayUrls(i), o = new Set(a), s = r.sanitizeExternalRelayUrls(e.contextualRelays).filter((e) => !o.has(e)).slice(0, t ? void 0 : e.contextualRelayLimit), c = new Set(s);
	return {
		bootstrap: a,
		contextual: s,
		fallback: t ? [] : r.sanitizeExternalRelayUrls([...n, ...e.fallbackRelays ?? []]).filter((e) => !o.has(e) && !c.has(e))
	};
}
function de(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = r.sanitizeExternalRelayUrls(t[i]);
		if (e.length === 0) continue;
		let a = JSON.stringify([...e].sort((e, t) => e.localeCompare(t))), o = n.get(a);
		o ? o.pubkeys.push(i) : n.set(a, {
			relays: e,
			pubkeys: [i]
		});
	}
	return Array.from(n.values());
}
var fe = 3e5, pe = 18e5, D = 6e4, me = 30, he = 4e3, O = 12, ge = 50, _e = 2, ve = 600, k = new o(), A = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), P = [], F = null, I = /* @__PURE__ */ new Map();
function L(e) {
	return !e.signal?.aborted;
}
async function R(e, t, n) {
	if (t.signal?.aborted) return null;
	let r = I.get(e);
	(!r || r.abort.signal.aborted) && (r = {
		abort: new AbortController(),
		consumers: /* @__PURE__ */ new Set()
	}, I.set(e, r));
	let i = {}, a = r;
	r.consumers.add(i);
	let o = () => {
		a.consumers.delete(i), a.consumers.size || a.abort.abort();
	};
	t.signal?.addEventListener("abort", o, { once: !0 });
	try {
		let i = He(e, {
			...t,
			signal: r.abort.signal
		}, n);
		return t.signal ? await new Promise((e, n) => {
			let r = () => e(null);
			t.signal.addEventListener("abort", r, { once: !0 }), i.then((n) => {
				t.signal.removeEventListener("abort", r), e(t.signal?.aborted ? null : n);
			}, (e) => {
				t.signal.removeEventListener("abort", r), n(e);
			});
		}) : await i;
	} finally {
		let n = () => {
			t.signal?.removeEventListener("abort", o), o(), !a.consumers.size && I.get(e) === a && I.delete(e);
		};
		a.followup ? a.followup.then(n, n) : n();
	}
}
function z() {
	return Date.now();
}
function ye() {
	return Math.floor(z() / 1e3);
}
function be(e) {
	return e ? {
		name: e.name,
		displayName: e.displayName,
		picture: e.picture
	} : null;
}
function B(e = []) {
	return r.sanitizeExternalRelayUrls(e);
}
function V(e = []) {
	return B(e).slice(0, O);
}
function xe(e) {
	return e.flatMap((e) => {
		let t = [];
		for (let n = 0; n < e.pubkeys.length; n += ge) t.push({
			relays: e.relays,
			pubkeys: e.pubkeys.slice(n, n + ge)
		});
		return t;
	});
}
async function Se(e, t, n) {
	let r = Array(e.length), i = 0, a = Array.from({ length: Math.min(t, e.length) }, async () => {
		for (; i < e.length;) {
			let t = i;
			i += 1, r[t] = await n(e[t]);
		}
	});
	return await Promise.all(a), r;
}
function H(e, t) {
	return e.expireAtMs <= t;
}
function Ce(e, t) {
	return e.staleAtMs <= t;
}
function we(e, t) {
	return e.status === "negative" && !!e.negativeUntilMs && e.negativeUntilMs > t;
}
function U(e, t) {
	return typeof e.fetchedAt == "number" && Number.isFinite(e.fetchedAt) ? e.fetchedAt : t;
}
function W(e, t, n = !0) {
	if (k.set(e, t), !n) return;
	let r = N.get(e);
	if (r && r.size !== 0) for (let e of r) e(t.profile);
}
function Te(e) {
	let t = z();
	W(e, {
		pubkey: e,
		status: "negative",
		profile: null,
		profileSummary: null,
		metadataRaw: null,
		fetchedAtMs: t,
		sourceEventCreatedAtSec: null,
		sourceEventId: null,
		staleAtMs: t + D,
		expireAtMs: t + D,
		negativeUntilMs: t + D,
		sourceRelay: null,
		lastValidatedAtMs: t,
		persistence: "persisted"
	});
}
function G(e) {
	let t = z(), n = e.fetchedAtMs ?? t, r = {
		...e.profile,
		fetchedAt: e.profile.fetchedAt ?? n,
		updatedAtFromEvent: e.sourceEventCreatedAtSec ?? e.profile.updatedAtFromEvent
	};
	W(e.pubkey, {
		pubkey: e.pubkey,
		status: "hit",
		profile: r,
		profileSummary: be(r),
		metadataRaw: e.metadataRaw,
		fetchedAtMs: n,
		sourceEventCreatedAtSec: e.sourceEventCreatedAtSec,
		sourceEventId: e.sourceEventId ?? null,
		staleAtMs: e.persistence === "temporary" ? t : n + fe,
		expireAtMs: Math.max(n, t) + pe,
		negativeUntilMs: null,
		sourceRelay: e.sourceRelay,
		lastValidatedAtMs: n,
		persistence: e.persistence ?? "persisted"
	}, e.notifySubscribers ?? !0);
}
function Ee(e, t) {
	if (!e) return !1;
	let n = e.profileRelays ?? [], r = t.profileRelays ?? [];
	return e.name === t.name && e.displayName === t.displayName && e.nip05 === t.nip05 && e.picture === t.picture && e.npub === t.npub && e.nprofile === t.nprofile && n.length === r.length && n.every((e, t) => e === r[t]);
}
function K(e, t) {
	return k.get(e)?.profile ?? t.find((e) => e.existingSnapshot)?.existingSnapshot ?? null;
}
function q(e, t) {
	let n = k.get(e);
	if (n?.profile) return n.profile;
	let r = U(t, z());
	return G({
		pubkey: e,
		profile: t,
		metadataRaw: null,
		sourceEventCreatedAtSec: t.updatedAtFromEvent ?? null,
		sourceEventId: null,
		sourceRelay: null,
		fetchedAtMs: r
	}), k.get(e)?.profile ?? t;
}
function De(e, t, n) {
	let r = t.acceptedProfile;
	if (!r) return null;
	let i = k.get(e), a = t.acceptedRecord, o = !!n.sourceEventId && n.sourceEventId === a?.sourceEventId, s = t.currentEventConfirmed || o, c = a?.fetchedAt ?? U(r, z()), l = {
		...r,
		fetchedAt: r.fetchedAt ?? c,
		updatedAtFromEvent: a?.updatedAtFromEvent ?? r.updatedAtFromEvent
	};
	return G({
		pubkey: e,
		profile: l,
		metadataRaw: s ? n.metadataRaw : null,
		sourceEventCreatedAtSec: a?.updatedAtFromEvent ?? r.updatedAtFromEvent ?? null,
		sourceEventId: a?.sourceEventId ?? (s ? n.sourceEventId : null),
		sourceRelay: s ? n.sourceRelay : null,
		fetchedAtMs: c,
		persistence: "persisted",
		notifySubscribers: !Ee(i?.profile ?? null, l)
	}), k.get(e)?.profile ?? r;
}
async function Oe(e) {
	let t = k.get(e);
	if (t?.persistence !== "temporary" || !t.profile || !t.sourceEventId || t.sourceEventCreatedAtSec === null) return {
		profile: t?.profile ?? null,
		acceptedRecord: null,
		persistence: t?.persistence ?? null,
		dbError: !1
	};
	try {
		let n = V([...t.profile.profileRelays ?? [], ...t.sourceRelay ? [t.sourceRelay] : []]), r = await E.upsertCandidate(e, {
			pubkeyHex: e,
			profile: t.profile,
			sourceEventId: t.sourceEventId,
			updatedAtFromEvent: t.sourceEventCreatedAtSec,
			observedRelays: n,
			fetchedAt: t.fetchedAtMs
		});
		return r.acceptedProfile && r.acceptedRecord ? {
			profile: De(e, r, t),
			acceptedRecord: r.acceptedRecord,
			persistence: "persisted",
			dbError: !1
		} : {
			profile: t.profile,
			acceptedRecord: null,
			persistence: "temporary",
			dbError: !1
		};
	} catch {
		return {
			profile: t.profile,
			acceptedRecord: null,
			persistence: "temporary",
			dbError: !0
		};
	}
}
function ke(e, t) {
	let n = r.sanitizeExternalRelayUrls([...t.profile?.profileRelays ?? [], ...t.observedRelays]), i = {
		...t.profile,
		profileRelays: n.length > 0 ? n : void 0
	};
	return G({
		pubkey: e,
		profile: i,
		metadataRaw: t.metadataRaw,
		sourceEventCreatedAtSec: t.sourceEventCreatedAtSec,
		sourceEventId: t.sourceEventId,
		sourceRelay: t.sourceRelay,
		persistence: "temporary"
	}), k.get(e)?.profile ?? i;
}
function J(e, t, n = !0) {
	let r = k.get(e);
	if (!r) return;
	let i = z();
	W(e, {
		...r,
		status: t,
		lastValidatedAtMs: i
	}, n);
}
function Ae() {
	let e = z();
	for (let [t, n] of k.entries()) H(n, e) && k.delete(t);
}
function je(e) {
	try {
		let t = JSON.parse(e.content), n = e.relay ? [e.relay.endsWith("/") ? e.relay : `${e.relay}/`] : [], r = typeof t.picture == "string" ? t.picture : "", i = r ? a(r, {
			forceRemote: !1,
			navigatorOnline: !0
		}) : "", o = {
			name: typeof t.name == "string" ? t.name : "",
			displayName: typeof t.display_name == "string" ? t.display_name : "",
			nip05: y(t.nip05),
			picture: i,
			npub: c(e.pubkey),
			nprofile: l(e.pubkey, n, e.writeRelays),
			profileRelays: n.length > 0 ? n : void 0
		};
		return o.fetchedAt = z(), o.updatedAtFromEvent = e.createdAtSec, o;
	} catch {
		return null;
	}
}
async function Me(e, t, n, r, i, a, o = [], s) {
	let c = Array.from(new Set(t.filter((e) => !!e))), l = {};
	for (let e of c) l[e] = {
		profile: null,
		metadataRaw: null,
		sourceEventCreatedAtSec: null,
		sourceEventId: null,
		sourceRelay: null,
		observedRelays: [],
		rejectedFutureTimestamp: !1,
		parseError: !1,
		networkError: !1,
		timedOut: !1
	};
	return c.length === 0 || o.length > 0 && o.every((e) => e.aborted) || await new Promise((t) => {
		let u = h(), f = !1, p = null, m = null, g = () => {
			f || (f = !0, o.forEach((e) => e.removeEventListener("abort", _)), p?.unsubscribe(), m?.unsubscribe(), t());
		}, _ = () => {
			o.every((e) => e.aborted) && g();
		};
		o.forEach((e) => e.addEventListener("abort", _));
		let v = () => {
			for (let e of c) l[e] = {
				...l[e],
				networkError: !0
			};
		}, y = new Set(n), te = (e) => {
			y.has(e.from) && (e.state === "error" || e.state === "rejected" || e.state === "terminated") && v();
		};
		for (let t of y) {
			let n = e.getRelayStatus?.(t);
			(n?.connection === "error" || n?.connection === "rejected" || n?.connection === "terminated") && v();
		}
		let b = (e) => {
			let t = e.event?.created_at;
			if (typeof t != "number") return !1;
			let n = t <= ye() + ve;
			if (!n) {
				let t = e.event?.pubkey;
				t && l[t] && (l[t] = {
					...l[t],
					rejectedFutureTimestamp: !0
				});
			}
			return n;
		};
		try {
			m = e.createConnectionStateObservable?.().subscribe({ next: te }) ?? null;
			let t = ee(e, u, { on: { relays: n } }, {
				timeoutMs: i,
				deadlineAt: s,
				onEnd: (e) => {
					if (!e.complete) for (let e of c) l[e] = {
						...l[e],
						timedOut: !0
					};
				}
			});
			p = (typeof t.pipe == "function" ? t.pipe(d(b)) : t).subscribe({
				next: (e) => {
					if (!b(e)) return;
					let t = e.event;
					if (!t || t.kind !== 0 || !t.pubkey || !c.includes(t.pubkey)) return;
					let n = l[t.pubkey];
					if (typeof t.created_at != "number" || typeof t.id != "string") return;
					let i = typeof e.from == "string" ? e.from : null;
					if (n.sourceEventCreatedAtSec === t.created_at && n.sourceEventId === t.id) {
						l[t.pubkey] = {
							...n,
							observedRelays: i ? [...n.observedRelays, i] : n.observedRelays
						};
						return;
					}
					if (n.sourceEventCreatedAtSec !== null && (t.created_at < n.sourceEventCreatedAtSec || t.created_at === n.sourceEventCreatedAtSec && n.sourceEventId !== null && t.id > n.sourceEventId)) return;
					let a = je({
						pubkey: t.pubkey,
						content: t.content ?? "",
						createdAtSec: t.created_at,
						relay: i,
						writeRelays: r[t.pubkey] ?? []
					});
					a ? l[t.pubkey] = {
						profile: a,
						metadataRaw: t.content ?? null,
						sourceEventCreatedAtSec: t.created_at,
						sourceEventId: t.id,
						sourceRelay: i,
						observedRelays: i ? [i] : [],
						rejectedFutureTimestamp: !1,
						parseError: !1,
						networkError: !1,
						timedOut: n.timedOut
					} : l[t.pubkey] = {
						...n,
						parseError: !0
					};
				},
				complete: () => {
					g();
				},
				error: () => {
					v(), g();
				}
			}), u.emit({
				kinds: [0],
				authors: c,
				until: ye() + ve,
				limit: Math.max(24, c.length * 4)
			}), u.over(), a?.(c);
		} catch {
			v(), g();
		}
	}), l;
}
function Ne(e, t) {
	return !t.profile || t.sourceEventId === null || t.sourceEventCreatedAtSec === null ? null : {
		pubkeyHex: e,
		profile: t.profile,
		sourceEventId: t.sourceEventId,
		updatedAtFromEvent: t.sourceEventCreatedAtSec,
		observedRelays: t.observedRelays,
		fetchedAt: U(t.profile, z())
	};
}
function Pe(e, t, n) {
	let r = K(e, n);
	return {
		profile: r ? q(e, r) : ke(e, t),
		stopReason: "persistence-unavailable",
		parseError: !1,
		rejectedFutureTimestamp: !1,
		networkError: !1,
		transientFailure: t.networkError || t.timedOut
	};
}
function Fe(e, t, n, r) {
	if (!n.some(L)) return {
		profile: null,
		stopReason: "persistence-unavailable",
		parseError: !1,
		rejectedFutureTimestamp: !1,
		networkError: !1,
		transientFailure: !0
	};
	let i = De(e, r, t);
	return {
		profile: i,
		stopReason: r.currentEventConfirmed && i !== null ? "current-event-confirmed" : null,
		parseError: !1,
		rejectedFutureTimestamp: !1,
		networkError: !1,
		transientFailure: t.networkError || t.timedOut
	};
}
function Ie(e, t, n) {
	return {
		profile: K(e, n),
		stopReason: null,
		parseError: t.parseError,
		rejectedFutureTimestamp: t.rejectedFutureTimestamp,
		networkError: t.networkError,
		transientFailure: t.networkError || t.timedOut
	};
}
async function Le(e, t, n, r = Ne(e, t)) {
	if (!r) return Ie(e, t, n);
	try {
		return Fe(e, t, n, await E.upsertCandidate(e, r));
	} catch {
		return Pe(e, t, n);
	}
}
async function Re(e) {
	let t = e.flatMap((e) => e.candidate ? [{
		pubkeyHex: e.pubkey,
		candidate: e.candidate
	}] : []);
	if (t.length === 0 || !E.upsertCandidates) return null;
	try {
		let e = await E.upsertCandidates(t);
		return e.length === t.length ? new Map(t.map((t, n) => [t.pubkeyHex, e[n]])) : null;
	} catch {
		return null;
	}
}
async function ze(e) {
	let t = await Re(e), n = [];
	for (let r of e) {
		let e = r.candidate ? t?.get(r.pubkey) : void 0;
		n.push(e ? Fe(r.pubkey, r.result, r.requests, e) : await Le(r.pubkey, r.result, r.requests, r.candidate));
	}
	return n;
}
async function Be() {
	let e = P.filter((e) => L(e) ? !0 : (e.resolve(null), !1));
	if (P = [], F = null, e.length === 0) return;
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.rxNostr) ?? [];
		e.push(n), t.set(n.rxNostr, e);
	}
	for (let e of t.values()) {
		let t = /* @__PURE__ */ new Map(), n = {}, i = {}, a = {};
		for (let r of e) {
			let e = t.get(r.pubkey) ?? [];
			e.push(r), t.set(r.pubkey, e), i[r.pubkey] = B([...i[r.pubkey] ?? [], ...r.relays]), a[r.pubkey] = V([...a[r.pubkey] ?? [], ...r.fallbackRelays]);
			let o = /* @__PURE__ */ new Set([...n[r.pubkey] ?? [], ...r.writeRelays]);
			n[r.pubkey] = Array.from(o);
		}
		let o = (e) => (t.get(e) ?? []).some(L), s = Array.from(t.keys()), c = Object.fromEntries(s.map((e) => {
			let t = ue({
				contextualRelays: i[e] ?? [],
				fallbackRelays: a[e] ?? [],
				contextualRelayLimit: O
			}), r = /* @__PURE__ */ new Set([...t.bootstrap, ...n[e] ?? []]);
			return t.contextual = t.contextual.filter((e) => !r.has(e)), t.fallback = t.fallback.filter((e) => !r.has(e)), [e, t];
		})), l = ue({
			contextualRelays: [],
			contextualRelayLimit: O
		}), u = new Set(s), d = {}, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), ee = [
			"bootstrap",
			"contextual",
			"fallback"
		], g = z() + 6e3, _ = (e, t) => e === "bootstrap" ? de(t, Object.fromEntries(t.map((e) => [e, r.sanitizeExternalRelayUrls([...l.bootstrap, ...n[e] ?? []])]))) : de(t, Object.fromEntries(t.map((t) => [t, c[t][e]])));
		try {
			for (let r of ee) {
				if (z() >= g) {
					for (let e of u) m.add(e);
					break;
				}
				let i = await Se(xe(_(r, Array.from(u).filter(o))), _e, async (r) => {
					let i = r.pubkeys.filter((e) => o(e) && u.has(e));
					return i.length === 0 ? null : {
						activeTargets: i,
						results: await Me(e[0].rxNostr, i, r.relays, n, he, (e) => {
							for (let t of e) h.add(t);
						}, i.flatMap((e) => (t.get(e) ?? []).flatMap((e) => e.signal ? [e.signal] : [])), g)
					};
				}), a = [];
				for (let e of i) if (e) for (let n of e.activeTargets) {
					if (!o(n)) {
						u.delete(n);
						continue;
					}
					let r = e.results[n], i = t.get(n) ?? [];
					a.push({
						pubkey: n,
						result: r,
						requests: i,
						candidate: Ne(n, r)
					});
				}
				let s = await ze(a);
				a.forEach((e, t) => {
					let n = s[t];
					d[e.pubkey] = n.profile, n.parseError && f.add(e.pubkey), n.rejectedFutureTimestamp && p.add(e.pubkey), n.transientFailure && m.add(e.pubkey), n.stopReason !== null && u.delete(e.pubkey);
				});
			}
			for (let e of u) {
				if (!o(e)) continue;
				let n = K(e, t.get(e) ?? []);
				f.has(e) ? J(e, "parse-error") : p.has(e) ? J(e, "invalid-future-ts") : !n && h.has(e) && !m.has(e) && Te(e), d[e] = n ? q(e, n) : null;
			}
			for (let [e, n] of t.entries()) for (let t of n) t.resolve(L(t) ? d[e] ?? null : null);
		} catch {
			for (let [e, n] of t.entries()) {
				let t = K(e, n);
				for (let r of n) r.resolve(L(r) && t ? q(e, t) : null);
			}
		}
	}
}
function Ve(e, t, n, r, i, a, o) {
	return o?.aborted ? Promise.resolve(null) : new Promise((s, c) => {
		let l = () => {
			P = P.filter((e) => e.signal !== o), !P.length && F && (clearTimeout(F), F = null), s(null);
		};
		o?.addEventListener("abort", l, { once: !0 }), P.push({
			signal: o,
			rxNostr: t,
			pubkey: e,
			relays: [...n],
			fallbackRelays: [...r],
			writeRelays: [...i],
			existingSnapshot: a,
			resolve: (e) => {
				o?.removeEventListener("abort", l), s(e);
			},
			reject: c
		}), !F && (F = setTimeout(() => {
			Be();
		}, me));
	});
}
async function He(e, t, n = void 0) {
	if (t.signal?.aborted || !e || !t.rxNostr) return null;
	let r = j.get(e)?.signal?.aborted;
	r && M.delete(e);
	let i = r ? void 0 : A.get(e);
	if (i) {
		let n = j.get(e);
		if (n && t.rxNostr === n.rxNostr) {
			let r = new Set(V(n.writeRelays ?? []));
			if (V(t.writeRelays ?? []).filter((e) => !r.has(e)).length > 0) {
				let n = M.get(e) ?? {};
				M.set(e, {
					rxNostr: t.rxNostr,
					forceRefresh: !0,
					allowBackgroundRefresh: t.allowBackgroundRefresh,
					writeRelays: B([...n.writeRelays ?? [], ...t.writeRelays ?? []]),
					additionalRelays: B([...n.additionalRelays ?? [], ...t.additionalRelays ?? []]),
					fallbackRelays: B([...n.fallbackRelays ?? [], ...t.fallbackRelays ?? []])
				});
			}
		}
		return i;
	}
	let a = (async () => {
		let r = n;
		if (r === void 0) try {
			r = await E.get(e);
		} catch {
			r = null;
		}
		if (t.signal?.aborted) return null;
		let i = await Oe(e);
		if (t.signal?.aborted) return null;
		let a = i.profile ?? k.get(e)?.profile ?? r, o = B([...t.additionalRelays ?? [], ...a?.profileRelays ?? []]);
		return Ve(e, t.rxNostr, o, V(t.fallbackRelays ?? []), V(t.writeRelays ?? []), a, t.signal);
	})().finally(() => {
		if (A.get(e) !== a) return;
		A.delete(e), j.delete(e);
		let n = M.get(e);
		if (M.delete(e), Ae(), !t.signal?.aborted && n?.rxNostr && (n.writeRelays?.length ?? 0) > 0) {
			let r = He(e, {
				...n,
				signal: t.signal
			}), i = I.get(e);
			i && i.abort.signal === t.signal && (i.followup = r);
		}
	});
	return j.set(e, t), A.set(e, a), a;
}
async function Y(e, t, n) {
	if (t.signal?.aborted) return null;
	let r = z(), i = k.get(e);
	if (!t.forceRefresh && i && !H(i, r)) {
		if (we(i, r)) return null;
		if (i.profile && i.persistence === "temporary") return t.allowBackgroundRefresh !== !1 && t.rxNostr && (R(e, t, n ? i.profile : void 0), J(e, "stale", !1)), i.profile;
		if (i.profile && !Ce(i, r)) return i.profile;
		if (i.profile) return t.allowBackgroundRefresh !== !1 && t.rxNostr && (R(e, t, n ? i.profile : void 0), J(e, "stale")), i.profile;
	}
	if (!t.forceRefresh && !n) {
		let n = await E.get(e);
		if (t.signal?.aborted) return null;
		if (n) {
			let i = U(n, r);
			G({
				pubkey: e,
				profile: n,
				metadataRaw: null,
				sourceEventCreatedAtSec: n.updatedAtFromEvent ?? null,
				sourceRelay: null,
				fetchedAtMs: i
			});
			let a = k.get(e);
			return a && Ce(a, r) && t.allowBackgroundRefresh !== !1 && t.rxNostr && (R(e, t, n), J(e, "stale")), n;
		}
	}
	return t.rxNostr ? await R(e, t, n ? k.get(e)?.profile ?? null : void 0) : null;
}
async function Ue(e, t = {}) {
	return Y(e, t, !1);
}
async function We(e) {
	return e ? Y(e, { allowBackgroundRefresh: !1 }, !1) : null;
}
function X(e, t) {
	return e?.length ? B([...e, ...t]) : t;
}
async function Ge(e, t = {}) {
	if (t.signal?.aborted) return {};
	let n = Array.from(new Set(e.filter((e) => !!e)));
	if (n.length === 0) return {};
	if (!t.forceRefresh) {
		let e = z(), r = n.filter((t) => {
			let n = k.get(t);
			return !n || H(n, e);
		});
		if (r.length > 0) try {
			let n = await E.bulkGetRecords(r);
			if (t.signal?.aborted) return {};
			n.forEach((t, n) => {
				if (!t) return;
				let i = S(t);
				G({
					pubkey: r[n],
					profile: i,
					metadataRaw: null,
					sourceEventCreatedAtSec: i.updatedAtFromEvent ?? null,
					sourceEventId: t.sourceEventId ?? null,
					sourceRelay: null,
					fetchedAtMs: U(i, e)
				});
			});
		} catch {}
	}
	let r = B(t.additionalRelays ?? []), i = B(t.fallbackRelays ?? []), a = B(t.writeRelays ?? []), o = await Promise.all(n.map(async (e) => {
		let n = t.relayOptionsByPubkey?.[e];
		return [e, await Y(e, {
			rxNostr: t.rxNostr,
			signal: t.signal,
			additionalRelays: X(n?.additionalRelays, r),
			fallbackRelays: X(n?.fallbackRelays, i),
			writeRelays: X(n?.writeRelays, a),
			forceRefresh: t.forceRefresh,
			allowBackgroundRefresh: t.allowBackgroundRefresh
		}, !t.forceRefresh)];
	}));
	return Object.fromEntries(o);
}
async function Ke(e) {
	return Ge(e, { allowBackgroundRefresh: !1 });
}
function qe(e, t) {
	let n = N.get(e) ?? /* @__PURE__ */ new Set();
	n.add(t), N.set(e, n);
	let r = k.get(e);
	return r && t(r.profile), () => {
		let n = N.get(e);
		n && (n.delete(t), n.size === 0 && N.delete(e));
	};
}
function Je(e) {
	return k.get(e) ?? null;
}
function Ye(e, t) {
	let n = Array.from(new Set(e.filter((e) => !!e))).map((e) => qe(e, (n) => t(e, n)));
	return () => {
		for (let e of n) e();
	};
}
var Z = {
	getProfile: Ue,
	getProfiles: Ge,
	getCachedProfile: We,
	getCachedProfiles: Ke,
	getReactiveEntry: Je,
	subscribe: qe,
	subscribeProfiles: Ye
};
function Q(e, t) {
	return t ? t.aborted ? (e.catch(() => void 0), Promise.reject(new g("zap_aborted"))) : new Promise((n, r) => {
		let i = () => r(new g("zap_aborted"));
		t.addEventListener("abort", i, { once: !0 }), e.then((e) => {
			t.removeEventListener("abort", i), n(e);
		}, (e) => {
			t.removeEventListener("abort", i), r(e);
		});
	}) : e;
}
function $(e, t, n, r) {
	if (r?.aborted) return Promise.reject(new g("zap_aborted"));
	let i = e.get(t);
	if (!i) {
		let r = new AbortController(), a = {
			abort: r,
			leases: 0,
			promise: n(r.signal).finally(() => {
				e.get(t) === a && e.delete(t);
			})
		};
		a.promise.catch(() => void 0), e.set(t, a), i = a;
	}
	let a = i;
	return a.leases += 1, new Promise((n, i) => {
		let o = !1, s = () => !o && (o = !0, r?.removeEventListener("abort", c), --a.leases, a.leases === 0 && (a.abort.abort(), e.get(t) === a && e.delete(t)), !0), c = () => {
			s() && i(new g("zap_aborted"));
		};
		r?.addEventListener("abort", c, { once: !0 }), a.promise.then((e) => {
			s() && n(e);
		}, (e) => {
			s() && i(e);
		});
	});
}
function Xe(e, t, n = Date.now) {
	let r = Z.getReactiveEntry(e), i = r?.metadataRaw ?? null, a = typeof r?.staleAtMs == "number" && r.staleAtMs <= n();
	return i && (!a || !t.rxNostr) ? {
		initialMetadataRaw: i,
		metadataRawPromise: Promise.resolve(i)
	} : {
		initialMetadataRaw: i,
		metadataRawPromise: (async () => (await Z.getProfile(e, {
			rxNostr: t.rxNostr,
			additionalRelays: t.relayHints,
			forceRefresh: !0,
			signal: t.signal
		}), Z.getReactiveEntry(e)?.metadataRaw ?? null))()
	};
}
var Ze = 18e4;
function Qe(e) {
	if (!e) throw new g("profile_not_found");
	let t = ne(e);
	if (!t) throw new g("no_lightning_address");
	return {
		lightningAddress: t.type === "lud16" ? t.value.toLowerCase() : null,
		lnurlPayUrl: v(t)
	};
}
function $e(e) {
	try {
		return Qe(e);
	} catch {
		return null;
	}
}
function et(e = {}) {
	let t = e.now ?? Date.now, n = e.cacheTtlMs ?? 18e4, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0;
	function s(n, r) {
		let i = e.loadMetadataRaw;
		return i ? {
			initialMetadataRaw: null,
			metadataRawPromise: $(a, n, (e) => i(n, {
				...r,
				signal: e
			}), r.signal)
		} : Xe(n, r, t);
	}
	async function c(a, s) {
		let c = r.get(a);
		if (c && c.expiresAt > t()) return c.lnurlPay;
		c && r.delete(a);
		let l = o, u = await $(i, a, (t) => _(a, {
			fetch: e.fetch,
			signal: t
		}), s);
		return o === l && r.set(a, {
			lnurlPay: u,
			expiresAt: t() + n
		}), u;
	}
	async function l(e, t = {}) {
		let { signal: n } = t;
		if (n?.aborted) throw new g("zap_aborted");
		let r = s(e, {
			rxNostr: t.rxNostr,
			relayHints: t.relayHints ?? [],
			signal: n
		}), i = $e(r.initialMetadataRaw), a = new AbortController(), o = () => a.abort();
		n?.addEventListener("abort", o, { once: !0 });
		let l = i ? c(i.lnurlPayUrl, a.signal) : null;
		l?.catch(() => void 0);
		try {
			let e = await Q(r.metadataRawPromise, n);
			if (n?.aborted) throw new g("zap_aborted");
			let t = Qe(e), o;
			return l && i?.lnurlPayUrl === t.lnurlPayUrl ? o = await Q(l, n) : (a.abort(), o = await c(t.lnurlPayUrl, n)), {
				lightningAddress: t.lightningAddress,
				lnurlPay: o
			};
		} finally {
			n?.removeEventListener("abort", o), a.abort();
		}
	}
	function u() {
		o += 1, r.clear();
		for (let e of a.values()) e.abort.abort();
		a.clear();
		for (let e of i.values()) e.abort.abort();
		i.clear();
	}
	return {
		resolve: l,
		clear: u
	};
}
var tt = et();
function nt(e) {
	return e.recipientResolver ? e.recipientResolver : !e.loadMetadataRaw && !e.fetch && !e.now ? tt : et({
		loadMetadataRaw: e.loadMetadataRaw,
		fetch: e.fetch,
		now: e.now
	});
}
export { E as a, Z as i, nt as n, ne as o, Q as r, b as s, Ze as t };

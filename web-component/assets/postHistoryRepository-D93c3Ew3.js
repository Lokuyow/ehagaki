import { c as e, d as t, s as n } from "./esm-D0lnBI_d.js";
import { n as r } from "./relayConfigUtils-DCjtcA7g.js";
import { a as i, d as a, i as o, n as s, o as c, s as l, t as u } from "./postHistoryEventUtils-CRavKef0.js";
import { a as d, c as f, d as p, f as m, i as h, n as g, p as _, s as v } from "./ehagakiDb-DHlqLBrT.js";
import { o as ee } from "./tslib.es6-B9M1-aAe.js";
import { _ as y, l as b } from "./operation-BvvVb9hz.js";
import { d as te, f as x } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { t as ne } from "./localRelayUrl-BJIlpJNU.js";
import { r as re } from "./postMediaCacheUtils-B2xXQb46.js";
import { n as ie } from "./httpUrlCandidates-Cy5u86dC.js";
function ae(e) {
	return y(e?.lift);
}
function oe(e) {
	return function(t) {
		if (ae(t)) return t.lift(function(t) {
			try {
				return e(t, this);
			} catch (e) {
				this.error(e);
			}
		});
		throw TypeError("Unable to lift unknown Observable type");
	};
}
function se(e, t, n, r, i) {
	return new ce(e, t, n, r, i);
}
var ce = function(e) {
	ee(t, e);
	function t(t, n, r, i, a, o) {
		var s = e.call(this, t) || this;
		return s.onFinalize = a, s.shouldUnsubscribe = o, s._next = n ? function(e) {
			try {
				n(e);
			} catch (e) {
				t.error(e);
			}
		} : e.prototype._next, s._error = i ? function(e) {
			try {
				i(e);
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._error, s._complete = r ? function() {
			try {
				r();
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._complete, s;
	}
	return t.prototype.unsubscribe = function() {
		var t;
		if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
			var n = this.closed;
			e.prototype.unsubscribe.call(this), n || (t = this.onFinalize) == null || t.call(this);
		}
	}, t;
}(b);
function le(e, t) {
	return oe(function(n, r) {
		var i = 0;
		n.subscribe(se(r, function(n) {
			r.next(e.call(t, n, i++));
		}));
	});
}
function ue(e, t) {
	return oe(function(n, r) {
		var i = 0;
		n.subscribe(se(r, function(n) {
			return e.call(t, n, i++) && r.next(n);
		}));
	});
}
var de = 1e4;
function fe(e) {
	let t, n, r = /* @__PURE__ */ new Set(), i = null, a = !1, o, s, c = new Promise((e, t) => {
		o = e, s = t;
	});
	c.catch(() => void 0);
	let l;
	function u(o, c) {
		if (!i) {
			i = o, a = !1, clearTimeout(l), s(o);
			for (let e of r) e(o);
			r.clear(), t?.removeEventListener("message", f), t?.removeEventListener("message", p), t?.removeEventListener("error", m), t?.removeEventListener("messageerror", m), n ? n.dispose() : t?.terminate(), c && e.onFatal?.(o);
		}
	}
	function d() {
		if (i) throw i;
		if (!a || n?.status !== "active") throw Error("post_history_import_worker_unavailable");
	}
	function f(e) {
		i || e.data !== "pong" && typeof e.data?.error == "string" && u(/* @__PURE__ */ Error("post_history_import_worker_host_failed"), !0);
	}
	function p(e) {
		e.data === "pong" && queueMicrotask(() => {
			i || (n?.status === "active" ? (a = !0, clearTimeout(l), o()) : u(/* @__PURE__ */ Error("post_history_import_worker_unavailable"), !0));
		});
	}
	function m() {
		u(/* @__PURE__ */ Error("post_history_import_worker_failed"), !0);
	}
	try {
		t = e.workerFactory?.() ?? new Worker(new URL(
			/* @vite-ignore */
			new URL("postHistoryJsonlVerificationWorker-DtPOQndm.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" }), n = v({
			worker: t,
			timeout: de,
			fallback: async () => {
				throw Error("post_history_import_worker_unavailable");
			}
		}), t.addEventListener("message", f), i || t.addEventListener("error", m), i || t.addEventListener("messageerror", m);
	} catch {
		let e = /* @__PURE__ */ Error("post_history_import_worker_failed");
		throw u(e, !1), e;
	}
	return {
		ready: c,
		assertActive: d,
		start() {
			if (!i) {
				l = setTimeout(() => u(/* @__PURE__ */ Error("post_history_import_worker_readiness_timeout"), !0), de);
				try {
					n.start(), i || t.addEventListener("message", p);
				} catch {
					m();
				}
			}
		},
		async verify(e) {
			await c, d();
			let t = await new Promise((t, a) => {
				let o = (e, n) => {
					clearTimeout(c), r.delete(s), e ? a(e) : t(n);
				}, s = (e) => o(e), c = setTimeout(() => u(/* @__PURE__ */ Error("post_history_import_worker_verification_timeout"), !0), de);
				r.add(s);
				try {
					Promise.resolve(n.verifier(e)).then((e) => o(i ?? void 0, e), () => u(/* @__PURE__ */ Error("post_history_import_worker_verification_failed"), !0));
				} catch {
					u(/* @__PURE__ */ Error("post_history_import_worker_verification_failed"), !0);
				}
			});
			return d(), t;
		},
		dispose() {
			u(/* @__PURE__ */ Error("post_history_import_worker_disposed"), !1);
		}
	};
}
function pe(e = {}) {
	let t = [], n = /* @__PURE__ */ new Set(), r = null, i = !1, a = 0, o, s, c = new Promise((e, t) => {
		o = e, s = t;
	});
	c.catch(() => void 0);
	function l(a, o) {
		if (!r) {
			r = a, i = !1, s(a);
			for (let e of n) e(a);
			n.clear(), e.signal?.removeEventListener("abort", d);
			for (let e of t) e.dispose();
			o && e.onFatal?.(a);
		}
	}
	function u() {
		if (r) throw r;
		if (!i) throw Error("post_history_import_worker_unavailable");
		for (let e of t) e.assertActive();
	}
	function d() {
		l(new DOMException("Import aborted", "AbortError"), !1);
	}
	let f = (e) => l(e, !0);
	e.signal?.addEventListener("abort", d, { once: !0 }), e.signal?.aborted && d();
	try {
		for (let n = 0; n < (e.workerCount ?? 4) && !r; n++) {
			let n = fe({
				workerFactory: e.workerFactory,
				onFatal: f
			});
			t.push(n), r ? n.dispose() : n.start();
		}
	} catch {
		f(/* @__PURE__ */ Error("post_history_import_worker_failed"));
	}
	return Promise.all(t.map((e) => e.ready)).then(() => {
		r || (i = !0, o());
	}, f), {
		ready: c,
		assertActive: u,
		async verify(e) {
			await c, u();
			let i = t[a];
			a = (a + 1) % t.length;
			let o = await new Promise((t, a) => {
				let o = (e) => {
					n.delete(o), a(e);
				};
				n.add(o), i.verify(e).then((e) => {
					n.delete(o), r ? a(r) : t(e);
				}, (e) => {
					n.delete(o), r || f(/* @__PURE__ */ Error("post_history_import_worker_verification_failed")), a(r ?? e);
				});
			});
			return u(), o;
		},
		dispose() {
			l(/* @__PURE__ */ Error("post_history_import_worker_disposed"), !1);
		}
	};
}
function me(e = {}) {
	let t = pe(e);
	return {
		ready: t.ready,
		async verify(e) {
			let n = null;
			try {
				l(e) && (n = s(e));
			} catch {}
			if (await t.ready, t.assertActive(), !n) return null;
			let r = await t.verify(n);
			return t.assertActive(), r ? xe(n, "full") : null;
		},
		dispose: t.dispose
	};
}
var S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap(), he = /* @__PURE__ */ new WeakMap(), ge = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap();
function ve(e, t = 1024, n = 64) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = null, o = 0;
	return {
		verify: async (c) => {
			if (!a || c.pubkey !== a.owner || !a.kinds.includes(c.kind)) return e(c);
			if (!l(c)) return !1;
			let u = s(c), d = w(u);
			if (!d) return !1;
			let f = `1:${d}`, p = o, m;
			if (r.has(f)) r.delete(f), r.set(f, !0), m = !0;
			else {
				let s = i.get(f);
				s || (s = Promise.resolve().then(() => e(u)), i.size < n && i.set(f, s));
				try {
					m = await s;
				} finally {
					i.get(f) === s && i.delete(f);
				}
				if (m && o === p && a) for (r.delete(f), r.set(f, !0); r.size > t;) r.delete(r.keys().next().value);
			}
			return m && w(c) === d;
		},
		acquire(e, t) {
			if (a) throw Error("A post-history scan is already using this verifier");
			return a = {
				owner: e,
				kinds: [...t]
			}, o += 1, () => {
				a = null, o += 1, r.clear(), i.clear();
			};
		}
	};
}
function ye(e, t) {
	_e.set(e, t);
}
function be(e, t, n) {
	return _e.get(e)?.acquire(t, n) ?? (() => void 0);
}
function w(e) {
	if (!n(e)) return null;
	try {
		let t = f(e);
		return t === e.id ? `${t}\u0000${e.id}\u0000${e.sig}` : null;
	} catch {
		return null;
	}
}
function xe(e, t) {
	let n = s(e), r = w(n);
	if (!r) return null;
	let i = {};
	return S.set(i, {
		fingerprint: r,
		ruleVersion: 1,
		evidence: t
	}), C.set(n, i), {
		event: n,
		attestation: i
	};
}
function T(t) {
	try {
		if (!l(t)) return null;
		let n = s(t), r = w(n);
		if (!r) return null;
		let i = C.get(t), a = i && S.get(i);
		if ((a?.evidence !== "full" || a.ruleVersion !== 1 || a.fingerprint !== r) && he.get(t) !== r) {
			if (!e(n)) return null;
			he.set(t, r);
		}
		let o = {};
		return S.set(o, {
			fingerprint: r,
			ruleVersion: 1,
			evidence: "full"
		}), C.set(n, o), {
			event: n,
			attestation: o
		};
	} catch {
		return null;
	}
}
function Se(e, t) {
	let n = t ?? (typeof e == "object" && e ? C.get(e) : void 0);
	if (!n || typeof n != "object") return !1;
	let r = S.get(n);
	return !r || r.ruleVersion !== 1 ? !1 : w(e) === r.fingerprint;
}
function Ce(e) {
	return { use(t, n) {
		return e.use(t, n).pipe(le((e) => {
			let t = e.event;
			if (!t) return null;
			let n = xe(t, "rx-nostr-signature");
			return n ? {
				...e,
				...n
			} : null;
		}), ue((e) => e !== null));
	} };
}
function we(e) {
	let t = Ce(e);
	return ge.set(e, t), t;
}
function Te(e, t, n) {
	return (ge.get(e) ?? Ce(e)).use(t, n);
}
var Ee = (e) => r.sanitizeExternalRelayUrls(e);
async function E(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = n.get(e.event.id);
		n.set(e.event.id, {
			...t,
			...e,
			relayUrls: [...t?.relayUrls ?? [], ...e.relayUrls ?? []]
		});
	}
	let r = await e.events.bulkGet([...n.keys()]), i = [...n.values()].map((e, t) => {
		let n = r[t], i = n && c(n.rawEvent, e.event) ? n.rawEvent : e.event, a = e.receivedAt ?? Date.now();
		return {
			id: i.id,
			rawEvent: i,
			verification: e.verification ?? {
				status: "valid",
				ruleVersion: 1
			},
			relayUrls: Ee([...n?.relayUrls ?? [], ...e.relayUrls ?? []]),
			receivedAt: Math.min(n?.receivedAt ?? a, a),
			lastSeenAt: Math.max(n?.lastSeenAt ?? a, a),
			relatedEventIds: [.../* @__PURE__ */ new Set([
				...n?.relatedEventIds ?? [],
				...e.relatedEventIds ?? [],
				...i.tags.flatMap((e) => [
					"e",
					"q",
					"c"
				].includes(e[0]) && /^[0-9a-f]{64}$/.test(e[1] ?? "") ? [e[1]] : [])
			])],
			deletedAt: n?.deletedAt ?? e.deletedAt,
			deletionEventId: n?.deletionEventId ?? e.deletionEventId
		};
	});
	i.length && await e.events.bulkPut(i);
}
async function De(e, t, n) {
	if (t.length === 0) return [];
	let r = t, i = r.flatMap((e) => [m(e, n), e.repostTarget?.eventId].filter(Boolean));
	if (i.length === 0) return t;
	let a = new Map((await e.events.bulkGet([...new Set(i)])).flatMap((e) => e ? [[e.id, e]] : []));
	return r.map((e) => {
		let t = a.get(m(e, n));
		if (!t) return e;
		let r = t.rawEvent, i = a.get(e.repostTarget?.eventId);
		return {
			...e,
			...n === "notifications" ? {
				event: r,
				relayUrls: t.relayUrls
			} : {
				rawEvent: r,
				...n === "postHistoryChildInteractions" ? {} : { rawEventVerification: t.verification },
				...n === "postHistory" || n === "postHistoryChildInteractions" ? {
					content: r.content,
					tags: r.tags
				} : {},
				...n === "postHistory" || n === "sensitivePayloads" ? { fetchedRelays: t.relayUrls } : { relayUrls: t.relayUrls }
			},
			...i ? { repostTarget: {
				rawEvent: i.rawEvent,
				rawEventVerification: i.verification,
				relayHints: e.repostTarget.relayHints
			} } : e.repostTarget?.eventId ? { repostTarget: void 0 } : {},
			...t.deletedAt === void 0 ? {} : {
				deletedAt: t.deletedAt,
				deletionEventId: t.deletionEventId
			}
		};
	});
}
function D(e, t) {
	let n = e[t], r = (n) => De(e, n, t), i = async (r) => {
		let i = r.map((e) => _(e, t));
		return e.transaction("rw", e.events, n, async () => (await E(e, i.flatMap((e) => e.items)), n.bulkPut(i.map((e) => e.metadata))));
	}, a = async (e) => {
		let t = await n.get(e);
		return t ? (await r([t]))[0] : void 0;
	};
	return {
		hydrate: r,
		get: a,
		bulkGet: async (e) => {
			let t = await n.bulkGet(e), i = await r(t.filter((e) => !!e)), a = 0;
			return t.map((e) => e ? i[a++] : void 0);
		},
		put: async (r) => {
			let i = _(r, t);
			return e.transaction("rw", e.events, n, async () => (await E(e, i.items), n.put(i.metadata)));
		},
		bulkPut: i,
		update: async (t, r) => e.transaction("rw", e.events, n, async () => {
			let e = await a(t);
			return e ? (await i([{
				...e,
				...r
			}]), 1) : 0;
		})
	};
}
var Oe = class {
	db;
	constructor(e) {
		this.db = e;
	}
	async get(e) {
		return this.verifyStored(await this.db.events.get(e));
	}
	async getMany(e) {
		return (await this.db.events.bulkGet(e)).flatMap((e) => {
			let t = this.verifyStored(e);
			return t ? [t] : [];
		});
	}
	verifyStored(e) {
		if (!e || e.deletedAt !== void 0) return e;
		let t = T(e.rawEvent);
		return t ? {
			...e,
			rawEvent: t.event
		} : void 0;
	}
	async save(e, t, n, r) {
		let i = T(e);
		i && n() && await this.db.transaction("rw", this.db.events, async (a) => {
			n() && (await E(this.db, [{
				event: i.event,
				relayUrls: t
			}]), r && await this.link(r, e.id, n), n() || a.abort());
		});
	}
	async link(e, t, n) {
		await this.db.transaction("rw", this.db.events, async (r) => {
			if (!n()) return;
			let i = await this.db.events.get(e);
			i && !i.relatedEventIds.includes(t) && await this.db.events.update(e, { relatedEventIds: [...i.relatedEventIds, t] }), n() || r.abort();
		});
	}
};
async function ke(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of p) {
		let r = await e[n].toArray();
		for (let e of r) t.add(m(e, n)), e.repostTarget?.eventId && t.add(e.repostTarget.eventId);
	}
	let n = await e.events.toArray(), r = new Map(n.map((e) => [e.id, e])), i = [...t];
	for (; i.length;) {
		let e = r.get(i.pop());
		for (let n of [...e?.relatedEventIds ?? [], ...e?.deletionEventId ? [e.deletionEventId] : []]) t.has(n) || (t.add(n), i.push(n));
	}
	await e.events.bulkDelete(n.filter((e) => !t.has(e.id) && e.deletedAt === void 0).map((e) => e.id));
}
var Ae = "global";
async function O(e, t) {
	if (!e.isOpen()) return 0;
	let n = (await e.postHistoryWriteGeneration.get(t))?.value;
	return typeof n == "number" && Number.isSafeInteger(n) ? n : 0;
}
async function je(e, t) {
	return t.isActive() && await O(e, t.ownerPubkeyHex) === t.expectedRevision && t.isActive();
}
async function k(e, t) {
	if (t && !await je(e, t)) throw new A();
}
async function Me(e, t, n) {
	let r = await O(e, t);
	await e.postHistoryWriteGeneration.put({
		id: t,
		value: r + 1,
		updatedAt: n
	});
}
function Ne(e) {
	return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 ? e : 0;
}
async function Pe(e) {
	if (!e.isOpen()) return 0;
	let t = h.currentTransaction;
	if (!t || t.db !== e || !t.storeNames.includes("postHistoryChildWriteGeneration")) return Fe(e);
	let n = (await e.postHistoryChildWriteGeneration.get(Ae))?.value;
	return Ne(n);
}
function Fe(e) {
	let t = e.backendDB();
	return t.objectStoreNames.contains("postHistoryChildWriteGeneration") ? new Promise((e, n) => {
		let r = t.transaction("postHistoryChildWriteGeneration", "readonly").objectStore("postHistoryChildWriteGeneration").get(Ae);
		r.onsuccess = () => e(Ne(r.result?.value)), r.onerror = () => n(r.error ?? /* @__PURE__ */ Error("child write generation read failed"));
	}) : Promise.resolve(0);
}
async function Ie(e, t) {
	let n = h.currentTransaction;
	n?.db === e && n.storeNames.includes("postHistoryChildWriteGeneration") ? await Le(e, t) : await e.transaction("rw", e.postHistoryChildWriteGeneration, async () => {
		await Le(e, t);
	});
}
async function Le(e, t) {
	let n = await Pe(e);
	await e.postHistoryChildWriteGeneration.put({
		id: Ae,
		value: n + 1,
		updatedAt: t
	});
}
var A = class extends Error {
	constructor() {
		super("Post history operation is no longer active");
	}
};
function Re(e, t) {
	return e.length === t.length && e.every((e, n) => e.since === t[n]?.since && e.until === t[n]?.until);
}
function j(e) {
	let t = e.filter((e) => e && Number.isSafeInteger(e.since) && Number.isSafeInteger(e.until) && e.since >= 0 && e.until >= e.since && e.until < 2 ** 53 - 1).map((e) => ({ ...e })).sort((e, t) => e.since - t.since || e.until - t.until), n = [];
	for (let e of t) {
		let t = n.at(-1);
		t && e.since <= t.until + 1 ? t.until = Math.max(t.until, e.until) : n.push(e);
	}
	return n;
}
function ze(e, t) {
	let n = new Set(t);
	if (!n.size) return [];
	let r = /* @__PURE__ */ new Map();
	for (let t of n) {
		let n = j(e.filter((e) => e.relayUrl === t).flatMap((e) => e.ranges));
		for (let { since: e, until: t } of n) r.set(e, (r.get(e) ?? 0) + 1), r.set(t + 1, (r.get(t + 1) ?? 0) - 1);
	}
	let i = Math.ceil(n.size / 2), a = [], o = 0, s = null;
	for (let [e, t] of [...r].sort(([e], [t]) => e - t)) o += t, o >= i && s === null && (s = e), o < i && s !== null && (a.push({
		since: s,
		until: e - 1
	}), s = null);
	return j(a);
}
function Be(e, t) {
	return j(e).find((e) => e.since <= t && e.until >= t)?.since ?? t;
}
function Ve(e) {
	if (e.cancelled) return [];
	let t = e.since ?? e.oldestCreatedAt;
	return t == null ? [] : e.outcomes.flatMap((n) => {
		if (!n.eoseReceived || !n.verificationDrained || n.termination !== "eose" || n.saturated && n.oldestCreatedAt === null) return [];
		let r = j([{
			since: n.saturated ? Math.max(t, n.oldestCreatedAt + 1) : t,
			until: e.until
		}]);
		return r.length ? [{
			relayUrl: n.relayUrl,
			ranges: r
		}] : [];
	});
}
var M = [
	1,
	6,
	16,
	42,
	1111
], He = M.join(",");
function Ue(e) {
	return M.includes(e);
}
var We = 1111;
function Ge(e) {
	return e === 6 || e === 7 || e === 16;
}
function Ke(e) {
	return e.channel ? 42 : e.hasReply ? e.replyKind === 1 ? 1 : Ge(e.replyKind) || e.replyKind === 1111 ? We : null : 1;
}
function qe(e, t = "") {
	let n = r.sanitizeExternalRelayUrls(t ? [t] : [], { limit: 1 })[0] ?? "";
	if (Ge(e.kind)) {
		let t = String(e.kind);
		return [
			[
				"E",
				e.id,
				n,
				e.pubkey
			],
			["K", t],
			["P", e.pubkey],
			[
				"e",
				e.id,
				n,
				e.pubkey
			],
			["k", t],
			["p", e.pubkey]
		];
	}
	if (e.kind !== 1111) return null;
	let i = a(e);
	return !i.valid || !i.rootKind || !i.parentKind ? null : [
		...i.rootTags.map((e) => [...e]),
		["K", i.rootKind],
		...i.rootPubkey ? [["P", i.rootPubkey]] : [],
		[
			"e",
			e.id,
			n,
			e.pubkey
		],
		["k", String(e.kind)],
		["p", e.pubkey]
	];
}
function N(t) {
	try {
		if (!l(t)) return !1;
		let r = s(t);
		return n(r) && e(r);
	} catch {
		return !1;
	}
}
var Je = [
	1,
	42,
	1111
];
function P(e) {
	if (!Je.includes(e.kind) || e.content !== "" || !e.tags.some((e) => e[0] === "content-warning")) return null;
	let n = e.tags.filter((e) => e[0] === "c");
	if (n.length !== 1) return null;
	let r = n[0];
	return !t(r[1]) || r.length > 3 ? null : {
		eventId: r[1],
		relayHint: r[2] || null
	};
}
function Ye(e) {
	return P(e) !== null && N(e);
}
function Xe(e, t, n, r) {
	return {
		kind: 36,
		pubkey: n,
		created_at: r,
		content: t,
		tags: [["k", String(e)]]
	};
}
function Ze(e, t, n) {
	return {
		...e,
		content: "",
		tags: [...e.tags.map((e) => [...e]), [
			"c",
			t,
			...n ? [n] : []
		]]
	};
}
function Qe(e, t, n = P(e)?.eventId) {
	if (!n || !Ye(e) || !t || t.id !== n || t.kind !== 36 || t.pubkey !== e.pubkey || !N(t)) return !1;
	let r = t.tags.filter((e) => e[0] === "k");
	return r.length === 1 && r[0].length >= 2 && r[0][1] === String(e.kind);
}
var $e = /* @__PURE__ */ new Set([
	1,
	6,
	7,
	16,
	20,
	21,
	22,
	36,
	42,
	1111
]);
function et(e) {
	return $e.has(e);
}
function tt(e) {
	if (!e || e.kind !== 5) return [];
	let t = e.tags.filter((e) => e[0] === "e" && typeof e[1] == "string" && e[1].length > 0).map((e) => e[1]);
	return Array.from(new Set(t));
}
function nt(e, t) {
	return !e || !t || e.kind !== 5 || e.pubkey !== t.pubkey ? !1 : tt(e).includes(t.id);
}
function rt(e, t, n) {
	return `${e}:${t}:${n}`;
}
function it(e) {
	return e.targetVerified !== !1;
}
function F(e, t) {
	return e.deletedAt - t.deletedAt || e.deletionEventId.localeCompare(t.deletionEventId);
}
function I(e) {
	return {
		deletedAt: e.deletedAt * 1e3,
		deletionEventId: e.deletionEventId
	};
}
function at(e, t = Date.now) {
	let { deletionEvent: n } = e;
	return {
		id: rt(n.pubkey, e.targetEventId, n.id),
		targetAuthorPubkey: n.pubkey,
		targetEventId: e.targetEventId,
		deletionEventId: n.id,
		deletionEventPubkey: n.pubkey,
		targetVerified: e.targetVerified,
		deletedAt: n.created_at,
		reason: n.content.trim() || null,
		rawEvent: u(n),
		relayUrls: r.sanitizeExternalRelayUrls(e.relayUrls ?? []),
		fetchedAt: e.fetchedAt,
		updatedAt: t(),
		schemaVersion: 2
	};
}
function ot(e, t = Date.now) {
	let { deletionEvent: n, targetEvent: r } = e;
	return !n.id || !nt(n, r) ? null : at({
		deletionEvent: n,
		targetEventId: r.id,
		targetVerified: !0,
		relayUrls: e.relayUrls,
		fetchedAt: e.fetchedAt
	}, t);
}
function st(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.slice(1)) {
		let e = n.indexOf(" ");
		e <= 0 || t.set(n.slice(0, e), n.slice(e + 1));
	}
	let n = t.get("url"), r = n ? re(n) : "";
	if (!r) return null;
	let i = t.get("size"), a = i ? Number(i) : void 0, o = typeof a == "number" && Number.isFinite(a) && a > 0 ? a : void 0;
	return {
		url: r,
		mimeType: t.get("m") || void 0,
		alt: t.get("alt") || void 0,
		blurhash: t.get("blurhash") || void 0,
		dim: t.get("dim") || void 0,
		size: o,
		uploadProtocol: ct(t.get("uploadProtocol"))
	};
}
function ct(e) {
	return e === "blossom" || e === "nip96" || e === "custom-http" ? e : void 0;
}
function lt(e) {
	let t = (() => {
		try {
			return new URL(e).pathname.toLowerCase();
		} catch {
			return e.toLowerCase();
		}
	})();
	if (t.endsWith(".jpg") || t.endsWith(".jpeg")) return "image/jpeg";
	if (t.endsWith(".png")) return "image/png";
	if (t.endsWith(".webp")) return "image/webp";
	if (t.endsWith(".avif")) return "image/avif";
	if (t.endsWith(".gif")) return "image/gif";
	if (t.endsWith(".mp4")) return "video/mp4";
	if (t.endsWith(".webm")) return "video/webm";
	if (t.endsWith(".mov")) return "video/quicktime";
}
function ut(e, t) {
	return ie(e).filter((e) => e.isValidHttpUrl).map((e) => e.displayText).map((e) => re(e)).filter((e) => e.length > 0).filter((e) => !t.has(e) && /\.(jpe?g|png|webp|gif|avif|mp4|webm|mov)(?:$|[?#])/i.test(e)).map((e) => ({
		url: e,
		mimeType: lt(e)
	}));
}
function dt(e, t) {
	if (!e.toLowerCase().includes(".avif")) return t;
	let n = new Set(t.map((e) => re(e.url))), r = ut(e, n).filter((e) => e.mimeType !== "image/avif" || n.has(e.url) ? !1 : (n.add(e.url), !0));
	return r.length ? [...t, ...r] : t;
}
function L(e) {
	let t = e.tags.filter((e) => e[0] === "imeta").map(st).filter((e) => e !== null), n = new Set(t.map((e) => e.url));
	return t.push(...ut(e.content, n)), t;
}
function ft(e, t) {
	let n = T(e);
	return !n || t && (n.event.id !== t.eventId || t.authorHint && n.event.pubkey !== t.authorHint || t.authorHints?.length && !t.authorHints.includes(n.event.pubkey) || t.targetKindHint != null && n.event.kind !== t.targetKindHint) ? null : n;
}
function R(e) {
	return e === 6 || e === 16;
}
var pt = [
	1,
	6,
	7,
	16,
	42,
	1111
];
function z(e) {
	return pt.includes(e);
}
function mt(e, t, n = pt) {
	return e === 6 ? t === 1 ? "supported" : "outer-target-kind-mismatch" : t === 1 ? "outer-target-kind-mismatch" : n.includes(t) ? "supported" : "unsupported-target-kind";
}
function ht(e) {
	let n = {
		status: "invalid-reference",
		reference: null
	};
	if (!R(e.kind)) return n;
	let i = e.tags.filter((e) => e[0] === "e");
	if (i.some((e) => !t(e[1]))) return n;
	let a = new Set(i.map((e) => e[1])), o = e.tags.filter((e) => e[0] === "p");
	if (a.size > 1 || o.some((e) => !t(e[1]))) return n;
	let s = e.kind === 16 ? e.tags.filter((e) => e[0] === "k") : [], c = /* @__PURE__ */ new Set();
	for (let e of s) {
		let t = e[1], r = Number(t);
		if (t === void 0 || !Number.isInteger(r) || r < 0 || r > 65535 || t !== String(r)) return n;
		c.add(r);
	}
	if (c.size > 1) return n;
	if (!i.length) return e.kind === 16 && e.tags.some((e) => e[0] === "a") ? {
		status: "unsupported-reference",
		reference: null
	} : n;
	let l = new Set(o.map((e) => e[1]));
	return {
		status: "valid",
		reference: {
			outerKind: e.kind,
			targetKindHint: [...c][0] ?? null,
			eventId: i[0][1],
			authorHint: l.size === 1 ? o[0][1] : null,
			...l.size > 1 ? { authorHints: [...l] } : {},
			relayHints: r.sanitizeExternalRelayUrls(i.map((e) => e[2] ?? ""))
		}
	};
}
function B(e) {
	return ht(e).reference;
}
function V(e, t) {
	return ft(e, t);
}
function gt(e, t, n) {
	let r = ht(e), i = r.reference, a = {
		event: null,
		profile: null,
		relayHints: t?.relayHints ?? []
	};
	if (!i) return {
		...a,
		status: r.status
	};
	if (t?.event && !V(t.event, i)) return {
		...a,
		status: "invalid-target"
	};
	if (t?.event) {
		let e = mt(i.outerKind, t.event.kind, n);
		if (e !== "supported") return {
			...a,
			status: e
		};
	}
	return {
		status: t?.status ?? "loading",
		event: t?.event ?? null,
		profile: t?.profile ?? null,
		relayHints: t?.relayHints ?? i.relayHints
	};
}
function _t(e, t) {
	let n = V(e, t);
	return n && mt(t.outerKind, n.event.kind) === "supported" ? n : null;
}
function H(e, t = [], n) {
	let i = n ? _t(e, n) : V(e);
	return !i || !z(i.event.kind) ? null : {
		rawEvent: s(i.event),
		rawEventVerification: {
			status: "valid",
			ruleVersion: 1
		},
		relayHints: r.sanitizeExternalRelayUrls(t)
	};
}
function vt(e, t, n, i, a) {
	let o = V(e), s = r.sanitizeExternalRelayUrls([n])[0];
	if (!o || !z(o.event.kind) || !s) throw Error("invalid_repost_target");
	let c = o.event.kind === 1 ? 6 : 16;
	return {
		kind: c,
		pubkey: t,
		created_at: i,
		content: "",
		tags: [
			[
				"e",
				o.event.id,
				s
			],
			["p", o.event.pubkey],
			...c === 16 ? [["k", String(o.event.kind)]] : [],
			...a ? [a] : []
		]
	};
}
function yt(e, t = []) {
	return {
		id: e.id,
		eventId: e.id,
		pubkeyHex: e.pubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags,
		createdAt: e.created_at,
		postedAt: e.created_at * 1e3,
		relayHints: t,
		acceptedRelays: [],
		media: L(e),
		...o(e),
		rawEvent: e,
		updatedAt: 0,
		schemaVersion: 2
	};
}
var bt = /* @__PURE__ */ new Map();
function xt(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function St(e) {
	let t = xt(e.pubkeyHex);
	t && e.eventId && bt.set(t, {
		pubkeyHex: t,
		eventId: e.eventId,
		requestedAt: e.requestedAt ?? Date.now()
	});
}
function Ct(e) {
	let t = xt(e);
	if (!t) return null;
	let n = bt.get(t) ?? null;
	return bt.delete(t), n;
}
var wt = /* @__PURE__ */ new Map(), Tt = 0;
function Et(e) {
	return wt.get(e) ?? 0;
}
function U(e) {
	wt.set(e, Et(e) + 1);
}
function Dt() {
	return Tt;
}
function Ot() {
	Tt += 1;
}
function W(e, t) {
	let n = e ?? [], r = t ?? [];
	return n.length === r.length && n.every((e, t) => e === r[t]);
}
var kt = "postHistoryRelayCoverage:", G = class {
	db;
	now;
	constructor(e = g, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		let n = (await this.db.postHistoryExternalCoverage.get(At(e, t)))?.value;
		return {
			schemaVersion: 1,
			ownerPubkeyHex: e,
			kindsKey: t,
			relays: (n?.schemaVersion === 1 && n.ownerPubkeyHex === e && n.kindsKey === t && Array.isArray(n.relays) ? n.relays : []).flatMap((e) => {
				let t = r.sanitizeExternalRelayUrls([e?.relayUrl])[0];
				return t && Array.isArray(e.ranges) ? [{
					relayUrl: t,
					ranges: j(e.ranges)
				}] : [];
			})
		};
	}
	async getLocalRevision(e) {
		return O(this.db, e);
	}
	async isCurrent(e) {
		return je(this.db, e);
	}
	async record(e) {
		if (!await this.isCurrent(e)) throw new K();
		let t = await this.get(e.ownerPubkeyHex, e.kindsKey), n = /* @__PURE__ */ new Map();
		for (let i of [...t.relays, ...e.relays]) {
			let e = r.sanitizeExternalRelayUrls([i.relayUrl])[0];
			e && n.set(e, [...n.get(e) ?? [], ...i.ranges]);
		}
		let i = {
			...t,
			relays: [...n].map(([e, t]) => ({
				relayUrl: e,
				ranges: j(t)
			})).sort((e, t) => e.relayUrl.localeCompare(t.relayUrl))
		};
		if (!e.isActive()) throw new K();
		JSON.stringify(t) !== JSON.stringify(i) && await this.db.postHistoryExternalCoverage.put({
			id: At(e.ownerPubkeyHex, e.kindsKey),
			ownerPubkeyHex: e.ownerPubkeyHex,
			value: i,
			updatedAt: this.now()
		});
	}
	async clearForPubkey(e) {
		await this.db.postHistoryExternalCoverage.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryCitrineRanges.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryLocalBrowsingRanges.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryLocalResumeCursor.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryJumpAnchors.delete(e), await Me(this.db, e, this.now());
	}
};
function At(e, t) {
	return `${kt}${e}:${t}`;
}
var K = class extends A {}, jt = new G();
async function Mt(e, t = g, n = Date.now) {
	let r = await D(t, "postHistory").get(e);
	if (!r || !i(r.rawEvent, r)) return !1;
	let a = r.rawEvent, o = P(a);
	if (!o || !N(a)) return !1;
	let s = await D(t, "sensitivePayloads").get(o.eventId);
	if (!s || s.deletedAt !== void 0 || s.pubkeyHex !== a.pubkey || !Qe(a, s.rawEvent, o.eventId)) return !1;
	let c = !1;
	return await t.transaction("rw", t.events, t.postHistory, t.sensitivePayloads, t.postHistoryDeletionRequests, async () => {
		let r = await D(t, "postHistory").get(e), a = await D(t, "sensitivePayloads").get(o.eventId);
		if (!r || !i(r.rawEvent, r) || !N(r.rawEvent) || !a || a.deletedAt !== void 0 || a.pubkeyHex !== r.pubkeyHex || !Qe(r.rawEvent, a.rawEvent, o.eventId)) return;
		let s = (await t.postHistoryDeletionRequests.where("targetEventId").equals(o.eventId).toArray().then((e) => D(t, "postHistoryDeletionRequests").hydrate(e))).filter((e) => {
			if (e.targetAuthorPubkey !== r.pubkeyHex || e.deletionEventPubkey !== r.pubkeyHex || e.rawEventVerification?.status !== "valid" || e.rawEventVerification.ruleVersion !== 1) return !1;
			let t = e.rawEvent;
			return N(t) && nt(t, {
				id: a.id,
				pubkey: a.pubkeyHex
			});
		}).sort(F);
		if (s.length === 0) return;
		let l = s[0];
		for (let e of s) e.targetVerified !== !0 && await D(t, "postHistoryDeletionRequests").put({
			...e,
			targetVerified: !0,
			updatedAt: n(),
			schemaVersion: 2
		});
		await D(t, "sensitivePayloads").put({
			...a,
			...I(l),
			updatedAt: n()
		}), c = !0;
	}), c && U(a.pubkey), c;
}
async function Nt(e, t = g, n = Date.now) {
	let r = await D(t, "sensitivePayloads").get(e);
	if (!r || r.deletedAt !== void 0) return;
	let a = await t.postHistoryDeletionRequests.where("targetEventId").equals(e).toArray().then((e) => D(t, "postHistoryDeletionRequests").hydrate(e)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
	for (let t of a) {
		if (t.rawEventVerification?.status !== "valid" || t.rawEventVerification.ruleVersion !== 1) continue;
		let n = t.rawEvent;
		if (N(n) && n.kind === 5) {
			s.add(n.pubkey);
			for (let t of n.tags) t[0] === "e" && t[1] && t[1] !== e && o.add(t[1]);
		}
	}
	for (let n of s) {
		let r = await t.postHistory.where("pubkeyHex").equals(n).toArray().then((e) => D(t, "postHistory").hydrate(e));
		for (let t of r) i(t.rawEvent, t) && P(t.rawEvent)?.eventId === e && o.add(t.eventId);
	}
	for (let e of o) await Mt(e, t, n);
}
function Pt(e) {
	return [
		e.postHistoryExternalCoverage,
		e.postHistoryCitrineRanges,
		e.postHistoryLocalBrowsingRanges,
		e.postHistoryLocalResumeCursor,
		e.postHistoryJumpAnchors,
		e.postHistoryWriteGeneration,
		e.postHistoryChildWriteGeneration
	];
}
function Ft(e) {
	return [
		e.postHistoryExternalCoverage,
		e.postHistoryCitrineRanges,
		e.postHistoryLocalBrowsingRanges,
		e.postHistoryLocalResumeCursor,
		e.postHistoryWriteGeneration
	];
}
async function It(e, t, n) {
	let r = 0, i = 0;
	return await e.transaction("rw", [
		e.postHistory,
		e.events,
		e.notifications,
		e.postHistoryDeletionRequests,
		e.postHistoryChildInteractions,
		e.sensitivePayloads,
		...Pt(e)
	], async () => {
		await new G(e, n).clearForPubkey(t), await Ie(e, n()), i = await e.sensitivePayloads.where("pubkeyHex").equals(t).delete();
		let a = (await e.postHistory.where("pubkeyHex").equals(t).primaryKeys()).map(String);
		a.length > 0 && await e.postHistoryChildInteractions.where("parentEventId").anyOf(a).delete(), r = await e.postHistory.where("pubkeyHex").equals(t).delete(), await ke(e);
	}), {
		deletedPostHistoryCount: r,
		deletedPayloadCount: i
	};
}
var Lt = "postHistoryLocalBrowsingRanges:", Rt = class {
	db;
	now;
	constructor(e = g, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t, n) {
		let r = ne(n) ?? "", i = await O(this.db, e), a = {
			schemaVersion: 1,
			source: "local-relay",
			ownerPubkeyHex: e,
			kindsKey: t,
			localRelayUrl: r,
			localRevision: i,
			browsingRanges: [],
			resumeHint: null
		};
		if (!r) return a;
		let o = this.key(e, t, r), s = (await this.db.postHistoryLocalBrowsingRanges.get(o))?.value, c = (await this.db.postHistoryLocalResumeCursor.get(o))?.value, l = {
			...s,
			resumeHint: c
		};
		if (l?.schemaVersion !== 1 || l.source !== "local-relay" || l.ownerPubkeyHex !== e || l.kindsKey !== t || l.localRelayUrl !== r || l.localRevision !== i) return a;
		let u = l.resumeHint?.nextUntil;
		return {
			...a,
			browsingRanges: j(Array.isArray(l.browsingRanges) ? l.browsingRanges : []),
			resumeHint: typeof u == "number" && Number.isSafeInteger(u) && u >= 0 ? { nextUntil: u } : null
		};
	}
	async record(e) {
		await k(this.db, e);
		let t = ne(e.localRelayUrl);
		if (!t) throw Error("Invalid local browsing URL");
		let n = await this.get(e.ownerPubkeyHex, e.kindsKey, t), r = e.resumeHint?.nextUntil, i = n.resumeHint;
		typeof r == "number" && Number.isSafeInteger(r) && r >= 0 && (!e.initializeResumeHintOnly || !i) && (i = { nextUntil: i ? Math.min(i.nextUntil, r) : r });
		let a = {
			...n,
			browsingRanges: j([...n.browsingRanges, ...e.browsingRanges]),
			resumeHint: i
		};
		if (JSON.stringify(a) !== JSON.stringify(n)) {
			let n = this.key(e.ownerPubkeyHex, e.kindsKey, t), { resumeHint: r, ...i } = a;
			await this.db.postHistoryLocalBrowsingRanges.put({
				id: n,
				ownerPubkeyHex: e.ownerPubkeyHex,
				value: i,
				updatedAt: this.now()
			}), r ? await this.db.postHistoryLocalResumeCursor.put({
				id: n,
				ownerPubkeyHex: e.ownerPubkeyHex,
				value: r,
				updatedAt: this.now()
			}) : await this.db.postHistoryLocalResumeCursor.delete(n);
		}
		await k(this.db, e);
	}
	key(e, t, n) {
		return `${Lt}${e}:${t}:${encodeURIComponent(n)}`;
	}
}, zt = new Rt(), Bt = {
	status: "valid",
	ruleVersion: 1
};
function Vt(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function Ht(e, t) {
	return Se(e, t) ? {
		event: e,
		attestation: t
	} : T(e);
}
function Ut(e) {
	return e.map((e) => ({ ...e }));
}
function Wt(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 1;
}
function Gt(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 50;
}
function q(e) {
	return Number.isFinite(e) ? Math.trunc(e ?? 0) : null;
}
function J(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 50;
}
function Kt(e) {
	return Number.isFinite(e) ? Math.trunc(e) : 0;
}
function qt(e) {
	return { contiguous: e?.contiguous !== !1 };
}
function Y(e, t) {
	return e.postedAt === t.postedAt ? e.createdAt === t.createdAt ? d(t.eventId, e.eventId) : t.createdAt - e.createdAt : t.postedAt - e.postedAt;
}
function Jt(e, t) {
	return Y(e, t) > 0;
}
function Yt(e, t) {
	return Y(e, t) < 0;
}
function Xt(e) {
	return e.sort(Y);
}
var Zt = 16;
async function Qt(e, t, n, r = Zt) {
	if (typeof e.until != "function") return {
		rows: await e.filter(t).limit(n).toArray(),
		budgetExceeded: !1,
		lastVisited: void 0
	};
	let i = 0, a = !1, o;
	return {
		rows: await e.until((e) => (o = e, !t(e) && (i += 1, i >= r) && (a = !0, !0))).filter(t).limit(n).toArray(),
		budgetExceeded: a,
		lastVisited: o
	};
}
function X(e, t) {
	return [
		e,
		t.postedAt,
		t.createdAt,
		t.eventId
	];
}
function Z(e) {
	return {
		lower: [e],
		upper: [e, h.maxKey]
	};
}
function Q(e) {
	return Ue(e.kind);
}
function $(e, t) {
	return Q(e) && (t === null || e.createdAt >= t);
}
function $t(e) {
	return Math.max(0, e * 1e3);
}
function en(e, t) {
	let n = t(), i = e.event, a = r.sanitizeExternalRelayUrls(e.acceptedRelays), s = r.sanitizeExternalRelayUrls([...e.relayHints ?? [], ...a], { limit: 3 }), c = o(i);
	return {
		id: i.id,
		eventId: i.id,
		pubkeyHex: i.pubkey,
		kind: i.kind,
		content: i.content,
		tags: i.tags.map((e) => [...e]),
		createdAt: i.created_at,
		postedAt: e.postedAt ?? n,
		relayHints: s,
		acceptedRelays: a,
		media: R(i.kind) ? [] : L(i),
		rawEvent: u(i),
		rawEventVerification: { ...Bt },
		...c.channelEventId ? { channelEventId: c.channelEventId } : {},
		...c.channelRelayHints ? { channelRelayHints: c.channelRelayHints } : {},
		updatedAt: n,
		schemaVersion: 2
	};
}
function tn(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let i of e) {
		if (!i?.event?.id || !i.event.pubkey) continue;
		let e = r.sanitizeExternalRelayUrls(i.relayUrls), a = n.get(i.event.id);
		a ? c(a.event, i.event) ? (a.relayUrls = r.sanitizeExternalRelayUrls([...a.relayUrls, ...e]), !a.attestation && i.attestation && (a.attestation = i.attestation)) : t.warn("post_history_fetched_event_conflict", i.event.id) : n.set(i.event.id, {
			event: i.event,
			...i.attestation ? { attestation: i.attestation } : {},
			relayUrls: e
		});
	}
	return Array.from(n.values());
}
async function nn(e, t) {
	if (t.length === 0) return /* @__PURE__ */ new Map();
	let n = await e.postHistoryDeletionRequests.where("targetEventId").anyOf(t).toArray().then((t) => D(e, "postHistoryDeletionRequests").hydrate(t)), r = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = r.get(e.targetEventId);
		t ? t.push(e) : r.set(e.targetEventId, [e]);
	}
	return r;
}
function rn(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = t[n];
		return e.url === r.url && e.mimeType === r.mimeType && e.alt === r.alt && e.blurhash === r.blurhash && e.dim === r.dim && e.size === r.size && e.uploadProtocol === r.uploadProtocol;
	});
}
function an(e, t) {
	return e.kind !== t.kind || e.content !== t.content || e.createdAt !== t.createdAt || e.postedAt !== t.postedAt || e.deletedAt !== t.deletedAt || e.deletionEventId !== t.deletionEventId || e.channelEventId !== t.channelEventId || !c(e.rawEvent, t.rawEvent) || e.rawEventVerification?.status !== t.rawEventVerification?.status || e.rawEventVerification?.ruleVersion !== t.rawEventVerification?.ruleVersion || !W(e.relayHints, t.relayHints) || !W(e.acceptedRelays, t.acceptedRelays) || !W(e.fetchedRelays, t.fetchedRelays) || !W(e.channelRelayHints, t.channelRelayHints) || !rn(e.media, t.media) || e.tags.length !== t.tags.length || e.tags.some((e, n) => !W(e, t.tags[n]));
}
var on = new class {
	db;
	now;
	console;
	constructor(e = g, t = Date.now, n = globalThis.console === void 0 ? {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	} : globalThis.console) {
		this.db = e, this.now = t, this.console = n;
	}
	hydratePostHistoryRows(e) {
		return e.length === 0 ? Promise.resolve([]) : D(this.db, "postHistory").hydrate(e);
	}
	visibleCreatedAtRange(e, t) {
		return this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, t], [e, h.maxKey]);
	}
	async readTimelineRows(e) {
		let { pubkeyHex: t, walk: n, predicate: r, limit: i } = e, a = Z(t), o = () => this.db.postHistory.where(x), s = e.startAfter ? X(t, e.startAfter) : null, c = (e) => n === "older" ? e : e.reverse(), { rows: l, budgetExceeded: u, lastVisited: d } = await Qt(n === "older" ? o().between(a.lower, s ?? a.upper, !0, !1).reverse() : o().between(s ?? a.lower, a.upper, !1, !0), r, i);
		if (!u || !d) return c(l);
		let f = X(t, d), p = n === "older" ? o().between(a.lower, f, !0, !1) : o().between(f, a.upper, !1, !0);
		if (e.createdAtCandidates) {
			let t = e.createdAtCandidates, r = t.range(), [a, o] = await Promise.all([p.count(), r.count()]);
			if (a === 0 || o === 0) return c(l);
			if (o <= a) {
				let e = (await r.toArray()).filter(t.filter).sort(Y);
				return n === "older" ? e.slice(0, i) : e.slice(-i);
			}
		}
		let m = i - l.length;
		if (m <= 0) return c(l);
		let h = await (n === "older" ? p.reverse() : p).filter(r).limit(m).toArray();
		return c([...l, ...h]);
	}
	readVisibleRows(e) {
		let { pubkeyHex: t, visibleUntil: n, walk: r, startAfter: i, limit: a } = e, o = (e) => !i || (r === "older" ? Jt(e, i) : Yt(e, i));
		return this.readTimelineRows({
			pubkeyHex: t,
			walk: r,
			startAfter: i,
			predicate: (e) => $(e, n),
			limit: a,
			createdAtCandidates: n === null ? null : {
				range: () => this.visibleCreatedAtRange(t, n),
				filter: (e) => Q(e) && o(e)
			}
		});
	}
	async getByEventId(e) {
		return e ? this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let t = await D(this.db, "postHistory").get(e);
			return t && Q(t) ? t : null;
		}) : null;
	}
	async getDeletedEventIds(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return t.length === 0 ? /* @__PURE__ */ new Set() : this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let e = await this.db.postHistory.bulkGet(t), n = /* @__PURE__ */ new Set(), r = [];
			for (let t of e) t && Q(t) && (typeof t.deletedAt == "number" ? n.add(t.eventId) : r.push(t.eventId));
			if (r.length > 0) {
				let e = await this.db.events.bulkGet(r);
				for (let t of e) t && typeof t.deletedAt == "number" && n.add(t.id);
			}
			return n;
		});
	}
	async findRepostTargetSnapshot(e, t) {
		if (!e || !t) return null;
		let { events: n, eventStoreMigration: r, postHistory: i } = this.db, [a, o] = await this.db.transaction("r", [n, r], () => Promise.all([r.get(te), n.get(t)]));
		if (a?.done === !0 && !o) return null;
		let s = await i.where("pubkeyHex").equals(e).filter((e) => {
			let n = e.repostTarget;
			return R(e.kind) && (n?.eventId ?? n?.rawEvent?.id) === t;
		}).first();
		if (!s) return null;
		let [c] = await D(this.db, "postHistory").hydrate([s]);
		return c.repostTarget ?? null;
	}
	async getByEventIdsForPubkey(e) {
		if (!e.pubkeyHex || e.eventIds.length === 0) return [];
		let t = Array.from(new Set(e.eventIds.filter((e) => !!e)));
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => (await D(this.db, "postHistory").bulkGet(t)).filter((t) => !!t && Q(t) && t.pubkeyHex === e.pubkeyHex));
	}
	async getExistingEventIdsForPubkey(e) {
		if (!e.pubkeyHex || e.eventIds.length === 0) return [];
		let t = Array.from(new Set(e.eventIds.filter((e) => !!e)));
		return (await this.db.postHistory.bulkGet(t)).filter((t) => !!t && Q(t) && t.pubkeyHex === e.pubkeyHex).map((e) => e.eventId);
	}
	async getAll(e) {
		return e.pubkeyHex ? Xt((await this.db.postHistory.where("[pubkeyHex+postedAt]").between([e.pubkeyHex, h.minKey], [e.pubkeyHex, h.maxKey]).reverse().toArray().then((e) => D(this.db, "postHistory").hydrate(e))).filter(Q)) : [];
	}
	async getSearchScanChunk(e) {
		if (!e.pubkeyHex) return {
			items: [],
			nextCursor: null,
			hasMore: !1
		};
		let t = J(e.limit), n = Z(e.pubkeyHex), r = e.cursor ? X(e.pubkeyHex, e.cursor) : n.upper, { items: i, last: a, rowCount: o } = await this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let i = await this.db.postHistory.where(x).between(n.lower, r, !0, !e.cursor).reverse().limit(t).toArray(), a = i.filter(Q);
			return {
				items: a.length > 0 ? await D(this.db, "postHistory").hydrate(a) : [],
				last: i.at(-1),
				rowCount: i.length
			};
		});
		return {
			items: i,
			nextCursor: a ? {
				postedAt: a.postedAt,
				createdAt: a.createdAt,
				eventId: a.eventId
			} : null,
			hasMore: o === t
		};
	}
	async getPage(e) {
		if (!e.pubkeyHex) return [];
		let t = Wt(e.page), n = Gt(e.pageSize), r = Z(e.pubkeyHex);
		return this.db.postHistory.where(x).between(r.lower, r.upper).reverse().filter(Q).offset((t - 1) * n).limit(n).toArray().then((e) => D(this.db, "postHistory").hydrate(e));
	}
	async getLatestVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = q(e.visibleUntil);
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let r = await this.readVisibleRows({
				pubkeyHex: e.pubkeyHex,
				visibleUntil: n,
				walk: "older",
				limit: t
			});
			return this.hydratePostHistoryRows(r);
		});
	}
	async getOlderVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = q(e.visibleUntil);
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let r = await this.readVisibleRows({
				pubkeyHex: e.pubkeyHex,
				visibleUntil: n,
				walk: "older",
				startAfter: e.cursor,
				limit: t
			});
			return this.hydratePostHistoryRows(r);
		});
	}
	async hasOlderVisiblePosts(e) {
		if (!e.pubkeyHex) return !1;
		let t = q(e.visibleUntil), n = this.db.postHistory.where(x).between(Z(e.pubkeyHex).lower, X(e.pubkeyHex, e.cursor), !0, !1), r = n;
		if (t !== null) {
			let i = this.db.postHistory.where("[pubkeyHex+createdAt]").between([e.pubkeyHex, t], [e.pubkeyHex, h.maxKey]), [a, o] = await Promise.all([n.count(), i.count()]);
			if (a === 0 || o === 0) return !1;
			r = o <= a ? i : n;
		}
		return await r.filter((n) => $(n, t) && Jt(n, e.cursor)).first() !== void 0;
	}
	async getNewerVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = q(e.visibleUntil);
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let r = await this.readVisibleRows({
				pubkeyHex: e.pubkeyHex,
				visibleUntil: n,
				walk: "newer",
				startAfter: e.cursor,
				limit: t
			});
			return this.hydratePostHistoryRows(r);
		});
	}
	async getOldestVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = qt(e.query).contiguous ? q(e.visibleUntil) : null, r = e.pubkeyHex;
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			if (n !== null) {
				let e = this.visibleCreatedAtRange(r, n), [i, a] = await Promise.all([this.db.postHistory.where("pubkeyHex").equals(r).count(), e.count()]);
				if (a === 0) return [];
				if (Math.max(0, i - a) < a) {
					let e = await this.readVisibleRows({
						pubkeyHex: r,
						visibleUntil: n,
						walk: "newer",
						limit: t
					});
					return this.hydratePostHistoryRows(e);
				}
				let o = (await e.toArray()).filter(Q).sort(Y).slice(-t);
				return this.hydratePostHistoryRows(o);
			}
			let e = await this.readVisibleRows({
				pubkeyHex: r,
				visibleUntil: null,
				walk: "newer",
				limit: t
			});
			return this.hydratePostHistoryRows(e);
		});
	}
	async getVisibleChunkFromCreatedAt(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = Kt(e.createdAt), r = qt(e.query).contiguous ? q(e.visibleUntil) : null, i = e.pubkeyHex;
		return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
			let e;
			if ((r === null || n >= r) && ([e] = await this.readTimelineRows({
				pubkeyHex: i,
				walk: "older",
				predicate: (e) => $(e, r) && e.createdAt <= n,
				limit: 1,
				createdAtCandidates: {
					range: () => this.db.postHistory.where("[pubkeyHex+createdAt]").between([i, r ?? h.minKey], [i, n], !0, !0),
					filter: Q
				}
			})), !e) {
				let e = await this.readVisibleRows({
					pubkeyHex: i,
					visibleUntil: r,
					walk: "newer",
					limit: t
				});
				return this.hydratePostHistoryRows(e);
			}
			if (t === 1) return this.hydratePostHistoryRows([e]);
			let a = await this.readVisibleRows({
				pubkeyHex: i,
				visibleUntil: r,
				walk: "older",
				startAfter: e,
				limit: t - 1
			});
			return this.hydratePostHistoryRows([e, ...a]);
		});
	}
	async getVisibleChunkAroundEventId(e) {
		if (!e.pubkeyHex) return [];
		let t = J(e.limit), n = Number.isFinite(e.keepAbove) ? Math.min(t - 1, Math.max(0, Math.trunc(e.keepAbove ?? 0))) : 0, r = q(e.visibleUntil), i = Z(e.pubkeyHex);
		return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
			let a = await this.db.postHistory.get(e.eventId);
			if (!a || a.pubkeyHex !== e.pubkeyHex || !$(a, r)) return [];
			let o = X(e.pubkeyHex, a), s = n === 0 ? [] : await this.db.postHistory.where(x).between(o, i.upper, !1, !0).filter((e) => $(e, r)).limit(n).toArray(), c = t - 1 - s.length, l = c === 0 ? [] : await this.db.postHistory.where(x).between(i.lower, o, !0, !1).reverse().filter((e) => $(e, r)).limit(c).toArray(), u = t - 1 - s.length - l.length;
			if (u > 0) {
				let t = s[s.length - 1] ?? a, n = await this.db.postHistory.where(x).between(X(e.pubkeyHex, t), i.upper, !1, !0).filter((e) => $(e, r)).limit(u).toArray();
				s.push(...n);
			}
			return this.hydratePostHistoryRows([
				...s.reverse(),
				a,
				...l
			]);
		});
	}
	async hasPostsBeforeCreatedAt(e, t) {
		return !e || !Number.isFinite(t) ? !1 : await this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, h.minKey], [e, Math.trunc(t)], !0, !1).filter(Q).limit(1).count() > 0;
	}
	async getSparseChunk(e) {
		if (!e.pubkeyHex || !Number.isFinite(e.visibleUntil)) return [];
		let t = J(e.limit), n = Math.trunc(e.visibleUntil);
		if (e.direction !== "latest" && !e.cursor) return [];
		let r = e.pubkeyHex, i = e.cursor, a = (t) => Q(t) && t.createdAt < n && (e.direction === "latest" || e.direction === "older" && !!i && Jt(t, i) || e.direction === "newer" && !!i && Yt(t, i));
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let o = await this.readTimelineRows({
				pubkeyHex: r,
				walk: e.direction === "newer" ? "newer" : "older",
				startAfter: e.direction === "latest" ? null : i,
				predicate: a,
				limit: t,
				createdAtCandidates: {
					range: () => this.db.postHistory.where("[pubkeyHex+createdAt]").between([r, h.minKey], [r, n], !0, !1),
					filter: a
				}
			});
			return this.hydratePostHistoryRows(o);
		});
	}
	async countForPubkey(e) {
		return e ? this.countAuthoredPosts(e, null) : 0;
	}
	async countVisibleForPubkey(e, t) {
		return e ? this.countAuthoredPosts(e, q(t)) : 0;
	}
	async countAuthoredPosts(e, t) {
		let n = this.db.postHistory;
		return this.db.transaction("r", n, async () => {
			let r = t === null ? n.where("pubkeyHex").equals(e) : this.visibleCreatedAtRange(e, t), [i, a, ...o] = await Promise.all([
				r.count(),
				n.count(),
				...M.map((e) => n.where("kind").equals(e).count())
			]);
			return i === 0 ? 0 : o.reduce((e, t) => e + t, 0) === a ? i : r.filter(Q).count();
		});
	}
	async putPostedEvent(e) {
		let t = Ht(e.event, e.attestation);
		if (!t) throw Error("invalid_post_history_raw_event");
		let n = B(t.event), r = e.repostTarget ? n && H(e.repostTarget.event, e.repostTarget.relayHints, n) : null;
		if (e.repostTarget && !r) throw Error("invalid_repost_target");
		if (e.localWriteScope && e.localWriteScope.ownerPubkeyHex !== t.event.pubkey) throw Error("invalid_post_history_owner");
		await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
			await k(this.db, e.localWriteScope);
			let i = await D(this.db, "postHistory").get(t.event.id);
			await D(this.db, "postHistory").put({
				...en({
					...e,
					event: t.event
				}, this.now),
				...R(t.event.kind) && i ? {
					postedAt: i.postedAt,
					fetchedRelays: i.fetchedRelays,
					deletedAt: i.deletedAt,
					deletionEventId: i.deletionEventId
				} : {},
				...r ? { repostTarget: r } : i?.repostTarget && n && H(i.repostTarget.rawEvent, i.repostTarget.relayHints, n) ? { repostTarget: i.repostTarget } : {}
			}), await k(this.db, e.localWriteScope);
		}), U(t.event.pubkey), St({
			pubkeyHex: t.event.pubkey,
			eventId: t.event.id
		});
	}
	async attachRepostTarget(e) {
		let t = !1;
		return await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
			await k(this.db, e.localWriteScope);
			let n = await D(this.db, "postHistory").get(e.outerEventId);
			if (!n || n.pubkeyHex !== e.localWriteScope.ownerPubkeyHex || n.deletedAt !== void 0 || !i(n.rawEvent, n) || !T(n.rawEvent)) return;
			let r = B(n);
			if (!r) return;
			let a = H(e.target, e.relayHints, r);
			if (!a) throw Error("invalid_repost_target");
			n.repostTarget && c(n.repostTarget.rawEvent, a.rawEvent) && W(n.repostTarget.relayHints, a.relayHints) || (await D(this.db, "postHistory").update(n.id, {
				repostTarget: a,
				updatedAt: this.now()
			}), await k(this.db, e.localWriteScope), t = !0);
		}), t && U(e.localWriteScope.ownerPubkeyHex), t;
	}
	async upsertFetchedEvents(e) {
		let t = tn(e.events, this.console).flatMap((e) => {
			let t = Ht(e.event, e.attestation);
			return t ? [{
				...e,
				event: t.event,
				attestation: t.attestation
			}] : (this.console.warn("post_history_invalid_fetched_event", e.event.id), []);
		});
		if (t.length === 0 && !e.relayFetchCoverage && !e.localWriteScope && !e.localBrowsingWrite) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			appliedDeletionCount: 0
		};
		let n = e.fetchedAt ?? this.now(), i = t.map((e) => e.event.id), a = 0, s = 0, l = 0, d = 0, f = /* @__PURE__ */ new Set(), p = new G(this.db, this.now);
		try {
			await this.db.transaction("rw", [
				this.db.events,
				this.db.postHistory,
				this.db.postHistoryDeletionRequests,
				this.db.sensitivePayloads,
				...e.relayFetchCoverage || e.localWriteScope || e.localBrowsingWrite ? Pt(this.db) : []
			], async () => {
				if (await k(this.db, e.localWriteScope), await k(this.db, e.localBrowsingWrite), e.relayFetchCoverage && !await p.isCurrent(e.relayFetchCoverage)) throw new K();
				let m = await D(this.db, "postHistory").bulkGet(i), h = /* @__PURE__ */ new Map(), g = await nn(this.db, i);
				m.forEach((e) => {
					e && h.set(e.eventId, e);
				});
				let _ = [], v = t.map((e) => {
					let t = h.get(e.event.id), i = r.sanitizeExternalRelayUrls([...t?.fetchedRelays ?? [], ...e.relayUrls]), p = !!t && !c(t.rawEvent, e.event), m = !t || !p || !Vt(t.rawEventVerification);
					p && this.console.warn("post_history_raw_event_conflict", e.event.id);
					let v = !m && t ? {
						channelEventId: t.channelEventId,
						channelRelayHints: t.channelRelayHints
					} : o(e.event), ee = r.sanitizeExternalRelayUrls([
						...t?.relayHints ?? [],
						...e.relayUrls,
						...t?.acceptedRelays ?? []
					], { limit: r.EXTERNAL_INPUT_RELAY_LIMIT }), y = {
						id: e.event.id,
						eventId: e.event.id,
						pubkeyHex: t?.pubkeyHex ?? e.event.pubkey,
						kind: !m && t ? t.kind : e.event.kind,
						content: !m && t ? t.content : e.event.content,
						tags: !m && t ? t.tags.map((e) => [...e]) : e.event.tags.map((e) => [...e]),
						createdAt: !m && t ? t.createdAt : e.event.created_at,
						postedAt: t?.postedAt ?? $t(e.event.created_at),
						relayHints: ee,
						acceptedRelays: t?.acceptedRelays ?? [],
						...i.length > 0 ? { fetchedRelays: i } : {},
						media: R(e.event.kind) ? [] : !m && t ? Ut(t.media) : L(e.event),
						rawEvent: !m && t ? t.rawEvent : u(e.event),
						rawEventVerification: !m && t ? t.rawEventVerification : { ...Bt },
						fetchedAt: n,
						lastSeenAt: n,
						...v.channelEventId ? { channelEventId: v.channelEventId } : t?.channelEventId ? { channelEventId: t.channelEventId } : {},
						...v.channelRelayHints ? { channelRelayHints: v.channelRelayHints } : t?.channelRelayHints ? { channelRelayHints: [...t.channelRelayHints] } : {},
						...t?.deletedAt === void 0 ? {} : { deletedAt: t.deletedAt },
						...t?.deletionEventId ? { deletionEventId: t.deletionEventId } : {},
						updatedAt: this.now(),
						...t?.repostTarget && B(e.event) && H(t.repostTarget.rawEvent, t.repostTarget.relayHints, B(e.event)) ? { repostTarget: t.repostTarget } : {},
						schemaVersion: 2
					}, b = !1;
					t ? an(t, y) ? (s += 1, b = !0) : l += 1 : (a += 1, b = !0);
					let te = (g.get(e.event.id) ?? []).flatMap((e) => {
						if (!(et(y.kind) && y.pubkeyHex === e.targetAuthorPubkey && y.pubkeyHex === e.deletionEventPubkey)) return [];
						if (!it(e)) {
							let t = {
								...e,
								targetVerified: !0,
								updatedAt: this.now(),
								schemaVersion: 2
							};
							return _.push(t), [t];
						}
						return [e];
					}).sort(F);
					return y.deletedAt !== void 0 || te.length === 0 ? (b && f.add(y.pubkeyHex), y) : (d += 1, f.add(y.pubkeyHex), {
						...y,
						...I(te[0]),
						updatedAt: this.now()
					});
				});
				if (_.length > 0 && await D(this.db, "postHistoryDeletionRequests").bulkPut(_), await D(this.db, "postHistory").bulkPut(v), e.relayFetchCoverage && (await p.record(e.relayFetchCoverage), !await p.isCurrent(e.relayFetchCoverage))) throw new K();
				e.localBrowsingWrite && await new Rt(this.db, this.now).record(e.localBrowsingWrite), await k(this.db, e.localWriteScope);
			});
		} catch (e) {
			if (e instanceof A) return {
				insertedCount: 0,
				updatedCount: 0,
				unchangedCount: 0,
				appliedDeletionCount: 0,
				applied: !1
			};
			throw e;
		}
		f.forEach(U);
		for (let e of t) P(e.event) && Mt(e.event.id, this.db, this.now).catch(() => {
			this.console.warn("post_history_sensitive_payload_deletion_reconcile_failed", e.event.id);
		});
		return {
			insertedCount: a,
			updatedCount: s,
			unchangedCount: l,
			appliedDeletionCount: d
		};
	}
	async getOldestCreatedAt(e) {
		return e ? (await this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, h.minKey], [e, h.maxKey]).filter(Q).first())?.createdAt ?? null : null;
	}
	async markDeleted(e, t, n = this.now()) {
		let r = null;
		await this.db.transaction("rw", this.db.events, this.db.postHistory, async () => {
			let i = await D(this.db, "postHistory").get(e);
			!i || i.deletedAt === n && i.deletionEventId === t || (await D(this.db, "postHistory").put({
				...i,
				deletedAt: n,
				deletionEventId: t,
				updatedAt: this.now()
			}), r = i.pubkeyHex);
		}), r && U(r);
	}
	async deleteForPubkey(e) {
		e && await this.db.transaction("rw", [
			this.db.events,
			this.db.postHistory,
			...Pt(this.db)
		], async () => (await new G(this.db, this.now).clearForPubkey(e), this.db.postHistory.where("pubkeyHex").equals(e).delete())) > 0 && U(e);
	}
	async deleteLocalHistoryForPubkey(e) {
		if (!e) return;
		let { deletedPostHistoryCount: t, deletedPayloadCount: n } = await It(this.db, e, this.now);
		(t > 0 || n > 0) && U(e);
	}
}();
export { Pe as $, nt as A, qe as B, L as C, tt as D, F as E, Xe as F, Ue as G, Ke as H, Ze as I, Be as J, Re as K, P as L, at as M, I as N, it as O, Je as P, k as Q, Ye as R, ft as S, rt as T, M as U, N as V, He as W, j as X, ze as Y, A as Z, ht as _, Mt as a, me as at, V as b, Ot as c, we as ct, Et as d, ue as dt, O as et, Ct as f, le as ft, z as g, R as h, Nt as i, T as it, ot as j, et as k, U as l, ye as lt, B as m, oe as mt, zt as n, D as nt, jt as o, ve as ot, vt as p, se as pt, Ve as q, Ft as r, be as rt, W as s, Se as st, on as t, Oe as tt, Dt as u, Te as ut, yt as v, dt as w, _t as x, gt as y, Qe as z };

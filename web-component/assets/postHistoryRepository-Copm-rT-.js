import { c as e, d as t, s as n } from "./esm-D0lnBI_d.js";
import { n as r } from "./relayConfigUtils-DCjtcA7g.js";
import { a as i, d as a, i as o, n as s, o as c, s as l, t as u } from "./postHistoryEventUtils-CRavKef0.js";
import { a as d, h as f, m as p, n as m, o as h, p as ee } from "./ehagakiDb-Db6fb6pk.js";
import { i as g, r as _, s as te, t as v } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { d as y, f as b } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { t as ne } from "./localRelayUrl-BJIlpJNU.js";
import { i as re } from "./postMediaCacheUtils-C1o4HXI4.js";
import { n as ie } from "./httpUrlCandidates-Cy5u86dC.js";
var ae = (e) => r.sanitizeExternalRelayUrls(e);
async function x(e, t) {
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
			relayUrls: ae([...n?.relayUrls ?? [], ...e.relayUrls ?? []]),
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
async function oe(e, t, n) {
	if (t.length === 0) return [];
	let r = t, i = r.flatMap((e) => [p(e, n), e.repostTarget?.eventId].filter(Boolean));
	if (i.length === 0) return t;
	let a = new Map((await e.events.bulkGet([...new Set(i)])).flatMap((e) => e ? [[e.id, e]] : []));
	return r.map((e) => {
		let t = a.get(p(e, n));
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
function S(e, t) {
	let n = e[t], r = (n) => oe(e, n, t), i = async (r) => {
		let i = r.map((e) => f(e, t));
		return e.transaction("rw", e.events, n, async () => (await x(e, i.flatMap((e) => e.items)), n.bulkPut(i.map((e) => e.metadata))));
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
			let i = f(r, t);
			return e.transaction("rw", e.events, n, async () => (await x(e, i.items), n.put(i.metadata)));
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
var se = class {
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
		let t = g(e.rawEvent);
		return t ? {
			...e,
			rawEvent: t.event
		} : void 0;
	}
	async save(e, t, n, r) {
		let i = g(e);
		i && n() && await this.db.transaction("rw", this.db.events, async (a) => {
			n() && (await x(this.db, [{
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
async function ce(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of ee) {
		let r = await e[n].toArray();
		for (let e of r) t.add(p(e, n)), e.repostTarget?.eventId && t.add(e.repostTarget.eventId);
	}
	let n = await e.events.toArray(), r = new Map(n.map((e) => [e.id, e])), i = [...t];
	for (; i.length;) {
		let e = r.get(i.pop());
		for (let n of [...e?.relatedEventIds ?? [], ...e?.deletionEventId ? [e.deletionEventId] : []]) t.has(n) || (t.add(n), i.push(n));
	}
	await e.events.bulkDelete(n.filter((e) => !t.has(e.id) && e.deletedAt === void 0).map((e) => e.id));
}
var C = "global";
async function w(e, t) {
	if (!e.isOpen()) return 0;
	let n = (await e.postHistoryWriteGeneration.get(t))?.value;
	return typeof n == "number" && Number.isSafeInteger(n) ? n : 0;
}
async function le(e, t) {
	return t.isActive() && await w(e, t.ownerPubkeyHex) === t.expectedRevision && t.isActive();
}
async function T(e, t) {
	if (t && !await le(e, t)) throw new E();
}
async function ue(e, t, n) {
	let r = await w(e, t);
	await e.postHistoryWriteGeneration.put({
		id: t,
		value: r + 1,
		updatedAt: n
	});
}
function de(e) {
	return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 ? e : 0;
}
async function fe(e) {
	if (!e.isOpen()) return 0;
	let t = d.currentTransaction;
	if (!t || t.db !== e || !t.storeNames.includes("postHistoryChildWriteGeneration")) return pe(e);
	let n = (await e.postHistoryChildWriteGeneration.get(C))?.value;
	return de(n);
}
function pe(e) {
	let t = e.backendDB();
	return t.objectStoreNames.contains("postHistoryChildWriteGeneration") ? new Promise((e, n) => {
		let r = t.transaction("postHistoryChildWriteGeneration", "readonly").objectStore("postHistoryChildWriteGeneration").get(C);
		r.onsuccess = () => e(de(r.result?.value)), r.onerror = () => n(r.error ?? /* @__PURE__ */ Error("child write generation read failed"));
	}) : Promise.resolve(0);
}
async function me(e, t) {
	let n = d.currentTransaction;
	n?.db === e && n.storeNames.includes("postHistoryChildWriteGeneration") ? await he(e, t) : await e.transaction("rw", e.postHistoryChildWriteGeneration, async () => {
		await he(e, t);
	});
}
async function he(e, t) {
	let n = await fe(e);
	await e.postHistoryChildWriteGeneration.put({
		id: C,
		value: n + 1,
		updatedAt: t
	});
}
var E = class extends Error {
	constructor() {
		super("Post history operation is no longer active");
	}
};
function ge(e, t) {
	return e.length === t.length && e.every((e, n) => e.since === t[n]?.since && e.until === t[n]?.until);
}
function D(e) {
	let t = e.filter((e) => e && Number.isSafeInteger(e.since) && Number.isSafeInteger(e.until) && e.since >= 0 && e.until >= e.since && e.until < 2 ** 53 - 1).map((e) => ({ ...e })).sort((e, t) => e.since - t.since || e.until - t.until), n = [];
	for (let e of t) {
		let t = n.at(-1);
		t && e.since <= t.until + 1 ? t.until = Math.max(t.until, e.until) : n.push(e);
	}
	return n;
}
function _e(e, t) {
	let n = new Set(t);
	if (!n.size) return [];
	let r = /* @__PURE__ */ new Map();
	for (let t of n) {
		let n = D(e.filter((e) => e.relayUrl === t).flatMap((e) => e.ranges));
		for (let { since: e, until: t } of n) r.set(e, (r.get(e) ?? 0) + 1), r.set(t + 1, (r.get(t + 1) ?? 0) - 1);
	}
	let i = Math.ceil(n.size / 2), a = [], o = 0, s = null;
	for (let [e, t] of [...r].sort(([e], [t]) => e - t)) o += t, o >= i && s === null && (s = e), o < i && s !== null && (a.push({
		since: s,
		until: e - 1
	}), s = null);
	return D(a);
}
function ve(e, t) {
	return D(e).find((e) => e.since <= t && e.until >= t)?.since ?? t;
}
function ye(e) {
	if (e.cancelled) return [];
	let t = e.since ?? e.oldestCreatedAt;
	return t == null ? [] : e.outcomes.flatMap((n) => {
		if (!n.eoseReceived || !n.verificationDrained || n.termination !== "eose" || n.saturated && n.oldestCreatedAt === null) return [];
		let r = D([{
			since: n.saturated ? Math.max(t, n.oldestCreatedAt + 1) : t,
			until: e.until
		}]);
		return r.length ? [{
			relayUrl: n.relayUrl,
			ranges: r
		}] : [];
	});
}
var O = [
	1,
	6,
	16,
	42,
	1111
], be = O.join(",");
function xe(e) {
	return O.includes(e);
}
var Se = 1111;
function Ce(e) {
	return e === 6 || e === 7 || e === 16 || e === 9735;
}
function we(e) {
	return e.channel ? 42 : e.hasReply ? e.replyKind === 1 ? 1 : Ce(e.replyKind) || e.replyKind === 1111 ? Se : null : 1;
}
function Te(e, t = "") {
	let n = r.sanitizeExternalRelayUrls(t ? [t] : [], { limit: 1 })[0] ?? "";
	if (Ce(e.kind)) {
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
function k(t) {
	try {
		if (!l(t)) return !1;
		let r = s(t);
		return n(r) && e(r);
	} catch {
		return !1;
	}
}
var Ee = [
	1,
	42,
	1111
];
function A(e) {
	if (!Ee.includes(e.kind) || e.content !== "" || !e.tags.some((e) => e[0] === "content-warning")) return null;
	let n = e.tags.filter((e) => e[0] === "c");
	if (n.length !== 1) return null;
	let r = n[0];
	return !t(r[1]) || r.length > 3 ? null : {
		eventId: r[1],
		relayHint: r[2] || null
	};
}
function De(e) {
	return A(e) !== null && k(e);
}
function Oe(e, t, n, r) {
	return {
		kind: 36,
		pubkey: n,
		created_at: r,
		content: t,
		tags: [["k", String(e)]]
	};
}
function ke(e, t, n) {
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
function j(e, t, n = A(e)?.eventId) {
	if (!n || !De(e) || !t || t.id !== n || t.kind !== 36 || t.pubkey !== e.pubkey || !k(t)) return !1;
	let r = t.tags.filter((e) => e[0] === "k");
	return r.length === 1 && r[0].length >= 2 && r[0][1] === String(e.kind);
}
var Ae = /* @__PURE__ */ new Set([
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
function je(e) {
	return Ae.has(e);
}
function Me(e) {
	if (!e || e.kind !== 5) return [];
	let t = e.tags.filter((e) => e[0] === "e" && typeof e[1] == "string" && e[1].length > 0).map((e) => e[1]);
	return Array.from(new Set(t));
}
function M(e, t) {
	return !e || !t || e.kind !== 5 || e.pubkey !== t.pubkey ? !1 : Me(e).includes(t.id);
}
function Ne(e, t, n) {
	return `${e}:${t}:${n}`;
}
function Pe(e) {
	return e.targetVerified !== !1;
}
function N(e, t) {
	return e.deletedAt - t.deletedAt || e.deletionEventId.localeCompare(t.deletionEventId);
}
function P(e) {
	return {
		deletedAt: e.deletedAt * 1e3,
		deletionEventId: e.deletionEventId
	};
}
function Fe(e, t = Date.now) {
	let { deletionEvent: n } = e;
	return {
		id: Ne(n.pubkey, e.targetEventId, n.id),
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
function Ie(e, t = Date.now) {
	let { deletionEvent: n, targetEvent: r } = e;
	return !n.id || !M(n, r) ? null : Fe({
		deletionEvent: n,
		targetEventId: r.id,
		targetVerified: !0,
		relayUrls: e.relayUrls,
		fetchedAt: e.fetchedAt
	}, t);
}
function Le(e) {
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
		uploadProtocol: Re(t.get("uploadProtocol"))
	};
}
function Re(e) {
	return e === "blossom" || e === "nip96" || e === "custom-http" ? e : void 0;
}
function ze(e) {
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
	if (t.endsWith(".mp3")) return "audio/mpeg";
	if (t.endsWith(".m4a")) return "audio/mp4";
	if (t.endsWith(".aac")) return "audio/aac";
	if (t.endsWith(".ogg") || t.endsWith(".oga") || t.endsWith(".opus")) return "audio/ogg";
	if (t.endsWith(".wav")) return "audio/wav";
	if (t.endsWith(".flac")) return "audio/flac";
	if (t.endsWith(".weba")) return "audio/webm";
}
function Be(e, t) {
	return ie(e).filter((e) => e.isValidHttpUrl).map((e) => e.displayText).map((e) => re(e)).filter((e) => e.length > 0).filter((e) => !t.has(e) && /\.(jpe?g|png|webp|gif|avif|mp4|webm|mov|mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)(?:$|[?#])/i.test(e)).map((e) => ({
		url: e,
		mimeType: ze(e)
	}));
}
function Ve(e, t) {
	if (!e.toLowerCase().includes(".avif")) return t;
	let n = new Set(t.map((e) => re(e.url))), r = Be(e, n).filter((e) => e.mimeType !== "image/avif" || n.has(e.url) ? !1 : (n.add(e.url), !0));
	return r.length ? [...t, ...r] : t;
}
function F(e) {
	let t = e.tags.filter((e) => e[0] === "imeta").map(Le).filter((e) => e !== null), n = new Set(t.map((e) => e.url));
	return t.push(...Be(e.content, n)), t;
}
function I(e) {
	return e === 6 || e === 16;
}
var He = [
	1,
	6,
	7,
	16,
	42,
	1111
];
function L(e) {
	return He.includes(e);
}
function R(e, t, n = He) {
	return e === 6 ? t === 1 ? "supported" : "outer-target-kind-mismatch" : t === 1 ? "outer-target-kind-mismatch" : n.includes(t) ? "supported" : "unsupported-target-kind";
}
function z(e) {
	let n = {
		status: "invalid-reference",
		reference: null
	};
	if (!I(e.kind)) return n;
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
	return z(e).reference;
}
function V(e, t) {
	return _(e, t);
}
function Ue(e, t, n) {
	let r = z(e), i = r.reference, a = {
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
		let e = R(i.outerKind, t.event.kind, n);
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
function We(e, t) {
	let n = V(e, t);
	return n && R(t.outerKind, n.event.kind) === "supported" ? n : null;
}
function H(e, t = [], n) {
	let i = n ? We(e, n) : V(e);
	return !i || !L(i.event.kind) ? null : {
		rawEvent: s(i.event),
		rawEventVerification: {
			status: "valid",
			ruleVersion: 1
		},
		relayHints: r.sanitizeExternalRelayUrls(t)
	};
}
function Ge(e, t, n, i, a) {
	let o = V(e), s = r.sanitizeExternalRelayUrls([n])[0];
	if (!o || !L(o.event.kind) || !s) throw Error("invalid_repost_target");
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
function Ke(e, t = []) {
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
		media: F(e),
		...o(e),
		rawEvent: e,
		updatedAt: 0,
		schemaVersion: 2
	};
}
var qe = /* @__PURE__ */ new Map();
function Je(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function Ye(e) {
	let t = Je(e.pubkeyHex);
	t && e.eventId && qe.set(t, {
		pubkeyHex: t,
		eventId: e.eventId,
		requestedAt: e.requestedAt ?? Date.now()
	});
}
function Xe(e) {
	let t = Je(e);
	if (!t) return null;
	let n = qe.get(t) ?? null;
	return qe.delete(t), n;
}
var Ze = /* @__PURE__ */ new Map(), Qe = 0;
function $e(e) {
	return Ze.get(e) ?? 0;
}
function U(e) {
	Ze.set(e, $e(e) + 1);
}
function et() {
	return Qe;
}
function tt() {
	Qe += 1;
}
var nt = "postHistoryRelayCoverage:", W = class {
	db;
	now;
	constructor(e = m, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		let n = (await this.db.postHistoryExternalCoverage.get(rt(e, t)))?.value;
		return {
			schemaVersion: 1,
			ownerPubkeyHex: e,
			kindsKey: t,
			relays: (n?.schemaVersion === 1 && n.ownerPubkeyHex === e && n.kindsKey === t && Array.isArray(n.relays) ? n.relays : []).flatMap((e) => {
				let t = r.sanitizeExternalRelayUrls([e?.relayUrl])[0];
				return t && Array.isArray(e.ranges) ? [{
					relayUrl: t,
					ranges: D(e.ranges)
				}] : [];
			})
		};
	}
	async getLocalRevision(e) {
		return w(this.db, e);
	}
	async isCurrent(e) {
		return le(this.db, e);
	}
	async record(e) {
		if (!await this.isCurrent(e)) throw new G();
		let t = await this.get(e.ownerPubkeyHex, e.kindsKey), n = /* @__PURE__ */ new Map();
		for (let i of [...t.relays, ...e.relays]) {
			let e = r.sanitizeExternalRelayUrls([i.relayUrl])[0];
			e && n.set(e, [...n.get(e) ?? [], ...i.ranges]);
		}
		let i = {
			...t,
			relays: [...n].map(([e, t]) => ({
				relayUrl: e,
				ranges: D(t)
			})).sort((e, t) => e.relayUrl.localeCompare(t.relayUrl))
		};
		if (!e.isActive()) throw new G();
		JSON.stringify(t) !== JSON.stringify(i) && await this.db.postHistoryExternalCoverage.put({
			id: rt(e.ownerPubkeyHex, e.kindsKey),
			ownerPubkeyHex: e.ownerPubkeyHex,
			value: i,
			updatedAt: this.now()
		});
	}
	async clearForPubkey(e) {
		await this.db.postHistoryExternalCoverage.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryCitrineRanges.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryLocalBrowsingRanges.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryLocalResumeCursor.where("ownerPubkeyHex").equals(e).delete(), await this.db.postHistoryJumpAnchors.delete(e), await ue(this.db, e, this.now());
	}
};
function rt(e, t) {
	return `${nt}${e}:${t}`;
}
var G = class extends E {}, it = new W();
async function at(e, t = m, n = Date.now) {
	let r = await S(t, "postHistory").get(e);
	if (!r || !i(r.rawEvent, r)) return !1;
	let a = r.rawEvent, o = A(a);
	if (!o || !k(a)) return !1;
	let s = await S(t, "sensitivePayloads").get(o.eventId);
	if (!s || s.deletedAt !== void 0 || s.pubkeyHex !== a.pubkey || !j(a, s.rawEvent, o.eventId)) return !1;
	let c = !1;
	return await t.transaction("rw", t.events, t.postHistory, t.sensitivePayloads, t.postHistoryDeletionRequests, async () => {
		let r = await S(t, "postHistory").get(e), a = await S(t, "sensitivePayloads").get(o.eventId);
		if (!r || !i(r.rawEvent, r) || !k(r.rawEvent) || !a || a.deletedAt !== void 0 || a.pubkeyHex !== r.pubkeyHex || !j(r.rawEvent, a.rawEvent, o.eventId)) return;
		let s = (await t.postHistoryDeletionRequests.where("targetEventId").equals(o.eventId).toArray().then((e) => S(t, "postHistoryDeletionRequests").hydrate(e))).filter((e) => {
			if (e.targetAuthorPubkey !== r.pubkeyHex || e.deletionEventPubkey !== r.pubkeyHex || e.rawEventVerification?.status !== "valid" || e.rawEventVerification.ruleVersion !== 1) return !1;
			let t = e.rawEvent;
			return k(t) && M(t, {
				id: a.id,
				pubkey: a.pubkeyHex
			});
		}).sort(N);
		if (s.length === 0) return;
		let l = s[0];
		for (let e of s) e.targetVerified !== !0 && await S(t, "postHistoryDeletionRequests").put({
			...e,
			targetVerified: !0,
			updatedAt: n(),
			schemaVersion: 2
		});
		await S(t, "sensitivePayloads").put({
			...a,
			...P(l),
			updatedAt: n()
		}), c = !0;
	}), c && U(a.pubkey), c;
}
async function ot(e, t = m, n = Date.now) {
	let r = await S(t, "sensitivePayloads").get(e);
	if (!r || r.deletedAt !== void 0) return;
	let a = await t.postHistoryDeletionRequests.where("targetEventId").equals(e).toArray().then((e) => S(t, "postHistoryDeletionRequests").hydrate(e)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
	for (let t of a) {
		if (t.rawEventVerification?.status !== "valid" || t.rawEventVerification.ruleVersion !== 1) continue;
		let n = t.rawEvent;
		if (k(n) && n.kind === 5) {
			s.add(n.pubkey);
			for (let t of n.tags) t[0] === "e" && t[1] && t[1] !== e && o.add(t[1]);
		}
	}
	for (let n of s) {
		let r = await t.postHistory.where("pubkeyHex").equals(n).toArray().then((e) => S(t, "postHistory").hydrate(e));
		for (let t of r) i(t.rawEvent, t) && A(t.rawEvent)?.eventId === e && o.add(t.eventId);
	}
	for (let e of o) await at(e, t, n);
}
function st(e) {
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
function ct(e) {
	return [
		e.postHistoryExternalCoverage,
		e.postHistoryCitrineRanges,
		e.postHistoryLocalBrowsingRanges,
		e.postHistoryLocalResumeCursor,
		e.postHistoryWriteGeneration
	];
}
async function lt(e, t, n) {
	let r = 0, i = 0;
	return await e.transaction("rw", [
		e.postHistory,
		e.events,
		e.notifications,
		e.postHistoryDeletionRequests,
		e.postHistoryChildInteractions,
		e.sensitivePayloads,
		...st(e)
	], async () => {
		await new W(e, n).clearForPubkey(t), await me(e, n()), i = await e.sensitivePayloads.where("pubkeyHex").equals(t).delete();
		let a = (await e.postHistory.where("pubkeyHex").equals(t).primaryKeys()).map(String);
		a.length > 0 && await e.postHistoryChildInteractions.where("parentEventId").anyOf(a).delete(), r = await e.postHistory.where("pubkeyHex").equals(t).delete(), await ce(e);
	}), {
		deletedPostHistoryCount: r,
		deletedPayloadCount: i
	};
}
var ut = "postHistoryLocalBrowsingRanges:", dt = class {
	db;
	now;
	constructor(e = m, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t, n) {
		let r = ne(n) ?? "", i = await w(this.db, e), a = {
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
			browsingRanges: D(Array.isArray(l.browsingRanges) ? l.browsingRanges : []),
			resumeHint: typeof u == "number" && Number.isSafeInteger(u) && u >= 0 ? { nextUntil: u } : null
		};
	}
	async record(e) {
		await T(this.db, e);
		let t = ne(e.localRelayUrl);
		if (!t) throw Error("Invalid local browsing URL");
		let n = await this.get(e.ownerPubkeyHex, e.kindsKey, t), r = e.resumeHint?.nextUntil, i = n.resumeHint;
		typeof r == "number" && Number.isSafeInteger(r) && r >= 0 && (!e.initializeResumeHintOnly || !i) && (i = { nextUntil: i ? Math.min(i.nextUntil, r) : r });
		let a = {
			...n,
			browsingRanges: D([...n.browsingRanges, ...e.browsingRanges]),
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
		await T(this.db, e);
	}
	key(e, t, n) {
		return `${ut}${e}:${t}:${encodeURIComponent(n)}`;
	}
}, ft = new dt(), pt = {
	status: "valid",
	ruleVersion: 1
};
function mt(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function ht(e, t) {
	return te(e, t) ? {
		event: e,
		attestation: t
	} : g(e);
}
function gt(e) {
	return e.map((e) => ({ ...e }));
}
function _t(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 1;
}
function vt(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 50;
}
function K(e) {
	return Number.isFinite(e) ? Math.trunc(e ?? 0) : null;
}
function q(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 50;
}
function yt(e) {
	return Number.isFinite(e) ? Math.trunc(e) : 0;
}
function bt(e) {
	return { contiguous: e?.contiguous !== !1 };
}
function J(e, t) {
	return e.postedAt === t.postedAt ? e.createdAt === t.createdAt ? h(t.eventId, e.eventId) : t.createdAt - e.createdAt : t.postedAt - e.postedAt;
}
function Y(e, t) {
	return J(e, t) > 0;
}
function xt(e, t) {
	return J(e, t) < 0;
}
function St(e) {
	return e.sort(J);
}
var Ct = 16;
async function wt(e, t, n, r = Ct) {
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
		upper: [e, d.maxKey]
	};
}
function Q(e) {
	return xe(e.kind);
}
function $(e, t) {
	return Q(e) && (t === null || e.createdAt >= t);
}
function Tt(e) {
	return Math.max(0, e * 1e3);
}
function Et(e, t) {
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
		media: I(i.kind) ? [] : F(i),
		rawEvent: u(i),
		rawEventVerification: { ...pt },
		...c.channelEventId ? { channelEventId: c.channelEventId } : {},
		...c.channelRelayHints ? { channelRelayHints: c.channelRelayHints } : {},
		updatedAt: n,
		schemaVersion: 2
	};
}
function Dt(e, t) {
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
async function Ot(e, t) {
	if (t.length === 0) return /* @__PURE__ */ new Map();
	let n = await e.postHistoryDeletionRequests.where("targetEventId").anyOf(t).toArray().then((t) => S(e, "postHistoryDeletionRequests").hydrate(t)), r = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = r.get(e.targetEventId);
		t ? t.push(e) : r.set(e.targetEventId, [e]);
	}
	return r;
}
function kt(e, t) {
	return e.length === t.length && e.every((e, n) => {
		let r = t[n];
		return e.url === r.url && e.mimeType === r.mimeType && e.alt === r.alt && e.blurhash === r.blurhash && e.dim === r.dim && e.size === r.size && e.uploadProtocol === r.uploadProtocol;
	});
}
function At(e, t) {
	return e.kind !== t.kind || e.content !== t.content || e.createdAt !== t.createdAt || e.postedAt !== t.postedAt || e.deletedAt !== t.deletedAt || e.deletionEventId !== t.deletionEventId || e.channelEventId !== t.channelEventId || !c(e.rawEvent, t.rawEvent) || e.rawEventVerification?.status !== t.rawEventVerification?.status || e.rawEventVerification?.ruleVersion !== t.rawEventVerification?.ruleVersion || !v(e.relayHints, t.relayHints) || !v(e.acceptedRelays, t.acceptedRelays) || !v(e.fetchedRelays, t.fetchedRelays) || !v(e.channelRelayHints, t.channelRelayHints) || !kt(e.media, t.media) || e.tags.length !== t.tags.length || e.tags.some((e, n) => !v(e, t.tags[n]));
}
var jt = new class {
	db;
	now;
	console;
	constructor(e = m, t = Date.now, n = globalThis.console === void 0 ? {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	} : globalThis.console) {
		this.db = e, this.now = t, this.console = n;
	}
	hydratePostHistoryRows(e) {
		return e.length === 0 ? Promise.resolve([]) : S(this.db, "postHistory").hydrate(e);
	}
	visibleCreatedAtRange(e, t) {
		return this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, t], [e, d.maxKey]);
	}
	async readTimelineRows(e) {
		let { pubkeyHex: t, walk: n, predicate: r, limit: i } = e, a = Z(t), o = () => this.db.postHistory.where(b), s = e.startAfter ? X(t, e.startAfter) : null, c = (e) => n === "older" ? e : e.reverse(), { rows: l, budgetExceeded: u, lastVisited: d } = await wt(n === "older" ? o().between(a.lower, s ?? a.upper, !0, !1).reverse() : o().between(s ?? a.lower, a.upper, !1, !0), r, i);
		if (!u || !d) return c(l);
		let f = X(t, d), p = n === "older" ? o().between(a.lower, f, !0, !1) : o().between(f, a.upper, !1, !0);
		if (e.createdAtCandidates) {
			let t = e.createdAtCandidates, r = t.range(), [a, o] = await Promise.all([p.count(), r.count()]);
			if (a === 0 || o === 0) return c(l);
			if (o <= a) {
				let e = (await r.toArray()).filter(t.filter).sort(J);
				return n === "older" ? e.slice(0, i) : e.slice(-i);
			}
		}
		let m = i - l.length;
		if (m <= 0) return c(l);
		let h = await (n === "older" ? p.reverse() : p).filter(r).limit(m).toArray();
		return c([...l, ...h]);
	}
	readVisibleRows(e) {
		let { pubkeyHex: t, visibleUntil: n, walk: r, startAfter: i, limit: a } = e, o = (e) => !i || (r === "older" ? Y(e, i) : xt(e, i));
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
			let t = await S(this.db, "postHistory").get(e);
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
		let { events: n, eventStoreMigration: r, postHistory: i } = this.db, [a, o] = await this.db.transaction("r", [n, r], () => Promise.all([r.get(y), n.get(t)]));
		if (a?.done === !0 && !o) return null;
		let s = await i.where("pubkeyHex").equals(e).filter((e) => {
			let n = e.repostTarget;
			return I(e.kind) && (n?.eventId ?? n?.rawEvent?.id) === t;
		}).first();
		if (!s) return null;
		let [c] = await S(this.db, "postHistory").hydrate([s]);
		return c.repostTarget ?? null;
	}
	async getByEventIdsForPubkey(e) {
		if (!e.pubkeyHex || e.eventIds.length === 0) return [];
		let t = Array.from(new Set(e.eventIds.filter((e) => !!e)));
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => (await S(this.db, "postHistory").bulkGet(t)).filter((t) => !!t && Q(t) && t.pubkeyHex === e.pubkeyHex));
	}
	async getExistingEventIdsForPubkey(e) {
		if (!e.pubkeyHex || e.eventIds.length === 0) return [];
		let t = Array.from(new Set(e.eventIds.filter((e) => !!e)));
		return (await this.db.postHistory.bulkGet(t)).filter((t) => !!t && Q(t) && t.pubkeyHex === e.pubkeyHex).map((e) => e.eventId);
	}
	async getAll(e) {
		return e.pubkeyHex ? St((await this.db.postHistory.where("[pubkeyHex+postedAt]").between([e.pubkeyHex, d.minKey], [e.pubkeyHex, d.maxKey]).reverse().toArray().then((e) => S(this.db, "postHistory").hydrate(e))).filter(Q)) : [];
	}
	async getSearchScanChunk(e) {
		if (!e.pubkeyHex) return {
			items: [],
			nextCursor: null,
			hasMore: !1
		};
		let t = q(e.limit), n = Z(e.pubkeyHex), r = e.cursor ? X(e.pubkeyHex, e.cursor) : n.upper, { items: i, last: a, rowCount: o } = await this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let i = await this.db.postHistory.where(b).between(n.lower, r, !0, !e.cursor).reverse().limit(t).toArray(), a = i.filter(Q);
			return {
				items: a.length > 0 ? await S(this.db, "postHistory").hydrate(a) : [],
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
		let t = _t(e.page), n = vt(e.pageSize), r = Z(e.pubkeyHex);
		return this.db.postHistory.where(b).between(r.lower, r.upper).reverse().filter(Q).offset((t - 1) * n).limit(n).toArray().then((e) => S(this.db, "postHistory").hydrate(e));
	}
	async getLatestVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = q(e.limit), n = K(e.visibleUntil);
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
		let t = q(e.limit), n = K(e.visibleUntil);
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
		let t = K(e.visibleUntil), n = this.db.postHistory.where(b).between(Z(e.pubkeyHex).lower, X(e.pubkeyHex, e.cursor), !0, !1), r = n;
		if (t !== null) {
			let i = this.db.postHistory.where("[pubkeyHex+createdAt]").between([e.pubkeyHex, t], [e.pubkeyHex, d.maxKey]), [a, o] = await Promise.all([n.count(), i.count()]);
			if (a === 0 || o === 0) return !1;
			r = o <= a ? i : n;
		}
		return await r.filter((n) => $(n, t) && Y(n, e.cursor)).first() !== void 0;
	}
	async getNewerVisibleChunk(e) {
		if (!e.pubkeyHex) return [];
		let t = q(e.limit), n = K(e.visibleUntil);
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
		let t = q(e.limit), n = bt(e.query).contiguous ? K(e.visibleUntil) : null, r = e.pubkeyHex;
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
				let o = (await e.toArray()).filter(Q).sort(J).slice(-t);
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
		let t = q(e.limit), n = yt(e.createdAt), r = bt(e.query).contiguous ? K(e.visibleUntil) : null, i = e.pubkeyHex;
		return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
			let e;
			if ((r === null || n >= r) && ([e] = await this.readTimelineRows({
				pubkeyHex: i,
				walk: "older",
				predicate: (e) => $(e, r) && e.createdAt <= n,
				limit: 1,
				createdAtCandidates: {
					range: () => this.db.postHistory.where("[pubkeyHex+createdAt]").between([i, r ?? d.minKey], [i, n], !0, !0),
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
		let t = q(e.limit), n = Number.isFinite(e.keepAbove) ? Math.min(t - 1, Math.max(0, Math.trunc(e.keepAbove ?? 0))) : 0, r = K(e.visibleUntil), i = Z(e.pubkeyHex);
		return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
			let a = await this.db.postHistory.get(e.eventId);
			if (!a || a.pubkeyHex !== e.pubkeyHex || !$(a, r)) return [];
			let o = X(e.pubkeyHex, a), s = n === 0 ? [] : await this.db.postHistory.where(b).between(o, i.upper, !1, !0).filter((e) => $(e, r)).limit(n).toArray(), c = t - 1 - s.length, l = c === 0 ? [] : await this.db.postHistory.where(b).between(i.lower, o, !0, !1).reverse().filter((e) => $(e, r)).limit(c).toArray(), u = t - 1 - s.length - l.length;
			if (u > 0) {
				let t = s[s.length - 1] ?? a, n = await this.db.postHistory.where(b).between(X(e.pubkeyHex, t), i.upper, !1, !0).filter((e) => $(e, r)).limit(u).toArray();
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
		return !e || !Number.isFinite(t) ? !1 : await this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, d.minKey], [e, Math.trunc(t)], !0, !1).filter(Q).limit(1).count() > 0;
	}
	async getSparseChunk(e) {
		if (!e.pubkeyHex || !Number.isFinite(e.visibleUntil)) return [];
		let t = q(e.limit), n = Math.trunc(e.visibleUntil);
		if (e.direction !== "latest" && !e.cursor) return [];
		let r = e.pubkeyHex, i = e.cursor, a = (t) => Q(t) && t.createdAt < n && (e.direction === "latest" || e.direction === "older" && !!i && Y(t, i) || e.direction === "newer" && !!i && xt(t, i));
		return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
			let o = await this.readTimelineRows({
				pubkeyHex: r,
				walk: e.direction === "newer" ? "newer" : "older",
				startAfter: e.direction === "latest" ? null : i,
				predicate: a,
				limit: t,
				createdAtCandidates: {
					range: () => this.db.postHistory.where("[pubkeyHex+createdAt]").between([r, d.minKey], [r, n], !0, !1),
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
		return e ? this.countAuthoredPosts(e, K(t)) : 0;
	}
	async countAuthoredPosts(e, t) {
		let n = this.db.postHistory;
		return this.db.transaction("r", n, async () => {
			let r = t === null ? n.where("pubkeyHex").equals(e) : this.visibleCreatedAtRange(e, t), [i, a, ...o] = await Promise.all([
				r.count(),
				n.count(),
				...O.map((e) => n.where("kind").equals(e).count())
			]);
			return i === 0 ? 0 : o.reduce((e, t) => e + t, 0) === a ? i : r.filter(Q).count();
		});
	}
	async putPostedEvent(e) {
		let t = ht(e.event, e.attestation);
		if (!t) throw Error("invalid_post_history_raw_event");
		let n = B(t.event), r = e.repostTarget ? n && H(e.repostTarget.event, e.repostTarget.relayHints, n) : null;
		if (e.repostTarget && !r) throw Error("invalid_repost_target");
		if (e.localWriteScope && e.localWriteScope.ownerPubkeyHex !== t.event.pubkey) throw Error("invalid_post_history_owner");
		await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
			await T(this.db, e.localWriteScope);
			let i = await S(this.db, "postHistory").get(t.event.id);
			await S(this.db, "postHistory").put({
				...Et({
					...e,
					event: t.event
				}, this.now),
				...I(t.event.kind) && i ? {
					postedAt: i.postedAt,
					fetchedRelays: i.fetchedRelays,
					deletedAt: i.deletedAt,
					deletionEventId: i.deletionEventId
				} : {},
				...r ? { repostTarget: r } : i?.repostTarget && n && H(i.repostTarget.rawEvent, i.repostTarget.relayHints, n) ? { repostTarget: i.repostTarget } : {}
			}), await T(this.db, e.localWriteScope);
		}), U(t.event.pubkey), Ye({
			pubkeyHex: t.event.pubkey,
			eventId: t.event.id
		});
	}
	async attachRepostTarget(e) {
		let t = !1;
		return await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
			await T(this.db, e.localWriteScope);
			let n = await S(this.db, "postHistory").get(e.outerEventId);
			if (!n || n.pubkeyHex !== e.localWriteScope.ownerPubkeyHex || n.deletedAt !== void 0 || !i(n.rawEvent, n) || !g(n.rawEvent)) return;
			let r = B(n);
			if (!r) return;
			let a = H(e.target, e.relayHints, r);
			if (!a) throw Error("invalid_repost_target");
			n.repostTarget && c(n.repostTarget.rawEvent, a.rawEvent) && v(n.repostTarget.relayHints, a.relayHints) || (await S(this.db, "postHistory").update(n.id, {
				repostTarget: a,
				updatedAt: this.now()
			}), await T(this.db, e.localWriteScope), t = !0);
		}), t && U(e.localWriteScope.ownerPubkeyHex), t;
	}
	async upsertFetchedEvents(e) {
		let t = Dt(e.events, this.console).flatMap((e) => {
			let t = ht(e.event, e.attestation);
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
		let n = e.fetchedAt ?? this.now(), i = t.map((e) => e.event.id), a = 0, s = 0, l = 0, d = 0, f = /* @__PURE__ */ new Set(), p = new W(this.db, this.now);
		try {
			await this.db.transaction("rw", [
				this.db.events,
				this.db.postHistory,
				this.db.postHistoryDeletionRequests,
				this.db.sensitivePayloads,
				...e.relayFetchCoverage || e.localWriteScope || e.localBrowsingWrite ? st(this.db) : []
			], async () => {
				if (await T(this.db, e.localWriteScope), await T(this.db, e.localBrowsingWrite), e.relayFetchCoverage && !await p.isCurrent(e.relayFetchCoverage)) throw new G();
				let m = await S(this.db, "postHistory").bulkGet(i), h = /* @__PURE__ */ new Map(), ee = await Ot(this.db, i);
				m.forEach((e) => {
					e && h.set(e.eventId, e);
				});
				let g = [], _ = t.map((e) => {
					let t = h.get(e.event.id), i = r.sanitizeExternalRelayUrls([...t?.fetchedRelays ?? [], ...e.relayUrls]), p = !!t && !c(t.rawEvent, e.event), m = !t || !p || !mt(t.rawEventVerification);
					p && this.console.warn("post_history_raw_event_conflict", e.event.id);
					let _ = !m && t ? {
						channelEventId: t.channelEventId,
						channelRelayHints: t.channelRelayHints
					} : o(e.event), te = r.sanitizeExternalRelayUrls([
						...t?.relayHints ?? [],
						...e.relayUrls,
						...t?.acceptedRelays ?? []
					], { limit: r.EXTERNAL_INPUT_RELAY_LIMIT }), v = {
						id: e.event.id,
						eventId: e.event.id,
						pubkeyHex: t?.pubkeyHex ?? e.event.pubkey,
						kind: !m && t ? t.kind : e.event.kind,
						content: !m && t ? t.content : e.event.content,
						tags: !m && t ? t.tags.map((e) => [...e]) : e.event.tags.map((e) => [...e]),
						createdAt: !m && t ? t.createdAt : e.event.created_at,
						postedAt: t?.postedAt ?? Tt(e.event.created_at),
						relayHints: te,
						acceptedRelays: t?.acceptedRelays ?? [],
						...i.length > 0 ? { fetchedRelays: i } : {},
						media: I(e.event.kind) ? [] : !m && t ? gt(t.media) : F(e.event),
						rawEvent: !m && t ? t.rawEvent : u(e.event),
						rawEventVerification: !m && t ? t.rawEventVerification : { ...pt },
						fetchedAt: n,
						lastSeenAt: n,
						..._.channelEventId ? { channelEventId: _.channelEventId } : t?.channelEventId ? { channelEventId: t.channelEventId } : {},
						..._.channelRelayHints ? { channelRelayHints: _.channelRelayHints } : t?.channelRelayHints ? { channelRelayHints: [...t.channelRelayHints] } : {},
						...t?.deletedAt === void 0 ? {} : { deletedAt: t.deletedAt },
						...t?.deletionEventId ? { deletionEventId: t.deletionEventId } : {},
						updatedAt: this.now(),
						...t?.repostTarget && B(e.event) && H(t.repostTarget.rawEvent, t.repostTarget.relayHints, B(e.event)) ? { repostTarget: t.repostTarget } : {},
						schemaVersion: 2
					}, y = !1;
					t ? At(t, v) ? (s += 1, y = !0) : l += 1 : (a += 1, y = !0);
					let b = (ee.get(e.event.id) ?? []).flatMap((e) => {
						if (!(je(v.kind) && v.pubkeyHex === e.targetAuthorPubkey && v.pubkeyHex === e.deletionEventPubkey)) return [];
						if (!Pe(e)) {
							let t = {
								...e,
								targetVerified: !0,
								updatedAt: this.now(),
								schemaVersion: 2
							};
							return g.push(t), [t];
						}
						return [e];
					}).sort(N);
					return v.deletedAt !== void 0 || b.length === 0 ? (y && f.add(v.pubkeyHex), v) : (d += 1, f.add(v.pubkeyHex), {
						...v,
						...P(b[0]),
						updatedAt: this.now()
					});
				});
				if (g.length > 0 && await S(this.db, "postHistoryDeletionRequests").bulkPut(g), await S(this.db, "postHistory").bulkPut(_), e.relayFetchCoverage && (await p.record(e.relayFetchCoverage), !await p.isCurrent(e.relayFetchCoverage))) throw new G();
				e.localBrowsingWrite && await new dt(this.db, this.now).record(e.localBrowsingWrite), await T(this.db, e.localWriteScope);
			});
		} catch (e) {
			if (e instanceof E) return {
				insertedCount: 0,
				updatedCount: 0,
				unchangedCount: 0,
				appliedDeletionCount: 0,
				applied: !1
			};
			throw e;
		}
		f.forEach(U);
		for (let e of t) A(e.event) && at(e.event.id, this.db, this.now).catch(() => {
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
		return e ? (await this.db.postHistory.where("[pubkeyHex+createdAt]").between([e, d.minKey], [e, d.maxKey]).filter(Q).first())?.createdAt ?? null : null;
	}
	async markDeleted(e, t, n = this.now()) {
		let r = null;
		await this.db.transaction("rw", this.db.events, this.db.postHistory, async () => {
			let i = await S(this.db, "postHistory").get(e);
			!i || i.deletedAt === n && i.deletionEventId === t || (await S(this.db, "postHistory").put({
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
			...st(this.db)
		], async () => (await new W(this.db, this.now).clearForPubkey(e), this.db.postHistory.where("pubkeyHex").equals(e).delete())) > 0 && U(e);
	}
	async deleteLocalHistoryForPubkey(e) {
		if (!e) return;
		let { deletedPostHistoryCount: t, deletedPayloadCount: n } = await lt(this.db, e, this.now);
		(t > 0 || n > 0) && U(e);
	}
}();
export { w as $, Ie as A, k as B, Ve as C, Pe as D, Me as E, ke as F, ge as G, O as H, A as I, _e as J, ye as K, De as L, P as M, Ee as N, je as O, Oe as P, fe as Q, j as R, F as S, N as T, be as U, we as V, xe as W, E as X, D as Y, T as Z, z as _, at as a, V as b, U as c, Xe as d, se as et, Ge as f, L as g, I as h, ot as i, Fe as j, M as k, et as l, B as m, ft as n, it as o, R as p, ve as q, ct as r, tt as s, jt as t, S as tt, $e as u, Ke as v, Ne as w, We as x, Ue as y, Te as z };

import { f as e } from "./esm-D0lnBI_d.js";
import { n as t } from "./relayConfigUtils-DCjtcA7g.js";
import { n } from "./postHistoryEventUtils-CRavKef0.js";
import { n as r } from "./ehagakiDb-Db6fb6pk.js";
import { i, s as a } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { N as o, Z as s, c, i as l, tt as u } from "./postHistoryRepository-Copm-rT-.js";
function d(e) {
	if (e.kind !== 36) return !1;
	let t = e.tags.filter((e) => e[0] === "k");
	return t.length === 1 && t[0].length >= 2 && o.some((e) => t[0][1] === String(e));
}
var f = new class {
	db;
	now;
	constructor(e = r, t = Date.now) {
		this.db = e, this.now = t;
	}
	async putCandidate(e) {
		let r = a(e.event, e.attestation) ? n(e.event) : i(e.event)?.event;
		if (!r || !d(r)) throw Error("invalid_sensitive_payload_candidate");
		await this.db.transaction("rw", [
			this.db.events,
			this.db.sensitivePayloads,
			...e.localWriteScope ? [this.db.postHistoryWriteGeneration] : []
		], async () => {
			await s(this.db, e.localWriteScope);
			let n = await u(this.db, "sensitivePayloads").get(r.id);
			if (n?.deletedAt !== void 0) return !1;
			let i = {
				id: r.id,
				pubkeyHex: r.pubkey,
				structureKind: Number(r.tags.find((e) => e[0] === "k")[1]),
				rawEvent: r,
				rawEventVerification: {
					status: "valid",
					ruleVersion: 1
				},
				acceptedRelays: t.sanitizeExternalRelayUrls([...n?.acceptedRelays ?? [], ...e.acceptedRelays ?? []]),
				fetchedRelays: t.sanitizeExternalRelayUrls([...n?.fetchedRelays ?? [], ...e.fetchedRelays ?? []]),
				relayHints: t.sanitizeExternalRelayUrls([
					...n?.relayHints ?? [],
					...e.relayHints ?? [],
					...e.acceptedRelays ?? [],
					...e.fetchedRelays ?? []
				]),
				createdAt: n?.createdAt ?? this.now(),
				updatedAt: this.now(),
				schemaVersion: 1
			};
			return await u(this.db, "sensitivePayloads").put(i), await s(this.db, e.localWriteScope), !0;
		}) && (c(r.pubkey), await l(r.id, this.db, this.now));
	}
	async getByIds(t) {
		let n = [...new Set(t.filter((t) => e(t)))];
		if (n.length === 0) return [];
		let r = await this.db.sensitivePayloads.where("id").anyOf(n).toArray().then((e) => u(this.db, "sensitivePayloads").hydrate(e)), i = new Set(r.map((e) => e.id)), a = n.filter((e) => !i.has(e)), o = a.length ? await this.db.events.bulkGet(a) : [];
		for (let e of o) e && d(e.rawEvent) && r.push({
			id: e.id,
			pubkeyHex: e.rawEvent.pubkey,
			structureKind: Number(e.rawEvent.tags.find((e) => e[0] === "k")[1]),
			rawEvent: e.rawEvent,
			rawEventVerification: e.verification,
			acceptedRelays: [],
			fetchedRelays: e.relayUrls,
			relayHints: e.relayUrls,
			createdAt: e.receivedAt,
			updatedAt: e.lastSeenAt,
			schemaVersion: 1,
			deletedAt: e.deletedAt,
			deletionEventId: e.deletionEventId
		});
		return r;
	}
	async getAllForPubkey(e) {
		return this.db.sensitivePayloads.where("pubkeyHex").equals(e).toArray().then((e) => u(this.db, "sensitivePayloads").hydrate(e));
	}
	async markDeleted(e) {
		let t = await u(this.db, "sensitivePayloads").get(e.id);
		t && t.pubkeyHex === e.pubkeyHex && (await u(this.db, "sensitivePayloads").put({
			...t,
			deletedAt: e.deletedAt,
			deletionEventId: e.deletionEventId,
			updatedAt: this.now()
		}), c(t.pubkeyHex));
	}
	async deleteCandidatesForPubkey(e) {
		await this.db.sensitivePayloads.where("pubkeyHex").equals(e).delete() > 0 && c(e);
	}
}();
export { f as t };

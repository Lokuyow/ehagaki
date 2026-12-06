import { n as e } from "./rolldown-runtime-WgG54Hy5.js";
import { n as t } from "./relayConfigUtils-DCjtcA7g.js";
import { n, o as r } from "./ehagakiDb-DHlqLBrT.js";
import { A as i, L as a, V as o, et as s, nt as c, z as l } from "./postHistoryRepository-D93c3Ew3.js";
import { n as u, t as d } from "./postHistoryContextFetchService-BKdKpORB.js";
import { n as f } from "./nip65RelayDirectory-vfQCR-bS.js";
import { p } from "./customEmoji-DKExTlDD.js";
var m = /* @__PURE__ */ e({
	createSensitivePayloadBodyLoader: () => v,
	loadSensitivePayloadContent: () => _,
	loadVerifiedSensitivePayloadEvent: () => g
});
async function h(e, t) {
	return (await c(n, "postHistory").get(e.id))?.deletedAt !== void 0 || (await n.postHistoryDeletionRequests.where("targetEventId").anyOf([e.id, t]).toArray().then((e) => c(n, "postHistoryDeletionRequests").hydrate(e))).some((t) => {
		let n = t.rawEvent;
		return o(n) && n.pubkey === e.pubkey && i(n, {
			id: t.targetEventId,
			pubkey: e.pubkey
		});
	});
}
async function g(e) {
	let { structure: r } = e;
	if (e.signal?.aborted || !o(r)) return null;
	let i = a(r);
	if (!i) return null;
	let c = (await f.getByIds([i.eventId]))[0];
	if (c?.deletedAt !== void 0 || await h(r, i.eventId)) return null;
	if (c) {
		let t = c.rawEvent;
		if (l(r, t, i.eventId)) return e.signal?.aborted ? null : t;
	}
	if (!e.rxNostr || e.signal?.aborted) return null;
	let p = await s(n, r.pubkey), m = {
		ownerPubkeyHex: r.pubkey,
		expectedRevision: p,
		isActive: () => !e.signal?.aborted
	}, g = t.sanitizeExternalRelayUrls([
		...i.relayHint ? [i.relayHint] : [],
		...e.relayHints ?? [],
		...c?.acceptedRelays ?? [],
		...c?.fetchedRelays ?? []
	]), _ = d.fetchEventById(e.rxNostr, {
		eventId: i.eventId,
		relayHints: g,
		relayConfig: e.relayConfig
	}), v = () => _.cancel();
	e.signal?.addEventListener("abort", v, { once: !0 });
	let y = await _.promise.finally(() => e.signal?.removeEventListener("abort", v));
	if (e.signal?.aborted || !y.event || !l(r, y.event, i.eventId)) return null;
	let b = t.sanitizeExternalRelayUrls(y.relayUrl ? [y.relayUrl] : [], { limit: 1 });
	try {
		await f.putCandidate({
			event: y.event,
			fetchedRelays: b,
			relayHints: b,
			localWriteScope: m
		}), u.archiveAdoptedAuthored([{ event: r }], m);
	} catch {}
	let [x] = await f.getByIds([i.eventId]);
	return e.signal?.aborted || x?.deletedAt !== void 0 || await h(r, i.eventId) ? null : y.event;
}
async function _(e) {
	return (await g(e))?.content ?? null;
}
function v(e) {
	if (!e.structure || !a(e.structure)) return;
	let t = e.structure, n = a(t), i = (t) => _({
		structure: e.structure,
		relayHints: e.relayHints,
		rxNostr: e.rxNostr,
		relayConfig: e.relayConfig,
		signal: t
	});
	return i.scope = {
		runtime: e.rxNostr,
		ownerPubkey: e.ownerPubkey
	}, i.loadEmoji = p, i.observe = (e) => {
		let i = r(async () => {
			let [e] = await f.getByIds([n.eventId]);
			return e?.deletedAt !== void 0 || await h(t, n.eventId) ? "deleted" : e ? l(t, e.rawEvent, n.eventId) ? "available" : "invalid" : "missing";
		}).subscribe({
			next: e,
			error: () => e("invalid")
		});
		return () => i.unsubscribe();
	}, i;
}
export { g as n, m as r, v as t };

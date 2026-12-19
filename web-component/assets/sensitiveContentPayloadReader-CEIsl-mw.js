import { n as e } from "./rolldown-runtime-WgG54Hy5.js";
import { n as t } from "./relayConfigUtils-DCjtcA7g.js";
import { n, s as r } from "./ehagakiDb-Db6fb6pk.js";
import { $ as i, B as a, I as o, R as s, k as c, tt as l } from "./postHistoryRepository-Copm-rT-.js";
import { n as u, t as d } from "./postHistoryContextFetchService-_OPchlIq.js";
import { t as f } from "./sensitivePayloadRepository-DY_T1ofC.js";
import { m as p } from "./customEmoji-Rt5I5VFo.js";
var m = /* @__PURE__ */ e({
	createSensitivePayloadBodyLoader: () => v,
	loadSensitivePayloadContent: () => _,
	loadVerifiedSensitivePayloadEvent: () => g
});
async function h(e, t) {
	return (await l(n, "postHistory").get(e.id))?.deletedAt !== void 0 || (await n.postHistoryDeletionRequests.where("targetEventId").anyOf([e.id, t]).toArray().then((e) => l(n, "postHistoryDeletionRequests").hydrate(e))).some((t) => {
		let n = t.rawEvent;
		return a(n) && n.pubkey === e.pubkey && c(n, {
			id: t.targetEventId,
			pubkey: e.pubkey
		});
	});
}
async function g(e) {
	let { structure: r } = e;
	if (e.signal?.aborted || !a(r)) return null;
	let c = o(r);
	if (!c) return null;
	let l = (await f.getByIds([c.eventId]))[0];
	if (l?.deletedAt !== void 0 || await h(r, c.eventId)) return null;
	if (l) {
		let t = l.rawEvent;
		if (s(r, t, c.eventId)) return e.signal?.aborted ? null : t;
	}
	if (!e.rxNostr || e.signal?.aborted) return null;
	let p = await i(n, r.pubkey), m = {
		ownerPubkeyHex: r.pubkey,
		expectedRevision: p,
		isActive: () => !e.signal?.aborted
	}, g = t.sanitizeExternalRelayUrls([
		...c.relayHint ? [c.relayHint] : [],
		...e.relayHints ?? [],
		...l?.acceptedRelays ?? [],
		...l?.fetchedRelays ?? []
	]), _ = d.fetchEventById(e.rxNostr, {
		eventId: c.eventId,
		relayHints: g,
		relayConfig: e.relayConfig
	}), v = () => _.cancel();
	e.signal?.addEventListener("abort", v, { once: !0 });
	let y = await _.promise.finally(() => e.signal?.removeEventListener("abort", v));
	if (e.signal?.aborted || !y.event || !s(r, y.event, c.eventId)) return null;
	let b = t.sanitizeExternalRelayUrls(y.relayUrl ? [y.relayUrl] : [], { limit: 1 });
	try {
		await f.putCandidate({
			event: y.event,
			fetchedRelays: b,
			relayHints: b,
			localWriteScope: m
		}), u.archiveAdoptedAuthored([{ event: r }], m);
	} catch {}
	let [x] = await f.getByIds([c.eventId]);
	return e.signal?.aborted || x?.deletedAt !== void 0 || await h(r, c.eventId) ? null : y.event;
}
async function _(e) {
	return (await g(e))?.content ?? null;
}
function v(e) {
	if (!e.structure || !o(e.structure)) return;
	let t = e.structure, n = o(t), i = (t) => _({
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
			return e?.deletedAt !== void 0 || await h(t, n.eventId) ? "deleted" : e ? s(t, e.rawEvent, n.eventId) ? "available" : "invalid" : "missing";
		}).subscribe({
			next: e,
			error: () => e("invalid")
		});
		return () => i.unsubscribe();
	}, i;
}
export { g as n, m as r, v as t };

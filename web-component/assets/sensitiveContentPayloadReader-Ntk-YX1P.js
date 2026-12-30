import { n as e } from "./rolldown-runtime-DLgRpRrL.js";
import { Bs as t, Dt as p, Fs as r, Hs as i, Mi as a, Rs as o, _l as s, ds as c, gl as l, ps as u, xl as d, yl as f } from "./App-BWe8HNPG.js";
import { n } from "./relayConfigUtils-2eD6VlSs.js";
var m = /* @__PURE__ */ e({
	createSensitivePayloadBodyLoader: () => v,
	loadSensitivePayloadContent: () => _,
	loadVerifiedSensitivePayloadEvent: () => g
});
async function h(e, t) {
	return (await d(s, "postHistory").get(e.id))?.deletedAt !== void 0 || (await s.postHistoryDeletionRequests.where("targetEventId").anyOf([e.id, t]).toArray().then((e) => d(s, "postHistoryDeletionRequests").hydrate(e))).some((t) => {
		let p = t.rawEvent;
		return i(p) && p.pubkey === e.pubkey && r(p, {
			id: t.targetEventId,
			pubkey: e.pubkey
		});
	});
}
async function g(e) {
	let { structure: r } = e;
	if (e.signal?.aborted || !i(r)) return null;
	let a = o(r);
	if (!a) return null;
	let d = (await u.getByIds([a.eventId]))[0];
	if (d?.deletedAt !== void 0 || await h(r, a.eventId)) return null;
	if (d) {
		let p = d.rawEvent;
		if (t(r, p, a.eventId)) return e.signal?.aborted ? null : p;
	}
	if (!e.rxNostr || e.signal?.aborted) return null;
	let f = await l(s, r.pubkey), m = {
		ownerPubkeyHex: r.pubkey,
		expectedRevision: f,
		isActive: () => !e.signal?.aborted
	}, g = n.sanitizeExternalRelayUrls([
		...a.relayHint ? [a.relayHint] : [],
		...e.relayHints ?? [],
		...d?.acceptedRelays ?? [],
		...d?.fetchedRelays ?? []
	]), _ = p.fetchEventById(e.rxNostr, {
		eventId: a.eventId,
		relayHints: g,
		relayConfig: e.relayConfig
	}), v = () => _.cancel();
	e.signal?.addEventListener("abort", v, { once: !0 });
	let y = await _.promise.finally(() => e.signal?.removeEventListener("abort", v));
	if (e.signal?.aborted || !y.event || !t(r, y.event, a.eventId)) return null;
	let b = n.sanitizeExternalRelayUrls(y.relayUrl ? [y.relayUrl] : [], { limit: 1 });
	try {
		await u.putCandidate({
			event: y.event,
			fetchedRelays: b,
			relayHints: b,
			localWriteScope: m
		}), c.archiveAdoptedAuthored([{ event: r }], m);
	} catch {}
	let [x] = await u.getByIds([a.eventId]);
	return e.signal?.aborted || x?.deletedAt !== void 0 || await h(r, a.eventId) ? null : y.event;
}
async function _(e) {
	return (await g(e))?.content ?? null;
}
function v(e) {
	if (!e.structure || !o(e.structure)) return;
	let p = e.structure, r = o(p), i = (t) => _({
		structure: e.structure,
		relayHints: e.relayHints,
		rxNostr: e.rxNostr,
		relayConfig: e.relayConfig,
		signal: t
	});
	return i.scope = {
		runtime: e.rxNostr,
		ownerPubkey: e.ownerPubkey
	}, i.loadEmoji = a, i.observe = (e) => {
		let i = f(async () => {
			let [e] = await u.getByIds([r.eventId]);
			return e?.deletedAt !== void 0 || await h(p, r.eventId) ? "deleted" : e ? t(p, e.rawEvent, r.eventId) ? "available" : "invalid" : "missing";
		}).subscribe({
			next: e,
			error: () => e("invalid")
		});
		return () => i.unsubscribe();
	}, i;
}
export { g as n, m as r, v as t };

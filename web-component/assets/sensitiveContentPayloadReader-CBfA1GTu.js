import { n as e } from "./rolldown-runtime-DLgRpRrL.js";
import { Ci as t, Es as n, Et as r, Ns as i, al as a, cl as o, is as s, js as c, ks as l, ns as u, ol as d, ul as f } from "./App-UDTR5mux.js";
import { n as p } from "./relayConfigUtils-BsaTexZJ.js";
var m = /* @__PURE__ */ e({
	createSensitivePayloadBodyLoader: () => v,
	loadSensitivePayloadContent: () => _,
	loadVerifiedSensitivePayloadEvent: () => g
});
async function h(e, t) {
	return (await f(d, "postHistory").get(e.id))?.deletedAt !== void 0 || (await d.postHistoryDeletionRequests.where("targetEventId").anyOf([e.id, t]).toArray().then((e) => f(d, "postHistoryDeletionRequests").hydrate(e))).some((t) => {
		let r = t.rawEvent;
		return i(r) && r.pubkey === e.pubkey && n(r, {
			id: t.targetEventId,
			pubkey: e.pubkey
		});
	});
}
async function g(e) {
	let { structure: t } = e;
	if (e.signal?.aborted || !i(t)) return null;
	let n = l(t);
	if (!n) return null;
	let o = (await s.getByIds([n.eventId]))[0];
	if (o?.deletedAt !== void 0 || await h(t, n.eventId)) return null;
	if (o) {
		let r = o.rawEvent;
		if (c(t, r, n.eventId)) return e.signal?.aborted ? null : r;
	}
	if (!e.rxNostr || e.signal?.aborted) return null;
	let f = await a(d, t.pubkey), m = {
		ownerPubkeyHex: t.pubkey,
		expectedRevision: f,
		isActive: () => !e.signal?.aborted
	}, g = p.sanitizeExternalRelayUrls([
		...n.relayHint ? [n.relayHint] : [],
		...e.relayHints ?? [],
		...o?.acceptedRelays ?? [],
		...o?.fetchedRelays ?? []
	]), _ = r.fetchEventById(e.rxNostr, {
		eventId: n.eventId,
		relayHints: g,
		relayConfig: e.relayConfig
	}), v = () => _.cancel();
	e.signal?.addEventListener("abort", v, { once: !0 });
	let y = await _.promise.finally(() => e.signal?.removeEventListener("abort", v));
	if (e.signal?.aborted || !y.event || !c(t, y.event, n.eventId)) return null;
	let b = p.sanitizeExternalRelayUrls(y.relayUrl ? [y.relayUrl] : [], { limit: 1 });
	try {
		await s.putCandidate({
			event: y.event,
			fetchedRelays: b,
			relayHints: b,
			localWriteScope: m
		}), u.archiveAdoptedAuthored([{ event: t }], m);
	} catch {}
	let [x] = await s.getByIds([n.eventId]);
	return e.signal?.aborted || x?.deletedAt !== void 0 || await h(t, n.eventId) ? null : y.event;
}
async function _(e) {
	return (await g(e))?.content ?? null;
}
function v(e) {
	if (!e.structure || !l(e.structure)) return;
	let n = e.structure, r = l(n), i = (t) => _({
		structure: e.structure,
		relayHints: e.relayHints,
		rxNostr: e.rxNostr,
		relayConfig: e.relayConfig,
		signal: t
	});
	return i.scope = {
		runtime: e.rxNostr,
		ownerPubkey: e.ownerPubkey
	}, i.loadEmoji = t, i.observe = (e) => {
		let t = o(async () => {
			let [e] = await s.getByIds([r.eventId]);
			return e?.deletedAt !== void 0 || await h(n, r.eventId) ? "deleted" : e ? c(n, e.rawEvent, r.eventId) ? "available" : "invalid" : "missing";
		}).subscribe({
			next: e,
			error: () => e("invalid")
		});
		return () => t.unsubscribe();
	}, i;
}
export { g as n, m as r, v as t };

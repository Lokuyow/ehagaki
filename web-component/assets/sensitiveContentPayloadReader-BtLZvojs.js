import { n as e } from "./rolldown-runtime-DLgRpRrL.js";
import { As as t, Et as n, Fs as r, Ls as i, Ns as a, Ti as o, cs as s, fl as c, ll as l, ml as u, os as d, ul as f } from "./App-B3jIg9zH.js";
import { n as p } from "./relayConfigUtils-BsaTexZJ.js";
var m = /* @__PURE__ */ e({
	createSensitivePayloadBodyLoader: () => v,
	loadSensitivePayloadContent: () => _,
	loadVerifiedSensitivePayloadEvent: () => g
});
async function h(e, n) {
	return (await u(f, "postHistory").get(e.id))?.deletedAt !== void 0 || (await f.postHistoryDeletionRequests.where("targetEventId").anyOf([e.id, n]).toArray().then((e) => u(f, "postHistoryDeletionRequests").hydrate(e))).some((n) => {
		let r = n.rawEvent;
		return i(r) && r.pubkey === e.pubkey && t(r, {
			id: n.targetEventId,
			pubkey: e.pubkey
		});
	});
}
async function g(e) {
	let { structure: t } = e;
	if (e.signal?.aborted || !i(t)) return null;
	let o = a(t);
	if (!o) return null;
	let c = (await s.getByIds([o.eventId]))[0];
	if (c?.deletedAt !== void 0 || await h(t, o.eventId)) return null;
	if (c) {
		let n = c.rawEvent;
		if (r(t, n, o.eventId)) return e.signal?.aborted ? null : n;
	}
	if (!e.rxNostr || e.signal?.aborted) return null;
	let u = await l(f, t.pubkey), m = {
		ownerPubkeyHex: t.pubkey,
		expectedRevision: u,
		isActive: () => !e.signal?.aborted
	}, g = p.sanitizeExternalRelayUrls([
		...o.relayHint ? [o.relayHint] : [],
		...e.relayHints ?? [],
		...c?.acceptedRelays ?? [],
		...c?.fetchedRelays ?? []
	]), _ = n.fetchEventById(e.rxNostr, {
		eventId: o.eventId,
		relayHints: g,
		relayConfig: e.relayConfig
	}), v = () => _.cancel();
	e.signal?.addEventListener("abort", v, { once: !0 });
	let y = await _.promise.finally(() => e.signal?.removeEventListener("abort", v));
	if (e.signal?.aborted || !y.event || !r(t, y.event, o.eventId)) return null;
	let b = p.sanitizeExternalRelayUrls(y.relayUrl ? [y.relayUrl] : [], { limit: 1 });
	try {
		await s.putCandidate({
			event: y.event,
			fetchedRelays: b,
			relayHints: b,
			localWriteScope: m
		}), d.archiveAdoptedAuthored([{ event: t }], m);
	} catch {}
	let [x] = await s.getByIds([o.eventId]);
	return e.signal?.aborted || x?.deletedAt !== void 0 || await h(t, o.eventId) ? null : y.event;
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
	}, i.loadEmoji = o, i.observe = (e) => {
		let i = c(async () => {
			let [e] = await s.getByIds([n.eventId]);
			return e?.deletedAt !== void 0 || await h(t, n.eventId) ? "deleted" : e ? r(t, e.rawEvent, n.eventId) ? "available" : "invalid" : "missing";
		}).subscribe({
			next: e,
			error: () => e("invalid")
		});
		return () => i.unsubscribe();
	}, i;
}
export { g as n, m as r, v as t };

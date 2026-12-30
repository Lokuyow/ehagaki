import { a } from "./esm-3UplZROY.js";
import { n } from "./relayConfigUtils-2eD6VlSs.js";
function t(a) {
	if (typeof a != "string" || !a.trim().includes("://")) return !1;
	try {
		let t = new URL(a.trim());
		return (t.protocol === "ws:" || t.protocol === "wss:") && !t.username && !t.password && n.normalizeExternalRelayUrl(a) !== null;
	} catch {
		return !1;
	}
}
function r(r, i = {}) {
	try {
		let e = a.decode(r);
		if (e.type === "nevent") {
			let a = e.data, r = Array.isArray(a.relays) ? a.relays : [];
			return i.relayValidation === "strict" && r.some((a) => !t(a)) ? null : {
				eventId: a.id,
				relayHints: n.sanitizeExternalRelayUrls(r.filter((a) => typeof a == "string"), { limit: n.EXTERNAL_INPUT_RELAY_LIMIT }),
				authorPubkey: a.author ?? null
			};
		}
		return e.type === "note" ? {
			eventId: e.data,
			relayHints: [],
			authorPubkey: null
		} : null;
	} catch {
		return null;
	}
}
export { r as t };

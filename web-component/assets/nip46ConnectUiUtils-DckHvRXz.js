import { i as e, n as t } from "./rolldown-runtime-DLgRpRrL.js";
import { Cu as n, bu as r, ou as i, qc as a, uu as o, xu as s } from "./App-B3jIg9zH.js";
var c = /* @__PURE__ */ t({
	DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES: () => l,
	createNip46ConnectionRelayDrafts: () => u,
	ensureNip46ConnectionRelayDraftRows: () => d,
	extractNip46ConnectionUriRelays: () => _,
	generateNip46ConnectionQrSvg: () => v,
	getDefaultNip46ConnectionRelayCandidates: () => f,
	loadLastUsedNip46ConnectionRelayCandidates: () => m,
	openNip46ConnectionUri: () => y,
	resolveInitialNip46ConnectionRelayCandidates: () => h,
	resolveNip46BunkerErrorDisplay: () => D,
	resolveNip46NostrConnectErrorDisplay: () => w,
	saveLastUsedNip46ConnectionRelayCandidates: () => g,
	validateNip46ConnectionRelayDrafts: () => p
}), l = o;
function u(e) {
	return e.length > 0 ? [...e] : [""];
}
function d(e) {
	return e.length > 0 ? [...e] : [""];
}
function f() {
	let e = i([...l]);
	return e.length === l.length ? e : [];
}
function p(e) {
	let t = e.map((e) => e.trim()).filter((e) => e.length > 0);
	if (t.length === 0) return {
		relays: [],
		errorKey: "loginDialog.nostrconnect_relay_required"
	};
	let n = t.some((e) => function(e) {
		let [t] = i([e]);
		return t ?? null;
	}(e) === null), r = i(t);
	return r.length === 0 || n ? {
		relays: r,
		errorKey: "loginDialog.nostrconnect_relay_invalid"
	} : {
		relays: r,
		errorKey: null
	};
}
function m(e) {
	if (!e) return [];
	try {
		let t = e.getItem(a.nip46ConnectRelays);
		if (!t) return [];
		let n = JSON.parse(t);
		if (!Array.isArray(n)) return [];
		let r = p(n.filter((e) => typeof e == "string"));
		return r.errorKey === null ? r.relays : [];
	} catch {
		return [];
	}
}
function h(e) {
	let t = m(e);
	return t.length > 0 ? t : f();
}
function g(e, t) {
	if (!e) return;
	let n = p(t);
	if (n.errorKey === null) try {
		e.setItem(a.nip46ConnectRelays, JSON.stringify(n.relays));
	} catch {}
}
function _(e) {
	if (!e || !e.startsWith("nostrconnect://")) return [];
	let t = e.indexOf("?");
	if (t < 0) return [];
	let n = e.slice(t + 1).split("#", 1)[0] ?? "", r = new URLSearchParams(n);
	return i(r.getAll("relay"));
}
async function v(t) {
	let { default: n } = await import("./browser-BaZYZf0G.js").then((t) => /* @__PURE__ */ e(t.default, 1));
	return await n.toString(t, {
		type: "svg",
		errorCorrectionLevel: "M",
		margin: 2,
		width: 288,
		color: {
			dark: "#111111",
			light: "#FFFFFFFF"
		}
	});
}
function y(e, t = globalThis.location) {
	if (!e || !t) return !1;
	try {
		return t.assign(e), !0;
	} catch {
		return !1;
	}
}
var b = [
	[r.publicKeyTimeout, "loginDialog.nip46_public_key_timeout"],
	[r.userPubkeyInvalid, "loginDialog.nip46_user_pubkey_invalid"],
	[r.authChallenge, "loginDialog.nip46_auth_challenge"]
], x = ["Timed out waiting for switch_relays response"], S = ["Timed out waiting for final relay list", "Remote signer returned an unsupported final relay"], C = new Map([
	[r.nostrConnectRelayRequired, "loginDialog.nostrconnect_relay_required"],
	[r.nostrConnectTimeout, "loginDialog.nostrconnect_timeout"],
	[n, "loginDialog.nostrconnect_connection_failed"],
	[r.handshakePoolUnavailable, "loginDialog.nostrconnect_connection_failed"],
	...x.map((e) => [e, "loginDialog.nostrconnect_connection_failed"]),
	[r.finalRelayListMissing, "loginDialog.nostrconnect_relay_reconciliation_failed"],
	[r.finalRelayListInvalid, "loginDialog.nostrconnect_relay_reconciliation_failed"],
	...S.map((e) => [e, "loginDialog.nostrconnect_relay_reconciliation_failed"]),
	[r.finalRelayNoUsable, "loginDialog.nostrconnect_no_usable_final_relay"],
	[r.finalLocalRelayUnreachable, "loginDialog.nostrconnect_local_final_relay_unreachable"],
	[r.finalRelayVerificationFailed, "loginDialog.nostrconnect_final_relay_verification_failed"],
	["nip46_connection_failed", "loginDialog.nostrconnect_connection_failed"],
	...b
]);
function w(e) {
	if (e === r.nostrConnectCancelled) return { kind: "hidden" };
	let t = C.get(e) ?? (e.startsWith("Relay connection failed:") ? "loginDialog.nostrconnect_connection_failed" : void 0);
	return t ? {
		kind: "key",
		key: t
	} : {
		kind: "raw",
		message: e
	};
}
var T = new Map([
	[r.invalidBunkerUrl, "loginDialog.bunker_invalid"],
	[r.bunkerUrlNoRelays, "loginDialog.bunker_no_relays"],
	[r.userPubkeyUnresolved, "loginDialog.bunker_user_pubkey_unresolved"],
	[r.bunkerNoResponse, "loginDialog.nip46_signer_no_response"],
	[r.signEventFallbackTimeout, "loginDialog.nip46_sign_event_fallback_timeout"],
	...b.filter(([e]) => e !== r.publicKeyTimeout),
	[r.publicKeyTimeout, "loginDialog.bunker_public_key_timeout"],
	["nip46_connection_failed", "loginDialog.bunker_connection_failed"]
]);
function E(e) {
	if (e === "no reachable relays") return {
		kind: "key",
		key: "loginDialog.bunker_no_usable_relays"
	};
	for (let t of Object.values(s)) {
		let n = e.indexOf(`. ${t}`);
		if (n >= 0) return {
			kind: "key",
			key: "loginDialog.bunker_local_relay_connection_failed",
			values: { details: e.slice(0, n) }
		};
	}
	return {
		kind: "key",
		key: "loginDialog.bunker_relay_connection_failed",
		values: { details: e }
	};
}
function D(e) {
	if (e === r.nostrConnectCancelled) return { kind: "hidden" };
	let t = T.get(e);
	if (t) return {
		kind: "key",
		key: t
	};
	let i = `${n}: `;
	return e.startsWith(i) && e.length > i.length ? E(e.slice(i.length)) : {
		kind: "raw",
		message: e
	};
}
export { c as a, w as c, f as i, p as l, d as n, y as o, v as r, D as s, u as t };

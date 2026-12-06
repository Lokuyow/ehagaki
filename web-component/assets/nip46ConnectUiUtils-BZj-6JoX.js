import { i as e, n as t } from "./rolldown-runtime-WgG54Hy5.js";
import { a as n, l as r, o as i, s as a } from "./relayUrls-DfifcTUQ.js";
var o = /* @__PURE__ */ t({
	DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES: () => s,
	createNip46ConnectionRelayDrafts: () => l,
	ensureNip46ConnectionRelayDraftRows: () => u,
	extractNip46ConnectionUriRelays: () => g,
	generateNip46ConnectionQrSvg: () => _,
	getDefaultNip46ConnectionRelayCandidates: () => d,
	loadLastUsedNip46ConnectionRelayCandidates: () => p,
	openNip46ConnectionUri: () => v,
	resolveInitialNip46ConnectionRelayCandidates: () => m,
	resolveNip46NostrConnectErrorDisplay: () => S,
	saveLastUsedNip46ConnectionRelayCandidates: () => h,
	validateNip46ConnectionRelayDrafts: () => f
}), s = [
	"wss://nostr.oxtr.dev/",
	"wss://theforest.nostr1.com/",
	"wss://relay.primal.net/",
	"wss://ephemeral.snowflare.cc/"
];
function c(e) {
	let [t] = n([e]);
	return t ?? null;
}
function l(e) {
	return e.length > 0 ? [...e] : [""];
}
function u(e) {
	return e.length > 0 ? [...e] : [""];
}
function d() {
	let e = n([...s]);
	return e.length === s.length ? e : [];
}
function f(e) {
	let t = e.map((e) => e.trim()).filter((e) => e.length > 0);
	if (t.length === 0) return {
		relays: [],
		errorKey: "loginDialog.nostrconnect_relay_required"
	};
	let r = t.some((e) => c(e) === null), i = n(t);
	return i.length === 0 || r ? {
		relays: i,
		errorKey: "loginDialog.nostrconnect_relay_invalid"
	} : {
		relays: i,
		errorKey: null
	};
}
function p(e) {
	if (!e) return [];
	try {
		let t = e.getItem(r());
		if (!t) return [];
		let n = JSON.parse(t);
		if (!Array.isArray(n)) return [];
		let i = f(n.filter((e) => typeof e == "string"));
		return i.errorKey === null ? i.relays : [];
	} catch {
		return [];
	}
}
function m(e) {
	let t = p(e);
	return t.length > 0 ? t : d();
}
function h(e, t) {
	if (!e) return;
	let n = f(t);
	if (n.errorKey === null) try {
		e.setItem(r(), JSON.stringify(n.relays));
	} catch {}
}
function g(e) {
	if (!e || !e.startsWith("nostrconnect://")) return [];
	let t = e.indexOf("?");
	if (t < 0) return [];
	let r = e.slice(t + 1).split("#", 1)[0] ?? "", i = new URLSearchParams(r);
	return n(i.getAll("relay"));
}
async function _(t) {
	let { default: n } = await import("./browser-Dp4cO1A8.js").then((t) => /* @__PURE__ */ e(t.default, 1));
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
function v(e, t = globalThis.location) {
	if (!e || !t) return !1;
	try {
		return t.assign(e), !0;
	} catch {
		return !1;
	}
}
var y = ["Timed out waiting for switch_relays response"], b = ["Timed out waiting for final relay list", "Remote signer returned an unsupported final relay"], x = new Map([
	[i.nostrConnectRelayRequired, "loginDialog.nostrconnect_relay_required"],
	[i.nostrConnectTimeout, "loginDialog.nostrconnect_timeout"],
	[a, "loginDialog.nostrconnect_connection_failed"],
	[i.handshakePoolUnavailable, "loginDialog.nostrconnect_connection_failed"],
	...y.map((e) => [e, "loginDialog.nostrconnect_connection_failed"]),
	[i.finalRelayListMissing, "loginDialog.nostrconnect_relay_reconciliation_failed"],
	[i.finalRelayListInvalid, "loginDialog.nostrconnect_relay_reconciliation_failed"],
	...b.map((e) => [e, "loginDialog.nostrconnect_relay_reconciliation_failed"]),
	[i.finalRelayNoUsable, "loginDialog.nostrconnect_no_usable_final_relay"],
	[i.finalLocalRelayUnreachable, "loginDialog.nostrconnect_local_final_relay_unreachable"],
	[i.finalRelayVerificationFailed, "loginDialog.nostrconnect_final_relay_verification_failed"]
]);
function S(e) {
	if (e === i.nostrConnectCancelled) return { kind: "hidden" };
	let t = x.get(e) ?? (e.startsWith("Relay connection failed:") ? "loginDialog.nostrconnect_connection_failed" : void 0);
	return t ? {
		kind: "key",
		key: t
	} : {
		kind: "raw",
		message: e
	};
}
export { o as a, f as c, d as i, u as n, v as o, _ as r, S as s, l as t };

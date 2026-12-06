import { i as e } from "./rolldown-runtime-WgG54Hy5.js";
import { n as t } from "./relayConfigUtils-DCjtcA7g.js";
import { t as n } from "./ipaddr-CYBla8IF.js";
import { S as r } from "./constants-BVQOlqEc.js";
function i(e) {
	return e ? r.NOSTR_SECRET_KEY_PREFIX + e : r.NOSTR_SECRET_KEY_LEGACY;
}
function a(e) {
	return r.NOSTR_SECRET_KEY_PASSKEY_PREFIX + e;
}
function o(e) {
	return e ? r.NOSTR_NIP46_SESSION_PREFIX + e : r.NOSTR_NIP46_SESSION_LEGACY;
}
function s(e) {
	return r.NOSTR_PARENT_CLIENT_SESSION_PREFIX + e;
}
function c() {
	return r.NOSTR_NIP46_CONNECT_RELAYS;
}
var l = {
	nostrConnectRelayRequired: "At least one public wss relay is required for nostrconnect",
	nostrConnectTimeout: "Nostr Connect timed out before the remote signer connected",
	nostrConnectCancelled: "Nostr Connect connection was cancelled",
	handshakePoolUnavailable: "Nostr Connect handshake pool is unavailable",
	finalRelayListMissing: "Remote signer did not return final relay list",
	finalRelayListInvalid: "Remote signer returned an invalid final relay list",
	finalRelayNoUsable: "Remote signer did not return any usable connection relay",
	finalLocalRelayUnreachable: "Could not connect to the local relay specified by the remote signer",
	finalRelayVerificationFailed: "Communication could not be verified on the relay selected by the remote signer"
}, u = "Relay connection failed";
function d(e) {
	return `${u}: ${e}`;
}
var f = /* @__PURE__ */ e(n(), 1), p = "local-network-access; local-network; loopback-network", m = [
	"loopback-network",
	"local-network",
	"local-network-access"
];
function h() {
	let e = globalThis.window;
	if (!e) return !1;
	try {
		return e.self !== e.top;
	} catch {
		return !0;
	}
}
function g() {
	let e = globalThis.document;
	return e?.permissionsPolicy ?? e?.featurePolicy ?? null;
}
function _() {
	let e = g();
	if (!e?.allowedFeatures || !e.allowsFeature) return [];
	let t = new Set(e.allowedFeatures());
	return m.filter((e) => t.has(e)).filter((t) => !e.allowsFeature?.(t));
}
function v() {
	if (!h()) return null;
	let e = _();
	return e.length > 0 ? `This page is running inside an iframe and the browser reports that ${e.join(", ")} is not delegated to that frame. Add allow="${p}" to the parent iframe and reload.` : `This page is running inside an iframe. On Chrome-based browsers, local ws://127.0.0.1 relays may require the parent iframe to delegate local/loopback network access. Add allow="${p}" to the parent iframe and reload.`;
}
function y(e) {
	return e.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
}
function b(e) {
	let t = e.trim().toLowerCase();
	if (!t) return !1;
	if (t === "localhost" || t.endsWith(".localhost")) return !0;
	let n = y(t);
	if (!n || !f.isValid(n)) return !1;
	try {
		let e = f.parse(n);
		return e.kind() === "ipv6" && e.isIPv4MappedAddress() ? e.toIPv4Address().range() === "loopback" : e.range() === "loopback";
	} catch {
		return !1;
	}
}
function x(e) {
	try {
		let t = new URL(e);
		return t.protocol === "ws:" && b(t.hostname);
	} catch {
		return !1;
	}
}
function S(e) {
	for (let t of e) if (x(t)) {
		let e = v(), t = "127.0.0.1/localhost points to the browser device itself, so confirm the local relay app is running and listening on that device.";
		return e ? `${e} ${t}` : `The browser is attempting the local ws:// relay, but the connection is being refused. ${t}`;
	}
	return null;
}
function C(e) {
	let n = t.normalizeExternalRelayUrl(e);
	if (!n) return null;
	try {
		let e = new URL(n);
		return e.protocol === "wss:" || e.protocol === "ws:" && (e.hostname === "~" || b(e.hostname)) ? n : null;
	} catch {
		return null;
	}
}
function w(e) {
	let n = t.normalizeExternalRelayUrl(e);
	if (!n) return null;
	try {
		let e = new URL(n);
		return e.protocol === "wss:" || e.protocol === "ws:" && b(e.hostname) ? n : null;
	} catch {
		return null;
	}
}
function T(e) {
	switch (e) {
		case "signer-negotiated":
		case "signer-confirmed-unchanged":
		case "client-initial-fallback":
		case "client-initial-unconfirmed": return e;
		default: return;
	}
}
function E(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = C(r);
		e && !t.has(e) && (t.add(e), n.push(e));
	}
	return n;
}
export { E as a, d as c, i as d, s as f, w as i, c as l, x as n, l as o, a as p, T as r, u as s, S as t, o as u };

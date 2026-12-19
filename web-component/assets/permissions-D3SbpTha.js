import { a as e, r as t, u as n } from "./relayUrls-CsenlRXQ.js";
var r = 3e4, i = 3e5, a = 4e4, o = 5e3, s = 1e3, c = 1500;
function l(r, i) {
	let a = r.getItem(n(i));
	if (!a) return null;
	try {
		let n = JSON.parse(a);
		return !n || typeof n.clientSecretKeyHex != "string" || typeof n.remoteSignerPubkey != "string" || !Array.isArray(n.relays) || typeof n.userPubkey != "string" ? null : {
			clientSecretKeyHex: n.clientSecretKeyHex,
			remoteSignerPubkey: n.remoteSignerPubkey,
			relays: e(n.relays.filter((e) => typeof e == "string")),
			userPubkey: n.userPubkey,
			...t(n.relayResolution) ? { relayResolution: t(n.relayResolution) } : {}
		};
	} catch {
		return null;
	}
}
function u(e, t, r) {
	e.setItem(n(t), JSON.stringify(r));
}
function d(e, t) {
	e.removeItem(n(t));
}
var f = [
	"get_public_key",
	"sign_event:1",
	"sign_event:6",
	"sign_event:7",
	"sign_event:16",
	"sign_event:36",
	"sign_event:1111",
	"sign_event:5",
	"sign_event:42",
	"sign_event:1068",
	"sign_event:1018",
	"sign_event:10063",
	"sign_event:10096",
	"sign_event:22242",
	"sign_event:27235",
	"sign_event:24242",
	"sign_event:9734"
], p = f.join(",");
function m(e) {
	let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
	return t ? t.includes("no permission") || t.includes("permission denied") || t.includes("forbidden") || t.includes("not allowed") : !1;
}
export { l as a, s as c, i as d, r as f, d as i, a as l, p as n, u as o, m as r, o as s, f as t, c as u };

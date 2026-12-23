new TextDecoder("utf-8"), new TextEncoder();
function e(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var t = /* @__PURE__ */ new Set(["ws:", "wss:"]), n = /* @__PURE__ */ new Set([
	"wss://relay.damus.io/",
	"wss://relay.nostr.band/",
	"wss://nrelay.c-stellar.net/",
	"wss://nrelay-jp.c-stellar.net/"
]);
function r(n) {
	if (typeof n != "string") return null;
	let r = n.trim();
	if (!r) return null;
	try {
		if (r.includes("://")) {
			let e = new URL(r);
			if (!t.has(e.protocol) || e.username || e.password) return null;
		}
		let n = e(r), i = new URL(n);
		return !t.has(i.protocol) || !i.hostname || i.username || i.password ? null : n;
	} catch {
		return null;
	}
}
function i(e) {
	let t = r(e);
	return t !== null && n.has(t);
}
function a(e) {
	let t = r(e);
	return t && !n.has(t) ? t : null;
}
export { a as n, i as t };

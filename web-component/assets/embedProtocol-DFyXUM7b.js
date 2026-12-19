var e = "ehagaki.embed";
function t(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.namespace === "ehagaki.embed" && t.version === 1 && typeof t.type == "string";
}
var n = /* @__PURE__ */ new Set([
	"auth.request",
	"auth.error",
	"auth.result",
	"settings.set",
	"settings.applied",
	"settings.error",
	"relays.request",
	"relays.set",
	"relays.applied",
	"relays.error",
	"storage.get",
	"storage.set",
	"storage.remove",
	"storage.result",
	"storage.error",
	"idb.getSnapshot",
	"idb.setSnapshot",
	"idb.result",
	"idb.error",
	"composer.setContext",
	"composer.contextApplied",
	"composer.contextError",
	"rpc.request",
	"rpc.result",
	"rpc.error"
]);
function r(e) {
	return n.has(e);
}
function i(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function a(e) {
	if (!e) return null;
	let t = new URLSearchParams(e).get("parentOrigin");
	if (!t) return null;
	try {
		return new URL(t).origin;
	} catch {
		return null;
	}
}
export { i as a, t as i, r as n, a as r, e as t };

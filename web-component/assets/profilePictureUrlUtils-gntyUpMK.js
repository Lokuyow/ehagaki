import { i as e } from "./rolldown-runtime-DLgRpRrL.js";
import { t } from "./ipaddr-FsTZeMY7.js";
var n = /* @__PURE__ */ e(t(), 1);
function r(e) {
	let t = e ?? globalThis.location?.origin;
	if (!t) return null;
	try {
		return new URL(t);
	} catch {
		return null;
	}
}
function i(e) {
	let t = e.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (!t || !n.isValid(t)) return !1;
	try {
		return n.parse(t).range() !== "unicast";
	} catch {
		return !0;
	}
}
function a(e, t = {}) {
	if (typeof e != "string") return null;
	let n = e.trim(), a;
	if (!n) return null;
	try {
		a = new URL(n);
	} catch {
		return null;
	}
	if (n.startsWith("//") || a.username || a.password) return null;
	let o = r(t.currentOrigin), s = function(e, t) {
		return !!t && e.origin === t.origin;
	}(a, o) && !!o && function(e) {
		let t = e.hostname.trim().toLowerCase();
		return t ? t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") ? !0 : i(t) : !1;
	}(o);
	if (a.protocol === "http:") {
		if (!s) return null;
	} else if (a.protocol !== "https:") return null;
	return !s && !function(e) {
		let t = e.trim().toLowerCase();
		return !(!t || t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") || i(t) || !t.includes("."));
	}(a.hostname) ? null : (a.hash = "", a.toString());
}
function o(e, t = {}) {
	if (!e) return !1;
	let n = a(e, t);
	if (!n) return !1;
	let i = r(t.currentOrigin);
	if (!i) return !1;
	try {
		return new URL(n).origin === i.origin;
	} catch {
		return !1;
	}
}
function s(e, t = {}) {
	let n = a(e, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.set("cb", Date.now().toString()), r.toString();
}
function c(e, t = {}) {
	let n = a(e, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.set("profile", "true"), t.forceRemote && t.navigatorOnline !== !1 ? r.searchParams.has("cb") && r.searchParams.set("cb", Date.now().toString()) : r.searchParams.delete("cb"), r.toString();
}
function l(e, t = {}) {
	let n = a(e, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.has("profile") || r.searchParams.set("profile", "true"), r.toString();
}
export { a, o as i, c as n, l as r, s as t };

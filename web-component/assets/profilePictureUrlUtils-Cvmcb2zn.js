import { i } from "./rolldown-runtime-DLgRpRrL.js";
import { t } from "./ipaddr-FsTZeMY7.js";
var n = /* @__PURE__ */ i(t(), 1);
function r(i) {
	let t = i ?? globalThis.location?.origin;
	if (!t) return null;
	try {
		return new URL(t);
	} catch {
		return null;
	}
}
function e(i) {
	let t = i.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (!t || !n.isValid(t)) return !1;
	try {
		return n.parse(t).range() !== "unicast";
	} catch {
		return !0;
	}
}
function a(i, t = {}) {
	if (typeof i != "string") return null;
	let n = i.trim(), a;
	if (!n) return null;
	try {
		a = new URL(n);
	} catch {
		return null;
	}
	if (n.startsWith("//") || a.username || a.password) return null;
	let o = r(t.currentOrigin), s = function(i, t) {
		return !!t && i.origin === t.origin;
	}(a, o) && !!o && function(i) {
		let t = i.hostname.trim().toLowerCase();
		return t ? t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") ? !0 : e(t) : !1;
	}(o);
	if (a.protocol === "http:") {
		if (!s) return null;
	} else if (a.protocol !== "https:") return null;
	return !s && !function(i) {
		let t = i.trim().toLowerCase();
		return !(!t || t === "localhost" || t.endsWith(".localhost") || t.endsWith(".local") || e(t) || !t.includes("."));
	}(a.hostname) ? null : (a.hash = "", a.toString());
}
function o(i, t = {}) {
	if (!i) return !1;
	let n = a(i, t);
	if (!n) return !1;
	let e = r(t.currentOrigin);
	if (!e) return !1;
	try {
		return new URL(n).origin === e.origin;
	} catch {
		return !1;
	}
}
function s(i, t = {}) {
	let n = a(i, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.set("cb", Date.now().toString()), r.toString();
}
function c(i, t = {}) {
	let n = a(i, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.set("profile", "true"), t.forceRemote && t.navigatorOnline !== !1 ? r.searchParams.has("cb") && r.searchParams.set("cb", Date.now().toString()) : r.searchParams.delete("cb"), r.toString();
}
function l(i, t = {}) {
	let n = a(i, t);
	if (!n) return "";
	let r = new URL(n);
	return r.searchParams.has("profile") || r.searchParams.set("profile", "true"), r.toString();
}
export { a, o as i, c as n, l as r, s as t };

import { t as e } from "./nostrHexUtils-BhxhwxcH.js";
import { F as t, I as n, M as r, Ou as i, P as a, V as o, Xl as s, ei as c, s as l } from "./App-B3jIg9zH.js";
import { a as u } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { r as d } from "./uploadOperation-Dz6z8i7n.js";
function f(e, t, n) {
	let r = Error(t, n === void 0 ? void 0 : { cause: n });
	return r.name = e, r;
}
function p(e) {
	if (typeof e != "string") return !1;
	let t = e.match(/^([1-9]\d*)x([1-9]\d*)$/);
	return !!t && Number.isSafeInteger(Number(t[1])) && Number.isSafeInteger(Number(t[2]));
}
function m(e) {
	if (typeof e != "string" || e.length < 6 || e.length > 180 || ![...e].every((e) => "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~".includes(e))) return !1;
	try {
		return i(e, 1, 1), !0;
	} catch {
		return !1;
	}
}
function h(e, t) {
	let n = e || "The file could not be uploaded.";
	return f(function(e) {
		return /\b(?:413|415)\b/.test(e);
	}(n) ? "unsupported_media" : "upload_failed", n, t);
}
function g(e) {
	if (typeof e != "object" || !e || typeof File > "u") return !1;
	let t = Object.getOwnPropertyDescriptor(File.prototype, "name")?.get;
	if (!t) return !1;
	try {
		return typeof t.call(e) == "string";
	} catch {
		return !1;
	}
}
function _(e) {
	try {
		let t = new URL(e), n = e.match(/^[A-Za-z][A-Za-z0-9+.-]*:\/\/([^/?#]*)/)?.[1];
		if ((t.protocol === "http:" || t.protocol === "https:") && !t.username && !t.password && !n?.includes("@")) return t.href;
	} catch {}
	throw f("upload_failed", "The custom HTTP upload returned an invalid URL.");
}
function v(t, n) {
	return (async () => {
		var r;
		if (!t.success || !t.url) throw h(t.error);
		let i = n.protocol === "custom-http" ? _(t.url) : t.url, a = n.protocol === "custom-http" ? {} : t.nip94 ?? {}, o = e(a.x) ? a.x.toLowerCase() : void 0, s = typeof (r = a.m) == "string" && /^[A-Za-z0-9!#$%&'*+.^_`|~-]+\/[A-Za-z0-9!#$%&'*+.^_`|~-]+$/.test(r) ? a.m : void 0, c = a.dim ?? (n.protocol === "blossom" && t.dimensions ? `${t.dimensions.width}x${t.dimensions.height}` : void 0), l = p(c) ? c : void 0, u = typeof a.blurhash == "string" ? a.blurhash : void 0, d = u && m(u) ? u : void 0;
		return {
			url: i,
			...s ? { mimeType: s } : {},
			...l ? { dim: l } : {},
			...o ? { sha256: o } : {},
			...d ? { blurhash: d } : {}
		};
	})();
}
async function y(e, i) {
	if (d(i), !g(e)) throw f("unsupported_media", "A File is required.");
	let p = function(e) {
		let i = u(), s = () => e.aborted, c = new t(document);
		return new r({
			localStorage: i,
			fetch: window.fetch.bind(window),
			crypto: window.crypto.subtle,
			document,
			window,
			navigator,
			isUploadAborted: s
		}, o({ signal: e }), new a(c, i, s), new n(i, s), c);
	}(i);
	if (typeof e.type != "string" || typeof e.size != "number" || !Number.isFinite(e.size) || e.size < 0) throw f("unsupported_media", "A valid File is required.");
	try {
		let t = await c(e, i), n = p.validateMediaFile(t);
		if (!n.isValid) throw f("unsupported_media", n.errorMessage || "This file type or size is not supported.");
		let r = await l();
		d(i);
		let a = await p.uploadFileForHost(t, r, i);
		return d(i), await v(a, r);
	} catch (e) {
		throw d(i), e instanceof s ? f("login_required", "Authentication is required for this upload.", e) : e instanceof Error && [
			"login_required",
			"upload_in_progress",
			"unsupported_media",
			"upload_failed"
		].includes(e.name) ? e : h(e instanceof Error ? e.message : String(e), e);
	}
}
export { y as uploadFileForHost };

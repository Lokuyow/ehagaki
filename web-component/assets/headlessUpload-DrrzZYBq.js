import { t as e } from "./nostrHexUtils-BhxhwxcH.js";
import { F as t, H as n, I as d, L as i, N as u, Uu as o, ou as c, s, si as l } from "./App-BWe8HNPG.js";
import { a } from "./appRuntimeEnvironment-DpZHE72H.js";
import { r } from "./uploadOperation-DwxqMRnh.js";
function f(e, t, n) {
	let d = Error(t, n === void 0 ? void 0 : { cause: n });
	return d.name = e, d;
}
function p(e, t) {
	let n = e || "The file could not be uploaded.";
	return f(function(e) {
		return /\b(?:413|415)\b/.test(e);
	}(n) ? "unsupported_media" : "upload_failed", n, t);
}
function m(t, n) {
	return (async () => {
		var d;
		if (!t.success || !t.url) throw p(t.error);
		let i = n.protocol === "custom-http" ? function(e) {
			try {
				let t = new URL(e), n = e.match(/^[A-Za-z][A-Za-z0-9+.-]*:\/\/([^/?#]*)/)?.[1];
				if ((t.protocol === "http:" || t.protocol === "https:") && !t.username && !t.password && !n?.includes("@")) return t.href;
			} catch {}
			throw f("upload_failed", "The custom HTTP upload returned an invalid URL.");
		}(t.url) : t.url, u = n.protocol === "custom-http" ? {} : t.nip94 ?? {}, c = e(u.x) ? u.x.toLowerCase() : void 0, s = typeof (d = u.m) == "string" && /^[A-Za-z0-9!#$%&'*+.^_`|~-]+\/[A-Za-z0-9!#$%&'*+.^_`|~-]+$/.test(d) ? u.m : void 0, l = u.dim ?? (n.protocol === "blossom" && t.dimensions ? `${t.dimensions.width}x${t.dimensions.height}` : void 0), a = function(e) {
			if (typeof e != "string") return !1;
			let t = e.match(/^([1-9]\d*)x([1-9]\d*)$/);
			return !!t && Number.isSafeInteger(Number(t[1])) && Number.isSafeInteger(Number(t[2]));
		}(l) ? l : void 0, r = typeof u.blurhash == "string" ? u.blurhash : void 0, m = r && function(e) {
			if (typeof e != "string" || e.length < 6 || e.length > 180 || ![...e].every((e) => "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~".includes(e))) return !1;
			try {
				return o(e, 1, 1), !0;
			} catch {
				return !1;
			}
		}(r) ? r : void 0;
		return {
			url: i,
			...s ? { mimeType: s } : {},
			...a ? { dim: a } : {},
			...c ? { sha256: c } : {},
			...m ? { blurhash: m } : {}
		};
	})();
}
async function h(e, o) {
	if (r(o), !function(e) {
		if (typeof e != "object" || !e || typeof File > "u") return !1;
		let t = Object.getOwnPropertyDescriptor(File.prototype, "name")?.get;
		if (!t) return !1;
		try {
			return typeof t.call(e) == "string";
		} catch {
			return !1;
		}
	}(e)) throw f("unsupported_media", "A File is required.");
	let h = function(e) {
		let o = a(), c = () => e.aborted, s = new d(document);
		return new u({
			localStorage: o,
			fetch: window.fetch.bind(window),
			crypto: window.crypto.subtle,
			document,
			window,
			navigator,
			isUploadAborted: c
		}, n({ signal: e }), new t(s, o, c), new i(o, c), s);
	}(o);
	if (typeof e.type != "string" || typeof e.size != "number" || !Number.isFinite(e.size) || e.size < 0) throw f("unsupported_media", "A valid File is required.");
	try {
		let t = await l(e, o), n = h.validateMediaFile(t);
		if (!n.isValid) throw f("unsupported_media", n.errorMessage || "This file type or size is not supported.");
		let d = await s();
		r(o);
		let i = await h.uploadFileForHost(t, d, o);
		return r(o), await m(i, d);
	} catch (e) {
		throw r(o), e instanceof c ? f("login_required", "Authentication is required for this upload.", e) : e instanceof Error && [
			"login_required",
			"upload_in_progress",
			"unsupported_media",
			"upload_failed"
		].includes(e.name) ? e : p(e instanceof Error ? e.message : String(e), e);
	}
}
export { h as uploadFileForHost };

import { C as e, E as t, g as n } from "./constants-81dMk1ua.js";
import { t as r } from "./localRelayUrl-BJIlpJNU.js";
var i = [
	"nostter",
	"jumble",
	"lumilumi",
	"primal",
	"njump",
	"custom"
], a = {
	nostter: "https://nostter.app/{nevent}",
	jumble: "https://jumble.social/{nevent}",
	primal: "https://primal.net/e/{nevent}",
	njump: "https://njump.me/{nevent}",
	lumilumi: "https://lumilumi.app/{nevent}"
};
function o(e) {
	return typeof e == "string" && i.includes(e);
}
function s(e) {
	return o(e) ? e : null;
}
function c(e) {
	let t = e?.trim() ?? "";
	if (!t || t.split("{nevent}").length !== 2) return null;
	try {
		let e = new URL(t);
		return e.protocol === "https:" && e.hostname ? t : null;
	} catch {
		return null;
	}
}
function l(t) {
	try {
		let n = t.getItem(e.LOCAL_RELAY_URL);
		return n ? r(n) : null;
	} catch {
		return null;
	}
}
function u(t, n) {
	if (!n.trim()) return t.removeItem(e.LOCAL_RELAY_URL), null;
	let i = r(n);
	if (!i) throw Error("invalid_local_relay_url");
	return t.setItem(e.LOCAL_RELAY_URL, i), i;
}
function d(e) {
	return typeof e == "string" && e.toLowerCase().startsWith("ja");
}
function f(e) {
	return d(e) ? "ja" : "en";
}
function p(t) {
	try {
		let n = t.getItem(e.SETTINGS_PREFERENCE_METADATA);
		if (!n) return {};
		let r = JSON.parse(n);
		return typeof r != "object" || !r ? {} : {
			embedBootstrapApplied: r.embedBootstrapApplied === !0,
			sources: r.sources && typeof r.sources == "object" ? r.sources : {}
		};
	} catch {
		return {};
	}
}
function m(t, n) {
	t.setItem(e.SETTINGS_PREFERENCE_METADATA, JSON.stringify({
		embedBootstrapApplied: n.embedBootstrapApplied === !0,
		sources: n.sources ?? {}
	}));
}
function h(e, t) {
	return e == null ? t : e !== "false";
}
function g(e, t, n) {
	let r = e.getItem(t);
	return r === null ? (e.setItem(t, n ? "true" : "false"), n) : h(r, n);
}
function _(e) {
	if (!e) return null;
	let n = e === "skip" ? "none" : e;
	return t.includes(n) ? n : null;
}
function v(e) {
	return _(e);
}
function y(e) {
	let t = _(e);
	return t === "low" ? "high" : t === "high" ? "low" : t;
}
function b(e, t, n, r) {
	let i = v(e.getItem(t));
	if (i) return i;
	let a = y(e.getItem(n));
	if (!a) return null;
	e.setItem(t, a), e.removeItem && e.removeItem(n);
	let o = p(e), s = r === "imageQualityLevel" ? "imageCompressionLevel" : "videoCompressionLevel", c = o.sources?.[s];
	return c && !o.sources?.[r] && x(e, r, c), a;
}
function x(e, t, n) {
	let r = p(e);
	m(e, {
		...r,
		sources: {
			...r.sources ?? {},
			[t]: n
		}
	});
}
function S(t) {
	let n = t.getItem(e.LOCALE);
	return n === "ja" || n === "en" ? n : null;
}
function ee(e, t) {
	return S(e) ?? f(t.language);
}
function C(t, n) {
	let r = s(t.getItem(e.EXTERNAL_NOSTR_CLIENT));
	if (r) return {
		client: r,
		customUrlTemplate: r === "custom" ? t.getItem(e.EXTERNAL_NOSTR_CLIENT_CUSTOM_URL) ?? "" : ""
	};
	let i = f(n) === "ja" ? "nostter" : "jumble";
	return t.setItem(e.EXTERNAL_NOSTR_CLIENT, i), {
		client: i,
		customUrlTemplate: ""
	};
}
function w(t, n) {
	let r = s(n);
	return r ? (t.setItem(e.EXTERNAL_NOSTR_CLIENT, r), r) : null;
}
function T(t, n) {
	let r = c(n);
	return r ? (t.setItem(e.EXTERNAL_NOSTR_CLIENT_CUSTOM_URL, r), r) : null;
}
function E(t) {
	return g(t, e.CLIENT_TAG_ENABLED, !0);
}
function D(t) {
	return g(t, e.QUOTE_NOTIFICATION_ENABLED, !1);
}
function O(t) {
	return g(t, e.REPLY_NOTIFICATION_ENABLED, !1);
}
function k(t) {
	return g(t, e.FAIL_CLOSED_CONTENT_WARNING, !1);
}
function A(t, n) {
	return b(t, e.IMAGE_QUALITY_LEVEL, e.LEGACY_IMAGE_COMPRESSION_LEVEL, "imageQualityLevel") ?? v(n) ?? "medium";
}
function j(t) {
	let r = b(t, e.VIDEO_QUALITY_LEVEL, e.LEGACY_VIDEO_COMPRESSION_LEVEL, "videoQualityLevel");
	return t.getItem(e.VIDEO_QUALITY_LEVEL) === "skip" ? (t.setItem(e.VIDEO_QUALITY_LEVEL, "none"), "none") : r || (t.setItem(e.VIDEO_QUALITY_LEVEL, n), n);
}
function M(t) {
	return g(t, e.MEDIA_FREE_PLACEMENT, !1);
}
function N(t) {
	return g(t, e.SHOW_MASCOT, !0);
}
function P(t) {
	return g(t, e.SHOW_FLAVOR_TEXT, !0);
}
function F(t) {
	let n = t.getItem(e.DARK_MODE);
	return n === null ? null : n === "true";
}
function I(e) {
	return e === "system" || e === "light" || e === "dark" ? e : null;
}
function L(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	return /^[0-9a-f]{6}$/i.test(t) ? `#${t.toLowerCase()}` : null;
}
function R(e, t) {
	let n = e.getItem(t), r = L(n);
	return n !== null && !r && e.removeItem(t), r;
}
function te(t) {
	return {
		accentColor: R(t, e.ACCENT_COLOR),
		baseColor: R(t, e.BASE_COLOR)
	};
}
function z(e, t, n) {
	let r = L(n);
	return r ? (e.setItem(t, r), r) : null;
}
function B(t) {
	t.removeItem(e.ACCENT_COLOR), t.removeItem(e.BASE_COLOR);
}
function V(t) {
	let n = I(t.getItem(e.THEME_MODE));
	if (n) return t.getItem(e.DARK_MODE) !== null && t.removeItem(e.DARK_MODE), n;
	if (t.getItem(e.THEME_MODE) !== null) return t.setItem(e.THEME_MODE, "system"), t.removeItem(e.DARK_MODE), "system";
	let r = F(t);
	if (r !== null) {
		let n = r ? "dark" : "light";
		return t.setItem(e.THEME_MODE, n), t.removeItem(e.DARK_MODE), n;
	}
	return t.setItem(e.THEME_MODE, "system"), "system";
}
function H(t, n, r = "user") {
	let i = f(n);
	return t.setItem(e.LOCALE, i), x(t, "locale", r), i;
}
function U(t, n, r = "user") {
	let i = v(n) ?? "medium";
	return t.setItem(e.IMAGE_QUALITY_LEVEL, i), x(t, "imageQualityLevel", r), i;
}
function W(t, n, r = "user") {
	let i = v(n) ?? "medium";
	return t.setItem(e.VIDEO_QUALITY_LEVEL, i), x(t, "videoQualityLevel", r), i;
}
function G(t, n, r = "user") {
	return t.setItem(e.CLIENT_TAG_ENABLED, n ? "true" : "false"), x(t, "clientTagEnabled", r), n;
}
function K(t, n, r = "user") {
	return t.setItem(e.QUOTE_NOTIFICATION_ENABLED, n ? "true" : "false"), x(t, "quoteNotificationEnabled", r), n;
}
function q(t, n, r = "user") {
	return t.setItem(e.REPLY_NOTIFICATION_ENABLED, n ? "true" : "false"), x(t, "replyNotificationEnabled", r), n;
}
function J(t, n, r = "user") {
	return t.setItem(e.FAIL_CLOSED_CONTENT_WARNING, n ? "true" : "false"), x(t, "failClosedContentWarning", r), n;
}
function Y(t, n, r = "user") {
	return t.setItem(e.MEDIA_FREE_PLACEMENT, n ? "true" : "false"), x(t, "mediaFreePlacement", r), n;
}
function X(t, n, r = "user") {
	return t.setItem(e.SHOW_MASCOT, n ? "true" : "false"), x(t, "showMascot", r), n;
}
function Z(t, n, r = "user") {
	return t.setItem(e.SHOW_FLAVOR_TEXT, n ? "true" : "false"), x(t, "showFlavorText", r), n;
}
function Q(t, n, r = "user") {
	let i = I(n) ?? "system";
	return t.setItem(e.THEME_MODE, i), t.removeItem(e.DARK_MODE), x(t, "darkMode", r), i;
}
function ne(t) {
	return t.getItem(e.FIRST_VISIT) !== "1";
}
function re(t) {
	let n = ne(t);
	return n && t.setItem(e.FIRST_VISIT, "1"), n;
}
var ie = { setTimeout: (e, t) => setTimeout(e, t) };
function ae() {
	try {
		return crypto.randomUUID();
	} catch {
		return $();
	}
}
function $() {
	return Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
}
async function oe(e, t, n = {}) {
	t(!0);
	try {
		await e({
			timeoutMs: n.timeoutMs,
			onTimeout: () => {
				t(!1), n.onTimeout?.();
			}
		}) === !1 && t(!1);
	} catch (e) {
		console.warn("Service Worker update failed", e), t(!1);
	}
}
function se(e) {
	if (e.type.startsWith("touch")) {
		let t = e, n = t.touches[0] || t.changedTouches[0];
		return {
			x: n.clientX,
			y: n.clientY
		};
	}
	{
		let t = e;
		return {
			x: t.clientX,
			y: t.clientY
		};
	}
}
function ce(e, t, n, r, i) {
	let a = window.innerWidth || document.documentElement.clientWidth || 0, o = window.innerHeight || document.documentElement.clientHeight || 0, s = typeof n == "number" ? n : 0, c = r ? a - r - s : a - s, l = i ? o - i - s : o - s;
	return {
		x: Math.max(s, Math.min(c, e)),
		y: Math.max(s, Math.min(l, t))
	};
}
export { J as A, Q as B, j as C, G as D, f as E, K as F, i as H, q as I, Z as L, u as M, H as N, T as O, Y as P, X as R, te as S, y as T, a as U, W as V, c as W, O as _, se as a, S as b, re as c, C as d, k as f, D as g, M as h, $ as i, U as j, w as k, E as l, l as m, ie as n, oe as o, A as p, ae as r, B as s, ce as t, ee as u, P as v, L as w, V as x, N as y, z };

import { _t as e, it as t, xt as n, yt as r } from "./index-client-BT0G1IZp.js";
import { a as i, n as a } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as o } from "./esm-D0lnBI_d.js";
import { Z as s } from "./create-id-CKC7oW-9.js";
import { C as c } from "./constants-81dMk1ua.js";
import { l as ee } from "./nostrUtils-CQaga5_m.js";
import { A as l, B as te, C as ne, D as re, F as ie, I as ae, L as oe, M as se, N as ce, O as le, P as ue, R as de, T as u, U as fe, V as pe, W as me, _ as d, c as f, d as p, f as m, g as he, h as ge, j as _e, k as ve, l as ye, m as be, p as xe, u as Se, v as Ce, x as h, y as we } from "./appUtils-qT-VilDm.js";
import { a as Te, n as g, r as _, t as v } from "./embedProtocol-DFyXUM7b.js";
import { D as y } from "./mediaNodeUtils-Ea03xmA_.js";
import { a as b } from "./uploadStore.svelte-By2rDbTj.js";
import { r as x } from "./profileMention-CqIJe0O0.js";
var S = [
	c.LOCALE,
	c.THEME_MODE,
	c.DARK_MODE,
	c.CLIENT_TAG_ENABLED,
	c.QUOTE_NOTIFICATION_ENABLED,
	c.REPLY_NOTIFICATION_ENABLED,
	c.FAIL_CLOSED_CONTENT_WARNING,
	c.IMAGE_QUALITY_LEVEL,
	c.VIDEO_QUALITY_LEVEL,
	c.MEDIA_FREE_PLACEMENT,
	c.SHOW_MASCOT,
	c.SHOW_FLAVOR_TEXT,
	c.ACCENT_COLOR,
	c.BASE_COLOR,
	c.SETTINGS_PREFERENCE_METADATA
], C = [
	c.LOCALE,
	c.THEME_MODE,
	c.DARK_MODE,
	c.CLIENT_TAG_ENABLED,
	c.QUOTE_NOTIFICATION_ENABLED,
	c.REPLY_NOTIFICATION_ENABLED,
	c.IMAGE_QUALITY_LEVEL,
	c.VIDEO_QUALITY_LEVEL,
	c.MEDIA_FREE_PLACEMENT,
	c.SHOW_MASCOT,
	c.SHOW_FLAVOR_TEXT,
	c.ACCENT_COLOR,
	c.BASE_COLOR,
	c.SETTINGS_PREFERENCE_METADATA,
	c.LEGACY_IMAGE_COMPRESSION_LEVEL,
	c.LEGACY_VIDEO_COMPRESSION_LEVEL,
	c.FIRST_VISIT,
	c.SHARED_MEDIA_PROCESSED,
	c.FOOTER_SETTING_SHORTCUTS
], w = [c.FAIL_CLOSED_CONTENT_WARNING], T = [c.LEGACY_IMAGE_COMPRESSION_LEVEL, c.LEGACY_VIDEO_COMPRESSION_LEVEL], E = [...C, ...w], D = new Set(E);
function O(e) {
	return D.has(e);
}
function k(e) {
	return e.filter(O);
}
function Ee(e) {
	return Array.from(/* @__PURE__ */ new Set([...e, c.SETTINGS_PREFERENCE_METADATA]));
}
var De = 1e3, Oe = new Set(w);
function A(e) {
	return Oe.has(e);
}
function ke() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `storage-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function Ae(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	if (typeof t.timestamp != "number") return !1;
	if (t.values !== void 0) {
		if (typeof t.values != "object" || t.values === null || Array.isArray(t.values)) return !1;
		for (let [e, n] of Object.entries(t.values)) if (!O(e) || n !== null && typeof n != "string") return !1;
	}
	for (let e of ["applied", "removed"]) {
		let n = t[e];
		if (n !== void 0 && (!Array.isArray(n) || !n.every((e) => typeof e == "string" && O(e)))) return !1;
	}
	return !0;
}
function je(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	return typeof t.timestamp == "number" && typeof t.code == "string" && t.code.trim().length > 0 && (t.message === void 0 || typeof t.message == "string");
}
var j = new class {
	windowObj;
	console;
	requestTimeoutMs;
	trustedParentOrigin = null;
	isListening = !1;
	pendingRequests = /* @__PURE__ */ new Map();
	constructor(e = typeof window < "u" ? window : {}, t = typeof window < "u" ? window.console : {}, n = De) {
		this.windowObj = e, this.console = t, this.requestTimeoutMs = n;
	}
	initialize(e = {}) {
		if (!this.isInIframe()) return !1;
		let t = e.parentOrigin ?? _(e.locationSearch ?? this.windowObj.location?.search);
		return t ? (this.trustedParentOrigin = t, this.ensureMessageListener(), !0) : !1;
	}
	async get(e) {
		let t = k(e);
		if (t.length === 0) return {
			timestamp: Date.now(),
			values: {}
		};
		let { compatibleKeys: n, optionalKeys: r } = this.partitionKeys(t), i = [];
		n.length > 0 && i.push({
			required: !0,
			promise: this.sendRequest("storage.get", { keys: n })
		});
		for (let e of r) i.push({
			required: !1,
			promise: this.sendRequest("storage.get", { keys: [e] })
		});
		return this.combineStorageRequests(i);
	}
	persistLocalStorageKeys(e, t = i()) {
		let n = {}, r = [];
		for (let i of k(e)) {
			let e = t.getItem(i);
			e === null ? r.push(i) : n[i] = e;
		}
		Object.keys(n).length > 0 && this.set(n).catch(() => {}), r.length > 0 && this.remove(r).catch(() => {});
	}
	async set(e) {
		let t = {};
		for (let [n, r] of Object.entries(e)) O(n) && (t[n] = r);
		if (Object.keys(t).length === 0) return null;
		let n = {}, r = [];
		for (let [e, i] of Object.entries(t)) A(e) ? r.push([e, i]) : n[e] = i;
		let i = [];
		Object.keys(n).length > 0 && i.push({
			required: !0,
			promise: this.sendRequest("storage.set", { values: n })
		});
		for (let [e, t] of r) i.push({
			required: !1,
			promise: this.sendRequest("storage.set", { values: { [e]: t } })
		});
		return this.combineStorageRequests(i);
	}
	async remove(e) {
		let t = k(e);
		if (t.length === 0) return null;
		let { compatibleKeys: n, optionalKeys: r } = this.partitionKeys(t), i = [];
		n.length > 0 && i.push({
			required: !0,
			promise: this.sendRequest("storage.remove", { keys: n })
		});
		for (let e of r) i.push({
			required: !1,
			promise: this.sendRequest("storage.remove", { keys: [e] })
		});
		return this.combineStorageRequests(i);
	}
	applySnapshotToLocalStorage(e, t = i()) {
		if (!e) return [];
		let n = [];
		for (let [r, i] of Object.entries(e)) i !== null && O(r) && (t.setItem(r, i), n.push(r));
		return n;
	}
	async sendRequest(e, t) {
		if (!this.windowObj || !this.isInIframe() || !this.trustedParentOrigin) return Promise.reject({
			timestamp: Date.now(),
			code: "storage_parent_unavailable",
			message: "parent storage is not available"
		});
		let n = ke(), r = new Promise((e, t) => {
			let r = setTimeout(() => {
				this.pendingRequests.delete(n), t({
					timestamp: Date.now(),
					code: "storage_request_timeout",
					message: "parent storage request timed out"
				});
			}, this.requestTimeoutMs);
			this.pendingRequests.set(n, {
				resolve: e,
				reject: t,
				timeoutId: r
			});
		});
		try {
			this.windowObj.parent.postMessage({
				namespace: v,
				version: 1,
				type: e,
				requestId: n,
				payload: t
			}, this.trustedParentOrigin);
		} catch (e) {
			let t = this.pendingRequests.get(n);
			return t && (clearTimeout(t.timeoutId), this.pendingRequests.delete(n)), Promise.reject({
				timestamp: Date.now(),
				code: "storage_post_message_failed",
				message: e instanceof Error ? e.message : String(e)
			});
		}
		return r.catch((e) => {
			throw this.console.warn("親 storage request に失敗:", e), e;
		});
	}
	partitionKeys(e) {
		return {
			compatibleKeys: e.filter((e) => !A(e)),
			optionalKeys: e.filter(A)
		};
	}
	async combineStorageRequests(e) {
		let t = await Promise.allSettled(e.map(({ promise: e }) => e)), n = e.some(({ required: e }) => e), r = t.find((t, n) => e[n].required && t.status === "rejected");
		if (r?.status === "rejected") throw r.reason;
		let i = t.flatMap((e) => e.status === "fulfilled" ? [e.value] : []);
		if (!n && t.some((e) => e.status === "rejected")) {
			let e = t.find((e) => e.status === "rejected");
			if (e?.status === "rejected") throw e.reason;
		}
		if (i.length === 0) {
			let e = t.find((e) => e.status === "rejected");
			if (e?.status === "rejected") throw e.reason;
			return { timestamp: Date.now() };
		}
		let a = { timestamp: Date.now() };
		for (let e of i) e.values && (a.values = {
			...a.values,
			...e.values
		}), e.applied && (a.applied = [...a.applied ?? [], ...e.applied]), e.removed && (a.removed = [...a.removed ?? [], ...e.removed]);
		return a;
	}
	handleMessage = (e) => {
		let t = y(e, this.windowObj, this.trustedParentOrigin);
		if (!t || t.type !== "storage.result" && t.type !== "storage.error") return;
		if (g(t.type) && !Te(t.requestId)) {
			this.console.warn("requestId がない storage response を無視:", t);
			return;
		}
		if (!t.requestId) return;
		let n = this.pendingRequests.get(t.requestId);
		if (n) {
			if (t.type === "storage.result") {
				if (!Ae(t.payload)) {
					this.console.warn("不正な storage.result payload を無視:", t.payload);
					return;
				}
				clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), n.resolve(t.payload);
			} else je(t.payload) ? (clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), n.reject(t.payload)) : this.console.warn("不正な storage.error payload を無視:", t.payload);
		}
	};
	ensureMessageListener() {
		this.isListening ||= (this.windowObj?.addEventListener?.("message", this.handleMessage), !0);
	}
	isInIframe() {
		try {
			return this.windowObj?.self !== this.windowObj?.top;
		} catch {
			return !0;
		}
	}
}();
function M(e) {
	j.persistLocalStorageKeys(Ee(e));
}
function Me() {
	j.persistLocalStorageKeys([...S, ...T]);
}
function Ne() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function N(e) {
	return e === "dark" || e !== "light" && Ne();
}
function P(e) {
	let t = a().themeTarget;
	e ? (t.classList.add("dark"), t.classList.remove("light"), t.style.colorScheme = "dark") : (t.classList.add("light"), t.classList.remove("dark"), t.style.colorScheme = "light");
}
var F = i(), I = h(F), L = N(I), R = n(e(I)), z = n(e(L));
P(L), typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
	t(R) === "system" && (r(z, e.matches, !0), P(e.matches));
});
var B = {
	get value() {
		return t(R);
	},
	get isDark() {
		return t(z);
	},
	set: (e, t = "user") => {
		let n = te(F, e, t), i = N(n);
		r(R, n, !0), r(z, i, !0), P(i), M([c.THEME_MODE, c.DARK_MODE]);
	},
	reload: () => {
		let e = h(F), t = N(e);
		r(R, e, !0), r(z, t, !0), P(t);
	},
	reset: (e = "user") => {
		B.set("system", e);
	}
}, V = i();
function H() {
	let e = Se(V, navigator), t = p(V, e);
	return {
		locale: e,
		clientTagEnabled: ye(V),
		quoteNotificationEnabled: he(V),
		replyNotificationEnabled: d(V),
		failClosedContentWarning: m(V),
		imageQualityLevel: xe(V),
		videoQualityLevel: ne(V),
		mediaFreePlacement: ge(V),
		showMascot: we(V),
		showFlavorText: Ce(V),
		externalNostrClient: t.client,
		externalNostrClientCustomUrl: t.customUrlTemplate,
		localRelayUrl: a().runtimeKind === "standalone" ? be(V) : null
	};
}
var U = H(), W = n(e(U));
b.set(U.mediaFreePlacement);
function G(e) {
	b.set(e);
}
var K = {
	clientTagEnabled: {
		storageKeys: [c.CLIENT_TAG_ENABLED],
		apply: (e, t) => re(V, e, t)
	},
	quoteNotificationEnabled: {
		storageKeys: [c.QUOTE_NOTIFICATION_ENABLED],
		apply: (e, t) => ie(V, e, t)
	},
	replyNotificationEnabled: {
		storageKeys: [c.REPLY_NOTIFICATION_ENABLED],
		apply: (e, t) => ae(V, e, t)
	},
	failClosedContentWarning: {
		storageKeys: [c.FAIL_CLOSED_CONTENT_WARNING],
		apply: (e, t) => l(V, e, t)
	},
	imageQualityLevel: {
		storageKeys: [c.IMAGE_QUALITY_LEVEL, c.LEGACY_IMAGE_COMPRESSION_LEVEL],
		apply: (e, t) => _e(V, e, t)
	},
	videoQualityLevel: {
		storageKeys: [c.VIDEO_QUALITY_LEVEL, c.LEGACY_VIDEO_COMPRESSION_LEVEL],
		apply: (e, t) => pe(V, e, t)
	},
	mediaFreePlacement: {
		storageKeys: [c.MEDIA_FREE_PLACEMENT],
		apply: (e, t) => ue(V, e, t),
		afterApply: G
	},
	showMascot: {
		storageKeys: [c.SHOW_MASCOT],
		apply: (e, t) => de(V, e, t)
	},
	showFlavorText: {
		storageKeys: [c.SHOW_FLAVOR_TEXT],
		apply: (e, t) => oe(V, e, t)
	}
}, Pe = [
	"imageQualityLevel",
	"videoQualityLevel",
	"clientTagEnabled",
	"quoteNotificationEnabled",
	"replyNotificationEnabled",
	"mediaFreePlacement",
	"showMascot",
	"showFlavorText"
];
function q(e) {
	M(K[e].storageKeys);
}
function Fe(e) {
	return K[e];
}
function J(e, { source: n = "user", syncDocumentLang: r = !1 } = {}) {
	let i = ce(V, e, n);
	return t(W).locale = i, r && (a().themeTarget.lang = i), s.set(i), i;
}
function Y(e, n, r = "user") {
	let i = Fe(e), a = i.apply(n, r);
	return t(W)[e] = a, i.afterApply?.(a), a;
}
function Ie(e, t, n, r) {
	let i = e[t];
	i !== void 0 && (Y(t, i, n), r.push(t));
}
var X = {
	get localRelayUrl() {
		return t(W).localRelayUrl;
	},
	setLocalRelayUrl(e) {
		a().runtimeKind === "standalone" && (t(W).localRelayUrl = se(V, e));
	},
	get value() {
		return t(W);
	},
	reload() {
		r(W, H(), !0), G(t(W).mediaFreePlacement), s.set(t(W).locale);
	},
	get locale() {
		return t(W).locale;
	},
	set locale(e) {
		J(e), M([c.LOCALE]);
	},
	get clientTagEnabled() {
		return t(W).clientTagEnabled;
	},
	set clientTagEnabled(e) {
		Y("clientTagEnabled", e), q("clientTagEnabled");
	},
	get quoteNotificationEnabled() {
		return t(W).quoteNotificationEnabled;
	},
	get replyNotificationEnabled() {
		return t(W).replyNotificationEnabled;
	},
	set replyNotificationEnabled(e) {
		Y("replyNotificationEnabled", e), q("replyNotificationEnabled");
	},
	get failClosedContentWarning() {
		return t(W).failClosedContentWarning;
	},
	set failClosedContentWarning(e) {
		Y("failClosedContentWarning", e), q("failClosedContentWarning");
	},
	set quoteNotificationEnabled(e) {
		Y("quoteNotificationEnabled", e), q("quoteNotificationEnabled");
	},
	get imageQualityLevel() {
		return t(W).imageQualityLevel;
	},
	set imageQualityLevel(e) {
		Y("imageQualityLevel", e), q("imageQualityLevel");
	},
	get videoQualityLevel() {
		return t(W).videoQualityLevel;
	},
	set videoQualityLevel(e) {
		Y("videoQualityLevel", e), q("videoQualityLevel");
	},
	get mediaFreePlacement() {
		return t(W).mediaFreePlacement;
	},
	set mediaFreePlacement(e) {
		Y("mediaFreePlacement", e), q("mediaFreePlacement");
	},
	get showMascot() {
		return t(W).showMascot;
	},
	set showMascot(e) {
		Y("showMascot", e), q("showMascot");
	},
	get showFlavorText() {
		return t(W).showFlavorText;
	},
	set showFlavorText(e) {
		Y("showFlavorText", e), q("showFlavorText");
	},
	get externalNostrClient() {
		return t(W).externalNostrClient;
	},
	set externalNostrClient(e) {
		let n = ve(V, e);
		n && (t(W).externalNostrClient = n);
	},
	get externalNostrClientCustomUrl() {
		return t(W).externalNostrClientCustomUrl;
	},
	set externalNostrClientCustomUrl(e) {
		let n = le(V, e);
		n && (t(W).externalNostrClientCustomUrl = n);
	},
	applyParentSettings(e, t = "parentForced") {
		let n = [];
		return e.locale !== void 0 && (J(e.locale, {
			source: t,
			syncDocumentLang: !0
		}), n.push("locale")), e.themeMode !== void 0 && (B.set(e.themeMode, t), n.push("themeMode")), e.imageQualityLevel === void 0 && e.imageCompressionLevel !== void 0 && (e = {
			...e,
			imageQualityLevel: u(e.imageCompressionLevel)
		}), e.videoQualityLevel === void 0 && e.videoCompressionLevel !== void 0 && (e = {
			...e,
			videoQualityLevel: u(e.videoCompressionLevel)
		}), Pe.forEach((r) => {
			Ie(e, r, t, n);
		}), n.length > 0 && Me(), n;
	},
	applyStoredSnapshot() {
		X.reload(), B.reload();
	}
};
function Le() {
	let e = f(V);
	return j.persistLocalStorageKeys([c.FIRST_VISIT]), e;
}
function Z(e, t = []) {
	return ee({
		eventId: e.eventId,
		authorPubkey: e.pubkeyHex,
		kind: e.kind,
		acceptedRelays: e.acceptedRelays,
		relayHints: e.relayHints,
		writeRelays: t
	});
}
var Re = {
	nostter: "nostter",
	jumble: "Jumble",
	primal: "Primal",
	njump: "njump",
	lumilumi: "Lumilumi",
	custom: ""
};
function Q(e) {
	return e.client === "custom" ? me(e.customUrlTemplate) : fe[e.client];
}
function $(e, t) {
	if (!t) return null;
	let n = Q(e);
	if (!n) return null;
	let r = n.replace("{nevent}", t);
	try {
		return new URL(r).protocol === "https:" ? r : null;
	} catch {
		return null;
	}
}
function ze(e, t, n = []) {
	return $(t, Z(e, n));
}
function Be(e, t) {
	if (t.client === "primal") return `https://primal.net/p/${o.npubEncode(e.pubkey)}`;
	let n = x(e);
	return t.client === "jumble" ? `https://jumble.social/users/${n}` : $(t, t.client === "lumilumi" ? o.npubEncode(e.pubkey) : n) ?? `https://njump.me/${n}`;
}
function Ve(e, t, n) {
	if (!e) return null;
	switch (t.client) {
		case "nostter": return `https://nostter.app/search?q=${encodeURIComponent(`#${e}`)}`;
		case "jumble": return `https://jumble.social/notes?t=${encodeURIComponent(e.toLowerCase())}`;
		case "lumilumi": return `https://lumilumi.app/search?q=${encodeURIComponent(`t:${e} kind:${n || 1}`)}`;
		case "primal": return `https://primal.net/search/${encodeURIComponent(`#${e}`)}`;
		default: return null;
	}
}
function He(e) {
	if (e.client !== "custom") return Re[e.client];
	let t = Q(e);
	if (!t) return null;
	try {
		return new URL(t).hostname || null;
	} catch {
		return null;
	}
}
export { Z as a, B as c, E as d, He as i, M as l, ze as n, Le as o, Be as r, X as s, Ve as t, j as u };

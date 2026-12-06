import { bt as e, gt as t, it as n, vt as r } from "./index-client-CqCiFHFs.js";
import { a as i, n as a } from "./appRuntimeEnvironment-COhOGhyf.js";
import { n as o } from "./relayConfigUtils-DCjtcA7g.js";
import { Z as s } from "./create-id-Cd4xXLEB.js";
import { c as ee, d as te, l as ne, s as re, u as ie } from "./parentClientAuthService-BLvf_I3n.js";
import { S as c } from "./constants-BVQOlqEc.js";
import { r as l } from "./authStore.svelte-DKhDLY3m.js";
import { n as ae, t as oe } from "./hostRelayRuntime-IBhotscs.js";
import { A as se, B as ce, C as le, D as ue, F as de, I as fe, L as pe, M as me, N as he, O as ge, P as _e, R as ve, T as u, V as ye, _ as be, c as xe, d as Se, f as Ce, g as we, h as Te, j as Ee, k as De, l as Oe, m as ke, p as Ae, u as je, v as Me, x as d, y as Ne } from "./appUtils-BX40RgB6.js";
import { a as f } from "./uploadStore.svelte-DFl3AuO8.js";
var p = null, m = e(t([])), h = e(null), g = e(null), _ = e(!1), v = e(0), y = {
	pubkeyHex: null,
	generation: 0
};
function b(e) {
	return y = {
		pubkeyHex: e,
		generation: y.generation + 1
	}, y;
}
function x(e) {
	return y.pubkeyHex === e.pubkeyHex && y.generation === e.generation && l.value.isAuthenticated && l.value.pubkey === e.pubkeyHex;
}
var S = {
	get value() {
		return n(m);
	},
	set: (e) => {
		r(m, e, !0);
	}
}, C = {
	get value() {
		return n(h);
	},
	set: (e) => {
		r(h, e, !0);
	}
}, w = {
	get value() {
		return n(g);
	},
	set: (e) => {
		r(g, e, !0);
	}
}, Pe = {
	get value() {
		return n(_);
	},
	set: (e) => {
		r(_, e, !0);
	}
}, T = {
	get value() {
		return n(v);
	},
	set: (e) => {
		r(v, e, !0);
	}
};
function Fe(e) {
	p = e;
}
function E() {
	y = {
		...y,
		generation: y.generation + 1
	};
}
function D() {
	E(), y = {
		pubkeyHex: null,
		generation: y.generation
	}, n(g) !== "host" && (C.set(null), S.set([]), w.set(null));
}
function Ie(e) {
	E(), oe(e), C.set(e), S.set(o.extractWriteRelays(e)), w.set("host");
}
function Le() {
	ae(), n(g) === "host" && (E(), C.set(null), S.set([]), w.set(null));
}
async function Re(e) {
	if (n(g) === "host") return;
	if (!p || !e) {
		D();
		return;
	}
	let t = b(e);
	try {
		let n = await p.loadRelayConfigForUI(e);
		if (!x(t)) return;
		if (!n) {
			C.set(null), S.set([]);
			return;
		}
		C.set(n.relayConfig), S.set(n.writeRelays), w.set("user");
	} catch (e) {
		if (!x(t)) return;
		throw e;
	}
}
async function ze(e, t) {
	if (n(g) === "host" || !e || !l.value.isAuthenticated || l.value.pubkey !== e) return;
	let r = b(e);
	try {
		if (!x(r)) return;
		C.set(t), w.set("user");
		let e = o.extractWriteRelays(t);
		S.set(e), x(r) && T.set(n(v) + 1);
	} catch (e) {
		console.error("リレー設定の保存エラー:", e);
	}
}
var Be = [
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
], Ve = [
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
], O = [c.FAIL_CLOSED_CONTENT_WARNING], He = [c.LEGACY_IMAGE_COMPRESSION_LEVEL, c.LEGACY_VIDEO_COMPRESSION_LEVEL], k = [...Ve, ...O], A = new Set(k);
function j(e) {
	return A.has(e);
}
function M(e) {
	return e.filter(j);
}
function Ue(e) {
	return Array.from(/* @__PURE__ */ new Set([...e, c.SETTINGS_PREFERENCE_METADATA]));
}
var We = 1e3, Ge = new Set(O);
function N(e) {
	return Ge.has(e);
}
function Ke() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `storage-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function qe(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	if (typeof t.timestamp != "number") return !1;
	if (t.values !== void 0) {
		if (typeof t.values != "object" || t.values === null || Array.isArray(t.values)) return !1;
		for (let [e, n] of Object.entries(t.values)) if (!j(e) || n !== null && typeof n != "string") return !1;
	}
	for (let e of ["applied", "removed"]) {
		let n = t[e];
		if (n !== void 0 && (!Array.isArray(n) || !n.every((e) => typeof e == "string" && j(e)))) return !1;
	}
	return !0;
}
function Je(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	return typeof t.timestamp == "number" && typeof t.code == "string" && t.code.trim().length > 0 && (t.message === void 0 || typeof t.message == "string");
}
var P = new class {
	windowObj;
	console;
	requestTimeoutMs;
	trustedParentOrigin = null;
	isListening = !1;
	pendingRequests = /* @__PURE__ */ new Map();
	constructor(e = typeof window < "u" ? window : {}, t = typeof window < "u" ? window.console : {}, n = We) {
		this.windowObj = e, this.console = t, this.requestTimeoutMs = n;
	}
	initialize(e = {}) {
		if (!this.isInIframe()) return !1;
		let t = e.parentOrigin ?? ie(e.locationSearch ?? this.windowObj.location?.search);
		return t ? (this.trustedParentOrigin = t, this.ensureMessageListener(), !0) : !1;
	}
	async get(e) {
		let t = M(e);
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
		for (let i of M(e)) {
			let e = t.getItem(i);
			e === null ? r.push(i) : n[i] = e;
		}
		Object.keys(n).length > 0 && this.set(n).catch(() => {}), r.length > 0 && this.remove(r).catch(() => {});
	}
	async set(e) {
		let t = {};
		for (let [n, r] of Object.entries(e)) j(n) && (t[n] = r);
		if (Object.keys(t).length === 0) return null;
		let n = {}, r = [];
		for (let [e, i] of Object.entries(t)) N(e) ? r.push([e, i]) : n[e] = i;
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
		let t = M(e);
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
		for (let [r, i] of Object.entries(e)) i !== null && j(r) && (t.setItem(r, i), n.push(r));
		return n;
	}
	async sendRequest(e, t) {
		if (!this.windowObj || !this.isInIframe() || !this.trustedParentOrigin) return Promise.reject({
			timestamp: Date.now(),
			code: "storage_parent_unavailable",
			message: "parent storage is not available"
		});
		let n = Ke(), r = new Promise((e, t) => {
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
				namespace: ee,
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
			compatibleKeys: e.filter((e) => !N(e)),
			optionalKeys: e.filter(N)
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
		let t = re(e, this.windowObj, this.trustedParentOrigin);
		if (!t || t.type !== "storage.result" && t.type !== "storage.error") return;
		if (ne(t.type) && !te(t.requestId)) {
			this.console.warn("requestId がない storage response を無視:", t);
			return;
		}
		if (!t.requestId) return;
		let n = this.pendingRequests.get(t.requestId);
		if (n) {
			if (t.type === "storage.result") {
				if (!qe(t.payload)) {
					this.console.warn("不正な storage.result payload を無視:", t.payload);
					return;
				}
				clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), n.resolve(t.payload);
			} else Je(t.payload) ? (clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), n.reject(t.payload)) : this.console.warn("不正な storage.error payload を無視:", t.payload);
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
function F(e) {
	P.persistLocalStorageKeys(Ue(e));
}
function Ye() {
	P.persistLocalStorageKeys([...Be, ...He]);
}
function Xe() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function I(e) {
	return e === "dark" || e !== "light" && Xe();
}
function L(e) {
	let t = a().themeTarget;
	e ? (t.classList.add("dark"), t.classList.remove("light"), t.style.colorScheme = "dark") : (t.classList.add("light"), t.classList.remove("dark"), t.style.colorScheme = "light");
}
var R = i(), z = d(R), B = I(z), V = e(t(z)), H = e(t(B));
L(B), typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
	n(V) === "system" && (r(H, e.matches, !0), L(e.matches));
});
var U = {
	get value() {
		return n(V);
	},
	get isDark() {
		return n(H);
	},
	set: (e, t = "user") => {
		let n = ce(R, e, t), i = I(n);
		r(V, n, !0), r(H, i, !0), L(i), F([c.THEME_MODE, c.DARK_MODE]);
	},
	reload: () => {
		let e = d(R), t = I(e);
		r(V, e, !0), r(H, t, !0), L(t);
	},
	reset: (e = "user") => {
		U.set("system", e);
	}
}, W = i();
function G() {
	let e = je(W, navigator), t = Se(W, e);
	return {
		locale: e,
		clientTagEnabled: Oe(W),
		quoteNotificationEnabled: we(W),
		replyNotificationEnabled: be(W),
		failClosedContentWarning: Ce(W),
		imageQualityLevel: Ae(W),
		videoQualityLevel: le(W),
		mediaFreePlacement: Te(W),
		showMascot: Ne(W),
		showFlavorText: Me(W),
		externalNostrClient: t.client,
		externalNostrClientCustomUrl: t.customUrlTemplate,
		localRelayUrl: a().runtimeKind === "standalone" ? ke(W) : null
	};
}
var K = G(), q = e(t(K));
f.set(K.mediaFreePlacement);
function J(e) {
	f.set(e);
}
var Y = {
	clientTagEnabled: {
		storageKeys: [c.CLIENT_TAG_ENABLED],
		apply: (e, t) => ue(W, e, t)
	},
	quoteNotificationEnabled: {
		storageKeys: [c.QUOTE_NOTIFICATION_ENABLED],
		apply: (e, t) => de(W, e, t)
	},
	replyNotificationEnabled: {
		storageKeys: [c.REPLY_NOTIFICATION_ENABLED],
		apply: (e, t) => fe(W, e, t)
	},
	failClosedContentWarning: {
		storageKeys: [c.FAIL_CLOSED_CONTENT_WARNING],
		apply: (e, t) => se(W, e, t)
	},
	imageQualityLevel: {
		storageKeys: [c.IMAGE_QUALITY_LEVEL, c.LEGACY_IMAGE_COMPRESSION_LEVEL],
		apply: (e, t) => Ee(W, e, t)
	},
	videoQualityLevel: {
		storageKeys: [c.VIDEO_QUALITY_LEVEL, c.LEGACY_VIDEO_COMPRESSION_LEVEL],
		apply: (e, t) => ye(W, e, t)
	},
	mediaFreePlacement: {
		storageKeys: [c.MEDIA_FREE_PLACEMENT],
		apply: (e, t) => _e(W, e, t),
		afterApply: J
	},
	showMascot: {
		storageKeys: [c.SHOW_MASCOT],
		apply: (e, t) => ve(W, e, t)
	},
	showFlavorText: {
		storageKeys: [c.SHOW_FLAVOR_TEXT],
		apply: (e, t) => pe(W, e, t)
	}
}, Ze = [
	"imageQualityLevel",
	"videoQualityLevel",
	"clientTagEnabled",
	"quoteNotificationEnabled",
	"replyNotificationEnabled",
	"mediaFreePlacement",
	"showMascot",
	"showFlavorText"
];
function X(e) {
	F(Y[e].storageKeys);
}
function Qe(e) {
	return Y[e];
}
function Z(e, { source: t = "user", syncDocumentLang: r = !1 } = {}) {
	let i = he(W, e, t);
	return n(q).locale = i, r && (a().themeTarget.lang = i), s.set(i), i;
}
function Q(e, t, r = "user") {
	let i = Qe(e), a = i.apply(t, r);
	return n(q)[e] = a, i.afterApply?.(a), a;
}
function $e(e, t, n, r) {
	let i = e[t];
	i !== void 0 && (Q(t, i, n), r.push(t));
}
var $ = {
	get localRelayUrl() {
		return n(q).localRelayUrl;
	},
	setLocalRelayUrl(e) {
		a().runtimeKind === "standalone" && (n(q).localRelayUrl = me(W, e));
	},
	get value() {
		return n(q);
	},
	reload() {
		r(q, G(), !0), J(n(q).mediaFreePlacement), s.set(n(q).locale);
	},
	get locale() {
		return n(q).locale;
	},
	set locale(e) {
		Z(e), F([c.LOCALE]);
	},
	get clientTagEnabled() {
		return n(q).clientTagEnabled;
	},
	set clientTagEnabled(e) {
		Q("clientTagEnabled", e), X("clientTagEnabled");
	},
	get quoteNotificationEnabled() {
		return n(q).quoteNotificationEnabled;
	},
	get replyNotificationEnabled() {
		return n(q).replyNotificationEnabled;
	},
	set replyNotificationEnabled(e) {
		Q("replyNotificationEnabled", e), X("replyNotificationEnabled");
	},
	get failClosedContentWarning() {
		return n(q).failClosedContentWarning;
	},
	set failClosedContentWarning(e) {
		Q("failClosedContentWarning", e), X("failClosedContentWarning");
	},
	set quoteNotificationEnabled(e) {
		Q("quoteNotificationEnabled", e), X("quoteNotificationEnabled");
	},
	get imageQualityLevel() {
		return n(q).imageQualityLevel;
	},
	set imageQualityLevel(e) {
		Q("imageQualityLevel", e), X("imageQualityLevel");
	},
	get videoQualityLevel() {
		return n(q).videoQualityLevel;
	},
	set videoQualityLevel(e) {
		Q("videoQualityLevel", e), X("videoQualityLevel");
	},
	get mediaFreePlacement() {
		return n(q).mediaFreePlacement;
	},
	set mediaFreePlacement(e) {
		Q("mediaFreePlacement", e), X("mediaFreePlacement");
	},
	get showMascot() {
		return n(q).showMascot;
	},
	set showMascot(e) {
		Q("showMascot", e), X("showMascot");
	},
	get showFlavorText() {
		return n(q).showFlavorText;
	},
	set showFlavorText(e) {
		Q("showFlavorText", e), X("showFlavorText");
	},
	get externalNostrClient() {
		return n(q).externalNostrClient;
	},
	set externalNostrClient(e) {
		let t = De(W, e);
		t && (n(q).externalNostrClient = t);
	},
	get externalNostrClientCustomUrl() {
		return n(q).externalNostrClientCustomUrl;
	},
	set externalNostrClientCustomUrl(e) {
		let t = ge(W, e);
		t && (n(q).externalNostrClientCustomUrl = t);
	},
	applyParentSettings(e, t = "parentForced") {
		let n = [];
		return e.locale !== void 0 && (Z(e.locale, {
			source: t,
			syncDocumentLang: !0
		}), n.push("locale")), e.themeMode !== void 0 && (U.set(e.themeMode, t), n.push("themeMode")), e.imageQualityLevel === void 0 && e.imageCompressionLevel !== void 0 && (e = {
			...e,
			imageQualityLevel: u(e.imageCompressionLevel)
		}), e.videoQualityLevel === void 0 && e.videoCompressionLevel !== void 0 && (e = {
			...e,
			videoQualityLevel: u(e.videoCompressionLevel)
		}), Ze.forEach((r) => {
			$e(e, r, t, n);
		}), n.length > 0 && Ye(), n;
	},
	applyStoredSnapshot() {
		$.reload(), U.reload();
	}
};
function et() {
	let e = xe(W);
	return P.persistLocalStorageKeys([c.FIRST_VISIT]), e;
}
export { Fe as _, P as a, Le as c, Re as d, w as f, ze as g, D as h, F as i, E as l, T as m, $ as n, k as o, C as p, U as r, Ie as s, et as t, Pe as u, S as v };

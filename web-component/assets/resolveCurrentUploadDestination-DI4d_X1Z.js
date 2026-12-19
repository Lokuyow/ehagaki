import { i as e } from "./rolldown-runtime-WgG54Hy5.js";
import { t } from "./typeGuards-sYrWcEbK.js";
import { a as n } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as r, d as i } from "./esm-D0lnBI_d.js";
import { c as a, i as o } from "./base-C4OMcPUH.js";
import { n as s } from "./relayConfigUtils-DCjtcA7g.js";
import { t as c } from "./ipaddr-CYBla8IF.js";
import { i as l, n as u, r as d, t as f } from "./uploadOperation-Dz6z8i7n.js";
import { f as p, m, p as h, r as ee } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { c as g, n as _, o as te, r as ne, s as re } from "./parentClientAuthService-aW-xXED_.js";
import { C as ie, O as ae, T as v, k as oe, w as se } from "./constants-81dMk1ua.js";
import { d as ce, r as le } from "./ehagakiDb-Db6fb6pk.js";
import { l as ue } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { r as de } from "./authStore.svelte-mgRwc_mX.js";
import { u as fe } from "./appUtils-qT-VilDm.js";
import { a as pe, n as me, r as he, t as ge } from "./embedProtocol-DFyXUM7b.js";
import { D as _e } from "./mediaNodeUtils-Ea03xmA_.js";
import { t as ve } from "./postMediaCacheUtils-C1o4HXI4.js";
import { n as ye, t as be } from "./signedEventResultValidator-BzoY3cr9.js";
import { t as xe } from "./fileUtils-DzTVUO2M.js";
var y = /* @__PURE__ */ e(c(), 1), Se = "__ehagaki_global__", b = {
	maxUploadSize: null,
	supportedMimeTypes: [],
	supportsDelete: !1,
	supportsList: !1,
	supportsMirror: !1,
	supportsMediaOptimization: !1,
	authRequired: !0,
	source: "preset"
}, x = {
	id: "files-sovbit-host",
	name: "files.sovbit.host",
	protocol: "blossom",
	serverUrl: "https://files.sovbit.host",
	capabilities: {
		...b,
		supportedMimeTypes: ["image/*", "video/*"]
	}
};
function S(e) {
	try {
		let t = new URL(e).toString().replace(/\/$/, "");
		return [
			x.serverUrl,
			`${x.serverUrl}/upload`,
			`${x.serverUrl}/api/v2/media`
		].includes(t);
	} catch {
		return !1;
	}
}
function C(e) {
	if (e.protocol !== "nip96" || !S(e.serverUrl) || e.resolvedUploadUrl && !S(e.resolvedUploadUrl) || e.nip96ServerUrl && !S(e.nip96ServerUrl)) return e;
	let { resolvedUploadUrl: t, nip96ServerUrl: n, nip96UrlMode: r, ...i } = e;
	return {
		...i,
		name: x.name,
		protocol: "blossom",
		serverUrl: x.serverUrl,
		presetId: x.id,
		capabilities: {
			...x.capabilities,
			supportedMimeTypes: [...x.capabilities.supportedMimeTypes]
		},
		auth: { type: "blossom-bud11" }
	};
}
var Ce = {
	"https://nostr.build/api/v2/nip96/upload": "nostr-build",
	"https://share.yabu.me/api/v2/media": "share-yabu-me",
	"https://nostpic.com/api/v2/media": "nostpic-com",
	"https://nostrcheck.me/api/v2/media": "nostrcheck-me"
}, we = {
	"https://share.yabu.me/api/v2/media": "https://yabu.me/api/v2/media",
	"https://nostrcheck.me/api/v2/media": "https://cdn.nostrcheck.me/",
	"https://nostr.build/api/v2/nip96/upload": "https://nostr.build/api/v2/nip96/upload",
	"https://nostpic.com/api/v2/media": "https://nostpic.com/api/v2/media"
};
function w(e) {
	let t = oe.find((t) => t.url === e);
	if (!t) throw Error(`Missing NIP-96 upload endpoint preset: ${e}`);
	return {
		id: Ce[t.url] ?? "custom",
		name: t.label,
		protocol: "nip96",
		serverUrl: t.url,
		resolvedUploadUrl: we[t.url] ?? t.url,
		nip96ServerUrl: new URL(t.url).origin,
		capabilities: {
			...b,
			supportedMimeTypes: ["image/*", "video/*"],
			source: "preset"
		}
	};
}
function Te(e) {
	if (!e) return null;
	try {
		return new URL(k(e)).host || null;
	} catch {
		return null;
	}
}
function T(e) {
	let t = A(e);
	return t ? t.name : e.presetId && e.presetId !== "custom" ? Te(e.serverUrl) ?? e.fallbackName?.trim() ?? k(e.serverUrl) ?? "Custom NIP-96" : Te(e.resolvedUploadUrl) ?? Te(e.serverUrl) ?? e.fallbackName?.trim() ?? k(e.serverUrl) ?? "Custom NIP-96";
}
function Ee(e) {
	return e === "ja" ? ["share-yabu-me", "blossom-band"] : ["blossom-band", "share-yabu-me"];
}
function De(e) {
	for (let t of Ee(e)) {
		let e = E.find((e) => e.id === t);
		if (e) return e;
	}
	return E[0] ?? null;
}
var E = [
	w("https://share.yabu.me/api/v2/media"),
	{
		id: "cdn-nostrcheck-me",
		name: "cdn.nostrcheck.me",
		protocol: "blossom",
		serverUrl: "https://cdn.nostrcheck.me",
		capabilities: { ...b }
	},
	w("https://nostrcheck.me/api/v2/media"),
	{
		id: "blossom-band",
		name: "blossom.band",
		protocol: "blossom",
		serverUrl: "https://blossom.band",
		capabilities: {
			...b,
			supportsDelete: !0,
			supportsList: !1
		}
	},
	{
		id: "nostr-download",
		name: "nostr.download",
		protocol: "blossom",
		serverUrl: "https://nostr.download",
		capabilities: { ...b }
	},
	{
		id: "blossom-primal-net",
		name: "blossom.primal.net",
		protocol: "blossom",
		serverUrl: "https://blossom.primal.net",
		capabilities: { ...b }
	},
	w("https://nostr.build/api/v2/nip96/upload"),
	w("https://nostpic.com/api/v2/media"),
	x
];
function D() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `upload-destination-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function O(e) {
	return e || "__ehagaki_global__";
}
function k(e) {
	let t = e.trim();
	if (!t) return "";
	try {
		let e = new URL(t);
		return e.hash = "", e.toString().replace(/\/$/, "");
	} catch {
		return t;
	}
}
function Oe(e) {
	if (!e) return null;
	if (S(e)) return x;
	let t = k(e);
	return E.find((e) => e !== x && k(e.serverUrl) === t) || (E.find((e) => e.resolvedUploadUrl && k(e.resolvedUploadUrl) === t) ?? null);
}
function A(e) {
	if (!e.presetId || e.presetId === "custom") return null;
	let t = E.find((t) => t.id === e.presetId);
	if (!t || t.protocol !== e.protocol) return null;
	let n = k(e.serverUrl);
	return k(t.serverUrl) === n || t.resolvedUploadUrl !== void 0 && k(t.resolvedUploadUrl) === n ? t : null;
}
function ke(e) {
	let t = e.now ?? Date.now(), n = k(e.preset.serverUrl);
	return {
		id: D(),
		pubkeyHex: e.pubkeyHex ?? null,
		name: T({
			serverUrl: n,
			resolvedUploadUrl: e.preset.resolvedUploadUrl,
			fallbackName: e.preset.name,
			protocol: e.preset.protocol,
			presetId: e.preset.id
		}),
		protocol: e.preset.protocol,
		serverUrl: n,
		...e.preset.resolvedUploadUrl ? { resolvedUploadUrl: e.preset.resolvedUploadUrl } : {},
		...e.preset.nip96ServerUrl ? {
			nip96ServerUrl: e.preset.nip96ServerUrl,
			nip96UrlMode: "direct"
		} : {},
		presetId: e.preset.id,
		isDefault: e.isDefault ?? !1,
		enabled: !0,
		createdAt: t,
		updatedAt: t,
		capabilities: { ...e.preset.capabilities },
		auth: { type: e.preset.protocol === "blossom" ? "blossom-bud11" : "nip98" },
		schemaVersion: 1
	};
}
function j(e) {
	let t = e.endpoint.trim(), n = t ? Oe(t) : De(e.locale);
	if (n) return ke({
		preset: n,
		pubkeyHex: e.pubkeyHex,
		isDefault: !0,
		now: e.now
	});
	let r = t || ae(e.locale), i = e.now ?? Date.now();
	return {
		id: D(),
		pubkeyHex: e.pubkeyHex ?? null,
		name: T({
			serverUrl: r,
			fallbackName: "Custom NIP-96"
		}),
		protocol: "nip96",
		serverUrl: k(r),
		resolvedUploadUrl: r,
		presetId: "custom",
		isDefault: !0,
		enabled: !0,
		createdAt: i,
		updatedAt: i,
		capabilities: {
			...b,
			supportedMimeTypes: ["image/*", "video/*"]
		},
		auth: { type: "nip98" },
		schemaVersion: 1
	};
}
var Ae = 1e3, je = /* @__PURE__ */ new Set(["uploadDestinations"]);
function Me() {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `idb-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function Ne(e) {
	return typeof e == "string" && je.has(e);
}
function Pe(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function Fe(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function Ie(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	return (typeof t.maxUploadSize == "number" || t.maxUploadSize === null) && Fe(t.supportedMimeTypes) && typeof t.supportsDelete == "boolean" && typeof t.supportsList == "boolean" && typeof t.supportsMirror == "boolean" && typeof t.supportsMediaOptimization == "boolean" && typeof t.authRequired == "boolean" && typeof t.source == "string" && (t.lastCheckedAt === void 0 || typeof t.lastCheckedAt == "number");
}
function Le(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e, n = t.auth;
	return typeof t.id == "string" && (typeof t.pubkeyHex == "string" || t.pubkeyHex === null) && typeof t.scopeKey == "string" && (t.scopeKey === "__ehagaki_global__" || t.scopeKey === t.pubkeyHex) && typeof t.name == "string" && typeof t.protocol == "string" && typeof t.serverUrl == "string" && (t.resolvedUploadUrl === void 0 || typeof t.resolvedUploadUrl == "string") && (t.nip96ServerUrl === void 0 || typeof t.nip96ServerUrl == "string") && (t.nip96UrlMode === void 0 || t.nip96UrlMode === "direct" || t.nip96UrlMode === "discovery") && (t.presetId === void 0 || typeof t.presetId == "string") && typeof t.isDefault == "boolean" && typeof t.enabled == "boolean" && (t.sortIndex === void 0 || typeof t.sortIndex == "number") && typeof t.createdAt == "number" && typeof t.updatedAt == "number" && Ie(t.capabilities) && typeof n == "object" && !!n && typeof n.type == "string" && t.schemaVersion === 1;
}
function Re(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	return typeof t.timestamp != "number" || !Ne(t.store) || !Pe(t.scopeKey) || t.applied !== void 0 && typeof t.applied != "boolean" ? !1 : t.records === void 0 ? !0 : Array.isArray(t.records) ? t.store === "uploadDestinations" && t.records.every(Le) : !1;
}
function ze(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = e;
	return typeof t.timestamp == "number" && typeof t.code == "string" && t.code.trim().length > 0 && (t.message === void 0 || typeof t.message == "string") && (t.store === void 0 || Ne(t.store)) && (t.scopeKey === void 0 || Pe(t.scopeKey));
}
var Be = new class {
	windowObj;
	console;
	requestTimeoutMs;
	trustedParentOrigin = null;
	isListening = !1;
	pendingRequests = /* @__PURE__ */ new Map();
	parentSupport = "unknown";
	constructor(e = typeof window < "u" ? window : {}, t = typeof window < "u" ? window.console : {}, n = Ae) {
		this.windowObj = e, this.console = t, this.requestTimeoutMs = n;
	}
	initialize(e = {}) {
		if (!this.isInIframe()) return !1;
		let t = e.parentOrigin ?? he(e.locationSearch ?? this.windowObj.location?.search);
		return t ? (this.trustedParentOrigin = t, this.ensureMessageListener(), !0) : !1;
	}
	async getUploadDestinationsSnapshot(e) {
		let t = await this.sendRequest("idb.getSnapshot", {
			store: "uploadDestinations",
			scopeKey: e
		});
		return t.records === void 0 ? null : t.records;
	}
	async setUploadDestinationsSnapshot(e, t) {
		return this.sendRequest("idb.setSnapshot", {
			store: "uploadDestinations",
			scopeKey: e,
			records: t
		});
	}
	async sendRequest(e, t) {
		if (!this.windowObj || !this.isInIframe() || !this.trustedParentOrigin || e === "idb.getSnapshot" && this.parentSupport === "unsupported") return Promise.reject({
			timestamp: Date.now(),
			code: "idb_parent_unavailable",
			message: "parent indexedDB storage is not available",
			store: t.store,
			scopeKey: t.scopeKey
		});
		let n = Me(), r = new Promise((e, r) => {
			let i = setTimeout(() => {
				this.pendingRequests.delete(n), this.parentSupport === "unknown" && (this.parentSupport = "unsupported"), r({
					timestamp: Date.now(),
					code: "idb_request_timeout",
					message: "parent indexedDB request timed out",
					store: t.store,
					scopeKey: t.scopeKey
				});
			}, this.requestTimeoutMs);
			this.pendingRequests.set(n, {
				resolve: e,
				reject: r,
				timeoutId: i,
				store: t.store,
				scopeKey: t.scopeKey
			});
		});
		try {
			this.windowObj.parent.postMessage({
				namespace: ge,
				version: 1,
				type: e,
				requestId: n,
				payload: t
			}, this.trustedParentOrigin);
		} catch (e) {
			let r = this.pendingRequests.get(n);
			return r && (clearTimeout(r.timeoutId), this.pendingRequests.delete(n)), Promise.reject({
				timestamp: Date.now(),
				code: "idb_post_message_failed",
				message: e instanceof Error ? e.message : String(e),
				store: t.store,
				scopeKey: t.scopeKey
			});
		}
		return r.catch((e) => {
			throw this.console.warn("親 IndexedDB request に失敗:", e), e;
		});
	}
	handleMessage = (e) => {
		let t = _e(e, this.windowObj, this.trustedParentOrigin);
		if (!t || t.type !== "idb.result" && t.type !== "idb.error") return;
		if (me(t.type) && !pe(t.requestId)) {
			this.console.warn("requestId がない idb response を無視:", t);
			return;
		}
		if (!t.requestId) return;
		this.parentSupport = "supported";
		let n = this.pendingRequests.get(t.requestId);
		if (n) {
			if (t.type === "idb.result") {
				if (!Re(t.payload)) {
					this.console.warn("不正な idb.result payload を無視:", t.payload);
					return;
				}
				if (clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), t.payload.store !== n.store || t.payload.scopeKey !== n.scopeKey) {
					n.reject({
						timestamp: Date.now(),
						code: "idb_response_mismatch",
						message: "parent indexedDB response does not match the request",
						store: n.store,
						scopeKey: n.scopeKey
					});
					return;
				}
				n.resolve(t.payload);
			} else ze(t.payload) ? (clearTimeout(n.timeoutId), this.pendingRequests.delete(t.requestId), n.reject(t.payload)) : this.console.warn("不正な idb.error payload を無視:", t.payload);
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
}(), M = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e, this.name = "Nip96UrlPolicyError";
	}
};
function Ve(e) {
	let t = e.indexOf("#");
	return t >= 0 ? e.slice(0, t) : e;
}
function He(e) {
	return e.trim().replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
}
function Ue(e) {
	let t = e.trim().toLowerCase().replace(/\.$/, "");
	if (!t) return "local-or-private";
	if (t === "localhost" || t.endsWith(".localhost")) return "loopback";
	if (t.endsWith(".local")) return "local-or-private";
	let n = He(t);
	if (y.isValid(n)) try {
		let e = y.parse(n);
		return e.kind() === "ipv6" && e.isIPv4MappedAddress() ? e.toIPv4Address().range() === "loopback" ? "loopback" : e.toIPv4Address().range() === "unicast" ? "public" : "local-or-private" : e.range() === "loopback" ? "loopback" : e.range() === "unicast" ? "public" : "local-or-private";
	} catch {
		return "local-or-private";
	}
	return t.includes(".") ? "public" : "local-or-private";
}
function N(e, t) {
	let n = Ve(e.trim());
	if (!n) throw new M(t, "A NIP-96 URL is required");
	let r;
	try {
		r = new URL(n);
	} catch {
		throw new M(t, "NIP-96 URLs must be absolute HTTP(S) URLs");
	}
	if (r.protocol !== "http:" && r.protocol !== "https:") throw new M(t, "NIP-96 URLs must use HTTP(S)");
	if (r.username || r.password) throw new M(t, "NIP-96 URLs must not include user information");
	return {
		requestUrl: n,
		parsed: r
	};
}
function P(e) {
	let t = e.protocol;
	return {
		url: e.toString(),
		origin: e.origin,
		protocol: t,
		networkScope: Ue(e.hostname)
	};
}
function We(e, t) {
	return e.origin === t.origin;
}
function F(e) {
	let { parsed: t } = N(e, "invalid-upload-destination-url");
	return P(t);
}
function Ge(e) {
	let { parsed: t } = N(e.rawUrl, "invalid-processing-url"), n = P(t), r = We(n, e.trustedUploadUrl);
	if (!r && n.networkScope !== "public") throw new M("server-local-url-not-allowed", "The upload server returned a local or private processing URL");
	if (!r && n.protocol !== "https:") throw new M("invalid-processing-url", "Cross-origin processing URLs must use HTTPS");
	return {
		...n,
		sameOrigin: r
	};
}
function I(e) {
	let { parsed: t } = N(e.rawUrl, "invalid-processing-url"), n = P(t);
	if (We(n, e.trustedUploadUrl)) return n;
	if (n.networkScope !== "public" || n.protocol !== "https:") throw new M("server-local-url-not-allowed", "Discovery must not redirect to a local, private, or insecure URL");
	return n;
}
function L(e) {
	let { requestUrl: t, parsed: n } = N(e.rawUrl, "invalid-media-url"), r = P(n), i = We(r, e.trustedUploadUrl);
	if (!i && r.networkScope !== "public") throw new M("server-local-url-not-allowed", "The upload server returned a local or private media URL");
	let a = e.pageProtocol ?? (typeof location < "u" ? location.protocol : null), o = a === "https:" && r.protocol === "http:" && r.networkScope === "loopback" && i && e.trustedUploadUrl.networkScope === "loopback";
	if (a === "https:" && r.protocol === "http:" && !o) throw new M("insecure-media-url", "HTTP media URLs cannot be used from an HTTPS page");
	return {
		...r,
		url: t
	};
}
function R(e) {
	let t = F(e);
	if (t.protocol !== "https:" || t.networkScope !== "public") throw Error("invalid_server_url");
	let n = new URL(t.url);
	if (n.pathname !== "/" || n.search || n.hash) throw Error("invalid_server_url");
	return t.origin;
}
function z(e) {
	let t = e.nip96ServerUrl ?? A(e)?.nip96ServerUrl ?? e.serverUrl;
	return e.nip96UrlMode === "discovery" ? R(t) : t;
}
var Ke = {
	async getSnapshot(e) {
		return Be.getUploadDestinationsSnapshot(e);
	},
	async setSnapshot(e, t) {
		await Be.setUploadDestinationsSnapshot(e, t);
	}
};
function qe(e) {
	if (e !== void 0) try {
		return JSON.parse(JSON.stringify(e));
	} catch {
		return;
	}
}
function Je(e) {
	let t = qe(e.raw);
	return {
		maxUploadSize: e.maxUploadSize ?? null,
		supportedMimeTypes: [...e.supportedMimeTypes],
		supportsDelete: !!e.supportsDelete,
		supportsList: !!e.supportsList,
		supportsMirror: !!e.supportsMirror,
		supportsMediaOptimization: !!e.supportsMediaOptimization,
		authRequired: !!e.authRequired,
		...e.lastCheckedAt === void 0 ? {} : { lastCheckedAt: e.lastCheckedAt },
		source: e.source,
		...t === void 0 ? {} : { raw: t }
	};
}
function Ye(e) {
	return e = C(e), {
		id: e.id,
		pubkeyHex: e.pubkeyHex ?? null,
		name: T({
			serverUrl: e.serverUrl,
			resolvedUploadUrl: e.resolvedUploadUrl,
			fallbackName: e.name,
			protocol: e.protocol,
			presetId: e.presetId
		}),
		protocol: e.protocol,
		serverUrl: e.serverUrl.trim(),
		...e.resolvedUploadUrl ? { resolvedUploadUrl: e.resolvedUploadUrl } : {},
		...e.nip96ServerUrl ? { nip96ServerUrl: e.nip96ServerUrl } : {},
		...e.nip96UrlMode ? { nip96UrlMode: e.nip96UrlMode } : {},
		...e.presetId ? { presetId: e.presetId } : {},
		isDefault: !!e.isDefault,
		enabled: !!e.enabled,
		...e.sortIndex === void 0 ? {} : { sortIndex: e.sortIndex },
		createdAt: e.createdAt,
		updatedAt: e.updatedAt,
		capabilities: Je(e.capabilities),
		auth: { type: e.auth.type },
		schemaVersion: 1
	};
}
function B(e) {
	let t = Ye(e);
	return {
		...t,
		scopeKey: O(t.pubkeyHex),
		schemaVersion: 1
	};
}
function Xe(e) {
	if (e.protocol !== "blossom") return e;
	let t = Oe(e.serverUrl);
	if (!t || t.id !== "share-yabu-me") return e;
	let n = ke({
		preset: t,
		pubkeyHex: e.pubkeyHex,
		isDefault: e.isDefault,
		now: e.updatedAt
	});
	return {
		...e,
		name: T({
			serverUrl: n.serverUrl,
			resolvedUploadUrl: n.resolvedUploadUrl,
			fallbackName: e.name,
			protocol: n.protocol,
			presetId: n.presetId
		}),
		protocol: n.protocol,
		serverUrl: n.serverUrl,
		...n.resolvedUploadUrl ? { resolvedUploadUrl: n.resolvedUploadUrl } : {},
		presetId: n.presetId,
		auth: n.auth,
		capabilities: e.capabilities.source === "preset" ? n.capabilities : e.capabilities
	};
}
function V(e) {
	let { scopeKey: t, ...n } = e, r = C(Xe(n)), i = A(r);
	return i ? {
		...r,
		name: i.name
	} : r;
}
function H(e, t) {
	if (e.enabled !== t.enabled) return e.enabled ? -1 : 1;
	let n = e.sortIndex ?? e.createdAt, r = t.sortIndex ?? t.createdAt;
	return n === r ? e.createdAt === t.createdAt ? e.name.localeCompare(t.name) : e.createdAt - t.createdAt : n - r;
}
function Ze(e, t) {
	return e.resolvedUploadUrl === t || e.serverUrl === t || e.protocol === "blossom" && e.serverUrl === "https://files.sovbit.host" && S(t);
}
function Qe(e, t, n) {
	if (t.protocol !== "nip96" || t.createdAt !== t.updatedAt) return null;
	for (let r of Ee(n)) {
		let n = e.filter((e) => e.enabled && e.presetId === r && e.updatedAt > t.updatedAt).sort((e, t) => t.updatedAt - e.updatedAt);
		if (n[0]) return n[0];
	}
	return null;
}
var $e = new class {
	db;
	now;
	getStorage;
	parentSync;
	getNavigator;
	syncedParentScopes = /* @__PURE__ */ new Set();
	parentMissingScopes = /* @__PURE__ */ new Set();
	forcedUploadEndpoints = /* @__PURE__ */ new Map();
	constructor(e = le, t = Date.now, r = () => n(), i = Ke, a = () => typeof navigator < "u" ? navigator : { language: "en" }) {
		this.db = e, this.now = t, this.getStorage = r, this.parentSync = i, this.getNavigator = a;
	}
	async getAll(e = null) {
		await this.loadParentSnapshot(e), await this.ensureUserScopeInitialized(e), await this.ensureLegacyUploadEndpointMigrated(e);
		let t = O(e), n = await this.db.uploadDestinations.where("scopeKey").equals(t).toArray();
		return await this.persistParentSnapshotIfMissing(t, n), n.map(V).sort(H);
	}
	async getDefault(e = null) {
		let t = await this.getAll(e), n = this.getLocale(), r = t.find((e) => e.enabled && e.isDefault);
		if (r) {
			let i = Qe(t, r, n);
			return i ? (await this.setDefault(i.id, e), {
				...i,
				isDefault: !0
			}) : r;
		}
		let i = t.find((e) => e.enabled);
		if (i) return await this.setDefault(i.id, e), {
			...i,
			isDefault: !0
		};
		let a = j({
			endpoint: this.getStorage().getItem(ie.UPLOAD_ENDPOINT) ?? "",
			locale: n,
			pubkeyHex: e,
			now: this.now()
		});
		return await this.put(a), a;
	}
	async put(e) {
		let t = {
			...Ye(e),
			updatedAt: e.updatedAt || this.now()
		};
		await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			t.isDefault && await this.clearDefault(t.pubkeyHex), await this.db.uploadDestinations.put(B(t));
		}), await this.persistParentSnapshot(O(t.pubkeyHex));
	}
	async delete(e) {
		let t = await this.db.uploadDestinations.get(e);
		if (t) {
			if (await this.db.uploadDestinations.delete(e), t.isDefault) {
				let e = await this.db.uploadDestinations.where("scopeKey").equals(t.scopeKey).filter((e) => e.enabled).first();
				e && await this.setDefault(e.id, t.pubkeyHex);
			}
			await this.persistParentSnapshot(t.scopeKey);
		}
	}
	async move(e, t, n = null) {
		let r = O(n), i = (await this.db.uploadDestinations.where("scopeKey").equals(r).toArray()).map(V).sort(H), a = i.findIndex((t) => t.id === e), o = t === "up" ? a - 1 : a + 1;
		if (a < 0 || o < 0 || o >= i.length) return;
		let s = [...i];
		[s[a], s[o]] = [s[o], s[a]];
		let c = this.now();
		await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			await Promise.all(s.map((t, n) => this.db.uploadDestinations.put(B({
				...t,
				sortIndex: n,
				updatedAt: t.id === e ? c : t.updatedAt
			}))));
		}), await this.persistParentSnapshot(r);
	}
	async replaceBlossomServers(e, t) {
		let n = O(e);
		await this.loadParentSnapshot(e), await this.ensureUserScopeInitialized(e);
		let r = (await this.db.uploadDestinations.where("scopeKey").equals(n).toArray()).map(V).sort(H), i = r.filter((e) => e.protocol !== "blossom"), a = new Map(r.filter((e) => e.protocol === "blossom").map((e) => [k(e.serverUrl), e])), o = r.some((e) => e.protocol === "blossom" && e.isDefault), s = i.some((e) => e.isDefault), c = this.now(), l = [...new Set(t.map(k).filter((e) => !!e))].map((t, n) => ({
			...a.get(t) ?? this.createBud03BlossomDestination({
				pubkeyHex: e,
				serverUrl: t,
				now: c,
				index: n
			}),
			pubkeyHex: e,
			protocol: "blossom",
			serverUrl: t,
			enabled: !0,
			isDefault: s ? !1 : o ? n === 0 : !1,
			sortIndex: n,
			updatedAt: c
		})), u = [...l, ...i.map((e, t) => ({
			...e,
			sortIndex: l.length + t
		}))];
		if (!u.some((e) => e.isDefault)) {
			let e = u.find((e) => e.enabled);
			e && (e.isDefault = !0);
		}
		return await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			await this.db.uploadDestinations.where("scopeKey").equals(n).delete(), u.length > 0 && await this.db.uploadDestinations.bulkPut(u.map(B));
		}), await this.persistParentSnapshot(n), u.sort(H);
	}
	async setDefault(e, t = null) {
		let n = O(t), r = this.now();
		await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			let t = await this.db.uploadDestinations.where("scopeKey").equals(n).toArray();
			await Promise.all(t.map((t) => this.db.uploadDestinations.put({
				...t,
				isDefault: t.id === e,
				enabled: t.id === e || t.enabled,
				updatedAt: t.id === e ? r : t.updatedAt
			})));
		}), await this.persistParentSnapshot(n);
	}
	async updateTestCapabilities(e, t, n) {
		await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			n();
			let r = await this.db.uploadDestinations.get(e.id), i = r ? V(r) : void 0;
			n(), i && i.pubkeyHex === e.pubkeyHex && i.updatedAt === e.updatedAt && i.protocol === e.protocol && i.serverUrl === e.serverUrl && i.resolvedUploadUrl === e.resolvedUploadUrl && i.nip96ServerUrl === e.nip96ServerUrl && i.nip96UrlMode === e.nip96UrlMode && (await this.db.uploadDestinations.put(B({
				...i,
				capabilities: t,
				updatedAt: this.now()
			})), n());
		}), n(), await this.persistParentSnapshot(O(e.pubkeyHex));
	}
	async applyRelayServerLists(e, t, n) {
		n(), await this.getAll(e), n();
		let r = O(e), i = await this.db.transaction("rw", this.db.uploadDestinations, async () => {
			n();
			let i = await this.db.uploadDestinations.where("scopeKey").equals(r).toArray();
			n();
			let a = i.map(V).sort(H), o = Math.max(this.now(), ...a.map((e) => e.updatedAt + 1)), s = /* @__PURE__ */ new Set(), c = {}, l = t.nip96?.filter((e) => S(e.serverUrl) && S(e.apiUrl)) ?? [], u = t.blossom ?? (l.length ? a.filter((e) => e.protocol === "blossom").map((e) => e.serverUrl) : void 0), d = u === void 0 ? void 0 : [.../* @__PURE__ */ new Set([...u, ...l.map(() => "https://files.sovbit.host")])], f = t.nip96?.filter((e) => !l.includes(e));
			for (let t of ["blossom", "nip96"]) {
				let n = t === "blossom" ? d?.map((e) => ({
					serverUrl: e,
					apiUrl: void 0
				})) : f;
				n !== void 0 && (c[t] = n.map((n, r) => {
					let i = a.filter((e) => e.protocol === t && !s.has(e.id)), c = i.filter((e) => {
						try {
							return k(t === "nip96" ? z(e) : e.serverUrl) === k(n.serverUrl);
						} catch {
							return !1;
						}
					}), l = t === "nip96" ? i.filter((e) => {
						try {
							return F(e.resolvedUploadUrl || e.serverUrl).url === n.apiUrl;
						} catch {
							return !1;
						}
					}) : [], u = c.find((e) => e.isDefault && e.enabled) ?? c[0] ?? (l.length === 1 ? l[0] : void 0);
					u && s.add(u.id);
					let d = this.createBud03BlossomDestination({
						pubkeyHex: e,
						serverUrl: n.serverUrl,
						now: o,
						index: r
					});
					return {
						...u ?? {
							...d,
							id: D(),
							protocol: t,
							auth: { type: t === "nip96" ? "nip98" : "blossom-bud11" }
						},
						...t === "nip96" ? {
							nip96ServerUrl: n.serverUrl,
							nip96UrlMode: u?.nip96UrlMode ?? (u ? "direct" : "discovery"),
							...!u || u.nip96UrlMode === "discovery" ? {
								serverUrl: n.serverUrl,
								resolvedUploadUrl: n.apiUrl
							} : {}
						} : { serverUrl: n.serverUrl },
						updatedAt: o
					};
				}));
			}
			let p = {
				blossom: [...c.blossom ?? []],
				nip96: [...c.nip96 ?? []]
			}, m = {
				blossom: a.filter((e) => e.protocol === "blossom").length,
				nip96: a.filter((e) => e.protocol === "nip96").length
			}, h = [];
			for (let e of a) {
				let t = e.protocol;
				if (t === "custom-http" || c[t] === void 0) {
					h.push(e);
					continue;
				}
				let n = p[t].shift();
				n && h.push(n), --m[t] === 0 && h.push(...p[t].splice(0));
			}
			h.push(...p.blossom, ...p.nip96);
			let ee = a.find((e) => e.enabled && e.isDefault), g = h.find((e) => e.enabled && e.id === ee?.id) ?? h.find((e) => e.enabled);
			g || (g = j({
				endpoint: this.getStorage().getItem(ie.UPLOAD_ENDPOINT) ?? "",
				locale: this.getLocale(),
				pubkeyHex: e,
				now: o
			}), h.push(g));
			let _ = g.id, te = h.map((e, t) => ({
				...e,
				sortIndex: t,
				isDefault: e.id === _,
				...e.id === _ ? { updatedAt: o } : {}
			}));
			return n(), await this.db.uploadDestinations.where("scopeKey").equals(r).delete(), n(), await this.db.uploadDestinations.bulkPut(te.map(B)), n(), te.sort(H);
		});
		return n(), await this.persistParentSnapshot(r), i;
	}
	async applyUploadEndpointPreference({ endpoint: e, mode: t, pubkeyHex: n = null }) {
		let r = O(n);
		t === "forced" && this.forcedUploadEndpoints.set(r, {
			endpoint: e,
			pubkeyHex: n
		}), await this.loadParentSnapshot(n);
		let i = await this.db.uploadDestinations.where("scopeKey").equals(r).toArray();
		if (t === "default" && i.some((e) => e.enabled)) {
			await this.persistParentSnapshotIfMissing(r, i);
			let e = i.map(V);
			return e.find((e) => e.enabled && e.isDefault) ?? e.find((e) => e.enabled) ?? null;
		}
		let a = i.map(V).find((t) => Ze(t, e));
		if (a) return await this.setDefault(a.id, n), await this.markLegacyUploadEndpointMigrated(r), {
			...a,
			isDefault: !0,
			enabled: !0
		};
		let o = j({
			endpoint: e,
			locale: this.getLocale(),
			pubkeyHex: n,
			now: this.now()
		});
		return await this.put(o), await this.markLegacyUploadEndpointMigrated(r), o;
	}
	async clearDefault(e) {
		let t = O(e), n = await this.db.uploadDestinations.where("scopeKey").equals(t).toArray();
		await Promise.all(n.filter((e) => e.isDefault).map((e) => this.db.uploadDestinations.put({
			...e,
			isDefault: !1
		})));
	}
	async ensureLegacyUploadEndpointMigrated(e) {
		let t = O(e);
		if ((await this.db.legacyImportState.get(this.getLegacyUploadEndpointMigrationKey(t)))?.done === !0) return;
		if (await this.db.uploadDestinations.where("scopeKey").equals(t).count() > 0) {
			await this.markLegacyUploadEndpointMigrated(t);
			return;
		}
		let n = j({
			endpoint: this.getStorage().getItem(ie.UPLOAD_ENDPOINT) ?? "",
			locale: this.getLocale(),
			pubkeyHex: e === "__ehagaki_global__" ? null : e,
			now: this.now()
		});
		await this.db.transaction("rw", this.db.uploadDestinations, this.db.legacyImportState, async () => {
			(await this.db.legacyImportState.get(this.getLegacyUploadEndpointMigrationKey(t)))?.done !== !0 && (await this.db.uploadDestinations.where("scopeKey").equals(t).count() === 0 && await this.db.uploadDestinations.put(B(n)), await this.db.legacyImportState.put({
				id: this.getLegacyUploadEndpointMigrationKey(t),
				done: !0,
				updatedAt: this.now()
			}));
		});
	}
	async ensureUserScopeInitialized(e) {
		if (!e) return;
		let t = O(e);
		if (await this.db.uploadDestinations.where("scopeKey").equals(t).count() > 0) {
			await this.markLegacyUploadEndpointMigrated(t);
			return;
		}
		await this.ensureLegacyUploadEndpointMigrated(null);
		let n = await this.db.uploadDestinations.where("scopeKey").equals(Se).toArray();
		if (n.length === 0) return;
		let r = this.now(), i = n.map(V).sort(H).map((t, n) => B({
			...t,
			id: this.createScopedDestinationId(e, t.id),
			pubkeyHex: e,
			sortIndex: t.sortIndex ?? n,
			updatedAt: r
		}));
		await this.db.transaction("rw", this.db.uploadDestinations, this.db.legacyImportState, async () => {
			(await this.db.legacyImportState.get(this.getLegacyUploadEndpointMigrationKey(t)))?.done !== !0 && (await this.db.uploadDestinations.bulkPut(i), await this.db.legacyImportState.put({
				id: this.getLegacyUploadEndpointMigrationKey(t),
				done: !0,
				updatedAt: r
			}));
		}), await this.persistParentSnapshot(t, i);
	}
	createScopedDestinationId(e, t) {
		return `${e.slice(0, 16)}-${t}`;
	}
	createBud03BlossomDestination(e) {
		let t = (() => {
			try {
				return new URL(e.serverUrl).host;
			} catch {
				return e.serverUrl;
			}
		})();
		return {
			id: this.createScopedDestinationId(e.pubkeyHex, `bud03-${e.index}-${t}`),
			pubkeyHex: e.pubkeyHex,
			name: t,
			protocol: "blossom",
			serverUrl: e.serverUrl,
			presetId: "custom",
			isDefault: !1,
			enabled: !0,
			sortIndex: e.index,
			createdAt: e.now,
			updatedAt: e.now,
			capabilities: {
				maxUploadSize: null,
				supportedMimeTypes: [],
				supportsDelete: !1,
				supportsList: !1,
				supportsMirror: !1,
				supportsMediaOptimization: !1,
				authRequired: !0,
				source: "preset"
			},
			auth: { type: "blossom-bud11" },
			schemaVersion: 1
		};
	}
	getLegacyUploadEndpointMigrationKey(e) {
		return ue(e);
	}
	getLocale() {
		return fe(this.getStorage(), this.getNavigator());
	}
	async markLegacyUploadEndpointMigrated(e) {
		await this.db.legacyImportState.put({
			id: this.getLegacyUploadEndpointMigrationKey(e),
			done: !0,
			updatedAt: this.now()
		});
	}
	async loadParentSnapshot(e) {
		if (!this.parentSync) return;
		let t = O(e);
		if (this.syncedParentScopes.has(t)) return;
		this.syncedParentScopes.add(t);
		try {
			let e = await this.parentSync.getSnapshot(t);
			if (e === null) {
				this.parentMissingScopes.add(t);
				return;
			}
			let n = e.filter((e) => e.scopeKey === t).map((e) => B(V(e)));
			await this.db.transaction("rw", this.db.uploadDestinations, async () => {
				await this.db.uploadDestinations.where("scopeKey").equals(t).delete(), n.length > 0 && await this.db.uploadDestinations.bulkPut(n);
			});
		} catch {
			this.syncedParentScopes.delete(t);
			return;
		}
		let n = this.forcedUploadEndpoints.get(t);
		if (n) try {
			await this.applyUploadEndpointPreference({
				...n,
				mode: "forced"
			});
		} catch {}
	}
	async persistParentSnapshotIfMissing(e, t) {
		this.parentMissingScopes.has(e) && (await this.persistParentSnapshot(e, t), this.parentMissingScopes.delete(e));
	}
	async persistParentSnapshot(e, t) {
		if (this.parentSync) try {
			let n = t ?? await this.db.uploadDestinations.where("scopeKey").equals(e).toArray();
			this.parentSync.setSnapshot(e, n.map((e) => B(V(e)))).catch(() => void 0);
		} catch {}
	}
}();
function et(e, t, n) {
	let r = new MessageChannel(), i = r.port1;
	return new Promise((a) => {
		let o = !1, s, c = (e) => {
			o || (o = !0, clearTimeout(s), i.onmessage = null, i.onmessageerror = null, i.close?.(), a(e));
		};
		s = setTimeout(() => c({ status: "timeout" }), n), i.onmessage = (e) => c({
			status: "reply",
			data: e.data
		}), i.onmessageerror = (e) => c({
			status: "error",
			error: e
		});
		try {
			e.postMessage(t, [r.port2]);
		} catch (e) {
			c({
				status: "error",
				error: e
			});
		}
	});
}
var tt = 22242;
function nt(e, t) {
	return {
		kind: tt,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var rt = new TextEncoder(), it = new TextDecoder("utf-8", { fatal: !0 });
function at(e) {
	let t = "", n = 32768;
	for (let r = 0; r < e.length; r += n) t += String.fromCharCode(...e.subarray(r, r + n));
	return btoa(t);
}
function ot(e) {
	if (!e || !/^[A-Za-z0-9+/_-]*={0,2}$/.test(e)) throw Error("Invalid Blossom authorization");
	let t = e.indexOf("="), n = t === -1 ? e : e.slice(0, t), r = t === -1 ? 0 : e.length - t, i = /[+/]/.test(n), a = /[-_]/.test(n), o = n.length % 4;
	if (i && a || o === 1 || r > 0 && e.length % 4 != 0 || r === 1 && o !== 3 || r === 2 && o !== 2) throw Error("Invalid Blossom authorization");
	let s = n.replace(/-/g, "+").replace(/_/g, "/"), c = (4 - s.length % 4) % 4;
	try {
		let e = atob(`${s}${"=".repeat(c)}`);
		return Uint8Array.from(e, (e) => e.charCodeAt(0));
	} catch {
		throw Error("Invalid Blossom authorization");
	}
}
function st(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Invalid Blossom authorization");
	let t = e;
	if (typeof t.id != "string" || typeof t.pubkey != "string" || typeof t.sig != "string" || typeof t.kind != "number" || typeof t.created_at != "number" || typeof t.content != "string" || !Array.isArray(t.tags)) throw Error("Invalid Blossom authorization");
}
function ct(e) {
	if (typeof e != "string") throw Error("Invalid Blossom authorization");
	let t = e.trim().match(/^([^\s]+)[ \t]+([^\s]+)$/);
	if (!t || t[1].toLowerCase() !== "nostr") throw Error("Invalid Blossom authorization");
	let n = ot(t[2]), r;
	try {
		r = it.decode(n);
	} catch {
		throw Error("Invalid Blossom authorization");
	}
	try {
		st(JSON.parse(r));
	} catch {
		throw Error("Invalid Blossom authorization");
	}
	return n;
}
function lt(e) {
	return at(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function ut(e, t) {
	return `Nostr ${t !== void 0 && new URL(t).origin === "https://blossom.primal.net" ? at(e) : lt(e)}`;
}
function dt(e, t) {
	return ut(rt.encode(e), t);
}
function ft(e, t) {
	return ut(ct(e), t);
}
var U = class extends Error {
	constructor(e) {
		super(e), this.name = "BlossomDescriptorValidationError";
	}
};
function pt(e) {
	let t = e.trim().toLowerCase().replace(/\.$/, "");
	if (!t) return "local-or-private";
	if (t === "localhost" || t.endsWith(".localhost")) return "loopback";
	if (t.endsWith(".local")) return "local-or-private";
	let n = t.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
	if (y.isValid(n)) try {
		let e = y.parse(n);
		if (e.kind() === "ipv6" && e.isIPv4MappedAddress()) {
			let t = e.toIPv4Address().range();
			return t === "loopback" ? "loopback" : t === "unicast" ? "public" : "local-or-private";
		}
		return e.range() === "loopback" ? "loopback" : e.range() === "unicast" ? "public" : "local-or-private";
	} catch {
		return "local-or-private";
	}
	return t.includes(".") ? "public" : "local-or-private";
}
function mt(e, t) {
	if (!e.trim()) throw new U(`Blossom descriptor ${t} is required`);
	let n;
	try {
		n = new URL(e.trim());
	} catch {
		throw new U(`Blossom descriptor ${t} must be an absolute HTTP(S) URL`);
	}
	if (n.protocol !== "http:" && n.protocol !== "https:") throw new U(`Blossom descriptor ${t} must use HTTP(S)`);
	if (n.username || n.password) throw new U(`Blossom descriptor ${t} must not include user information`);
	return n;
}
function ht(e) {
	let t = mt(e.rawUrl, "url"), n = mt(e.trustedServerUrl, "server URL"), r = t.origin === n.origin, i = pt(t.hostname), a = pt(n.hostname);
	if (!r && i !== "public") throw new U("Blossom descriptor URL must not target a cross-origin local or private host");
	if (!r && t.protocol !== "https:") throw new U("Cross-origin Blossom descriptor URLs must use HTTPS");
	let o = e.pageProtocol ?? (typeof location < "u" ? location.protocol : null), s = o === "https:" && t.protocol === "http:" && i === "loopback" && r && a === "loopback";
	if (o === "https:" && t.protocol === "http:" && !s) throw new U("HTTP Blossom descriptor URLs cannot be used from an HTTPS page");
	let c;
	try {
		c = decodeURIComponent(t.pathname);
	} catch {
		throw new U("Blossom descriptor URL contains an invalid blob path");
	}
	let l = c.slice(1);
	if (l.includes("/") || !l.startsWith(`${e.expectedSha256}.`) || l.length === e.expectedSha256.length + 1) throw new U("Blossom descriptor URL must identify the uploaded SHA-256 blob with a file extension");
	return t.hash = "", t.toString();
}
function gt(e) {
	let t = e.descriptor;
	if (!t || typeof t != "object") throw new U("Blossom descriptor must be an object");
	if (typeof t.sha256 != "string" || t.sha256 !== e.expectedSha256) throw new U("Blossom descriptor sha256 does not match the uploaded blob");
	if (typeof t.size != "number" || !Number.isFinite(t.size) || t.size !== e.expectedSize) throw new U("Blossom descriptor size does not match the uploaded blob");
	if (typeof t.type != "string" || !t.type.trim()) throw new U("Blossom descriptor type must be a non-empty string");
	if (typeof t.uploaded != "number" || !Number.isFinite(t.uploaded) || t.uploaded <= 0) throw new U("Blossom descriptor uploaded must be a positive Unix timestamp");
	if (typeof t.url != "string") throw new U("Blossom descriptor url is required");
	return {
		url: ht({
			rawUrl: t.url,
			expectedSha256: e.expectedSha256,
			trustedServerUrl: e.trustedServerUrl,
			pageProtocol: e.pageProtocol
		}),
		sha256: t.sha256,
		size: t.size,
		type: t.type,
		uploaded: t.uploaded
	};
}
function _t(e) {
	return {
		url: e.url,
		x: e.sha256,
		size: String(e.size),
		m: e.type
	};
}
var W = class extends Error {
	code;
	status;
	diagnostic;
	retryAt;
	constructor(e, t, n, r) {
		super(e), this.code = e, this.status = t, this.diagnostic = n, this.retryAt = r, this.name = "UploadMediaError";
	}
};
function G(e) {
	return i(e) ? e.toLowerCase() : null;
}
function K(e) {
	return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 ? e : void 0;
}
function q(e) {
	if (d(e.signal), e.assertSession(), !G(e.expectedPubkey)) throw new W("authentication");
}
function vt(e) {
	try {
		let t = new URL(F(e).url);
		if (t.pathname !== "/" || t.search) throw Error();
		return t.origin;
	} catch {
		throw new W("invalidDestination");
	}
}
function J(e, t) {
	if (q(e), t.protocol !== e.destination.protocol || t.destinationId !== e.destination.id || t.serverUrl !== e.destination.serverUrl) throw new W("invalidDestination");
	try {
		let n = F(e.destination.serverUrl);
		if (I({
			rawUrl: t.endpoint,
			trustedUploadUrl: n
		}).url !== t.endpoint || t.protocol === "blossom" && t.endpoint !== `${vt(t.serverUrl)}/`) throw Error();
	} catch {
		throw new W("invalidDestination");
	}
}
function yt(e, t) {
	let n = G(e.deleteId?.sha256);
	if (!n || e.protocol !== t.protocol || e.deleteId?.protocol !== t.protocol || e.destinationId !== t.destinationId || e.serverUrl !== t.serverUrl) throw new W("invalidResponse");
	return n;
}
async function bt(e, t) {
	q(e);
	try {
		let n = await t();
		if (q(e), !n) throw new W("authentication");
		return n;
	} catch {
		throw d(e.signal), new W("authentication");
	}
}
function xt(e, t, n) {
	let r = e.status, i = t && [
		404,
		405,
		501
	].includes(r) ? "unavailable" : r === 401 ? "authentication" : r === 403 ? "forbidden" : r === 402 ? "payment" : r === 429 ? "rateLimited" : r >= 500 ? "serverError" : "invalidResponse", a = e.headers.get("X-Reason") ?? "";
	if (n) {
		a = a.replaceAll(n, "[redacted]");
		let e = n.replace(/^Nostr\s+/i, "");
		e && (a = a.replaceAll(e, "[redacted]"));
	}
	a = a.replace(/Nostr\s+[A-Za-z0-9+/_=-]+/gi, "[redacted]").replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 200);
	let o = e.headers.get("Retry-After"), s = o && /^\d+$/.test(o) ? Date.now() + Number(o) * 1e3 : o ? Date.parse(o) : void 0;
	return new W(i, r, a || void 0, s !== void 0 && Number.isFinite(s) ? s : void 0);
}
async function Y(e, t, n, r, i) {
	q(e);
	try {
		i?.();
	} catch {
		throw d(e.signal), new W("authentication");
	}
	n === "DELETE" && e.onDeleteDispatched?.();
	let a;
	try {
		a = await e.fetch(t, {
			method: n,
			headers: { Authorization: r },
			signal: e.signal,
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error",
			cache: "no-store"
		});
	} catch {
		throw n === "GET" && d(e.signal), new W(n === "DELETE" ? "unknownDelete" : "network");
	}
	if (n === "GET" && q(e), !a.ok) throw xt(a, n === "GET", r);
	return a;
}
async function St(e, t = !1) {
	try {
		return await e.json();
	} catch {
		throw new W(t ? "unknownDelete" : "invalidResponse");
	}
}
function Ct(e) {
	return e instanceof W ? e : new W(e instanceof p ? "authentication" : "network");
}
function wt(e, t, n) {
	let r = typeof e.mime == "string" ? e.mime.split(";")[0].trim().toLowerCase() : "", i = typeof e.url == "string" ? e.url : "", a = r ? /^image\/[a-z0-9!#$&^_.+-]+$/.test(r) ? "image" : /^video\/[a-z0-9!#$&^_.+-]+$/.test(r) ? "video" : /^audio\/[a-z0-9!#$&^_.+-]+$/.test(r) ? "audio" : "unknown" : e.mime === void 0 ? ve({ url: i }) : "unknown";
	if (a !== "image" && a !== "video" && a !== "audio") return null;
	let o = G(e.hash), s = null;
	try {
		t.protocol === "blossom" ? o && (s = ht({
			rawUrl: i,
			expectedSha256: o,
			trustedServerUrl: t.serverUrl
		})) : s = L({
			rawUrl: i,
			trustedUploadUrl: F(t.endpoint)
		}).url;
	} catch {}
	let c = K(e.size), l = K(e.uploaded);
	return {
		id: o ? `${t.destinationId}:${o}:${s ?? "missing-url"}` : n,
		destinationId: t.destinationId,
		protocol: t.protocol,
		serverUrl: t.serverUrl,
		kind: a,
		url: s,
		...r ? { mimeType: r } : {},
		...c === void 0 ? {} : { size: c },
		...l !== void 0 && Number.isFinite((/* @__PURE__ */ new Date(l * 1e3)).getTime()) ? { uploadedAt: l } : {},
		deleteId: o ? {
			protocol: t.protocol,
			sha256: o
		} : null
	};
}
var Tt = class {
	context;
	operation;
	constructor(e, t) {
		this.context = e, this.operation = t;
	}
	assertOperationActive() {
		d(this.operation?.signal), this.operation?.expectedPubkey && this.assertCurrentSession(this.operation.expectedPubkey);
	}
	assertCurrentSession(e) {
		h(this.context.authState, e);
	}
	async getEventSigner(e) {
		this.assertOperationActive();
		let t = e ?? m(this.context.authState);
		this.assertCurrentSession(t);
		let n = await f(this.getSessionEventSigner(t), this.operation?.signal);
		return this.assertOperationActive(), this.assertCurrentSession(t), this.createSessionBoundSigner(n, t);
	}
	async getSessionEventSigner(e) {
		let { authState: t } = this.context, n = t.value;
		if (!n.isAuthenticated || n.pubkey !== e) throw new p();
		let r = await g({
			auth: n,
			pubkey: e,
			getCurrentAuth: () => t.value,
			isActive: () => !this.operation?.signal?.aborted,
			providers: this.context.signerProviders
		});
		if (n.type === "nip46" && this.assertOperationActive(), !r.ok) throw new p();
		return r.signer;
	}
	createSessionBoundSigner(e, t) {
		return {
			getPublicKey: async () => {
				this.assertOperationActive(), this.assertCurrentSession(t);
				let n = await f(e.getPublicKey(), this.operation?.signal);
				if (this.assertOperationActive(), this.assertCurrentSession(t), n !== t) throw new p();
				return n;
			},
			signEvent: async (n) => {
				this.assertOperationActive(), this.assertCurrentSession(t);
				let r = be(n), i = await f(e.signEvent(r.signerTemplate), this.operation?.signal);
				this.assertOperationActive(), this.assertCurrentSession(t);
				let a = ye(r.expectedTemplate, i, t);
				return this.assertOperationActive(), this.assertCurrentSession(t), a;
			}
		};
	}
	async buildAuthHeader(e, t = "POST", n) {
		this.assertOperationActive();
		let r = m(this.context.authState), i = await this.getEventSigner(r);
		this.assertCurrentSession(r);
		let { getToken: a } = await import("./nip98-DsHw1La8.js");
		this.assertOperationActive(), this.assertCurrentSession(r);
		let o = await a(e, t, async (e) => await i.signEvent(e), !0, ...n ? [n] : []);
		return this.assertOperationActive(), this.assertCurrentSession(r), o;
	}
	async getBlossomSigner() {
		this.assertOperationActive();
		let e = m(this.context.authState);
		return await this.getEventSigner(e);
	}
	async createBlossomManagementAuthorization(e) {
		this.assertOperationActive();
		let t = new URL(vt(e.serverUrl)), n = G(e.sha256);
		if (e.action === "delete" && !n) throw Error("Invalid management hash");
		let r = () => {
			this.assertOperationActive(), this.assertCurrentSession(e.expectedPubkey);
		};
		r();
		let i = await this.getEventSigner(e.expectedPubkey), a = Math.floor(Date.now() / 1e3), o = a + 60, s = [
			["t", e.action],
			["server", t.hostname.toLowerCase()],
			["expiration", String(o)]
		];
		e.action === "delete" && s.push(["x", n]);
		let c = await i.signEvent({
			kind: 24242,
			created_at: a,
			tags: s,
			content: e.action === "list" ? `List uploaded media on ${t.origin}` : `Delete uploaded ${e.kind ?? "media"} from ${t.origin}`
		});
		r();
		let l = () => {
			if (r(), Math.floor(Date.now() / 1e3) >= o) throw Error("Authorization expired");
		};
		return l(), {
			authorization: dt(JSON.stringify(c), t.origin),
			assertSession: l
		};
	}
	async buildBlossomAuthorizationHeader(e) {
		this.assertOperationActive(), e.contentType, e.contentLength;
		let t = m(this.context.authState), n = await this.getEventSigner(t);
		this.assertCurrentSession(t);
		let r = Math.floor(Date.now() / 1e3), i = [["expiration", String(r + 60)], ["t", e.method]];
		e.sha256 && i.push(["x", e.sha256]);
		let a = await n.signEvent({
			kind: 24242,
			created_at: r,
			content: "Check Blossom upload availability",
			tags: i
		});
		return this.assertOperationActive(), this.assertCurrentSession(t), dt(JSON.stringify(a), e.serverUrl);
	}
	async createBlossomConnectionTestAuthorization(e) {
		this.assertOperationActive();
		let t = m(this.context.authState), n = await this.buildBlossomAuthorizationHeader(e);
		return this.assertOperationActive(), this.assertCurrentSession(t), {
			authorization: n,
			assertSession: () => this.assertCurrentSession(t)
		};
	}
};
function X(e, t) {
	if (!Array.isArray(e)) throw Error("Invalid NIP-42 authentication event");
	let n = e.find((e) => Array.isArray(e) && e[0] === t);
	if (!n || typeof n[1] != "string" || !n[1]) throw Error("Invalid NIP-42 authentication event");
	return n[1];
}
function Et(e, n, r, i) {
	if (!t(e) || e.kind !== 22242 || e.content !== "" || X(e.tags, "relay") !== n || X(e.tags, "challenge") !== r) throw Error("Invalid NIP-42 authentication event");
	if (i && e.pubkey !== i) throw Error("Authentication required");
}
function Dt(e, t, n = {}) {
	let r = new Tt(e), i = (t) => h(e.authState, t);
	return (e) => ({ signer: {
		getPublicKey: async () => (i(t), t),
		signEvent: async (a) => {
			i(t);
			let o = X(a.tags, "challenge"), c = X(a.tags, "relay"), l = s.normalizeExternalRelayUrl(e), u = s.normalizeExternalRelayUrl(c);
			if (!l || u !== l) throw Error("Invalid NIP-42 authentication event");
			Et(a, c, o), n.waitForDemand && (await n.waitForDemand(l), i(t));
			let d = nt(c, o);
			try {
				console.debug("nip42_auth_sign_requested", {
					method: "sign_event:22242",
					stage: "start"
				});
				let e = await r.getEventSigner(t);
				i(t);
				let n = await e.signEvent(d);
				return i(t), Et(n, c, o, t), console.debug("nip42_auth_sign_succeeded", {
					method: "sign_event:22242",
					stage: "success"
				}), {
					id: n.id,
					sig: n.sig,
					kind: a.kind,
					tags: n.tags,
					pubkey: n.pubkey,
					content: n.content,
					created_at: n.created_at
				};
			} catch (e) {
				throw console.warn("nip42_auth_sign_failed", {
					method: "sign_event:22242",
					stage: "failure",
					reason: "unexpected"
				}), e;
			}
		}
	} });
}
var Ot = {
	authState: de,
	signerProviders: {
		nip07: () => window.nostr,
		nip46: (e) => ne.getSignerForSession(e),
		parentClient: () => _.getSigner(),
		nosskey: (e, t) => ee(de, e, t),
		getSecretKey: (e) => re(te, e),
		createSecretKeySigner: ce
	}
};
function kt(e) {
	return new Tt(Ot, e);
}
function At(e, t) {
	return Dt(Ot, e, t);
}
var jt = Object.defineProperty, Mt = (e, t) => {
	for (var n in t) jt(e, n, {
		get: t[n],
		enumerable: !0
	});
};
new TextDecoder("utf-8"), new TextEncoder();
function Z(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var Nt = (e) => e instanceof Object;
function Pt(e) {
	if (!Nt(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !Z(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var Ft = {};
Mt(Ft, {
	AIEmbeddings: () => Kn,
	AppCurationSet: () => Ai,
	Application: () => Oi,
	AuthoredPodcasts: () => Kr,
	BadgeAward: () => Xt,
	BadgeDefinition: () => gi,
	Bid: () => bn,
	BidConfirmation: () => xn,
	BlobsAuth: () => oi,
	BlockedRelaysList: () => Or,
	BlossomServerList: () => Vr,
	BookmarkList: () => Tr,
	Bookmarksets: () => di,
	Calendar: () => qi,
	CalendarEventRSVP: () => Ji,
	CashuMintAnnouncement: () => aa,
	CashuWalletEvent: () => ei,
	CashuWalletHistory: () => ir,
	CashuWalletTokens: () => rr,
	ChannelCreation: () => dn,
	ChannelHideMessage: () => mn,
	ChannelMessage: () => pn,
	ChannelMetadata: () => fn,
	ChannelMuteUser: () => hn,
	ChatMessage: () => Zt,
	Chess: () => _n,
	ClassifiedListing: () => Ii,
	ClientAuth: () => ni,
	CodeSnippet: () => jn,
	CoinjoinPool: () => Yn,
	Comment: () => En,
	CommunitiesList: () => Er,
	CommunityDefinition: () => ta,
	CommunityPostApproval: () => Qn,
	ConferenceEvent: () => Ni,
	Contacts: () => Gt,
	CreateOrUpdateProduct: () => yi,
	CreateOrUpdateStall: () => vi,
	CuratedVideoSets: () => pi,
	Curationsets: () => fi,
	Date: () => Gi,
	DecoupledEncryptionKeyDistribution: () => Zn,
	DecoupledKeyAnnouncement: () => Rr,
	DecoupledKeyClientAnnouncement: () => Xn,
	DirectMessageRelaysList: () => zr,
	DraftClassifiedListing: () => Li,
	DraftEvent: () => Hi,
	DraftLong: () => Ci,
	Emojisets: () => wi,
	EncryptedDirectMessage: () => Kt,
	EventDeletion: () => qt,
	FavoriteFollowSets: () => Ir,
	FavoritePodcasts: () => Br,
	FavoriteRelays: () => jr,
	FedimintAnnouncement: () => oa,
	Feed: () => Wi,
	FileMessage: () => rn,
	FileMetadata: () => wn,
	FileServerPreference: () => Hr,
	Followsets: () => ci,
	ForumThread: () => $t,
	GenericRepost: () => an,
	Genericlists: () => li,
	GeocacheListing: () => ra,
	GeocacheLog: () => ar,
	GeocacheLogEntry: () => ia,
	GeocacheProofOfFind: () => or,
	GiftWrap: () => Cn,
	GitPullRequest: () => Nn,
	GitPullRequestUpdate: () => Pn,
	GoodWikiAuthorList: () => Ur,
	GoodWikiRelayList: () => Wr,
	GroupMetadata: () => ca,
	HTTPAuth: () => si,
	Handlerinformation: () => Zi,
	Handlerrecommendation: () => Xi,
	Highlights: () => xr,
	InteractiveRoom: () => Mi,
	InterestsList: () => Nr,
	Interestsets: () => _i,
	Issue: () => Fn,
	JobFeedback: () => tr,
	JobRequest: () => $n,
	JobResult: () => er,
	Label: () => Wn,
	LegacyNsiteFile: () => $i,
	LightningPubRPC: () => ti,
	LinkSet: () => Ui,
	LiveChatMessage: () => An,
	LiveEvent: () => ji,
	LongFormArticle: () => Si,
	MarketplaceUI: () => bi,
	MediaFollows: () => Fr,
	MediaStarterPacks: () => ma,
	MergeRequests: () => vn,
	Metadata: () => Ht,
	ModularArticleContent: () => Ei,
	ModularArticleHeader: () => Ti,
	MuteSets: () => mi,
	Mutelist: () => Sr,
	NWCWalletInfo: () => Qr,
	NWCWalletRequest: () => ri,
	NWCWalletResponse: () => ii,
	NormalVideo: () => cn,
	NostrConnect: () => ai,
	NsiteNamed: () => na,
	NsiteRoot: () => $r,
	NutZap: () => _r,
	NutZapInfo: () => Pr,
	OpenTimestamps: () => Sn,
	Patch: () => Mn,
	PeerToPeerOrderEvents: () => sa,
	Photo: () => sn,
	Pinlist: () => Cr,
	PodcastEpisode: () => gn,
	PodcastMetadata: () => Gr,
	Poll: () => Tn,
	PollResponse: () => yn,
	PrivateDirectMessage: () => nn,
	PrivateEventRelayList: () => Mr,
	ProblemTracker: () => Vn,
	ProductSoldAsAuction: () => xi,
	ProfileBadges: () => hi,
	ProxyAnnouncement: () => Xr,
	PublicChatsList: () => Dr,
	PublicMessage: () => un,
	Reaction: () => Yt,
	ReactionToWebsite: () => on,
	RecommendRelay: () => Wt,
	Redirects: () => Vi,
	RelayDiscovery: () => ki,
	RelayList: () => wr,
	RelayMonitorAnnouncement: () => qr,
	RelayReview: () => Yi,
	RelayReviews: () => Gn,
	Relaysets: () => ui,
	ReleaseArtifactSets: () => Di,
	Reply: () => In,
	Report: () => Hn,
	Reporting: () => Un,
	RepositoryAnnouncement: () => Ri,
	RepositoryState: () => zi,
	Repost: () => Jt,
	ReservedCashuWalletTokens: () => nr,
	RoomPresence: () => Jr,
	Scroll: () => On,
	Seal: () => tn,
	SearchRelaysList: () => kr,
	ShortTextNote: () => Ut,
	ShortVideo: () => ln,
	SimpleGroupAdmins: () => la,
	SimpleGroupCreateGroup: () => dr,
	SimpleGroupCreateInvite: () => pr,
	SimpleGroupDeleteEvent: () => ur,
	SimpleGroupDeleteGroup: () => fr,
	SimpleGroupEditMetadata: () => lr,
	SimpleGroupJoinRequest: () => mr,
	SimpleGroupLeaveRequest: () => hr,
	SimpleGroupList: () => Ar,
	SimpleGroupLiveKitParticipants: () => fa,
	SimpleGroupMembers: () => ua,
	SimpleGroupPutUser: () => sr,
	SimpleGroupRemoveUser: () => cr,
	SimpleGroupReply: () => en,
	SimpleGroupRoles: () => da,
	SimpleGroupThreadedReply: () => Qt,
	SlideSet: () => Fi,
	SoftwareApplication: () => Qi,
	StarterPacks: () => pa,
	StatusApplied: () => Rn,
	StatusClosed: () => zn,
	StatusDraft: () => Bn,
	StatusOpen: () => Ln,
	TidalLogin: () => vr,
	Time: () => Ki,
	Torrent: () => qn,
	TorrentComment: () => Jn,
	TransportMethodAnnouncement: () => Zr,
	UserEmojiList: () => Lr,
	UserGraspList: () => Yr,
	UserStatuses: () => Pi,
	VideoViewEvent: () => ea,
	Voice: () => Dn,
	VoiceComment: () => kn,
	WebBookmarks: () => ha,
	WikiArticle: () => Bi,
	Zap: () => br,
	ZapGoal: () => gr,
	ZapRequest: () => yr,
	classifyKind: () => Bt,
	isAddressableKind: () => zt,
	isEphemeralKind: () => Rt,
	isKind: () => Vt,
	isRegularKind: () => It,
	isReplaceableKind: () => Lt
});
function It(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function Lt(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function Rt(e) {
	return 2e4 <= e && e < 3e4;
}
function zt(e) {
	return 3e4 <= e && e < 4e4;
}
function Bt(e) {
	return It(e) ? "regular" : Lt(e) ? "replaceable" : Rt(e) ? "ephemeral" : zt(e) ? "parameterized" : "unknown";
}
function Vt(e, t) {
	let n = t instanceof Array ? t : [t];
	return Pt(e) && n.includes(e.kind) || !1;
}
var Ht = 0, Ut = 1, Wt = 2, Gt = 3, Kt = 4, qt = 5, Jt = 6, Yt = 7, Xt = 8, Zt = 9, Qt = 10, $t = 11, en = 12, tn = 13, nn = 14, rn = 15, an = 16, on = 17, sn = 20, cn = 21, ln = 22, un = 24, dn = 40, fn = 41, pn = 42, mn = 43, hn = 44, gn = 54, _n = 64, vn = 818, yn = 1018, bn = 1021, xn = 1022, Sn = 1040, Cn = 1059, wn = 1063, Tn = 1068, En = 1111, Dn = 1222, On = 1227, kn = 1244, An = 1311, jn = 1337, Mn = 1617, Nn = 1618, Pn = 1619, Fn = 1621, In = 1622, Ln = 1630, Rn = 1631, zn = 1632, Bn = 1633, Vn = 1971, Hn = 1984, Un = 1984, Wn = 1985, Gn = 1986, Kn = 1987, qn = 2003, Jn = 2004, Yn = 2022, Xn = 4454, Zn = 4455, Qn = 4550, $n = 5999, er = 6999, tr = 7e3, nr = 7374, rr = 7375, ir = 7376, ar = 7516, or = 7517, sr = 9e3, cr = 9001, lr = 9002, ur = 9005, dr = 9007, fr = 9008, pr = 9009, mr = 9021, hr = 9022, gr = 9041, _r = 9321, vr = 9467, yr = 9734, br = 9735, xr = 9802, Sr = 1e4, Cr = 10001, wr = 10002, Tr = 10003, Er = 10004, Dr = 10005, Or = 10006, kr = 10007, Ar = 10009, jr = 10012, Mr = 10013, Nr = 10015, Pr = 10019, Fr = 10020, Ir = 10021, Lr = 10030, Rr = 10044, zr = 10050, Br = 10054, Vr = 10063, Hr = 10096, Ur = 10101, Wr = 10102, Gr = 10154, Kr = 10164, qr = 10166, Jr = 10312, Yr = 10317, Xr = 10377, Zr = 11111, Qr = 13194, $r = 15128, ei = 17375, ti = 21e3, ni = 22242, ri = 23194, ii = 23195, ai = 24133, oi = 24242, si = 27235, ci = 3e4, li = 30001, ui = 30002, di = 30003, fi = 30004, pi = 30005, mi = 30007, hi = 30008, gi = 30009, _i = 30015, vi = 30017, yi = 30018, bi = 30019, xi = 30020, Si = 30023, Ci = 30024, wi = 30030, Ti = 30040, Ei = 30041, Di = 30063, Oi = 30078, ki = 30166, Ai = 30267, ji = 30311, Mi = 30312, Ni = 30313, Pi = 30315, Fi = 30388, Ii = 30402, Li = 30403, Ri = 30617, zi = 30618, Bi = 30818, Vi = 30819, Hi = 31234, Ui = 31388, Wi = 31890, Gi = 31922, Ki = 31923, qi = 31924, Ji = 31925, Yi = 31987, Xi = 31989, Zi = 31990, Qi = 32267, $i = 34128, ea = 34237, ta = 34550, na = 35128, ra = 37515, ia = 37516, aa = 38172, oa = 38173, sa = 38383, ca = 39e3, la = 39001, ua = 39002, da = 39003, fa = 39004, pa = 39089, ma = 39092, ha = 39701;
function ga(e) {
	if (typeof File < "u" && e instanceof File || e instanceof Blob) return e.type || void 0;
}
function _a() {
	return Math.floor(Date.now() / 1e3);
}
var va = class {
	constructor(e, t) {
		this.signer = t, e.startsWith("http") || (e = "https://" + e), this.mediaserver = e.replace(/\/$/, "") + "/";
	}
	mediaserver;
	getMediaServer() {
		return this.mediaserver;
	}
	async authorizationHeader(e) {
		let t = {
			created_at: _a(),
			kind: Ft.BlobsAuth,
			content: "blossom stuff",
			tags: [["expiration", String(_a() + 60)]]
		};
		e?.(t);
		try {
			let e = await this.signer.signEvent(t), n = JSON.stringify(e);
			return "Nostr " + btoa(n);
		} catch {
			return "";
		}
	}
	async httpCall(e, t, n, r, i) {
		let a = {};
		if (n && (a["Content-Type"] = n), r) {
			let e = await r();
			e && (a.Authorization = e);
		}
		let o = await fetch(this.mediaserver + t, {
			method: e,
			headers: a,
			body: i
		});
		if (o.status >= 300) {
			let e = o.headers.get("X-Reason") || o.statusText;
			throw Error(`${t} returned error (${o.status}): ${e}`);
		}
		return o.headers.get("content-type")?.includes("application/json") ? o.json() : o;
	}
	async uploadBlob(e, t) {
		let n = a(o(new Uint8Array(await e.arrayBuffer()))), r = t || ga(e) || "application/octet-stream";
		return this.httpCall("PUT", "upload", r, () => this.authorizationHeader((e) => {
			e.tags.push(["t", "upload"], ["x", n]);
		}), e);
	}
	async uploadFile(e) {
		return this.uploadBlob(e, e.type);
	}
	async download(e) {
		if (!Z(e)) throw Error(`${e} is not a valid 32-byte hex string`);
		let t = await this.authorizationHeader((t) => {
			t.tags.push(["t", "get"], ["x", e]);
		}), n = await fetch(this.mediaserver + e, {
			method: "GET",
			headers: { Authorization: t }
		});
		if (n.status >= 300) throw Error(`${e} not present on ${this.mediaserver}: ${n.status}`);
		return n.arrayBuffer();
	}
	async downloadAsBlob(e) {
		return new Blob([await this.download(e)]);
	}
	async list() {
		let e = await this.signer.getPublicKey();
		if (!Z(e)) throw Error(`pubkey ${e} is not valid`);
		return this.httpCall("GET", `list/${e}`, void 0, () => this.authorizationHeader((e) => {
			e.tags.push(["t", "list"]);
		}));
	}
	async delete(e) {
		if (!Z(e)) throw Error(`${e} is not a valid 32-byte hex string`);
		await this.httpCall("DELETE", e, void 0, () => this.authorizationHeader((t) => {
			t.tags.push(["t", "delete"], ["x", e]);
		}));
	}
	async check(e) {
		if (!Z(e)) throw Error(`${e} is not valid 32-byte hex`);
		await this.httpCall("HEAD", e);
	}
	async mirror(e) {
		let t = e.split("/").pop()?.split(".")[0] || "";
		return this.httpCall("PUT", "mirror", "application/json", () => this.authorizationHeader((e) => {
			e.tags.push(["t", "upload"], ["x", t]);
		}), JSON.stringify({ url: e }));
	}
}, ya = [
	/file not found/i,
	/not found/i,
	/cannot get/i,
	/processing/i
], ba = class extends Error {
	reason;
	constructor(e) {
		super(e === "unavailable" ? se.TIMEOUT_MESSAGE : "Uploaded media availability could not be verified"), this.reason = e, this.name = "UploadedMediaAvailabilityError";
	}
};
function xa(e, t) {
	if (!t) return e.ok;
	let n = e.headers.get("content-type");
	if (!n) return e.ok;
	let r = t.split("/")[0];
	return n.startsWith(t) || n.startsWith(`${r}/`);
}
function Sa(e) {
	let t = e.headers.get("X-Reason")?.trim();
	return t ? ya.some((e) => e.test(t)) : !1;
}
function Ca(e) {
	let t = e.headers.get("content-type")?.toLowerCase() ?? "";
	return t.startsWith("text/") || t.includes("json") || t.includes("xml") || t.includes("svg");
}
async function wa(e) {
	if (!Ca(e)) return !1;
	let t = await e.text().catch(() => "");
	return ya.some((e) => e.test(t));
}
function Ta(e, t) {
	return d(t), new Promise((n, r) => {
		let i = new Image(), a = () => {
			i.onload = null, i.onerror = null, t?.removeEventListener("abort", s);
		}, o = (e) => {
			a(), n(e);
		}, s = () => {
			a(), i.src = "", r(u());
		};
		i.onload = () => o(!0), i.onerror = () => o(!1), t?.addEventListener("abort", s, { once: !0 }), i.referrerPolicy = "no-referrer", i.src = e, t?.aborted && s();
	});
}
async function Ea(e) {
	d(e.signal);
	try {
		let t = await e.fetch(e.url, {
			method: "HEAD",
			cache: "no-store",
			credentials: "omit",
			referrerPolicy: "no-referrer",
			...e.signal ? { signal: e.signal } : {}
		});
		if (d(e.signal), t.ok && !Sa(t)) return xa(t, e.mimeType) ? "available" : "unavailable";
		if (t.ok || t.status !== 405 && t.status !== 501) return "unavailable";
	} catch {
		return d(e.signal), "inconclusive";
	}
	try {
		let t = await e.fetch(e.url, {
			method: "GET",
			cache: "no-store",
			credentials: "omit",
			referrerPolicy: "no-referrer",
			...e.signal ? { signal: e.signal } : {}
		});
		return d(e.signal), !t.ok || Sa(t) || !xa(t, e.mimeType) || await wa(t.clone()) ? "unavailable" : (d(e.signal), "available");
	} catch {
		return d(e.signal), "inconclusive";
	}
}
async function Da(e) {
	let t = await Ea(e);
	return t === "available" ? "available" : t === "unavailable" ? "unavailable" : e.mimeType?.startsWith("image/") && typeof Image < "u" && await Ta(e.url, e.signal) ? "available" : "inconclusive";
}
async function Oa(e) {
	let t = e.maxWaitTime ?? se.MAX_WAIT_TIME, n = e.retryInterval ?? se.RETRY_INTERVAL, r = Date.now() + t, i = "inconclusive";
	for (;;) {
		d(e.signal);
		let t = await Da(e);
		if (d(e.signal), t === "available") return;
		if (i = t, Date.now() >= r) throw new ba(i);
		await l(n, e.signal);
	}
}
async function ka(e, t) {
	let n = Number(e.headers.get("Content-Length"));
	if (Number.isFinite(n) && n > 8388608) throw e.body?.cancel().catch(() => void 0), new W("invalidResponse");
	let r = e.body?.getReader();
	if (!r) throw new W("invalidResponse");
	let i = new TextDecoder(), a = 0, o = "", s = !1;
	try {
		for (;;) {
			q(t);
			let e = await r.read();
			if (q(t), e.done) {
				s = !0;
				break;
			}
			if (a += e.value.byteLength, a > 8388608) throw new W("invalidResponse");
			o += i.decode(e.value, { stream: !0 });
		}
		return JSON.parse(o + i.decode());
	} catch {
		throw q(t), new W("invalidResponse");
	} finally {
		s || r.cancel().catch(() => void 0), r.releaseLock();
	}
}
async function Aa(e, t, n, r) {
	let i = () => {};
	return {
		authorization: await bt(e, async () => {
			let a = e.authService.createBlossomManagementAuthorization;
			if (!a) throw new W("authentication");
			let o = await a.call(e.authService, {
				serverUrl: e.destination.serverUrl,
				action: t,
				expectedPubkey: e.expectedPubkey,
				sha256: n,
				kind: r
			});
			return o.assertSession(), i = o.assertSession, o.authorization;
		}),
		assertValid: i
	};
}
async function ja(e) {
	if (q(e), e.destination.protocol !== "blossom" || e.page && e.page.protocol !== "blossom") throw new W("invalidDestination");
	let n = vt(e.destination.serverUrl), r = e.context ?? {
		protocol: "blossom",
		destinationId: e.destination.id,
		serverUrl: e.destination.serverUrl,
		endpoint: `${n}/`
	};
	J(e, r);
	let i = e.page?.protocol === "blossom" ? e.page.limit : 24;
	if (!Number.isSafeInteger(i) || i < 1) throw new W("invalidResponse");
	let a = new URL(`/list/${e.expectedPubkey}`, n);
	a.searchParams.set("limit", String(i));
	let o = e.page?.protocol === "blossom" ? e.page.cursor : void 0;
	if (o) {
		if (!G(o)) throw new W("invalidResponse");
		a.searchParams.set("cursor", o);
	}
	let s = await Aa(e, "list"), c = await Y(e, a.toString(), "GET", s.authorization, s.assertValid);
	if (c.status !== 200) throw new W("invalidResponse");
	let l = await ka(c, e);
	if (q(e), !Array.isArray(l) || l.length > 1e4) throw new W("invalidResponse");
	let u = l.at(-1), d = t(u) ? G(u.sha256) : null, f = l.length > i || !!(o && d === o);
	if (!f && l.length && (!d || l.some((e) => t(e) && G(e.sha256) === o))) throw new W("invalidResponse");
	let p = [], m = 0, h = 0;
	return l.forEach((e, n) => {
		if (!t(e)) {
			h++;
			return;
		}
		let i = wt({
			url: e.url,
			mime: e.type,
			hash: e.sha256,
			size: e.size,
			uploaded: e.uploaded
		}, r, `${r.destinationId}:${o ?? "first"}:${n}`);
		i ? (p.push(i), i.url && i.deleteId || h++) : m++;
	}), {
		items: p,
		rawCount: l.length,
		excludedCount: m,
		invalidCount: h,
		context: r,
		...f ? { localSnapshot: !0 } : {},
		nextPage: !f && d ? {
			protocol: "blossom",
			cursor: d,
			limit: i
		} : null
	};
}
async function Ma(e) {
	if (J(e, e.context), e.context.protocol !== "blossom") throw new W("invalidDestination");
	let t = yt(e.item, e.context), n = await Aa(e, "delete", t, e.item.kind), r = await Y(e, new URL(t, e.context.endpoint).toString(), "DELETE", n.authorization, n.assertValid);
	if (r.status !== 200 && r.status !== 204) throw new W("unknownDelete");
}
function Na(e) {
	return e.serverUrl.replace(/\/$/, "");
}
function Pa(e) {
	return `${Na(e)}/upload`;
}
var Fa = [
	"image/png",
	"image/jpeg",
	"image/webp",
	"image/gif",
	"image/avif",
	"image/bmp",
	"image/apng",
	"image/svg+xml",
	"video/mp4",
	"video/webm",
	"video/quicktime",
	"video/x-msvideo",
	"video/matroska",
	"video/x-matroska",
	"video/x-m4v",
	"video/ogg",
	"audio/mpeg",
	"audio/mp3",
	"audio/wav",
	"audio/aac",
	"audio/mp4",
	"audio/x-m4a",
	"audio/ogg",
	"audio/flac"
];
function Ia(e) {
	return {
		success: !0,
		url: e.url,
		nip94: _t(e)
	};
}
function La(e) {
	let t = e instanceof Error ? e.message : String(e), n = t.match(/^upload returned an error \((\d+)\):\s*(.*)$/);
	return n ? `Blossom upload failed: ${n[1]} ${n[2]}` : t ? `Blossom upload failed: ${t}` : "Blossom upload failed";
}
function Ra(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => t(r.result), r.onerror = () => n(r.error ?? /* @__PURE__ */ Error("Failed to read upload blob")), r.readAsArrayBuffer(e);
	});
}
function za(e) {
	if (typeof e.arrayBuffer == "function") return e;
	let t = new Blob([e], { type: e.type || "application/octet-stream" });
	return typeof t.arrayBuffer != "function" && (t.arrayBuffer = () => Ra(t)), t;
}
function Ba(e, t, n, r) {
	let i = `${Na(e)}/`, a = new va(i, t);
	return a.httpCall = async (e, t, a, o, s, c) => {
		d(r);
		let l = {};
		if (a && (l["Content-Type"] = a), o) {
			let e = await o();
			if (d(r), !e) throw Error("Blossom authorization failed");
			l.Authorization = ft(e, `${i}${t}`);
		}
		let u = await n(`${i}${t}`, {
			method: e,
			headers: l,
			body: s,
			...e.toUpperCase() === "PUT" ? {
				redirect: "error",
				credentials: "omit",
				referrerPolicy: "no-referrer"
			} : {},
			...r ? { signal: r } : {}
		});
		if (d(r), u.status >= 300) {
			let e = u.headers.get("X-Reason") || u.statusText;
			throw Error(`${t} returned an error (${u.status}): ${e}`);
		}
		return c !== null && u.headers.get("content-type")?.includes("application/json") ? await u.json() : u;
	}, a;
}
function Va(e) {
	return e >= 200 && e < 300;
}
async function Ha(e) {
	let t = {
		"X-SHA-256": e.sha256,
		"X-Content-Type": e.contentType,
		"X-Content-Length": String(e.contentLength)
	}, n = e.authorizationContext?.authorization;
	n && (t.Authorization = n), e.authorizationContext?.assertSession();
	try {
		return await e.fetch(Pa(e.destination), {
			method: "HEAD",
			headers: t
		});
	} catch {
		return null;
	}
}
async function Ua(e) {
	let t = [], n;
	for (let r of Fa) {
		let i = await Ha({
			...e,
			contentType: r
		});
		if (!i) break;
		Va(i.status) && (t.push(r), n ??= i.status);
	}
	return {
		supportedMimeTypes: t,
		acceptedStatus: n
	};
}
function Wa(e) {
	return (e.headers.get("X-Supported-Mime-Types") || e.headers.get("Accept"))?.split(",").map((e) => e.trim()).filter(Boolean) ?? [];
}
function Ga(e, t, n) {
	let r = Number(e.headers.get("X-Max-Upload-Size")) || Number(e.headers.get("Max-Upload-Size")) || t.capabilities.maxUploadSize || null, i = Wa(e), a = i.length ? i : n?.supportedMimeTypes?.length ? n.supportedMimeTypes : t.capabilities.supportedMimeTypes;
	return {
		...t.capabilities,
		maxUploadSize: n?.maxUploadSize ?? r,
		supportedMimeTypes: a,
		supportsDelete: !0,
		supportsList: !1,
		authRequired: !0,
		lastCheckedAt: Date.now(),
		source: "test"
	};
}
var Ka = class {
	protocol = "blossom";
	listMediaPage = ja;
	deleteMedia = Ma;
	async upload(e) {
		d(e.signal);
		let t = await e.authService.getBlossomSigner?.();
		if (d(e.signal), !t) throw new p();
		let n;
		try {
			let r = await t.getPublicKey(), i = Ba(e.destination, {
				getPublicKey: async () => {
					let e = await t.getPublicKey();
					if (e !== r) throw new p();
					return e;
				},
				signEvent: async (e) => {
					let n = be(e);
					return ye(n.expectedTemplate, await t.signEvent(n.signerTemplate), r);
				}
			}, e.fetch, e.signal), a = za(e.file), o = await xe(a, globalThis.crypto.subtle, () => e.signal?.aborted ?? !1);
			d(e.signal);
			let s = a.size;
			n = gt({
				descriptor: await i.uploadBlob(a, e.file.type),
				expectedSha256: o,
				expectedSize: s,
				trustedServerUrl: e.destination.serverUrl
			});
		} catch (t) {
			if (t instanceof p) throw t;
			return d(e.signal), {
				success: !1,
				error: La(t)
			};
		}
		let r = Ia(n);
		try {
			await Oa({
				url: n.url,
				mimeType: n.type,
				fetch: e.fetch,
				signal: e.signal
			});
		} catch (t) {
			return d(e.signal), {
				success: !1,
				error: t instanceof Error ? t.message : String(t),
				nip94: r.nip94
			};
		}
		return r;
	}
	async testConnection(e) {
		let t = e.sampleFile ?? new File([new Uint8Array([
			137,
			80,
			78,
			71
		])], "ehagaki-upload-test.png", { type: "image/png" }), n = await xe(t), r = e.authService?.createBlossomConnectionTestAuthorization;
		if (e.authService?.buildBlossomAuthorizationHeader && !r) throw Error("Authentication required");
		let i = await e.authService?.createBlossomConnectionTestAuthorization?.({
			serverUrl: Na(e.destination),
			method: "upload",
			sha256: n,
			contentType: t.type || "image/png",
			contentLength: t.size
		}), a = await Ha({
			destination: e.destination,
			fetch: e.fetch,
			sha256: n,
			contentType: t.type || "image/png",
			contentLength: t.size,
			authorizationContext: i
		});
		if (!a) return {
			success: !1,
			message: "Blossom connection test failed",
			capabilities: Ga(new Response(null, { status: 599 }), e.destination)
		};
		let o = a.status === 415, s = (a.ok || o) && !Wa(a).length ? await Ua({
			destination: e.destination,
			fetch: e.fetch,
			sha256: n,
			contentLength: t.size,
			authorizationContext: i
		}) : void 0, c = o ? s?.acceptedStatus : void 0, l = a.ok || c !== void 0;
		return l || a.status === 401 || a.status === 403 ? {
			success: l,
			status: c ?? a.status,
			message: l ? void 0 : "Authentication is required or was rejected",
			capabilities: Ga(a, e.destination, s)
		} : {
			success: !1,
			status: a.status,
			message: a.headers.get("X-Reason") ?? `Blossom connection test failed: ${a.status}`,
			capabilities: Ga(a, e.destination, s)
		};
	}
}, qa = class {
	protocol = "custom-http";
	async upload(e) {
		d(e.signal);
		let t = new FormData();
		t.append("file", e.file);
		let n = await e.fetch(e.destination.resolvedUploadUrl || e.destination.serverUrl, {
			method: "POST",
			body: t,
			...e.signal ? { signal: e.signal } : {}
		});
		if (d(e.signal), !n.ok) return {
			success: !1,
			error: `Custom HTTP upload failed: ${n.status}`
		};
		let r = await n.json().catch(() => null);
		d(e.signal);
		let i = typeof r?.url == "string" ? r.url : "";
		return i ? {
			success: !0,
			url: i
		} : {
			success: !1,
			error: "Could not extract URL from custom HTTP response"
		};
	}
	async testConnection(e) {
		let t = await e.fetch(e.destination.serverUrl, { method: "HEAD" });
		return {
			success: t.ok,
			status: t.status,
			message: t.ok ? void 0 : `Custom HTTP connection test failed: ${t.status}`,
			capabilities: {
				...e.destination.capabilities,
				lastCheckedAt: Date.now(),
				source: "test"
			}
		};
	}
};
async function Q(e) {
	let n = /* @__PURE__ */ new Set(), r = e.trustedUploadUrl;
	for (let i = 0; i <= 3; i += 1) {
		d(e.signal);
		let a = new URL("/.well-known/nostr/nip96.json", r.url).toString();
		if (n.has(a)) throw Error("NIP-96 discovery delegation loop detected");
		n.add(a);
		let o = await e.fetch(a, {
			method: "GET",
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error",
			signal: e.signal
		});
		if (d(e.signal), !o.ok) throw xt(o, !1);
		let s = await St(o);
		if (d(e.signal), !t(s)) throw Error("Invalid NIP-96 config response");
		let c = typeof s.delegated_to_url == "string" ? s.delegated_to_url.trim() : "";
		if (c) {
			if (i === 3) throw Error("NIP-96 discovery delegation limit exceeded");
			r = I({
				rawUrl: c,
				trustedUploadUrl: e.trustedUploadUrl
			});
			continue;
		}
		if (typeof s.api_url != "string" || !s.api_url.trim()) throw Error("NIP-96 config is missing api_url");
		let l = I({
			rawUrl: s.api_url,
			trustedUploadUrl: e.trustedUploadUrl
		}).url;
		return {
			config: s,
			status: o.status,
			apiUrl: l
		};
	}
	throw Error("Invalid NIP-96 discovery response");
}
function Ja(e) {
	if (!Array.isArray(e.tags)) return null;
	let t = /* @__PURE__ */ new Map();
	for (let n of e.tags) {
		if (!Array.isArray(n) || typeof n[0] != "string" || typeof n[1] != "string") continue;
		let e = t.get(n[0]);
		t.set(n[0], e !== void 0 && e !== n[1] ? null : n[1]);
	}
	return t;
}
async function Ya(e) {
	if (e.context) return J(e, e.context), e.context;
	let t;
	try {
		t = F(z(e.destination));
	} catch {
		throw new W("invalidDestination");
	}
	let { apiUrl: n } = await Q({
		trustedUploadUrl: t,
		fetch: e.fetch,
		signal: e.signal
	});
	return q(e), {
		protocol: "nip96",
		destinationId: e.destination.id,
		serverUrl: e.destination.serverUrl,
		endpoint: n
	};
}
async function Xa(e) {
	if (q(e), e.destination.protocol !== "nip96" || e.page && e.page.protocol !== "nip96") throw new W("invalidDestination");
	let n = await Ya(e), r = e.page?.protocol === "nip96" ? e.page.page : 0, i = e.page?.protocol === "nip96" ? e.page.count : 24;
	if (!Number.isSafeInteger(r) || r < 0 || !Number.isSafeInteger(i) || i < 1) throw new W("invalidResponse");
	let a = new URL(n.endpoint);
	a.searchParams.set("page", String(r)), a.searchParams.set("count", String(i));
	let o = a.toString(), s = await Y(e, o, "GET", await bt(e, () => e.authService.buildAuthHeader(o, "GET"))), c = await St(s);
	if (q(e), s.status !== 200 || !t(c) || !Array.isArray(c.files) || K(c.page) !== r || !K(c.count) || K(c.total) === void 0 || c.files.length > Number(c.count) || r * Number(c.count) + c.files.length > Number(c.total) || e.page && c.count !== i || c.files.length === 0 && r * Number(c.count) < Number(c.total)) throw new W("invalidResponse");
	let l = [], u = 0, d = 0;
	return c.files.forEach((e, i) => {
		if (!t(e)) {
			d++;
			return;
		}
		let a = Ja(e);
		if (!a) {
			d++;
			return;
		}
		let o = a.get("size"), s = wt({
			url: a.get("url"),
			mime: a.get("m"),
			hash: a.get("ox"),
			size: typeof o == "string" && /^\d+$/.test(o) ? Number(o) : void 0,
			uploaded: e.created_at
		}, n, `${n.destinationId}:${r}:${i}`);
		s ? (l.push(s), s.url && s.deleteId || d++) : u++;
	}), {
		items: l,
		rawCount: c.files.length,
		excludedCount: u,
		invalidCount: d,
		context: n,
		nextPage: (r + 1) * Number(c.count) < Number(c.total) ? {
			protocol: "nip96",
			page: r + 1,
			count: Number(c.count)
		} : null
	};
}
async function Za(e) {
	if (J(e, e.context), e.context.protocol !== "nip96") throw new W("invalidDestination");
	let n = yt(e.item, e.context), r = new URL(e.context.endpoint);
	r.pathname = `${r.pathname.replace(/\/$/, "")}/${n}`;
	let i = r.toString(), a = await Y(e, i, "DELETE", await bt(e, () => e.authService.buildAuthHeader(i, "DELETE"))), o = await St(a, !0);
	if (a.status !== 200 || !t(o) || o.status !== "success") throw new W("unknownDelete");
}
function Qa(e, t) {
	if (e instanceof M) {
		let n = t === "destination" ? "nip96InvalidDestinationUrl" : t === "processing" ? "nip96InvalidProcessingUrl" : e.code === "insecure-media-url" ? "nip96InsecureMediaUrl" : "nip96InvalidMediaUrl";
		return {
			error: e.message,
			errorCode: n
		};
	}
	return e instanceof ba ? {
		error: e.message,
		errorCode: e.reason === "inconclusive" ? "nip96MediaAvailabilityUnverified" : "nip96MediaAvailabilityTimeout"
	} : { error: e instanceof Error ? e.message : String(e) };
}
function $a(e) {
	return e.resolvedUploadUrl || e.serverUrl;
}
function $(e) {
	return Array.isArray(e);
}
function eo(e) {
	let n = {};
	if (!t(e) || !t(e.nip94_event) || !$(e.nip94_event.tags)) return n;
	for (let t of e.nip94_event.tags) {
		if (!$(t) || t.length < 2) continue;
		let e = String(t[0]), r = t.slice(1).join(" ");
		e in n || (n[e] = r);
	}
	return n;
}
async function to(e) {
	let n = Date.now(), r = e.maxWaitTime ?? v.MAX_WAIT_TIME;
	for (;;) {
		if (d(e.signal), Date.now() - n > r) throw Error(v.TIMEOUT_MESSAGE);
		let i = await e.fetch(e.processingUrl, {
			method: "GET",
			...e.authHeader ? { headers: { Authorization: e.authHeader } } : {},
			...e.signal ? { signal: e.signal } : {},
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error"
		});
		if (d(e.signal), i.status === 404) {
			await l(v.RETRY_INTERVAL, e.signal);
			continue;
		}
		if (!i.ok) throw Error(`Unexpected status code ${i.status} while polling processing_url`);
		let a = await i.json().catch(() => null);
		if (d(e.signal), i.status === 201 && a) return a;
		if (t(a) && a.status === "processing") await l(v.RETRY_INTERVAL, e.signal);
		else {
			if (t(a) && a.status === "success") return a;
			if (t(a) && a.status === "error") throw Error(typeof a.message == "string" && a.message ? a.message : "File processing failed");
			if (i.status === 200) return a;
			throw Error("Unexpected processing status");
		}
	}
}
function no(e, t) {
	let n = new FormData();
	return n.append("file", e), t?.caption && n.append("caption", String(t.caption)), t?.expiration !== void 0 && n.append("expiration", String(t.expiration)), n.append("size", String(e.size)), t?.alt && n.append("alt", String(t.alt)), t?.media_type && n.append("media_type", String(t.media_type)), n.append("content_type", t?.content_type ? String(t.content_type) : e.type || ""), n.append("no_transform", t?.no_transform ? String(t.no_transform) : "true"), n;
}
function ro(e, n) {
	let r = t(e) && t(e.plans) ? e.plans : void 0, i = r && t(r.free) ? r.free : void 0, a = t(e) && t(e.api) ? e.api : void 0, o = Number(i?.max_byte_size) || Number(a?.max_byte_size) || null, s = t(e) ? e.content_types : void 0;
	return {
		maxUploadSize: o,
		supportedMimeTypes: $(s) ? s.filter((e) => typeof e == "string") : [],
		supportsDelete: !0,
		supportsList: !0,
		supportsMirror: !1,
		supportsMediaOptimization: !1,
		authRequired: i?.is_nip98_required !== !1,
		lastCheckedAt: n,
		source: "protocol-discovery",
		raw: e
	};
}
var io = class {
	protocol = "nip96";
	listMediaPage = Xa;
	deleteMedia = Za;
	async upload(e) {
		d(e.signal);
		let n;
		try {
			if (e.destination.nip96UrlMode === "discovery") {
				let { apiUrl: t } = await Q({
					trustedUploadUrl: F(R(z(e.destination))),
					fetch: e.fetch,
					signal: e.signal
				});
				n = F(t);
			} else n = F($a(e.destination));
		} catch (t) {
			return d(e.signal), {
				success: !1,
				...Qa(t, "destination")
			};
		}
		let r = n.url, i = await e.authService.buildAuthHeader(r, "POST");
		d(e.signal);
		let a;
		try {
			a = await e.fetch(r, {
				method: "POST",
				headers: { Authorization: i },
				body: no(e.file, e.metadata),
				redirect: "error",
				...e.signal ? { signal: e.signal } : {}
			});
		} catch {
			return d(e.signal), {
				success: !1,
				errorCode: "nip96UploadRequestBlocked",
				error: "The upload request could not be completed safely"
			};
		}
		if (d(e.signal), !a.ok) {
			let t = await a.text().catch(() => "Unknown error");
			return d(e.signal), {
				success: !1,
				error: `Upload failed: ${a.status} ${a.statusText} - ${t}`
			};
		}
		let o;
		try {
			o = await a.json(), d(e.signal);
		} catch (t) {
			return e.devMode && console.error("[dev] JSON parse error:", t), {
				success: !1,
				error: "Could not parse upload response"
			};
		}
		if (!t(o)) return {
			success: !1,
			error: "Could not parse upload response"
		};
		if ((a.status === 200 || a.status === 202) && typeof o.processing_url == "string" && o.processing_url) try {
			let t = Ge({
				rawUrl: o.processing_url,
				trustedUploadUrl: n
			}), r = t.sameOrigin ? await e.authService.buildAuthHeader(t.url, "GET") : void 0;
			o = await to({
				processingUrl: t.url,
				authHeader: r,
				fetch: e.fetch,
				signal: e.signal
			}), d(e.signal);
		} catch (t) {
			if (t instanceof p) throw t;
			return d(e.signal), {
				success: !1,
				...Qa(t, "processing")
			};
		}
		if (!t(o)) return {
			success: !1,
			error: "Could not parse upload response"
		};
		let s = eo(o);
		if (o.status === "success" && t(o.nip94_event) && $(o.nip94_event.tags) && s.url) {
			try {
				let t = L({
					rawUrl: s.url,
					trustedUploadUrl: n
				});
				s.url = t.url, await Oa({
					url: t.url,
					mimeType: e.file.type,
					fetch: e.fetch,
					signal: e.signal
				});
			} catch (t) {
				return d(e.signal), {
					success: !1,
					...Qa(t, "media"),
					nip94: Object.keys(s).length ? s : void 0
				};
			}
			return {
				success: !0,
				url: s.url,
				nip94: s
			};
		}
		return {
			success: !1,
			error: typeof o.message == "string" && o.message ? o.message : "Could not extract URL from response",
			nip94: Object.keys(s).length ? s : void 0
		};
	}
	async testConnection(e) {
		try {
			let { config: t, status: n } = await Q({
				trustedUploadUrl: F(z(e.destination)),
				fetch: e.fetch
			});
			return {
				success: !0,
				status: n,
				capabilities: ro(t, Date.now())
			};
		} catch (e) {
			return {
				success: !1,
				message: e instanceof Error ? e.message : String(e)
			};
		}
	}
}, ao = {
	blossom: new Ka(),
	nip96: new io(),
	"custom-http": new qa()
};
function oo(e) {
	return ao[e];
}
var so = "blossom.band";
function co(e, t) {
	let { [t]: n, ...r } = e;
	return r;
}
function lo(e) {
	if (e.npub?.startsWith("npub1")) return e.npub;
	if (!e.pubkeyHex) return null;
	try {
		return r.npubEncode(e.pubkeyHex);
	} catch {
		return null;
	}
}
function uo(e) {
	let t = lo(e);
	return t ? `https://${t}.${so}` : null;
}
function fo(e) {
	let t = A(e);
	if (!t?.resolvedUploadUrl) return e;
	let n = e.resolvedUploadUrl, r = n ? k(n) : "";
	return n && r !== k(t.serverUrl) && r !== k(t.resolvedUploadUrl) || n === t.resolvedUploadUrl ? e : {
		...e,
		resolvedUploadUrl: t.resolvedUploadUrl
	};
}
function po(e, t) {
	if (e = C(e), e.protocol === "nip96") return e.nip96UrlMode === "discovery" ? e : fo(e);
	let n = co(e, "resolvedUploadUrl");
	if (e.protocol !== "blossom" || e.presetId !== "blossom-band") return n;
	let r = uo(t);
	return r ? {
		...n,
		serverUrl: r
	} : n;
}
function mo() {
	let e = de.value;
	return e.isAuthenticated && e.type !== "npub" ? {
		pubkeyHex: e.pubkey || null,
		npub: e.npub || null
	} : {
		pubkeyHex: null,
		npub: null
	};
}
async function ho() {
	let e = mo();
	return po(await $e.getDefault(e.pubkeyHex), e);
}
export { C, T as S, b as _, Q as a, ke as b, Ct as c, $e as d, z as f, Be as g, L as h, oo as i, W as l, F as m, ho as n, At as o, R as p, po as r, kt as s, mo as t, et as u, E as v, k as w, A as x, j as y };

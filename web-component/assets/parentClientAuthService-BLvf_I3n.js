import { t as e } from "./typeGuards-sYrWcEbK.js";
import { a as t } from "./appRuntimeEnvironment-COhOGhyf.js";
import { d as n } from "./esm-D0lnBI_d.js";
import { r } from "./nostrUtils-DRxQpqWo.js";
import { a as i, c as a, d as o, f as s, i as c, l, o as u, s as d, u as f } from "./authStore.svelte-DKhDLY3m.js";
import { f as p } from "./relayUrls-DfifcTUQ.js";
import { n as m, r as h } from "./nip46Service-Yj2i6Tfj.js";
function g(e, t, n, r) {
	if (!e) return {
		ok: !1,
		error: r
	};
	let { signEvent: i, getPublicKey: a } = e;
	return typeof i == "function" ? {
		ok: !0,
		source: t,
		signer: {
			getPublicKey: typeof a == "function" ? a.bind(e) : async () => n,
			signEvent: i.bind(e)
		}
	} : {
		ok: !1,
		error: "nostr_sign_event_not_supported"
	};
}
function _(e) {
	return typeof e?.then == "function";
}
function v(e) {
	let { auth: t, pubkey: n, providers: r } = e, i = e.isActive ?? (() => !0);
	switch (t.type) {
		case "nip07": return g(r.nip07(), "nip07", n, "nostr_sign_event_not_supported");
		case "nip46": {
			let t = (t) => {
				let r = e.getCurrentAuth();
				return !r.isAuthenticated || r.type !== "nip46" || r.pubkey !== n ? {
					ok: !1,
					error: "nip46_signer_not_available"
				} : g(t, "nip46", n, "nip46_signer_not_available");
			}, i = r.nip46(n);
			return _(i) ? Promise.resolve(i).then(t) : t(i);
		}
		case "parentClient": return g(r.parentClient(), "parentClient", n, "parent_client_signer_not_available");
		case "nosskey": return g(r.nosskey(t, i), "nosskey", n, "nosskey_signer_not_available");
		case "nsec": {
			let e = r.getSecretKey(n);
			if (!e) return {
				ok: !1,
				error: "key_not_found"
			};
			let t = r.createSecretKeySigner(e);
			return g({ signEvent: t.signEvent?.bind(t) }, "secretKey", n, "nostr_sign_event_not_supported");
		}
		case "npub":
		case "none": return {
			ok: !1,
			error: "key_not_found"
		};
		default: return t.type, {
			ok: !1,
			error: "key_not_found"
		};
	}
}
function y(e, t) {
	if (!t) return null;
	let n = (e) => !!e && r(e).hex === t, i = e.getFromStore();
	if (n(i)) return i;
	let a = e.loadFromStorage(t);
	return n(a) ? a : null;
}
var b = "ehagaki.embed";
function x(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.namespace === "ehagaki.embed" && t.version === 1 && typeof t.type == "string";
}
var S = /* @__PURE__ */ new Set([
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
function C(e) {
	return S.has(e);
}
function w(e) {
	return typeof e == "string" && e.trim().length > 0;
}
function T(e) {
	if (!e) return null;
	let t = new URLSearchParams(e).get("parentOrigin");
	if (!t) return null;
	try {
		return new URL(t).origin;
	} catch {
		return null;
	}
}
function E(e, t, n) {
	return !t || !x(e.data) || e.source !== t.parent || n && e.origin !== n ? null : e.data;
}
var D = {
	setPublicKeyAuth: s,
	setNsecAuth: f,
	setNip07Auth: d,
	setNip46Auth: a,
	setParentClientAuth: o,
	setNosskeyAuth: l,
	clearAuthState: () => c(),
	markAuthInitialized: u,
	secretKey: i
}, O = new h({
	secretKeyStore: i,
	localStorage: t()
}), k = "eHagaki", A = [
	"client",
	k,
	"31990:ec42c765418b3db9c85abff3a88f4a3bbe57535eebbdc54522041fa5328c0600:1754918316480"
];
function j(e) {
	return e ? [...A] : null;
}
var M = new m({ clientMetadata: {
	name: k,
	url: "https://lokuyow.github.io/ehagaki/",
	image: "https://lokuyow.github.io/ehagaki/ehagaki_icon.webp"
} }), N = 1e4, P = 12e4, F = /* @__PURE__ */ new Set([
	"signEvent",
	"nip44.encrypt",
	"nip44.decrypt"
]), I = ["signEvent"];
function L(e) {
	return F.has(e);
}
function R(e) {
	let t = e?.length ? e : I;
	return [...new Set(t)].filter(L);
}
function z(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function B(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string" && F.has(e));
}
function V(e) {
	if (typeof e != "string" || !e) return !1;
	try {
		return new URL(e).origin === e;
	} catch {
		return !1;
	}
}
function H(t) {
	if (!e(t)) return null;
	let r = z(t.capabilities) ? R(t.capabilities) : [];
	return t.version !== 1 || !n(t.pubkeyHex) || !V(t.parentOrigin) || typeof t.connectedAt != "number" || r.length === 0 || !r.includes("signEvent") ? null : {
		version: 1,
		pubkeyHex: t.pubkeyHex,
		parentOrigin: t.parentOrigin,
		capabilities: r,
		connectedAt: t.connectedAt
	};
}
function U(t) {
	if (t !== void 0 && e(t)) return t.pubkeyHex == null ? null : n(t.pubkeyHex) ? t.pubkeyHex : void 0;
}
function W(t, r) {
	if (!e(t) || !n(t.pubkeyHex)) return null;
	let i = t.capabilities;
	if (i !== void 0 && !B(i)) return null;
	let a = R(i);
	return r?.length && a.some((e) => !r.includes(e)) ? null : {
		pubkeyHex: t.pubkeyHex,
		...t.capabilities === void 0 ? {} : { capabilities: a }
	};
}
function G(t, n) {
	if (!e(n) || !("result" in n)) return;
	let r = n.result;
	if (t === "signEvent") return e(r) && typeof r.id == "string" && typeof r.sig == "string" ? r : void 0;
	if (t === "nip44.encrypt" || t === "nip44.decrypt") return typeof r == "string" ? r : void 0;
}
function K(e) {
	return x(e);
}
var q = class {
	service;
	constructor(e) {
		this.service = e;
	}
	async signEvent(e) {
		return this.service.signEvent({
			kind: e.kind,
			content: e.content,
			tags: e.tags ?? [],
			created_at: e.created_at ?? Math.floor(Date.now() / 1e3),
			...e.pubkey ? { pubkey: e.pubkey } : {}
		});
	}
	async getPublicKey() {
		return this.service.getPublicKey();
	}
}, J = class {
	windowObj;
	console;
	trustedParentOrigin = null;
	activeSession = null;
	signerAdapter = null;
	pendingRequests = /* @__PURE__ */ new Map();
	remoteLoginListeners = /* @__PURE__ */ new Set();
	remoteLogoutListeners = /* @__PURE__ */ new Set();
	isListening = !1;
	constructor(e = typeof window < "u" ? window : {}, t = typeof window < "u" ? window.console : {}) {
		this.windowObj = e, this.console = t;
	}
	static loadSession(e, t) {
		try {
			let n = e.getItem(p(t));
			return n ? H(JSON.parse(n)) : null;
		} catch {
			return null;
		}
	}
	static saveSession(e, t) {
		e.setItem(p(t.pubkeyHex), JSON.stringify(t));
	}
	static clearSession(e, t) {
		e.removeItem(p(t));
	}
	initialize(e = {}) {
		if (!this.isInIframe()) return !1;
		let t = e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch);
		return t ? (this.trustedParentOrigin = t, this.ensureMessageListener(), !0) : !1;
	}
	isAvailable(e = {}) {
		return this.isInIframe() ? !!(e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch)) : !1;
	}
	announceReady(e = I) {
		return this.initialize() ? this.postEnvelope("ready", { capabilities: R(e) }) : !1;
	}
	async connect(e = {}) {
		let t = R(e.capabilities), n = e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch);
		if (!this.initialize({
			parentOrigin: n ?? void 0,
			locationSearch: e.locationSearch
		})) throw Error("parent_client_not_available");
		this.announceReady(t);
		let r = await this.requestAuth({
			capabilities: t,
			silent: e.silent
		}, e.timeoutMs), i = {
			version: 1,
			parentOrigin: this.trustedParentOrigin,
			pubkeyHex: r.pubkeyHex,
			capabilities: R(r.capabilities ?? t),
			connectedAt: Date.now()
		};
		return this.activateSession(i), r.pubkeyHex;
	}
	async reconnect(e, t = {}) {
		return this.connect({
			...t,
			parentOrigin: e.parentOrigin,
			capabilities: e.capabilities,
			silent: !0
		});
	}
	async getPublicKey() {
		if (!this.activeSession?.pubkeyHex) throw Error("parent_client_not_authenticated");
		return this.activeSession.pubkeyHex;
	}
	async signEvent(e) {
		return this.assertCapability("signEvent"), this.requestRpc("signEvent", { event: e }, P);
	}
	async nip44Encrypt(e, t) {
		return this.assertCapability("nip44.encrypt"), this.requestRpc("nip44.encrypt", {
			pubkey: e,
			plaintext: t
		}, P);
	}
	async nip44Decrypt(e, t) {
		return this.assertCapability("nip44.decrypt"), this.requestRpc("nip44.decrypt", {
			pubkey: e,
			ciphertext: t
		}, P);
	}
	getSigner() {
		return this.signerAdapter;
	}
	getSessionData() {
		return this.activeSession ? { ...this.activeSession } : null;
	}
	getUserPubkey() {
		return this.activeSession?.pubkeyHex ?? null;
	}
	isConnected() {
		return this.activeSession !== null;
	}
	onRemoteLogin(e) {
		return this.remoteLoginListeners.add(e), () => {
			this.remoteLoginListeners.delete(e);
		};
	}
	onRemoteLogout(e) {
		return this.remoteLogoutListeners.add(e), () => {
			this.remoteLogoutListeners.delete(e);
		};
	}
	disconnect(e = !1) {
		e && this.activeSession && this.postEnvelope("auth.logout", { pubkeyHex: this.activeSession.pubkeyHex }), this.activeSession = null, this.signerAdapter = null, this.rejectPendingRequests("parent_client_disconnected");
	}
	activateSession(e) {
		this.activeSession = e, this.trustedParentOrigin = e.parentOrigin, this.signerAdapter = new q(this);
	}
	requestAuth(e, t = N) {
		return this.enqueueRequest("auth.request", e, t);
	}
	requestRpc(e, t, n = N) {
		return this.enqueueRequest("rpc.request", {
			method: e,
			params: t
		}, n);
	}
	enqueueRequest(e, t, n) {
		if (!this.trustedParentOrigin) return Promise.reject(/* @__PURE__ */ Error("parent_client_not_available"));
		let r = this.createRequestId();
		return new Promise((i, a) => {
			let o = globalThis.setTimeout(() => {
				this.pendingRequests.delete(r), a(/* @__PURE__ */ Error("parent_client_timeout"));
			}, n);
			this.pendingRequests.set(r, {
				kind: e === "auth.request" ? "auth" : "rpc",
				...e === "auth.request" ? { requestedCapabilities: t.capabilities } : { rpcMethod: t.method },
				resolve: (e) => i(e),
				reject: a,
				timeoutId: o
			}), this.postEnvelope(e, t, r) || (globalThis.clearTimeout(o), this.pendingRequests.delete(r), a(/* @__PURE__ */ Error("parent_client_not_available")));
		});
	}
	handleMessage = (e) => {
		if (!this.windowObj || !K(e.data) || e.source !== this.windowObj.parent || this.trustedParentOrigin && e.origin !== this.trustedParentOrigin) return;
		let t = e.data, n = t.requestId;
		if (t.type === "auth.login") {
			let e = U(t.payload);
			if (e === void 0) return;
			this.notifyRemoteLogin(e);
			return;
		}
		if (t.type === "auth.logout") {
			let e = U(t.payload);
			if (t.payload !== void 0 && e === void 0) return;
			let n = e ?? this.activeSession?.pubkeyHex ?? null;
			this.disconnect(!1), this.notifyRemoteLogout(n);
			return;
		}
		if (C(t.type) && !w(n)) {
			this.console.warn("requestId がない親クライアント応答を無視:", t);
			return;
		}
		if (!n) return;
		let r = this.pendingRequests.get(n);
		if (!r) return;
		let i = t.type === "auth.result" || t.type === "auth.error" ? "auth" : t.type === "rpc.result" || t.type === "rpc.error" ? "rpc" : null;
		if (i && i !== r.kind) globalThis.clearTimeout(r.timeoutId), this.pendingRequests.delete(n), r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
		else if (globalThis.clearTimeout(r.timeoutId), this.pendingRequests.delete(n), t.type === "auth.result") {
			let e = W(t.payload, r.requestedCapabilities);
			if (!e) {
				r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
				return;
			}
			r.resolve(e);
		} else if (t.type === "auth.error") {
			let e = t.payload;
			r.reject(Error(typeof e?.code == "string" && e.code || typeof e?.message == "string" && e.message || "parent_client_auth_error"));
		} else if (t.type === "rpc.result") {
			let e = G(r.rpcMethod, t.payload);
			if (e === void 0) {
				r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
				return;
			}
			r.resolve(e);
		} else if (t.type === "rpc.error") {
			let e = t.payload;
			r.reject(Error(typeof e?.message == "string" && e.message || typeof e?.code == "string" && e.code || "parent_client_rpc_error"));
		} else r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
	};
	postEnvelope(e, t, n) {
		if (!this.windowObj?.parent || !this.trustedParentOrigin || !this.isInIframe()) return !1;
		let r = {
			namespace: b,
			version: 1,
			type: e,
			...n ? { requestId: n } : {},
			...t === void 0 ? {} : { payload: t }
		};
		try {
			return this.windowObj.parent.postMessage(r, this.trustedParentOrigin), !0;
		} catch (e) {
			return this.console.error("親クライアントへのpostMessage送信に失敗:", e), !1;
		}
	}
	ensureMessageListener() {
		this.isListening ||= (this.windowObj?.addEventListener?.("message", this.handleMessage), !0);
	}
	resolveParentOrigin(e) {
		return this.getParentOriginFromSearch(e);
	}
	getParentOriginFromSearch(e) {
		return T(e ?? this.windowObj?.location?.search);
	}
	createRequestId() {
		return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `pc-${Date.now()}-${Math.random().toString(16).slice(2)}`;
	}
	rejectPendingRequests(e) {
		for (let t of this.pendingRequests.values()) globalThis.clearTimeout(t.timeoutId), t.reject(Error(e));
		this.pendingRequests.clear();
	}
	isInIframe() {
		if (!this.windowObj) return !1;
		try {
			return this.windowObj.self !== this.windowObj.top;
		} catch {
			return !0;
		}
	}
	assertCapability(e) {
		if (!this.activeSession) throw Error("parent_client_not_authenticated");
		if (!this.activeSession.capabilities.includes(e)) throw Error("parent_client_capability_not_available");
	}
	notifyRemoteLogout(e) {
		for (let t of this.remoteLogoutListeners) t(e);
	}
	notifyRemoteLogin(e) {
		for (let t of this.remoteLoginListeners) t(e);
	}
}, Y = new J();
export { D as a, b as c, w as d, y as f, j as i, C as l, Y as n, O as o, v as p, M as r, E as s, J as t, T as u };

import { t as e } from "./typeGuards-sYrWcEbK.js";
import { a as t } from "./appRuntimeEnvironment-COhOGhyf.js";
import { d as n } from "./esm-D0lnBI_d.js";
import { r } from "./nostrUtils-CQaga5_m.js";
import { a as i, c as a, d as o, f as s, i as c, l, o as u, s as d, u as f } from "./authStore.svelte-mgRwc_mX.js";
import { a as p, i as m, n as h, r as g, t as _ } from "./embedProtocol-DFyXUM7b.js";
import { f as v } from "./relayUrls-CsenlRXQ.js";
import { n as y, r as b } from "./nip46Service-BSl6W-pE.js";
function x(e, t, n, r) {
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
function S(e) {
	return typeof e?.then == "function";
}
function C(e) {
	let { auth: t, pubkey: n, providers: r } = e, i = e.isActive ?? (() => !0);
	switch (t.type) {
		case "nip07": return x(r.nip07(), "nip07", n, "nostr_sign_event_not_supported");
		case "nip46": {
			let t = (t) => {
				let r = e.getCurrentAuth();
				return !r.isAuthenticated || r.type !== "nip46" || r.pubkey !== n ? {
					ok: !1,
					error: "nip46_signer_not_available"
				} : x(t, "nip46", n, "nip46_signer_not_available");
			}, i = r.nip46(n);
			return S(i) ? Promise.resolve(i).then(t) : t(i);
		}
		case "parentClient": return x(r.parentClient(), "parentClient", n, "parent_client_signer_not_available");
		case "nosskey": return x(r.nosskey(t, i), "nosskey", n, "nosskey_signer_not_available");
		case "nsec": {
			let e = r.getSecretKey(n);
			if (!e) return {
				ok: !1,
				error: "key_not_found"
			};
			let t = r.createSecretKeySigner(e);
			return x({ signEvent: t.signEvent?.bind(t) }, "secretKey", n, "nostr_sign_event_not_supported");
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
function w(e, t) {
	if (!t) return null;
	let n = (e) => !!e && r(e).hex === t, i = e.getFromStore();
	if (n(i)) return i;
	let a = e.loadFromStorage(t);
	return n(a) ? a : null;
}
var T = {
	setPublicKeyAuth: s,
	setNsecAuth: f,
	setNip07Auth: d,
	setNip46Auth: a,
	setParentClientAuth: o,
	setNosskeyAuth: l,
	clearAuthState: () => c(),
	markAuthInitialized: u,
	secretKey: i
}, E = new b({
	secretKeyStore: i,
	localStorage: t()
}), D = "eHagaki", O = [
	"client",
	D,
	"31990:ec42c765418b3db9c85abff3a88f4a3bbe57535eebbdc54522041fa5328c0600:1754918316480"
];
function k(e) {
	return e ? [...O] : null;
}
var A = new y({ clientMetadata: {
	name: D,
	url: "https://lokuyow.github.io/ehagaki/",
	image: "https://lokuyow.github.io/ehagaki/ehagaki_icon.webp"
} }), j = 1e4, M = 12e4, N = /* @__PURE__ */ new Set([
	"signEvent",
	"nip44.encrypt",
	"nip44.decrypt"
]), P = ["signEvent"];
function F(e) {
	return N.has(e);
}
function I(e) {
	let t = e?.length ? e : P;
	return [...new Set(t)].filter(F);
}
function L(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string");
}
function R(e) {
	return Array.isArray(e) && e.every((e) => typeof e == "string" && N.has(e));
}
function z(e) {
	if (typeof e != "string" || !e) return !1;
	try {
		return new URL(e).origin === e;
	} catch {
		return !1;
	}
}
function B(t) {
	if (!e(t)) return null;
	let r = L(t.capabilities) ? I(t.capabilities) : [];
	return t.version !== 1 || !n(t.pubkeyHex) || !z(t.parentOrigin) || typeof t.connectedAt != "number" || r.length === 0 || !r.includes("signEvent") ? null : {
		version: 1,
		pubkeyHex: t.pubkeyHex,
		parentOrigin: t.parentOrigin,
		capabilities: r,
		connectedAt: t.connectedAt
	};
}
function V(t) {
	if (t !== void 0 && e(t)) return t.pubkeyHex == null ? null : n(t.pubkeyHex) ? t.pubkeyHex : void 0;
}
function H(t, r) {
	if (!e(t) || !n(t.pubkeyHex)) return null;
	let i = t.capabilities;
	if (i !== void 0 && !R(i)) return null;
	let a = I(i);
	return r?.length && a.some((e) => !r.includes(e)) ? null : {
		pubkeyHex: t.pubkeyHex,
		...t.capabilities === void 0 ? {} : { capabilities: a }
	};
}
function U(t, n) {
	if (!e(n) || !("result" in n)) return;
	let r = n.result;
	if (t === "signEvent") return e(r) && typeof r.id == "string" && typeof r.sig == "string" ? r : void 0;
	if (t === "nip44.encrypt" || t === "nip44.decrypt") return typeof r == "string" ? r : void 0;
}
function W(e) {
	return m(e);
}
var G = class {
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
}, K = class {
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
			let n = e.getItem(v(t));
			return n ? B(JSON.parse(n)) : null;
		} catch {
			return null;
		}
	}
	static saveSession(e, t) {
		e.setItem(v(t.pubkeyHex), JSON.stringify(t));
	}
	static clearSession(e, t) {
		e.removeItem(v(t));
	}
	initialize(e = {}) {
		if (!this.isInIframe()) return !1;
		let t = e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch);
		return t ? (this.trustedParentOrigin = t, this.ensureMessageListener(), !0) : !1;
	}
	isAvailable(e = {}) {
		return this.isInIframe() ? !!(e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch)) : !1;
	}
	announceReady(e = P) {
		return this.initialize() ? this.postEnvelope("ready", { capabilities: I(e) }) : !1;
	}
	async connect(e = {}) {
		let t = I(e.capabilities), n = e.parentOrigin ?? this.resolveParentOrigin(e.locationSearch);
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
			capabilities: I(r.capabilities ?? t),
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
		return this.assertCapability("signEvent"), this.requestRpc("signEvent", { event: e }, M);
	}
	async nip44Encrypt(e, t) {
		return this.assertCapability("nip44.encrypt"), this.requestRpc("nip44.encrypt", {
			pubkey: e,
			plaintext: t
		}, M);
	}
	async nip44Decrypt(e, t) {
		return this.assertCapability("nip44.decrypt"), this.requestRpc("nip44.decrypt", {
			pubkey: e,
			ciphertext: t
		}, M);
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
		this.activeSession = e, this.trustedParentOrigin = e.parentOrigin, this.signerAdapter = new G(this);
	}
	requestAuth(e, t = j) {
		return this.enqueueRequest("auth.request", e, t);
	}
	requestRpc(e, t, n = j) {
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
		if (!this.windowObj || !W(e.data) || e.source !== this.windowObj.parent || this.trustedParentOrigin && e.origin !== this.trustedParentOrigin) return;
		let t = e.data, n = t.requestId;
		if (t.type === "auth.login") {
			let e = V(t.payload);
			if (e === void 0) return;
			this.notifyRemoteLogin(e);
			return;
		}
		if (t.type === "auth.logout") {
			let e = V(t.payload);
			if (t.payload !== void 0 && e === void 0) return;
			let n = e ?? this.activeSession?.pubkeyHex ?? null;
			this.disconnect(!1), this.notifyRemoteLogout(n);
			return;
		}
		if (h(t.type) && !p(n)) {
			this.console.warn("requestId がない親クライアント応答を無視:", t);
			return;
		}
		if (!n) return;
		let r = this.pendingRequests.get(n);
		if (!r) return;
		let i = t.type === "auth.result" || t.type === "auth.error" ? "auth" : t.type === "rpc.result" || t.type === "rpc.error" ? "rpc" : null;
		if (i && i !== r.kind) globalThis.clearTimeout(r.timeoutId), this.pendingRequests.delete(n), r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
		else if (globalThis.clearTimeout(r.timeoutId), this.pendingRequests.delete(n), t.type === "auth.result") {
			let e = H(t.payload, r.requestedCapabilities);
			if (!e) {
				r.reject(/* @__PURE__ */ Error("parent_client_invalid_response"));
				return;
			}
			r.resolve(e);
		} else if (t.type === "auth.error") {
			let e = t.payload;
			r.reject(Error(typeof e?.code == "string" && e.code || typeof e?.message == "string" && e.message || "parent_client_auth_error"));
		} else if (t.type === "rpc.result") {
			let e = U(r.rpcMethod, t.payload);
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
			namespace: _,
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
		return g(e ?? this.windowObj?.location?.search);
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
}, q = new K();
export { T as a, C as c, k as i, q as n, E as o, A as r, w as s, K as t };

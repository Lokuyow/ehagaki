import { f as e, l as t, o as n, r, u as i } from "./esm-D0lnBI_d.js";
import { c as a, d as o, g as s, i as c, p as l, r as u, t as d } from "./base-C4OMcPUH.js";
import { n as f, t as p } from "./secp256k1-BxKe8juM.js";
import { s as m, t as h } from "./chacha-CeqSwkV3.js";
import { a as g, c as _, i as v, n as y, o as b, r as x, t as S } from "./relayUrls-DfifcTUQ.js";
import { c as C, d as ee, f as w, l as T, n as E, o as te, r as D, s as ne, t as re, u as ie } from "./permissions-D4FS574d.js";
var O = class {
	bunkerSigner;
	fallbackPubkey;
	pendingRequests = /* @__PURE__ */ new Set();
	retired = !1;
	drainPromise = null;
	resolveDrained = null;
	constructor(e, t = null) {
		this.bunkerSigner = e, this.fallbackPubkey = t;
	}
	get hasPendingRequests() {
		return this.pendingRequests.size > 0;
	}
	retire() {
		return this.retired = !0, this.hasPendingRequests ? (this.drainPromise ??= new Promise((e) => {
			this.resolveDrained = e;
		}), this.drainPromise) : Promise.resolve();
	}
	cancelPendingRequests() {
		this.retired = !0;
		for (let e of this.pendingRequests) e(/* @__PURE__ */ Error("NIP-46 signer connection was closed"));
	}
	async runRequest(e) {
		if (this.retired) throw Error("NIP-46 signer connection was closed");
		let t, n = new Promise((e, n) => {
			t = n;
		});
		this.pendingRequests.add(t);
		try {
			return await Promise.race([e(), n]);
		} finally {
			this.pendingRequests.delete(t), this.hasPendingRequests || (this.resolveDrained?.(), this.resolveDrained = null);
		}
	}
	async signEvent(e) {
		let t = typeof e.pubkey == "string" && e.pubkey.length > 0 ? e.pubkey : this.fallbackPubkey, n = {
			kind: e.kind,
			content: e.content,
			tags: e.tags ?? [],
			created_at: e.created_at ?? Math.floor(Date.now() / 1e3),
			...t ? { pubkey: t } : {}
		}, r = Date.now();
		console.debug("[NIP-46] sign_event start", {
			method: "sign_event",
			stage: "start",
			kind: n.kind
		});
		try {
			let e = await this.runRequest(() => this.bunkerSigner.signEvent(n)), t = Date.now() - r;
			return console.debug("[NIP-46] sign_event resolved", {
				method: "sign_event",
				stage: "success",
				kind: n.kind,
				durationMs: t
			}), e;
		} catch (e) {
			let t = Date.now() - r;
			throw console.error("[NIP-46] sign_event failed", {
				method: "sign_event",
				stage: "failure",
				kind: n.kind,
				durationMs: t,
				reason: "unexpected"
			}), e;
		}
	}
	async getPublicKey() {
		return await this.runRequest(() => this.bunkerSigner.getPublicKey());
	}
}, k = new TextDecoder("utf-8"), A = new TextEncoder();
function j(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function M(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var N = Symbol("verified"), P = (e) => e instanceof Object;
function F(e) {
	if (!P(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !M(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var I = class {
	generateSecretKey() {
		return p.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return a(p.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = a(p.getPublicKey(t)), n.id = R(n), n.sig = a(p.sign(l(R(n)), t)), n[N] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[N] == "boolean") return e[N];
		try {
			let t = R(e);
			if (t !== e.id) return e[N] = !1, !1;
			let n = p.verify(l(e.sig), l(t), l(e.pubkey));
			return e[N] = n, n;
		} catch {
			return e[N] = !1, !1;
		}
	}
};
function L(e) {
	if (!F(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function R(e) {
	let t = c(A.encode(L(e)));
	return a(t);
}
var z = new I();
z.generateSecretKey;
var B = z.getPublicKey, ae = z.finalizeEvent, oe = z.verifyEvent, V = 1, H = 4294967295, se = 65536;
function U(e, t) {
	let n = f.getSharedSecret(e, l("02" + t)).subarray(1, 33);
	return i(c, n, A.encode("nip44-v2"));
}
function ce(e, n) {
	let r = t(c, e, n, 76);
	return {
		chacha_key: r.subarray(0, 32),
		chacha_nonce: r.subarray(32, 44),
		hmac_key: r.subarray(44, 76)
	};
}
function W(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function le(e) {
	if (!Number.isSafeInteger(e) || e < V || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function ue(e) {
	if (!Number.isSafeInteger(e) || e < se || e > H) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function de(e) {
	let t = A.encode(e), n = t.length;
	if (n < V || n > H) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let r = n >= se ? o(new Uint8Array([0, 0]), ue(n)) : le(n), i = new Uint8Array(W(n) - n);
	return o(r, t, i);
}
function fe(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if (r = t.getUint32(2), r < se) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < V || r > H || a.length !== r || e.length !== i + W(r)) throw Error("invalid padding");
	return k.decode(a);
}
function pe(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = o(n, t);
	return u(c, e, r);
}
function me(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	let n;
	try {
		n = d.decode(e);
	} catch (e) {
		throw Error("invalid base64: " + e.message);
	}
	let r = n.length;
	if (r < 99) throw Error("invalid data length: " + r);
	let i = n[0];
	if (i !== 2) throw Error("unknown encryption version " + i);
	return {
		nonce: n.subarray(1, 33),
		ciphertext: n.subarray(33, -32),
		mac: n.subarray(-32)
	};
}
function he(e, t, n = s(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = ce(t, n), c = de(e), l = h(r, i, c), u = pe(a, l, n);
	return d.encode(o(new Uint8Array([2]), n, l, u));
}
function ge(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = me(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = ce(t, n), c = pe(s, r, n);
	if (!m(c, i)) throw Error("invalid MAC");
	return fe(h(a, o, r));
}
var _e = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, ve = 22242, ye = 24133;
function be(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function xe(e, t) {
	for (let n = 0; n < e.length; n++) if (be(e[n], t)) return !0;
	return !1;
}
function Se(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function Ce(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function we(e, t) {
	return {
		kind: ve,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var Te = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, Ee = class {
	url;
	_connected = !1;
	onclose = null;
	onnotice = (e) => console.debug(`NOTICE from ${this.url}: ${e}`);
	onauth;
	baseEoseTimeout = 4400;
	publishTimeout = 4400;
	pingFrequency = 29e3;
	pingTimeout = 2e4;
	resubscribeBackoff = [
		1e4,
		1e4,
		1e4,
		2e4,
		2e4,
		3e4,
		6e4
	];
	openSubs = /* @__PURE__ */ new Map();
	enablePing;
	enableReconnect;
	idleTimeout = 0;
	idleSince = Date.now();
	ongoingOperations = 0;
	reconnectTimeoutHandle;
	pingIntervalHandle;
	reconnectAttempts = 0;
	skipReconnection = !1;
	idleTimeoutHandle;
	connectionPromise;
	openCountRequests = /* @__PURE__ */ new Map();
	openEventPublishes = /* @__PURE__ */ new Map();
	ws;
	challenge;
	authPromise;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = j(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new Ee(e, t);
		return await n.connect(t), n;
	}
	closeAllSubscriptions(e) {
		for (let [t, n] of this.openSubs) n.close(e);
		this.openSubs.clear();
		for (let [t, n] of this.openEventPublishes) n.reject(Error(e));
		this.openEventPublishes.clear();
		for (let [t, n] of this.openCountRequests) n.reject(Error(e));
		this.openCountRequests.clear();
	}
	get connected() {
		return this._connected;
	}
	clearIdleTimeout() {
		this.idleTimeoutHandle &&= (clearTimeout(this.idleTimeoutHandle), void 0);
	}
	scheduleIdleClose() {
		this.clearIdleTimeout(), this.idleTimeout > 0 && (this.idleTimeoutHandle = setTimeout(() => {
			this.ongoingOperations === 0 && this.idleSince && this.close();
		}, this.idleTimeout));
	}
	async reconnect() {
		let e = this.resubscribeBackoff[Math.min(this.reconnectAttempts, this.resubscribeBackoff.length - 1)];
		this.reconnectAttempts++, this.reconnectTimeoutHandle = setTimeout(async () => {
			try {
				await this.connect();
			} catch {}
		}, e);
	}
	handleHardClose(e) {
		this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.enableReconnect && !this.skipReconnection ? this.reconnect() : (this.onclose?.(), this.closeAllSubscriptions(e));
	}
	async connect(e) {
		let t;
		return this.connectionPromise ||= (this.challenge = void 0, this.authPromise = void 0, this.skipReconnection = !1, new Promise((n, r) => {
			e?.timeout && (t = setTimeout(() => {
				r("connection timed out"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection timed out");
			}, e.timeout)), e?.abort && (e.abort.onabort = r);
			try {
				this.ws = new this._WebSocket(this.url);
			} catch (e) {
				clearTimeout(t), r(e);
				return;
			}
			this.ws.onopen = () => {
				this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), clearTimeout(t), this._connected = !0;
				let e = this.reconnectAttempts > 0;
				this.reconnectAttempts = 0;
				for (let t of this.openSubs.values()) {
					if (t.eosed = !1, e) for (let e = 0; e < t.filters.length; e++) t.lastEmitted && (t.filters[e].since = t.lastEmitted + 1);
					t.fire();
				}
				this.enablePing && (this.pingIntervalHandle = setInterval(() => this.pingpong(), this.pingFrequency)), n();
			}, this.ws.onerror = () => {
				clearTimeout(t), r("connection failed"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection failed");
			}, this.ws.onclose = (e) => {
				clearTimeout(t), r(e.message || "websocket closed"), this.handleHardClose("relay connection closed");
			}, this.ws.onmessage = this._onmessage.bind(this);
		})), this.connectionPromise;
	}
	waitForPingPong() {
		return new Promise((e) => {
			this.ws.once("pong", () => e(!0)), this.ws.ping();
		});
	}
	waitForDummyReq() {
		return new Promise((e, t) => {
			if (!this.connectionPromise) return t(/* @__PURE__ */ Error(`no connection to ${this.url}, can't ping`));
			try {
				let t = this.subscribe([{
					ids: ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
					limit: 1
				}], {
					label: "<forced-ping>",
					oneose: () => {
						e(!0), t.close();
					},
					onclose() {
						e(!0);
					},
					eoseTimeout: this.pingTimeout + 1e3
				});
			} catch (e) {
				t(e);
			}
		});
	}
	async pingpong() {
		this.ws?.readyState === 1 && (await Promise.any([this.ws && this.ws.ping && this.ws.once ? this.waitForPingPong() : this.waitForDummyReq(), new Promise((e) => setTimeout(() => e(!1), this.pingTimeout))]) || this.ws?.readyState === this._WebSocket.OPEN && this.ws?.close());
	}
	async send(e) {
		if (!this.connectionPromise) throw new Te(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(we(this.url, t)), a = setTimeout(() => {
					let e = this.openEventPublishes.get(i.id);
					e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(i.id, {
					resolve: n,
					reject: r,
					timeout: a
				}), this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
			} catch (e) {
				console.warn("subscribe auth function failed:", e);
			}
		}), this.authPromise;
	}
	async publish(e) {
		this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++;
		let t = new Promise((t, n) => {
			let r = setTimeout(() => {
				let t = this.openEventPublishes.get(e.id);
				t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
			}, this.publishTimeout);
			this.openEventPublishes.set(e.id, {
				resolve: t,
				reject: n,
				timeout: r
			});
		});
		try {
			await this.send("[\"EVENT\"," + JSON.stringify(e) + "]");
		} catch (t) {
			let n = this.openEventPublishes.get(e.id);
			n && (n.reject(t), this.openEventPublishes.delete(e.id));
		}
		return this.ongoingOperations--, this.ongoingOperations === 0 && (this.idleSince = Date.now(), this.scheduleIdleClose()), t;
	}
	async count(e, t) {
		return (await this.countWithHLL(e, t)).count;
	}
	async countWithHLL(e, t) {
		this.serial++;
		let n = t?.id || "count:" + this.serial, r = new Promise((e, t) => {
			this.openCountRequests.set(n, {
				resolve: e,
				reject: t
			});
		});
		try {
			await this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1));
		} catch (e) {
			let t = this.openCountRequests.get(n);
			t && (t.reject(e), this.openCountRequests.delete(n));
		}
		return r;
	}
	subscribe(e, t) {
		t.label !== "<forced-ping>" && (this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++);
		let n = this.prepareSubscription(e, t);
		return n.fire(), t.abort && (t.abort.onabort = () => n.close(String(t.abort.reason || "<aborted>"))), n;
	}
	prepareSubscription(e, t) {
		this.serial++;
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new De(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = Ce(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = Se(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					xe(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
					return;
				}
				case "COUNT": {
					let t = e[1], n = e[2], r = this.openCountRequests.get(t);
					r && (r.resolve(n), this.openCountRequests.delete(t));
					return;
				}
				case "EOSE": {
					let t = this.openSubs.get(e[1]);
					if (!t) return;
					t.receivedEose();
					return;
				}
				case "OK": {
					let t = e[1], n = e[2], r = e[3], i = this.openEventPublishes.get(t);
					i && (clearTimeout(i.timeout), n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(t));
					return;
				}
				case "CLOSED": {
					let t = e[1], n = this.openSubs.get(t);
					if (!n) {
						let n = this.openCountRequests.get(t);
						n && (n.reject(Error(e[2])), this.openCountRequests.delete(t));
						return;
					}
					n.closed = !0, n.close(e[2]);
					return;
				}
				case "NOTICE":
					this.onnotice(e[1]);
					return;
				case "AUTH":
					this.challenge = e[1], this.onauth && this.auth(this.onauth).catch((e) => {
						if (!(e instanceof Te)) throw e;
					});
					return;
				default:
					this.openSubs.get(e[1])?.oncustom?.(e);
					return;
			}
		} catch (e) {
			try {
				let [n, r, i] = JSON.parse(t);
				console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
			} catch {
				console.warn(`[nostr] relay ${this.url} error processing message:`, e);
			}
			return;
		}
	}
}, De = class {
	relay;
	id;
	lastEmitted;
	closed = !1;
	eosed = !1;
	filters;
	alreadyHaveEvent;
	receivedEvent;
	onevent;
	oninvalidevent;
	oneose;
	onclose;
	oncustom;
	eoseTimeout;
	eoseTimeoutHandle;
	constructor(e, t, n, r) {
		if (n.length === 0) throw Error("subscription can't be created with zero filters");
		this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.oninvalidevent = r.oninvalidevent, this.onevent = r.onevent || ((e) => {
			console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`, e);
		});
	}
	fire() {
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		if (!this.closed && this.relay.connected) {
			try {
				this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]");
			} catch (e) {
				if (!(e instanceof Te)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, G = 256, Oe = G * 2;
new TextEncoder();
function ke(e, t) {
	switch (t) {
		case "reactions": return {
			"#e": [e],
			kinds: [7]
		};
		case "reposts": return {
			"#e": [e],
			kinds: [6]
		};
		case "quotes": return {
			"#q": [e],
			kinds: [1, 1111]
		};
		case "replies": return {
			"#e": [e],
			kinds: [1]
		};
		case "comments": return {
			"#E": [e],
			kinds: [1111]
		};
		case "followers": return {
			"#p": [e],
			kinds: [3]
		};
	}
}
function Ae() {
	return new Uint8Array(G);
}
function je(e) {
	if (e.length !== Oe || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(G);
	for (let n = 0; n < G; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function Me(e) {
	if (e.length !== G) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < G; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function Ne(e, t) {
	if (e.length === 0 && (e = Ae()), e.length !== G) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== G) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < G; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var Pe = class {
	relays = /* @__PURE__ */ new Map();
	seenOn = /* @__PURE__ */ new Map();
	trackRelays = !1;
	verifyEvent;
	enablePing;
	enableReconnect;
	idleTimeout = 2e4;
	automaticallyAuth;
	onRelayConnectionFailure;
	onRelayConnectionSuccess;
	allowConnectingToRelay;
	maxWaitForConnection;
	_WebSocket;
	constructor(e) {
		this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation, this.enablePing = e.enablePing, this.enableReconnect = e.enableReconnect || !1, e.idleTimeout && (this.idleTimeout = e.idleTimeout), this.automaticallyAuth = e.automaticallyAuth, this.onRelayConnectionFailure = e.onRelayConnectionFailure, this.onRelayConnectionSuccess = e.onRelayConnectionSuccess, this.allowConnectingToRelay = e.allowConnectingToRelay, this.maxWaitForConnection = e.maxWaitForConnection || 3e3;
	}
	async ensureRelay(e, t) {
		e = j(e);
		let n = this.relays.get(e);
		if (n || (n = new Ee(e, {
			verifyEvent: this.verifyEvent,
			websocketImplementation: this._WebSocket,
			enablePing: this.enablePing,
			enableReconnect: this.enableReconnect,
			idleTimeout: this.idleTimeout
		}), n.onclose = () => {
			this.relays.delete(e);
		}, this.relays.set(e, n)), this.automaticallyAuth) {
			let t = this.automaticallyAuth(e);
			t && (n.onauth = t);
		}
		try {
			await n.connect({
				timeout: t?.connectionTimeout,
				abort: t?.abort
			});
		} catch (t) {
			throw this.relays.delete(e), t;
		}
		return n;
	}
	close(e) {
		e.map(j).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = j(e[n]);
			r.find((e) => e.url === a) || i.indexOf(a) === -1 && (i.push(a), r.push({
				url: a,
				filter: t
			}));
		}
		return this.subscribeMap(r, n);
	}
	subscribeMany(e, t, n) {
		return this.subscribe(e, t, n);
	}
	subscribeMap(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let { url: e, filter: r } = t;
			n.has(e) || n.set(e, []), n.get(e).push(r);
		}
		let r = Array.from(n.entries()).map(([e, t]) => ({
			url: e,
			filters: t
		}));
		this.trackRelays && (t.receivedEvent = (e, t) => {
			let n = this.seenOn.get(t);
			n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
		});
		let i = /* @__PURE__ */ new Set(), a = [], o = [], s = (e) => {
			o[e] || (o[e] = !0, o.filter((e) => e).length === r.length && (t.oneose?.(), s = () => {}));
		}, c = [], l = (e, n, i) => {
			c[e] || (s(e), c[e] = {
				url: n,
				reason: i
			}, c.filter((e) => e).length === r.length && (t.onclose?.(c), l = () => {}));
		}, u = (e) => {
			if (t.alreadyHaveEvent?.(e)) return !0;
			let n = i.has(e);
			return i.add(e), n;
		}, d = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
			if (this.allowConnectingToRelay?.(e, ["read", n]) === !1) {
				l(r, e, "connection skipped by allowConnectingToRelay");
				return;
			}
			let i;
			try {
				i = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (t.maxWait || 0) ? Math.max(t.maxWait * .8, t.maxWait - 1e3) : this.maxWaitForConnection,
					abort: t.abort
				});
			} catch (t) {
				this.onRelayConnectionFailure?.(e), l(r, e, t?.message || String(t));
				return;
			}
			this.onRelayConnectionSuccess?.(e);
			let o = i.subscribe(n, {
				...t,
				oneose: () => s(r),
				onclose: (a) => {
					a.startsWith("auth-required: ") && t.onauth ? i.auth(t.onauth).then(() => {
						i.subscribe(n, {
							...t,
							oneose: () => s(r),
							onclose: (t) => {
								l(r, e, t);
							},
							alreadyHaveEvent: u,
							eoseTimeout: t.maxWait,
							abort: t.abort
						});
					}).catch((t) => {
						l(r, e, `auth was required and attempted, but failed with: ${t}`);
					}) : l(r, e, a);
				},
				alreadyHaveEvent: u,
				eoseTimeout: t.maxWait,
				abort: t.abort
			});
			a.push(o);
		}));
		return { async close(e) {
			await d, a.forEach((t) => {
				t.close(e);
			});
		} };
	}
	subscribeEose(e, t, n) {
		let r;
		return r = this.subscribe(e, t, {
			...n,
			oneose() {
				let t = "closed automatically on eose";
				r ? r.close(t) : n.onclose?.(e.map((e) => ({
					url: e,
					reason: t
				})));
			}
		}), r;
	}
	subscribeManyEose(e, t, n) {
		return this.subscribeEose(e, t, n);
	}
	async querySync(e, t, n) {
		return new Promise(async (r) => {
			let i = [];
			this.subscribeEose(e, t, {
				...n,
				onevent(e) {
					i.push(e);
				},
				onclose(e) {
					r(i);
				}
			});
		});
	}
	async get(e, t, n) {
		t.limit = 1;
		let r = await this.querySync(e, t, n);
		return r.sort((e, t) => t.created_at - e.created_at), r[0] || null;
	}
	async countMany(e, t, n, r) {
		let i = ke(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = j(e[t]);
			a.indexOf(n) === -1 && a.push(n);
		}
		let o = await Promise.all(a.map(async (e) => {
			if (this.allowConnectingToRelay?.(e, ["read", [i]]) === !1) return null;
			let t;
			try {
				t = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (r?.maxWait || 0) ? Math.max(r.maxWait * .8, r.maxWait - 1e3) : this.maxWaitForConnection,
					abort: r?.abort
				});
			} catch {
				return this.onRelayConnectionFailure?.(e), null;
			}
			return this.onRelayConnectionSuccess?.(e), t.countWithHLL([i], { id: r?.id }).catch(() => null);
		})), s = 0, c;
		for (let e of o) {
			if (!e || (e.count > s && (s = e.count), !e.hll || e.hll.length !== 512)) continue;
			let t = je(e.hll);
			t && (c = Ne(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: Me(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(j).map(async (e, r, i) => {
			if (i.indexOf(e) !== r) return Promise.reject("duplicate url");
			if (this.allowConnectingToRelay?.(e, ["write", t]) === !1) return Promise.reject("connection skipped by allowConnectingToRelay");
			let a;
			try {
				a = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (n?.maxWait || 0) ? Math.max(n.maxWait * .8, n.maxWait - 1e3) : this.maxWaitForConnection,
					abort: n?.abort
				});
			} catch (t) {
				return this.onRelayConnectionFailure?.(e), Promise.reject("connection failure: " + String(t));
			}
			return a.publish(t).catch(async (e) => {
				if (e instanceof Error && e.message.startsWith("auth-required: ") && n?.onauth) return await a.auth(n.onauth), a.publish(t);
				throw e;
			}).then((e) => {
				if (this.trackRelays) {
					let e = this.seenOn.get(t.id);
					e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(a);
				}
				return e;
			});
		});
	}
	listConnectionStatus() {
		let e = /* @__PURE__ */ new Map();
		return this.relays.forEach((t, n) => e.set(n, t.connected)), e;
	}
	destroy() {
		this.relays.forEach((e) => e.close()), this.relays = /* @__PURE__ */ new Map();
	}
	pruneIdleRelays(e = 1e4) {
		let t = [];
		for (let [n, r] of this.relays) r.idleSince && Date.now() - r.idleSince >= e && (this.relays.delete(n), t.push(n), r.close());
		return t;
	}
}, Fe;
try {
	Fe = WebSocket;
} catch {}
var Ie = class extends Pe {
	constructor(e) {
		super({
			verifyEvent: oe,
			websocketImplementation: Fe,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, Le;
try {
	Le = fetch;
} catch {}
var Re = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
async function ze(e) {
	let t = e.match(Re);
	if (t) try {
		let e = t[1], n = new URLSearchParams(t[2]);
		return {
			pubkey: e,
			relays: n.getAll("relay"),
			secret: n.get("secret")
		};
	} catch {}
	return Be(e);
}
async function Be(e) {
	let t = e.match(_e);
	if (!t) return null;
	let [n, r = "_", i] = t;
	try {
		let e = `https://${i}/.well-known/nostr.json?name=${r}`, t = await (await Le(e, { redirect: "error" })).json(), n = t.names[r];
		return {
			pubkey: n,
			relays: t.nip46[n] || [],
			secret: null
		};
	} catch {
		return null;
	}
}
function Ve(e) {
	let t = new URLSearchParams();
	return e.relays.forEach((e) => {
		t.append("relay", e);
	}), t.append("secret", e.secret), e.perms && e.perms.length > 0 && t.append("perms", e.perms.join(",")), e.name && t.append("name", e.name), e.url && t.append("url", e.url), e.image && t.append("image", e.image), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
var K = class {
	params;
	pool;
	subCloser;
	isOpen;
	serial;
	idPrefix;
	listeners;
	waitingForAuth;
	secretKey;
	conversationKey;
	bp;
	cachedPubKey;
	constructor(e, t) {
		this.params = t, this.pool = t.pool || new Ie(), this.secretKey = e, this.isOpen = !1, this.idPrefix = Math.random().toString(36).substring(7), this.serial = 0, this.listeners = {}, this.waitingForAuth = {};
	}
	static fromBunker(e, t, n = {}) {
		if (t.relays.length === 0) throw Error("no relays specified for this bunker");
		let r = new K(e, n);
		return r.conversationKey = U(e, t.pubkey), r.bp = t, r.setupSubscription(), r;
	}
	static async fromURI(e, t, n = {}, r = 3e5) {
		let i = new URL(t), a = i.searchParams.get("secret");
		if (!a) throw Error("nostrconnect:// URI has no secret");
		let o = new K(e, n), s = B(e);
		return new Promise((t, c) => {
			let l = !1, u = o.pool.subscribe(i.searchParams.getAll("relay"), {
				kinds: [ye],
				"#p": [s],
				limit: 0
			}, {
				onevent: async (r) => {
					try {
						let s = U(e, r.pubkey), c = ge(r.content, s);
						JSON.parse(c).result === a && (u.close(), o.bp = {
							pubkey: r.pubkey,
							relays: i.searchParams.getAll("relay"),
							secret: a
						}, o.conversationKey = U(e, r.pubkey), o.setupSubscription(), l = !0, n.skipSwitchRelays || await Promise.race([new Promise((e) => setTimeout(e, 1e3)), o.switchRelays()]), t(o));
					} catch (e) {
						console.warn("failed to process potential connection event", e);
					}
				},
				onclose: () => {
					l || c(/* @__PURE__ */ Error("subscription closed before connection was established."));
				},
				maxWait: typeof r == "number" ? r : void 0,
				abort: typeof r == "number" ? void 0 : r
			});
		});
	}
	setupSubscription() {
		let e = this.listeners, t = this.waitingForAuth, n = this.conversationKey;
		this.subCloser = this.pool.subscribe(this.bp.relays, {
			kinds: [ye],
			authors: [this.bp.pubkey],
			"#p": [B(this.secretKey)],
			limit: 0
		}, {
			onevent: async (r) => {
				let { id: i, result: a, error: o } = JSON.parse(ge(r.content, n));
				if (a === "auth_url" && t[i]) {
					delete t[i], this.params.onauth ? this.params.onauth(o) : console.warn(`nostr-tools/nip46: remote signer ${this.bp.pubkey} tried to send an "auth_url"='${o}' but there was no onauth() callback configured.`);
					return;
				}
				let s = e[i];
				s && (o ? s.reject(o) : a && s.resolve(a), delete e[i]);
			},
			onclose: () => {
				this.subCloser = void 0;
			}
		}), this.isOpen = !0;
	}
	async switchRelays() {
		try {
			let e = await this.sendRequest("switch_relays", []), t = JSON.parse(e);
			if (!t || JSON.stringify(t.sort()) === JSON.stringify(this.bp.relays)) return !1;
			this.bp.relays = t;
			let n = this.subCloser;
			return setTimeout(() => {
				n.close();
			}, 5e3), this.subCloser = void 0, this.setupSubscription(), !0;
		} catch {
			return !1;
		}
	}
	async close() {
		this.isOpen = !1, this.subCloser?.close(), this.subCloser = void 0;
	}
	async sendRequest(e, t) {
		return new Promise(async (n, r) => {
			try {
				if (!this.isOpen) throw Error("this signer is not open anymore, create a new one");
				this.subCloser || this.setupSubscription(), this.serial++;
				let i = `${this.idPrefix}-${this.serial}`, a = he(JSON.stringify({
					id: i,
					method: e,
					params: t
				}), this.conversationKey), o = ae({
					kind: ye,
					tags: [["p", this.bp.pubkey]],
					content: a,
					created_at: Math.floor(Date.now() / 1e3)
				}, this.secretKey);
				this.listeners[i] = {
					resolve: n,
					reject: r
				}, this.waitingForAuth[i] = !0, await Promise.any(this.pool.publish(this.bp.relays, o));
			} catch (e) {
				r(e);
			}
		});
	}
	async ping() {
		let e = await this.sendRequest("ping", []);
		if (e !== "pong") throw Error(`result is not pong: ${e}`);
	}
	async connect(e) {
		let t = [this.bp.pubkey, this.bp.secret || ""];
		e && (t.push(""), t.push(JSON.stringify(e))), await this.sendRequest("connect", t);
	}
	async logout() {
		let e = await this.sendRequest("logout", []);
		if (e !== "ack") throw Error(`result is not ack: ${e}`);
		await this.close();
	}
	async getPublicKey() {
		return this.cachedPubKey ||= await this.sendRequest("get_public_key", []), this.cachedPubKey;
	}
	async signEvent(e) {
		let t = await this.sendRequest("sign_event", [JSON.stringify(e)]), n = JSON.parse(t);
		if (oe(n)) return n;
		throw Error(`event returned from bunker is improperly signed: ${JSON.stringify(n)}`);
	}
	async nip04Encrypt(e, t) {
		return await this.sendRequest("nip04_encrypt", [e, t]);
	}
	async nip04Decrypt(e, t) {
		return await this.sendRequest("nip04_decrypt", [e, t]);
	}
	async nip44Encrypt(e, t) {
		return await this.sendRequest("nip44_encrypt", [e, t]);
	}
	async nip44Decrypt(e, t) {
		return await this.sendRequest("nip44_decrypt", [e, t]);
	}
};
new TextDecoder("utf-8");
var He = new TextEncoder();
function Ue(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var q = Symbol("verified"), We = (e) => e instanceof Object;
function Ge(e) {
	if (!We(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !Ue(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var Ke = class {
	generateSecretKey() {
		return p.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return a(p.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = a(p.getPublicKey(t)), n.id = Je(n), n.sig = a(p.sign(l(Je(n)), t)), n[q] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[q] == "boolean") return e[q];
		try {
			let t = Je(e);
			if (t !== e.id) return e[q] = !1, !1;
			let n = p.verify(l(e.sig), l(t), l(e.pubkey));
			return e[q] = n, n;
		} catch {
			return e[q] = !1, !1;
		}
	}
};
function qe(e) {
	if (!Ge(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function Je(e) {
	let t = c(He.encode(qe(e)));
	return a(t);
}
var Ye = new Ke(), Xe = Ye.generateSecretKey, Ze = Ye.getPublicKey;
Ye.finalizeEvent, Ye.verifyEvent;
function Qe(e, t, n) {
	return new Promise((r, i) => {
		let a = setTimeout(() => {
			i(Error(n));
		}, t);
		e.then((e) => {
			clearTimeout(a), r(e);
		}, (e) => {
			clearTimeout(a), i(e);
		});
	});
}
function J(e, t, n) {
	console.debug("[NIP-46] phase timing", {
		phase: e,
		outcome: n,
		durationMs: Date.now() - t
	});
}
new TextDecoder("utf-8");
var $e = new TextEncoder();
function Y(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function et(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var X = Symbol("verified"), tt = (e) => e instanceof Object;
function nt(e) {
	if (!tt(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !et(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var rt = class {
	generateSecretKey() {
		return p.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return a(p.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = a(p.getPublicKey(t)), n.id = at(n), n.sig = a(p.sign(l(at(n)), t)), n[X] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[X] == "boolean") return e[X];
		try {
			let t = at(e);
			if (t !== e.id) return e[X] = !1, !1;
			let n = p.verify(l(e.sig), l(t), l(e.pubkey));
			return e[X] = n, n;
		} catch {
			return e[X] = !1, !1;
		}
	}
};
function it(e) {
	if (!nt(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function at(e) {
	let t = c($e.encode(it(e)));
	return a(t);
}
var ot = new rt();
ot.generateSecretKey, ot.getPublicKey, ot.finalizeEvent;
var st = ot.verifyEvent, ct = 22242;
function lt(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function ut(e, t) {
	for (let n = 0; n < e.length; n++) if (lt(e[n], t)) return !0;
	return !1;
}
function dt(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function ft(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function pt(e, t) {
	return {
		kind: ct,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var mt = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, ht = class {
	url;
	_connected = !1;
	onclose = null;
	onnotice = (e) => console.debug(`NOTICE from ${this.url}: ${e}`);
	onauth;
	baseEoseTimeout = 4400;
	publishTimeout = 4400;
	pingFrequency = 29e3;
	pingTimeout = 2e4;
	resubscribeBackoff = [
		1e4,
		1e4,
		1e4,
		2e4,
		2e4,
		3e4,
		6e4
	];
	openSubs = /* @__PURE__ */ new Map();
	enablePing;
	enableReconnect;
	idleTimeout = 0;
	idleSince = Date.now();
	ongoingOperations = 0;
	reconnectTimeoutHandle;
	pingIntervalHandle;
	reconnectAttempts = 0;
	skipReconnection = !1;
	idleTimeoutHandle;
	connectionPromise;
	openCountRequests = /* @__PURE__ */ new Map();
	openEventPublishes = /* @__PURE__ */ new Map();
	ws;
	challenge;
	authPromise;
	serial = 0;
	verifyEvent;
	_WebSocket;
	constructor(e, t) {
		this.url = Y(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new ht(e, t);
		return await n.connect(t), n;
	}
	closeAllSubscriptions(e) {
		for (let [t, n] of this.openSubs) n.close(e);
		this.openSubs.clear();
		for (let [t, n] of this.openEventPublishes) n.reject(Error(e));
		this.openEventPublishes.clear();
		for (let [t, n] of this.openCountRequests) n.reject(Error(e));
		this.openCountRequests.clear();
	}
	get connected() {
		return this._connected;
	}
	clearIdleTimeout() {
		this.idleTimeoutHandle &&= (clearTimeout(this.idleTimeoutHandle), void 0);
	}
	scheduleIdleClose() {
		this.clearIdleTimeout(), this.idleTimeout > 0 && (this.idleTimeoutHandle = setTimeout(() => {
			this.ongoingOperations === 0 && this.idleSince && this.close();
		}, this.idleTimeout));
	}
	async reconnect() {
		let e = this.resubscribeBackoff[Math.min(this.reconnectAttempts, this.resubscribeBackoff.length - 1)];
		this.reconnectAttempts++, this.reconnectTimeoutHandle = setTimeout(async () => {
			try {
				await this.connect();
			} catch {}
		}, e);
	}
	handleHardClose(e) {
		this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.enableReconnect && !this.skipReconnection ? this.reconnect() : (this.onclose?.(), this.closeAllSubscriptions(e));
	}
	async connect(e) {
		let t;
		return this.connectionPromise ||= (this.challenge = void 0, this.authPromise = void 0, this.skipReconnection = !1, new Promise((n, r) => {
			e?.timeout && (t = setTimeout(() => {
				r("connection timed out"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection timed out");
			}, e.timeout)), e?.abort && (e.abort.onabort = r);
			try {
				this.ws = new this._WebSocket(this.url);
			} catch (e) {
				clearTimeout(t), r(e);
				return;
			}
			this.ws.onopen = () => {
				this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), clearTimeout(t), this._connected = !0;
				let e = this.reconnectAttempts > 0;
				this.reconnectAttempts = 0;
				for (let t of this.openSubs.values()) {
					if (t.eosed = !1, e) for (let e = 0; e < t.filters.length; e++) t.lastEmitted && (t.filters[e].since = t.lastEmitted + 1);
					t.fire();
				}
				this.enablePing && (this.pingIntervalHandle = setInterval(() => this.pingpong(), this.pingFrequency)), n();
			}, this.ws.onerror = () => {
				clearTimeout(t), r("connection failed"), this.connectionPromise = void 0, this.reconnectAttempts === 0 && (this.skipReconnection = !0), this.ws?.close?.(), this.handleHardClose("relay connection failed");
			}, this.ws.onclose = (e) => {
				clearTimeout(t), r(e.message || "websocket closed"), this.handleHardClose("relay connection closed");
			}, this.ws.onmessage = this._onmessage.bind(this);
		})), this.connectionPromise;
	}
	waitForPingPong() {
		return new Promise((e) => {
			this.ws.once("pong", () => e(!0)), this.ws.ping();
		});
	}
	waitForDummyReq() {
		return new Promise((e, t) => {
			if (!this.connectionPromise) return t(/* @__PURE__ */ Error(`no connection to ${this.url}, can't ping`));
			try {
				let t = this.subscribe([{
					ids: ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
					limit: 1
				}], {
					label: "<forced-ping>",
					oneose: () => {
						e(!0), t.close();
					},
					onclose() {
						e(!0);
					},
					eoseTimeout: this.pingTimeout + 1e3
				});
			} catch (e) {
				t(e);
			}
		});
	}
	async pingpong() {
		this.ws?.readyState === 1 && (await Promise.any([this.ws && this.ws.ping && this.ws.once ? this.waitForPingPong() : this.waitForDummyReq(), new Promise((e) => setTimeout(() => e(!1), this.pingTimeout))]) || this.ws?.readyState === this._WebSocket.OPEN && this.ws?.close());
	}
	async send(e) {
		if (!this.connectionPromise) throw new mt(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(pt(this.url, t)), a = setTimeout(() => {
					let e = this.openEventPublishes.get(i.id);
					e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(i.id, {
					resolve: n,
					reject: r,
					timeout: a
				}), this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
			} catch (e) {
				console.warn("subscribe auth function failed:", e);
			}
		}), this.authPromise;
	}
	async publish(e) {
		this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++;
		let t = new Promise((t, n) => {
			let r = setTimeout(() => {
				let t = this.openEventPublishes.get(e.id);
				t && (t.reject(/* @__PURE__ */ Error("publish timed out")), this.openEventPublishes.delete(e.id));
			}, this.publishTimeout);
			this.openEventPublishes.set(e.id, {
				resolve: t,
				reject: n,
				timeout: r
			});
		});
		try {
			await this.send("[\"EVENT\"," + JSON.stringify(e) + "]");
		} catch (t) {
			let n = this.openEventPublishes.get(e.id);
			n && (n.reject(t), this.openEventPublishes.delete(e.id));
		}
		return this.ongoingOperations--, this.ongoingOperations === 0 && (this.idleSince = Date.now(), this.scheduleIdleClose()), t;
	}
	async count(e, t) {
		return (await this.countWithHLL(e, t)).count;
	}
	async countWithHLL(e, t) {
		this.serial++;
		let n = t?.id || "count:" + this.serial, r = new Promise((e, t) => {
			this.openCountRequests.set(n, {
				resolve: e,
				reject: t
			});
		});
		try {
			await this.send("[\"COUNT\",\"" + n + "\"," + JSON.stringify(e).substring(1));
		} catch (e) {
			let t = this.openCountRequests.get(n);
			t && (t.reject(e), this.openCountRequests.delete(n));
		}
		return r;
	}
	subscribe(e, t) {
		t.label !== "<forced-ping>" && (this.idleSince = void 0, this.clearIdleTimeout(), this.ongoingOperations++);
		let n = this.prepareSubscription(e, t);
		return n.fire(), t.abort && (t.abort.onabort = () => n.close(String(t.abort.reason || "<aborted>"))), n;
	}
	prepareSubscription(e, t) {
		this.serial++;
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new gt(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = ft(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = dt(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					ut(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
					return;
				}
				case "COUNT": {
					let t = e[1], n = e[2], r = this.openCountRequests.get(t);
					r && (r.resolve(n), this.openCountRequests.delete(t));
					return;
				}
				case "EOSE": {
					let t = this.openSubs.get(e[1]);
					if (!t) return;
					t.receivedEose();
					return;
				}
				case "OK": {
					let t = e[1], n = e[2], r = e[3], i = this.openEventPublishes.get(t);
					i && (clearTimeout(i.timeout), n ? i.resolve(r) : i.reject(Error(r)), this.openEventPublishes.delete(t));
					return;
				}
				case "CLOSED": {
					let t = e[1], n = this.openSubs.get(t);
					if (!n) {
						let n = this.openCountRequests.get(t);
						n && (n.reject(Error(e[2])), this.openCountRequests.delete(t));
						return;
					}
					n.closed = !0, n.close(e[2]);
					return;
				}
				case "NOTICE":
					this.onnotice(e[1]);
					return;
				case "AUTH":
					this.challenge = e[1], this.onauth && this.auth(this.onauth).catch((e) => {
						if (!(e instanceof mt)) throw e;
					});
					return;
				default:
					this.openSubs.get(e[1])?.oncustom?.(e);
					return;
			}
		} catch (e) {
			try {
				let [n, r, i] = JSON.parse(t);
				console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
			} catch {
				console.warn(`[nostr] relay ${this.url} error processing message:`, e);
			}
			return;
		}
	}
}, gt = class {
	relay;
	id;
	lastEmitted;
	closed = !1;
	eosed = !1;
	filters;
	alreadyHaveEvent;
	receivedEvent;
	onevent;
	oninvalidevent;
	oneose;
	onclose;
	oncustom;
	eoseTimeout;
	eoseTimeoutHandle;
	constructor(e, t, n, r) {
		if (n.length === 0) throw Error("subscription can't be created with zero filters");
		this.relay = e, this.filters = n, this.id = t, this.alreadyHaveEvent = r.alreadyHaveEvent, this.receivedEvent = r.receivedEvent, this.eoseTimeout = r.eoseTimeout || e.baseEoseTimeout, this.oneose = r.oneose, this.onclose = r.onclose, this.oninvalidevent = r.oninvalidevent, this.onevent = r.onevent || ((e) => {
			console.warn(`onevent() callback not defined for subscription '${this.id}' in relay ${this.relay.url}. event received:`, e);
		});
	}
	fire() {
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		if (!this.closed && this.relay.connected) {
			try {
				this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]");
			} catch (e) {
				if (!(e instanceof mt)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, Z = 256, _t = Z * 2;
new TextEncoder();
function vt(e, t) {
	switch (t) {
		case "reactions": return {
			"#e": [e],
			kinds: [7]
		};
		case "reposts": return {
			"#e": [e],
			kinds: [6]
		};
		case "quotes": return {
			"#q": [e],
			kinds: [1, 1111]
		};
		case "replies": return {
			"#e": [e],
			kinds: [1]
		};
		case "comments": return {
			"#E": [e],
			kinds: [1111]
		};
		case "followers": return {
			"#p": [e],
			kinds: [3]
		};
	}
}
function yt() {
	return new Uint8Array(Z);
}
function bt(e) {
	if (e.length !== _t || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(Z);
	for (let n = 0; n < Z; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function xt(e) {
	if (e.length !== Z) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < Z; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function St(e, t) {
	if (e.length === 0 && (e = yt()), e.length !== Z) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== Z) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < Z; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var Ct = class {
	relays = /* @__PURE__ */ new Map();
	seenOn = /* @__PURE__ */ new Map();
	trackRelays = !1;
	verifyEvent;
	enablePing;
	enableReconnect;
	idleTimeout = 2e4;
	automaticallyAuth;
	onRelayConnectionFailure;
	onRelayConnectionSuccess;
	allowConnectingToRelay;
	maxWaitForConnection;
	_WebSocket;
	constructor(e) {
		this.verifyEvent = e.verifyEvent, this._WebSocket = e.websocketImplementation, this.enablePing = e.enablePing, this.enableReconnect = e.enableReconnect || !1, e.idleTimeout && (this.idleTimeout = e.idleTimeout), this.automaticallyAuth = e.automaticallyAuth, this.onRelayConnectionFailure = e.onRelayConnectionFailure, this.onRelayConnectionSuccess = e.onRelayConnectionSuccess, this.allowConnectingToRelay = e.allowConnectingToRelay, this.maxWaitForConnection = e.maxWaitForConnection || 3e3;
	}
	async ensureRelay(e, t) {
		e = Y(e);
		let n = this.relays.get(e);
		if (n || (n = new ht(e, {
			verifyEvent: this.verifyEvent,
			websocketImplementation: this._WebSocket,
			enablePing: this.enablePing,
			enableReconnect: this.enableReconnect,
			idleTimeout: this.idleTimeout
		}), n.onclose = () => {
			this.relays.delete(e);
		}, this.relays.set(e, n)), this.automaticallyAuth) {
			let t = this.automaticallyAuth(e);
			t && (n.onauth = t);
		}
		try {
			await n.connect({
				timeout: t?.connectionTimeout,
				abort: t?.abort
			});
		} catch (t) {
			throw this.relays.delete(e), t;
		}
		return n;
	}
	close(e) {
		e.map(Y).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = Y(e[n]);
			r.find((e) => e.url === a) || i.indexOf(a) === -1 && (i.push(a), r.push({
				url: a,
				filter: t
			}));
		}
		return this.subscribeMap(r, n);
	}
	subscribeMany(e, t, n) {
		return this.subscribe(e, t, n);
	}
	subscribeMap(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let { url: e, filter: r } = t;
			n.has(e) || n.set(e, []), n.get(e).push(r);
		}
		let r = Array.from(n.entries()).map(([e, t]) => ({
			url: e,
			filters: t
		}));
		this.trackRelays && (t.receivedEvent = (e, t) => {
			let n = this.seenOn.get(t);
			n || (n = /* @__PURE__ */ new Set(), this.seenOn.set(t, n)), n.add(e);
		});
		let i = /* @__PURE__ */ new Set(), a = [], o = [], s = (e) => {
			o[e] || (o[e] = !0, o.filter((e) => e).length === r.length && (t.oneose?.(), s = () => {}));
		}, c = [], l = (e, n, i) => {
			c[e] || (s(e), c[e] = {
				url: n,
				reason: i
			}, c.filter((e) => e).length === r.length && (t.onclose?.(c), l = () => {}));
		}, u = (e) => {
			if (t.alreadyHaveEvent?.(e)) return !0;
			let n = i.has(e);
			return i.add(e), n;
		}, d = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
			if (this.allowConnectingToRelay?.(e, ["read", n]) === !1) {
				l(r, e, "connection skipped by allowConnectingToRelay");
				return;
			}
			let i;
			try {
				i = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (t.maxWait || 0) ? Math.max(t.maxWait * .8, t.maxWait - 1e3) : this.maxWaitForConnection,
					abort: t.abort
				});
			} catch (t) {
				this.onRelayConnectionFailure?.(e), l(r, e, t?.message || String(t));
				return;
			}
			this.onRelayConnectionSuccess?.(e);
			let o = i.subscribe(n, {
				...t,
				oneose: () => s(r),
				onclose: (a) => {
					a.startsWith("auth-required: ") && t.onauth ? i.auth(t.onauth).then(() => {
						i.subscribe(n, {
							...t,
							oneose: () => s(r),
							onclose: (t) => {
								l(r, e, t);
							},
							alreadyHaveEvent: u,
							eoseTimeout: t.maxWait,
							abort: t.abort
						});
					}).catch((t) => {
						l(r, e, `auth was required and attempted, but failed with: ${t}`);
					}) : l(r, e, a);
				},
				alreadyHaveEvent: u,
				eoseTimeout: t.maxWait,
				abort: t.abort
			});
			a.push(o);
		}));
		return { async close(e) {
			await d, a.forEach((t) => {
				t.close(e);
			});
		} };
	}
	subscribeEose(e, t, n) {
		let r;
		return r = this.subscribe(e, t, {
			...n,
			oneose() {
				let t = "closed automatically on eose";
				r ? r.close(t) : n.onclose?.(e.map((e) => ({
					url: e,
					reason: t
				})));
			}
		}), r;
	}
	subscribeManyEose(e, t, n) {
		return this.subscribeEose(e, t, n);
	}
	async querySync(e, t, n) {
		return new Promise(async (r) => {
			let i = [];
			this.subscribeEose(e, t, {
				...n,
				onevent(e) {
					i.push(e);
				},
				onclose(e) {
					r(i);
				}
			});
		});
	}
	async get(e, t, n) {
		t.limit = 1;
		let r = await this.querySync(e, t, n);
		return r.sort((e, t) => t.created_at - e.created_at), r[0] || null;
	}
	async countMany(e, t, n, r) {
		let i = vt(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = Y(e[t]);
			a.indexOf(n) === -1 && a.push(n);
		}
		let o = await Promise.all(a.map(async (e) => {
			if (this.allowConnectingToRelay?.(e, ["read", [i]]) === !1) return null;
			let t;
			try {
				t = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (r?.maxWait || 0) ? Math.max(r.maxWait * .8, r.maxWait - 1e3) : this.maxWaitForConnection,
					abort: r?.abort
				});
			} catch {
				return this.onRelayConnectionFailure?.(e), null;
			}
			return this.onRelayConnectionSuccess?.(e), t.countWithHLL([i], { id: r?.id }).catch(() => null);
		})), s = 0, c;
		for (let e of o) {
			if (!e || (e.count > s && (s = e.count), !e.hll || e.hll.length !== 512)) continue;
			let t = bt(e.hll);
			t && (c = St(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: xt(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(Y).map(async (e, r, i) => {
			if (i.indexOf(e) !== r) return Promise.reject("duplicate url");
			if (this.allowConnectingToRelay?.(e, ["write", t]) === !1) return Promise.reject("connection skipped by allowConnectingToRelay");
			let a;
			try {
				a = await this.ensureRelay(e, {
					connectionTimeout: this.maxWaitForConnection < (n?.maxWait || 0) ? Math.max(n.maxWait * .8, n.maxWait - 1e3) : this.maxWaitForConnection,
					abort: n?.abort
				});
			} catch (t) {
				return this.onRelayConnectionFailure?.(e), Promise.reject("connection failure: " + String(t));
			}
			return a.publish(t).catch(async (e) => {
				if (e instanceof Error && e.message.startsWith("auth-required: ") && n?.onauth) return await a.auth(n.onauth), a.publish(t);
				throw e;
			}).then((e) => {
				if (this.trackRelays) {
					let e = this.seenOn.get(t.id);
					e || (e = /* @__PURE__ */ new Set(), this.seenOn.set(t.id, e)), e.add(a);
				}
				return e;
			});
		});
	}
	listConnectionStatus() {
		let e = /* @__PURE__ */ new Map();
		return this.relays.forEach((t, n) => e.set(n, t.connected)), e;
	}
	destroy() {
		this.relays.forEach((e) => e.close()), this.relays = /* @__PURE__ */ new Map();
	}
	pruneIdleRelays(e = 1e4) {
		let t = [];
		for (let [n, r] of this.relays) r.idleSince && Date.now() - r.idleSince >= e && (this.relays.delete(n), t.push(n), r.close());
		return t;
	}
}, wt;
try {
	wt = WebSocket;
} catch {}
function Tt(e) {
	wt = e;
}
var Et = class extends Ct {
	constructor(e) {
		super({
			verifyEvent: st,
			websocketImplementation: wt,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, Dt = 5e3, Ot = {
	connecting: "[NIP-46] connecting to relay:",
	connected: "[NIP-46] relay connected:",
	failed: "[NIP-46] relay connection failed:",
	partial: "[NIP-46] continuing with first reachable relays only:"
}, kt = {
	connecting: "[NIP-46] connecting to negotiated final relay:",
	connected: "[NIP-46] negotiated final relay connected:",
	failed: "[NIP-46] negotiated final relay connection failed:",
	partial: "[NIP-46] continuing with first reachable negotiated final relays only:"
}, At = class extends WebSocket {
	constructor(e, t) {
		super(e, t), this.addEventListener("open", () => {
			console.debug("[NIP-46 WS] open", { direction: "transport" });
		}), this.addEventListener("message", () => {
			console.debug("[NIP-46 WS] receive", { direction: "inbound" });
		}), this.addEventListener("close", (e) => {
			console.debug("[NIP-46 WS] close", {
				direction: "transport",
				closeCode: e.code
			});
		}), this.addEventListener("error", () => {
			console.debug("[NIP-46 WS] error", { direction: "transport" });
		});
	}
	send(e) {
		let t = e;
		if (typeof e == "string") try {
			let n = JSON.parse(e);
			if (Array.isArray(n) && n[0] === "REQ") {
				let e = !1;
				for (let t = 2; t < n.length; t++) n[t] && typeof n[t] == "object" && n[t].limit === 0 && (delete n[t].limit, n[t].since = Math.floor(Date.now() / 1e3), e = !0);
				e && (t = JSON.stringify(n), console.debug("[NIP-46 WS] patched REQ: limit:0 → since"));
			}
		} catch {}
		console.debug("[NIP-46 WS] send", { direction: "outbound" }), super.send(t);
	}
};
async function Q(e, t = Ot, n = 0) {
	let r = [...new Set(g(e))];
	if (r.length === 0) throw Error(_("no reachable relays"));
	let i = Date.now(), a = globalThis.WebSocket;
	Tt(At);
	let o = new Et();
	Tt(a);
	let s = [], c = [], l = null, u = null, d = !1, f = r.length, p = /* @__PURE__ */ new Set(), m = new Promise((e, t) => {
		l = e, u = t;
	}), h = () => {
		d || (d = !0, l?.(), l = null, u = null);
	}, v = () => {
		if (d || f > 0 || s.length > 0) return;
		d = !0;
		let t = S(e), n = c.length > 0 ? c.join("; ") : "no reachable relays";
		u?.(Error(_(t ? `${n}. ${t}` : n))), l = null, u = null;
	}, y = r.map(async (e, n) => {
		try {
			console.debug(t.connecting, {
				attempt: n + 1,
				total: r.length
			}), await o.ensureRelay(e, { connectionTimeout: Dt }), console.debug(t.connected, {
				connected: s.length + 1,
				total: r.length
			}), p.add(e), s.push(e), h();
		} catch (n) {
			let i = n instanceof Error ? n.message : String(n);
			console.warn(t.failed, {
				reason: "relay-unreachable",
				failed: c.length + 1,
				total: r.length
			}), c.push(`${e}: ${i}`);
		} finally {
			--f, v();
		}
	});
	Promise.allSettled(y);
	try {
		await m;
	} catch (e) {
		throw J("relay-connect", i, "failure"), o.destroy(), e;
	}
	n > 0 && f > 0 && await new Promise((e) => {
		let t = !1, r = setTimeout(() => {
			t || (t = !0, e());
		}, n);
		Promise.allSettled(y).then(() => {
			t || (t = !0, clearTimeout(r), e());
		});
	});
	let b = r.filter((e) => p.has(e));
	return c.length > 0 && console.warn(t.partial, {
		connected: b.length,
		failed: c.length
	}), J("relay-connect", i, "success"), {
		pool: o,
		connectedRelays: b
	};
}
var jt = 5e3, Mt = b.finalRelayListMissing, Nt = b.finalRelayListInvalid, Pt = b.finalRelayNoUsable;
function Ft(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		throw console.warn("[NIP-46] switch_relays returned malformed relay list response:", "invalid JSON"), Error(Nt);
	}
	if (!Array.isArray(t)) throw console.warn("[NIP-46] switch_relays returned malformed relay list response:", "response was not an array"), Error(Mt);
	let n = [], r = 0, i = /* @__PURE__ */ new Set();
	for (let e of t) {
		if (typeof e != "string") throw console.warn("[NIP-46] switch_relays returned malformed relay list response:", "relay entry was not a string"), Error(Nt);
		let t = v(e);
		t ? i.has(t) || (i.add(t), n.push(t)) : r += 1;
	}
	return {
		supportedRelays: n,
		parsedCount: t.length,
		unsupportedCount: r
	};
}
function It(e) {
	let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
	return t ? t.includes("unsupported") || t.includes("unknown method") || t.includes("not implemented") || t.includes("method not found") || t.includes("no such method") || t.includes("invalid method") || t.includes("no permission") || t.includes("not supported") || t.includes("not allowed") || /^no \S+ method$/.test(t) : !1;
}
async function Lt(e, t) {
	let n = Date.now(), r = await Promise.race([e.sendRequest("switch_relays", []).then((e) => ({
		type: "response",
		value: e
	})).catch((e) => ({
		type: "error",
		error: e
	})), new Promise((e) => {
		setTimeout(() => {
			e({ type: "timeout" });
		}, jt);
	})]);
	if (J("switch_relays", n, r.type === "response" ? "success" : r.type === "timeout" ? "timeout" : "failure"), r.type === "timeout") return {
		kind: "client-initial-unconfirmed",
		finalRelays: [...t],
		sessionRelayResolution: "client-initial-unconfirmed"
	};
	if (r.type === "error") {
		if (It(r.error)) return console.warn("[NIP-46] switch_relays not supported by signer", {
			method: "switch_relays",
			outcome: "method-unsupported",
			reason: "method-unsupported"
		}), {
			kind: "method-unsupported",
			finalRelays: [...t],
			sessionRelayResolution: "client-initial-fallback"
		};
		throw r.error;
	}
	if (JSON.parse(r.value) === null) return {
		kind: "signer-confirmed-unchanged",
		finalRelays: [...t],
		sessionRelayResolution: "signer-confirmed-unchanged"
	};
	let i = Ft(r.value);
	if (console.debug("[NIP-46] switch_relays response classified", {
		method: "switch_relays",
		parsed: i.parsedCount,
		supported: i.supportedRelays.length,
		unsupported: i.unsupportedCount
	}), i.supportedRelays.length === 0) throw Error(Pt);
	return {
		kind: "signer-negotiated",
		finalRelays: i.supportedRelays,
		sessionRelayResolution: "signer-negotiated"
	};
}
var Rt = 5e3, zt = 5e3, Bt = "Timed out waiting for get_public_key response", Vt = "Remote signer requested authentication during automatic identity verification", Ht = "Remote signer returned an invalid user public key", Ut = "Remote signer returned an unexpected user public key";
function Wt() {
	let e = !1, t = null;
	return {
		promise: new Promise((e, n) => {
			t = n;
		}),
		reject: () => {
			e || (e = !0, t?.(/* @__PURE__ */ Error(Vt)));
		}
	};
}
function Gt(t) {
	return e(t);
}
async function Kt(e, t, n = zt) {
	let r = Date.now(), i;
	try {
		i = await Qe(Promise.race([e.sendRequest("get_public_key", []), t.promise]), n, Bt);
	} catch (e) {
		throw J("get_public_key", r, e instanceof Error && e.message === "Timed out waiting for get_public_key response" ? "timeout" : "failure"), e;
	}
	if (J("get_public_key", r, "success"), !Gt(i)) throw Error(Ht);
	return i;
}
function qt(e) {
	let t = e instanceof Error ? e.message : typeof e == "string" ? e : "";
	return t !== "Timed out waiting for get_public_key response" && t !== "Remote signer requested authentication during automatic identity verification" && t !== "Remote signer returned an invalid user public key";
}
async function Jt(e, t, n, r) {
	let i = [
		[
			n,
			"",
			E,
			JSON.stringify(r)
		],
		[
			n,
			"",
			E
		],
		[n, ""]
	], a = null;
	for (let n of i) try {
		await Qe(Promise.race([e.sendRequest("connect", n), t.promise]), zt, "Timed out waiting for reconnect connect response");
		return;
	} catch (e) {
		a = e;
	}
	throw a;
}
async function Yt(e, t, n, r) {
	try {
		return await Kt(e, t);
	} catch (e) {
		if (!qt(e)) throw e;
	}
	return console.debug("[NIP-46] get_public_key rejected; retrying after connect"), await Jt(e, t, n, r), await Kt(e, t);
}
function Xt(e, t, n, r, i) {
	let a = Wt();
	return {
		signer: K.fromBunker(e, {
			pubkey: t,
			relays: n,
			secret: r
		}, {
			pool: i,
			onauth: a.reject
		}),
		authChallenge: a
	};
}
async function $(e) {
	if (e) try {
		await e.close();
	} catch {}
}
async function Zt(e, t, n = Rt) {
	return await Kt(e, t, n);
}
function Qt(e) {
	return e instanceof Error && e.message === "Timed out waiting for get_public_key response";
}
var $t = b.finalLocalRelayUnreachable, en = b.finalRelayVerificationFailed, tn = class {
	clientMetadata;
	bunkerSigner = null;
	signerAdapter = null;
	userPubkey = null;
	clientSecretKeyHex = null;
	pool = null;
	currentSession = null;
	persistenceBinding = null;
	operationPromise = null;
	retiredRuntimeClosers = /* @__PURE__ */ new Set();
	identityMismatchHandler = null;
	sessionEpoch = 0;
	constructor(e) {
		this.clientMetadata = e.clientMetadata;
	}
	adoptRuntime(e, t) {
		this.pool = e.pool, this.clientSecretKeyHex = e.clientSecretKeyHex, this.userPubkey = e.userPubkey, this.bunkerSigner = e.bunkerSigner, this.signerAdapter = e.signerAdapter, this.sessionEpoch += 1, this.setCurrentSession(t);
	}
	setCurrentSession(e) {
		this.currentSession = e ? {
			clientSecretKeyHex: e.clientSecretKeyHex,
			remoteSignerPubkey: e.remoteSignerPubkey,
			relays: [...e.relays],
			userPubkey: e.userPubkey,
			relayResolution: x(e.relayResolution)
		} : null;
	}
	updateCurrentSessionFromRuntime() {
		this.bunkerSigner && this.userPubkey && this.clientSecretKeyHex && this.setCurrentSession({
			clientSecretKeyHex: this.clientSecretKeyHex,
			remoteSignerPubkey: this.currentSession?.remoteSignerPubkey ?? this.bunkerSigner.bp.pubkey,
			relays: this.currentSession?.relays ? [...this.currentSession.relays] : [...this.bunkerSigner.bp.relays],
			userPubkey: this.userPubkey,
			relayResolution: this.currentSession?.relayResolution
		});
	}
	writeSessionSnapshot(e, t, n) {
		te(e, t, n);
	}
	writeSession(e, t) {
		this.currentSession && this.writeSessionSnapshot(e, t, this.currentSession);
	}
	async closeRuntimeResources() {
		let e = this.snapshotRuntime();
		this.detachRuntimeIfCurrent(e), await Promise.all([this.closeRuntimeSnapshot(e), ...Array.from(this.retiredRuntimeClosers, (e) => e())]);
	}
	snapshotRuntime() {
		return {
			pool: this.pool,
			bunkerSigner: this.bunkerSigner,
			signerAdapter: this.signerAdapter,
			userPubkey: this.userPubkey,
			clientSecretKeyHex: this.clientSecretKeyHex
		};
	}
	isCurrentRuntime(e) {
		return this.pool === e.pool && this.bunkerSigner === e.bunkerSigner && this.signerAdapter === e.signerAdapter && this.userPubkey === e.userPubkey && this.clientSecretKeyHex === e.clientSecretKeyHex;
	}
	isCurrentSessionSnapshot(e) {
		let t = this.currentSession;
		return t !== null && t.clientSecretKeyHex === e.clientSecretKeyHex && t.remoteSignerPubkey === e.remoteSignerPubkey && t.userPubkey === e.userPubkey && t.relayResolution === e.relayResolution && t.relays.length === e.relays.length && t.relays.every((t, n) => t === e.relays[n]);
	}
	isCurrentPersistenceBinding(e) {
		let t = this.persistenceBinding;
		return !e || !t ? e === t : t.storage === e.storage && t.pubkeyHex === e.pubkeyHex;
	}
	detachRuntimeIfCurrent(e) {
		return this.isCurrentRuntime(e) ? (this.bunkerSigner = null, this.signerAdapter = null, this.userPubkey = null, this.clientSecretKeyHex = null, this.pool = null, e) : null;
	}
	async closeRuntimeSnapshot(e) {
		if (e.signerAdapter?.cancelPendingRequests(), e.bunkerSigner) try {
			await e.bunkerSigner.close();
		} catch {}
		e.pool?.destroy();
	}
	async retireRuntimeSnapshot(e) {
		if (!e.signerAdapter?.hasPendingRequests) {
			await this.closeRuntimeSnapshot(e);
			return;
		}
		let t = e.signerAdapter.retire(), n = null, r, i = () => (n ||= (clearTimeout(r), this.retiredRuntimeClosers.delete(i), this.closeRuntimeSnapshot(e)), n);
		this.retiredRuntimeClosers.add(i), r = setTimeout(() => {
			i().catch(() => {
				console.warn("[NIP-46] retired runtime cleanup failed");
			});
		}, w), t.then(i).catch(() => {
			console.warn("[NIP-46] retired runtime cleanup failed");
		});
	}
	isCurrentSession(e, t = e.userPubkey) {
		return this.currentSession !== null && t === e.userPubkey && this.currentSession.userPubkey === e.userPubkey && this.currentSession.remoteSignerPubkey === e.remoteSignerPubkey && this.currentSession.clientSecretKeyHex === e.clientSecretKeyHex;
	}
	getRuntimeSignerForSession(e) {
		return !this.currentSession || this.currentSession.userPubkey !== e || this.userPubkey !== e || !this.bunkerSigner || !this.signerAdapter ? null : this.signerAdapter;
	}
	async rebuildConnection() {
		if (!this.currentSession) return !1;
		let e = {
			...this.currentSession,
			relays: [...this.currentSession.relays]
		}, t = this.snapshotRuntime(), n = this.persistenceBinding ? { ...this.persistenceBinding } : null, r = this.sessionEpoch, i = null, a = null, o = Date.now(), s = async () => {
			if (a) {
				try {
					await a.close();
				} catch {}
				a = null;
			}
			i?.destroy(), i = null;
		}, c = async () => {
			if (await s(), r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t)) return !1;
			let n = this.detachRuntimeIfCurrent(t);
			return n && await this.closeRuntimeSnapshot(n), !1;
		};
		try {
			let s = l(e.clientSecretKeyHex), u = g(e.relays), { pool: d } = await Q(u);
			i = d;
			let f = Wt();
			a = K.fromBunker(s, {
				pubkey: e.remoteSignerPubkey,
				relays: u,
				secret: null
			}, {
				pool: d,
				onauth: f.reject
			});
			let p = new O(a, e.userPubkey);
			if (await Yt(a, f, e.remoteSignerPubkey, this.clientMetadata) !== e.userPubkey) throw Error(Ut);
			let m = {
				...e,
				relays: u
			};
			return r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t) || !this.isCurrentPersistenceBinding(n) ? await c() : (n && this.writeSessionSnapshot(n.storage, n.pubkeyHex, m), this.adoptRuntime({
				pool: i,
				clientSecretKeyHex: e.clientSecretKeyHex,
				userPubkey: e.userPubkey,
				bunkerSigner: a,
				signerAdapter: p
			}, m), i = null, a = null, await this.retireRuntimeSnapshot(t), J("rebuild", o, "success"), console.debug("[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt"), !0);
		} catch (t) {
			return J("rebuild", o, "failure"), await c(), console.warn("[NIP-46] rebuildConnection candidate verification failed"), t instanceof Error && t.message === "Remote signer returned an unexpected user public key" && r === this.sessionEpoch && this.isCurrentSessionSnapshot(e) && this.notifyIdentityMismatch(e.userPubkey), !1;
		}
	}
	notifyIdentityMismatch(e) {
		let t = this.identityMismatchHandler;
		t && (console.warn("[NIP-46] saved session identity mismatch", { reason: "identity-mismatch" }), (async () => {
			try {
				await t(e);
			} catch {
				console.error("[NIP-46] identity mismatch handler failed", { reason: "unexpected" });
			}
		})());
	}
	setIdentityMismatchHandler(e) {
		this.identityMismatchHandler = e;
	}
	async runOperation(e) {
		let t = (async () => await e())();
		this.operationPromise = t;
		try {
			return await t;
		} finally {
			this.operationPromise === t && (this.operationPromise = null);
		}
	}
	bindSessionPersistence(e, t) {
		this.persistenceBinding = {
			storage: e,
			pubkeyHex: t
		};
	}
	hasRecoverableSession() {
		return this.currentSession !== null;
	}
	hasSessionFor(e) {
		return this.currentSession?.userPubkey === e || this.userPubkey === e;
	}
	async connect(e, t = 3e4) {
		console.debug("[NIP-46] bunker connect parsing", { stage: "start" });
		let n = await ze(e);
		if (!n) throw Error("Invalid bunker URL");
		if (console.debug("[NIP-46] bunker connect input parsed", {
			stage: "parsed",
			relays: n.relays.length
		}), n.relays.length === 0) throw Error("No relays specified in bunker URL");
		let r = Date.now(), i = null, o = null, s = async () => {
			if (o) {
				try {
					await o.close();
				} catch {}
				o = null;
			}
			i?.destroy(), i = null;
		};
		try {
			let e = g(n.relays), { pool: s } = await Q(e);
			i = s;
			let c = {
				...n,
				relays: e
			}, l = Xe(), u = a(l), d = Wt();
			o = K.fromBunker(l, c, {
				pool: s,
				onauth: d.reject
			});
			let f = c.secret || "", p = f.includes(" ") ? f.replace(/ /g, "+") : f, m = (p === f ? [f] : [f, p]).flatMap((e) => [
				[
					c.pubkey,
					e,
					E,
					JSON.stringify(this.clientMetadata)
				],
				[
					c.pubkey,
					e,
					E
				],
				[c.pubkey, e]
			]), h = null, _ = null;
			for (let e of m) {
				let n = !1;
				try {
					await Qe(Promise.race([o.sendRequest("connect", e), d.promise]), t, "Bunker did not respond. The relay is connected but the remote signer may be offline or the secret may have expired."), n = !0;
					try {
						_ = await Kt(o, d), h = null;
					} catch (e) {
						if (D(e)) {
							let e = await Qe(Promise.race([o.signEvent({
								kind: 1,
								content: "",
								tags: [],
								created_at: Math.floor(Date.now() / 1e3)
							}), d.promise]), t, "Timed out waiting for sign_event pubkey fallback response");
							if (!Gt(e.pubkey)) throw Error(Ht);
							_ = e.pubkey, h = null;
						} else h = e;
					}
					break;
				} catch (e) {
					if (h = e, n) break;
				}
			}
			if (h || !_) throw h ?? /* @__PURE__ */ Error("Failed to resolve user public key after connect");
			let v = new O(o, _);
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: i,
				clientSecretKeyHex: u,
				userPubkey: _,
				bunkerSigner: o,
				signerAdapter: v
			}, {
				clientSecretKeyHex: u,
				remoteSignerPubkey: c.pubkey,
				relays: [...e],
				userPubkey: _
			}), i = null, o = null, J("bunker-connect", r, "success"), _;
		} catch (e) {
			throw J("bunker-connect", r, "failure"), await s(), e;
		}
	}
	async startNostrConnect(e, t = ee) {
		let i = g(e);
		if (i.length === 0) throw Error(b.nostrConnectRelayRequired);
		let o = Xe(), s = a(o), c = Ze(o), l = a(Xe()), u = Ve({
			clientPubkey: c,
			relays: i,
			secret: l,
			perms: [...re],
			...this.clientMetadata
		}), d = !1, f = !1, p = !1, m = null, h = null, _ = null, v = null, x = null, S = [], w = null, E = null, te = null, D = null, k = () => Error(b.nostrConnectCancelled), A = async () => {
			if (!d) {
				if (d = !0, m?.close(), m = null, w &&= (clearTimeout(w), null), E) {
					let e = E;
					E = null, e(k());
				}
				await $(h), h = null, await $(_), _ = null, await $(v), v = null, x?.destroy(), x = null;
			}
		}, j = null, M = null, N = null, P = null, F = null, I = null, L = !1, R = !1, z = () => {
			if (f) throw k();
		}, B = async () => {
			z(), await new Promise((e, t) => {
				E = t, w = setTimeout(() => {
					w = null, E = null, e();
				}, C);
			});
		}, ae = async (e, t) => {
			let n = Date.now() + T;
			for (;;) {
				z();
				let r = Xt(o, e, S, l, t), i = r.signer;
				h = i;
				try {
					let e = await Zt(i, r.authChallenge, ne);
					return z(), {
						signer: i,
						userPubkey: e
					};
				} catch (e) {
					if (h === i && (h = null), await $(i), f) throw k();
					if (!Qt(e)) throw e;
					let t = e instanceof Error ? e : Error(String(e));
					if (Date.now() + 1e3 + 5e3 > n) throw t;
					console.debug("[NIP-46] get_public_key readiness timed out; retrying on initial ready relay"), await B();
				}
			}
		}, oe = async (e, t, n) => {
			let r = n.some((e) => y(e)), i = null, a = null;
			try {
				i = await Q(n, kt), z();
			} catch (e) {
				throw f ? k() : r ? Error($t) : e;
			}
			let s = Date.now() + T;
			for (;;) try {
				let r = Xt(o, e, n, l, i.pool);
				a = r.signer;
				let s = await Zt(a, r.authChallenge);
				if (z(), s !== t) throw console.warn("[NIP-46] negotiated final relay identity mismatch", { reason: "identity-mismatch" }), Error(en);
				return {
					pool: i.pool,
					signer: a,
					userPubkey: s
				};
			} catch (e) {
				if (f) throw k();
				if (console.warn("[NIP-46] negotiated final relay verification failed", { reason: "relay-negotiation-invalid" }), await $(a), a = null, !Qt(e) || Date.now() + 1e3 + 5e3 > s) throw i.pool.destroy(), Error(en);
				console.debug("[NIP-46] negotiated final relay readiness timed out; retrying"), await B();
			}
		}, V = new Promise((e, t) => {
			j = e, M = t;
		}), H = new Promise((e, t) => {
			N = e, P = t;
		}), se = () => {
			L || (L = !0, N?.(), N = null, P = null);
		}, U = (e) => {
			L || (L = !0, P?.(e), N = null, P = null);
		}, ce = () => {
			R || (R = !0, F?.(), F = null, I = null);
		}, W = (e) => {
			R || (R = !0, I?.(e), F = null, I = null);
		}, le = new Promise((e, t) => {
			F = e, I = t;
		}), ue = {
			get connectionUri() {
				return u;
			},
			ready: H,
			handshakeStarted: le,
			completion: V,
			cancel: async () => {
				if (f) return;
				f = !0, await A();
				let e = k();
				U(e), W(e), M?.(e);
			}
		};
		return H.catch(() => void 0), le.catch(() => void 0), V.catch(() => void 0), (async () => {
			try {
				let e = await Q(i, Ot, ie);
				if (f) {
					e.pool.destroy();
					return;
				}
				if (x = e.pool, S = [...e.connectedRelays], u = Ve({
					clientPubkey: c,
					relays: S,
					secret: l,
					perms: [...re],
					...this.clientMetadata
				}), f) {
					let e = k();
					await A(), U(e);
					let t = M;
					t && t(e);
					return;
				}
				te = Date.now(), m = x.subscribe(S, {
					kinds: [r.NostrConnect],
					"#p": [c],
					limit: 0
				}, {
					oneose: () => {
						console.debug("[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response");
					},
					onevent: async (e) => {
						if (console.debug("[NIP-46] handshake response received", { stage: "response-received" }), f) console.debug("[NIP-46] EVENT ignored: already settled");
						else {
							ce();
							try {
								console.debug("[NIP-46] handshake decrypt started", { stage: "decrypt-start" });
								let t = n.getConversationKey(o, e.pubkey), r;
								try {
									r = n.decrypt(e.content, t), console.debug("[NIP-46] handshake decrypt succeeded", { stage: "decrypt-success" });
								} catch (e) {
									throw console.debug("[NIP-46] handshake decrypt failed", {
										stage: "decrypt-failure",
										reason: "unexpected"
									}), e;
								}
								let i = JSON.parse(r).result, a = i === "ack", c = i === l;
								if (!c && !a) {
									console.debug("[NIP-46] handshake response rejected", {
										stage: "response-rejected",
										reason: "unexpected"
									});
									return;
								}
								a && !c && console.warn("[NIP-46] handshake accepted compatibility acknowledgement", { stage: "compatibility-ack" }), console.debug("[NIP-46] handshake accepted", { stage: "accepted" }), p = !0, D = Date.now(), te !== null && J("handshake-wait", te, "success"), m?.close(), m = null;
								let u = x;
								if (!u) throw Error(b.handshakePoolUnavailable);
								let d = await ae(e.pubkey, u);
								h = d.signer;
								let g = d.userPubkey, y = await Lt(h, S);
								z();
								let C = y.finalRelays, ee = [...C], w = x, T = h;
								if (y.kind === "signer-negotiated") {
									let t = x, n = await oe(e.pubkey, g, C);
									w = n.pool, x = w, T = n.signer, _ = T, g = n.userPubkey, ee = [...C], await $(h), h = null, t && t !== w && t.destroy();
								}
								if (y.kind === "client-initial-unconfirmed") {
									let t = w;
									if (!t) throw Error("Nostr Connect handshake pool is unavailable");
									console.debug("[NIP-46] switch_relays timed out; verifying signer on initial ready relay"), await $(h), h = null;
									let n = Xt(o, e.pubkey, C, l, t);
									if (v = n.signer, T = v, g = await Zt(T, n.authChallenge), z(), g !== d.userPubkey) throw Error(en);
									ee = [...C];
								}
								z(), await this.closeRuntimeResources(), this.adoptRuntime({
									pool: w,
									clientSecretKeyHex: s,
									userPubkey: g,
									bunkerSigner: T,
									signerAdapter: new O(T, g)
								}, {
									clientSecretKeyHex: s,
									remoteSignerPubkey: e.pubkey,
									relays: [...ee],
									userPubkey: g,
									relayResolution: y.sessionRelayResolution
								}), T === v && (v = null), T === _ && (_ = null), T === h && (h = null), D !== null && J("post-handshake", D, "success"), console.debug("[NIP-46] auth completed after identity verification"), f = !0, j?.(g);
							} catch (e) {
								if (f) {
									await A();
									return;
								}
								D !== null && J("post-handshake", D, "failure"), console.debug("[NIP-46] Nostr Connect candidate verification failed"), f = !0, await A(), M?.(e);
							}
						}
					},
					onclose: async () => {
						if (console.debug("[NIP-46] handshake subscription closed", { stage: "closed" }), f || p) return;
						f = !0, await A();
						let e = Error(b.nostrConnectTimeout);
						W(e), M?.(e);
					},
					maxWait: t
				}), se();
			} catch (e) {
				if (f) return;
				f = !0, await A(), U(e), W(e);
				let t = M;
				t && t(e);
			}
		})(), ue;
	}
	async reconnect(e) {
		let t = {
			...e,
			relays: [...e.relays]
		}, n = null, r = null, i = Date.now(), a = async () => {
			if (r) {
				try {
					await r.close();
				} catch {}
				r = null;
			}
			n?.destroy(), n = null;
		};
		try {
			let e = l(t.clientSecretKeyHex), a = g(t.relays), { pool: o } = await Q(a);
			n = o;
			let s = {
				pubkey: t.remoteSignerPubkey,
				relays: a,
				secret: null
			}, c = Wt();
			if (r = K.fromBunker(e, s, {
				pool: o,
				onauth: c.reject
			}), await Yt(r, c, s.pubkey, this.clientMetadata) !== t.userPubkey) throw Error(Ut);
			let u = new O(r, t.userPubkey), d = {
				...t,
				relays: a
			};
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: n,
				clientSecretKeyHex: t.clientSecretKeyHex,
				userPubkey: t.userPubkey,
				bunkerSigner: r,
				signerAdapter: u
			}, d), n = null, r = null, J("reconnect", i, "success"), console.debug("[NIP-46] reconnect: session restored after live identity verification"), t.userPubkey;
		} catch (e) {
			throw J("reconnect", i, "failure"), await a(), e;
		}
	}
	async restoreSessionInBackground(e, t) {
		let n = g(e.relays);
		if (n.length === 0) throw Error(_("no reachable relays"));
		this.operationPromise = null, this.sessionEpoch += 1;
		let r = this.closeRuntimeResources();
		return this.setCurrentSession({
			...e,
			relays: n
		}), this.persistenceBinding = t ? { ...t } : null, this.runOperation(() => this.rebuildConnection()).catch(() => {
			console.warn("[NIP-46] background session restore failed", { reason: "unexpected" });
		}), await r, e.userPubkey;
	}
	async disconnect() {
		this.operationPromise = null, this.sessionEpoch += 1, this.setCurrentSession(null), this.persistenceBinding = null, await this.closeRuntimeResources();
	}
	isConnected() {
		return this.bunkerSigner !== null && this.userPubkey !== null;
	}
	async ensureConnection() {
		return this.operationPromise ? await this.operationPromise : await this.runOperation(() => this.rebuildConnection());
	}
	async getSignerForSession(e) {
		let t = this.currentSession;
		if (!t || t.userPubkey !== e) return null;
		let n = {
			clientSecretKeyHex: t.clientSecretKeyHex,
			remoteSignerPubkey: t.remoteSignerPubkey,
			userPubkey: t.userPubkey
		}, r = this.operationPromise, i = null;
		if (r) try {
			i = await r;
		} catch {
			i = !1, console.warn("[NIP-46] signer request: pending operation failed", { reason: "unexpected" });
		}
		if (!this.isCurrentSession(n, e)) return null;
		if (!r || i === !0) {
			let t = this.getRuntimeSignerForSession(e);
			if (t) return t;
		}
		console.debug("[NIP-46] signer request: starting limited reconnect");
		let a;
		try {
			a = await this.ensureConnection();
		} catch {
			return console.error("[NIP-46] signer request: reconnect threw unexpectedly", { reason: "unexpected" }), null;
		}
		if (!a) return console.warn("[NIP-46] signer request: limited reconnect failed"), null;
		if (!this.isCurrentSession(n, e)) return null;
		let o = this.getRuntimeSignerForSession(e);
		return o && console.debug("[NIP-46] signer request: limited reconnect succeeded"), o;
	}
	getSigner() {
		return this.signerAdapter;
	}
	getUserPubkey() {
		return this.userPubkey;
	}
	saveSession(e, t) {
		this.bindSessionPersistence(e, t), this.currentSession || this.updateCurrentSessionFromRuntime(), this.writeSession(e, this.persistenceBinding?.pubkeyHex);
	}
};
export { tn as Nip46Runtime };

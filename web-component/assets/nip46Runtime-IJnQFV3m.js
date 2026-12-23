import { $l as e, Ql as t, Xl as n, Zl as r, _u as i, au as a, bu as o, cu as s, du as c, eu as l, fu as u, hu as d, iu as f, lu as p, mu as m, nu as h, pu as g, su as _, tu as v, uu as y, yu as b } from "./App-UDTR5mux.js";
import { l as x, o as ee, r as te, u as S } from "./esm-BEXCbRCR.js";
import { n as C, t as w } from "./secp256k1-Gp97csZ5.js";
import { c as T, d as E, g as D, i as O, p as k, r as A, t as j } from "./base-Bu2yXOfA.js";
import { s as M, t as N } from "./chacha-CMRhDXwr.js";
var P = new TextDecoder("utf-8"), F = new TextEncoder();
function I(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function L(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var R = Symbol("verified"), z = (e) => e instanceof Object;
function B(e) {
	if (!z(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !L(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function V(e) {
	let t = O(F.encode(function(e) {
		if (!B(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return T(t);
}
var H = new class {
	generateSecretKey() {
		return w.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return T(w.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = T(w.getPublicKey(t)), n.id = V(n), n.sig = T(w.sign(k(V(n)), t)), n[R] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[R] == "boolean") return e[R];
		try {
			let t = V(e);
			if (t !== e.id) return e[R] = !1, !1;
			let n = w.verify(k(e.sig), k(t), k(e.pubkey));
			return e[R] = n, n;
		} catch {
			return e[R] = !1, !1;
		}
	}
}();
H.generateSecretKey;
var U = H.getPublicKey, ne = H.finalizeEvent, re = H.verifyEvent, ie = 1, W = 0xffffffff, G = 65536;
function ae(e, t) {
	let n = C.getSharedSecret(e, k("02" + t)).subarray(1, 33);
	return S(O, n, F.encode("nip44-v2"));
}
function K(e, t) {
	let n = x(O, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function oe(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function se(e) {
	if (!Number.isSafeInteger(e) || e < ie || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function ce(e) {
	if (!Number.isSafeInteger(e) || e < G || e > W) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function le(e) {
	let t = F.encode(e), n = t.length;
	if (n < ie || n > W) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let r = n >= G ? E(new Uint8Array([0, 0]), ce(n)) : se(n), i = new Uint8Array(oe(n) - n);
	return E(r, t, i);
}
function ue(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < G) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < ie || r > W || a.length !== r || e.length !== i + oe(r)) throw Error("invalid padding");
	return P.decode(a);
}
function de(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = E(n, t);
	return A(O, e, r);
}
function et(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length, n;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	try {
		n = j.decode(e);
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
function tt(e, t, n = D(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = K(t, n), o = le(e), s = N(r, i, o), c = de(a, s, n);
	return j.encode(E(new Uint8Array([2]), n, s, c));
}
function nt(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = et(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = K(t, n), c = de(s, r, n);
	if (!M(c, i)) throw Error("invalid MAC");
	return ue(N(a, o, r));
}
var rt = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, it = 22242, at = 24133;
function ot(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function st(e, t) {
	for (let n = 0; n < e.length; n++) if (ot(e[n], t)) return !0;
	return !1;
}
function ct(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function lt(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function ut(e, t) {
	return {
		kind: it,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var dt = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, en = class {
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
		this.url = I(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new en(e, t);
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
		if (!this.connectionPromise) throw new dt(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(ut(this.url, t)), a = setTimeout(() => {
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new tn(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = lt(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = ct(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					st(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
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
						if (!(e instanceof dt)) throw e;
					});
					return;
				default: this.openSubs.get(e[1])?.oncustom?.(e);
			}
		} catch (e) {
			try {
				let [n, r, i] = JSON.parse(t);
				console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
			} catch {
				console.warn(`[nostr] relay ${this.url} error processing message:`, e);
			}
		}
	}
}, tn = class {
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
				if (!(e instanceof dt)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, q = 256, nn = q * 2;
new TextEncoder();
function rn(e, t) {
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
function an(e) {
	if (e.length !== nn || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(q);
	for (let n = 0; n < q; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function on(e) {
	if (e.length !== q) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < q; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function sn(e, t) {
	if (e.length === 0 && (e = new Uint8Array(q)), e.length !== q) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== q) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < q; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var cn = class {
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
		e = I(e);
		let n = this.relays.get(e);
		if (n || (n = new en(e, {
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
		e.map(I).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = I(e[n]);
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
		});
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
		let i = rn(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = I(e[t]);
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
			let t = an(e.hll);
			t && (c = sn(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: on(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(I).map(async (e, r, i) => {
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
}, ln;
try {
	ln = WebSocket;
} catch {}
var un = class extends cn {
	constructor(e) {
		super({
			verifyEvent: re,
			websocketImplementation: ln,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, dn;
try {
	dn = fetch;
} catch {}
var er = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
async function tr(e) {
	let t = e.match(er);
	if (t) try {
		let e = t[1], n = new URLSearchParams(t[2]);
		return {
			pubkey: e,
			relays: n.getAll("relay"),
			secret: n.get("secret")
		};
	} catch {}
	return nr(e);
}
async function nr(e) {
	let t = e.match(rt);
	if (!t) return null;
	let [n, r = "_", i] = t;
	try {
		let e = `https://${i}/.well-known/nostr.json?name=${r}`, t = await (await dn(e, { redirect: "error" })).json(), n = t.names[r];
		return {
			pubkey: n,
			relays: t.nip46[n] || [],
			secret: null
		};
	} catch {
		return null;
	}
}
function rr(e) {
	let t = new URLSearchParams();
	return e.relays.forEach((e) => {
		t.append("relay", e);
	}), t.append("secret", e.secret), e.perms && e.perms.length > 0 && t.append("perms", e.perms.join(",")), e.name && t.append("name", e.name), e.url && t.append("url", e.url), e.image && t.append("image", e.image), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
var J = class {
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
		this.params = t, this.pool = t.pool || new un(), this.secretKey = e, this.isOpen = !1, this.idPrefix = Math.random().toString(36).substring(7), this.serial = 0, this.listeners = {}, this.waitingForAuth = {};
	}
	static fromBunker(e, t, n = {}) {
		if (t.relays.length === 0) throw Error("no relays specified for this bunker");
		let r = new J(e, n);
		return r.conversationKey = ae(e, t.pubkey), r.bp = t, r.setupSubscription(), r;
	}
	static async fromURI(e, t, n = {}, r = 3e5) {
		let i = new URL(t), a = i.searchParams.get("secret");
		if (!a) throw Error("nostrconnect:// URI has no secret");
		let o = new J(e, n), s = U(e);
		return new Promise((t, c) => {
			let l = !1, u = o.pool.subscribe(i.searchParams.getAll("relay"), {
				kinds: [at],
				"#p": [s],
				limit: 0
			}, {
				onevent: async (r) => {
					try {
						let s = ae(e, r.pubkey), c = nt(r.content, s);
						JSON.parse(c).result === a && (u.close(), o.bp = {
							pubkey: r.pubkey,
							relays: i.searchParams.getAll("relay"),
							secret: a
						}, o.conversationKey = ae(e, r.pubkey), o.setupSubscription(), l = !0, n.skipSwitchRelays || await Promise.race([new Promise((e) => setTimeout(e, 1e3)), o.switchRelays()]), t(o));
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
			kinds: [at],
			authors: [this.bp.pubkey],
			"#p": [U(this.secretKey)],
			limit: 0
		}, {
			onevent: async (r) => {
				let { id: i, result: a, error: o } = JSON.parse(nt(r.content, n));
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
				let i = `${this.idPrefix}-${this.serial}`, a = tt(JSON.stringify({
					id: i,
					method: e,
					params: t
				}), this.conversationKey), o = ne({
					kind: at,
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
		if (re(n)) return n;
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
function ir(e, t, n) {
	return new Promise((r, i) => {
		let a = setTimeout(() => {
			i(new b("timeout", n));
		}, t);
		e.then((e) => {
			clearTimeout(a), r(e);
		}, (e) => {
			clearTimeout(a), i(e);
		});
	});
}
function Y(e, t, n, r) {
	e.debug("[NIP-46] phase timing", {
		phase: t,
		outcome: r,
		durationMs: Date.now() - n
	});
}
new TextDecoder("utf-8");
var ar = new TextEncoder();
function X(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function or(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var Z = Symbol("verified"), sr = (e) => e instanceof Object;
function cr(e) {
	if (!sr(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !or(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function lr(e) {
	let t = O(ar.encode(function(e) {
		if (!cr(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return T(t);
}
var ur = new class {
	generateSecretKey() {
		return w.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return T(w.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = T(w.getPublicKey(t)), n.id = lr(n), n.sig = T(w.sign(k(lr(n)), t)), n[Z] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[Z] == "boolean") return e[Z];
		try {
			let t = lr(e);
			if (t !== e.id) return e[Z] = !1, !1;
			let n = w.verify(k(e.sig), k(t), k(e.pubkey));
			return e[Z] = n, n;
		} catch {
			return e[Z] = !1, !1;
		}
	}
}();
ur.generateSecretKey, ur.getPublicKey, ur.finalizeEvent;
var dr = ur.verifyEvent, ei = 22242;
function ti(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function ni(e, t) {
	for (let n = 0; n < e.length; n++) if (ti(e[n], t)) return !0;
	return !1;
}
function ri(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function ii(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function ai(e, t) {
	return {
		kind: ei,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var oi = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, si = class {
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
		this.url = X(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new si(e, t);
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
		if (!this.connectionPromise) throw new oi(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(ai(this.url, t)), a = setTimeout(() => {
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new ci(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = ii(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = ri(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					ni(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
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
						if (!(e instanceof oi)) throw e;
					});
					return;
				default: this.openSubs.get(e[1])?.oncustom?.(e);
			}
		} catch (e) {
			try {
				let [n, r, i] = JSON.parse(t);
				console.warn(`[nostr] relay ${this.url} error processing message:`, e, i);
			} catch {
				console.warn(`[nostr] relay ${this.url} error processing message:`, e);
			}
		}
	}
}, ci = class {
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
				if (!(e instanceof oi)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, Q = 256, li = Q * 2;
new TextEncoder();
function ui(e, t) {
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
function di(e) {
	if (e.length !== li || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(Q);
	for (let n = 0; n < Q; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function ea(e) {
	if (e.length !== Q) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < Q; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function ta(e, t) {
	if (e.length === 0 && (e = new Uint8Array(Q)), e.length !== Q) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== Q) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < Q; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var na = class {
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
		e = X(e);
		let n = this.relays.get(e);
		if (n || (n = new si(e, {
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
		e.map(X).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = X(e[n]);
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
		});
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
		let i = ui(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = X(e[t]);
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
			let t = di(e.hll);
			t && (c = ta(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: ea(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(X).map(async (e, r, i) => {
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
}, ra;
try {
	ra = WebSocket;
} catch {}
function ia(e) {
	ra = e;
}
var aa = class extends na {
	constructor(e) {
		super({
			verifyEvent: dr,
			websocketImplementation: ra,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, oa = 5e3, sa = {
	connecting: "[NIP-46] connecting to relay:",
	connected: "[NIP-46] relay connected:",
	failed: "[NIP-46] relay connection failed:",
	partial: "[NIP-46] continuing with first reachable relays only:"
}, ca = {
	connecting: "[NIP-46] connecting to negotiated final relay:",
	connected: "[NIP-46] negotiated final relay connected:",
	failed: "[NIP-46] negotiated final relay connection failed:",
	partial: "[NIP-46] continuing with first reachable negotiated final relays only:"
};
function la(e) {
	return class extends WebSocket {
		constructor(t, n) {
			super(t, n), this.addEventListener("open", () => {
				e.debug("[NIP-46 WS] open", { direction: "transport" });
			}), this.addEventListener("message", () => {
				e.debug("[NIP-46 WS] receive", { direction: "inbound" });
			}), this.addEventListener("close", (t) => {
				e.debug("[NIP-46 WS] close", {
					direction: "transport",
					closeCode: t.code
				});
			}), this.addEventListener("error", () => {
				e.debug("[NIP-46 WS] error", { direction: "transport" });
			});
		}
		send(t) {
			let n = t;
			if (typeof t == "string") try {
				let r = JSON.parse(t);
				if (Array.isArray(r) && r[0] === "REQ") {
					let t = !1;
					for (let e = 2; e < r.length; e++) r[e] && typeof r[e] == "object" && r[e].limit === 0 && (delete r[e].limit, r[e].since = Math.floor(Date.now() / 1e3), t = !0);
					t && (n = JSON.stringify(r), e.debug("[NIP-46 WS] patched REQ: limit:0 → since"));
				}
			} catch {}
			e.debug("[NIP-46 WS] send", { direction: "outbound" }), super.send(n);
		}
	};
}
globalThis.console;
async function ua(e, n, r = sa, a = 0) {
	let s = [...new Set(h(n))];
	if (s.length === 0) throw o(i);
	let c = Date.now(), l = globalThis.WebSocket;
	ia(la(e));
	let u = new aa();
	ia(l);
	let d = [], f = [], p = null, m = null, g = !1, _ = s.length, v = /* @__PURE__ */ new Set(), y = new Promise((e, t) => {
		p = e, m = t;
	}), b = () => {
		g || (g = !0, p?.(), p = null, m = null);
	}, x = () => {
		if (g || _ > 0 || d.length > 0) return;
		g = !0;
		let e = t(n), r = f.length > 0 ? f.join("; ") : i;
		m?.(o(e ? `${r}. ${e}` : r)), p = null, m = null;
	}, ee = s.map(async (t, n) => {
		try {
			e.debug(r.connecting, {
				attempt: n + 1,
				total: s.length
			}), await u.ensureRelay(t, { connectionTimeout: oa }), e.debug(r.connected, {
				connected: d.length + 1,
				total: s.length
			}), v.add(t), d.push(t), b();
		} catch (n) {
			let i = n instanceof Error ? n.message : String(n);
			e.warn(r.failed, {
				reason: "relay-unreachable",
				failed: f.length + 1,
				total: s.length
			}), f.push(`${t}: ${i}`);
		} finally {
			--_, x();
		}
	});
	Promise.allSettled(ee);
	try {
		await y;
	} catch (t) {
		throw Y(e, "relay-connect", c, "failure"), u.destroy(), t;
	}
	a > 0 && _ > 0 && await new Promise((e) => {
		let t = !1, n = setTimeout(() => {
			t || (t = !0, e());
		}, a);
		Promise.allSettled(ee).then(() => {
			t || (t = !0, clearTimeout(n), e());
		});
	});
	let te = s.filter((e) => v.has(e));
	return f.length > 0 && e.warn(r.partial, {
		connected: te.length,
		failed: f.length
	}), Y(e, "relay-connect", c, "success"), {
		pool: u,
		connectedRelays: te
	};
}
var da = 5e3, eo = d.finalRelayListMissing, to = d.finalRelayListInvalid, no = d.finalRelayNoUsable;
function ro(e, t) {
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "invalid JSON"), new b("final_relay_list_invalid", to);
	}
	if (!Array.isArray(n)) throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "response was not an array"), new b("final_relay_list_missing", eo);
	let r = [], i = 0, a = /* @__PURE__ */ new Set();
	for (let t of n) {
		if (typeof t != "string") throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "relay entry was not a string"), new b("final_relay_list_invalid", to);
		let n = v(t);
		n ? a.has(n) || (a.add(n), r.push(n)) : i += 1;
	}
	return {
		supportedRelays: r,
		parsedCount: n.length,
		unsupportedCount: i
	};
}
function io(e) {
	let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
	return t ? t.includes("unsupported") || t.includes("unknown method") || t.includes("not implemented") || t.includes("method not found") || t.includes("no such method") || t.includes("invalid method") || t.includes("no permission") || t.includes("not supported") || t.includes("not allowed") || /^no \S+ method$/.test(t) : !1;
}
async function ao(e, t, n) {
	let r = Date.now(), i = await Promise.race([t.sendRequest("switch_relays", []).then((e) => ({
		type: "response",
		value: e
	})).catch((e) => ({
		type: "error",
		error: e
	})), new Promise((e) => {
		setTimeout(() => {
			e({ type: "timeout" });
		}, da);
	})]);
	if (Y(e, "switch_relays", r, i.type === "response" ? "success" : i.type === "timeout" ? "timeout" : "failure"), i.type === "timeout") return {
		kind: "client-initial-unconfirmed",
		finalRelays: [...n],
		sessionRelayResolution: "client-initial-unconfirmed"
	};
	if (i.type === "error") {
		if (io(i.error)) return e.warn("[NIP-46] switch_relays not supported by signer", {
			method: "switch_relays",
			outcome: "method-unsupported",
			reason: "method-unsupported"
		}), {
			kind: "method-unsupported",
			finalRelays: [...n],
			sessionRelayResolution: "client-initial-fallback"
		};
		throw i.error;
	}
	if (JSON.parse(i.value) === null) return {
		kind: "signer-confirmed-unchanged",
		finalRelays: [...n],
		sessionRelayResolution: "signer-confirmed-unchanged"
	};
	let a = ro(e, i.value);
	if (e.debug("[NIP-46] switch_relays response classified", {
		method: "switch_relays",
		parsed: a.parsedCount,
		supported: a.supportedRelays.length,
		unsupported: a.unsupportedCount
	}), a.supportedRelays.length === 0) throw new b("final_relay_no_usable", no);
	return {
		kind: "signer-negotiated",
		finalRelays: a.supportedRelays,
		sessionRelayResolution: "signer-negotiated"
	};
}
var oo = 5e3, so = 5e3, co = d.publicKeyTimeout, lo = d.authChallenge, uo = d.userPubkeyInvalid, es = d.userPubkeyMismatch;
function ts() {
	let e = !1, t = null;
	return {
		promise: new Promise((e, n) => {
			t = n;
		}),
		reject: () => {
			e || (e = !0, t?.(new b("auth_challenge", lo)));
		}
	};
}
function ns(e) {
	return r(e);
}
async function rs(e, t, n, r = so) {
	let i = Date.now(), a;
	try {
		a = await ir(Promise.race([t.sendRequest("get_public_key", []), n.promise]), r, co);
	} catch (t) {
		throw Y(e, "get_public_key", i, t instanceof Error && t.message === co ? "timeout" : "failure"), t;
	}
	if (Y(e, "get_public_key", i, "success"), !ns(a)) throw new b("identity_invalid", uo);
	return a;
}
function is(e) {
	let t = e instanceof Error ? e.message : typeof e == "string" ? e : "";
	return t !== co && t !== lo && t !== uo;
}
async function as(e, t, n, r, i) {
	let a = [
		[
			n,
			"",
			i,
			JSON.stringify(r)
		],
		[
			n,
			"",
			i
		],
		[n, ""]
	], o = null;
	for (let n of a) try {
		await ir(Promise.race([e.sendRequest("connect", n), t.promise]), so, "Timed out waiting for reconnect connect response");
		return;
	} catch (e) {
		o = e;
	}
	throw o;
}
async function os(e, t, n, r, i, a) {
	try {
		return await rs(e, t, n);
	} catch (e) {
		if (!is(e)) throw e;
	}
	return e.debug("[NIP-46] get_public_key rejected; retrying after connect"), await as(t, n, r, i, a), await rs(e, t, n);
}
function ss(e, t, n, r, i) {
	let a = ts();
	return {
		signer: J.fromBunker(e, {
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
async function cs(e, t, n, r = oo) {
	return await rs(e, t, n, r);
}
function ls(e) {
	return e instanceof Error && e.message === co;
}
var us = class {
	bunkerSigner;
	fallbackPubkey;
	logger;
	pendingRequests = /* @__PURE__ */ new Set();
	retired = !1;
	drainPromise = null;
	resolveDrained = null;
	constructor(e, t = null, n = globalThis.console) {
		this.bunkerSigner = e, this.fallbackPubkey = t, this.logger = n;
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
		for (let e of this.pendingRequests) e(new b("signer_closed", d.signerClosed));
	}
	async runRequest(e) {
		if (this.retired) throw new b("signer_closed", d.signerClosed);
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
		this.logger.debug("[NIP-46] sign_event start", {
			method: "sign_event",
			stage: "start",
			kind: n.kind
		});
		try {
			let e = await this.runRequest(() => this.bunkerSigner.signEvent(n)), t = Date.now() - r;
			return this.logger.debug("[NIP-46] sign_event resolved", {
				method: "sign_event",
				stage: "success",
				kind: n.kind,
				durationMs: t
			}), e;
		} catch (e) {
			let t = Date.now() - r;
			throw this.logger.error("[NIP-46] sign_event failed", {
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
}, ds = d.finalLocalRelayUnreachable, ec = d.finalRelayVerificationFailed, tc = class {
	clientMetadata;
	clientKeyProtection;
	storageKeys;
	logger;
	permissions;
	perms;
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
		this.clientMetadata = e.clientMetadata, this.clientKeyProtection = e.clientKeyProtection, this.storageKeys = e.storageKeys, this.logger = e.logger ?? globalThis.console, this.permissions = a(e.permissions), this.perms = this.permissions.join(",");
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
			relayResolution: l(e.relayResolution)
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
	writeSessionSnapshot(e, t, r) {
		n(e, this.storageKeys, t, r, this.clientKeyProtection, this.logger);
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
		let t = e.signerAdapter.retire(), n = null, r, i = () => n ||= (clearTimeout(r), this.retiredRuntimeClosers.delete(i), this.closeRuntimeSnapshot(e));
		this.retiredRuntimeClosers.add(i), r = setTimeout(() => {
			i().catch(() => {
				this.logger.warn("[NIP-46] retired runtime cleanup failed");
			});
		}, u), t.then(i).catch(() => {
			this.logger.warn("[NIP-46] retired runtime cleanup failed");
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
			let s = k(e.clientSecretKeyHex), l = h(e.relays), { pool: u } = await ua(this.logger, l);
			i = u;
			let d = ts();
			a = J.fromBunker(s, {
				pubkey: e.remoteSignerPubkey,
				relays: l,
				secret: null
			}, {
				pool: u,
				onauth: d.reject
			});
			let f = new us(a, e.userPubkey, this.logger);
			if (await os(this.logger, a, d, e.remoteSignerPubkey, this.clientMetadata, this.perms) !== e.userPubkey) throw new b("identity_mismatch", es);
			let p = {
				...e,
				relays: l
			};
			return r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t) || !this.isCurrentPersistenceBinding(n) ? await c() : (n && this.writeSessionSnapshot(n.storage, n.pubkeyHex, p), this.adoptRuntime({
				pool: i,
				clientSecretKeyHex: e.clientSecretKeyHex,
				userPubkey: e.userPubkey,
				bunkerSigner: a,
				signerAdapter: f
			}, p), a = i = null, await this.retireRuntimeSnapshot(t), Y(this.logger, "rebuild", o, "success"), this.logger.debug("[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt"), !0);
		} catch (t) {
			return Y(this.logger, "rebuild", o, "failure"), await c(), this.logger.warn("[NIP-46] rebuildConnection candidate verification failed"), t instanceof Error && t.message === es && r === this.sessionEpoch && this.isCurrentSessionSnapshot(e) && this.notifyIdentityMismatch(e.userPubkey), !1;
		}
	}
	notifyIdentityMismatch(e) {
		let t = this.identityMismatchHandler;
		t && (this.logger.warn("[NIP-46] saved session identity mismatch", { reason: "identity-mismatch" }), (async () => {
			try {
				await t(e);
			} catch {
				this.logger.error("[NIP-46] identity mismatch handler failed", { reason: "unexpected" });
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
		this.logger.debug("[NIP-46] bunker connect parsing", { stage: "start" });
		let n = await tr(e);
		if (!n) throw new b("invalid_bunker_url", d.invalidBunkerUrl);
		if (this.logger.debug("[NIP-46] bunker connect input parsed", {
			stage: "parsed",
			relays: n.relays.length
		}), n.relays.length === 0) throw new b("bunker_url_no_relays", d.bunkerUrlNoRelays);
		let r = Date.now(), i = null, a = null, o = async () => {
			if (a) {
				try {
					await a.close();
				} catch {}
				a = null;
			}
			i?.destroy(), i = null;
		};
		try {
			let e = h(n.relays), { pool: o } = await ua(this.logger, e);
			i = o;
			let s = {
				...n,
				relays: e
			}, c = g(), l = T(c), u = ts();
			a = J.fromBunker(c, s, {
				pool: o,
				onauth: u.reject
			});
			let p = s.secret || "", m = p.includes(" ") ? p.replace(/ /g, "+") : p, _ = (m === p ? [p] : [p, m]).flatMap((e) => [
				[
					s.pubkey,
					e,
					this.perms,
					JSON.stringify(this.clientMetadata)
				],
				[
					s.pubkey,
					e,
					this.perms
				],
				[s.pubkey, e]
			]), v = null, y = null;
			for (let e of _) {
				let n = !1;
				try {
					await ir(Promise.race([a.sendRequest("connect", e), u.promise]), t, d.bunkerNoResponse), n = !0;
					try {
						y = await rs(this.logger, a, u), v = null;
					} catch (e) {
						if (f(e) && (this.permissions.includes("sign_event:1") || this.permissions.includes("sign_event"))) {
							let e = await ir(Promise.race([a.signEvent({
								kind: 1,
								content: "",
								tags: [],
								created_at: Math.floor(Date.now() / 1e3)
							}), u.promise]), t, d.signEventFallbackTimeout);
							if (!ns(e.pubkey)) throw new b("identity_invalid", uo);
							y = e.pubkey, v = null;
						} else v = e;
					}
					break;
				} catch (e) {
					if (v = e, n || e instanceof b && e.code === "timeout") break;
				}
			}
			if (v || !y) throw v ?? new b("user_pubkey_unresolved", d.userPubkeyUnresolved);
			let x = new us(a, y, this.logger);
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: i,
				clientSecretKeyHex: l,
				userPubkey: y,
				bunkerSigner: a,
				signerAdapter: x
			}, {
				clientSecretKeyHex: l,
				remoteSignerPubkey: s.pubkey,
				relays: [...e],
				userPubkey: y
			}), a = i = null, Y(this.logger, "bunker-connect", r, "success"), y;
		} catch (e) {
			throw Y(this.logger, "bunker-connect", r, "failure"), await o(), e;
		}
	}
	async startNostrConnect(t, n = c) {
		let r = h(t);
		if (r.length === 0) throw new b("nostrconnect_relay_required", d.nostrConnectRelayRequired);
		let i = g(), a = T(i), o = m(i), l = T(g()), u = rr({
			clientPubkey: o,
			relays: r,
			secret: l,
			perms: [...this.permissions],
			...this.clientMetadata
		}), f = !1, v = !1, x = !1, S = null, C = null, w = null, E = null, D = null, O = [], k = null, A = null, j = null, M = null, N = () => new b("cancelled", d.nostrConnectCancelled), P = async () => {
			if (!f) {
				if (f = !0, S?.close(), S = null, k &&= (clearTimeout(k), null), A) {
					let e = A;
					A = null, e(N());
				}
				await $(C), C = null, await $(w), w = null, await $(E), E = null, D?.destroy(), D = null;
			}
		}, F = null, I = null, L = null, R = null, z = null, B = null, V = !1, H = !1, U = () => {
			if (v) throw N();
		}, ne = async () => {
			U(), await new Promise((e, t) => {
				A = t, k = setTimeout(() => {
					k = null, A = null, e();
				}, s);
			});
		}, re = async (e, t) => {
			let n = Date.now() + p;
			for (;;) {
				U();
				let r = ss(i, e, O, l, t), a = r.signer;
				C = a;
				try {
					let e = await cs(this.logger, a, r.authChallenge, _);
					return U(), {
						signer: a,
						userPubkey: e
					};
				} catch (e) {
					if (C === a && (C = null), await $(a), v) throw N();
					if (!ls(e)) throw e;
					let t = e instanceof Error ? e : Error(String(e));
					if (Date.now() + 1e3 + 5e3 > n) throw t;
					this.logger.debug("[NIP-46] get_public_key readiness timed out; retrying on initial ready relay"), await ne();
				}
			}
		}, ie = async (t, n, r) => {
			let a = r.some((t) => e(t)), o = null, s = null;
			try {
				o = await ua(this.logger, r, ca), U();
			} catch (e) {
				throw v ? N() : a ? new b("final_local_relay_unreachable", ds) : e;
			}
			let c = Date.now() + p;
			for (;;) try {
				let e = ss(i, t, r, l, o.pool);
				s = e.signer;
				let a = await cs(this.logger, s, e.authChallenge);
				if (U(), a !== n) throw this.logger.warn("[NIP-46] negotiated final relay identity mismatch", { reason: "identity-mismatch" }), new b("final_relay_verification_failed", ec);
				return {
					pool: o.pool,
					signer: s,
					userPubkey: a
				};
			} catch (e) {
				if (v) throw N();
				if (this.logger.warn("[NIP-46] negotiated final relay verification failed", { reason: "relay-negotiation-invalid" }), await $(s), s = null, !ls(e) || Date.now() + 1e3 + 5e3 > c) throw o.pool.destroy(), new b("final_relay_verification_failed", ec);
				this.logger.debug("[NIP-46] negotiated final relay readiness timed out; retrying"), await ne();
			}
		}, W = new Promise((e, t) => {
			F = e, I = t;
		}), G = new Promise((e, t) => {
			L = e, R = t;
		}), ae = () => {
			V || (V = !0, L?.(), L = null, R = null);
		}, K = (e) => {
			V || (V = !0, R?.(e), L = null, R = null);
		}, oe = () => {
			H || (H = !0, z?.(), z = null, B = null);
		}, se = (e) => {
			H || (H = !0, B?.(e), z = null, B = null);
		}, ce = new Promise((e, t) => {
			z = e, B = t;
		}), le = {
			get connectionUri() {
				return u;
			},
			ready: G,
			handshakeStarted: ce,
			completion: W,
			cancel: async () => {
				if (v) return;
				v = !0, await P();
				let e = N();
				K(e), se(e), I?.(e);
			}
		};
		return G.catch(() => void 0), ce.catch(() => void 0), W.catch(() => void 0), (async () => {
			try {
				let e = await ua(this.logger, r, sa, y);
				if (v) {
					e.pool.destroy();
					return;
				}
				if (D = e.pool, O = [...e.connectedRelays], u = rr({
					clientPubkey: o,
					relays: O,
					secret: l,
					perms: [...this.permissions],
					...this.clientMetadata
				}), v) {
					let e = N();
					await P(), K(e);
					let t = I;
					t && t(e);
					return;
				}
				j = Date.now(), S = D.subscribe(O, {
					kinds: [te.NostrConnect],
					"#p": [o],
					limit: 0
				}, {
					oneose: () => {
						this.logger.debug("[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response");
					},
					onevent: async (e) => {
						if (this.logger.debug("[NIP-46] handshake response received", { stage: "response-received" }), v) this.logger.debug("[NIP-46] EVENT ignored: already settled");
						else {
							oe();
							try {
								this.logger.debug("[NIP-46] handshake decrypt started", { stage: "decrypt-start" });
								let t = ee.getConversationKey(i, e.pubkey), n;
								try {
									n = ee.decrypt(e.content, t), this.logger.debug("[NIP-46] handshake decrypt succeeded", { stage: "decrypt-success" });
								} catch (e) {
									throw this.logger.debug("[NIP-46] handshake decrypt failed", {
										stage: "decrypt-failure",
										reason: "unexpected"
									}), e;
								}
								let r = JSON.parse(n).result, o = r === "ack", s = r === l;
								if (!s && !o) {
									this.logger.debug("[NIP-46] handshake response rejected", {
										stage: "response-rejected",
										reason: "unexpected"
									});
									return;
								}
								o && !s && this.logger.warn("[NIP-46] handshake accepted compatibility acknowledgement", { stage: "compatibility-ack" }), this.logger.debug("[NIP-46] handshake accepted", { stage: "accepted" }), x = !0, M = Date.now(), j !== null && Y(this.logger, "handshake-wait", j, "success"), S?.close(), S = null;
								let c = D;
								if (!c) throw new b("handshake_pool_unavailable", d.handshakePoolUnavailable);
								let u = await re(e.pubkey, c);
								C = u.signer;
								let f = u.userPubkey, p = await ao(this.logger, C, O);
								U();
								let m = p.finalRelays, h = [...m], g = D, _ = C;
								if (p.kind === "signer-negotiated") {
									let t = D, n = await ie(e.pubkey, f, m);
									g = n.pool, D = g, _ = n.signer, w = _, f = n.userPubkey, h = [...m], await $(C), C = null, t && t !== g && t.destroy();
								}
								if (p.kind === "client-initial-unconfirmed") {
									let t = g;
									if (!t) throw new b("handshake_pool_unavailable", d.handshakePoolUnavailable);
									this.logger.debug("[NIP-46] switch_relays timed out; verifying signer on initial ready relay"), await $(C), C = null;
									let n = ss(i, e.pubkey, m, l, t);
									if (E = n.signer, _ = E, f = await cs(this.logger, _, n.authChallenge), U(), f !== u.userPubkey) throw new b("final_relay_verification_failed", ec);
									h = [...m];
								}
								U(), await this.closeRuntimeResources(), this.adoptRuntime({
									pool: g,
									clientSecretKeyHex: a,
									userPubkey: f,
									bunkerSigner: _,
									signerAdapter: new us(_, f, this.logger)
								}, {
									clientSecretKeyHex: a,
									remoteSignerPubkey: e.pubkey,
									relays: [...h],
									userPubkey: f,
									relayResolution: p.sessionRelayResolution
								}), _ === E && (E = null), _ === w && (w = null), _ === C && (C = null), M !== null && Y(this.logger, "post-handshake", M, "success"), this.logger.debug("[NIP-46] auth completed after identity verification"), v = !0, F?.(f);
							} catch (e) {
								if (v) {
									await P();
									return;
								}
								M !== null && Y(this.logger, "post-handshake", M, "failure"), this.logger.debug("[NIP-46] Nostr Connect candidate verification failed"), v = !0, await P(), I?.(e);
							}
						}
					},
					onclose: async () => {
						if (this.logger.debug("[NIP-46] handshake subscription closed", { stage: "closed" }), v || x) return;
						v = !0, await P();
						let e = new b("nostrconnect_timeout", d.nostrConnectTimeout);
						se(e), I?.(e);
					},
					maxWait: n
				}), ae();
			} catch (e) {
				if (v) return;
				v = !0, await P(), K(e), se(e);
				let t = I;
				t && t(e);
			}
		})(), le;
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
			let e = k(t.clientSecretKeyHex), a = h(t.relays), { pool: o } = await ua(this.logger, a);
			n = o;
			let s = {
				pubkey: t.remoteSignerPubkey,
				relays: a,
				secret: null
			}, c = ts();
			if (r = J.fromBunker(e, s, {
				pool: o,
				onauth: c.reject
			}), await os(this.logger, r, c, s.pubkey, this.clientMetadata, this.perms) !== t.userPubkey) throw new b("identity_mismatch", es);
			let l = new us(r, t.userPubkey, this.logger), u = {
				...t,
				relays: a
			};
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: n,
				clientSecretKeyHex: t.clientSecretKeyHex,
				userPubkey: t.userPubkey,
				bunkerSigner: r,
				signerAdapter: l
			}, u), r = n = null, Y(this.logger, "reconnect", i, "success"), this.logger.debug("[NIP-46] reconnect: session restored after live identity verification"), t.userPubkey;
		} catch (e) {
			throw Y(this.logger, "reconnect", i, "failure"), await a(), e;
		}
	}
	async restoreSessionInBackground(e, t) {
		let n = h(e.relays);
		if (n.length === 0) throw o("no reachable relays");
		this.operationPromise = null, this.sessionEpoch += 1;
		let r = this.closeRuntimeResources();
		return this.setCurrentSession({
			...e,
			relays: n
		}), this.persistenceBinding = t ? { ...t } : null, this.runOperation(() => this.rebuildConnection()).catch(() => {
			this.logger.warn("[NIP-46] background session restore failed", { reason: "unexpected" });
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
		}, r = this.operationPromise, i = null, a;
		if (r) try {
			i = await r;
		} catch {
			i = !1, this.logger.warn("[NIP-46] signer request: pending operation failed", { reason: "unexpected" });
		}
		if (!this.isCurrentSession(n, e)) return null;
		if (!r || i === !0) {
			let t = this.getRuntimeSignerForSession(e);
			if (t) return t;
		}
		this.logger.debug("[NIP-46] signer request: starting limited reconnect");
		try {
			a = await this.ensureConnection();
		} catch {
			return this.logger.error("[NIP-46] signer request: reconnect threw unexpectedly", { reason: "unexpected" }), null;
		}
		if (!a) return this.logger.warn("[NIP-46] signer request: limited reconnect failed"), null;
		if (!this.isCurrentSession(n, e)) return null;
		let o = this.getRuntimeSignerForSession(e);
		return o && this.logger.debug("[NIP-46] signer request: limited reconnect succeeded"), o;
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
export { tc as Nip46Runtime };

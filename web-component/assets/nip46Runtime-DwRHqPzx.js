import { Su as e, Tu as t, _u as n, au as r, bu as i, cu as a, du as o, eu as s, fu as c, gu as l, hu as u, iu as d, lu as f, mu as p, nu as m, ou as h, pu as g, ru as _, tu as v, vu as y, wu as b, yu as x } from "./App-B3jIg9zH.js";
import { l as S, o as ee, r as te, u as C } from "./esm-BEXCbRCR.js";
import { n as w, t as T } from "./secp256k1-Gp97csZ5.js";
import { c as E, d as D, g as O, i as k, p as A, r as j, t as M } from "./base-Bu2yXOfA.js";
import { s as N, t as P } from "./chacha-CMRhDXwr.js";
var ne = new TextDecoder("utf-8"), F = new TextEncoder();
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
	let t = k(F.encode(function(e) {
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
	return E(t);
}
var H = new class {
	generateSecretKey() {
		return T.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return E(T.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = E(T.getPublicKey(t)), n.id = V(n), n.sig = E(T.sign(A(V(n)), t)), n[R] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[R] == "boolean") return e[R];
		try {
			let t = V(e);
			if (t !== e.id) return e[R] = !1, !1;
			let n = T.verify(A(e.sig), A(t), A(e.pubkey));
			return e[R] = n, n;
		} catch {
			return e[R] = !1, !1;
		}
	}
}();
H.generateSecretKey;
var re = H.getPublicKey, ie = H.finalizeEvent, ae = H.verifyEvent, U = 1, W = 0xffffffff, oe = 65536;
function G(e, t) {
	let n = w.getSharedSecret(e, A("02" + t)).subarray(1, 33);
	return C(k, n, F.encode("nip44-v2"));
}
function se(e, t) {
	let n = S(k, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function K(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function ce(e) {
	if (!Number.isSafeInteger(e) || e < U || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function le(e) {
	if (!Number.isSafeInteger(e) || e < oe || e > W) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function ue(e) {
	let t = F.encode(e), n = t.length;
	if (n < U || n > W) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let r = n >= oe ? D(new Uint8Array([0, 0]), le(n)) : ce(n), i = new Uint8Array(K(n) - n);
	return D(r, t, i);
}
function de(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < oe) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < U || r > W || a.length !== r || e.length !== i + K(r)) throw Error("invalid padding");
	return ne.decode(a);
}
function et(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = D(n, t);
	return j(k, e, r);
}
function tt(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length, n;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	try {
		n = M.decode(e);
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
function nt(e, t, n = O(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = se(t, n), o = ue(e), s = P(r, i, o), c = et(a, s, n);
	return M.encode(D(new Uint8Array([2]), n, s, c));
}
function rt(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = tt(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = se(t, n), c = et(s, r, n);
	if (!N(c, i)) throw Error("invalid MAC");
	return de(P(a, o, r));
}
var it = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, at = 22242, ot = 24133;
function st(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function ct(e, t) {
	for (let n = 0; n < e.length; n++) if (st(e[n], t)) return !0;
	return !1;
}
function lt(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function ut(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function dt(e, t) {
	return {
		kind: at,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var en = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, tn = class {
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
		let n = new tn(e, t);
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
		if (!this.connectionPromise) throw new en(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(dt(this.url, t)), a = setTimeout(() => {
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new nn(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = ut(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = lt(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					ct(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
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
						if (!(e instanceof en)) throw e;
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
}, nn = class {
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
				if (!(e instanceof en)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, q = 256, rn = q * 2;
new TextEncoder();
function an(e, t) {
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
function on(e) {
	if (e.length !== rn || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(q);
	for (let n = 0; n < q; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function sn(e) {
	if (e.length !== q) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < q; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function cn(e, t) {
	if (e.length === 0 && (e = new Uint8Array(q)), e.length !== q) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== q) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < q; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var ln = class {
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
		if (n || (n = new tn(e, {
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
		let i = an(t, n), a = [];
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
			let t = on(e.hll);
			t && (c = cn(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: sn(c)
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
}, un;
try {
	un = WebSocket;
} catch {}
var dn = class extends ln {
	constructor(e) {
		super({
			verifyEvent: ae,
			websocketImplementation: un,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, er;
try {
	er = fetch;
} catch {}
var tr = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
async function nr(e) {
	let t = e.match(tr);
	if (t) try {
		let e = t[1], n = new URLSearchParams(t[2]);
		return {
			pubkey: e,
			relays: n.getAll("relay"),
			secret: n.get("secret")
		};
	} catch {}
	return rr(e);
}
async function rr(e) {
	let t = e.match(it);
	if (!t) return null;
	let [n, r = "_", i] = t;
	try {
		let e = `https://${i}/.well-known/nostr.json?name=${r}`, t = await (await er(e, { redirect: "error" })).json(), n = t.names[r];
		return {
			pubkey: n,
			relays: t.nip46[n] || [],
			secret: null
		};
	} catch {
		return null;
	}
}
function ir(e) {
	let t = new URLSearchParams();
	return e.relays.forEach((e) => {
		t.append("relay", e);
	}), t.append("secret", e.secret), e.perms && e.perms.length > 0 && t.append("perms", e.perms.join(",")), e.name && t.append("name", e.name), e.url && t.append("url", e.url), e.image && t.append("image", e.image), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
var ar = class {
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
		this.params = t, this.pool = t.pool || new dn(), this.secretKey = e, this.isOpen = !1, this.idPrefix = Math.random().toString(36).substring(7), this.serial = 0, this.listeners = {}, this.waitingForAuth = {};
	}
	static fromBunker(e, t, n = {}) {
		if (t.relays.length === 0) throw Error("no relays specified for this bunker");
		let r = new ar(e, n);
		return r.conversationKey = G(e, t.pubkey), r.bp = t, r.setupSubscription(), r;
	}
	static async fromURI(e, t, n = {}, r = 3e5) {
		let i = new URL(t), a = i.searchParams.get("secret");
		if (!a) throw Error("nostrconnect:// URI has no secret");
		let o = new ar(e, n), s = re(e);
		return new Promise((t, c) => {
			let l = !1, u = o.pool.subscribe(i.searchParams.getAll("relay"), {
				kinds: [ot],
				"#p": [s],
				limit: 0
			}, {
				onevent: async (r) => {
					try {
						let s = G(e, r.pubkey), c = rt(r.content, s);
						JSON.parse(c).result === a && (u.close(), o.bp = {
							pubkey: r.pubkey,
							relays: i.searchParams.getAll("relay"),
							secret: a
						}, o.conversationKey = G(e, r.pubkey), o.setupSubscription(), l = !0, n.skipSwitchRelays || await Promise.race([new Promise((e) => setTimeout(e, 1e3)), o.switchRelays()]), t(o));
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
			kinds: [ot],
			authors: [this.bp.pubkey],
			"#p": [re(this.secretKey)],
			limit: 0
		}, {
			onevent: async (r) => {
				let { id: i, result: a, error: o } = JSON.parse(rt(r.content, n));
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
				let i = `${this.idPrefix}-${this.serial}`, a = nt(JSON.stringify({
					id: i,
					method: e,
					params: t
				}), this.conversationKey), o = ie({
					kind: ot,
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
		if (ae(n)) return n;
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
function or(e, t, n) {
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
function J(e, t, n, r) {
	e.debug("[NIP-46] phase timing", {
		phase: t,
		outcome: r,
		durationMs: Date.now() - n
	});
}
new TextDecoder("utf-8");
var sr = new TextEncoder();
function Y(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function cr(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var X = Symbol("verified"), lr = (e) => e instanceof Object;
function ur(e) {
	if (!lr(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !cr(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function dr(e) {
	let t = k(sr.encode(function(e) {
		if (!ur(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return E(t);
}
var ei = new class {
	generateSecretKey() {
		return T.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return E(T.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		let n = e;
		return n.pubkey = E(T.getPublicKey(t)), n.id = dr(n), n.sig = E(T.sign(A(dr(n)), t)), n[X] = !0, n;
	}
	verifyEvent(e) {
		if (typeof e[X] == "boolean") return e[X];
		try {
			let t = dr(e);
			if (t !== e.id) return e[X] = !1, !1;
			let n = T.verify(A(e.sig), A(t), A(e.pubkey));
			return e[X] = n, n;
		} catch {
			return e[X] = !1, !1;
		}
	}
}();
ei.generateSecretKey, ei.getPublicKey, ei.finalizeEvent;
var ti = ei.verifyEvent, ni = 22242;
function ri(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function ii(e, t) {
	for (let n = 0; n < e.length; n++) if (ri(e[n], t)) return !0;
	return !1;
}
function ai(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function oi(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function si(e, t) {
	return {
		kind: ni,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var ci = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, li = class {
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
		let n = new li(e, t);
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
		if (!this.connectionPromise) throw new ci(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		return this.authPromise ||= new Promise(async (n, r) => {
			try {
				let i = await e(si(this.url, t)), a = setTimeout(() => {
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new ui(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = oi(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = ai(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					ii(t.filters, n) && this.verifyEvent(n, this.url) ? t.onevent(n) : t.oninvalidevent?.(n), (!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at);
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
						if (!(e instanceof ci)) throw e;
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
}, ui = class {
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
				if (!(e instanceof ci)) throw e;
			}
			this.closed = !0;
		}
		this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, Z = 256, di = Z * 2;
new TextEncoder();
function ea(e, t) {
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
function ta(e) {
	if (e.length !== di || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(Z);
	for (let n = 0; n < Z; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function na(e) {
	if (e.length !== Z) throw Error(`invalid number of registers ${e.length}`);
	let t = "";
	for (let n = 0; n < Z; n++) t += e[n].toString(16).padStart(2, "0");
	return t;
}
function ra(e, t) {
	if (e.length === 0 && (e = new Uint8Array(Z)), e.length !== Z) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== Z) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < Z; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var ia = class {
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
		if (n || (n = new li(e, {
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
		let i = ea(t, n), a = [];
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
			let t = ta(e.hll);
			t && (c = ra(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: na(c)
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
}, aa;
try {
	aa = WebSocket;
} catch {}
function oa(e) {
	aa = e;
}
var sa = class extends ia {
	constructor(e) {
		super({
			verifyEvent: ti,
			websocketImplementation: aa,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, ca = [
	500,
	1e3,
	2e3,
	5e3,
	1e4
], la = 3e4, ua = 5e3, da = 900, eo = {
	isWaiting: () => !0,
	onReconnect() {},
	onGivenUp() {}
}, to = class {
	createPool;
	logger;
	onDestroy;
	pool;
	subscriptions = /* @__PURE__ */ new Set();
	replaced = /* @__PURE__ */ new Map();
	retryTimer = null;
	attempts = 0;
	owner = eo;
	destroyed = !1;
	constructor(e, t, n = () => {}) {
		this.createPool = e, this.logger = t, this.onDestroy = n, this.pool = e();
	}
	handOver(e) {
		this.owner = e;
	}
	ensureRelay(...e) {
		return this.pool.ensureRelay(...e);
	}
	publish(...e) {
		return this.pool.publish(...e);
	}
	subscribe(...[e, t, n]) {
		let r = {
			relays: e,
			filter: t,
			params: n,
			seen: /* @__PURE__ */ new Set(),
			openedAt: 0,
			lost: null,
			closed: !1
		};
		return this.subscriptions.add(r), this.open(r, t, n), { close: (e) => {
			r.closed || (r.closed = !0, this.subscriptions.delete(r), r.closer?.close(e));
		} };
	}
	open(e, t, n) {
		let { pool: r } = this;
		e.lost = null, e.openedAt = Date.now(), e.closer = r.subscribe(e.relays, t, {
			...n,
			onevent: (t) => {
				if (!(e.closed || e.seen.has(t.id))) return e.seen.add(t.id), e.params.onevent?.(t);
			},
			onclose: (t) => {
				if (r === this.pool) return this.handleClose(e, t);
			}
		});
	}
	handleClose(e, t) {
		if (e.closed || this.destroyed || !this.owner.isWaiting()) return this.tellClosed(e, t);
		if (e.lost = t, Date.now() - e.openedAt >= la && (this.attempts = 0), this.retryTimer !== null) return;
		let n = ca[this.attempts];
		if (n === void 0) {
			this.logger.warn("[NIP-46] relay connections lost", { attempts: this.attempts }), this.attempts = 0, this.owner.onGivenUp();
			for (let e of [...this.subscriptions]) e.lost && this.tellClosed(e, e.lost);
		} else this.attempts += 1, this.retryTimer = setTimeout(() => {
			this.retryTimer = null, this.reconnect();
		}, n);
	}
	tellClosed(e, t) {
		return e.closed = !0, this.subscriptions.delete(e), e.params.onclose?.(t);
	}
	renew() {
		this.destroyed || this.subscriptions.size === 0 && this.owner.isWaiting() || (this.attempts = 0, this.reconnect());
	}
	reconnect() {
		if (this.destroyed) return;
		this.clearRetry();
		let e = this.owner.isWaiting(), t = this.pool;
		if (this.pool = this.createPool(), this.logger.debug("[NIP-46] relay connections renewed", {
			waiting: e,
			subscriptions: this.subscriptions.size
		}), !e) {
			for (let e of [...this.subscriptions]) this.tellClosed(e, []);
			t.destroy();
		} else {
			this.replaced.set(t, setTimeout(() => {
				this.replaced.delete(t), t.destroy();
			}, ua));
			for (let e of this.subscriptions) {
				let { limit: t, ...n } = e.filter;
				this.open(e, {
					...n,
					since: Math.floor(Date.now() / 1e3) - da
				}, {
					...e.params,
					maxWait: void 0
				});
			}
			this.owner.onReconnect();
		}
	}
	clearRetry() {
		this.retryTimer !== null && clearTimeout(this.retryTimer), this.retryTimer = null;
	}
	destroy() {
		if (!this.destroyed) {
			this.destroyed = !0, this.onDestroy(), this.clearRetry();
			for (let [e, t] of this.replaced) clearTimeout(t), e.destroy();
			this.replaced.clear(), this.pool.destroy();
			for (let e of [...this.subscriptions]) e.lost && this.tellClosed(e, e.lost);
		}
	}
}, no = 5e3, ro = {
	connecting: "[NIP-46] connecting to relay:",
	connected: "[NIP-46] relay connected:",
	failed: "[NIP-46] relay connection failed:",
	partial: "[NIP-46] continuing with first reachable relays only:"
}, io = {
	connecting: "[NIP-46] connecting to negotiated final relay:",
	connected: "[NIP-46] negotiated final relay connected:",
	failed: "[NIP-46] negotiated final relay connection failed:",
	partial: "[NIP-46] continuing with first reachable negotiated final relays only:"
};
function ao(e) {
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
function oo(e) {
	let t = globalThis.WebSocket;
	oa(ao(e));
	let n = new sa();
	return oa(t), n.maxWaitForConnection = no, n;
}
async function Q({ logger: n, pools: r }, i, a = ro, o = 0) {
	let s = [...new Set(h(i))];
	if (s.length === 0) throw t(e);
	let c = Date.now(), l = new to(() => oo(n), n, () => {
		r.delete(l);
	});
	r.add(l);
	let u = [], d = [], f = null, p = null, g = !1, _ = s.length, v = /* @__PURE__ */ new Set(), y = new Promise((e, t) => {
		f = e, p = t;
	}), b = () => {
		g || (g = !0, f?.(), f = null, p = null);
	}, x = () => {
		if (g || _ > 0 || u.length > 0) return;
		g = !0;
		let n = m(i), r = d.length > 0 ? d.join("; ") : e;
		p?.(t(n ? `${r}. ${n}` : r)), f = null, p = null;
	}, S = s.map(async (e, t) => {
		try {
			n.debug(a.connecting, {
				attempt: t + 1,
				total: s.length
			}), await l.ensureRelay(e, { connectionTimeout: no }), n.debug(a.connected, {
				connected: u.length + 1,
				total: s.length
			}), v.add(e), u.push(e), b();
		} catch (t) {
			let r = t instanceof Error ? t.message : String(t);
			n.warn(a.failed, {
				reason: "relay-unreachable",
				failed: d.length + 1,
				total: s.length
			}), d.push(`${e}: ${r}`);
		} finally {
			--_, x();
		}
	});
	Promise.allSettled(S);
	try {
		await y;
	} catch (e) {
		throw J(n, "relay-connect", c, "failure"), l.destroy(), e;
	}
	o > 0 && _ > 0 && await new Promise((e) => {
		let t = !1, n = setTimeout(() => {
			t || (t = !0, e());
		}, o);
		Promise.allSettled(S).then(() => {
			t || (t = !0, clearTimeout(n), e());
		});
	});
	let ee = s.filter((e) => v.has(e));
	return d.length > 0 && n.warn(a.partial, {
		connected: ee.length,
		failed: d.length
	}), J(n, "relay-connect", c, "success"), {
		pool: l,
		connectedRelays: ee
	};
}
var so = 5e3, co = i.finalRelayListMissing, lo = i.finalRelayListInvalid, uo = i.finalRelayNoUsable;
function es(e, t) {
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "invalid JSON"), new b("final_relay_list_invalid", lo);
	}
	if (!Array.isArray(n)) throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "response was not an array"), new b("final_relay_list_missing", co);
	let i = [], a = 0, o = /* @__PURE__ */ new Set();
	for (let t of n) {
		if (typeof t != "string") throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "relay entry was not a string"), new b("final_relay_list_invalid", lo);
		let n = r(t);
		n ? o.has(n) || (o.add(n), i.push(n)) : a += 1;
	}
	return {
		supportedRelays: i,
		parsedCount: n.length,
		unsupportedCount: a
	};
}
function ts(e) {
	let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
	return t ? t.includes("unsupported") || t.includes("unknown method") || t.includes("not implemented") || t.includes("method not found") || t.includes("no such method") || t.includes("invalid method") || t.includes("no permission") || t.includes("not supported") || t.includes("not allowed") || /^no \S+ method$/.test(t) : !1;
}
async function ns(e, t, n) {
	let r = Date.now(), i = await Promise.race([t.sendRequest("switch_relays", []).then((e) => e === "" ? { type: "timeout" } : {
		type: "response",
		value: e
	}).catch((e) => e instanceof Error && e.message.includes("neither result nor error") ? { type: "timeout" } : {
		type: "error",
		error: e
	}), new Promise((e) => {
		setTimeout(() => {
			e({ type: "timeout" });
		}, so);
	})]);
	if (J(e, "switch_relays", r, i.type === "response" ? "success" : i.type === "timeout" ? "timeout" : "failure"), i.type === "timeout") return {
		kind: "client-initial-unconfirmed",
		finalRelays: [...n],
		sessionRelayResolution: "client-initial-unconfirmed"
	};
	if (i.type === "error") {
		if (ts(i.error)) return e.warn("[NIP-46] switch_relays not supported by signer", {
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
	let a = es(e, i.value);
	if (e.debug("[NIP-46] switch_relays response classified", {
		method: "switch_relays",
		parsed: a.parsedCount,
		supported: a.supportedRelays.length,
		unsupported: a.unsupportedCount
	}), a.supportedRelays.length === 0) throw new b("final_relay_no_usable", uo);
	return {
		kind: "signer-negotiated",
		finalRelays: a.supportedRelays,
		sessionRelayResolution: "signer-negotiated"
	};
}
var rs = 5e3, is = 5e3, as = i.publicKeyTimeout, os = i.authChallenge, ss = i.userPubkeyInvalid, cs = i.userPubkeyMismatch;
function ls() {
	let e = !1, t = null;
	return {
		promise: new Promise((e, n) => {
			t = n;
		}),
		reject: () => {
			e || (e = !0, t?.(new b("auth_challenge", os)));
		}
	};
}
function us(e) {
	return v(e);
}
async function ds(e, t, n, r = is) {
	let i = Date.now(), a;
	try {
		a = await or(Promise.race([t.sendRequest("get_public_key", []), n.promise]), r, as);
	} catch (t) {
		throw J(e, "get_public_key", i, t instanceof Error && t.message === as ? "timeout" : "failure"), t;
	}
	if (J(e, "get_public_key", i, "success"), !us(a)) throw new b("identity_invalid", ss);
	return a;
}
function ec(e) {
	let t = e instanceof Error ? e.message : typeof e == "string" ? e : "";
	return t !== as && t !== os && t !== ss;
}
async function tc(e, t, n, r, i) {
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
		await or(Promise.race([e.sendRequest("connect", n), t.promise]), is, "Timed out waiting for reconnect connect response");
		return;
	} catch (e) {
		o = e;
	}
	throw o;
}
async function nc(e, t, n, r, i, a) {
	try {
		return await ds(e, t, n);
	} catch (e) {
		if (!ec(e)) throw e;
	}
	return e.debug("[NIP-46] get_public_key rejected; retrying after connect"), await tc(t, n, r, i, a), await ds(e, t, n);
}
var rc = { timeout: 0 };
function ic(e, t, n) {
	let r = ls();
	return {
		signer: ar.fromBunker(e, t, {
			pool: n,
			onauth: r.reject,
			...rc
		}),
		authChallenge: r
	};
}
function ac(e, t, n, r, i) {
	return ic(e, {
		pubkey: t,
		relays: n,
		secret: r
	}, i);
}
async function $(e) {
	if (e) try {
		await e.close();
	} catch {}
}
async function oc(e, t, n, r = rs) {
	return await ds(e, t, n, r);
}
function sc(e) {
	return e instanceof Error && e.message === as;
}
var cc = class {
	bunkerSigner;
	fallbackPubkey;
	logger;
	pendingRequests = /* @__PURE__ */ new Set();
	retired = !1;
	drainPromise = null;
	resolveDrained = null;
	limitTimer;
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
		this.retired = !0, this.failPendingRequests();
	}
	failPendingRequests(e = this.pendingRequests) {
		for (let t of e) t(new b("signer_closed", i.signerClosed));
	}
	limitPendingRequests(e) {
		let t = [...this.pendingRequests];
		clearTimeout(this.limitTimer), this.limitTimer = setTimeout(() => this.failPendingRequests(t), e);
	}
	async runRequest(e) {
		if (this.retired) throw new b("signer_closed", i.signerClosed);
		let t, n = new Promise((e, n) => {
			t = n;
		});
		this.pendingRequests.add(t);
		try {
			return await Promise.race([e(), n]);
		} finally {
			this.pendingRequests.delete(t), this.hasPendingRequests || (clearTimeout(this.limitTimer), this.resolveDrained?.(), this.resolveDrained = null);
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
}, lc = i.finalLocalRelayUnreachable, uc = i.finalRelayVerificationFailed, dc = 12e4, el = class {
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
	transport;
	currentSession = null;
	persistenceBinding = null;
	operationPromise = null;
	retiredRuntimeClosers = /* @__PURE__ */ new Set();
	identityMismatchHandler = null;
	sessionEpoch = 0;
	constructor(e) {
		this.clientMetadata = e.clientMetadata, this.clientKeyProtection = e.clientKeyProtection, this.storageKeys = e.storageKeys, this.logger = e.logger ?? globalThis.console, this.transport = {
			logger: this.logger,
			pools: /* @__PURE__ */ new Set()
		}, this.permissions = f(e.permissions), this.perms = this.permissions.join(",");
	}
	renewConnection() {
		for (let e of this.transport.pools) e.renew();
	}
	adoptRuntime(e, t) {
		this.pool = e.pool, this.clientSecretKeyHex = e.clientSecretKeyHex, this.userPubkey = e.userPubkey, this.bunkerSigner = e.bunkerSigner, this.signerAdapter = e.signerAdapter;
		let { signerAdapter: n } = e;
		e.pool?.handOver({
			isWaiting: () => n.hasPendingRequests,
			onReconnect: () => n.limitPendingRequests(dc),
			onGivenUp: () => n.failPendingRequests()
		}), this.sessionEpoch += 1, this.setCurrentSession(t);
	}
	setCurrentSession(e) {
		this.currentSession = e ? {
			clientSecretKeyHex: e.clientSecretKeyHex,
			remoteSignerPubkey: e.remoteSignerPubkey,
			relays: [...e.relays],
			userPubkey: e.userPubkey,
			relayResolution: d(e.relayResolution)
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
		return s(e, this.storageKeys, t, n, this.clientKeyProtection, this.logger);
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
		}, l), t.then(i).catch(() => {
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
			let s = A(e.clientSecretKeyHex), l = h(e.relays), { pool: u } = await Q(this.transport, l);
			i = u;
			let { signer: d, authChallenge: f } = ic(s, {
				pubkey: e.remoteSignerPubkey,
				relays: l,
				secret: null
			}, u);
			a = d;
			let p = new cc(a, e.userPubkey, this.logger);
			if (await nc(this.logger, a, f, e.remoteSignerPubkey, this.clientMetadata, this.perms) !== e.userPubkey) throw new b("identity_mismatch", cs);
			let m = {
				...e,
				relays: l
			};
			return r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t) || !this.isCurrentPersistenceBinding(n) ? await c() : (n && this.writeSessionSnapshot(n.storage, n.pubkeyHex, m), this.adoptRuntime({
				pool: i,
				clientSecretKeyHex: e.clientSecretKeyHex,
				userPubkey: e.userPubkey,
				bunkerSigner: a,
				signerAdapter: p
			}, m), a = i = null, await this.retireRuntimeSnapshot(t), J(this.logger, "rebuild", o, "success"), this.logger.debug("[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt"), !0);
		} catch (t) {
			return J(this.logger, "rebuild", o, "failure"), await c(), this.logger.warn("[NIP-46] rebuildConnection candidate verification failed"), t instanceof Error && t.message === cs && r === this.sessionEpoch && this.isCurrentSessionSnapshot(e) && this.notifyIdentityMismatch(e.userPubkey), !1;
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
		let n = await nr(e);
		if (!n) throw new b("invalid_bunker_url", i.invalidBunkerUrl);
		if (this.logger.debug("[NIP-46] bunker connect input parsed", {
			stage: "parsed",
			relays: n.relays.length
		}), n.relays.length === 0) throw new b("bunker_url_no_relays", i.bunkerUrlNoRelays);
		let r = Date.now(), o = null, s = null, c = async () => {
			if (s) {
				try {
					await s.close();
				} catch {}
				s = null;
			}
			o?.destroy(), o = null;
		};
		try {
			let e = h(n.relays), { pool: c } = await Q(this.transport, e);
			o = c;
			let l = {
				...n,
				relays: e
			}, u = y(), d = E(u), { signer: f, authChallenge: p } = ic(u, l, c);
			s = f;
			let m = l.secret || "", g = m.includes(" ") ? m.replace(/ /g, "+") : m, _ = (g === m ? [m] : [m, g]).flatMap((e) => [
				[
					l.pubkey,
					e,
					this.perms,
					JSON.stringify(this.clientMetadata)
				],
				[
					l.pubkey,
					e,
					this.perms
				],
				[l.pubkey, e]
			]), v = null, x = null;
			for (let e of _) {
				let n = !1;
				try {
					await or(Promise.race([s.sendRequest("connect", e), p.promise]), t, i.bunkerNoResponse), n = !0;
					try {
						x = await ds(this.logger, s, p), v = null;
					} catch (e) {
						if (a(e) && (this.permissions.includes("sign_event:1") || this.permissions.includes("sign_event"))) {
							let e = await or(Promise.race([s.signEvent({
								kind: 1,
								content: "",
								tags: [],
								created_at: Math.floor(Date.now() / 1e3)
							}), p.promise]), t, i.signEventFallbackTimeout);
							if (!us(e.pubkey)) throw new b("identity_invalid", ss);
							x = e.pubkey, v = null;
						} else v = e;
					}
					break;
				} catch (e) {
					if (v = e, n || e instanceof b && e.code === "timeout") break;
				}
			}
			if (v || !x) throw v ?? new b("user_pubkey_unresolved", i.userPubkeyUnresolved);
			let S = new cc(s, x, this.logger);
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: o,
				clientSecretKeyHex: d,
				userPubkey: x,
				bunkerSigner: s,
				signerAdapter: S
			}, {
				clientSecretKeyHex: d,
				remoteSignerPubkey: l.pubkey,
				relays: [...e],
				userPubkey: x
			}), s = o = null, J(this.logger, "bunker-connect", r, "success"), x;
		} catch (e) {
			throw J(this.logger, "bunker-connect", r, "failure"), await c(), e;
		}
	}
	async startNostrConnect(e, t = u) {
		let n = h(e);
		if (n.length === 0) throw new b("nostrconnect_relay_required", i.nostrConnectRelayRequired);
		let r = y(), a = E(r), s = x(r), l = E(y()), d = ir({
			clientPubkey: s,
			relays: n,
			secret: l,
			perms: [...this.permissions],
			...this.clientMetadata
		}), f = !1, m = !1, v = !1, S = null, C = null, w = null, T = null, D = null, O = [], k = null, A = null, j = null, M = null, N = () => new b("cancelled", i.nostrConnectCancelled), P = async () => {
			if (!f) {
				if (f = !0, S?.close(), S = null, k &&= (clearTimeout(k), null), A) {
					let e = A;
					A = null, e(N());
				}
				await $(C), C = null, await $(w), w = null, await $(T), T = null, D?.destroy(), D = null;
			}
		}, ne = null, F = null, I = null, L = null, R = null, z = null, B = !1, V = !1, H = () => {
			if (m) throw N();
		}, re = async () => {
			H(), await new Promise((e, t) => {
				A = t, k = setTimeout(() => {
					k = null, A = null, e();
				}, c);
			});
		}, ie = async (e, t) => {
			let n = Date.now() + g;
			for (;;) {
				H();
				let i = ac(r, e, O, l, t), a = i.signer;
				C = a;
				try {
					let e = await oc(this.logger, a, i.authChallenge, o);
					return H(), {
						signer: a,
						userPubkey: e
					};
				} catch (e) {
					if (C === a && (C = null), await $(a), m) throw N();
					if (!sc(e)) throw e;
					let t = e instanceof Error ? e : Error(String(e));
					if (Date.now() + 1e3 + 5e3 > n) throw t;
					this.logger.debug("[NIP-46] get_public_key readiness timed out; retrying on initial ready relay"), await re();
				}
			}
		}, ae = async (e, t, n) => {
			let i = n.some((e) => _(e)), a = null, o = null;
			try {
				a = await Q(this.transport, n, io), H();
			} catch (e) {
				throw m ? N() : i ? new b("final_local_relay_unreachable", lc) : e;
			}
			let s = Date.now() + g;
			for (;;) try {
				let i = ac(r, e, n, l, a.pool);
				o = i.signer;
				let s = await oc(this.logger, o, i.authChallenge);
				if (H(), s !== t) throw this.logger.warn("[NIP-46] negotiated final relay identity mismatch", { reason: "identity-mismatch" }), new b("final_relay_verification_failed", uc);
				return {
					pool: a.pool,
					signer: o,
					userPubkey: s
				};
			} catch (e) {
				if (m) throw N();
				if (this.logger.warn("[NIP-46] negotiated final relay verification failed", { reason: "relay-negotiation-invalid" }), await $(o), o = null, !sc(e) || Date.now() + 1e3 + 5e3 > s) throw a.pool.destroy(), new b("final_relay_verification_failed", uc);
				this.logger.debug("[NIP-46] negotiated final relay readiness timed out; retrying"), await re();
			}
		}, U = new Promise((e, t) => {
			ne = e, F = t;
		}), W = new Promise((e, t) => {
			I = e, L = t;
		}), oe = () => {
			B || (B = !0, I?.(), I = null, L = null);
		}, G = (e) => {
			B || (B = !0, L?.(e), I = null, L = null);
		}, se = () => {
			V || (V = !0, R?.(), R = null, z = null);
		}, K = (e) => {
			V || (V = !0, z?.(e), R = null, z = null);
		}, ce = new Promise((e, t) => {
			R = e, z = t;
		}), le = {
			get connectionUri() {
				return d;
			},
			ready: W,
			handshakeStarted: ce,
			completion: U,
			cancel: async () => {
				if (m) return;
				m = !0, await P();
				let e = N();
				G(e), K(e), F?.(e);
			}
		};
		return W.catch(() => void 0), ce.catch(() => void 0), U.catch(() => void 0), (async () => {
			try {
				let e = await Q(this.transport, n, ro, p);
				if (m) {
					e.pool.destroy();
					return;
				}
				if (D = e.pool, O = [...e.connectedRelays], d = ir({
					clientPubkey: s,
					relays: O,
					secret: l,
					perms: [...this.permissions],
					...this.clientMetadata
				}), m) {
					let e = N();
					await P(), G(e);
					let t = F;
					t && t(e);
					return;
				}
				j = Date.now(), S = D.subscribe(O, {
					kinds: [te.NostrConnect],
					"#p": [s],
					limit: 0
				}, {
					oneose: () => {
						this.logger.debug("[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response");
					},
					onevent: async (e) => {
						if (this.logger.debug("[NIP-46] handshake response received", { stage: "response-received" }), m || v) this.logger.debug("[NIP-46] EVENT ignored: already settled");
						else {
							se();
							try {
								this.logger.debug("[NIP-46] handshake decrypt started", { stage: "decrypt-start" });
								let t = ee.getConversationKey(r, e.pubkey), n;
								try {
									n = ee.decrypt(e.content, t), this.logger.debug("[NIP-46] handshake decrypt succeeded", { stage: "decrypt-success" });
								} catch (e) {
									throw this.logger.debug("[NIP-46] handshake decrypt failed", {
										stage: "decrypt-failure",
										reason: "unexpected"
									}), e;
								}
								let o = JSON.parse(n).result, s = o === "ack", c = o === l;
								if (!c && !s) {
									this.logger.debug("[NIP-46] handshake response rejected", {
										stage: "response-rejected",
										reason: "unexpected"
									});
									return;
								}
								s && !c && this.logger.warn("[NIP-46] handshake accepted compatibility acknowledgement", { stage: "compatibility-ack" }), this.logger.debug("[NIP-46] handshake accepted", { stage: "accepted" }), v = !0, M = Date.now(), j !== null && J(this.logger, "handshake-wait", j, "success"), S?.close(), S = null;
								let u = D;
								if (!u) throw new b("handshake_pool_unavailable", i.handshakePoolUnavailable);
								let d = await ie(e.pubkey, u);
								C = d.signer;
								let f = d.userPubkey, p = await ns(this.logger, C, O);
								H();
								let h = p.finalRelays, g = [...h], _ = D, y = C;
								if (p.kind === "signer-negotiated") {
									let t = D, n = await ae(e.pubkey, f, h);
									_ = n.pool, D = _, y = n.signer, w = y, f = n.userPubkey, g = [...h], await $(C), C = null, t && t !== _ && t.destroy();
								}
								if (p.kind === "client-initial-unconfirmed") {
									let t = _;
									if (!t) throw new b("handshake_pool_unavailable", i.handshakePoolUnavailable);
									this.logger.debug("[NIP-46] switch_relays timed out; verifying signer on initial ready relay"), await $(C), C = null;
									let n = ac(r, e.pubkey, h, l, t);
									if (T = n.signer, y = T, f = await oc(this.logger, y, n.authChallenge), H(), f !== d.userPubkey) throw new b("final_relay_verification_failed", uc);
									g = [...h];
								}
								H(), await this.closeRuntimeResources(), this.adoptRuntime({
									pool: _,
									clientSecretKeyHex: a,
									userPubkey: f,
									bunkerSigner: y,
									signerAdapter: new cc(y, f, this.logger)
								}, {
									clientSecretKeyHex: a,
									remoteSignerPubkey: e.pubkey,
									relays: [...g],
									userPubkey: f,
									relayResolution: p.sessionRelayResolution
								}), y === T && (T = null), y === w && (w = null), y === C && (C = null), M !== null && J(this.logger, "post-handshake", M, "success"), this.logger.debug("[NIP-46] auth completed after identity verification"), m = !0, ne?.(f);
							} catch (e) {
								if (m) {
									await P();
									return;
								}
								M !== null && J(this.logger, "post-handshake", M, "failure"), this.logger.debug("[NIP-46] Nostr Connect candidate verification failed"), m = !0, await P(), F?.(e);
							}
						}
					},
					onclose: async () => {
						if (this.logger.debug("[NIP-46] handshake subscription closed", { stage: "closed" }), m || v) return;
						m = !0, await P();
						let e = new b("nostrconnect_timeout", i.nostrConnectTimeout);
						K(e), F?.(e);
					},
					maxWait: t
				}), oe();
			} catch (e) {
				if (m) return;
				m = !0, await P(), G(e), K(e);
				let t = F;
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
			let e = A(t.clientSecretKeyHex), a = h(t.relays), { pool: o } = await Q(this.transport, a);
			n = o;
			let s = {
				pubkey: t.remoteSignerPubkey,
				relays: a,
				secret: null
			}, { signer: c, authChallenge: l } = ic(e, s, o);
			if (r = c, await nc(this.logger, r, l, s.pubkey, this.clientMetadata, this.perms) !== t.userPubkey) throw new b("identity_mismatch", cs);
			let u = new cc(r, t.userPubkey, this.logger), d = {
				...t,
				relays: a
			};
			return await this.closeRuntimeResources(), this.adoptRuntime({
				pool: n,
				clientSecretKeyHex: t.clientSecretKeyHex,
				userPubkey: t.userPubkey,
				bunkerSigner: r,
				signerAdapter: u
			}, d), r = n = null, J(this.logger, "reconnect", i, "success"), this.logger.debug("[NIP-46] reconnect: session restored after live identity verification"), t.userPubkey;
		} catch (e) {
			throw J(this.logger, "reconnect", i, "failure"), await a(), e;
		}
	}
	async restoreSessionInBackground(e, n) {
		let r = h(e.relays);
		if (r.length === 0) throw t("no reachable relays");
		this.operationPromise = null, this.sessionEpoch += 1;
		let i = this.closeRuntimeResources();
		return this.setCurrentSession({
			...e,
			relays: r
		}), this.persistenceBinding = n ? { ...n } : null, this.runOperation(() => this.rebuildConnection()).catch(() => {
			this.logger.warn("[NIP-46] background session restore failed", { reason: "unexpected" });
		}), await i, e.userPubkey;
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
		if (this.bindSessionPersistence(e, t), this.currentSession || this.updateCurrentSessionFromRuntime(), !this.currentSession) return Promise.resolve();
		let r = this.writeSessionSnapshot(e, t, this.currentSession);
		return this.clientKeyProtection ? new Promise((e) => {
			let t = setTimeout(e, n);
			r.then(() => {
				clearTimeout(t), e();
			});
		}) : r;
	}
};
export { el as Nip46Runtime };

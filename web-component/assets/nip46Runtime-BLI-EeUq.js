import { Au as rt, Bu as ei, Du as sc, Eu as r, Fu as i, Lu as a, Mu as o, Nu as s, Ou as c, Pu as l, Su as u, Tu as d, _u as f, bu as O, du as m, fu as h, gu as g, hu as _, ju as v, ku as y, mu as b, pu as x, uu as S, wu as ee, xu as te, yu as ne, zu as C } from "./App-BWe8HNPG.js";
import { n as re, t as w } from "./secp256k1-zVT0tZG5.js";
import { c as T, d as E, g as ie, i as D, p, r as ae, t as oe } from "./base-aFzFJ9XX.js";
import { s as se, t as ce } from "./chacha-Bysst0dE.js";
import { l as le, o as k, r as ue, u as de } from "./esm-3UplZROY.js";
var et = new TextDecoder("utf-8"), tt = new TextEncoder();
function A(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var j = Symbol("verified"), nt = (e) => e instanceof Object;
function M(e) {
	let t = D(tt.encode(function(e) {
		if (!function(e) {
			if (!nt(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
var e = new class {
	generateSecretKey() {
		return w.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return T(w.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = T(w.getPublicKey(t)), e.id = M(e), e.sig = T(w.sign(p(M(e)), t)), e[j] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[j] == "boolean") return e[j];
		try {
			let t = M(e);
			if (t !== e.id) return e[j] = !1, !1;
			let n = w.verify(p(e.sig), p(t), p(e.pubkey));
			return e[j] = n, n;
		} catch {
			return e[j] = !1, !1;
		}
	}
}();
e.generateSecretKey;
var it = e.getPublicKey, at = e.finalizeEvent, ot = e.verifyEvent, N = 1, P = 0xffffffff, F = 65536;
function I(e, t) {
	let n = re.getSharedSecret(e, p("02" + t)).subarray(1, 33);
	return de(D, n, tt.encode("nip44-v2"));
}
function st(e, t) {
	let n = le(D, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function ct(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function lt(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = E(n, t);
	return ae(D, e, r);
}
function ut(e, t, n = ie(32)) {
	let { chacha_key: r, chacha_nonce: i, hmac_key: a } = st(t, n), o = function(e) {
		let t = tt.encode(e), n = t.length;
		if (n < N || n > P) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
		let r = n >= F ? E(new Uint8Array([0, 0]), function(e) {
			if (!Number.isSafeInteger(e) || e < F || e > P) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
			let t = /* @__PURE__ */ new Uint8Array(4);
			return new DataView(t.buffer).setUint32(0, e, !1), t;
		}(n)) : function(e) {
			if (!Number.isSafeInteger(e) || e < N || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
			let t = /* @__PURE__ */ new Uint8Array(2);
			return new DataView(t.buffer).setUint16(0, e, !1), t;
		}(n), i = new Uint8Array(ct(n) - n);
		return E(r, t, i);
	}(e), s = ce(r, i, o), c = lt(a, s, n);
	return oe.encode(E(new Uint8Array([2]), n, s, c));
}
function dt(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = oe.decode(e);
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
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = st(t, n), c = lt(s, r, n);
	if (!se(c, i)) throw Error("invalid MAC");
	return function(e) {
		let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
		if (n === 0) {
			if ((r = t.getUint32(2)) < F) throw Error("invalid padding");
			i = 6;
		} else r = n, i = 2;
		let a = e.subarray(i, i + r);
		if (r < N || r > P || a.length !== r || e.length !== i + ct(r)) throw Error("invalid padding");
		return et.decode(a);
	}(ce(a, o, r));
}
var en = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, tn = 22242, L = 24133;
function nn(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function rn(e, t) {
	for (let n = 0; n < e.length; n++) if (nn(e[n], t)) return !0;
	return !1;
}
function an(e, t) {
	return {
		kind: tn,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
var R = class extends Error {
	constructor(e, t) {
		super(`Tried to send message '${e} on a closed connection to ${t}.`), this.name = "SendingOnClosedConnection";
	}
}, on = class {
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
		this.url = A(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
	}
	static async connect(e, t) {
		let n = new on(e, t);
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
					t.eosed = !1;
					let n = e ? t.lastEmitted : void 0, r;
					if (n !== void 0) {
						r = t.filters.map((e) => e.since), t.filters = t.filters.map((e) => ({ ...e }));
						let e = Math.min(Math.floor(Date.now() / 1e3), n);
						for (let n of t.filters) n.since = e;
					}
					if (t.fire(), r) for (let e = 0; e < t.filters.length; e++) {
						let n = r[e];
						n === void 0 ? delete t.filters[e].since : t.filters[e].since = n;
					}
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
		if (!this.connectionPromise) throw new R(e, this.url);
		this.connectionPromise.then(() => {
			this.ws?.send(e);
		});
	}
	async auth(e) {
		let t = this.challenge;
		if (!t) throw Error("can't perform auth, no challenge was received");
		if (this.authPromise) return this.authPromise;
		let n = new Promise(async (n, r) => {
			try {
				let i = await e(an(this.url, t)), a = setTimeout(() => {
					let e = this.openEventPublishes.get(i.id);
					e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(i.id, {
					resolve: n,
					reject: r,
					timeout: a
				});
				try {
					await this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
				} catch (e) {
					throw clearTimeout(a), this.openEventPublishes.delete(i.id), e;
				}
			} catch (e) {
				r(e);
			}
		});
		return n.catch(() => {
			this.authPromise === n && (this.authPromise = void 0);
		}), this.authPromise = n, n;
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
		let n = t.id || (t.label ? t.label + ":" : "sub:") + this.serial, r = new sn(this, n, e, t);
		return this.openSubs.set(n, r), r;
	}
	close() {
		this.skipReconnection = !0, this.reconnectTimeoutHandle &&= (clearTimeout(this.reconnectTimeoutHandle), void 0), this.pingIntervalHandle &&= (clearInterval(this.pingIntervalHandle), void 0), this.closeAllSubscriptions("relay connection closed by us"), this._connected = !1, this.connectionPromise = void 0, this.idleSince = void 0, this.clearIdleTimeout(), this.onclose?.(), this.ws && (this.ws.onopen = null, this.ws.onerror = null, this.ws.onclose = null, this.ws.readyState !== this._WebSocket.CLOSING && this.ws.readyState !== this._WebSocket.CLOSED && this.ws.close());
	}
	_onmessage(e) {
		let t = e.data;
		if (!t) return;
		let n = function(e) {
			let t = e.slice(0, 22).indexOf("\"EVENT\"");
			if (t === -1) return null;
			let n = e.slice(t + 7 + 1).indexOf("\"");
			if (n === -1) return null;
			let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
			if (i === -1) return null;
			let a = r + 1 + i;
			return e.slice(r + 1, a);
		}(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = function(e, t) {
				let n = e.indexOf(`"${t}":`) + 5, r = e.slice(n).indexOf("\"") + n + 1;
				return e.slice(r, r + 64);
			}(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					rn(t.filters, n) && this.verifyEvent(n, this.url) ? ((!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at), t.onevent(n)) : t.oninvalidevent?.(n);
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
						e instanceof R || console.warn("automatic auth failed:", e);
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
}, sn = class {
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
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)).catch(() => {
			clearTimeout(this.eoseTimeoutHandle), this.close("relay connection closed");
		}), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]").catch((e) => {
			e instanceof R || console.warn("sending CLOSE failed:", e);
		}), this.closed = !0), this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, z = 256, cn = z * 2;
new TextEncoder();
function ln(e) {
	if (e.length !== cn || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(z);
	for (let n = 0; n < z; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function un(e, t) {
	if (e.length === 0 && (e = new Uint8Array(z)), e.length !== z) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== z) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < z; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var dn = class {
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
		e = A(e);
		let n = this.relays.get(e);
		if (n || (n = new on(e, {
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
		e.map(A).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = A(e[n]);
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
		}, u = (e) => t.alreadyHaveEvent?.(e) ? !0 : i.has(e), d = function(e) {
			i.add(e.id), t.onevent?.call(this, e);
		}, f = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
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
							onevent: t.onevent && d,
							alreadyHaveEvent: u,
							eoseTimeout: t.maxWait,
							abort: t.abort
						});
					}).catch((t) => {
						l(r, e, `auth was required and attempted, but failed with: ${t}`);
					}) : l(r, e, a);
				},
				onevent: t.onevent && d,
				alreadyHaveEvent: u,
				eoseTimeout: t.maxWait,
				abort: t.abort
			});
			a.push(o);
		}));
		return { async close(e) {
			await f, a.forEach((t) => {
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
		let i = function(e, t) {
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
		}(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = A(e[t]);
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
			let t = ln(e.hll);
			t && (c = un(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: function(e) {
				if (e.length !== z) throw Error(`invalid number of registers ${e.length}`);
				let t = "";
				for (let n = 0; n < z; n++) t += e[n].toString(16).padStart(2, "0");
				return t;
			}(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(A).map(async (e, r, i) => {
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
}, er;
try {
	er = WebSocket;
} catch {}
var tr = class extends dn {
	constructor(e) {
		super({
			verifyEvent: ot,
			websocketImplementation: er,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, nr;
try {
	nr = fetch;
} catch {}
var rr = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
async function ir(e) {
	let t = e.match(rr);
	if (t) try {
		let e = t[1], n = new URLSearchParams(t[2]);
		return {
			pubkey: e,
			relays: n.getAll("relay"),
			secret: n.get("secret")
		};
	} catch {}
	return ar(e);
}
async function ar(e) {
	let t = e.match(en);
	if (!t) return null;
	let [n, r = "_", i] = t;
	try {
		let e = `https://${i}/.well-known/nostr.json?name=${r}`, t = await (await nr(e, { redirect: "error" })).json(), n = t.names[r];
		return n ? {
			pubkey: n,
			relays: t.nip46?.relays || t.nip46?.[n] || [],
			secret: null
		} : null;
	} catch {
		return null;
	}
}
var or = 3e4, sr = 3e5, B = class {
	params;
	pool;
	subCloser;
	isOpen;
	serial;
	idPrefix;
	subGeneration;
	listeners;
	waitingForAuth;
	secretKey;
	conversationKey;
	bp;
	cachedPubKey;
	constructor(e, t) {
		this.params = t, this.pool = t.pool || new tr(), this.secretKey = e, this.isOpen = !1, this.idPrefix = Math.random().toString(36).substring(7), this.serial = 0, this.subGeneration = 0, this.listeners = {}, this.waitingForAuth = {};
	}
	static fromBunker(e, t, n = {}) {
		if (t.relays.length === 0) throw Error("no relays specified for this bunker");
		let r = new B(e, n);
		return r.conversationKey = I(e, t.pubkey), r.bp = t, r.setupSubscription(), r;
	}
	static async fromURI(e, t, n = {}, r = 3e5) {
		let i = new URL(t), a = i.searchParams.get("secret");
		if (!a) throw Error("nostrconnect:// URI has no secret");
		let o = new B(e, n), s = it(e);
		return new Promise((t, c) => {
			let l = !1, u = o.pool.subscribe(i.searchParams.getAll("relay"), {
				kinds: [L],
				"#p": [s],
				limit: 0
			}, {
				onevent: async (r) => {
					try {
						let s = I(e, r.pubkey), c = dt(r.content, s);
						JSON.parse(c).result === a && (u.close(), o.bp = {
							pubkey: r.pubkey,
							relays: i.searchParams.getAll("relay"),
							secret: a
						}, o.conversationKey = I(e, r.pubkey), o.setupSubscription(), l = !0, n.skipSwitchRelays || await Promise.race([new Promise((e) => setTimeout(e, 1e3)), o.switchRelays()]), t(o));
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
		let e = this.listeners, t = this.waitingForAuth, n = this.conversationKey, r = ++this.subGeneration;
		this.subCloser = this.pool.subscribe(this.bp.relays, {
			kinds: [L],
			authors: [this.bp.pubkey],
			"#p": [it(this.secretKey)],
			limit: 0
		}, {
			onevent: async (r) => {
				let i;
				try {
					i = JSON.parse(dt(r.content, n));
				} catch {
					return;
				}
				let { id: a, result: o, error: s } = i;
				a && (o === "auth_url" && t[a] ? (delete t[a], this.params.onauth ? (this.armTimeout(a, this.params.authTimeout ?? sr), this.params.onauth(s ?? "")) : this.rejectListener(a, /* @__PURE__ */ Error(`nostr-tools/nip46: remote signer ${this.bp.pubkey} requires auth to answer "${e[a]?.method}" but there was no onauth() callback configured`))) : s == null ? o == null ? this.rejectListener(a, /* @__PURE__ */ Error("nostr-tools/nip46: remote signer response has neither result nor error")) : this.resolveListener(a, o) : this.rejectListener(a, Error(s)));
			},
			onclose: () => {
				this.subGeneration === r && (this.subCloser = void 0), this.rejectAll(/* @__PURE__ */ Error("nostr-tools/nip46: subscription to the remote signer was closed"), r);
			}
		}), this.isOpen = !0;
	}
	armTimeout(e, t) {
		let n = this.listeners[e];
		if (!n || (n.timeout && clearTimeout(n.timeout), !Number.isFinite(t) || t <= 0)) return;
		let r = setTimeout(() => {
			this.rejectListener(e, /* @__PURE__ */ Error(`nostr-tools/nip46: timeout after ${t}ms waiting for "${n.method}"`));
		}, t);
		r?.unref?.(), n.timeout = r;
	}
	finishRequest(e, t) {
		let n = this.listeners[e];
		n && (delete this.listeners[e], delete this.waitingForAuth[e], n.timeout && clearTimeout(n.timeout), t instanceof Error ? n.reject(t) : n.resolve(t));
	}
	resolveListener(e, t) {
		this.finishRequest(e, t);
	}
	rejectListener(e, t) {
		this.finishRequest(e, t instanceof Error ? t : Error(String(t)));
	}
	rejectAll(e, t) {
		for (let n of Object.keys(this.listeners)) (t === void 0 || this.listeners[n].generation === t) && this.rejectListener(n, e);
	}
	async switchRelays() {
		try {
			let e = await this.sendRequest("switch_relays", []), t = JSON.parse(e);
			if (!t || JSON.stringify([...t].sort()) === JSON.stringify([...this.bp.relays].sort())) return !1;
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
		this.isOpen = !1, this.rejectAll(/* @__PURE__ */ Error("nostr-tools/nip46: signer was closed")), this.subCloser?.close(), this.subCloser = void 0;
	}
	async sendRequest(e, t) {
		if (!this.isOpen) throw Error("this signer is not open anymore, create a new one");
		this.subCloser || this.setupSubscription(), this.serial++;
		let n = `${this.idPrefix}-${this.serial}`, r = ut(JSON.stringify({
			id: n,
			method: e,
			params: t
		}), this.conversationKey), i = at({
			kind: L,
			tags: [["p", this.bp.pubkey]],
			content: r,
			created_at: Math.floor(Date.now() / 1e3)
		}, this.secretKey);
		return new Promise((t, r) => {
			this.listeners[n] = {
				method: e,
				generation: this.subGeneration,
				timeout: void 0,
				resolve: t,
				reject: r
			}, this.waitingForAuth[n] = !0, this.armTimeout(n, this.params.timeout ?? or), Promise.any(this.pool.publish(this.bp.relays, i)).catch((t) => {
				this.rejectListener(n, /* @__PURE__ */ Error(`nostr-tools/nip46: failed to send "${e}" to any relay: ${Array.isArray(t?.errors) ? t.errors.length ? t.errors.map((e) => String(e?.message || e)).join("; ") : "no relay was tried" : String(t?.message || t)}`));
			});
		});
	}
	async ping() {
		let e = await this.sendRequest("ping", []);
		if (e !== "pong") throw Error(`result is not pong: ${e}`);
	}
	async connect(e, t) {
		let n = [this.bp.pubkey, this.bp.secret || ""], r = t?.join(",");
		r && n.push(r), e && (r || n.push(""), n.push(JSON.stringify(e))), await this.sendRequest("connect", n);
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
		if (ot(n)) return n;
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
function cr(e, t, n) {
	return new Promise((r, i) => {
		let a = setTimeout(() => {
			i(new C("timeout", n));
		}, t);
		e.then((e) => {
			clearTimeout(a), r(e);
		}, (e) => {
			clearTimeout(a), i(e);
		});
	});
}
function V(e, t, n, r) {
	e.debug("[NIP-46] phase timing", {
		phase: t,
		outcome: r,
		durationMs: Date.now() - n
	});
}
new TextDecoder("utf-8");
var lr = new TextEncoder();
function H(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
var U = Symbol("verified"), ur = (e) => e instanceof Object;
function dr(e) {
	let t = D(lr.encode(function(e) {
		if (!function(e) {
			if (!ur(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let t = 0; t < 64; t++) {
					let n = e.charCodeAt(t);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let t = 0; t < e.tags.length; t++) {
				let n = e.tags[t];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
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
var t = new class {
	generateSecretKey() {
		return w.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return T(w.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = T(w.getPublicKey(t)), e.id = dr(e), e.sig = T(w.sign(p(dr(e)), t)), e[U] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[U] == "boolean") return e[U];
		try {
			let t = dr(e);
			if (t !== e.id) return e[U] = !1, !1;
			let n = w.verify(p(e.sig), p(t), p(e.pubkey));
			return e[U] = n, n;
		} catch {
			return e[U] = !1, !1;
		}
	}
}();
t.generateSecretKey, t.getPublicKey, t.finalizeEvent;
var ti = t.verifyEvent, ni = 22242;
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
	return {
		kind: ni,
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
		this.url = H(e), this.verifyEvent = t.verifyEvent, this._WebSocket = t.websocketImplementation || WebSocket, this.enablePing = t.enablePing, this.enableReconnect = t.enableReconnect || !1, t.idleTimeout && (this.idleTimeout = t.idleTimeout);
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
					t.eosed = !1;
					let n = e ? t.lastEmitted : void 0, r;
					if (n !== void 0) {
						r = t.filters.map((e) => e.since), t.filters = t.filters.map((e) => ({ ...e }));
						let e = Math.min(Math.floor(Date.now() / 1e3), n);
						for (let n of t.filters) n.since = e;
					}
					if (t.fire(), r) for (let e = 0; e < t.filters.length; e++) {
						let n = r[e];
						n === void 0 ? delete t.filters[e].since : t.filters[e].since = n;
					}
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
		if (this.authPromise) return this.authPromise;
		let n = new Promise(async (n, r) => {
			try {
				let i = await e(ai(this.url, t)), a = setTimeout(() => {
					let e = this.openEventPublishes.get(i.id);
					e && (e.reject(/* @__PURE__ */ Error("auth timed out")), this.openEventPublishes.delete(i.id));
				}, this.publishTimeout);
				this.openEventPublishes.set(i.id, {
					resolve: n,
					reject: r,
					timeout: a
				});
				try {
					await this.send("[\"AUTH\"," + JSON.stringify(i) + "]");
				} catch (e) {
					throw clearTimeout(a), this.openEventPublishes.delete(i.id), e;
				}
			} catch (e) {
				r(e);
			}
		});
		return n.catch(() => {
			this.authPromise === n && (this.authPromise = void 0);
		}), this.authPromise = n, n;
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
		let n = function(e) {
			let t = e.slice(0, 22).indexOf("\"EVENT\"");
			if (t === -1) return null;
			let n = e.slice(t + 7 + 1).indexOf("\"");
			if (n === -1) return null;
			let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
			if (i === -1) return null;
			let a = r + 1 + i;
			return e.slice(r + 1, a);
		}(t);
		if (n) {
			let e = this.openSubs.get(n);
			if (!e) return;
			let r = function(e, t) {
				let n = e.indexOf(`"${t}":`) + 5, r = e.slice(n).indexOf("\"") + n + 1;
				return e.slice(r, r + 64);
			}(t, "id"), i = e.alreadyHaveEvent?.(r);
			if (e.receivedEvent?.(this, r), i) return;
		}
		try {
			let e = JSON.parse(t);
			switch (e[0]) {
				case "EVENT": {
					let t = this.openSubs.get(e[1]), n = e[2];
					ii(t.filters, n) && this.verifyEvent(n, this.url) ? ((!t.lastEmitted || t.lastEmitted < n.created_at) && (t.lastEmitted = n.created_at), t.onevent(n)) : t.oninvalidevent?.(n);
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
						e instanceof oi || console.warn("automatic auth failed:", e);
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
		this.relay.send("[\"REQ\",\"" + this.id + "\"," + JSON.stringify(this.filters).substring(1)).catch(() => {
			clearTimeout(this.eoseTimeoutHandle), this.close("relay connection closed");
		}), this.eoseTimeoutHandle = setTimeout(this.receivedEose.bind(this), this.eoseTimeout);
	}
	receivedEose() {
		this.eosed || (clearTimeout(this.eoseTimeoutHandle), this.eosed = !0, this.oneose?.());
	}
	close(e = "closed by caller") {
		!this.closed && this.relay.connected && (this.relay.send("[\"CLOSE\"," + JSON.stringify(this.id) + "]").catch((e) => {
			e instanceof oi || console.warn("sending CLOSE failed:", e);
		}), this.closed = !0), this.relay.openSubs.delete(this.id), this.id.startsWith("<forced-ping>") || (this.relay.ongoingOperations--, this.relay.ongoingOperations === 0 && (this.relay.idleSince = Date.now(), this.relay.scheduleIdleClose())), this.onclose?.(e);
	}
}, W = 256, li = W * 2;
new TextEncoder();
function ui(e) {
	if (e.length !== li || !/^[0-9a-f]+$/.test(e)) return;
	let t = new Uint8Array(W);
	for (let n = 0; n < W; n++) t[n] = parseInt(e.slice(n * 2, n * 2 + 2), 16);
	return t;
}
function di(e, t) {
	if (e.length === 0 && (e = new Uint8Array(W)), e.length !== W) throw Error(`invalid number of registers ${e.length}`);
	if (t.length !== W) throw Error(`invalid number of registers ${t.length}`);
	for (let n = 0; n < W; n++) t[n] > e[n] && (e[n] = t[n]);
	return e;
}
var ea = class {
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
		e = H(e);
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
		e.map(H).forEach((e) => {
			this.relays.get(e)?.close(), this.relays.delete(e);
		});
	}
	subscribe(e, t, n) {
		let r = [], i = [];
		for (let n = 0; n < e.length; n++) {
			let a = H(e[n]);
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
		}, u = (e) => t.alreadyHaveEvent?.(e) ? !0 : i.has(e), d = function(e) {
			i.add(e.id), t.onevent?.call(this, e);
		}, f = Promise.all(r.map(async ({ url: e, filters: n }, r) => {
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
							onevent: t.onevent && d,
							alreadyHaveEvent: u,
							eoseTimeout: t.maxWait,
							abort: t.abort
						});
					}).catch((t) => {
						l(r, e, `auth was required and attempted, but failed with: ${t}`);
					}) : l(r, e, a);
				},
				onevent: t.onevent && d,
				alreadyHaveEvent: u,
				eoseTimeout: t.maxWait,
				abort: t.abort
			});
			a.push(o);
		}));
		return { async close(e) {
			await f, a.forEach((t) => {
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
		let i = function(e, t) {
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
		}(t, n), a = [];
		for (let t = 0; t < e.length; t++) {
			let n = H(e[t]);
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
			let t = ui(e.hll);
			t && (c = di(c || /* @__PURE__ */ new Uint8Array(), t));
		}
		return c ? {
			count: s,
			hll: function(e) {
				if (e.length !== W) throw Error(`invalid number of registers ${e.length}`);
				let t = "";
				for (let n = 0; n < W; n++) t += e[n].toString(16).padStart(2, "0");
				return t;
			}(c)
		} : { count: s };
	}
	publish(e, t, n) {
		return e.map(H).map(async (e, r, i) => {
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
}, ta;
try {
	ta = WebSocket;
} catch {}
function na(e) {
	ta = e;
}
var ra = class extends ea {
	constructor(e) {
		super({
			verifyEvent: ti,
			websocketImplementation: ta,
			maxWaitForConnection: 3e3,
			...e
		});
	}
}, ia = [
	500,
	1e3,
	2e3,
	5e3,
	1e4
], aa = 3e4, oa = 5e3, sa = 900, ca = 1e3, la = {
	isWaiting: () => !0,
	onReconnect() {},
	onGivenUp() {}
}, ua = class {
	createPool;
	logger;
	onDestroy;
	pool;
	subscriptions = /* @__PURE__ */ new Set();
	replaced = /* @__PURE__ */ new Map();
	retryTimer = null;
	attempts = 0;
	owner = la;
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
				if (!(e.closed || e.seen.has(t.id))) return e.seen.add(t.id), e.seen.size > ca && e.seen.delete(e.seen.values().next().value), e.params.onevent?.(t);
			},
			onclose: (t) => {
				if (r === this.pool) return this.handleClose(e, t);
			}
		});
	}
	handleClose(e, t) {
		if (e.closed || this.destroyed || !this.owner.isWaiting()) return this.tellClosed(e, t);
		if (e.lost = t, Date.now() - e.openedAt >= aa && (this.attempts = 0), this.retryTimer !== null) return;
		let n = ia[this.attempts];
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
			}, oa));
			for (let e of this.subscriptions) {
				let { limit: t, ...n } = e.filter;
				this.open(e, {
					...n,
					since: Math.floor(Date.now() / 1e3) - sa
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
}, da = 5e3, eo = 60, to = 10, no = {
	connecting: "[NIP-46] connecting to relay:",
	connected: "[NIP-46] relay connected:",
	failed: "[NIP-46] relay connection failed:",
	partial: "[NIP-46] continuing with first reachable relays only:"
}, ro = {
	connecting: "[NIP-46] connecting to negotiated final relay:",
	connected: "[NIP-46] negotiated final relay connected:",
	failed: "[NIP-46] negotiated final relay connection failed:",
	partial: "[NIP-46] continuing with first reachable negotiated final relays only:"
};
globalThis.console;
async function G({ logger: e, pools: t }, n, r = no, i = 0) {
	let o = [...new Set(f(n))];
	if (o.length === 0) throw ei(a);
	let s = Date.now(), c = new ua(() => function(e) {
		let t = globalThis.WebSocket, n;
		na(function(e) {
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
							for (let e = 2; e < r.length; e++) r[e] && typeof r[e] == "object" && r[e].limit === 0 && (delete r[e].limit, r[e].since = Math.floor(Date.now() / 1e3) - eo, t = !0);
							t && (n = JSON.stringify(r), e.debug("[NIP-46 WS] patched REQ: limit:0 → since"));
						}
					} catch {}
					e.debug("[NIP-46 WS] send", { direction: "outbound" }), super.send(n);
				}
			};
		}(e));
		try {
			n = new ra();
		} finally {
			na(t);
		}
		return n.maxWaitForConnection = da, n;
	}(e), e, () => {
		t.delete(c);
	});
	t.add(c);
	let l = [], u = [], d = null, O = null, m = !1, h = o.length, g = /* @__PURE__ */ new Set(), _ = new Promise((e, t) => {
		d = e, O = t;
	}), v = () => {
		m || (m = !0, d?.(), d = null, O = null);
	}, y = () => {
		if (m || h > 0 || l.length > 0) return;
		m = !0;
		let e = x(n), t = u.length > 0 ? u.join("; ") : a;
		O?.(ei(e ? `${t}. ${e}` : t)), d = null, O = null;
	}, b = o.map(async (t, n) => {
		try {
			e.debug(r.connecting, {
				attempt: n + 1,
				total: o.length
			}), await c.ensureRelay(t, { connectionTimeout: da }), e.debug(r.connected, {
				connected: l.length + 1,
				total: o.length
			}), g.add(t), l.push(t), v();
		} catch (n) {
			let i = n instanceof Error ? n.message : String(n);
			e.warn(r.failed, {
				reason: "relay-unreachable",
				failed: u.length + 1,
				total: o.length
			}), u.push(`${t}: ${i}`);
		} finally {
			--h, y();
		}
	});
	Promise.allSettled(b);
	try {
		await _;
	} catch (t) {
		throw V(e, "relay-connect", s, "failure"), c.destroy(), t;
	}
	i > 0 && h > 0 && await new Promise((e) => {
		let t = !1, n = setTimeout(() => {
			t || (t = !0, e());
		}, i);
		Promise.allSettled(b).then(() => {
			t || (t = !0, clearTimeout(n), e());
		});
	});
	let S = o.filter((e) => g.has(e));
	return u.length > 0 && e.warn(r.partial, {
		connected: S.length,
		failed: u.length
	}), V(e, "relay-connect", s, "success"), {
		pool: c,
		connectedRelays: S
	};
}
var io = 5e3, ao = i.finalRelayListMissing, oo = i.finalRelayListInvalid, so = i.finalRelayNoUsable;
async function co(e, t, n) {
	let r = Date.now(), i, a = await Promise.race([t.sendRequest("switch_relays", []).then((e) => e === "" ? { type: "timeout" } : {
		type: "response",
		value: e
	}).catch((e) => e instanceof Error && e.message.includes("neither result nor error") ? { type: "timeout" } : {
		type: "error",
		error: e
	}), new Promise((e) => {
		i = setTimeout(() => {
			e({ type: "timeout" });
		}, io);
	})]);
	if (clearTimeout(i), V(e, "switch_relays", r, a.type === "response" ? "success" : a.type === "timeout" ? "timeout" : "failure"), a.type === "timeout") return {
		kind: "client-initial-unconfirmed",
		finalRelays: [...n],
		sessionRelayResolution: "client-initial-unconfirmed"
	};
	if (a.type === "error") {
		if (function(e) {
			let t = (e instanceof Error ? e.message : typeof e == "string" ? e : "").trim().toLowerCase();
			return t ? t.includes("unsupported") || t.includes("unknown method") || t.includes("not implemented") || t.includes("method not found") || t.includes("no such method") || t.includes("invalid method") || t.includes("no permission") || t.includes("not supported") || t.includes("not allowed") || /^no \S+ method$/.test(t) : !1;
		}(a.error)) return e.warn("[NIP-46] switch_relays not supported by signer", {
			method: "switch_relays",
			outcome: "method-unsupported",
			reason: "method-unsupported"
		}), {
			kind: "method-unsupported",
			finalRelays: [...n],
			sessionRelayResolution: "client-initial-fallback"
		};
		throw a.error;
	}
	if (a.value.trim() === "null") return {
		kind: "signer-confirmed-unchanged",
		finalRelays: [...n],
		sessionRelayResolution: "signer-confirmed-unchanged"
	};
	let o = function(e, t) {
		let n;
		try {
			n = JSON.parse(t);
		} catch {
			throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "invalid JSON"), new C("final_relay_list_invalid", oo);
		}
		if (!Array.isArray(n)) throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "response was not an array"), new C("final_relay_list_missing", ao);
		let r = [], i = 0, a = /* @__PURE__ */ new Set();
		for (let t of n) {
			if (typeof t != "string") throw e.warn("[NIP-46] switch_relays returned malformed relay list response:", "relay entry was not a string"), new C("final_relay_list_invalid", oo);
			let n = g(t);
			n ? a.has(n) || (a.add(n), r.length < to && r.push(n)) : i += 1;
		}
		return {
			supportedRelays: r,
			parsedCount: n.length,
			unsupportedCount: i
		};
	}(e, a.value);
	if (e.debug("[NIP-46] switch_relays response classified", {
		method: "switch_relays",
		parsed: o.parsedCount,
		supported: o.supportedRelays.length,
		unsupported: o.unsupportedCount
	}), o.supportedRelays.length === 0) throw new C("final_relay_no_usable", so);
	return {
		kind: "signer-negotiated",
		finalRelays: o.supportedRelays,
		sessionRelayResolution: "signer-negotiated"
	};
}
var lo = 4096;
function uo({ onApprovalNeeded: e, logger: t, signal: n }, r, i) {
	let a = function(e) {
		if (typeof e != "string" || e.length > lo) return null;
		try {
			let { protocol: t, username: n, password: r, href: i } = new URL(e);
			return t === "https:" && !n && !r ? i : null;
		} catch {
			return null;
		}
	}(r);
	if (!a || n?.aborted) return t.debug("[NIP-46] approval page not offered", { reason: "auth-challenge" }), null;
	let o = new AbortController(), s = () => {
		clearTimeout(l), n?.removeEventListener("abort", c), o.abort();
	}, c = () => {
		o.signal.aborted || (s(), i());
	}, l = setTimeout(c, te);
	n?.addEventListener("abort", c), t.debug("[NIP-46] waiting for an approval on a web page");
	try {
		e({
			url: a,
			signal: o.signal,
			cancel: c
		});
	} catch {
		t.error("[NIP-46] onApprovalNeeded failed", { reason: "unexpected" }), c();
	}
	return s;
}
var es = class {
	clientSecretKey;
	remoteSignerPubkey;
	conversationKey = null;
	requests = /* @__PURE__ */ new Map();
	challenged = /* @__PURE__ */ new Set();
	onSend = null;
	constructor(e, t) {
		this.clientSecretKey = e, this.remoteSignerPubkey = t;
	}
	read(e) {
		try {
			return this.conversationKey ??= k.getConversationKey(this.clientSecretKey, this.remoteSignerPubkey), JSON.parse(k.decrypt(e, this.conversationKey));
		} catch {
			return null;
		}
	}
	wrap(e) {
		return {
			subscribe: (t, n, r) => e.subscribe(t, n, {
				...r,
				onevent: (e) => {
					let t = this.read(e.content);
					if (t?.result === "auth_url") {
						if (this.challenged.has(t.id)) return;
						this.challenged.add(t.id), typeof t.id == "string" && this.requests.get(t.id)?.(t.error);
					}
					return r.onevent?.(e);
				}
			}),
			publish: (t, n, ...r) => {
				if (this.onSend) {
					let e = this.read(n.content)?.id;
					typeof e == "string" && this.onSend(e);
				}
				return e.publish(t, n, ...r);
			}
		};
	}
	track(e, t) {
		let n = null;
		this.onSend = (e) => {
			n = e, this.requests.set(e, t);
		};
		try {
			return {
				answer: e(),
				stop: () => {
					n !== null && this.requests.delete(n);
				}
			};
		} finally {
			this.onSend = null;
		}
	}
}, ts = class {
	bunkerSigner;
	fallbackPubkey;
	logger;
	requestWatch;
	approvals;
	pendingRequests = /* @__PURE__ */ new Set();
	retired = !1;
	drainPromise = null;
	resolveDrained = null;
	limitTimer;
	successor = null;
	constructor(e, t = null, n = globalThis.console, r, i) {
		this.bunkerSigner = e, this.fallbackPubkey = t, this.logger = n, this.requestWatch = r, this.approvals = i;
	}
	get hasPendingRequests() {
		return this.pendingRequests.size > 0;
	}
	retire() {
		return this.retired = !0, this.hasPendingRequests ? (this.drainPromise ??= new Promise((e) => {
			this.resolveDrained = e;
		}), this.drainPromise) : Promise.resolve();
	}
	handOver(e) {
		return this.successor = e, this.retire();
	}
	cancelPendingRequests() {
		this.retired = !0, this.failPendingRequests();
	}
	failPendingRequests(e = this.pendingRequests) {
		for (let t of e) t(new C("signer_closed", i.signerClosed));
	}
	limitPendingRequests(e) {
		let t = [...this.pendingRequests];
		clearTimeout(this.limitTimer), this.limitTimer = setTimeout(() => this.failPendingRequests(t), e);
	}
	async runRequest(e, t) {
		if (this.successor) return this.successor.runRequest(e, t);
		if (t?.aborted) throw m();
		if (this.retired) throw new C("signer_closed", i.signerClosed);
		let n, r = new Promise((e, t) => {
			n = t;
		});
		this.pendingRequests.add(n);
		let a = () => n(m());
		t?.addEventListener("abort", a, { once: !0 });
		let o = () => e(this.bunkerSigner), s = null, c = (e) => {
			if (s || t?.aborted) return;
			let r = () => n(new C("auth_challenge", i.authChallenge));
			if (s = this.approvals ? uo(this.approvals, e, r) : null) return;
			this.logger.debug("[NIP-46] request waits for an approval on a web page");
			let a = setTimeout(r, u);
			s = () => clearTimeout(a);
		}, l;
		try {
			return l = this.requestWatch?.track(o, c), await Promise.race([l ? l.answer : o(), r]);
		} finally {
			t?.removeEventListener("abort", a), l?.stop(), s?.(), this.pendingRequests.delete(n), this.hasPendingRequests || (clearTimeout(this.limitTimer), this.resolveDrained?.(), this.resolveDrained = null);
		}
	}
	withSignal(e) {
		return {
			getPublicKey: () => this.runRequest((e) => e.getPublicKey(), e),
			signEvent: (t) => this.runSignEvent(t, e),
			nip44: this.createCipher(e)
		};
	}
	async signEvent(e) {
		return await this.runSignEvent(e);
	}
	async runSignEvent(e, t) {
		let n = typeof e.pubkey == "string" && e.pubkey.length > 0 ? e.pubkey : this.fallbackPubkey, r = {
			kind: e.kind,
			content: e.content,
			tags: e.tags ?? [],
			created_at: e.created_at ?? Math.floor(Date.now() / 1e3),
			...n ? { pubkey: n } : {}
		}, i = Date.now();
		this.logger.debug("[NIP-46] sign_event start", {
			method: "sign_event",
			stage: "start",
			kind: r.kind
		});
		try {
			let e = await this.runRequest((e) => e.signEvent(r), t), n = Date.now() - i;
			return this.logger.debug("[NIP-46] sign_event resolved", {
				method: "sign_event",
				stage: "success",
				kind: r.kind,
				durationMs: n
			}), e;
		} catch (e) {
			let n = Date.now() - i;
			throw this.logFailure("sign_event", {
				kind: r.kind,
				durationMs: n
			}, t), e;
		}
	}
	async getPublicKey() {
		return await this.runRequest((e) => e.getPublicKey());
	}
	nip44 = this.createCipher();
	createCipher(e) {
		return {
			encrypt: (t, n) => this.runCipher("nip44_encrypt", (e) => e.nip44Encrypt(t, n), e),
			decrypt: (t, n) => this.runCipher("nip44_decrypt", (e) => e.nip44Decrypt(t, n), e)
		};
	}
	logFailure(e, t, n) {
		let r = n?.aborted === !0;
		this.logger[r ? "debug" : "error"](`[NIP-46] ${e} failed`, {
			method: e,
			stage: "failure",
			...t,
			reason: r ? "cancelled" : "unexpected"
		});
	}
	async runCipher(e, t, n) {
		let r = Date.now();
		this.logger.debug(`[NIP-46] ${e} start`, {
			method: e,
			stage: "start"
		});
		try {
			let i = await this.runRequest(t, n);
			return this.logger.debug(`[NIP-46] ${e} resolved`, {
				method: e,
				stage: "success",
				durationMs: Date.now() - r
			}), i;
		} catch (t) {
			throw this.logFailure(e, { durationMs: Date.now() - r }, n), t;
		}
	}
}, ns = 5e3, rs = 5e3, K = i.publicKeyTimeout, q = i.authChallenge, is = i.userPubkeyInvalid, as = i.userPubkeyMismatch;
async function J(e, t, n, r, i) {
	let { approvals: a } = t, o = ec.get(e);
	if (!a || !o) return await cr(Promise.race([i((e) => e(), () => !1), t.promise]), n, r);
	let s, c = new Promise((e, t) => {
		s = t;
	}), l = () => s(new C("auth_challenge", q)), u = setTimeout(() => s(new C("timeout", r)), n), d = null, f = (e) => {
		(d ||= (clearTimeout(u), uo(a, e, l))) || l();
	}, O = [];
	try {
		return await Promise.race([i((e) => {
			let { answer: t, stop: n } = o.track(e, f);
			return O.push(n), t;
		}, () => d !== null), c]);
	} finally {
		clearTimeout(u);
		for (let e of O) e();
		d?.();
	}
}
function os(e) {
	return h(e);
}
async function Y(e, t, n, r = rs, i = (e) => e(() => t.sendRequest("get_public_key", []))) {
	let a = Date.now(), o;
	try {
		o = await J(t, n, r, K, i);
	} catch (t) {
		throw V(e, "get_public_key", a, t instanceof Error && t.message === K ? "timeout" : "failure"), t;
	}
	if (V(e, "get_public_key", a, "success"), !os(o)) throw new C("identity_invalid", is);
	return o;
}
async function ss(e, t, n) {
	let i, a = null, o = async (e) => await e(() => t.sendRequest("get_public_key", []));
	try {
		return await Y(e, t, n, sc, (t, n) => new Promise((s, c) => {
			o(t).then(s, c), i = setInterval(() => {
				n() || (e.debug("[NIP-46] get_public_key not answered yet; asking again"), o(t).then(s, (e) => {
					a = e;
				}));
			}, d + r);
		}));
	} catch (e) {
		throw a !== null && e instanceof C && e.code === "timeout" ? a : e;
	} finally {
		clearInterval(i);
	}
}
function cs(e) {
	let t = e instanceof Error ? e.message : typeof e == "string" ? e : "";
	return t !== K && t !== q && t !== is;
}
async function ls(e, t, n, r, i) {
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
		await J(e, t, rs, "Timed out waiting for reconnect connect response", (t) => t(() => e.sendRequest("connect", n)));
		return;
	} catch (e) {
		o = e;
	}
	throw o;
}
async function us(e, t, n, r, i, a) {
	try {
		return await Y(e, t, n);
	} catch (e) {
		if (!cs(e)) throw e;
	}
	return e.debug("[NIP-46] get_public_key rejected; retrying after connect"), await ls(t, n, r, i, a), await Y(e, t, n);
}
var ds = {
	timeout: 0,
	authTimeout: 0
}, ec = /* @__PURE__ */ new WeakMap();
function X(e, t, n, r) {
	return new ts(e, t, n, ec.get(e), r);
}
function Z(e, t, n, r) {
	let i = function(e) {
		let t = !1, n = null, r = new Promise((e, t) => {
			n = t;
		});
		return r.catch(() => void 0), {
			promise: r,
			reject: () => {
				t || (t = !0, n?.(new C("auth_challenge", q)));
			},
			approvals: e
		};
	}(r), a = new es(e, t.pubkey), o = B.fromBunker(e, t, {
		pool: a.wrap(n),
		onauth: i.reject,
		...ds
	});
	return ec.set(o, a), {
		signer: o,
		authChallenge: i
	};
}
async function Q(e) {
	if (e) try {
		await e.close();
	} catch {}
}
async function tc(e, t, n, r = ns) {
	return await Y(e, t, n, r);
}
function nc(e) {
	return e instanceof Error && e.message === K;
}
var rc = class {
	resolve;
	reject;
	promise = new Promise((e, t) => {
		this.resolve = e, this.reject = t;
	});
	constructor() {
		this.promise.catch(() => void 0);
	}
};
function $() {
	return new C("cancelled", i.nostrConnectCancelled);
}
var ic = class {
	options;
	clientSecretKey = s();
	clientPubkey = l(this.clientSecretKey);
	sharedSecret = T(s());
	logger;
	connectionUri;
	ready = new rc();
	handshakeStarted = new rc();
	completion = new rc();
	settled = !1;
	accepted = !1;
	closed = !1;
	connectedRelays = [];
	pool = null;
	negotiatedPool = null;
	handshakeSubscription = null;
	handshakeTimer = null;
	signers = /* @__PURE__ */ new Set();
	stopRetryDelay = null;
	ended = new AbortController();
	constructor(e) {
		this.options = e, this.logger = e.logger, this.connectionUri = this.createUri(e.relays);
	}
	start() {
		this.offer();
		let e = () => this.connectionUri;
		return {
			get connectionUri() {
				return e();
			},
			ready: this.ready.promise,
			handshakeStarted: this.handshakeStarted.promise,
			completion: this.completion.promise,
			cancel: async () => {
				this.settled || await this.fail($());
			}
		};
	}
	createUri(e) {
		return function(e) {
			let t = new URLSearchParams();
			return e.relays.forEach((e) => {
				t.append("relay", e);
			}), t.append("secret", e.secret), e.perms && e.perms.length > 0 && t.append("perms", e.perms.join(",")), e.name && t.append("name", e.name), e.url && t.append("url", e.url), e.image && t.append("image", e.image), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
		}({
			clientPubkey: this.clientPubkey,
			relays: e,
			secret: this.sharedSecret,
			perms: [...this.options.permissions],
			...this.options.clientMetadata
		});
	}
	async fail(e) {
		this.settled = !0, await this.close(), this.ready.reject(e), this.handshakeStarted.reject(e), this.completion.reject(e);
	}
	async failWithTimeout() {
		this.settled || this.accepted || await this.fail(new C("nostrconnect_timeout", i.nostrConnectTimeout));
	}
	async close() {
		if (!this.closed) {
			this.closed = !0, this.stopHandshakeTimer(), this.handshakeSubscription?.close(), this.handshakeSubscription = null, this.negotiatedPool?.destroy(), this.negotiatedPool = null, this.stopRetryDelay?.(), this.ended.abort();
			for (let e of [...this.signers]) await this.closeSigner(e);
			this.pool?.destroy(), this.pool = null;
		}
	}
	stopHandshakeTimer() {
		this.handshakeTimer !== null && clearTimeout(this.handshakeTimer), this.handshakeTimer = null;
	}
	ensureActive() {
		if (this.settled) throw $();
	}
	async offer() {
		try {
			let { pool: e, connectedRelays: t } = await G(this.options.transport, this.options.relays, no, c);
			if (this.settled) {
				e.destroy();
				return;
			}
			this.pool = e, this.connectedRelays = [...t], this.connectionUri = this.createUri(this.connectedRelays);
			let n = Date.now();
			this.handshakeSubscription = e.subscribe(this.connectedRelays, {
				kinds: [ue.NostrConnect],
				"#p": [this.clientPubkey],
				limit: 0
			}, {
				oneose: () => {
					this.logger.debug("[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response");
				},
				onevent: (e) => this.onAnswer(e, n),
				onclose: async () => {
					this.logger.debug("[NIP-46] handshake subscription closed", { stage: "closed" }), await this.failWithTimeout();
				},
				maxWait: this.options.timeoutMs
			}), !this.settled && !this.accepted && (this.handshakeTimer = setTimeout(() => {
				this.failWithTimeout();
			}, this.options.timeoutMs)), this.ready.resolve();
		} catch (e) {
			this.settled || await this.fail(e);
		}
	}
	isHandshakeAnswer(e) {
		try {
			return JSON.parse(k.decrypt(e.content, k.getConversationKey(this.clientSecretKey, e.pubkey)))?.result === this.sharedSecret;
		} catch {
			return !1;
		}
	}
	async onAnswer(e, t) {
		if (this.logger.debug("[NIP-46] handshake response received", { stage: "response-received" }), this.settled || this.accepted) {
			this.logger.debug("[NIP-46] EVENT ignored: already settled");
			return;
		}
		if (!this.isHandshakeAnswer(e)) {
			this.logger.debug("[NIP-46] handshake response rejected", {
				stage: "response-rejected",
				reason: "unexpected"
			});
			return;
		}
		this.accepted = !0, this.stopHandshakeTimer(), this.handshakeStarted.resolve();
		let n = Date.now();
		try {
			this.logger.debug("[NIP-46] handshake accepted", { stage: "accepted" }), V(this.logger, "handshake-wait", t, "success"), this.handshakeSubscription?.close(), this.handshakeSubscription = null;
			let r = await this.verify(e.pubkey);
			if (this.ensureActive(), this.options.claim && !this.options.claim(r.userPubkey)) throw $();
			await this.handOver(e.pubkey, r), V(this.logger, "post-handshake", n, "success"), this.logger.debug("[NIP-46] auth completed after identity verification"), this.completion.resolve(r.userPubkey);
		} catch (e) {
			if (this.settled) {
				await this.close();
				return;
			}
			V(this.logger, "post-handshake", n, "failure"), this.logger.debug("[NIP-46] Nostr Connect candidate verification failed"), await this.fail(e);
		}
	}
	async handOver(e, { pool: t, signer: n, userPubkey: r, relays: i, relayResolution: a }) {
		this.settled = !0;
		let o = T(this.clientSecretKey);
		await this.options.adopt({
			pool: t,
			clientSecretKeyHex: o,
			userPubkey: r,
			bunkerSigner: n,
			signerAdapter: X(n, r, this.logger, this.options.approvals)
		}, {
			clientSecretKeyHex: o,
			remoteSignerPubkey: e,
			relays: i,
			userPubkey: r,
			relayResolution: a
		}), this.signers.delete(n);
	}
	async verify(e) {
		let { pool: t, connectedRelays: n } = this;
		if (!t) throw new C("handshake_pool_unavailable", i.handshakePoolUnavailable);
		let r = await this.askUntilAnswered(e, n, t, { retrying: "[NIP-46] get_public_key readiness timed out; retrying on initial ready relay" }), { kind: a, finalRelays: o, sessionRelayResolution: s } = await co(this.logger, r.signer, n);
		this.ensureActive();
		let c = [...o];
		if (a === "signer-negotiated") {
			let n = await this.verifyNegotiatedRelays(e, r.userPubkey, c);
			return await this.closeSigner(r.signer), t.destroy(), this.ensureActive(), {
				...n,
				relays: c,
				relayResolution: s
			};
		}
		return a === "client-initial-unconfirmed" ? (this.logger.debug("[NIP-46] switch_relays timed out; verifying signer on initial ready relay"), await this.closeSigner(r.signer), this.ensureActive(), {
			pool: t,
			signer: await this.verifyAgain(e, r.userPubkey, c, t),
			userPubkey: r.userPubkey,
			relays: c,
			relayResolution: s
		}) : {
			...r,
			pool: t,
			relays: c,
			relayResolution: s
		};
	}
	openSigner(e, t, n) {
		let r = function(e, t, n, r, i, a) {
			return Z(e, {
				pubkey: t,
				relays: n,
				secret: r
			}, i, a);
		}(this.clientSecretKey, e, t, this.sharedSecret, n, this.options.approvals && {
			...this.options.approvals,
			signal: this.ended.signal
		});
		return this.signers.add(r.signer), r;
	}
	async closeSigner(e) {
		this.signers.delete(e) && await Q(e);
	}
	async askUntilAnswered(e, t, n, { retrying: i, onFailure: a }) {
		let o = Date.now() + sc;
		for (;;) {
			this.ensureActive();
			let { signer: s, authChallenge: c } = this.openSigner(e, t, n);
			try {
				let e = await tc(this.logger, s, c, d);
				return this.ensureActive(), {
					signer: s,
					userPubkey: e
				};
			} catch (e) {
				this.settled || a?.(), await this.closeSigner(s), this.ensureActive();
				let t = Date.now() + r + d > o;
				if (!nc(e) || t) throw e;
				this.logger.debug(i), await this.waitToRetry();
			}
		}
	}
	waitToRetry() {
		return new Promise((e, t) => {
			let n = setTimeout(() => {
				this.stopRetryDelay = null, e();
			}, r);
			this.stopRetryDelay = () => {
				this.stopRetryDelay = null, clearTimeout(n), t($());
			};
		});
	}
	async verifyNegotiatedRelays(e, t, n) {
		let r;
		try {
			({pool: r} = await G(this.options.transport, n, ro));
		} catch (e) {
			throw this.ensureActive(), n.some((e) => b(e)) ? new C("final_local_relay_unreachable", i.finalLocalRelayUnreachable) : e;
		}
		if (this.settled) throw r.destroy(), $();
		this.negotiatedPool = r;
		let a = () => {
			this.logger.warn("[NIP-46] negotiated final relay verification failed", { reason: "relay-negotiation-invalid" });
		};
		try {
			let { signer: i, userPubkey: o } = await this.askUntilAnswered(e, n, r, {
				retrying: "[NIP-46] negotiated final relay readiness timed out; retrying",
				onFailure: a
			});
			if (o === t) return this.pool = r, this.negotiatedPool = null, {
				pool: r,
				signer: i,
				userPubkey: o
			};
			this.logger.warn("[NIP-46] negotiated final relay identity mismatch", { reason: "identity-mismatch" }), a(), await this.closeSigner(i);
		} catch (e) {
			if (e instanceof C && e.code === "auth_challenge") throw this.ensureActive(), r.destroy(), e;
		}
		throw this.ensureActive(), r.destroy(), new C("final_relay_verification_failed", i.finalRelayVerificationFailed);
	}
	async verifyAgain(e, t, n, r) {
		let { signer: a, authChallenge: o } = this.openSigner(e, n, r), s = await tc(this.logger, a, o);
		if (this.ensureActive(), s !== t) throw new C("final_relay_verification_failed", i.finalRelayVerificationFailed);
		return a;
	}
}, ac = class {
	pool = null;
	signer = null;
	release() {
		this.pool = null, this.signer = null;
	}
	async close() {
		let { signer: e } = this;
		this.signer = null, await Q(e), this.pool?.destroy(), this.pool = null;
	}
}, oc = 12e4, n = class {
	clientMetadata;
	clientKeyProtection;
	storageKeys;
	logger;
	approvals;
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
	relaysAsked = !1;
	saving = Promise.resolve();
	changesStarted = 0;
	lastChange = 0;
	constructor(e) {
		this.clientMetadata = e.clientMetadata, this.clientKeyProtection = e.clientKeyProtection, this.storageKeys = e.storageKeys, this.logger = e.logger ?? globalThis.console, this.approvals = e.onApprovalNeeded && {
			onApprovalNeeded: e.onApprovalNeeded,
			logger: this.logger
		}, this.transport = {
			logger: this.logger,
			pools: /* @__PURE__ */ new Set()
		}, this.permissions = O(e.permissions), this.perms = this.permissions.join(",");
	}
	renewConnection() {
		for (let e of this.transport.pools) e.renew();
	}
	adoptRuntime(e, t) {
		this.pool = e.pool, this.clientSecretKeyHex = e.clientSecretKeyHex, this.userPubkey = e.userPubkey, this.bunkerSigner = e.bunkerSigner, this.signerAdapter = e.signerAdapter;
		let { signerAdapter: n } = e;
		e.pool.handOver({
			isWaiting: () => n.hasPendingRequests,
			onReconnect: () => n.limitPendingRequests(oc),
			onGivenUp: () => n.failPendingRequests()
		}), this.sessionEpoch += 1, this.setCurrentSession(t);
	}
	setCurrentSession(e) {
		this.currentSession = e ? {
			clientSecretKeyHex: e.clientSecretKeyHex,
			remoteSignerPubkey: e.remoteSignerPubkey,
			relays: [...e.relays],
			userPubkey: e.userPubkey,
			relayResolution: _(e.relayResolution)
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
		return S(e, this.storageKeys, t, n, this.clientKeyProtection, this.logger);
	}
	updateSavedSession(e) {
		let t = this.persistenceBinding;
		if (!(!t || t.pubkeyHex !== void 0 && t.pubkeyHex !== e.userPubkey)) try {
			this.writeSessionSnapshot(t.storage, t.pubkeyHex, e);
		} catch {
			this.logger.warn("[NIP-46] session update failed", { reason: "unexpected" });
		}
	}
	async closeRuntimeResources() {
		let e = this.snapshotRuntime();
		this.detachRuntimeIfCurrent(e), await Promise.all([this.closeRuntimeSnapshot(e), ...Array.from(this.retiredRuntimeClosers, (e) => e())]);
	}
	replaceRuntime(e, t, n, r) {
		this.lastChange = Math.max(this.lastChange, n), this.operationPromise = null, this.relaysAsked = !1;
		let i = this.persistenceBinding?.pubkeyHex;
		(r || i !== void 0 && i !== t.userPubkey) && (this.persistenceBinding = null);
		let a = this.closeRuntimeResources();
		return this.adoptRuntime(e, t), a;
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
	async retireRuntimeSnapshot(e, t) {
		let { signerAdapter: n } = e, r = t ? n?.handOver(t) : n?.retire();
		if (!n?.hasPendingRequests) {
			await this.closeRuntimeSnapshot(e);
			return;
		}
		let i = null, a, o = () => i ||= (clearTimeout(a), this.retiredRuntimeClosers.delete(o), this.closeRuntimeSnapshot(e));
		this.retiredRuntimeClosers.add(o), a = setTimeout(() => {
			o().catch(() => {
				this.logger.warn("[NIP-46] retired runtime cleanup failed");
			});
		}, t ? ee : v), r?.then(o).catch(() => {
			this.logger.warn("[NIP-46] retired runtime cleanup failed");
		});
	}
	isCurrentSession(e, t = e.userPubkey) {
		return this.currentSession !== null && t === e.userPubkey && this.currentSession.userPubkey === e.userPubkey && this.currentSession.remoteSignerPubkey === e.remoteSignerPubkey && this.currentSession.clientSecretKeyHex === e.clientSecretKeyHex;
	}
	getRuntimeSignerForSession(e) {
		return !this.currentSession || this.currentSession.userPubkey !== e || this.userPubkey !== e || !this.bunkerSigner || !this.signerAdapter ? null : this.signerAdapter;
	}
	async verifySavedSession(e, t) {
		let { clientSecretKeyHex: n, remoteSignerPubkey: r, userPubkey: i } = e, a = p(n), o = f(e.relays), { pool: s } = await G(this.transport, o);
		t.pool = s;
		let { signer: c, authChallenge: l } = Z(a, {
			pubkey: r,
			relays: o,
			secret: null
		}, s);
		if (t.signer = c, await us(this.logger, c, l, r, this.clientMetadata, this.perms) !== i) throw new C("identity_mismatch", as);
		return {
			pool: s,
			clientSecretKeyHex: n,
			userPubkey: i,
			bunkerSigner: c,
			signerAdapter: X(c, i, this.logger, this.approvals),
			relays: o
		};
	}
	async rebuildConnection() {
		if (!this.currentSession) return !1;
		let e = {
			...this.currentSession,
			relays: [...this.currentSession.relays]
		}, t = this.snapshotRuntime(), n = this.persistenceBinding ? { ...this.persistenceBinding } : null, r = this.sessionEpoch, i = new ac(), a = Date.now(), o = async () => {
			if (await i.close(), r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t)) return !1;
			let n = this.detachRuntimeIfCurrent(t);
			return n && await this.closeRuntimeSnapshot(n), !1;
		};
		try {
			let s = await this.verifySavedSession(e, i), c = {
				...e,
				relays: s.relays
			};
			return r !== this.sessionEpoch || !this.isCurrentSessionSnapshot(e) || !this.isCurrentRuntime(t) || !this.isCurrentPersistenceBinding(n) ? await o() : (this.updateSavedSession(c), this.adoptRuntime(s, c), i.release(), this.askForRelays(), await this.retireRuntimeSnapshot(t), V(this.logger, "rebuild", a, "success"), this.logger.debug("[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt"), !0);
		} catch (t) {
			return V(this.logger, "rebuild", a, "failure"), await o(), this.logger.warn("[NIP-46] rebuildConnection candidate verification failed"), t instanceof Error && t.message === as && r === this.sessionEpoch && this.isCurrentSessionSnapshot(e) && this.notifyIdentityMismatch(e.userPubkey), !1;
		}
	}
	askForRelays() {
		this.relaysAsked || (this.relaysAsked = !0, this.moveToSignerRelays().catch(() => {
			this.logger.debug("[NIP-46] the relays stay as they are");
		}));
	}
	async moveToSignerRelays() {
		let e = this.snapshotRuntime(), t = this.currentSession, n = this.sessionEpoch;
		if (!e.bunkerSigner || !t) return;
		let { kind: r, finalRelays: i, sessionRelayResolution: a } = await co(this.logger, e.bunkerSigner, t.relays), o = i.length === t.relays.length && i.every((e) => t.relays.includes(e));
		if (r !== "signer-negotiated" || o || n !== this.sessionEpoch) return;
		let { pool: s } = await G(this.transport, i, ro), c = null, l = !1;
		try {
			if (n !== this.sessionEpoch) return;
			let r = Z(p(t.clientSecretKeyHex), {
				pubkey: t.remoteSignerPubkey,
				relays: i,
				secret: null
			}, s);
			c = r.signer;
			let o = await Y(this.logger, c, r.authChallenge);
			if (await this.saving, o !== t.userPubkey || n !== this.sessionEpoch || this.operationPromise) return;
			let u = X(c, o, this.logger, this.approvals), d = {
				...t,
				relays: i,
				relayResolution: a
			};
			this.updateSavedSession(d), this.adoptRuntime({
				pool: s,
				clientSecretKeyHex: t.clientSecretKeyHex,
				userPubkey: o,
				bunkerSigner: c,
				signerAdapter: u
			}, d), l = !0, this.logger.debug("[NIP-46] moved to the relays of the remote signer"), await this.retireRuntimeSnapshot(e, u);
		} finally {
			l || (await Q(c), s.destroy());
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
	async connect(e, t = 3e4, { claim: n, signal: r } = {}) {
		this.logger.debug("[NIP-46] bunker connect parsing", { stage: "start" });
		let a = e.startsWith("bunker://") ? await ir(e) : null;
		if (!a) throw new C("invalid_bunker_url", i.invalidBunkerUrl);
		if (this.logger.debug("[NIP-46] bunker connect input parsed", {
			stage: "parsed",
			relays: a.relays.length
		}), a.relays.length === 0) throw new C("bunker_url_no_relays", i.bunkerUrlNoRelays);
		let o = ++this.changesStarted, c = Date.now(), l = new ac();
		try {
			let e = f(a.relays), { pool: u } = await G(this.transport, e);
			l.pool = u;
			let d = {
				...a,
				relays: e
			}, O = s(), m = T(O), { signer: h, authChallenge: g } = Z(O, d, u, this.approvals && {
				...this.approvals,
				signal: r
			});
			l.signer = h;
			let _ = d.secret || "", v = _.includes(" ") ? _.replace(/ /g, "+") : _, y = (v === _ ? [_] : [_, v]).flatMap((e) => [
				[
					d.pubkey,
					e,
					this.perms,
					JSON.stringify(this.clientMetadata)
				],
				[
					d.pubkey,
					e,
					this.perms
				],
				[d.pubkey, e]
			]), b = null, x = null;
			for (let e of y) {
				let n = !1;
				try {
					await J(h, g, t, i.bunkerNoResponse, (t) => t(() => h.sendRequest("connect", e))), n = !0;
					try {
						x = await ss(this.logger, h, g), b = null;
					} catch (e) {
						if (ne(e) && (this.permissions.includes("sign_event:1") || this.permissions.includes("sign_event"))) {
							let e = await J(h, g, t, i.signEventFallbackTimeout, (e) => e(() => h.signEvent({
								kind: 1,
								content: "",
								tags: [],
								created_at: Math.floor(Date.now() / 1e3)
							})));
							if (!os(e.pubkey)) throw new C("identity_invalid", is);
							x = e.pubkey, b = null;
						} else b = e;
					}
					break;
				} catch (e) {
					if (b = e, n || e instanceof C && (e.code === "timeout" || e.code === "auth_challenge")) break;
				}
			}
			if (b || !x) throw b ?? new C("user_pubkey_unresolved", i.userPubkeyUnresolved);
			let S = X(h, x, this.logger, this.approvals);
			if (n && !n(x)) throw new C("cancelled", i.nostrConnectCancelled);
			let ee = this.replaceRuntime({
				pool: u,
				clientSecretKeyHex: m,
				userPubkey: x,
				bunkerSigner: h,
				signerAdapter: S
			}, {
				clientSecretKeyHex: m,
				remoteSignerPubkey: d.pubkey,
				relays: [...e],
				userPubkey: x
			}, o, !0);
			return l.release(), this.askForRelays(), await ee, V(this.logger, "bunker-connect", c, "success"), x;
		} catch (e) {
			throw V(this.logger, "bunker-connect", c, "failure"), await l.close(), e;
		}
	}
	async startNostrConnect(e, t = rt, { claim: n } = {}) {
		let r = f(e);
		if (r.length === 0) throw new C("nostrconnect_relay_required", i.nostrConnectRelayRequired);
		let a = ++this.changesStarted;
		return function(e) {
			return new ic(e).start();
		}({
			relays: r,
			timeoutMs: t,
			transport: this.transport,
			logger: this.logger,
			clientMetadata: this.clientMetadata,
			permissions: this.permissions,
			approvals: this.approvals,
			claim: n,
			adopt: (e, t) => {
				let n = this.replaceRuntime(e, t, a, !0);
				return this.relaysAsked = !0, n;
			}
		});
	}
	async reconnect(e) {
		let t = ++this.changesStarted, n = {
			...e,
			relays: [...e.relays]
		}, r = new ac(), a = Date.now();
		try {
			let e = await this.verifySavedSession(n, r), o = {
				...n,
				relays: e.relays
			};
			if (this.lastChange > t) throw new C("cancelled", i.nostrConnectCancelled);
			let s = this.replaceRuntime(e, o, t, !1);
			return r.release(), this.askForRelays(), await s, V(this.logger, "reconnect", a, "success"), this.logger.debug("[NIP-46] reconnect: session restored after live identity verification"), n.userPubkey;
		} catch (e) {
			throw V(this.logger, "reconnect", a, "failure"), await r.close(), e;
		}
	}
	async restoreSessionInBackground(e, t, { claim: n } = {}) {
		let r = f(e.relays);
		if (r.length === 0) throw ei("no reachable relays");
		if (n && !n(e.userPubkey)) throw new C("cancelled", i.nostrConnectCancelled);
		this.lastChange = ++this.changesStarted, this.operationPromise = null, this.sessionEpoch += 1;
		let a = this.closeRuntimeResources();
		return this.setCurrentSession({
			...e,
			relays: r
		}), this.relaysAsked = !1, this.persistenceBinding = t ? { ...t } : null, this.runOperation(() => this.rebuildConnection()).catch(() => {
			this.logger.warn("[NIP-46] background session restore failed", { reason: "unexpected" });
		}), await a, e.userPubkey;
	}
	async disconnect() {
		this.lastChange = ++this.changesStarted, this.operationPromise = null, this.sessionEpoch += 1, this.setCurrentSession(null), this.persistenceBinding = null, await this.closeRuntimeResources();
	}
	async sendLogout(e) {
		let t = null, n = null;
		try {
			let r = f(e.relays);
			({pool: t} = await G(this.transport, r)), n = Z(p(e.clientSecretKeyHex), {
				pubkey: e.remoteSignerPubkey,
				relays: r,
				secret: null
			}, t).signer, await cr(n.sendRequest("logout", []), y, "Timed out waiting for logout response"), this.logger.debug("[NIP-46] logout answered");
		} catch {
			this.logger.debug("[NIP-46] logout not answered");
		} finally {
			await Q(n), t?.destroy();
		}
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
		if (this.currentSession || this.updateCurrentSessionFromRuntime(), this.currentSession && t !== void 0 && t !== this.currentSession.userPubkey) return this.logger.warn("[NIP-46] session of another account not saved", { reason: "identity-mismatch" }), Promise.resolve();
		if (this.bindSessionPersistence(e, t), !this.currentSession) return Promise.resolve();
		let n = this.writeSessionSnapshot(e, t, this.currentSession);
		return this.clientKeyProtection ? (this.saving = new Promise((e) => {
			let t = setTimeout(e, o);
			n.then(() => {
				clearTimeout(t), e();
			});
		}), this.saving) : n;
	}
};
export { n as Nip46Runtime };

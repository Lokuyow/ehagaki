import { bt as e, gt as t, it as n, vt as r } from "./index-client-CqCiFHFs.js";
import { o as i, r as a, u as o } from "./nostrUtils-DRxQpqWo.js";
import { d as s, o as c } from "./relayUrls-DfifcTUQ.js";
import { a as l, d as u, i as d } from "./permissions-D4FS574d.js";
function f(e) {
	return [...e.normalize("NFKC")].length >= 8;
}
var p = class extends Error {
	code;
	constructor(e) {
		super(e), this.code = e, this.name = "Nip49Error";
	}
};
function m(e) {
	return e === "wrong-password" || e === "invalid-ncryptsec" || e === "cost-too-high" || e === "codec-failed";
}
var h = "ncryptsec1", g = "qpzry9x8gf2tvdw0s3jn54khce6mua7l", _ = 91, v = 146, y = 162, b = 42, x = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function S(e) {
	let t = 1;
	for (let n of e) {
		let e = t >> 25;
		t = (t & 33554431) << 5 ^ n, x.forEach((n, r) => {
			e >> r & 1 && (t ^= n);
		});
	}
	return t;
}
function C(e, t) {
	return S([
		...[...e].map((e) => e.charCodeAt(0) >> 5),
		0,
		...[...e].map((e) => e.charCodeAt(0) & 31),
		...t
	]) === 1;
}
function w(e) {
	return typeof e == "string" && e.trim().toLowerCase().startsWith(h);
}
function T(e) {
	let t = e.trim(), n = t.toLowerCase();
	if (t !== n && t !== t.toUpperCase() || n.length !== y || !n.startsWith(h)) return null;
	let r = [];
	for (let e of n.slice(10)) {
		let t = g.indexOf(e);
		if (t < 0) return null;
		r.push(t);
	}
	if (!C(h.slice(0, -1), r)) return null;
	let i = [], a = 0, o = 0;
	for (let e of r.slice(0, v)) a = a << 5 | e, o += 5, o >= 8 && (o -= 8, i.push(a >> o & 255)), a &= (1 << o) - 1;
	return i.length !== _ || i[0] !== 2 ? null : {
		logN: i[1],
		keySecurityByte: i[b]
	};
}
async function E(e, t, n, r = 18) {
	let i = T(t);
	if (!i) throw new p("invalid-ncryptsec");
	if (i.logN > r) throw new p("cost-too-high");
	try {
		return await e.decrypt(t.trim(), n);
	} catch (e) {
		throw e instanceof p ? e : new p("codec-failed");
	}
}
function D() {
	let e = () => import("./nip49-CXCaJUa0.js").catch(() => {
		throw new p("codec-failed");
	});
	return {
		async encrypt(t, n, r) {
			let { encrypt: i } = await e();
			try {
				return i(t, n, r.logN, r.keySecurityByte);
			} catch {
				throw new p("codec-failed");
			}
		},
		async decrypt(t, n) {
			if (!T(t)) throw new p("invalid-ncryptsec");
			let { decrypt: r } = await e();
			try {
				return r(t.trim(), n);
			} catch (e) {
				throw e instanceof RangeError ? new p("codec-failed") : new p("wrong-password");
			}
		}
	};
}
var O = class {
	static isValidNsec(e) {
		return i(e);
	}
	static derivePublicKey(e) {
		return a(e);
	}
	static pubkeyToNpub(e) {
		try {
			return e ? o(e) : "";
		} catch (e) {
			return console.error("pubkeyからnpubへの変換エラー:", e), "";
		}
	}
}, k = class {
	localStorage;
	console;
	secretKeyStore;
	constructor(e, t, n) {
		this.localStorage = e, this.console = t, this.secretKeyStore = n;
	}
	saveToStorage(e, t) {
		if (!e?.trim()) return {
			success: !1,
			error: {
				type: "validation",
				message: "Key cannot be empty"
			}
		};
		try {
			let n = e.trim();
			return this.localStorage.setItem(s(t), n), this.secretKeyStore.set(n), { success: !0 };
		} catch (e) {
			let t = {
				type: "storage",
				message: "鍵の保存に失敗しました",
				originalError: e
			};
			return this.console.error("鍵の保存に失敗:", e), {
				success: !1,
				error: t
			};
		}
	}
	loadFromStorage(e) {
		if (!e) {
			let e = this.secretKeyStore.value;
			if (e) return e;
		}
		try {
			let t = this.localStorage.getItem(s(e));
			return !t || w(t) ? null : (this.secretKeyStore.set(t), t);
		} catch (e) {
			return this.console.error("鍵の読み込みに失敗:", e), null;
		}
	}
	readStoredKey(e) {
		try {
			let t = this.localStorage.getItem(s(e));
			return t ? w(t) ? {
				status: "encrypted",
				ncryptsec: t
			} : {
				status: "found",
				secretKey: t
			} : { status: "missing" };
		} catch {
			return { status: "error" };
		}
	}
	writeStoredKeyForMigration(e, t) {
		try {
			return this.localStorage.setItem(s(e), t), this.localStorage.getItem(s(e)) === t ? { status: "saved" } : { status: "error" };
		} catch {
			return { status: "error" };
		}
	}
	removeStoredKeyForMigration(e) {
		try {
			let t = s(e);
			return this.localStorage.removeItem(t), this.localStorage.getItem(t) === null ? { status: "removed" } : { status: "error" };
		} catch {
			return { status: "error" };
		}
	}
	setCurrentSecretKey(e) {
		this.secretKeyStore.set(e);
	}
	getFromStore() {
		return this.secretKeyStore.value;
	}
	hasStoredKey(e) {
		try {
			return !!this.localStorage.getItem(s(e));
		} catch (e) {
			return this.console.error("ストレージアクセスエラー:", e), !1;
		}
	}
	removeFromStorage(e) {
		try {
			this.localStorage.removeItem(s(e));
		} catch (e) {
			this.console.error("鍵の削除に失敗:", e);
		}
	}
}, A = class {
	window;
	constructor(e) {
		this.window = e;
	}
	isWindowNostrAvailable() {
		return this.window !== void 0 && "nostr" in this.window && typeof this.window.nostr == "object" && this.window.nostr !== null && typeof this.window.nostr.getPublicKey == "function";
	}
	async getPublicKeyFromWindowNostr() {
		if (!this.isWindowNostrAvailable() || !this.window?.nostr) return {
			success: !1,
			error: {
				type: "validation",
				message: "window.nostr is not available"
			}
		};
		try {
			return {
				success: !0,
				pubkey: await this.window.nostr.getPublicKey()
			};
		} catch (e) {
			let t = {
				type: "network",
				message: "window.nostrから公開鍵の取得に失敗しました",
				originalError: e
			};
			return console.error("window.nostrから公開鍵の取得に失敗:", e), {
				success: !1,
				error: t
			};
		}
	}
}, j = class {
	deps;
	#e = e("");
	get _nsec() {
		return n(this.#e);
	}
	set _nsec(e) {
		r(this.#e, e, !0);
	}
	#t = e(t({
		hex: "",
		npub: "",
		nprofile: ""
	}));
	get _data() {
		return n(this.#t);
	}
	set _data(e) {
		r(this.#t, e, !0);
	}
	#n = e(!1);
	get _isValid() {
		return n(this.#n);
	}
	set _isValid(e) {
		r(this.#n, e, !0);
	}
	get nsec() {
		return this._nsec;
	}
	get data() {
		return this._data;
	}
	get isValid() {
		return this._isValid;
	}
	get hex() {
		return this._data.hex;
	}
	get npub() {
		return this._data.npub;
	}
	get nprofile() {
		return this._data.nprofile;
	}
	get currentIsValid() {
		return this._isValid;
	}
	get currentHex() {
		return this._data.hex;
	}
	constructor(e = {}) {
		this.deps = e;
	}
	setNsec(e) {
		let t = e?.trim() || "";
		this._nsec = t, this.updateFromNsec(t);
	}
	setDerivedNsec(e, t) {
		let n = e?.trim() || "";
		this._nsec = n, !n || !t.hex ? this._resetState() : (this._data = t, this._isValid = !0);
	}
	updateFromNsec(e) {
		if (!e || !O.isValidNsec(e)) this._resetState();
		else try {
			let t = O.derivePublicKey(e);
			t.hex ? (this._data = t, this._isValid = !0) : this._resetState();
		} catch (e) {
			console.error("Failed to derive public key from nsec:", e), this._resetState();
		}
	}
	_resetState() {
		this._data = {
			hex: "",
			npub: "",
			nprofile: ""
		}, this._isValid = !1;
	}
	clear() {
		this._nsec = "", this.deps.clearAuthStateFn && this.deps.clearAuthStateFn();
	}
}, M = class {
	storage;
	externalAuth;
	unlockedKeys = /* @__PURE__ */ new Map();
	constructor(e) {
		let { localStorage: t } = e, n = e.console || (typeof window < "u" ? window.console : {}), r = e.secretKeyStore || {
			value: null,
			set: () => {}
		}, i = e.window || (typeof window < "u" ? window : void 0);
		this.storage = new k(t, n, r), this.externalAuth = new A(i);
	}
	isValidNsec(e) {
		return O.isValidNsec(e);
	}
	derivePublicKey(e) {
		return O.derivePublicKey(e);
	}
	pubkeyToNpub(e) {
		return O.pubkeyToNpub(e);
	}
	saveToStorage(e, t) {
		return this.storage.saveToStorage(e, t);
	}
	loadFromStorage(e) {
		return this.storage.loadFromStorage(e);
	}
	readStoredKey(e) {
		return this.storage.readStoredKey(e);
	}
	writeStoredKeyForMigration(e, t) {
		return this.storage.writeStoredKeyForMigration(e, t);
	}
	removeStoredKeyForMigration(e) {
		return this.storage.removeStoredKeyForMigration(e);
	}
	setCurrentSecretKey(e) {
		this.storage.setCurrentSecretKey(e);
	}
	getFromStore() {
		return this.storage.getFromStore();
	}
	hasStoredKey(e) {
		return this.storage.hasStoredKey(e);
	}
	removeFromStorage(e) {
		return this.storage.removeFromStorage(e);
	}
	rememberUnlockedKey(e, t) {
		this.unlockedKeys.set(e, t);
	}
	getUnlockedKey(e) {
		return this.unlockedKeys.get(e) ?? null;
	}
	forgetUnlockedKey(e) {
		e === void 0 ? this.unlockedKeys.clear() : this.unlockedKeys.delete(e);
	}
	isWindowNostrAvailable() {
		return this.externalAuth.isWindowNostrAvailable();
	}
	async getPublicKeyFromWindowNostr() {
		return await this.externalAuth.getPublicKeyFromWindowNostr();
	}
	getStorage() {
		return this.storage;
	}
	getExternalAuth() {
		return this.externalAuth;
	}
}, N = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/, P = class {
	options;
	runtime = null;
	runtimePromise = null;
	disconnectEpoch = 0;
	pendingPersistenceBinding = null;
	identityMismatchHandler = void 0;
	constructor(e) {
		this.options = e;
	}
	async getOrCreateRuntime() {
		return this.runtime ? this.runtime : (this.runtimePromise ||= import("./nip46Runtime-ZGDxgBw7.js").then(({ Nip46Runtime: e }) => {
			let t = new e(this.options);
			return this.identityMismatchHandler !== void 0 && t.setIdentityMismatchHandler(this.identityMismatchHandler), this.pendingPersistenceBinding && t.bindSessionPersistence(this.pendingPersistenceBinding.storage, this.pendingPersistenceBinding.pubkeyHex), this.runtime = t, t;
		}).catch((e) => {
			throw this.runtimePromise = null, e;
		}), await this.runtimePromise);
	}
	async loadRuntimeForOperation() {
		let e = this.disconnectEpoch, t = await this.getOrCreateRuntime();
		if (e !== this.disconnectEpoch) throw Error(c.nostrConnectCancelled);
		return t;
	}
	setIdentityMismatchHandler(e) {
		this.identityMismatchHandler = e, this.runtime?.setIdentityMismatchHandler(e);
	}
	bindSessionPersistence(e, t) {
		this.pendingPersistenceBinding = {
			storage: e,
			pubkeyHex: t
		}, this.runtime?.bindSessionPersistence(e, t);
	}
	hasRecoverableSession() {
		return this.runtime?.hasRecoverableSession() ?? !1;
	}
	hasSessionFor(e) {
		return this.runtime?.hasSessionFor(e) ?? !1;
	}
	async connect(e, t = 3e4) {
		return await (await this.loadRuntimeForOperation()).connect(e, t);
	}
	async startNostrConnect(e, t = u) {
		return await (await this.loadRuntimeForOperation()).startNostrConnect(e, t);
	}
	async reconnect(e) {
		return await (await this.loadRuntimeForOperation()).reconnect(e);
	}
	async restoreSessionInBackground(e, t) {
		return await (await this.loadRuntimeForOperation()).restoreSessionInBackground(e, t);
	}
	async disconnect() {
		this.disconnectEpoch += 1, this.pendingPersistenceBinding = null, this.runtime && await this.runtime.disconnect();
	}
	isConnected() {
		return this.runtime?.isConnected() ?? !1;
	}
	async ensureConnection() {
		return this.runtime ? await this.runtime.ensureConnection() : !1;
	}
	async getSignerForSession(e) {
		return this.runtime ? await this.runtime.getSignerForSession(e) : null;
	}
	getSigner() {
		return this.runtime?.getSigner() ?? null;
	}
	getUserPubkey() {
		return this.runtime?.getUserPubkey() ?? null;
	}
	saveSession(e, t) {
		this.bindSessionPersistence(e, t), this.runtime?.saveSession(e, t);
	}
	static loadSession(e, t) {
		return l(e, t);
	}
	static clearSession(e, t) {
		d(e, t);
	}
};
export { p as a, w as c, T as d, j as i, m as l, P as n, D as o, M as r, E as s, N as t, f as u };

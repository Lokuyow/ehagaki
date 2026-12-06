var e = [
	"NOT_AUTHORIZED",
	"NO_KEY",
	"USER_REJECTED",
	"RATE_LIMITED",
	"UNKNOWN_METHOD",
	"INVALID_REQUEST",
	"INTERNAL"
];
function t(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function n(t) {
	return typeof t == "string" && e.includes(t);
}
function r(e) {
	if (!t(e) || e.type !== "nosskey:response" || typeof e.id != "string" || e.id.length === 0) return !1;
	let r = "result" in e, i = "error" in e && e.error !== void 0;
	return i && (!t(e.error) || !n(e.error.code) || typeof e.error.message != "string") ? !1 : r || i;
}
function i(e) {
	return t(e) && e.type === "nosskey:ready";
}
function a(e) {
	return !t(e) || e.type !== "nosskey:visibility" ? !1 : typeof e.visible == "boolean";
}
var o = "publickey-credentials-get; publickey-credentials-create";
function s(e, t, n, r) {
	if (n === void 0 && r === void 0) return e;
	try {
		let i = new URL(e, t);
		return i.searchParams.set("embedded", "1"), n !== void 0 && i.searchParams.set("theme", n), r !== void 0 && i.searchParams.set("lang", r), i.toString();
	} catch {
		return e;
	}
}
function c(e) {
	let t = e.window ?? globalThis.window;
	if (!t) throw Error("NosskeyIframeClient requires a Window (provide options.window).");
	let n = e.document ?? t.document;
	if (!n) throw Error("NosskeyIframeClient requires a Document (provide options.document).");
	let r = e.container ?? n.body;
	if (!r) throw Error("NosskeyIframeClient could not determine a container element.");
	let i = t.location?.href ?? "http://localhost/", a = s(e.iframeUrl, i, e.theme, e.lang);
	return {
		iframeUrl: a,
		iframeOrigin: new URL(a, i).origin,
		container: r,
		timeout: e.timeout ?? 6e4,
		window: t,
		document: n
	};
}
function l(e) {
	let t = e.crypto ?? globalThis.crypto;
	return t?.randomUUID ? t.randomUUID() : `nosskey-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
var u = class {
	#e;
	#t;
	#n = /* @__PURE__ */ new Map();
	#r;
	#i = null;
	#a = null;
	#o;
	#s = !1;
	#c = !1;
	constructor(e) {
		this.#e = c(e);
		let t = this.#e.document.createElement("iframe");
		t.src = this.#e.iframeUrl, t.setAttribute("allow", o), t.style.display = "none", t.setAttribute("aria-hidden", "true"), t.setAttribute("title", "Nosskey signing iframe"), this.#e.container.appendChild(t), this.#t = t, this.#o = new Promise((e, t) => {
			this.#i = e, this.#a = t;
		}), this.#o.catch(() => {}), this.#r = (e) => this.#u(e), this.#e.window.addEventListener("message", this.#r);
	}
	get iframe() {
		return this.#t;
	}
	ready() {
		return this.#o;
	}
	async getPublicKey() {
		let e = await this.#l({ method: "getPublicKey" });
		if (typeof e != "string") throw Error("getPublicKey: expected string result from iframe.");
		return e;
	}
	async getRelays() {
		let e = await this.#l({ method: "getRelays" });
		if (!e || typeof e != "object") throw Error("getRelays: expected object result from iframe.");
		return e;
	}
	async signEvent(e) {
		let t = await this.#l({
			method: "signEvent",
			params: { event: e }
		});
		if (!t || typeof t != "object") throw Error("signEvent: expected NostrEvent result from iframe.");
		return t;
	}
	nip44 = {
		encrypt: async (e, t) => {
			let n = await this.#l({
				method: "nip44_encrypt",
				params: {
					pubkey: e,
					plaintext: t
				}
			});
			if (typeof n != "string") throw Error("nip44.encrypt: expected string result from iframe.");
			return n;
		},
		decrypt: async (e, t) => {
			let n = await this.#l({
				method: "nip44_decrypt",
				params: {
					pubkey: e,
					ciphertext: t
				}
			});
			if (typeof n != "string") throw Error("nip44.decrypt: expected string result from iframe.");
			return n;
		}
	};
	nip04 = {
		encrypt: async (e, t) => {
			let n = await this.#l({
				method: "nip04_encrypt",
				params: {
					pubkey: e,
					plaintext: t
				}
			});
			if (typeof n != "string") throw Error("nip04.encrypt: expected string result from iframe.");
			return n;
		},
		decrypt: async (e, t) => {
			let n = await this.#l({
				method: "nip04_decrypt",
				params: {
					pubkey: e,
					ciphertext: t
				}
			});
			if (typeof n != "string") throw Error("nip04.decrypt: expected string result from iframe.");
			return n;
		}
	};
	destroy() {
		if (!this.#c) {
			this.#c = !0, this.#e.window.removeEventListener("message", this.#r);
			for (let [, e] of this.#n) clearTimeout(e.timer), e.reject(/* @__PURE__ */ Error("NosskeyIframeClient destroyed."));
			this.#n.clear(), !this.#s && this.#a && this.#a(/* @__PURE__ */ Error("NosskeyIframeClient destroyed before ready.")), this.#t.parentNode && this.#t.parentNode.removeChild(this.#t);
		}
	}
	#l(e) {
		if (this.#c) return Promise.reject(/* @__PURE__ */ Error("NosskeyIframeClient has been destroyed."));
		let t = l(this.#e.window), n = {
			type: "nosskey:request",
			id: t,
			method: e.method,
			...e.params ? { params: e.params } : {}
		};
		return new Promise((e, r) => {
			let i = setTimeout(() => {
				this.#n.delete(t), r(/* @__PURE__ */ Error(`Nosskey iframe request timed out after ${this.#e.timeout}ms.`));
			}, this.#e.timeout);
			this.#n.set(t, {
				resolve: e,
				reject: r,
				timer: i
			});
			let a = this.#t.contentWindow;
			a ? a.postMessage(n, this.#e.iframeOrigin) : (clearTimeout(i), this.#n.delete(t), r(/* @__PURE__ */ Error("Nosskey iframe is not ready to receive messages.")));
		});
	}
	#u(e) {
		if (e.source === this.#t.contentWindow && !(e.origin && e.origin !== this.#e.iframeOrigin)) {
			if (i(e.data)) {
				this.#s || (this.#s = !0, this.#i?.());
				return;
			}
			if (a(e.data)) {
				this.#d(e.data.visible);
				return;
			}
			r(e.data) && this.#f(e.data);
		}
	}
	#d(e) {
		this.#t.style.display = e ? "block" : "none", e ? this.#t.removeAttribute("aria-hidden") : this.#t.setAttribute("aria-hidden", "true");
	}
	#f(e) {
		let t = this.#n.get(e.id);
		if (t) {
			if (this.#n.delete(e.id), clearTimeout(t.timer), e.error) {
				let n = new d(e.error.code, e.error.message);
				t.reject(n);
			} else t.resolve(e.result);
		}
	}
}, d = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.name = "NosskeyIframeError", this.code = e;
	}
};
export { u as NosskeyIframeClient };

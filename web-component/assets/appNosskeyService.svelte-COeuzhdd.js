import { St as e } from "./index-client-w1jwvPgF.js";
import { Ea as t, eu as n, fu as r, nu as i, ru as a, us as o, vu as s } from "./App-BWe8HNPG.js";
var c = e({
	visible: !1,
	pending: 0,
	notice: null,
	theme: "neutral-light"
}), l = function(e = {}) {
	let { isAvailable: t = () => !0, onVisibilityChange: n, onNoticeChange: i, onStateChange: c, theme: l = "neutral-light", logger: u = globalThis.console } = e, d = e.createClient ?? function(e, t, n) {
		return async (r, i) => {
			let o = t ?? function() {
				let e = globalThis;
				return {
					isSecureContext: e.isSecureContext === !0,
					publicKeyCredential: e.PublicKeyCredential,
					credentials: e.navigator?.credentials
				};
			}();
			if (!e() || !o.isSecureContext || o.publicKeyCredential === void 0 || !o.credentials) throw new a("unavailable");
			let { NosskeyIframeClient: s } = await import("./dist-B9svRUAf.js");
			return new s({
				container: r,
				theme: i,
				iframeUrl: n
			});
		};
	}(t, e.environment, function(e) {
		let t;
		try {
			t = new URL(e);
		} catch {
			throw TypeError("createNosskeyService: iframeUrl must be an absolute URL");
		}
		let n = t.protocol === "http:" && s(t.hostname);
		if (t.protocol !== "https:" && !n) throw TypeError("createNosskeyService: iframeUrl must use https: (or http: on localhost)");
		if (t.username || t.password) throw TypeError("createNosskeyService: iframeUrl must not contain a user name or password");
		return e;
	}(e.iframeUrl || "https://nosskey.app/#/iframe")), f = {
		visible: !1,
		pending: 0,
		notice: null,
		theme: typeof l == "function" ? "neutral-light" : l
	};
	function p(e) {
		Object.keys(e).some((t) => e[t] !== f[t]) && (f = {
			...f,
			...e
		}, c?.({ ...f }));
	}
	let m, h, g, _, v = Promise.resolve(), y, b = 0, x = /* @__PURE__ */ new Set();
	function S(e) {
		p({ visible: e }), n?.(e);
	}
	function C(e) {
		p({ notice: e }), i?.(e);
	}
	function w() {
		b++, _?.disconnect(), _ = void 0;
		let e = g;
		g = void 0, h = void 0, S(!1), y?.(), e?.destroy();
	}
	async function T(e) {
		let t = m;
		if (!t) throw new a("unavailable");
		let n = typeof l == "function" ? l() : l;
		p({ theme: n });
		let r = await d(t, n);
		if (m !== t || e !== b) throw r.destroy(), new a("cancelled");
		g = r;
		let i = () => {
			g === r && (S(r.iframe.style.display !== "none"), f.visible || y?.());
		}, o = new MutationObserver(i);
		_ = o, o.observe(r.iframe, {
			attributes: !0,
			attributeFilter: ["style"]
		}), i();
		let s;
		try {
			return await Promise.race([r.ready(), new Promise((e, t) => {
				s = setTimeout(() => t(new a("ready_timeout")), 15e3);
			})]), r;
		} catch (e) {
			throw o.disconnect(), g === r && (g = void 0, _ = void 0, S(!1), r.destroy()), e;
		} finally {
			clearTimeout(s);
		}
	}
	function E(e, t) {
		let n = function(e, t, n) {
			if (t instanceof a) return t;
			let r = {
				NO_KEY: "no_key",
				USER_REJECTED: "declined",
				RATE_LIMITED: "rate_limited"
			};
			if (t instanceof Error && "code" in t) {
				let i = t.code;
				if (typeof i == "string" && Object.hasOwn(r, i)) return new a(r[i]);
				switch (i) {
					case "NOT_AUTHORIZED":
					case "INVALID_REQUEST":
					case "UNKNOWN_METHOD":
						e.warn("nosskey_iframe_request_failed", { code: i });
						break;
					case "INTERNAL": {
						let r = "connection";
						return n && n !== "getPublicKey" && (r = n === "signEvent" ? "signing_failed" : "cipher_failed", t.message === "WebAuthn is not supported on sites with TLS certificate errors." ? r = "passkey_connection_security" : t.message === "PRF secret not available" ? r = "passkey_prf_unavailable" : (t.message === "Authentication failed" || t.message.startsWith("The operation either timed out or was not allowed.")) && (r = "passkey_failed")), e.warn("nosskey_iframe_request_failed", {
							code: i,
							reason: r
						}), new a(r);
					}
				}
				return new a("connection");
			}
			return t instanceof Error && t.message.startsWith("Nosskey iframe request timed out") ? new a("timeout") : new a("connection");
		}(u, e, t);
		return n.code !== "cancelled" && C(n.code), n;
	}
	function D(e, t, n) {
		p({ pending: f.pending + 1 });
		let r = b, i = () => r === b && t(), o = () => {
			if (!i()) throw new a("cancelled");
		}, s = v.then(async () => {
			o(), C(null);
			let e = await function() {
				if (!h) {
					let e = T(b).catch((t) => {
						throw h === e && (h = void 0), t;
					});
					h = e;
				}
				return h;
			}();
			o();
			let t = await n(e);
			return o(), t;
		}).catch((t) => {
			throw i() ? E(t, e) : new a("cancelled");
		}).finally(() => {
			p({ pending: f.pending - 1 });
		}), c = () => {
			if (g?.iframe.style.display !== "none" && g) return new Promise((e) => {
				y = () => {
					y = void 0, e();
				};
			});
		};
		return v = s.then(c, c), s;
	}
	function O(e) {
		if (!e.nip44) throw new a("cipher_failed");
		return e.nip44;
	}
	return {
		get state() {
			return f;
		},
		attach: function(e) {
			m = e;
			for (let e of x) e();
			return x.clear(), () => {
				m === e && (m = void 0, w());
			};
		},
		waitForAttach: function(e = 5e3) {
			return m ? Promise.resolve() : new Promise((t, n) => {
				let r = () => {
					clearTimeout(i), x.delete(r), t();
				}, i = setTimeout(() => {
					x.delete(r), n(new a("unavailable"));
				}, e);
				x.add(r);
			});
		},
		dismissApproval: w,
		readPublicKey: function(e, t) {
			return D("getPublicKey", e, async (e) => {
				let n = await e.getPublicKey();
				if (!r(n)) throw new a("invalid_result");
				if (t && n !== t) throw new a("identity_mismatch");
				return n;
			});
		},
		signer: function(e, t) {
			return {
				getPublicKey: async () => e,
				signEvent: (n) => D("signEvent", t, async (t) => {
					let i = {
						kind: n.kind,
						created_at: n.created_at,
						content: n.content,
						tags: n.tags.map((e) => [...e])
					}, s = await t.signEvent(i), c;
					try {
						if (!r(s?.pubkey)) throw new a("invalid_result");
						c = o(i, s, s.pubkey);
					} catch {
						throw new a("invalid_result");
					}
					if (c.pubkey !== e) throw new a("identity_mismatch");
					return c;
				}),
				nip44: {
					encrypt: (e, n) => D("nip44Encrypt", t, (t) => O(t).encrypt(e, n)),
					decrypt: (e, n) => D("nip44Decrypt", t, (t) => O(t).decrypt(e, n))
				}
			};
		},
		report: E,
		clearNotice: () => {
			C(null);
		}
	};
}({
	isAvailable: n,
	theme: () => document.documentElement.classList.contains("dark") ? "neutral-dark" : "neutral-light",
	environment: {
		isSecureContext: window.isSecureContext,
		publicKeyCredential: typeof PublicKeyCredential > "u" ? void 0 : PublicKeyCredential,
		credentials: navigator.credentials
	},
	onStateChange: (e) => {
		Object.assign(c, e);
	},
	onVisibilityChange: (e) => {
		t.active = e, i({ visible: e });
	},
	onNoticeChange: (e) => {
		i({ notice: e });
	}
});
export { l as nosskey, c as t };

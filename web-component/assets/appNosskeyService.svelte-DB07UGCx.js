import { _t as e } from "./index-client-B10c4WQM.js";
import { Kl as t, Wl as n, as as r, ql as i, su as a, tu as o, ya as s } from "./App-B3jIg9zH.js";
var c = 15e3, l = "Nosskey iframe request timed out";
function u(e, t, n) {
	if (t instanceof i) return t;
	let r = {
		NO_KEY: "no_key",
		USER_REJECTED: "declined",
		RATE_LIMITED: "rate_limited"
	};
	if (t instanceof Error && "code" in t) {
		let a = t.code;
		if (typeof a == "string" && Object.hasOwn(r, a)) return new i(r[a]);
		switch (a) {
			case "NOT_AUTHORIZED":
			case "INVALID_REQUEST":
			case "UNKNOWN_METHOD":
				e.warn("nosskey_iframe_request_failed", { code: a });
				break;
			case "INTERNAL": {
				let r = "connection";
				return n === "signEvent" && (r = "signing_failed", t.message === "WebAuthn is not supported on sites with TLS certificate errors." ? r = "passkey_connection_security" : t.message === "PRF secret not available" ? r = "passkey_prf_unavailable" : (t.message === "Authentication failed" || t.message.startsWith("The operation either timed out or was not allowed.")) && (r = "passkey_failed")), e.warn("nosskey_iframe_request_failed", {
					code: a,
					reason: r
				}), new i(r);
			}
		}
		return new i("connection");
	}
	return t instanceof Error && t.message.startsWith(l) ? new i("timeout") : new i("connection");
}
function d(e) {
	let t;
	try {
		t = new URL(e);
	} catch {
		throw TypeError("createNosskeyService: iframeUrl must be an absolute URL");
	}
	let n = t.protocol === "http:" && a(t.hostname);
	if (t.protocol !== "https:" && !n) throw TypeError("createNosskeyService: iframeUrl must use https: (or http: on localhost)");
	if (t.username || t.password) throw TypeError("createNosskeyService: iframeUrl must not contain a user name or password");
	return e;
}
function f(e, t, n) {
	return async (r, a) => {
		let o = t ?? function() {
			let e = globalThis;
			return {
				isSecureContext: e.isSecureContext === !0,
				publicKeyCredential: e.PublicKeyCredential,
				credentials: e.navigator?.credentials
			};
		}();
		if (!e() || !o.isSecureContext || o.publicKeyCredential === void 0 || !o.credentials) throw new i("unavailable");
		let { NosskeyIframeClient: s } = await import("./dist-BwP5gvSj.js");
		return new s({
			container: r,
			theme: a,
			iframeUrl: n
		});
	};
}
var p = e({
	visible: !1,
	pending: 0,
	notice: null,
	theme: "neutral-light"
}), m = function(e = {}) {
	let { isAvailable: t = () => !0, onVisibilityChange: n, onNoticeChange: a, onStateChange: s, theme: l = "neutral-light", logger: p = globalThis.console } = e, m = e.createClient ?? f(t, e.environment, d(e.iframeUrl || "https://nosskey.app/#/iframe")), h = {
		visible: !1,
		pending: 0,
		notice: null,
		theme: typeof l == "function" ? "neutral-light" : l
	};
	function g(e) {
		Object.keys(e).some((t) => e[t] !== h[t]) && (h = {
			...h,
			...e
		}, s?.({ ...h }));
	}
	let _, v, y, b, x = Promise.resolve(), S, C = 0, w = /* @__PURE__ */ new Set();
	function T(e) {
		g({ visible: e }), n?.(e);
	}
	function E(e) {
		g({ notice: e }), a?.(e);
	}
	function D() {
		C++, b?.disconnect(), b = void 0;
		let e = y;
		y = void 0, v = void 0, T(!1), S?.(), e?.destroy();
	}
	async function O(e) {
		let t = _;
		if (!t) throw new i("unavailable");
		let n = typeof l == "function" ? l() : l;
		g({ theme: n });
		let r = await m(t, n);
		if (_ !== t || e !== C) throw r.destroy(), new i("cancelled");
		y = r;
		let a = () => {
			y === r && (T(r.iframe.style.display !== "none"), h.visible || S?.());
		}, o = new MutationObserver(a);
		b = o, o.observe(r.iframe, {
			attributes: !0,
			attributeFilter: ["style"]
		}), a();
		let s;
		try {
			return await Promise.race([r.ready(), new Promise((e, t) => {
				s = setTimeout(() => t(new i("ready_timeout")), c);
			})]), r;
		} catch (e) {
			throw o.disconnect(), y === r && (y = void 0, b = void 0, T(!1), r.destroy()), e;
		} finally {
			clearTimeout(s);
		}
	}
	function k() {
		if (!v) {
			let e = O(C).catch((t) => {
				throw v === e && (v = void 0), t;
			});
			v = e;
		}
		return v;
	}
	function A(e, t) {
		let n = u(p, e, t);
		return n.code !== "cancelled" && E(n.code), n;
	}
	function j(e, t, n) {
		g({ pending: h.pending + 1 });
		let r = C, a = () => r === C && t(), o = () => {
			if (!a()) throw new i("cancelled");
		}, s = x.then(async () => {
			o(), E(null);
			let e = await k();
			o();
			let t = await n(e);
			return o(), t;
		}).catch((t) => {
			throw a() ? A(t, e) : new i("cancelled");
		}).finally(() => {
			g({ pending: h.pending - 1 });
		}), c = () => {
			if (y?.iframe.style.display !== "none" && y) return new Promise((e) => {
				S = () => {
					S = void 0, e();
				};
			});
		};
		return x = s.then(c, c), s;
	}
	return {
		get state() {
			return h;
		},
		attach: function(e) {
			_ = e;
			for (let e of w) e();
			return w.clear(), () => {
				_ === e && (_ = void 0, D());
			};
		},
		waitForAttach: function(e = 5e3) {
			return _ ? Promise.resolve() : new Promise((t, n) => {
				let r = () => {
					clearTimeout(a), w.delete(r), t();
				}, a = setTimeout(() => {
					w.delete(r), n(new i("unavailable"));
				}, e);
				w.add(r);
			});
		},
		dismissApproval: D,
		readPublicKey: function(e, t) {
			return j("getPublicKey", e, async (e) => {
				let n = await e.getPublicKey();
				if (!o(n)) throw new i("invalid_result");
				if (t && n !== t) throw new i("identity_mismatch");
				return n;
			});
		},
		signer: function(e, t) {
			return {
				getPublicKey: async () => e,
				signEvent: (n) => j("signEvent", t, async (t) => {
					let a = {
						kind: n.kind,
						created_at: n.created_at,
						content: n.content,
						tags: n.tags.map((e) => [...e])
					}, s = await t.signEvent(a), c;
					try {
						if (!o(s?.pubkey)) throw new i("invalid_result");
						c = r(a, s, s.pubkey);
					} catch {
						throw new i("invalid_result");
					}
					if (c.pubkey !== e) throw new i("identity_mismatch");
					return c;
				})
			};
		},
		report: A,
		clearNotice: () => {
			E(null);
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
		Object.assign(p, e);
	},
	onVisibilityChange: (e) => {
		s.active = e, t({ visible: e });
	},
	onNoticeChange: (e) => {
		t({ notice: e });
	}
});
export { m as nosskey, p as nosskeyApprovalState };

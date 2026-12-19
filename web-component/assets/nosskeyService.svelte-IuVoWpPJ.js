import { _t as e } from "./index-client-BT0G1IZp.js";
import { f as t } from "./esm-D0lnBI_d.js";
import { c as n, l as r, t as i } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { n as a } from "./signedEventResultValidator-BzoY3cr9.js";
import { t as o } from "./appModalBarrier.svelte-D6w6x7Ii.js";
var s = "https://nosskey.app/#/iframe", c = 15e3, l = "Nosskey iframe request timed out";
function u(e, t) {
	if (e instanceof r) return e;
	let n = {
		NO_KEY: "no_key",
		USER_REJECTED: "declined",
		RATE_LIMITED: "rate_limited"
	};
	if (e instanceof Error && "code" in e) {
		let i = e.code;
		if (typeof i == "string" && Object.hasOwn(n, i)) return new r(n[i]);
		switch (i) {
			case "NOT_AUTHORIZED":
			case "INVALID_REQUEST":
			case "UNKNOWN_METHOD":
				console.warn("nosskey_iframe_request_failed", { code: i });
				break;
			case "INTERNAL": {
				let n = "connection";
				return t === "signEvent" && (n = "signing_failed", e.message === "WebAuthn is not supported on sites with TLS certificate errors." ? n = "passkey_connection_security" : e.message === "PRF secret not available" ? n = "passkey_prf_unavailable" : (e.message === "Authentication failed" || e.message.startsWith("The operation either timed out or was not allowed.")) && (n = "passkey_failed")), console.warn("nosskey_iframe_request_failed", {
					code: i,
					reason: n
				}), new r(n);
			}
		}
		return new r("connection");
	}
	return e instanceof Error && e.message.startsWith(l) ? new r("timeout") : new r("connection");
}
async function d(e, t) {
	if (!i() || !window.isSecureContext || typeof PublicKeyCredential > "u" || !navigator.credentials) throw new r("unavailable");
	let { NosskeyIframeClient: n } = await import("./dist-CLxoFEDi.js");
	return new n({
		container: e,
		theme: t,
		iframeUrl: s
	});
}
function f(n = d, i, o) {
	let s = e({
		visible: !1,
		pending: 0,
		notice: null,
		theme: "neutral-light"
	}), l, f, p, m, h = Promise.resolve(), g, _ = 0, v = /* @__PURE__ */ new Set();
	function y(e) {
		s.visible = e, i?.(e);
	}
	function b(e) {
		s.notice = e, o?.(e);
	}
	function x() {
		_++, m?.disconnect(), m = void 0;
		let e = p;
		p = void 0, f = void 0, y(!1), g?.(), e?.destroy();
	}
	function S(e) {
		l = e;
		for (let e of v) e();
		return v.clear(), () => {
			l === e && (l = void 0, x());
		};
	}
	function C(e = 5e3) {
		return l ? Promise.resolve() : new Promise((t, n) => {
			let i = () => {
				clearTimeout(a), v.delete(i), t();
			}, a = setTimeout(() => {
				v.delete(i), n(new r("unavailable"));
			}, e);
			v.add(i);
		});
	}
	async function w(e) {
		let t = l;
		if (!t) throw new r("unavailable");
		let i = t.ownerDocument.documentElement.classList.contains("dark") ? "neutral-dark" : "neutral-light";
		s.theme = i;
		let a = await n(t, i);
		if (l !== t || e !== _) throw a.destroy(), new r("cancelled");
		p = a;
		let o = () => {
			p === a && (y(a.iframe.style.display !== "none"), s.visible || g?.());
		}, u = new MutationObserver(o);
		m = u, u.observe(a.iframe, {
			attributes: !0,
			attributeFilter: ["style"]
		}), o();
		let d;
		try {
			return await Promise.race([a.ready(), new Promise((e, t) => {
				d = setTimeout(() => t(new r("ready_timeout")), c);
			})]), a;
		} catch (e) {
			throw u.disconnect(), p === a && (p = void 0, m = void 0, y(!1), a.destroy()), e;
		} finally {
			clearTimeout(d);
		}
	}
	function T() {
		if (!f) {
			let e = w(_).catch((t) => {
				throw f === e && (f = void 0), t;
			});
			f = e;
		}
		return f;
	}
	function E(e, t) {
		let n = u(e, t);
		return n.code !== "cancelled" && b(n.code), n;
	}
	function D(e, t, n) {
		s.pending++;
		let i = _, a = () => i === _ && t(), o = () => {
			if (!a()) throw new r("cancelled");
		}, c = h.then(async () => {
			o(), b(null);
			let e = await T();
			o();
			let t = await n(e);
			return o(), t;
		}).catch((t) => {
			throw a() ? E(t, e) : new r("cancelled");
		}).finally(() => {
			s.pending--;
		}), l = () => {
			if (p?.iframe.style.display !== "none" && p) return new Promise((e) => {
				g = () => {
					g = void 0, e();
				};
			});
		};
		return h = c.then(l, l), c;
	}
	function O(e, n) {
		return D("getPublicKey", e, async (e) => {
			let i = await e.getPublicKey();
			if (!t(i)) throw new r("invalid_result");
			if (n && i !== n) throw new r("identity_mismatch");
			return i;
		});
	}
	function k(e, n) {
		return {
			getPublicKey: async () => e,
			signEvent: (i) => D("signEvent", n, async (n) => {
				let o = {
					kind: i.kind,
					created_at: i.created_at,
					content: i.content,
					tags: i.tags.map((e) => [...e])
				}, s = await n.signEvent(o), c;
				try {
					if (!t(s?.pubkey)) throw new r("invalid_result");
					c = a(o, s, s.pubkey);
				} catch {
					throw new r("invalid_result");
				}
				if (c.pubkey !== e) throw new r("identity_mismatch");
				return c;
			})
		};
	}
	return {
		state: s,
		attach: S,
		waitForAttach: C,
		dismissApproval: x,
		readPublicKey: O,
		signer: k,
		report: E,
		clearNotice: () => {
			b(null);
		}
	};
}
var p = f(void 0, (e) => {
	o.active = e, n({ visible: e });
}, (e) => {
	n({ notice: e });
});
export { p as nosskey };

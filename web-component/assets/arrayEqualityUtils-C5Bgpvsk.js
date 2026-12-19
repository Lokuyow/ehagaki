import { c as e, s as t } from "./esm-D0lnBI_d.js";
import { n, o as r, s as i } from "./postHistoryEventUtils-CRavKef0.js";
import { c as a, l as o, u as s } from "./ehagakiDb-Db6fb6pk.js";
import { o as c } from "./tslib.es6-B9M1-aAe.js";
import { _ as l, l as u } from "./operation-BvvVb9hz.js";
function d(e) {
	return l(e?.lift);
}
function f(e) {
	return function(t) {
		if (d(t)) return t.lift(function(t) {
			try {
				return e(t, this);
			} catch (e) {
				this.error(e);
			}
		});
		throw TypeError("Unable to lift unknown Observable type");
	};
}
function p(e, t, n, r, i) {
	return new m(e, t, n, r, i);
}
var m = function(e) {
	c(t, e);
	function t(t, n, r, i, a, o) {
		var s = e.call(this, t) || this;
		return s.onFinalize = a, s.shouldUnsubscribe = o, s._next = n ? function(e) {
			try {
				n(e);
			} catch (e) {
				t.error(e);
			}
		} : e.prototype._next, s._error = i ? function(e) {
			try {
				i(e);
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._error, s._complete = r ? function() {
			try {
				r();
			} catch (e) {
				t.error(e);
			} finally {
				this.unsubscribe();
			}
		} : e.prototype._complete, s;
	}
	return t.prototype.unsubscribe = function() {
		var t;
		if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
			var n = this.closed;
			e.prototype.unsubscribe.call(this), n || (t = this.onFinalize) == null || t.call(this);
		}
	}, t;
}(u);
function h(e, t) {
	return f(function(n, r) {
		var i = 0;
		n.subscribe(p(r, function(n) {
			r.next(e.call(t, n, i++));
		}));
	});
}
function g(e, t) {
	return f(function(n, r) {
		var i = 0;
		n.subscribe(p(r, function(n) {
			return e.call(t, n, i++) && r.next(n);
		}));
	});
}
var _ = 1e4;
function v(e) {
	let t, n, r = /* @__PURE__ */ new Set(), i = null, o = !1, s, c, l = new Promise((e, t) => {
		s = e, c = t;
	});
	l.catch(() => void 0);
	let u;
	function d(a, s) {
		if (!i) {
			i = a, o = !1, clearTimeout(u), c(a);
			for (let e of r) e(a);
			r.clear(), t?.removeEventListener("message", p), t?.removeEventListener("message", m), t?.removeEventListener("error", h), t?.removeEventListener("messageerror", h), n ? n.dispose() : t?.terminate(), s && e.onFatal?.(a);
		}
	}
	function f() {
		if (i) throw i;
		if (!o || n?.status !== "active") throw Error("post_history_import_worker_unavailable");
	}
	function p(e) {
		i || e.data !== "pong" && typeof e.data?.error == "string" && d(/* @__PURE__ */ Error("post_history_import_worker_host_failed"), !0);
	}
	function m(e) {
		e.data === "pong" && queueMicrotask(() => {
			i || (n?.status === "active" ? (o = !0, clearTimeout(u), s()) : d(/* @__PURE__ */ Error("post_history_import_worker_unavailable"), !0));
		});
	}
	function h() {
		d(/* @__PURE__ */ Error("post_history_import_worker_failed"), !0);
	}
	try {
		t = e.workerFactory?.() ?? new Worker(new URL(
			/* @vite-ignore */
			new URL("postHistoryJsonlVerificationWorker-DtPOQndm.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" }), n = a({
			worker: t,
			timeout: _,
			fallback: async () => {
				throw Error("post_history_import_worker_unavailable");
			}
		}), t.addEventListener("message", p), i || t.addEventListener("error", h), i || t.addEventListener("messageerror", h);
	} catch {
		let e = /* @__PURE__ */ Error("post_history_import_worker_failed");
		throw d(e, !1), e;
	}
	return {
		ready: l,
		assertActive: f,
		start() {
			if (!i) {
				u = setTimeout(() => d(/* @__PURE__ */ Error("post_history_import_worker_readiness_timeout"), !0), _);
				try {
					n.start(), i || t.addEventListener("message", m);
				} catch {
					h();
				}
			}
		},
		async verify(e) {
			await l, f();
			let t = await new Promise((t, a) => {
				let o = (e, n) => {
					clearTimeout(c), r.delete(s), e ? a(e) : t(n);
				}, s = (e) => o(e), c = setTimeout(() => d(/* @__PURE__ */ Error("post_history_import_worker_verification_timeout"), !0), _);
				r.add(s);
				try {
					Promise.resolve(n.verifier(e)).then((e) => o(i ?? void 0, e), () => d(/* @__PURE__ */ Error("post_history_import_worker_verification_failed"), !0));
				} catch {
					d(/* @__PURE__ */ Error("post_history_import_worker_verification_failed"), !0);
				}
			});
			return f(), t;
		},
		dispose() {
			d(/* @__PURE__ */ Error("post_history_import_worker_disposed"), !1);
		}
	};
}
function y(e = {}) {
	let t = [], n = /* @__PURE__ */ new Set(), r = null, i = !1, a = 0, o, s, c = new Promise((e, t) => {
		o = e, s = t;
	});
	c.catch(() => void 0);
	function l(a, o) {
		if (!r) {
			r = a, i = !1, s(a);
			for (let e of n) e(a);
			n.clear(), e.signal?.removeEventListener("abort", d);
			for (let e of t) e.dispose();
			o && e.onFatal?.(a);
		}
	}
	function u() {
		if (r) throw r;
		if (!i) throw Error("post_history_import_worker_unavailable");
		for (let e of t) e.assertActive();
	}
	function d() {
		l(new DOMException("Import aborted", "AbortError"), !1);
	}
	let f = (e) => l(e, !0);
	e.signal?.addEventListener("abort", d, { once: !0 }), e.signal?.aborted && d();
	try {
		for (let n = 0; n < (e.workerCount ?? 4) && !r; n++) {
			let n = v({
				workerFactory: e.workerFactory,
				onFatal: f
			});
			t.push(n), r ? n.dispose() : n.start();
		}
	} catch {
		f(/* @__PURE__ */ Error("post_history_import_worker_failed"));
	}
	return Promise.all(t.map((e) => e.ready)).then(() => {
		r || (i = !0, o());
	}, f), {
		ready: c,
		assertActive: u,
		async verify(e) {
			await c, u();
			let i = t[a];
			a = (a + 1) % t.length;
			let o = await new Promise((t, a) => {
				let o = (e) => {
					n.delete(o), a(e);
				};
				n.add(o), i.verify(e).then((e) => {
					n.delete(o), r ? a(r) : t(e);
				}, (e) => {
					n.delete(o), r || f(/* @__PURE__ */ Error("post_history_import_worker_verification_failed")), a(r ?? e);
				});
			});
			return u(), o;
		},
		dispose() {
			l(/* @__PURE__ */ Error("post_history_import_worker_disposed"), !1);
		}
	};
}
function b(e = {}) {
	let t = y(e);
	return {
		ready: t.ready,
		async verify(e) {
			let r = null;
			try {
				i(e) && (r = n(e));
			} catch {}
			if (await t.ready, t.assertActive(), !r) return null;
			let a = await t.verify(r);
			return t.assertActive(), a ? O(r, "full") : null;
		},
		dispose: t.dispose
	};
}
var x = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakMap(), w = /* @__PURE__ */ new WeakMap();
function T(e) {
	try {
		return s.verify(e.sig, e.id, e.pubkey);
	} catch {
		return !1;
	}
}
function E(e, t = 2048, a = 256) {
	let o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = 0, l = !1, u = () => {
		c += 1, o.clear(), s.clear();
	}, d = () => {
		l || (l = !0, u());
	};
	return {
		verify: async (u) => {
			if (!i(u)) return !1;
			let d = n(u), f = D(d);
			if (!f) return !1;
			if (l) return !!await Promise.resolve().then(() => e(d)) && r(u, d);
			let p = `1:${f}`, m = c;
			if (o.has(p)) return o.delete(p), o.set(p, !0), r(u, d);
			let h = s.get(p);
			h || (h = Promise.resolve().then(() => e(d)), s.size < a && s.set(p, h));
			let g;
			try {
				g = !!await h;
			} finally {
				s.get(p) === h && s.delete(p);
			}
			if (g && !l && c === m && t > 0) for (o.delete(p), o.set(p, !0); o.size > t;) o.delete(o.keys().next().value);
			return g && r(u, d);
		},
		clear: u,
		dispose: d,
		observe: (e) => {
			if (l) return;
			if (typeof e.createAllMessageObservable != "function") {
				d();
				return;
			}
			let t = !1, n;
			n = e.createAllMessageObservable().subscribe({ complete: () => {
				t = !0, n?.unsubscribe(), d();
			} }), t && n.unsubscribe();
		}
	};
}
function D(e) {
	if (!t(e)) return null;
	try {
		let t = o(e);
		return t === e.id ? `${t}\u0000${e.id}\u0000${e.sig}` : null;
	} catch {
		return null;
	}
}
function O(e, t) {
	let r = n(e), i = D(r);
	if (!i) return null;
	let a = {};
	return x.set(a, {
		fingerprint: i,
		ruleVersion: 1,
		evidence: t
	}), S.set(r, a), {
		event: r,
		attestation: a
	};
}
function k(t) {
	try {
		if (!i(t)) return null;
		let r = n(t), a = D(r);
		if (!a) return null;
		let o = S.get(t), s = o && x.get(o);
		if ((s?.evidence !== "full" || s.ruleVersion !== 1 || s.fingerprint !== a) && C.get(t) !== a) {
			if (!e(r)) return null;
			C.set(t, a);
		}
		let c = {};
		return x.set(c, {
			fingerprint: a,
			ruleVersion: 1,
			evidence: "full"
		}), S.set(r, c), {
			event: r,
			attestation: c
		};
	} catch {
		return null;
	}
}
function A(e, t) {
	let n = t ?? (typeof e == "object" && e ? S.get(e) : void 0);
	if (!n || typeof n != "object") return !1;
	let r = x.get(n);
	return !r || r.ruleVersion !== 1 ? !1 : D(e) === r.fingerprint;
}
function j(e) {
	return { use(t, n) {
		return e.use(t, n).pipe(h((e) => {
			let t = e.event;
			if (!t) return null;
			let n = O(t, "rx-nostr-signature");
			return n ? {
				...e,
				...n
			} : null;
		}), g((e) => e !== null));
	} };
}
function M(e) {
	let t = j(e);
	return w.set(e, t), t;
}
function N(e, t, n) {
	return (w.get(e) ?? j(e)).use(t, n);
}
function P(e, t) {
	return !(t.authorHint && e.pubkey !== t.authorHint) && !(t.authorHints?.length && !t.authorHints.includes(e.pubkey)) && (t.targetKindHint == null || e.kind === t.targetKindHint);
}
function F(e, t) {
	let n = k(e);
	return !n || t && (n.event.id !== t.eventId || !P(n.event, t)) ? null : n;
}
function I(e, t) {
	let n = e ?? [], r = t ?? [];
	return n.length === r.length && n.every((e, t) => e === r[t]);
}
export { b as a, M as c, g as d, h as f, k as i, N as l, f as m, P as n, E as o, p, F as r, A as s, I as t, T as u };

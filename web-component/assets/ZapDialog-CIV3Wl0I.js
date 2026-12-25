import { $c as e, $l as t, Bl as n, Dt as r, Es as i, Fa as a, Gl as o, La as s, Ma as c, Na as l, Nt as u, Pa as d, Pt as f, Qi as p, Ra as m, Ul as h, Va as g, Yc as _, Yl as v, _a as y, as as b, ba as x, fi as S, hc as C, il as w, io as T, is as E, ja as D, mc as O, pc as k, vc as A, xa as j, za as ee, zl as M, zt as te } from "./App-B3jIg9zH.js";
import { $ as N, At as ne, D as re, F as ie, J as P, K as F, M as ae, Mt as I, Nt as L, Q as oe, R as se, S as ce, Tt as le, U as R, V as z, Z as B, _t as ue, a as de, b as et, et as tt, g as nt, gt as V, ht as H, it as U, kt as rt, lt as W, mt as G, n as it, o as at, pt as K, q as ot, r as q, s as st, t as ct, ut as lt, wt as J, x as Y, xt as ut, yt as X } from "./index-client-B10c4WQM.js";
import { a as dt } from "./esm-BEXCbRCR.js";
import { t as en } from "./QrCodeDisplay-wJvQIF_e.js";
import { n as Z } from "./relayConfigUtils-BsaTexZJ.js";
var tn = 3e3, nn = [
	21,
	100,
	500,
	1e3,
	5e3,
	1e4
];
function rn() {
	let t = e.value;
	return t ? Z.extractReadRelays(t) : [];
}
async function an(e, t) {
	if (!t.rxNostr) return [];
	try {
		return (await r(t.rxNostr).lookup(e, {
			discoveryRelays: t.relayHints,
			deadlineAt: Date.now() + tn
		})).readRelays;
	} catch {
		return [];
	}
}
var on = new class {
	pending = null;
	deps;
	recipientResolver;
	constructor(e = {}) {
		this.recipientResolver = u(e), this.deps = {
			authStateStore: e.authStateStore ?? w,
			keyManager: e.keyManager ?? A,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => C.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => O.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? M,
			getOwnReadRelays: e.getOwnReadRelays ?? rn,
			lookupRecipientReadRelays: e.lookupRecipientReadRelays ?? an,
			fetch: e.fetch,
			now: e.now ?? Date.now
		};
	}
	async prepare(e) {
		let t = i(e.target);
		if (!t || !m(t.event.kind)) throw new D("invalid_zap_target");
		let n = t.event, r = n.pubkey, a = Z.sanitizeExternalRelayUrls(e.relayHints, { limit: Z.EXTERNAL_INPUT_RELAY_LIMIT }), [o, s] = await Promise.all([this.recipientResolver.resolve(r, {
			rxNostr: e.rxNostr,
			relayHints: a,
			signal: e.signal
		}), f(this.deps.lookupRecipientReadRelays(r, {
			rxNostr: e.rxNostr,
			relayHints: a
		}), e.signal)]);
		if (e.signal?.aborted) throw new D("zap_aborted");
		let c = Z.sanitizeExternalRelayUrls([
			...this.deps.getOwnReadRelays(),
			...s,
			...a
		], { limit: 8 });
		return {
			target: n,
			recipientPubkey: r,
			lightningAddress: o.lightningAddress,
			lnurlPay: o.lnurlPay,
			relays: c
		};
	}
	async createInvoice(e) {
		if (this.pending) throw new D("zap_busy");
		let r = Symbol("zap-request");
		this.pending = r;
		try {
			let r = this.deps.authStateStore.value, c = r.pubkey;
			if (!r.isAuthenticated || r.type === "npub" || !c) throw new D("nostr_not_ready");
			let u = () => t(this.deps.authStateStore.value, r) && r.isAuthenticated && r.pubkey === c && e.isCurrent() && !e.signal?.aborted, d = () => {
				if (!u()) throw new D("zap_stale");
			};
			d();
			let { preparation: p } = e, g = i(p.target);
			if (!g || !m(g.event.kind)) throw new D("invalid_zap_target");
			let _ = e.amountSats, v = _ * 1e3;
			if (!Number.isSafeInteger(_) || _ <= 0 || !l(v, p.lnurlPay)) throw new D("amount_out_of_range");
			let y = p.lnurlPay.commentAllowed || 280, x = Array.from(e.comment.trim()).slice(0, y).join(""), S = {
				...ee({
					...s(g.event.kind) ? { pubkey: g.event.pubkey } : { event: g.event },
					amount: v,
					comment: x,
					relays: p.relays
				}),
				created_at: Math.floor(this.deps.now() / 1e3)
			}, C = h({
				auth: r,
				pubkey: c,
				isActive: u,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => o(this.deps.authStateStore, e, t),
					getSecretKey: (e) => n(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), w = C instanceof Promise ? await f(C, e.signal) : C;
			if (d(), !w.ok) throw new D("nostr_sign_event_not_supported");
			let T = E(S), O = await f(w.signer.signEvent(T.signerTemplate), e.signal);
			d();
			let k = b(T.expectedTemplate, O, c), { invoice: A, verifyUrl: j } = await a(p.lnurlPay.callback, {
				amountMsat: v,
				zapRequestJson: JSON.stringify(k),
				fetch: this.deps.fetch,
				signal: e.signal
			});
			return d(), {
				invoice: A,
				amountMsat: v,
				zapRequest: k,
				verifyUrl: j
			};
		} catch (e) {
			if (e instanceof D) throw e;
			let t = v(e);
			throw t ? new D("zap_error", { messageKey: t }) : new D("zap_error");
		} finally {
			this.pending === r && (this.pending = null);
		}
	}
	async isInvoicePaid(e, t) {
		return e.verifyUrl ? d(e.verifyUrl, e.invoice, {
			fetch: this.deps.fetch,
			signal: t
		}) : !1;
	}
}();
function sn(e = typeof window < "u" ? window : void 0) {
	let t = e?.webln;
	return !t || typeof t.enable != "function" || typeof t.sendPayment != "function" ? null : t;
}
async function cn(e, t) {
	await e.enable(), await e.sendPayment(t);
}
var ln = 2e4, un = 4e3, dn = /* @__PURE__ */ new Set([
	"profile_not_found",
	"lnurl_fetch_failed",
	"lnurl_invalid_response",
	"zap_error"
]);
function er() {
	return { phase: "loading" };
}
function tr(e) {
	return dn.has(e);
}
function nr(e) {
	return e instanceof D ? {
		code: e.code,
		reason: e.reason,
		messageKey: e.messageKey
	} : { code: "zap_error" };
}
function Q(e) {
	return {
		state: e,
		effects: []
	};
}
function rr(e) {
	return e.watch === "watching" || e.verifying || e.webLnPaying;
}
function ir(e, t, n) {
	let r = e.findIndex((e) => e.result === t);
	if (r === -1) return null;
	let i = n(e[r]);
	return rr(i) ? e.map((e, t) => t === r ? i : e) : e.filter((e, t) => t !== r);
}
function $(e) {
	return e.phase === "input" || e.phase === "invoicing" || e.phase === "invoice";
}
function ar(e, t, n) {
	let r = e.phase === "invoice" && e.invoiceResult === t, i = r ? void 0 : e.backgroundInvoices.find((e) => e.result === t);
	if (!r && !i) return Q(e);
	let a = r ? e.watch : i.watch, o = r ? e.verifying : i.verifying, s = n === "receipt" ? "done" : a === "watching" ? "pending" : a === "watchEnded" ? "failed" : "unwatched", c = [];
	e.phase === "invoice" && e.hintStarted && c.push({ type: "stopHintTimer" }), e.phase === "invoicing" && c.push({ type: "abortCreateInvoice" }), o && c.push({
		type: "stopLud21Poll",
		invoiceResult: t
	}), s !== "pending" && a === "watching" && c.push({
		type: "stopReceiptWatch",
		invoiceResult: t
	}), e.phase === "invoice" && !r && (e.watch === "watching" || e.verifying) && c.push({
		type: "stopMonitor",
		invoiceResult: e.invoiceResult
	});
	for (let n of e.backgroundInvoices) n.result !== t && (n.watch === "watching" || n.verifying) && c.push({
		type: "stopMonitor",
		invoiceResult: n.result
	});
	return {
		state: {
			phase: "paid",
			preparation: e.preparation,
			invoiceResult: t,
			receipt: s
		},
		effects: c
	};
}
function or(e, t) {
	switch (t.type) {
		case "prepareStarted": return e.phase !== "loading" && e.phase !== "unavailable" ? Q(e) : {
			state: e.phase === "loading" ? e : { phase: "loading" },
			effects: [{ type: "stopAll" }, { type: "runPrepare" }]
		};
		case "prepareSucceeded": return e.phase === "loading" ? t.minSats > t.maxSats ? {
			state: {
				phase: "unavailable",
				preparation: t.preparation,
				error: { code: "amount_out_of_range" },
				retryable: !1
			},
			effects: []
		} : {
			state: {
				phase: "input",
				preparation: t.preparation,
				error: null,
				backgroundInvoices: []
			},
			effects: []
		} : Q(e);
		case "prepareFailed": return e.phase === "loading" ? {
			state: {
				phase: "unavailable",
				preparation: null,
				error: t.error,
				retryable: tr(t.error.code)
			},
			effects: []
		} : Q(e);
		case "clearInputError": return e.phase !== "input" || e.error === null ? Q(e) : {
			state: {
				...e,
				error: null
			},
			effects: []
		};
		case "submitAmount": return e.phase === "input" ? t.validRange ? {
			state: {
				phase: "invoicing",
				preparation: e.preparation,
				error: null,
				backgroundInvoices: e.backgroundInvoices
			},
			effects: [{
				type: "runCreateInvoice",
				preparation: e.preparation,
				amountSats: t.amountSats,
				comment: t.comment
			}]
		} : {
			state: {
				...e,
				error: { code: "amount_out_of_range" }
			},
			effects: []
		} : Q(e);
		case "invoiceCreated": {
			if (e.phase !== "invoicing") return Q(e);
			let n = t.hasRelayRuntime ? "watching" : "unwatched", r = !!(t.invoiceResult.verifyUrl && t.canVerify), i = [];
			return n === "watching" && i.push({
				type: "startReceiptWatch",
				preparation: e.preparation,
				invoiceResult: t.invoiceResult
			}), r && i.push({
				type: "startLud21Poll",
				invoiceResult: t.invoiceResult
			}), {
				state: {
					phase: "invoice",
					preparation: e.preparation,
					invoiceResult: t.invoiceResult,
					watch: n,
					verifying: r,
					webLnAvailable: t.webLnAvailable,
					webLnPaying: !1,
					showPaidElsewhereHint: !1,
					hintStarted: !1,
					error: null,
					backgroundInvoices: e.backgroundInvoices
				},
				effects: i
			};
		}
		case "invoiceFailed": return e.phase === "invoicing" ? {
			state: {
				phase: "input",
				preparation: e.preparation,
				error: t.error,
				backgroundInvoices: e.backgroundInvoices
			},
			effects: []
		} : Q(e);
		case "backToInput": {
			if (e.phase !== "invoice") return Q(e);
			let t = {
				result: e.invoiceResult,
				watch: e.watch,
				verifying: e.verifying,
				webLnPaying: e.webLnPaying
			}, n = rr(t) ? [...e.backgroundInvoices, t] : e.backgroundInvoices;
			return {
				state: {
					phase: "input",
					preparation: e.preparation,
					error: null,
					backgroundInvoices: n
				},
				effects: e.hintStarted ? [{ type: "stopHintTimer" }] : []
			};
		}
		case "walletAction": return e.phase !== "invoice" || e.hintStarted ? Q(e) : {
			state: {
				...e,
				hintStarted: !0
			},
			effects: [{
				type: "startHintTimer",
				invoiceResult: e.invoiceResult
			}]
		};
		case "hintTimerFired": return e.phase !== "invoice" || e.invoiceResult !== t.invoiceResult || e.showPaidElsewhereHint ? Q(e) : {
			state: {
				...e,
				showPaidElsewhereHint: !0
			},
			effects: []
		};
		case "weblnRequested": {
			if (e.phase !== "invoice" || !e.webLnAvailable || e.webLnPaying) return Q(e);
			let t = [];
			return e.hintStarted || t.push({
				type: "startHintTimer",
				invoiceResult: e.invoiceResult
			}), t.push({
				type: "runWebLnPay",
				invoiceResult: e.invoiceResult
			}), {
				state: {
					...e,
					webLnPaying: !0,
					hintStarted: !0,
					error: null
				},
				effects: t
			};
		}
		case "weblnSucceeded": return $(e) ? ar(e, t.invoiceResult, "webln") : Q(e);
		case "weblnFailed": {
			if (!$(e)) return Q(e);
			if (e.phase === "invoice" && e.invoiceResult === t.invoiceResult) return {
				state: {
					...e,
					webLnPaying: !1,
					error: { code: "webln_failed" }
				},
				effects: []
			};
			let n = ir(e.backgroundInvoices, t.invoiceResult, (e) => ({
				...e,
				webLnPaying: !1
			}));
			return n ? {
				state: {
					...e,
					backgroundInvoices: n
				},
				effects: []
			} : Q(e);
		}
		case "lud21Paid": return $(e) ? ar(e, t.invoiceResult, "lud21") : Q(e);
		case "receiptMatched": return e.phase === "paid" ? e.invoiceResult !== t.invoiceResult || e.receipt !== "pending" ? Q(e) : {
			state: {
				...e,
				receipt: "done"
			},
			effects: [{
				type: "stopReceiptWatch",
				invoiceResult: t.invoiceResult
			}]
		} : $(e) ? ar(e, t.invoiceResult, "receipt") : Q(e);
		case "watchTimeout": {
			if (e.phase === "paid") return e.invoiceResult !== t.invoiceResult || e.receipt !== "pending" ? Q(e) : {
				state: {
					...e,
					receipt: "failed"
				},
				effects: [{
					type: "stopReceiptWatch",
					invoiceResult: t.invoiceResult
				}]
			};
			if (!$(e)) return Q(e);
			if (e.phase === "invoice" && e.invoiceResult === t.invoiceResult) return {
				state: {
					...e,
					watch: "watchEnded",
					showPaidElsewhereHint: !0
				},
				effects: [{
					type: "stopReceiptWatch",
					invoiceResult: t.invoiceResult
				}]
			};
			let n = ir(e.backgroundInvoices, t.invoiceResult, (e) => ({
				...e,
				watch: "watchEnded"
			}));
			return n ? {
				state: {
					...e,
					backgroundInvoices: n
				},
				effects: [{
					type: "stopReceiptWatch",
					invoiceResult: t.invoiceResult
				}]
			} : Q(e);
		}
		case "verifyEnded": {
			if (!$(e)) return Q(e);
			if (e.phase === "invoice" && e.invoiceResult === t.invoiceResult) return {
				state: {
					...e,
					verifying: !1
				},
				effects: [{
					type: "stopLud21Poll",
					invoiceResult: t.invoiceResult
				}]
			};
			let n = ir(e.backgroundInvoices, t.invoiceResult, (e) => ({
				...e,
				verifying: !1
			}));
			return n ? {
				state: {
					...e,
					backgroundInvoices: n
				},
				effects: [{
					type: "stopLud21Poll",
					invoiceResult: t.invoiceResult
				}]
			} : Q(e);
		}
	}
}
var sr = 6e5, cr = 60;
function lr(e, t) {
	if (!e || e.kind !== 9735 || e.pubkey !== t.receiptSignerPubkey || j(e, "bolt11")?.trim().toLowerCase() !== t.invoice || (j(e, "e") ?? null) !== t.targetEventId || j(e, "p") !== t.recipientPubkey) return !1;
	let n = j(e, "description");
	if (!n) return !1;
	try {
		return JSON.parse(n)?.id === t.zapRequestId;
	} catch {
		return !1;
	}
}
function ur(e) {
	let t = !0, n, r, i = () => {
		t && (t = !1, r !== void 0 && clearTimeout(r), n?.unsubscribe(), n = void 0);
	};
	try {
		let a = k();
		if (n = e.rxNostr.use(a, { on: e.relays.length > 0 ? { relays: e.relays } : { defaultReadRelays: !0 } }).subscribe({
			next: (n) => {
				if (!t) return;
				let r = n.event;
				r && lr(r, e) && (i(), e.onPaid(r));
			},
			error: () => void 0
		}), !t) return n?.unsubscribe(), i;
		a.emit({
			kinds: [x],
			...e.targetEventId ? { "#e": [e.targetEventId] } : {},
			"#p": [e.recipientPubkey],
			since: Math.max(0, e.sinceSec - cr)
		}), r = setTimeout(() => {
			t && (i(), e.onTimeout?.());
		}, e.timeoutMs ?? 6e5);
	} catch {
		i();
	}
	return i;
}
function dr(e) {
	let t = er(), n = !1, r = 0, i = null, a, o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new WeakMap();
	function u() {
		return !n && (e.isAlive?.() ?? !0);
	}
	function d(e) {
		return r === e && u();
	}
	function f() {
		a !== void 0 && clearTimeout(a), a = void 0;
	}
	function p(e) {
		let t = o.get(e);
		t && t.stopReceipt === null && t.verifyTimer === void 0 && t.verifyController === null && o.delete(e);
	}
	function m(e) {
		let t = o.get(e);
		return t || (t = {
			stopReceipt: null,
			verifyController: null
		}, o.set(e, t)), t;
	}
	function h(e) {
		let t = o.get(e);
		if (!t) return;
		let n = t.stopReceipt;
		t.stopReceipt = null, n?.(), p(e);
	}
	function g(e) {
		let t = o.get(e);
		t && (t.verifyTimer !== void 0 && clearTimeout(t.verifyTimer), t.verifyTimer = void 0, t.verifyController?.abort(), t.verifyController = null, p(e));
	}
	function _(e) {
		g(e), h(e);
	}
	function v() {
		i?.abort(), i = null;
	}
	function y() {
		v(), f();
		for (let e of [...o.keys()]) _(e);
	}
	function b(i) {
		if (n) return;
		let a = r, o = t, { state: s, effects: c } = or(o, i);
		s !== o && (t = s, e.onStateChange(s));
		for (let e of c) {
			if (!d(a)) break;
			D(e, a);
		}
	}
	async function x(t) {
		v();
		let n = new AbortController();
		i = n;
		try {
			let r = await e.service.prepare({
				target: e.target,
				relayHints: e.relayHints,
				rxNostr: e.rxNostr,
				signal: n.signal
			});
			if (n.signal.aborted || !d(t)) return;
			let { minSats: i, maxSats: a } = c(r.lnurlPay);
			if (b({
				type: "prepareSucceeded",
				preparation: r,
				minSats: i,
				maxSats: a
			}), i <= a && d(t)) {
				let t = nn.find((e) => e >= i && e <= a);
				e.onPreparedAmount?.(t ?? i);
			}
		} catch (e) {
			if (n.signal.aborted || !d(t)) return;
			b({
				type: "prepareFailed",
				error: nr(e)
			});
		} finally {
			i === n && (i = null);
		}
	}
	async function S(t, n, r, a) {
		v();
		let o = new AbortController();
		i = o;
		try {
			let i = await e.service.createInvoice({
				preparation: n,
				amountSats: r,
				comment: a,
				isCurrent: () => d(t) && !o.signal.aborted,
				signal: o.signal
			});
			if (o.signal.aborted || !d(t)) return;
			let s = e.getWebLn();
			s && l.set(i, s), b({
				type: "invoiceCreated",
				invoiceResult: i,
				hasRelayRuntime: !!e.rxNostr,
				canVerify: !!e.service.isInvoicePaid,
				webLnAvailable: !!s
			});
		} catch (e) {
			if (o.signal.aborted || !d(t)) return;
			b({
				type: "invoiceFailed",
				error: nr(e)
			});
		} finally {
			i === o && (i = null);
		}
	}
	function C(t, n, r) {
		if (!e.rxNostr) return;
		let i = m(r);
		i.stopReceipt?.();
		let a = !1, c = ur({
			rxNostr: e.rxNostr,
			relays: n.relays,
			invoice: r.invoice,
			zapRequestId: r.zapRequest.id,
			receiptSignerPubkey: n.lnurlPay.nostrPubkey,
			targetEventId: s(n.target.kind) ? null : n.target.id,
			recipientPubkey: n.recipientPubkey,
			sinceSec: r.zapRequest.created_at,
			onPaid: () => {
				a = !0, o.get(r) === i && (i.stopReceipt = null, p(r)), d(t) && b({
					type: "receiptMatched",
					invoiceResult: r
				});
			},
			onTimeout: () => {
				a = !0, o.get(r) === i && (i.stopReceipt = null, p(r)), d(t) && b({
					type: "watchTimeout",
					invoiceResult: r
				});
			}
		});
		!a && o.get(r) === i && d(t) ? i.stopReceipt = c : c();
	}
	function w(t, n) {
		if (!n.verifyUrl || !e.service.isInvoicePaid) return;
		let r = m(n), i = Date.now() + sr, a = async () => {
			if (r.verifyTimer = void 0, !d(t) || o.get(n) !== r) return;
			let s = new AbortController();
			r.verifyController = s;
			let c = await e.service.isInvoicePaid(n, s.signal).catch(() => !1);
			!s.signal.aborted && d(t) && o.get(n) === r && (r.verifyController = null, c ? b({
				type: "lud21Paid",
				invoiceResult: n
			}) : Date.now() < i ? r.verifyTimer = setTimeout(a, un) : (p(n), b({
				type: "verifyEnded",
				invoiceResult: n
			})));
		};
		r.verifyTimer = setTimeout(a, un);
	}
	function T(e, t) {
		f(), a = setTimeout(() => {
			a = void 0, d(e) && b({
				type: "hintTimerFired",
				invoiceResult: t
			});
		}, ln);
	}
	async function E(e, t) {
		let n = l.get(t);
		if (!n) d(e) && b({
			type: "weblnFailed",
			invoiceResult: t
		});
		else try {
			if (await cn(n, t.invoice), !d(e)) return;
			b({
				type: "weblnSucceeded",
				invoiceResult: t
			});
		} catch {
			if (!d(e)) return;
			b({
				type: "weblnFailed",
				invoiceResult: t
			});
		}
	}
	function D(e, t) {
		switch (e.type) {
			case "stopAll":
				y();
				return;
			case "runPrepare":
				x(t);
				return;
			case "runCreateInvoice":
				S(t, e.preparation, e.amountSats, e.comment);
				return;
			case "startReceiptWatch":
				C(t, e.preparation, e.invoiceResult);
				return;
			case "startLud21Poll":
				w(t, e.invoiceResult);
				return;
			case "stopReceiptWatch":
				h(e.invoiceResult);
				return;
			case "stopLud21Poll":
				g(e.invoiceResult);
				return;
			case "stopMonitor":
				_(e.invoiceResult);
				return;
			case "startHintTimer":
				T(t, e.invoiceResult);
				return;
			case "stopHintTimer":
				f();
				return;
			case "abortCreateInvoice":
				v();
				return;
			case "runWebLnPay": E(t, e.invoiceResult);
		}
	}
	function O(e) {
		u() && b(e);
	}
	return {
		getState: () => t,
		getActiveMonitorCount: () => o.size,
		prepare: () => O({ type: "prepareStarted" }),
		submit: (e, t, n) => O({
			type: "submitAmount",
			amountSats: e,
			comment: t,
			validRange: n
		}),
		clearInputError: () => O({ type: "clearInputError" }),
		backToInput: () => O({ type: "backToInput" }),
		noteWalletAction: () => O({ type: "walletAction" }),
		payWithWallet: () => O({ type: "weblnRequested" }),
		stop: () => {
			r += 1, y();
		},
		dispose: () => {
			n = !0, r += 1, y();
		}
	};
}
var ei = P("<div class=\"xmark-icon svg-icon svelte-1s5jklb\"></div>"), ti = P("<span class=\"zap-recipient-address svelte-1s5jklb\"> </span>"), ni = P("<div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div>"), ri = P("<p class=\"zap-error-reason svelte-1s5jklb\"> </p>"), ii = P("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div> <!>", 1), ai = P("<button type=\"button\"> </button>"), oi = P("<p id=\"zap-amount-range\"> </p>"), si = P("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), ci = P("<form class=\"zap-form svelte-1s5jklb\" novalidate=\"\"><fieldset class=\"zap-amount-fieldset svelte-1s5jklb\"><legend class=\"svelte-1s5jklb\"> </legend> <div class=\"zap-presets svelte-1s5jklb\"></div> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <span class=\"zap-amount-input svelte-1s5jklb\"><input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]*\" autocomplete=\"off\" aria-describedby=\"zap-amount-range\" data-testid=\"zap-amount-input\" class=\"svelte-1s5jklb\"/> <span aria-hidden=\"true\">sats</span></span></label> <!> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <textarea rows=\"2\" data-testid=\"zap-comment-input\" class=\"svelte-1s5jklb\"></textarea></label></fieldset> <!> <!></form>"), li = P("<div class=\"zap-copy-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div>"), ui = P("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p></div>"), di = P("<div class=\"zap-paid-elsewhere svelte-1s5jklb\" data-testid=\"zap-paid-elsewhere\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), ea = P("<div class=\"zap-invoice svelte-1s5jklb\" data-testid=\"zap-invoice\"><p class=\"zap-invoice-amount svelte-1s5jklb\"> </p> <a class=\"zap-qr-link svelte-1s5jklb\" data-testid=\"zap-qr-link\"><!></a> <div class=\"zap-invoice-row svelte-1s5jklb\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" data-testid=\"zap-invoice-text\" class=\"svelte-1s5jklb\"/> <!></div> <div class=\"zap-invoice-actions svelte-1s5jklb\"><!> <a class=\"zap-open-wallet svelte-1s5jklb\" data-testid=\"zap-open-wallet\"> </a></div> <!> <div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div> <!> <!></div>"), ta = P("<span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span>"), na = P("<span class=\"zap-step-dash svelte-1s5jklb\"></span>"), ra = P("<div class=\"zap-paid svelte-1s5jklb\" data-testid=\"zap-paid\"><div class=\"zap-paid-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div> <p class=\"zap-paid-amount svelte-1s5jklb\"> </p> <ol class=\"zap-steps svelte-1s5jklb\" aria-live=\"polite\"><li class=\"zap-step svelte-1s5jklb\" data-step=\"payment\" data-state=\"done\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li> <li class=\"zap-step svelte-1s5jklb\" data-step=\"receipt\" data-testid=\"zap-step-receipt\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><!></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li></ol> <p class=\"zap-steps-note svelte-1s5jklb\"> </p></div>"), ia = P("<div class=\"zap-dialog-body svelte-1s5jklb\" data-testid=\"zap-dialog\"><div class=\"zap-heading svelte-1s5jklb\"><h2 class=\"svelte-1s5jklb\"> </h2> <p class=\"zap-recipient svelte-1s5jklb\"><span class=\"zap-recipient-name svelte-1s5jklb\"> </span> <!></p></div> <!></div>"), aa = {
	hash: "svelte-1s5jklb",
	code: ".xmark-icon.svelte-1s5jklb {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    /* Zap opens from the history, notification and target dialogs, which are\n       separate dialog roots on the same base layer. Raise it above them so its\n       overlay dims the dialog underneath. */.dialog-overlay.zap-dialog-overlay {z-index:120;}.dialog.zap-dialog {max-width:min(420px, calc(100% - 10px));z-index:121;}.zap-dialog-body.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;width:100%;min-width:0;box-sizing:border-box;text-align:start;}.zap-heading.svelte-1s5jklb h2:where(.svelte-1s5jklb) {margin:0;font-size:1.1rem;}.zap-recipient.svelte-1s5jklb {display:flex;flex-wrap:wrap;gap:0 8px;margin:4px 0 0;min-width:0;color:var(--text-muted);font-size:0.9rem;}.zap-recipient-name.svelte-1s5jklb {color:var(--text);font-weight:600;overflow-wrap:anywhere;}.zap-recipient-address.svelte-1s5jklb {overflow-wrap:anywhere;}.zap-form.svelte-1s5jklb,\n    .zap-invoice.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;min-width:0;}.zap-amount-fieldset.svelte-1s5jklb {display:flex;flex-direction:column;gap:10px;min-width:0;margin:0;padding:0;border:0;}.zap-amount-fieldset.svelte-1s5jklb legend:where(.svelte-1s5jklb) {padding:0;margin-bottom:6px;font-weight:600;}.zap-presets.svelte-1s5jklb {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:6px;}.zap-preset.svelte-1s5jklb {min-width:0;min-height:40px;padding:6px 4px;border:1px solid var(--border-hr);border-radius:var(--radius);background:transparent;color:var(--text);font:inherit;cursor:pointer;}.zap-preset.selected.svelte-1s5jklb {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color) 16%, transparent);font-weight:600;}.zap-preset.svelte-1s5jklb:disabled {opacity:0.45;cursor:not-allowed;}.zap-field.svelte-1s5jklb {display:flex;flex-direction:column;gap:4px;min-width:0;font-size:0.9rem;}.zap-amount-input.svelte-1s5jklb {display:flex;align-items:center;gap:6px;}.zap-field.svelte-1s5jklb input:where(.svelte-1s5jklb),\n    .zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb),\n    .zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {flex:1 1 auto;min-width:0;box-sizing:border-box;padding:8px;border:1px solid var(--border-hr);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;font-size:1rem;}.zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb) {resize:vertical;}.zap-field.svelte-1s5jklb input[aria-invalid=\"true\"]:where(.svelte-1s5jklb) {border-color:var(--danger);}.zap-hint.svelte-1s5jklb {margin:0;color:var(--text-muted);font-size:0.82rem;}.zap-hint.invalid.svelte-1s5jklb {color:var(--danger);}.zap-error.svelte-1s5jklb {color:var(--danger);font-size:0.9rem;overflow-wrap:anywhere;}.zap-error.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;}.zap-error-reason.svelte-1s5jklb {margin-top:4px;color:var(--text-muted);}.zap-invoice-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-qr-link.svelte-1s5jklb {display:block;width:100%;}.zap-invoice-row.svelte-1s5jklb {display:flex;align-items:stretch;gap:6px;min-width:0;}.zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace;font-size:0.82rem;}.zap-copy-icon.svelte-1s5jklb {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-invoice-actions.svelte-1s5jklb {display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;}.zap-open-wallet.svelte-1s5jklb {color:var(--accent-color);}.zap-status.svelte-1s5jklb {display:flex;justify-content:center;color:var(--text-muted);font-size:0.9rem;}.zap-paid.svelte-1s5jklb {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 0;}.zap-paid-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-steps.svelte-1s5jklb {display:flex;flex-direction:column;gap:6px;width:min(100%, 280px);margin:4px 0 0;padding:0;list-style:none;}.zap-step.svelte-1s5jklb {display:grid;grid-template-columns:20px minmax(0, 1fr) auto;align-items:center;gap:8px;min-height:24px;}.zap-step-mark.svelte-1s5jklb {display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;}.zap-step-check.svelte-1s5jklb {width:20px;height:20px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-step-dash.svelte-1s5jklb {width:10px;height:2px;border-radius:1px;background:var(--text-muted);}.zap-step-state.svelte-1s5jklb {color:var(--text-muted);font-size:0.875rem;white-space:nowrap;}.zap-step[data-state=\"done\"].svelte-1s5jklb .zap-step-state:where(.svelte-1s5jklb) {color:var(--accent-color);}\n\n    /* Room for the longest note, so switching states does not move the dialog. */.zap-steps-note.svelte-1s5jklb {width:min(100%, 280px);min-height:calc(3 * 1.5em);margin:0;color:var(--text-muted);font-size:0.8125rem;line-height:1.5;}.zap-paid-elsewhere.svelte-1s5jklb {display:flex;flex-direction:column;align-items:stretch;gap:8px;}.zap-paid-elsewhere.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;color:var(--text-muted);font-size:0.875rem;text-align:center;}.zap-paid-icon.svelte-1s5jklb {width:48px;height:48px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function oa(e, t) {
	ne(t, !0), ae(e, aa);
	let n = () => st(_, "$_", r), [r, i] = at(), a = q(t, "open", 15, !1), o = q(t, "rxNostr", 3, void 0), s = q(t, "service", 3, on), l = q(t, "getWebLn", 3, () => sn()), u = q(t, "onOpenChange", 3, void 0), d = ut(er()), f = ut(ue(String(nn[0]))), m = ut(""), h = w.value.pubkey, v = dr({
		get target() {
			return t.target;
		},
		get relayHints() {
			return t.relayHints;
		},
		get rxNostr() {
			return o();
		},
		get service() {
			return s();
		},
		getWebLn: () => l()(),
		isAlive: () => w.value.pubkey === h,
		onStateChange: (e) => {
			X(d, e);
		},
		onPreparedAmount: (e) => {
			X(f, String(e), !0);
		}
	}), b = J(() => {
		let e = p.getReactiveEntry(t.target.pubkey)?.profile, n = e?.displayName || e?.name;
		if (n) return n;
		try {
			let e = dt.npubEncode(t.target.pubkey);
			return `${e.slice(0, 12)}…${e.slice(-4)}`;
		} catch {
			return t.target.pubkey.slice(0, 12);
		}
	}), x = J(() => U(d).phase === "loading" ? null : U(d).preparation), C = J(() => U(x) ? c(U(x).lnurlPay) : null), E = J(() => /^\d{1,10}$/.test(U(f).trim()) ? Number(U(f).trim()) : NaN), D = J(() => !!U(C) && Number.isSafeInteger(U(E)) && U(E) >= U(C).minSats && U(E) <= U(C).maxSats), O = J(() => U(x)?.lnurlPay.commentAllowed || 280), k = J(() => U(d).phase === "invoice" || U(d).phase === "paid" ? U(d).invoiceResult : null), A = J(() => U(k) ? `lightning:${U(k).invoice}` : ""), j = J(() => U(d).phase === "paid" ? U(d).receipt : "pending"), ee = J(() => ({
		pending: n()("zap.progress.statePending"),
		done: n()("zap.progress.stateDone"),
		failed: n()("zap.progress.stateFailed"),
		unwatched: n()("zap.progress.stateUnwatched")
	})[U(j)]), M = J(() => U(k) ? (U(k).amountMsat / 1e3).toLocaleString() : "");
	function P(e) {
		return n()(e.messageKey ?? `zap.errors.${e.code}`);
	}
	function oe(e) {
		e?.preventDefault(), v.submit(U(E), U(m), U(D));
	}
	async function Z() {
		return U(d).phase === "invoice" && (v.noteWalletAction(), S(U(d).invoiceResult.invoice, "zap invoice"));
	}
	function tn() {
		a(!1), rn(!1);
	}
	function rn(e) {
		e || (v.stop(), u()?.(!1));
	}
	it(() => {
		v.prepare();
	}), lt(() => {
		w.value.pubkey !== h && (v.stop(), a(!1), u()?.(!1));
	}), ct(() => {
		v.dispose();
	});
	{
		let t = (e) => {
			var t = ot(), r = G(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = J(() => n()("global.close"));
						g(e, de(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return U(t);
							},
							children: (e, t) => {
								var r = ei();
								W((e) => Y(r, "aria-label", e), [() => n()("global.close")]), F(e, r);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				ie(r, () => T, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			F(e, t);
		}, r = J(() => n()("zap.title")), i = J(() => n()("zap.description"));
		te(e, {
			onOpenChange: rn,
			get title() {
				return U(r);
			},
			get description() {
				return U(i);
			},
			contentClass: "zap-dialog",
			overlayClass: "zap-dialog-overlay",
			footerVariant: "close-button",
			get open() {
				return a();
			},
			set open(e) {
				a(e);
			},
			footer: t,
			children: (e, t) => {
				var r = ia(), i = K(r), a = K(i), o = H(a, !0), s = V(a, 2), c = K(s), l = H(c, !0), u = V(c, 2), p = (e) => {
					var t = ti(), n = H(t, !0);
					W(() => R(n, U(x).lightningAddress)), F(e, t);
				};
				z(u, (e) => {
					U(x)?.lightningAddress && e(p);
				}), L(s), L(i);
				var h = V(i, 2), _ = (e) => {
					var t = ni(), r = K(t);
					{
						let e = J(() => n()("zap.loading"));
						y(r, {
							get text() {
								return U(e);
							},
							showLoader: !0
						});
					}
					L(t), F(e, t);
				}, S = (e) => {
					var t = ii(), r = G(t), i = K(r), a = H(i, !0), o = V(i, 2), s = (e) => {
						var t = ri(), n = H(t, !0);
						W(() => R(n, U(d).error.reason)), F(e, t);
					};
					z(o, (e) => {
						U(d).error.reason && e(s);
					}), L(r);
					var c = V(r, 2), l = (e) => {
						g(e, {
							type: "button",
							variant: "secondary",
							shape: "rounded",
							className: "zap-retry-button",
							onClick: () => v.prepare(),
							children: (e, t) => {
								I();
								var r = B();
								W((e) => R(r, e), [() => n()("zap.retry")]), F(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					z(c, (e) => {
						U(d).retryable && e(l);
					}), W((e) => R(a, e), [() => P(U(d).error)]), F(e, t);
				}, w = (e) => {
					var t = ci(), r = K(t), i = K(r), a = H(i, !0), o = V(i, 2);
					se(o, 20, () => nn, (e) => e, (e, t) => {
						let n = J(() => !!U(C) && (t < U(C).minSats || t > U(C).maxSats));
						var r = ai();
						let i;
						var a = H(r, !0);
						W((e) => {
							i = re(r, 1, "zap-preset svelte-1s5jklb", null, i, { selected: U(E) === t }), Y(r, "aria-pressed", U(E) === t), r.disabled = U(n), R(a, e);
						}, [() => t.toLocaleString()]), N("click", r, () => {
							X(f, String(t), !0), v.clearInputError();
						}), F(e, r);
					}), L(o);
					var s = V(o, 2), c = K(s), l = H(c, !0), u = V(c, 2), p = K(u);
					et(p), I(2), L(u), L(s);
					var h = V(s, 2), _ = (e) => {
						var t = oi();
						let r;
						var i = H(t, !0);
						W((e) => {
							r = re(t, 1, "zap-hint svelte-1s5jklb", null, r, { invalid: !U(D) }), R(i, e);
						}, [() => n()("zap.amountRange", { values: {
							min: U(C).minSats.toLocaleString(),
							max: U(C).maxSats.toLocaleString()
						} })]), F(e, t);
					};
					z(h, (e) => {
						U(C) && e(_);
					});
					var y = V(h, 2), b = K(y), x = H(b, !0), S = V(b, 2);
					le(S), L(y), L(r);
					var w = V(r, 2), T = (e) => {
						var t = si(), n = K(t), r = H(n, !0), i = V(n, 2), a = (e) => {
							var t = ri(), n = H(t, !0);
							W(() => R(n, U(d).error.reason)), F(e, t);
						};
						z(i, (e) => {
							U(d).error.reason && e(a);
						}), L(t), W((e) => R(r, e), [() => P(U(d).error)]), F(e, t);
					};
					z(w, (e) => {
						U(d).error && e(T);
					});
					var k = V(w, 2);
					{
						let e = J(() => U(d).phase === "invoicing" || !U(D));
						g(k, {
							type: "submit",
							variant: "primary",
							shape: "rounded",
							className: "zap-submit-button",
							get disabled() {
								return U(e);
							},
							"data-testid": "zap-submit",
							children: (e, t) => {
								var r = ot(), i = G(r), a = (e) => {
									var t = B();
									W((e) => R(t, e), [() => n()("zap.creatingInvoice")]), F(e, t);
								}, o = (e) => {
									var t = B();
									W((e) => R(t, e), [() => n()("zap.send", { values: { amount: Number.isFinite(U(E)) ? U(E).toLocaleString() : "-" } })]), F(e, t);
								};
								z(i, (e) => {
									U(d).phase === "invoicing" ? e(a) : e(o, -1);
								}), F(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					L(t), W((e, t, n, i) => {
						r.disabled = U(d).phase === "invoicing", R(a, e), R(l, t), Y(p, "aria-invalid", !U(D)), R(x, n), Y(S, "maxlength", U(O)), Y(S, "placeholder", i);
					}, [
						() => n()("zap.amount"),
						() => n()("zap.customAmount"),
						() => n()("zap.comment"),
						() => n()("zap.commentPlaceholder")
					]), tt("submit", t, oe), nt(p, () => U(f), (e) => X(f, e)), nt(S, () => U(m), (e) => X(m, e)), F(e, t);
				}, T = (e) => {
					var t = ea(), r = K(t), i = H(r, !0), a = V(r, 2), o = K(a);
					{
						let e = J(() => n()("zap.qrLabel"));
						en(o, {
							get value() {
								return U(A);
							},
							get label() {
								return U(e);
							}
						});
					}
					L(a);
					var s = V(a, 2), c = K(s);
					et(c);
					var l = V(c, 2);
					{
						let e = J(() => n()("zap.copyInvoice")), t = J(() => n()("common.copySuccess"));
						g(l, {
							type: "button",
							variant: "copy",
							shape: "square",
							contentLayout: "icon",
							className: "zap-copy-button",
							get ariaLabel() {
								return U(e);
							},
							get floatingMessage() {
								return U(t);
							},
							onClick: Z,
							"data-testid": "zap-copy-invoice",
							children: (e, t) => {
								var n = li();
								F(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					L(s);
					var u = V(s, 2), f = K(u), p = (e) => {
						g(e, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							get disabled() {
								return U(d).webLnPaying;
							},
							onClick: () => v.payWithWallet(),
							"data-testid": "zap-webln-pay",
							children: (e, t) => {
								I();
								var r = B();
								W((e) => R(r, e), [() => U(d).webLnPaying ? n()("zap.paying") : n()("zap.payWithWebln")]), F(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					z(f, (e) => {
						U(d).webLnAvailable && e(p);
					});
					var m = V(f, 2), h = H(m, !0);
					L(u);
					var _ = V(u, 2), b = (e) => {
						var t = ui(), n = K(t), r = H(n, !0);
						L(t), W((e) => R(r, e), [() => P(U(d).error)]), F(e, t);
					};
					z(_, (e) => {
						U(d).error && e(b);
					});
					var x = V(_, 2), S = K(x), C = (e) => {
						var t = B();
						W((e) => R(t, e), [() => n()("zap.receiptNotConfirmed")]), F(e, t);
					}, w = (e) => {
						{
							let t = J(() => n()("zap.waitingPayment"));
							y(e, {
								get text() {
									return U(t);
								},
								showLoader: !0,
								variant: "spinner",
								loaderSize: 18
							});
						}
					}, T = (e) => {
						var t = B();
						W((e) => R(t, e), [() => n()("zap.payInWallet")]), F(e, t);
					};
					z(S, (e) => {
						U(d).watch === "watchEnded" ? e(C) : U(d).watch === "watching" ? e(w, 1) : e(T, -1);
					}), L(x);
					var E = V(x, 2), D = (e) => {
						var t = di(), r = K(t), i = H(r, !0), a = V(r, 2);
						g(a, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							onClick: tn,
							"data-testid": "zap-close-after-paying",
							children: (e, t) => {
								I();
								var r = B();
								W((e) => R(r, e), [() => n()("zap.closeAfterPaying")]), F(e, r);
							},
							$$slots: { default: !0 }
						}), L(t), W((e) => R(i, e), [() => n()("zap.paidElsewhereHint")]), F(e, t);
					};
					z(E, (e) => {
						U(d).showPaidElsewhereHint && e(D);
					});
					var O = V(E, 2);
					g(O, {
						type: "button",
						variant: "secondary",
						shape: "rounded",
						className: "zap-back-button",
						onClick: () => v.backToInput(),
						children: (e, t) => {
							I();
							var r = B();
							W((e) => R(r, e), [() => n()("zap.changeAmount")]), F(e, r);
						},
						$$slots: { default: !0 }
					}), L(t), W((e, t, n, r) => {
						R(i, e), Y(a, "href", U(A)), Y(a, "aria-label", t), ce(c, U(d).invoiceResult.invoice), Y(c, "aria-label", n), Y(m, "href", U(A)), R(h, r);
					}, [
						() => n()("zap.invoiceAmount", { values: { amount: U(M) } }),
						() => n()("zap.openWallet"),
						() => n()("zap.invoice"),
						() => n()("zap.openWallet")
					]), N("click", a, () => v.noteWalletAction()), N("click", m, () => v.noteWalletAction()), F(e, t);
				}, k = (e) => {
					var t = ra(), r = V(K(t), 2), i = H(r, !0), a = V(r, 2), o = K(a), s = V(K(o), 2), c = H(s, !0), l = V(s, 2), u = H(l, !0);
					L(o);
					var d = V(o, 2), f = K(d), p = K(f), m = (e) => {
						y(e, {
							text: !1,
							showLoader: !0,
							variant: "spinner",
							loaderSize: 14,
							ariaHidden: !0
						});
					}, h = (e) => {
						var t = ta();
						F(e, t);
					}, g = (e) => {
						var t = na();
						F(e, t);
					};
					z(p, (e) => {
						U(j) === "pending" ? e(m) : U(j) === "done" ? e(h, 1) : e(g, -1);
					}), L(f);
					var _ = V(f, 2), v = H(_, !0), b = V(_, 2), x = H(b, !0);
					L(d), L(a);
					var S = V(a, 2), C = H(S, !0);
					L(t), W((e, n, r, a, o) => {
						Y(t, "data-receipt-state", U(j)), R(i, e), R(c, n), R(u, r), Y(d, "data-state", U(j)), R(v, a), R(x, U(ee)), R(C, o);
					}, [
						() => n()("zap.progress.sent", { values: { amount: U(M) } }),
						() => n()("zap.progress.payment"),
						() => n()("zap.progress.stateDone"),
						() => n()("zap.progress.receipt"),
						() => n()(`zap.progress.note.${U(j)}`)
					]), F(e, t);
				};
				z(h, (e) => {
					U(d).phase === "loading" ? e(_) : U(d).phase === "unavailable" ? e(S, 1) : U(d).phase === "input" || U(d).phase === "invoicing" ? e(w, 2) : U(d).phase === "invoice" ? e(T, 3) : U(d).phase === "paid" && e(k, 4);
				}), L(r), W((e) => {
					Y(r, "data-phase", U(d).phase), R(o, e), R(l, U(b));
				}, [() => n()("zap.title")]), F(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	rt(), i();
}
oe(["click"]);
export { oa as default };

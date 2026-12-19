import { $ as e, At as t, D as n, F as r, Ft as i, It as a, J as o, K as s, M as c, Q as l, R as u, S as d, Tt as f, U as p, V as m, Z as h, _t as g, a as _, b as v, et as y, g as b, gt as x, ht as S, it as C, kt as w, lt as T, mt as E, n as D, o as O, pt as k, q as A, r as j, s as ee, t as M, ut as N, wt as P, x as F, xt as I, yt as L } from "./index-client-BT0G1IZp.js";
import { a as R } from "./esm-D0lnBI_d.js";
import { n as z } from "./relayConfigUtils-DCjtcA7g.js";
import { Y as te } from "./create-id-CKC7oW-9.js";
import { d as ne, h as re, r as B } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { c as ie, n as ae, o as oe, r as se, s as V } from "./parentClientAuthService-aW-xXED_.js";
import { d as H } from "./ehagakiDb-Db6fb6pk.js";
import { r as U } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { r as ce } from "./authStore.svelte-mgRwc_mX.js";
import { a as le } from "./query-ek3--mC4.js";
import { n as W, t as ue } from "./signedEventResultValidator-BzoY3cr9.js";
import { t as G } from "./Button-9_UETx-2.js";
import { _ as K, f as q, g as J, h as Y, m as de, n as X, t as fe, y as pe } from "./zapReceipt-B7TKK55k.js";
import { i as me, n as Z, r as he, s as ge } from "./zapRecipientResolver-By7FjFSL.js";
import { t as _e } from "./LoadingPlaceholder-B958_92K.js";
import { a as ve } from "./clipboardUtils-kYAPKACk.js";
import { t as ye } from "./nip65RelayDirectory-CPoI7TIK.js";
import { Tt as be, X as xe, xt as Se } from "./App-CJLvP9Ut.js";
import { t as Ce } from "./QrCodeDisplay-Djs-Dyl9.js";
var we = 3e3, Te = [
	21,
	100,
	500,
	1e3,
	5e3,
	1e4
];
function Ee() {
	let e = be.value;
	return e ? z.extractReadRelays(e) : [];
}
async function De(e, t) {
	if (!t.rxNostr) return [];
	try {
		return (await ye(t.rxNostr).lookup(e, {
			discoveryRelays: t.relayHints,
			deadlineAt: Date.now() + we
		})).readRelays;
	} catch {
		return [];
	}
}
var Oe = new class {
	pending = null;
	deps;
	recipientResolver;
	constructor(e = {}) {
		this.recipientResolver = Z(e), this.deps = {
			authStateStore: e.authStateStore ?? ce,
			keyManager: e.keyManager ?? oe,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => se.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => ae.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? H,
			getOwnReadRelays: e.getOwnReadRelays ?? Ee,
			lookupRecipientReadRelays: e.lookupRecipientReadRelays ?? De,
			fetch: e.fetch,
			now: e.now ?? Date.now
		};
	}
	async prepare(e) {
		let t = U(e.target);
		if (!t || !ge(t.event.kind)) throw new q("invalid_zap_target");
		let n = t.event, r = n.pubkey, i = z.sanitizeExternalRelayUrls(e.relayHints, { limit: z.EXTERNAL_INPUT_RELAY_LIMIT }), [a, o] = await Promise.all([this.recipientResolver.resolve(r, {
			rxNostr: e.rxNostr,
			relayHints: i,
			signal: e.signal
		}), he(this.deps.lookupRecipientReadRelays(r, {
			rxNostr: e.rxNostr,
			relayHints: i
		}), e.signal)]);
		if (e.signal?.aborted) throw new q("zap_aborted");
		let s = z.sanitizeExternalRelayUrls([
			...this.deps.getOwnReadRelays(),
			...o,
			...i
		], { limit: 8 });
		return {
			target: n,
			recipientPubkey: r,
			lightningAddress: a.lightningAddress,
			lnurlPay: a.lnurlPay,
			relays: s
		};
	}
	async createInvoice(e) {
		if (this.pending) throw new q("zap_busy");
		let t = Symbol("zap-request");
		this.pending = t;
		try {
			let t = this.deps.authStateStore.value, n = t.pubkey;
			if (!t.isAuthenticated || t.type === "npub" || !n) throw new q("nostr_not_ready");
			let r = () => re(this.deps.authStateStore.value, t) && t.isAuthenticated && t.pubkey === n && e.isCurrent() && !e.signal?.aborted, i = () => {
				if (!r()) throw new q("zap_stale");
			};
			i();
			let { preparation: a } = e, o = U(a.target);
			if (!o || !ge(o.event.kind)) throw new q("invalid_zap_target");
			let s = e.amountSats, c = s * 1e3;
			if (!Number.isSafeInteger(s) || s <= 0 || !Y(c, a.lnurlPay)) throw new q("amount_out_of_range");
			let l = a.lnurlPay.commentAllowed || 280, u = Array.from(e.comment.trim()).slice(0, l).join(""), d = {
				...pe({
					event: o.event,
					amount: c,
					comment: u,
					relays: a.relays
				}),
				created_at: Math.floor(this.deps.now() / 1e3)
			}, f = ie({
				auth: t,
				pubkey: n,
				isActive: r,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => B(this.deps.authStateStore, e, t),
					getSecretKey: (e) => V(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), p = f instanceof Promise ? await he(f, e.signal) : f;
			if (i(), !p.ok) throw new q("nostr_sign_event_not_supported");
			let m = ue(d), h = await he(p.signer.signEvent(m.signerTemplate), e.signal);
			i();
			let g = W(m.expectedTemplate, h, n), { invoice: _, verifyUrl: v } = await K(a.lnurlPay.callback, {
				amountMsat: c,
				zapRequestJson: JSON.stringify(g),
				fetch: this.deps.fetch,
				signal: e.signal
			});
			return i(), {
				invoice: _,
				amountMsat: c,
				zapRequest: g,
				verifyUrl: v
			};
		} catch (e) {
			if (e instanceof q) throw e;
			let t = ne(e);
			throw t ? new q("zap_error", { messageKey: t }) : new q("zap_error");
		} finally {
			this.pending === t && (this.pending = null);
		}
	}
	async isInvoicePaid(e, t) {
		return e.verifyUrl ? J(e.verifyUrl, e.invoice, {
			fetch: this.deps.fetch,
			signal: t
		}) : !1;
	}
}();
function ke(e = typeof window < "u" ? window : void 0) {
	let t = e?.webln;
	return !t || typeof t.enable != "function" || typeof t.sendPayment != "function" ? null : t;
}
async function Ae(e, t) {
	await e.enable(), await e.sendPayment(t);
}
var je = 2e4, Me = 4e3, Ne = /* @__PURE__ */ new Set([
	"profile_not_found",
	"lnurl_fetch_failed",
	"lnurl_invalid_response",
	"zap_error"
]);
function Pe() {
	return { phase: "loading" };
}
function Fe(e) {
	return Ne.has(e);
}
function Ie(e) {
	return e instanceof q ? {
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
function Le(e) {
	return e === "watching" ? "pending" : e === "watchEnded" ? "failed" : "unwatched";
}
function Re(e) {
	return e.watch === "watching" || e.verifying || e.webLnPaying;
}
function ze(e, t, n) {
	let r = e.findIndex((e) => e.result === t);
	if (r === -1) return null;
	let i = n(e[r]);
	return Re(i) ? e.map((e, t) => t === r ? i : e) : e.filter((e, t) => t !== r);
}
function $(e) {
	return e.phase === "input" || e.phase === "invoicing" || e.phase === "invoice";
}
function Be(e, t, n) {
	let r = e.phase === "invoice" && e.invoiceResult === t, i = r ? void 0 : e.backgroundInvoices.find((e) => e.result === t);
	if (!r && !i) return Q(e);
	let a = r ? e.watch : i.watch, o = r ? e.verifying : i.verifying, s = n === "receipt" ? "done" : Le(a), c = [];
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
function Ve(e, t) {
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
				retryable: Fe(t.error.code)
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
			}, n = Re(t) ? [...e.backgroundInvoices, t] : e.backgroundInvoices;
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
		case "weblnSucceeded": return $(e) ? Be(e, t.invoiceResult, "webln") : Q(e);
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
			let n = ze(e.backgroundInvoices, t.invoiceResult, (e) => ({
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
		case "lud21Paid": return $(e) ? Be(e, t.invoiceResult, "lud21") : Q(e);
		case "receiptMatched": return e.phase === "paid" ? e.invoiceResult !== t.invoiceResult || e.receipt !== "pending" ? Q(e) : {
			state: {
				...e,
				receipt: "done"
			},
			effects: [{
				type: "stopReceiptWatch",
				invoiceResult: t.invoiceResult
			}]
		} : $(e) ? Be(e, t.invoiceResult, "receipt") : Q(e);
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
			let n = ze(e.backgroundInvoices, t.invoiceResult, (e) => ({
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
			let n = ze(e.backgroundInvoices, t.invoiceResult, (e) => ({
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
var He = 6e5, Ue = 60;
function We(e, t) {
	if (!e || e.kind !== 9735 || e.pubkey !== t.receiptSignerPubkey || X(e, "bolt11")?.trim().toLowerCase() !== t.invoice || X(e, "e") !== t.targetEventId || X(e, "p") !== t.recipientPubkey) return !1;
	let n = X(e, "description");
	if (!n) return !1;
	try {
		return JSON.parse(n)?.id === t.zapRequestId;
	} catch {
		return !1;
	}
}
function Ge(e) {
	let t = !0, n, r, i = () => {
		t && (t = !1, r !== void 0 && clearTimeout(r), n?.unsubscribe(), n = void 0);
	};
	try {
		let a = le();
		if (n = e.rxNostr.use(a, { on: e.relays.length > 0 ? { relays: e.relays } : { defaultReadRelays: !0 } }).subscribe({
			next: (n) => {
				if (!t) return;
				let r = n.event;
				r && We(r, e) && (i(), e.onPaid(r));
			},
			error: () => void 0
		}), !t) return n?.unsubscribe(), i;
		a.emit({
			kinds: [fe],
			"#e": [e.targetEventId],
			"#p": [e.recipientPubkey],
			since: Math.max(0, e.sinceSec - Ue)
		}), r = setTimeout(() => {
			t && (i(), e.onTimeout?.());
		}, e.timeoutMs ?? 6e5);
	} catch {
		i();
	}
	return i;
}
function Ke(e) {
	let t = Pe(), n = !1, r = 0, i = null, a, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new WeakMap();
	function c() {
		return !n && (e.isAlive?.() ?? !0);
	}
	function l(e) {
		return r === e && c();
	}
	function u() {
		a !== void 0 && clearTimeout(a), a = void 0;
	}
	function d(e) {
		let t = o.get(e);
		t && t.stopReceipt === null && t.verifyTimer === void 0 && t.verifyController === null && o.delete(e);
	}
	function f(e) {
		let t = o.get(e);
		return t || (t = {
			stopReceipt: null,
			verifyController: null
		}, o.set(e, t)), t;
	}
	function p(e) {
		let t = o.get(e);
		if (!t) return;
		let n = t.stopReceipt;
		t.stopReceipt = null, n?.(), d(e);
	}
	function m(e) {
		let t = o.get(e);
		t && (t.verifyTimer !== void 0 && clearTimeout(t.verifyTimer), t.verifyTimer = void 0, t.verifyController?.abort(), t.verifyController = null, d(e));
	}
	function h(e) {
		m(e), p(e);
	}
	function g() {
		i?.abort(), i = null;
	}
	function _() {
		g(), u();
		for (let e of [...o.keys()]) h(e);
	}
	function v(i) {
		if (n) return;
		let a = r, o = t, { state: s, effects: c } = Ve(o, i);
		s !== o && (t = s, e.onStateChange(s));
		for (let e of c) {
			if (!l(a)) break;
			T(e, a);
		}
	}
	async function y(t) {
		g();
		let n = new AbortController();
		i = n;
		try {
			let r = await e.service.prepare({
				target: e.target,
				relayHints: e.relayHints,
				rxNostr: e.rxNostr,
				signal: n.signal
			});
			if (n.signal.aborted || !l(t)) return;
			let { minSats: i, maxSats: a } = de(r.lnurlPay);
			if (v({
				type: "prepareSucceeded",
				preparation: r,
				minSats: i,
				maxSats: a
			}), i <= a && l(t)) {
				let t = Te.find((e) => e >= i && e <= a);
				e.onPreparedAmount?.(t ?? i);
			}
		} catch (e) {
			if (n.signal.aborted || !l(t)) return;
			v({
				type: "prepareFailed",
				error: Ie(e)
			});
		} finally {
			i === n && (i = null);
		}
	}
	async function b(t, n, r, a) {
		g();
		let o = new AbortController();
		i = o;
		try {
			let i = await e.service.createInvoice({
				preparation: n,
				amountSats: r,
				comment: a,
				isCurrent: () => l(t) && !o.signal.aborted,
				signal: o.signal
			});
			if (o.signal.aborted || !l(t)) return;
			let c = e.getWebLn();
			c && s.set(i, c), v({
				type: "invoiceCreated",
				invoiceResult: i,
				hasRelayRuntime: !!e.rxNostr,
				canVerify: !!e.service.isInvoicePaid,
				webLnAvailable: !!c
			});
		} catch (e) {
			if (o.signal.aborted || !l(t)) return;
			v({
				type: "invoiceFailed",
				error: Ie(e)
			});
		} finally {
			i === o && (i = null);
		}
	}
	function x(t, n, r) {
		if (!e.rxNostr) return;
		let i = f(r);
		i.stopReceipt?.();
		let a = !1, s = Ge({
			rxNostr: e.rxNostr,
			relays: n.relays,
			invoice: r.invoice,
			zapRequestId: r.zapRequest.id,
			receiptSignerPubkey: n.lnurlPay.nostrPubkey,
			targetEventId: n.target.id,
			recipientPubkey: n.recipientPubkey,
			sinceSec: r.zapRequest.created_at,
			onPaid: () => {
				a = !0, o.get(r) === i && (i.stopReceipt = null, d(r)), l(t) && v({
					type: "receiptMatched",
					invoiceResult: r
				});
			},
			onTimeout: () => {
				a = !0, o.get(r) === i && (i.stopReceipt = null, d(r)), l(t) && v({
					type: "watchTimeout",
					invoiceResult: r
				});
			}
		});
		!a && o.get(r) === i && l(t) ? i.stopReceipt = s : s();
	}
	function S(t, n) {
		if (!n.verifyUrl || !e.service.isInvoicePaid) return;
		let r = f(n), i = Date.now() + He, a = async () => {
			if (r.verifyTimer = void 0, !l(t) || o.get(n) !== r) return;
			let s = new AbortController();
			r.verifyController = s;
			let c = await e.service.isInvoicePaid(n, s.signal).catch(() => !1);
			!s.signal.aborted && l(t) && o.get(n) === r && (r.verifyController = null, c ? v({
				type: "lud21Paid",
				invoiceResult: n
			}) : Date.now() < i ? r.verifyTimer = setTimeout(a, Me) : (d(n), v({
				type: "verifyEnded",
				invoiceResult: n
			})));
		};
		r.verifyTimer = setTimeout(a, Me);
	}
	function C(e, t) {
		u(), a = setTimeout(() => {
			a = void 0, l(e) && v({
				type: "hintTimerFired",
				invoiceResult: t
			});
		}, je);
	}
	async function w(e, t) {
		let n = s.get(t);
		if (!n) l(e) && v({
			type: "weblnFailed",
			invoiceResult: t
		});
		else try {
			if (await Ae(n, t.invoice), !l(e)) return;
			v({
				type: "weblnSucceeded",
				invoiceResult: t
			});
		} catch {
			if (!l(e)) return;
			v({
				type: "weblnFailed",
				invoiceResult: t
			});
		}
	}
	function T(e, t) {
		switch (e.type) {
			case "stopAll":
				_();
				return;
			case "runPrepare":
				y(t);
				return;
			case "runCreateInvoice":
				b(t, e.preparation, e.amountSats, e.comment);
				return;
			case "startReceiptWatch":
				x(t, e.preparation, e.invoiceResult);
				return;
			case "startLud21Poll":
				S(t, e.invoiceResult);
				return;
			case "stopReceiptWatch":
				p(e.invoiceResult);
				return;
			case "stopLud21Poll":
				m(e.invoiceResult);
				return;
			case "stopMonitor":
				h(e.invoiceResult);
				return;
			case "startHintTimer":
				C(t, e.invoiceResult);
				return;
			case "stopHintTimer":
				u();
				return;
			case "abortCreateInvoice":
				g();
				return;
			case "runWebLnPay":
				w(t, e.invoiceResult);
				return;
		}
	}
	function E(e) {
		c() && v(e);
	}
	return {
		getState: () => t,
		getActiveMonitorCount: () => o.size,
		prepare: () => E({ type: "prepareStarted" }),
		submit: (e, t, n) => E({
			type: "submitAmount",
			amountSats: e,
			comment: t,
			validRange: n
		}),
		clearInputError: () => E({ type: "clearInputError" }),
		backToInput: () => E({ type: "backToInput" }),
		noteWalletAction: () => E({ type: "walletAction" }),
		payWithWallet: () => E({ type: "weblnRequested" }),
		stop: () => {
			r += 1, _();
		},
		dispose: () => {
			n = !0, r += 1, _();
		}
	};
}
var qe = o("<div class=\"xmark-icon svg-icon svelte-1s5jklb\"></div>"), Je = o("<span class=\"zap-recipient-address svelte-1s5jklb\"> </span>"), Ye = o("<div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div>"), Xe = o("<p class=\"zap-error-reason svelte-1s5jklb\"> </p>"), Ze = o("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div> <!>", 1), Qe = o("<button type=\"button\"> </button>"), $e = o("<p id=\"zap-amount-range\"> </p>"), et = o("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), tt = o("<form class=\"zap-form svelte-1s5jklb\" novalidate=\"\"><fieldset class=\"zap-amount-fieldset svelte-1s5jklb\"><legend class=\"svelte-1s5jklb\"> </legend> <div class=\"zap-presets svelte-1s5jklb\"></div> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <span class=\"zap-amount-input svelte-1s5jklb\"><input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]*\" autocomplete=\"off\" aria-describedby=\"zap-amount-range\" data-testid=\"zap-amount-input\" class=\"svelte-1s5jklb\"/> <span aria-hidden=\"true\">sats</span></span></label> <!> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <textarea rows=\"2\" data-testid=\"zap-comment-input\" class=\"svelte-1s5jklb\"></textarea></label></fieldset> <!> <!></form>"), nt = o("<div class=\"zap-copy-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div>"), rt = o("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p></div>"), it = o("<div class=\"zap-paid-elsewhere svelte-1s5jklb\" data-testid=\"zap-paid-elsewhere\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), at = o("<div class=\"zap-invoice svelte-1s5jklb\" data-testid=\"zap-invoice\"><p class=\"zap-invoice-amount svelte-1s5jklb\"> </p> <a class=\"zap-qr-link svelte-1s5jklb\" data-testid=\"zap-qr-link\"><!></a> <div class=\"zap-invoice-row svelte-1s5jklb\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" data-testid=\"zap-invoice-text\" class=\"svelte-1s5jklb\"/> <!></div> <div class=\"zap-invoice-actions svelte-1s5jklb\"><!> <a class=\"zap-open-wallet svelte-1s5jklb\" data-testid=\"zap-open-wallet\"> </a></div> <!> <div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div> <!> <!></div>"), ot = o("<span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span>"), st = o("<span class=\"zap-step-dash svelte-1s5jklb\"></span>"), ct = o("<div class=\"zap-paid svelte-1s5jklb\" data-testid=\"zap-paid\"><div class=\"zap-paid-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div> <p class=\"zap-paid-amount svelte-1s5jklb\"> </p> <ol class=\"zap-steps svelte-1s5jklb\" aria-live=\"polite\"><li class=\"zap-step svelte-1s5jklb\" data-step=\"payment\" data-state=\"done\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li> <li class=\"zap-step svelte-1s5jklb\" data-step=\"receipt\" data-testid=\"zap-step-receipt\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><!></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li></ol> <p class=\"zap-steps-note svelte-1s5jklb\"> </p></div>"), lt = o("<div class=\"zap-dialog-body svelte-1s5jklb\" data-testid=\"zap-dialog\"><div class=\"zap-heading svelte-1s5jklb\"><h2 class=\"svelte-1s5jklb\"> </h2> <p class=\"zap-recipient svelte-1s5jklb\"><span class=\"zap-recipient-name svelte-1s5jklb\"> </span> <!></p></div> <!></div>"), ut = {
	hash: "svelte-1s5jklb",
	code: ".xmark-icon.svelte-1s5jklb {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    /* Zap opens from the history, notification and target dialogs, which are\n       separate dialog roots on the same base layer. Raise it above them so its\n       overlay dims the dialog underneath. */.dialog-overlay.zap-dialog-overlay {z-index:120;}.dialog.zap-dialog {max-width:min(420px, calc(100% - 10px));z-index:121;}.zap-dialog-body.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;width:100%;min-width:0;box-sizing:border-box;text-align:start;}.zap-heading.svelte-1s5jklb h2:where(.svelte-1s5jklb) {margin:0;font-size:1.1rem;}.zap-recipient.svelte-1s5jklb {display:flex;flex-wrap:wrap;gap:0 8px;margin:4px 0 0;min-width:0;color:var(--text-muted);font-size:0.9rem;}.zap-recipient-name.svelte-1s5jklb {color:var(--text);font-weight:600;overflow-wrap:anywhere;}.zap-recipient-address.svelte-1s5jklb {overflow-wrap:anywhere;}.zap-form.svelte-1s5jklb,\n    .zap-invoice.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;min-width:0;}.zap-amount-fieldset.svelte-1s5jklb {display:flex;flex-direction:column;gap:10px;min-width:0;margin:0;padding:0;border:0;}.zap-amount-fieldset.svelte-1s5jklb legend:where(.svelte-1s5jklb) {padding:0;margin-bottom:6px;font-weight:600;}.zap-presets.svelte-1s5jklb {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:6px;}.zap-preset.svelte-1s5jklb {min-width:0;min-height:40px;padding:6px 4px;border:1px solid var(--border-hr);border-radius:6px;background:transparent;color:var(--text);font:inherit;cursor:pointer;}.zap-preset.selected.svelte-1s5jklb {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color) 16%, transparent);font-weight:600;}.zap-preset.svelte-1s5jklb:disabled {opacity:0.45;cursor:not-allowed;}.zap-field.svelte-1s5jklb {display:flex;flex-direction:column;gap:4px;min-width:0;font-size:0.9rem;}.zap-amount-input.svelte-1s5jklb {display:flex;align-items:center;gap:6px;}.zap-field.svelte-1s5jklb input:where(.svelte-1s5jklb),\n    .zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb),\n    .zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {flex:1 1 auto;min-width:0;box-sizing:border-box;padding:8px;border:1px solid var(--border-hr);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;font-size:1rem;}.zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb) {resize:vertical;}.zap-field.svelte-1s5jklb input[aria-invalid=\"true\"]:where(.svelte-1s5jklb) {border-color:var(--danger);}.zap-hint.svelte-1s5jklb {margin:0;color:var(--text-muted);font-size:0.82rem;}.zap-hint.invalid.svelte-1s5jklb {color:var(--danger);}.zap-error.svelte-1s5jklb {color:var(--danger);font-size:0.9rem;overflow-wrap:anywhere;}.zap-error.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;}.zap-error-reason.svelte-1s5jklb {margin-top:4px;color:var(--text-muted);}.zap-invoice-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-qr-link.svelte-1s5jklb {display:block;width:100%;}.zap-invoice-row.svelte-1s5jklb {display:flex;align-items:stretch;gap:6px;min-width:0;}.zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace;font-size:0.82rem;}.zap-copy-icon.svelte-1s5jklb {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-invoice-actions.svelte-1s5jklb {display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;}.zap-open-wallet.svelte-1s5jklb {color:var(--accent-color);}.zap-status.svelte-1s5jklb {display:flex;justify-content:center;color:var(--text-muted);font-size:0.9rem;}.zap-paid.svelte-1s5jklb {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 0;}.zap-paid-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-steps.svelte-1s5jklb {display:flex;flex-direction:column;gap:6px;width:min(100%, 280px);margin:4px 0 0;padding:0;list-style:none;}.zap-step.svelte-1s5jklb {display:grid;grid-template-columns:20px minmax(0, 1fr) auto;align-items:center;gap:8px;min-height:24px;}.zap-step-mark.svelte-1s5jklb {display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;}.zap-step-check.svelte-1s5jklb {width:20px;height:20px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-step-dash.svelte-1s5jklb {width:10px;height:2px;border-radius:1px;background:var(--text-muted);}.zap-step-state.svelte-1s5jklb {color:var(--text-muted);font-size:0.875rem;white-space:nowrap;}.zap-step[data-state=\"done\"].svelte-1s5jklb .zap-step-state:where(.svelte-1s5jklb) {color:var(--accent-color);}\n\n    /* Room for the longest note, so switching states does not move the dialog. */.zap-steps-note.svelte-1s5jklb {width:min(100%, 280px);min-height:calc(3 * 1.5em);margin:0;color:var(--text-muted);font-size:0.8125rem;line-height:1.5;}.zap-paid-elsewhere.svelte-1s5jklb {display:flex;flex-direction:column;align-items:stretch;gap:8px;}.zap-paid-elsewhere.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;color:var(--text-muted);font-size:0.875rem;text-align:center;}.zap-paid-icon.svelte-1s5jklb {width:48px;height:48px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function dt(o, l) {
	t(l, !0), c(o, ut);
	let z = () => ee(te, "$_", ne), [ne, re] = O(), B = j(l, "open", 15, !1), ie = j(l, "rxNostr", 3, void 0), ae = j(l, "service", 3, Oe), oe = j(l, "getWebLn", 3, () => ke()), se = j(l, "onOpenChange", 3, void 0), V = I(Pe()), H = I(g(String(Te[0]))), U = I(""), le = ce.value.pubkey, W = Ke({
		get target() {
			return l.target;
		},
		get relayHints() {
			return l.relayHints;
		},
		get rxNostr() {
			return ie();
		},
		get service() {
			return ae();
		},
		getWebLn: () => oe()(),
		isAlive: () => ce.value.pubkey === le,
		onStateChange: (e) => {
			L(V, e);
		},
		onPreparedAmount: (e) => {
			L(H, String(e), !0);
		}
	}), ue = P(() => {
		let e = me.getReactiveEntry(l.target.pubkey)?.profile, t = e?.displayName || e?.name;
		if (t) return t;
		try {
			let e = R.npubEncode(l.target.pubkey);
			return `${e.slice(0, 12)}…${e.slice(-4)}`;
		} catch {
			return l.target.pubkey.slice(0, 12);
		}
	}), K = P(() => C(V).phase === "loading" ? null : C(V).preparation), q = P(() => C(K) ? de(C(K).lnurlPay) : null), J = P(() => /^\d{1,10}$/.test(C(H).trim()) ? Number(C(H).trim()) : NaN), Y = P(() => !!C(q) && Number.isSafeInteger(C(J)) && C(J) >= C(q).minSats && C(J) <= C(q).maxSats), X = P(() => C(K)?.lnurlPay.commentAllowed || 280), fe = P(() => C(V).phase === "invoice" || C(V).phase === "paid" ? C(V).invoiceResult : null), pe = P(() => C(fe) ? `lightning:${C(fe).invoice}` : ""), Z = P(() => C(V).phase === "paid" ? C(V).receipt : "pending"), he = P(() => ({
		pending: z()("zap.progress.statePending"),
		done: z()("zap.progress.stateDone"),
		failed: z()("zap.progress.stateFailed"),
		unwatched: z()("zap.progress.stateUnwatched")
	})[C(Z)]), ge = P(() => C(fe) ? (C(fe).amountMsat / 1e3).toLocaleString() : "");
	function ye(e) {
		return z()(e.messageKey ?? `zap.errors.${e.code}`);
	}
	function be(e) {
		e?.preventDefault(), W.submit(C(J), C(U), C(Y));
	}
	async function we() {
		return C(V).phase === "invoice" && (W.noteWalletAction(), ve(C(V).invoiceResult.invoice, "zap invoice"));
	}
	function Ee() {
		B(!1), De(!1);
	}
	function De(e) {
		e || (W.stop(), se()?.(!1));
	}
	D(() => {
		W.prepare();
	}), N(() => {
		ce.value.pubkey !== le && (W.stop(), B(!1), se()?.(!1));
	}), M(() => {
		W.dispose();
	});
	{
		let t = (e) => {
			var t = A(), n = E(t);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = P(() => z()("global.close"));
						G(e, _(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return C(t);
							},
							children: (e, t) => {
								var n = qe();
								T((e) => F(n, "aria-label", e), [() => z()("global.close")]), s(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				r(n, () => Se, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			s(e, t);
		}, c = P(() => z()("zap.title")), l = P(() => z()("zap.description"));
		xe(o, {
			onOpenChange: De,
			get title() {
				return C(c);
			},
			get description() {
				return C(l);
			},
			contentClass: "zap-dialog",
			overlayClass: "zap-dialog-overlay",
			footerVariant: "close-button",
			get open() {
				return B();
			},
			set open(e) {
				B(e);
			},
			footer: t,
			children: (t, r) => {
				var o = lt(), c = k(o), l = k(c), g = S(l, !0), _ = x(l, 2), w = k(_), D = S(w, !0), O = x(w, 2), j = (e) => {
					var t = Je(), n = S(t, !0);
					T(() => p(n, C(K).lightningAddress)), s(e, t);
				};
				m(O, (e) => {
					C(K)?.lightningAddress && e(j);
				}), a(_), a(c);
				var ee = x(c, 2), M = (e) => {
					var t = Ye(), n = k(t);
					{
						let e = P(() => z()("zap.loading"));
						_e(n, {
							get text() {
								return C(e);
							},
							showLoader: !0
						});
					}
					a(t), s(e, t);
				}, N = (e) => {
					var t = Ze(), n = E(t), r = k(n), o = S(r, !0), c = x(r, 2), l = (e) => {
						var t = Xe(), n = S(t, !0);
						T(() => p(n, C(V).error.reason)), s(e, t);
					};
					m(c, (e) => {
						C(V).error.reason && e(l);
					}), a(n);
					var u = x(n, 2), d = (e) => {
						G(e, {
							type: "button",
							variant: "secondary",
							shape: "rounded",
							className: "zap-retry-button",
							onClick: () => W.prepare(),
							children: (e, t) => {
								i();
								var n = h();
								T((e) => p(n, e), [() => z()("zap.retry")]), s(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					m(u, (e) => {
						C(V).retryable && e(d);
					}), T((e) => p(o, e), [() => ye(C(V).error)]), s(e, t);
				}, I = (t) => {
					var r = tt(), o = k(r), c = k(o), l = S(c, !0), d = x(c, 2);
					u(d, 20, () => Te, (e) => e, (t, r) => {
						let i = P(() => !!C(q) && (r < C(q).minSats || r > C(q).maxSats));
						var a = Qe();
						let o;
						var c = S(a, !0);
						T((e) => {
							o = n(a, 1, "zap-preset svelte-1s5jklb", null, o, { selected: C(J) === r }), F(a, "aria-pressed", C(J) === r), a.disabled = C(i), p(c, e);
						}, [() => r.toLocaleString()]), e("click", a, () => {
							L(H, String(r), !0), W.clearInputError();
						}), s(t, a);
					}), a(d);
					var g = x(d, 2), _ = k(g), w = S(_, !0), D = x(_, 2), O = k(D);
					v(O), i(2), a(D), a(g);
					var j = x(g, 2), ee = (e) => {
						var t = $e();
						let r;
						var i = S(t, !0);
						T((e) => {
							r = n(t, 1, "zap-hint svelte-1s5jklb", null, r, { invalid: !C(Y) }), p(i, e);
						}, [() => z()("zap.amountRange", { values: {
							min: C(q).minSats.toLocaleString(),
							max: C(q).maxSats.toLocaleString()
						} })]), s(e, t);
					};
					m(j, (e) => {
						C(q) && e(ee);
					});
					var M = x(j, 2), N = k(M), I = S(N, !0), R = x(N, 2);
					f(R), a(M), a(o);
					var te = x(o, 2), ne = (e) => {
						var t = et(), n = k(t), r = S(n, !0), i = x(n, 2), o = (e) => {
							var t = Xe(), n = S(t, !0);
							T(() => p(n, C(V).error.reason)), s(e, t);
						};
						m(i, (e) => {
							C(V).error.reason && e(o);
						}), a(t), T((e) => p(r, e), [() => ye(C(V).error)]), s(e, t);
					};
					m(te, (e) => {
						C(V).error && e(ne);
					});
					var re = x(te, 2);
					{
						let e = P(() => C(V).phase === "invoicing" || !C(Y));
						G(re, {
							type: "submit",
							variant: "primary",
							shape: "rounded",
							className: "zap-submit-button",
							get disabled() {
								return C(e);
							},
							"data-testid": "zap-submit",
							children: (e, t) => {
								var n = A(), r = E(n), i = (e) => {
									var t = h();
									T((e) => p(t, e), [() => z()("zap.creatingInvoice")]), s(e, t);
								}, a = (e) => {
									var t = h();
									T((e) => p(t, e), [() => z()("zap.send", { values: { amount: Number.isFinite(C(J)) ? C(J).toLocaleString() : "-" } })]), s(e, t);
								};
								m(r, (e) => {
									C(V).phase === "invoicing" ? e(i) : e(a, -1);
								}), s(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					a(r), T((e, t, n, r) => {
						o.disabled = C(V).phase === "invoicing", p(l, e), p(w, t), F(O, "aria-invalid", !C(Y)), p(I, n), F(R, "maxlength", C(X)), F(R, "placeholder", r);
					}, [
						() => z()("zap.amount"),
						() => z()("zap.customAmount"),
						() => z()("zap.comment"),
						() => z()("zap.commentPlaceholder")
					]), y("submit", r, be), b(O, () => C(H), (e) => L(H, e)), b(R, () => C(U), (e) => L(U, e)), s(t, r);
				}, R = (t) => {
					var n = at(), r = k(n), o = S(r, !0), c = x(r, 2), l = k(c);
					{
						let e = P(() => z()("zap.qrLabel"));
						Ce(l, {
							get value() {
								return C(pe);
							},
							get label() {
								return C(e);
							}
						});
					}
					a(c);
					var u = x(c, 2), f = k(u);
					v(f);
					var g = x(f, 2);
					{
						let e = P(() => z()("zap.copyInvoice")), t = P(() => z()("common.copySuccess"));
						G(g, {
							type: "button",
							variant: "copy",
							shape: "square",
							contentLayout: "icon",
							className: "zap-copy-button",
							get ariaLabel() {
								return C(e);
							},
							get floatingMessage() {
								return C(t);
							},
							onClick: we,
							"data-testid": "zap-copy-invoice",
							children: (e, t) => {
								var n = nt();
								s(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					a(u);
					var _ = x(u, 2), y = k(_), b = (e) => {
						G(e, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							get disabled() {
								return C(V).webLnPaying;
							},
							onClick: () => W.payWithWallet(),
							"data-testid": "zap-webln-pay",
							children: (e, t) => {
								i();
								var n = h();
								T((e) => p(n, e), [() => C(V).webLnPaying ? z()("zap.paying") : z()("zap.payWithWebln")]), s(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					m(y, (e) => {
						C(V).webLnAvailable && e(b);
					});
					var w = x(y, 2), E = S(w, !0);
					a(_);
					var D = x(_, 2), O = (e) => {
						var t = rt(), n = k(t), r = S(n, !0);
						a(t), T((e) => p(r, e), [() => ye(C(V).error)]), s(e, t);
					};
					m(D, (e) => {
						C(V).error && e(O);
					});
					var A = x(D, 2), j = k(A), ee = (e) => {
						var t = h();
						T((e) => p(t, e), [() => z()("zap.receiptNotConfirmed")]), s(e, t);
					}, M = (e) => {
						{
							let t = P(() => z()("zap.waitingPayment"));
							_e(e, {
								get text() {
									return C(t);
								},
								showLoader: !0,
								variant: "spinner",
								loaderSize: 18
							});
						}
					}, N = (e) => {
						var t = h();
						T((e) => p(t, e), [() => z()("zap.payInWallet")]), s(e, t);
					};
					m(j, (e) => {
						C(V).watch === "watchEnded" ? e(ee) : C(V).watch === "watching" ? e(M, 1) : e(N, -1);
					}), a(A);
					var I = x(A, 2), L = (e) => {
						var t = it(), n = k(t), r = S(n, !0), o = x(n, 2);
						G(o, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							onClick: Ee,
							"data-testid": "zap-close-after-paying",
							children: (e, t) => {
								i();
								var n = h();
								T((e) => p(n, e), [() => z()("zap.closeAfterPaying")]), s(e, n);
							},
							$$slots: { default: !0 }
						}), a(t), T((e) => p(r, e), [() => z()("zap.paidElsewhereHint")]), s(e, t);
					};
					m(I, (e) => {
						C(V).showPaidElsewhereHint && e(L);
					});
					var R = x(I, 2);
					G(R, {
						type: "button",
						variant: "secondary",
						shape: "rounded",
						className: "zap-back-button",
						onClick: () => W.backToInput(),
						children: (e, t) => {
							i();
							var n = h();
							T((e) => p(n, e), [() => z()("zap.changeAmount")]), s(e, n);
						},
						$$slots: { default: !0 }
					}), a(n), T((e, t, n, r) => {
						p(o, e), F(c, "href", C(pe)), F(c, "aria-label", t), d(f, C(V).invoiceResult.invoice), F(f, "aria-label", n), F(w, "href", C(pe)), p(E, r);
					}, [
						() => z()("zap.invoiceAmount", { values: { amount: C(ge) } }),
						() => z()("zap.openWallet"),
						() => z()("zap.invoice"),
						() => z()("zap.openWallet")
					]), e("click", c, () => W.noteWalletAction()), e("click", w, () => W.noteWalletAction()), s(t, n);
				}, te = (e) => {
					var t = ct(), n = x(k(t), 2), r = S(n, !0), i = x(n, 2), o = k(i), c = x(k(o), 2), l = S(c, !0), u = x(c, 2), d = S(u, !0);
					a(o);
					var f = x(o, 2), h = k(f), g = k(h), _ = (e) => {
						_e(e, {
							text: !1,
							showLoader: !0,
							variant: "spinner",
							loaderSize: 14,
							ariaHidden: !0
						});
					}, v = (e) => {
						var t = ot();
						s(e, t);
					}, y = (e) => {
						var t = st();
						s(e, t);
					};
					m(g, (e) => {
						C(Z) === "pending" ? e(_) : C(Z) === "done" ? e(v, 1) : e(y, -1);
					}), a(h);
					var b = x(h, 2), w = S(b, !0), E = x(b, 2), D = S(E, !0);
					a(f), a(i);
					var O = x(i, 2), A = S(O, !0);
					a(t), T((e, n, i, a, o) => {
						F(t, "data-receipt-state", C(Z)), p(r, e), p(l, n), p(d, i), F(f, "data-state", C(Z)), p(w, a), p(D, C(he)), p(A, o);
					}, [
						() => z()("zap.progress.sent", { values: { amount: C(ge) } }),
						() => z()("zap.progress.payment"),
						() => z()("zap.progress.stateDone"),
						() => z()("zap.progress.receipt"),
						() => z()(`zap.progress.note.${C(Z)}`)
					]), s(e, t);
				};
				m(ee, (e) => {
					C(V).phase === "loading" ? e(M) : C(V).phase === "unavailable" ? e(N, 1) : C(V).phase === "input" || C(V).phase === "invoicing" ? e(I, 2) : C(V).phase === "invoice" ? e(R, 3) : C(V).phase === "paid" && e(te, 4);
				}), a(o), T((e) => {
					F(o, "data-phase", C(V).phase), p(g, e), p(D, C(ue));
				}, [() => z()("zap.title")]), s(t, o);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	w(), re();
}
l(["click"]);
export { dt as default };

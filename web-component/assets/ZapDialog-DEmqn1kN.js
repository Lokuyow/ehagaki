import { $l as M, Ba as ue, Cc as ia, Da as r, Ft as i, Ga as a, Ha as o, Ja as s, Ka as c, Oa as l, Ot as u, Pt as d, Ra as f, Ut as p, Va as m, Wa as h, Xl as g, Yl as _, aa as v, al as y, au as b, bc as J, js as S, ls as C, lu as w, tl as T, tu as E, ul as D, uo as O, us as k, vc as ee, wa as A, yc as j, yi as te, za as ne } from "./App-BWe8HNPG.js";
import { $ as e, C as re, Et as N, F as ie, H, Ht as F, J as ae, M as oe, Ot as I, Pt as L, Q, R as se, Rt as ce, St as le, Vt as z, W, Y as t, _t as V, a as de, at as P, b as et, bt as U, et as B, g as ct, k as nt, mt as rt, n as it, o as at, pt as G, q, r as K, s as ot, t as st, tt, ut, vt as lt, w as dt, x, xt as Y, zt as en } from "./index-client-w1jwvPgF.js";
import { a as tn } from "./esm-3UplZROY.js";
import { t as nn } from "./QrCodeDisplay-BRJytBa7.js";
import { n as X } from "./relayConfigUtils-2eD6VlSs.js";
var Z = 3e3, rn = [
	21,
	100,
	500,
	1e3,
	5e3,
	1e4
];
function an() {
	let e = y.value;
	return e ? X.extractReadRelays(e) : [];
}
async function on(e, t) {
	if (!t.rxNostr) return [];
	try {
		return (await u(t.rxNostr).lookup(e, {
			discoveryRelays: t.relayHints,
			deadlineAt: Date.now() + Z
		})).readRelays;
	} catch {
		return [];
	}
}
var sn = new class {
	pending = null;
	deps;
	recipientResolver;
	constructor(e = {}) {
		this.recipientResolver = d(e), this.deps = {
			authStateStore: e.authStateStore ?? D,
			keyManager: e.keyManager ?? ia,
			getNip07Signer: e.getNip07Signer ?? (() => typeof window < "u" ? window.nostr : null),
			getNip46Signer: e.getNip46Signer ?? ((e) => J.getSignerForSession(e)),
			getParentClientSigner: e.getParentClientSigner ?? (() => j.getSigner()),
			seckeySignerFn: e.seckeySignerFn ?? _,
			getOwnReadRelays: e.getOwnReadRelays ?? an,
			lookupRecipientReadRelays: e.lookupRecipientReadRelays ?? on,
			fetch: e.fetch,
			now: e.now ?? Date.now
		};
	}
	async prepare(e) {
		let t = S(e.target);
		if (!t || !a(t.event.kind)) throw new f("invalid_zap_target");
		let n = t.event, r = n.pubkey, o = X.sanitizeExternalRelayUrls(e.relayHints, { limit: X.EXTERNAL_INPUT_RELAY_LIMIT }), [s, c] = await Promise.all([this.recipientResolver.resolve(r, {
			rxNostr: e.rxNostr,
			relayHints: o,
			signal: e.signal
		}), i(this.deps.lookupRecipientReadRelays(r, {
			rxNostr: e.rxNostr,
			relayHints: o
		}), e.signal)]);
		if (e.signal?.aborted) throw new f("zap_aborted");
		let l = X.sanitizeExternalRelayUrls([
			...this.deps.getOwnReadRelays(),
			...c,
			...o
		], { limit: 8 });
		return {
			target: n,
			recipientPubkey: r,
			lightningAddress: s.lightningAddress,
			lnurlPay: s.lnurlPay,
			relays: l
		};
	}
	async createInvoice(e) {
		if (this.pending) throw new f("zap_busy");
		let t = Symbol("zap-request");
		this.pending = t;
		try {
			let t = this.deps.authStateStore.value, n = t.pubkey;
			if (!t.isAuthenticated || t.type === "npub" || !n) throw new f("nostr_not_ready");
			let r = () => w(this.deps.authStateStore.value, t) && t.isAuthenticated && t.pubkey === n && e.isCurrent() && !e.signal?.aborted, s = () => {
				if (!r()) throw new f("zap_stale");
			};
			s();
			let { preparation: l } = e, u = S(l.target);
			if (!u || !a(u.event.kind)) throw new f("invalid_zap_target");
			let d = e.amountSats, p = d * 1e3;
			if (!Number.isSafeInteger(d) || d <= 0 || !ue(p, l.lnurlPay)) throw new f("amount_out_of_range");
			let m = l.lnurlPay.commentAllowed || 280, _ = Array.from(e.comment.trim()).slice(0, m).join(""), v = {
				...c({
					...h(u.event.kind) ? { pubkey: u.event.pubkey } : { event: u.event },
					amount: p,
					comment: _,
					relays: l.relays
				}),
				created_at: Math.floor(this.deps.now() / 1e3)
			}, y = M({
				auth: t,
				pubkey: n,
				isActive: r,
				getCurrentAuth: () => this.deps.authStateStore.value,
				providers: {
					nip07: this.deps.getNip07Signer,
					nip46: this.deps.getNip46Signer,
					parentClient: this.deps.getParentClientSigner,
					nosskey: (e, t) => E(this.deps.authStateStore, e, t),
					getSecretKey: (e) => g(this.deps.keyManager, e),
					createSecretKeySigner: this.deps.seckeySignerFn
				}
			}), b = y instanceof Promise ? await i(y, e.signal) : y;
			if (s(), !b.ok) throw new f("nostr_sign_event_not_supported");
			let J = C(v), T = await i(b.signer.signEvent(J.signerTemplate), e.signal);
			s();
			let D = k(J.expectedTemplate, T, n), { invoice: O, verifyUrl: ee } = await o(l.lnurlPay.callback, {
				amountMsat: p,
				zapRequestJson: JSON.stringify(D),
				fetch: this.deps.fetch,
				signal: e.signal
			});
			return s(), {
				invoice: O,
				amountMsat: p,
				zapRequest: D,
				verifyUrl: ee
			};
		} catch (e) {
			if (e instanceof f) throw e;
			let t = b(e);
			throw t ? new f("zap_error", { messageKey: t }) : new f("zap_error");
		} finally {
			this.pending === t && (this.pending = null);
		}
	}
	async isInvoicePaid(e, t) {
		return e.verifyUrl ? m(e.verifyUrl, e.invoice, {
			fetch: this.deps.fetch,
			signal: t
		}) : !1;
	}
}();
function cn(e = typeof window < "u" ? window : void 0) {
	let t = e?.webln;
	return !t || typeof t.enable != "function" || typeof t.sendPayment != "function" ? null : t;
}
async function ln(e, t) {
	await e.enable(), await e.sendPayment(t);
}
var un = 2e4, dn = 4e3, er = /* @__PURE__ */ new Set([
	"profile_not_found",
	"lnurl_fetch_failed",
	"lnurl_invalid_response",
	"zap_error"
]);
function tr() {
	return { phase: "loading" };
}
function nr(e) {
	return er.has(e);
}
function rr(e) {
	return e instanceof f ? {
		code: e.code,
		reason: e.reason,
		messageKey: e.messageKey
	} : { code: "zap_error" };
}
function R(e) {
	return {
		state: e,
		effects: []
	};
}
function ir(e) {
	return e.watch === "watching" || e.verifying || e.webLnPaying;
}
function ar(e, t, n) {
	let r = e.findIndex((e) => e.result === t);
	if (r === -1) return null;
	let i = n(e[r]);
	return ir(i) ? e.map((e, t) => t === r ? i : e) : e.filter((e, t) => t !== r);
}
function $(e) {
	return e.phase === "input" || e.phase === "invoicing" || e.phase === "invoice";
}
function or(e, t, n) {
	let r = e.phase === "invoice" && e.invoiceResult === t, i = r ? void 0 : e.backgroundInvoices.find((e) => e.result === t);
	if (!r && !i) return R(e);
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
var sr = 6e5, cr = 60;
function lr(e, t) {
	if (!e || e.kind !== 9735 || e.pubkey !== t.receiptSignerPubkey || l(e, "bolt11")?.trim().toLowerCase() !== t.invoice || (l(e, "e") ?? null) !== t.targetEventId || l(e, "p") !== t.recipientPubkey) return !1;
	let n = l(e, "description");
	if (!n) return !1;
	try {
		return JSON.parse(n)?.id === t.zapRequestId;
	} catch {
		return !1;
	}
}
var ur = t("<div class=\"xmark-icon svg-icon svelte-1s5jklb\"></div>"), dr = t("<span class=\"zap-recipient-address svelte-1s5jklb\"> </span>"), ei = t("<div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div>"), ti = t("<p class=\"zap-error-reason svelte-1s5jklb\"> </p>"), ni = t("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div> <!>", 1), ri = t("<button type=\"button\"> </button>"), ii = t("<p id=\"zap-amount-range\"> </p>"), ai = t("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), oi = t("<form class=\"zap-form svelte-1s5jklb\" novalidate=\"\"><fieldset class=\"zap-amount-fieldset svelte-1s5jklb\"><legend class=\"svelte-1s5jklb\"> </legend> <div class=\"zap-presets svelte-1s5jklb\"></div> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <span class=\"zap-amount-input svelte-1s5jklb\"><input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]*\" autocomplete=\"off\" aria-describedby=\"zap-amount-range\" data-testid=\"zap-amount-input\" class=\"svelte-1s5jklb\"/> <span aria-hidden=\"true\">sats</span></span></label> <!> <label class=\"zap-field svelte-1s5jklb\"><span> </span> <textarea rows=\"2\" data-testid=\"zap-comment-input\" class=\"svelte-1s5jklb\"></textarea></label></fieldset> <!> <!></form>"), si = t("<div class=\"zap-copy-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div>"), ci = t("<div class=\"zap-error svelte-1s5jklb\" role=\"alert\" data-testid=\"zap-error\"><p class=\"svelte-1s5jklb\"> </p></div>"), li = t("<div class=\"zap-paid-elsewhere svelte-1s5jklb\" data-testid=\"zap-paid-elsewhere\"><p class=\"svelte-1s5jklb\"> </p> <!></div>"), ui = t("<div class=\"zap-invoice svelte-1s5jklb\" data-testid=\"zap-invoice\"><p class=\"zap-invoice-amount svelte-1s5jklb\"> </p> <a class=\"zap-qr-link svelte-1s5jklb\" data-testid=\"zap-qr-link\"><!></a> <div class=\"zap-invoice-row svelte-1s5jklb\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" data-testid=\"zap-invoice-text\" class=\"svelte-1s5jklb\"/> <!></div> <div class=\"zap-invoice-actions svelte-1s5jklb\"><!> <a class=\"zap-open-wallet svelte-1s5jklb\" data-testid=\"zap-open-wallet\"> </a></div> <!> <div class=\"zap-status svelte-1s5jklb\" role=\"status\"><!></div> <!> <!></div>"), di = t("<span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span>"), ea = t("<span class=\"zap-step-dash svelte-1s5jklb\"></span>"), ta = t("<div class=\"zap-paid svelte-1s5jklb\" data-testid=\"zap-paid\"><div class=\"zap-paid-icon svg-icon svelte-1s5jklb\" aria-hidden=\"true\"></div> <p class=\"zap-paid-amount svelte-1s5jklb\"> </p> <ol class=\"zap-steps svelte-1s5jklb\" aria-live=\"polite\"><li class=\"zap-step svelte-1s5jklb\" data-step=\"payment\" data-state=\"done\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><span class=\"zap-step-check svg-icon svelte-1s5jklb\"></span></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li> <li class=\"zap-step svelte-1s5jklb\" data-step=\"receipt\" data-testid=\"zap-step-receipt\"><span class=\"zap-step-mark svelte-1s5jklb\" aria-hidden=\"true\"><!></span> <span class=\"zap-step-label\"> </span> <span class=\"zap-step-state svelte-1s5jklb\"> </span></li></ol> <p class=\"zap-steps-note svelte-1s5jklb\"> </p></div>"), na = t("<div class=\"zap-dialog-body svelte-1s5jklb\" data-testid=\"zap-dialog\"><div class=\"zap-heading svelte-1s5jklb\"><h2 class=\"svelte-1s5jklb\"> </h2> <p class=\"zap-recipient svelte-1s5jklb\"><span class=\"zap-recipient-name svelte-1s5jklb\"> </span> <!></p></div> <!></div>"), ra = {
	hash: "svelte-1s5jklb",
	code: ".xmark-icon.svelte-1s5jklb {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    /* Zap opens from the history, notification and target dialogs, which are\n       separate dialog roots on the same base layer. Raise it above them so its\n       overlay dims the dialog underneath. */.dialog-overlay.zap-dialog-overlay {z-index:120;}.dialog.zap-dialog {max-width:min(420px, calc(100% - 10px));z-index:121;}.zap-dialog-body.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;width:100%;min-width:0;box-sizing:border-box;text-align:start;}.zap-heading.svelte-1s5jklb h2:where(.svelte-1s5jklb) {margin:0;font-size:1.1rem;}.zap-recipient.svelte-1s5jklb {display:flex;flex-wrap:wrap;gap:0 8px;margin:4px 0 0;min-width:0;color:var(--text-muted);font-size:0.9rem;}.zap-recipient-name.svelte-1s5jklb {color:var(--text);font-weight:600;overflow-wrap:anywhere;}.zap-recipient-address.svelte-1s5jklb {overflow-wrap:anywhere;}.zap-form.svelte-1s5jklb,\n    .zap-invoice.svelte-1s5jklb {display:flex;flex-direction:column;gap:12px;min-width:0;}.zap-amount-fieldset.svelte-1s5jklb {display:flex;flex-direction:column;gap:10px;min-width:0;margin:0;padding:0;border:0;}.zap-amount-fieldset.svelte-1s5jklb legend:where(.svelte-1s5jklb) {padding:0;margin-bottom:6px;font-weight:600;}.zap-presets.svelte-1s5jklb {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:6px;}.zap-preset.svelte-1s5jklb {min-width:0;min-height:40px;padding:6px 4px;border:1px solid var(--border-hr);border-radius:var(--radius);background:transparent;color:var(--text);font:inherit;cursor:pointer;}.zap-preset.selected.svelte-1s5jklb {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color) 16%, transparent);font-weight:600;}.zap-preset.svelte-1s5jklb:disabled {opacity:0.45;cursor:not-allowed;}.zap-field.svelte-1s5jklb {display:flex;flex-direction:column;gap:4px;min-width:0;font-size:0.9rem;}.zap-amount-input.svelte-1s5jklb {display:flex;align-items:center;gap:6px;}.zap-field.svelte-1s5jklb input:where(.svelte-1s5jklb),\n    .zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb),\n    .zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {flex:1 1 auto;min-width:0;box-sizing:border-box;padding:8px;border:1px solid var(--border-hr);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;font-size:1rem;}.zap-field.svelte-1s5jklb textarea:where(.svelte-1s5jklb) {resize:vertical;}.zap-field.svelte-1s5jklb input[aria-invalid=\"true\"]:where(.svelte-1s5jklb) {border-color:var(--danger);}.zap-hint.svelte-1s5jklb {margin:0;color:var(--text-muted);font-size:0.82rem;}.zap-hint.invalid.svelte-1s5jklb {color:var(--danger);}.zap-error.svelte-1s5jklb {color:var(--danger);font-size:0.9rem;overflow-wrap:anywhere;}.zap-error.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;}.zap-error-reason.svelte-1s5jklb {margin-top:4px;color:var(--text-muted);}.zap-invoice-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-qr-link.svelte-1s5jklb {display:block;width:100%;}.zap-invoice-row.svelte-1s5jklb {display:flex;align-items:stretch;gap:6px;min-width:0;}.zap-invoice-row.svelte-1s5jklb input:where(.svelte-1s5jklb) {font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace;font-size:0.82rem;}.zap-copy-icon.svelte-1s5jklb {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-invoice-actions.svelte-1s5jklb {display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;}.zap-open-wallet.svelte-1s5jklb {color:var(--accent-color);}.zap-status.svelte-1s5jklb {display:flex;justify-content:center;color:var(--text-muted);font-size:0.9rem;}.zap-paid.svelte-1s5jklb {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 0;}.zap-paid-amount.svelte-1s5jklb {margin:0;font-weight:600;text-align:center;}.zap-steps.svelte-1s5jklb {display:flex;flex-direction:column;gap:6px;width:min(100%, 280px);margin:4px 0 0;padding:0;list-style:none;}.zap-step.svelte-1s5jklb {display:grid;grid-template-columns:20px minmax(0, 1fr) auto;align-items:center;gap:8px;min-height:24px;}.zap-step-mark.svelte-1s5jklb {display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;}.zap-step-check.svelte-1s5jklb {width:20px;height:20px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-636865636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-step-dash.svelte-1s5jklb {width:10px;height:2px;border-radius:1px;background:var(--text-muted);}.zap-step-state.svelte-1s5jklb {color:var(--text-muted);font-size:0.875rem;white-space:nowrap;}.zap-step[data-state=\"done\"].svelte-1s5jklb .zap-step-state:where(.svelte-1s5jklb) {color:var(--accent-color);}\n\n    /* Room for the longest note, so switching states does not move the dialog. */.zap-steps-note.svelte-1s5jklb {width:min(100%, 280px);min-height:calc(3 * 1.5em);margin:0;color:var(--text-muted);font-size:0.8125rem;line-height:1.5;}.zap-paid-elsewhere.svelte-1s5jklb {display:flex;flex-direction:column;align-items:stretch;gap:8px;}.zap-paid-elsewhere.svelte-1s5jklb p:where(.svelte-1s5jklb) {margin:0;color:var(--text-muted);font-size:0.875rem;text-align:center;}.zap-paid-icon.svelte-1s5jklb {width:48px;height:48px;--svg: var(--accent-color);mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function n(e, t) {
	en(t, !0), oe(e, ra);
	let n = () => ot(T, "$_", i), [i, a] = at(), o = K(t, "open", 15, !1), c = K(t, "rxNostr", 3, void 0), l = K(t, "service", 3, sn), u = K(t, "getWebLn", 3, () => cn()), d = K(t, "onOpenChange", 3, void 0), f = I(tr()), m = I(le(String(rn[0]))), g = I(""), _ = D.value.pubkey, y = function(e) {
		let t = tr(), n = !1, i = 0, a = null, o, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new WeakMap();
		function l() {
			return !n && (e.isAlive?.() ?? !0);
		}
		function u(e) {
			return i === e && l();
		}
		function d() {
			o !== void 0 && clearTimeout(o), o = void 0;
		}
		function f(e) {
			let t = s.get(e);
			t && t.stopReceipt === null && t.verifyTimer === void 0 && t.verifyController === null && s.delete(e);
		}
		function p(e) {
			let t = s.get(e);
			return t || (t = {
				stopReceipt: null,
				verifyController: null
			}, s.set(e, t)), t;
		}
		function m(e) {
			let t = s.get(e);
			if (!t) return;
			let n = t.stopReceipt;
			t.stopReceipt = null, n?.(), f(e);
		}
		function g(e) {
			let t = s.get(e);
			t && (t.verifyTimer !== void 0 && clearTimeout(t.verifyTimer), t.verifyTimer = void 0, t.verifyController?.abort(), t.verifyController = null, f(e));
		}
		function _(e) {
			g(e), m(e);
		}
		function v() {
			a?.abort(), a = null;
		}
		function y() {
			v(), d();
			for (let e of [...s.keys()]) _(e);
		}
		function b(r) {
			if (n) return;
			let a = i, o = t, { state: s, effects: c } = function(e, t) {
				switch (t.type) {
					case "prepareStarted": return e.phase !== "loading" && e.phase !== "unavailable" ? R(e) : {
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
					} : R(e);
					case "prepareFailed": return e.phase === "loading" ? {
						state: {
							phase: "unavailable",
							preparation: null,
							error: t.error,
							retryable: nr(t.error.code)
						},
						effects: []
					} : R(e);
					case "clearInputError": return e.phase !== "input" || e.error === null ? R(e) : {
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
					} : R(e);
					case "invoiceCreated": {
						if (e.phase !== "invoicing") return R(e);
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
					} : R(e);
					case "backToInput": {
						if (e.phase !== "invoice") return R(e);
						let t = {
							result: e.invoiceResult,
							watch: e.watch,
							verifying: e.verifying,
							webLnPaying: e.webLnPaying
						}, n = ir(t) ? [...e.backgroundInvoices, t] : e.backgroundInvoices;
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
					case "walletAction": return e.phase !== "invoice" || e.hintStarted ? R(e) : {
						state: {
							...e,
							hintStarted: !0
						},
						effects: [{
							type: "startHintTimer",
							invoiceResult: e.invoiceResult
						}]
					};
					case "hintTimerFired": return e.phase !== "invoice" || e.invoiceResult !== t.invoiceResult || e.showPaidElsewhereHint ? R(e) : {
						state: {
							...e,
							showPaidElsewhereHint: !0
						},
						effects: []
					};
					case "weblnRequested": {
						if (e.phase !== "invoice" || !e.webLnAvailable || e.webLnPaying) return R(e);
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
					case "weblnSucceeded": return $(e) ? or(e, t.invoiceResult, "webln") : R(e);
					case "weblnFailed": {
						if (!$(e)) return R(e);
						if (e.phase === "invoice" && e.invoiceResult === t.invoiceResult) return {
							state: {
								...e,
								webLnPaying: !1,
								error: { code: "webln_failed" }
							},
							effects: []
						};
						let n = ar(e.backgroundInvoices, t.invoiceResult, (e) => ({
							...e,
							webLnPaying: !1
						}));
						return n ? {
							state: {
								...e,
								backgroundInvoices: n
							},
							effects: []
						} : R(e);
					}
					case "lud21Paid": return $(e) ? or(e, t.invoiceResult, "lud21") : R(e);
					case "receiptMatched": return e.phase === "paid" ? e.invoiceResult !== t.invoiceResult || e.receipt !== "pending" ? R(e) : {
						state: {
							...e,
							receipt: "done"
						},
						effects: [{
							type: "stopReceiptWatch",
							invoiceResult: t.invoiceResult
						}]
					} : $(e) ? or(e, t.invoiceResult, "receipt") : R(e);
					case "watchTimeout": {
						if (e.phase === "paid") return e.invoiceResult !== t.invoiceResult || e.receipt !== "pending" ? R(e) : {
							state: {
								...e,
								receipt: "failed"
							},
							effects: [{
								type: "stopReceiptWatch",
								invoiceResult: t.invoiceResult
							}]
						};
						if (!$(e)) return R(e);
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
						let n = ar(e.backgroundInvoices, t.invoiceResult, (e) => ({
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
						} : R(e);
					}
					case "verifyEnded": {
						if (!$(e)) return R(e);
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
						let n = ar(e.backgroundInvoices, t.invoiceResult, (e) => ({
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
						} : R(e);
					}
				}
			}(o, r);
			s !== o && (t = s, e.onStateChange(s));
			for (let e of c) {
				if (!u(a)) break;
				D(e, a);
			}
		}
		async function J(t) {
			v();
			let n = new AbortController();
			a = n;
			try {
				let r = await e.service.prepare({
					target: e.target,
					relayHints: e.relayHints,
					rxNostr: e.rxNostr,
					signal: n.signal
				});
				if (n.signal.aborted || !u(t)) return;
				let { minSats: i, maxSats: a } = ne(r.lnurlPay);
				if (b({
					type: "prepareSucceeded",
					preparation: r,
					minSats: i,
					maxSats: a
				}), i <= a && u(t)) {
					let t = rn.find((e) => e >= i && e <= a);
					e.onPreparedAmount?.(t ?? i);
				}
			} catch (e) {
				if (n.signal.aborted || !u(t)) return;
				b({
					type: "prepareFailed",
					error: rr(e)
				});
			} finally {
				a === n && (a = null);
			}
		}
		async function S(t, n, r, i) {
			v();
			let o = new AbortController();
			a = o;
			try {
				let a = await e.service.createInvoice({
					preparation: n,
					amountSats: r,
					comment: i,
					isCurrent: () => u(t) && !o.signal.aborted,
					signal: o.signal
				});
				if (o.signal.aborted || !u(t)) return;
				let s = e.getWebLn();
				s && c.set(a, s), b({
					type: "invoiceCreated",
					invoiceResult: a,
					hasRelayRuntime: !!e.rxNostr,
					canVerify: !!e.service.isInvoicePaid,
					webLnAvailable: !!s
				});
			} catch (e) {
				if (o.signal.aborted || !u(t)) return;
				b({
					type: "invoiceFailed",
					error: rr(e)
				});
			} finally {
				a === o && (a = null);
			}
		}
		function C(t, n, i) {
			if (!e.rxNostr) return;
			let a = p(i);
			a.stopReceipt?.();
			let o = !1, c = function(e) {
				let t = !0, n, i, a = () => {
					t && (t = !1, i !== void 0 && clearTimeout(i), n?.unsubscribe(), n = void 0);
				};
				try {
					let o = ee();
					if (n = e.rxNostr.use(o, { on: e.relays.length > 0 ? { relays: e.relays } : { defaultReadRelays: !0 } }).subscribe({
						next: (n) => {
							if (!t) return;
							let r = n.event;
							r && lr(r, e) && (a(), e.onPaid(r));
						},
						error: () => void 0
					}), !t) return n?.unsubscribe(), a;
					o.emit({
						kinds: [r],
						...e.targetEventId ? { "#e": [e.targetEventId] } : {},
						"#p": [e.recipientPubkey],
						since: Math.max(0, e.sinceSec - cr)
					}), i = setTimeout(() => {
						t && (a(), e.onTimeout?.());
					}, e.timeoutMs ?? 6e5);
				} catch {
					a();
				}
				return a;
			}({
				rxNostr: e.rxNostr,
				relays: n.relays,
				invoice: i.invoice,
				zapRequestId: i.zapRequest.id,
				receiptSignerPubkey: n.lnurlPay.nostrPubkey,
				targetEventId: h(n.target.kind) ? null : n.target.id,
				recipientPubkey: n.recipientPubkey,
				sinceSec: i.zapRequest.created_at,
				onPaid: () => {
					o = !0, s.get(i) === a && (a.stopReceipt = null, f(i)), u(t) && b({
						type: "receiptMatched",
						invoiceResult: i
					});
				},
				onTimeout: () => {
					o = !0, s.get(i) === a && (a.stopReceipt = null, f(i)), u(t) && b({
						type: "watchTimeout",
						invoiceResult: i
					});
				}
			});
			!o && s.get(i) === a && u(t) ? a.stopReceipt = c : c();
		}
		function w(t, n) {
			if (!n.verifyUrl || !e.service.isInvoicePaid) return;
			let r = p(n), i = Date.now() + sr, a = async () => {
				if (r.verifyTimer = void 0, !u(t) || s.get(n) !== r) return;
				let o = new AbortController();
				r.verifyController = o;
				let c = await e.service.isInvoicePaid(n, o.signal).catch(() => !1);
				!o.signal.aborted && u(t) && s.get(n) === r && (r.verifyController = null, c ? b({
					type: "lud21Paid",
					invoiceResult: n
				}) : Date.now() < i ? r.verifyTimer = setTimeout(a, dn) : (f(n), b({
					type: "verifyEnded",
					invoiceResult: n
				})));
			};
			r.verifyTimer = setTimeout(a, dn);
		}
		function T(e, t) {
			d(), o = setTimeout(() => {
				o = void 0, u(e) && b({
					type: "hintTimerFired",
					invoiceResult: t
				});
			}, un);
		}
		async function E(e, t) {
			let n = c.get(t);
			if (!n) u(e) && b({
				type: "weblnFailed",
				invoiceResult: t
			});
			else try {
				if (await ln(n, t.invoice), !u(e)) return;
				b({
					type: "weblnSucceeded",
					invoiceResult: t
				});
			} catch {
				if (!u(e)) return;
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
					J(t);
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
					m(e.invoiceResult);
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
					d();
					return;
				case "abortCreateInvoice":
					v();
					return;
				case "runWebLnPay": E(t, e.invoiceResult);
			}
		}
		function O(e) {
			l() && b(e);
		}
		return {
			getState: () => t,
			getActiveMonitorCount: () => s.size,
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
				i += 1, y();
			},
			dispose: () => {
				n = !0, i += 1, y();
			}
		};
	}({
		get target() {
			return t.target;
		},
		get relayHints() {
			return t.relayHints;
		},
		get rxNostr() {
			return c();
		},
		get service() {
			return l();
		},
		getWebLn: () => u()(),
		isAlive: () => D.value.pubkey === _,
		onStateChange: (e) => {
			N(f, e);
		},
		onPreparedAmount: (e) => {
			N(m, String(e), !0);
		}
	}), b = L(() => {
		let e = v.getReactiveEntry(t.target.pubkey)?.profile, n = e?.displayName || e?.name;
		if (n) return n;
		try {
			let e = tn.npubEncode(t.target.pubkey);
			return `${e.slice(0, 12)}…${e.slice(-4)}`;
		} catch {
			return t.target.pubkey.slice(0, 12);
		}
	}), J = L(() => P(f).phase === "loading" ? null : P(f).preparation), S = L(() => P(J) ? ne(P(J).lnurlPay) : null), C = L(() => /^\d{1,10}$/.test(P(m).trim()) ? Number(P(m).trim()) : NaN), w = L(() => !!P(S) && Number.isSafeInteger(P(C)) && P(C) >= P(S).minSats && P(C) <= P(S).maxSats), E = L(() => P(J)?.lnurlPay.commentAllowed || 280), k = L(() => P(f).phase === "invoice" || P(f).phase === "paid" ? P(f).invoiceResult : null), j = L(() => P(k) ? `lightning:${P(k).invoice}` : ""), M = L(() => P(f).phase === "paid" ? P(f).receipt : "pending"), ue = L(() => ({
		pending: n()("zap.progress.statePending"),
		done: n()("zap.progress.stateDone"),
		failed: n()("zap.progress.stateFailed"),
		unwatched: n()("zap.progress.stateUnwatched")
	})[P(M)]), X = L(() => P(k) ? (P(k).amountMsat / 1e3).toLocaleString() : "");
	function Z(e) {
		return n()(e.messageKey ?? `zap.errors.${e.code}`);
	}
	function an(e) {
		e?.preventDefault(), y.submit(P(C), P(g), P(w));
	}
	async function on() {
		return P(f).phase === "invoice" && (y.noteWalletAction(), te(P(f).invoiceResult.invoice, "zap invoice"));
	}
	function er() {
		o(!1), ia(!1);
	}
	function ia(e) {
		e || (y.stop(), d()?.(!1));
	}
	it(() => {
		y.prepare();
	}), rt(() => {
		D.value.pubkey !== _ && (y.stop(), o(!1), d()?.(!1));
	}), st(() => {
		y.dispose();
	});
	{
		let t = (e) => {
			var t = ae(), r = lt(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = L(() => n()("global.close"));
						s(e, de(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return P(t);
							},
							children: (e, t) => {
								var r = ur();
								G((e) => x(r, "aria-label", e), [() => n()("global.close")]), q(e, r);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				ie(r, () => O, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			q(e, t);
		}, r = L(() => n()("zap.title")), i = L(() => n()("zap.description"));
		p(e, {
			onOpenChange: ia,
			get title() {
				return P(r);
			},
			get description() {
				return P(i);
			},
			contentClass: "zap-dialog",
			overlayClass: "zap-dialog-overlay",
			footerVariant: "close-button",
			get open() {
				return o();
			},
			set open(e) {
				o(e);
			},
			footer: t,
			children: (e, t) => {
				var r = na(), i = V(r), a = V(i), o = U(a, !0), c = Y(a, 2), l = V(c), u = U(l, !0), d = Y(l, 2), p = (e) => {
					var t = dr(), n = U(t, !0);
					G(() => W(n, P(J).lightningAddress)), q(e, t);
				};
				H(d, (e) => {
					P(J)?.lightningAddress && e(p);
				}), F(c), F(i);
				var h = Y(i, 2), _ = (e) => {
					var t = ei(), r = V(t);
					{
						let e = L(() => n()("zap.loading"));
						A(r, {
							get text() {
								return P(e);
							},
							showLoader: !0
						});
					}
					F(t), q(e, t);
				}, v = (e) => {
					var t = ni(), r = lt(t), i = V(r), a = U(i, !0), o = Y(i, 2), c = (e) => {
						var t = ti(), n = U(t, !0);
						G(() => W(n, P(f).error.reason)), q(e, t);
					};
					H(o, (e) => {
						P(f).error.reason && e(c);
					}), F(r);
					var l = Y(r, 2), u = (e) => {
						s(e, {
							type: "button",
							variant: "secondary",
							shape: "rounded",
							className: "zap-retry-button",
							onClick: () => y.prepare(),
							children: (e, t) => {
								z();
								var r = Q();
								G((e) => W(r, e), [() => n()("zap.retry")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					H(l, (e) => {
						P(f).retryable && e(u);
					}), G((e) => W(a, e), [() => Z(P(f).error)]), q(e, t);
				}, T = (e) => {
					var t = oi(), r = V(t), i = V(r), a = U(i, !0), o = Y(i, 2);
					se(o, 20, () => rn, (e) => e, (e, t) => {
						let n = L(() => !!P(S) && (t < P(S).minSats || t > P(S).maxSats));
						var r = ri();
						let i;
						var a = U(r, !0);
						G((e) => {
							i = nt(r, 1, "zap-preset svelte-1s5jklb", null, i, { selected: P(C) === t }), x(r, "aria-pressed", P(C) === t), re(r, "disabled", P(n)), W(a, e);
						}, [() => t.toLocaleString()]), B("click", r, () => {
							N(m, String(t), !0), y.clearInputError();
						}), q(e, r);
					}), F(o);
					var c = Y(o, 2), l = V(c), u = U(l, !0), d = Y(l, 2), p = V(d);
					et(p), z(2), F(d), F(c);
					var h = Y(c, 2), _ = (e) => {
						var t = ii();
						let r;
						var i = U(t, !0);
						G((e) => {
							r = nt(t, 1, "zap-hint svelte-1s5jklb", null, r, { invalid: !P(w) }), W(i, e);
						}, [() => n()("zap.amountRange", { values: {
							min: P(S).minSats.toLocaleString(),
							max: P(S).maxSats.toLocaleString()
						} })]), q(e, t);
					};
					H(h, (e) => {
						P(S) && e(_);
					});
					var v = Y(h, 2), b = V(v), J = U(b, !0), T = Y(b, 2);
					ut(T), F(v), F(r);
					var D = Y(r, 2), O = (e) => {
						var t = ai(), n = V(t), r = U(n, !0), i = Y(n, 2), a = (e) => {
							var t = ti(), n = U(t, !0);
							G(() => W(n, P(f).error.reason)), q(e, t);
						};
						H(i, (e) => {
							P(f).error.reason && e(a);
						}), F(t), G((e) => W(r, e), [() => Z(P(f).error)]), q(e, t);
					};
					H(D, (e) => {
						P(f).error && e(O);
					});
					var k = Y(D, 2);
					{
						let e = L(() => P(f).phase === "invoicing" || !P(w));
						s(k, {
							type: "submit",
							variant: "primary",
							shape: "rounded",
							className: "zap-submit-button",
							get disabled() {
								return P(e);
							},
							"data-testid": "zap-submit",
							children: (e, t) => {
								var r = ae(), i = lt(r), a = (e) => {
									var t = Q();
									G((e) => W(t, e), [() => n()("zap.creatingInvoice")]), q(e, t);
								}, o = (e) => {
									var t = Q();
									G((e) => W(t, e), [() => n()("zap.send", { values: { amount: Number.isFinite(P(C)) ? P(C).toLocaleString() : "-" } })]), q(e, t);
								};
								H(i, (e) => {
									P(f).phase === "invoicing" ? e(a) : e(o, -1);
								}), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					F(t), G((e, t, n, i) => {
						re(r, "disabled", P(f).phase === "invoicing"), W(a, e), W(u, t), x(p, "aria-invalid", !P(w)), W(J, n), x(T, "maxlength", P(E)), x(T, "placeholder", i);
					}, [
						() => n()("zap.amount"),
						() => n()("zap.customAmount"),
						() => n()("zap.comment"),
						() => n()("zap.commentPlaceholder")
					]), tt("submit", t, an), ct(p, () => P(m), (e) => N(m, e)), ct(T, () => P(g), (e) => N(g, e)), q(e, t);
				}, D = (e) => {
					var t = ui(), r = V(t), i = U(r, !0), a = Y(r, 2), o = V(a);
					{
						let e = L(() => n()("zap.qrLabel"));
						nn(o, {
							get value() {
								return P(j);
							},
							get label() {
								return P(e);
							}
						});
					}
					F(a);
					var c = Y(a, 2), l = V(c);
					et(l);
					var u = Y(l, 2);
					{
						let e = L(() => n()("zap.copyInvoice")), t = L(() => n()("common.copySuccess"));
						s(u, {
							type: "button",
							variant: "copy",
							shape: "square",
							contentLayout: "icon",
							className: "zap-copy-button",
							get ariaLabel() {
								return P(e);
							},
							get floatingMessage() {
								return P(t);
							},
							onClick: on,
							"data-testid": "zap-copy-invoice",
							children: (e, t) => {
								var n = si();
								q(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					F(c);
					var d = Y(c, 2), p = V(d), m = (e) => {
						s(e, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							get disabled() {
								return P(f).webLnPaying;
							},
							onClick: () => y.payWithWallet(),
							"data-testid": "zap-webln-pay",
							children: (e, t) => {
								z();
								var r = Q();
								G((e) => W(r, e), [() => P(f).webLnPaying ? n()("zap.paying") : n()("zap.payWithWebln")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					H(p, (e) => {
						P(f).webLnAvailable && e(m);
					});
					var h = Y(p, 2), g = U(h, !0);
					F(d);
					var _ = Y(d, 2), v = (e) => {
						var t = ci(), n = V(t), r = U(n, !0);
						F(t), G((e) => W(r, e), [() => Z(P(f).error)]), q(e, t);
					};
					H(_, (e) => {
						P(f).error && e(v);
					});
					var b = Y(_, 2), J = V(b), S = (e) => {
						var t = Q();
						G((e) => W(t, e), [() => n()("zap.receiptNotConfirmed")]), q(e, t);
					}, C = (e) => {
						{
							let t = L(() => n()("zap.waitingPayment"));
							A(e, {
								get text() {
									return P(t);
								},
								showLoader: !0,
								variant: "spinner",
								loaderSize: 18
							});
						}
					}, w = (e) => {
						var t = Q();
						G((e) => W(t, e), [() => n()("zap.payInWallet")]), q(e, t);
					};
					H(J, (e) => {
						P(f).watch === "watchEnded" ? e(S) : P(f).watch === "watching" ? e(C, 1) : e(w, -1);
					}), F(b);
					var T = Y(b, 2), E = (e) => {
						var t = li(), r = V(t), i = U(r, !0), a = Y(r, 2);
						s(a, {
							type: "button",
							variant: "primary",
							shape: "rounded",
							onClick: er,
							"data-testid": "zap-close-after-paying",
							children: (e, t) => {
								z();
								var r = Q();
								G((e) => W(r, e), [() => n()("zap.closeAfterPaying")]), q(e, r);
							},
							$$slots: { default: !0 }
						}), F(t), G((e) => W(i, e), [() => n()("zap.paidElsewhereHint")]), q(e, t);
					};
					H(T, (e) => {
						P(f).showPaidElsewhereHint && e(E);
					});
					var D = Y(T, 2);
					s(D, {
						type: "button",
						variant: "secondary",
						shape: "rounded",
						className: "zap-back-button",
						onClick: () => y.backToInput(),
						children: (e, t) => {
							z();
							var r = Q();
							G((e) => W(r, e), [() => n()("zap.changeAmount")]), q(e, r);
						},
						$$slots: { default: !0 }
					}), F(t), G((e, t, n, r) => {
						W(i, e), x(a, "href", P(j)), x(a, "aria-label", t), dt(l, P(f).invoiceResult.invoice), x(l, "aria-label", n), x(h, "href", P(j)), W(g, r);
					}, [
						() => n()("zap.invoiceAmount", { values: { amount: P(X) } }),
						() => n()("zap.openWallet"),
						() => n()("zap.invoice"),
						() => n()("zap.openWallet")
					]), B("click", a, () => y.noteWalletAction()), B("click", h, () => y.noteWalletAction()), q(e, t);
				}, O = (e) => {
					var t = ta(), r = Y(V(t), 2), i = U(r, !0), a = Y(r, 2), o = V(a), s = Y(V(o), 2), c = U(s, !0), l = Y(s, 2), u = U(l, !0);
					F(o);
					var d = Y(o, 2), f = V(d), p = V(f), m = (e) => {
						A(e, {
							text: !1,
							showLoader: !0,
							variant: "spinner",
							loaderSize: 14,
							ariaHidden: !0
						});
					}, h = (e) => {
						var t = di();
						q(e, t);
					}, g = (e) => {
						var t = ea();
						q(e, t);
					};
					H(p, (e) => {
						P(M) === "pending" ? e(m) : P(M) === "done" ? e(h, 1) : e(g, -1);
					}), F(f);
					var _ = Y(f, 2), v = U(_, !0), y = Y(_, 2), b = U(y, !0);
					F(d), F(a);
					var J = Y(a, 2), S = U(J, !0);
					F(t), G((e, n, r, a, o) => {
						x(t, "data-receipt-state", P(M)), W(i, e), W(c, n), W(u, r), x(d, "data-state", P(M)), W(v, a), W(b, P(ue)), W(S, o);
					}, [
						() => n()("zap.progress.sent", { values: { amount: P(X) } }),
						() => n()("zap.progress.payment"),
						() => n()("zap.progress.stateDone"),
						() => n()("zap.progress.receipt"),
						() => n()(`zap.progress.note.${P(M)}`)
					]), q(e, t);
				};
				H(h, (e) => {
					P(f).phase === "loading" ? e(_) : P(f).phase === "unavailable" ? e(v, 1) : P(f).phase === "input" || P(f).phase === "invoicing" ? e(T, 2) : P(f).phase === "invoice" ? e(D, 3) : P(f).phase === "paid" && e(O, 4);
				}), F(r), G((e) => {
					x(r, "data-phase", P(f).phase), W(o, e), W(u, P(b));
				}, [() => n()("zap.title")]), q(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	ce(), a();
}
e(["click"]);
export { n as default };

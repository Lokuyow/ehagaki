import { $ as e, Ct as t, D as n, Dt as r, F as i, J as a, K as o, M as s, Nt as c, Ot as l, Pt as u, Q as d, U as f, V as p, Z as m, bt as h, f as g, ft as _, ht as v, it as y, lt as b, mt as x, o as S, pt as C, q as w, s as T, ut as E, vt as D } from "./index-client-CqCiFHFs.js";
import { Y as O } from "./create-id-Cd4xXLEB.js";
import { n as k, p as A } from "./dialogCloseFocus-zD2uC3ta.js";
import { t as j } from "./portal-DeRSweR5.js";
import { n as M, t as N } from "./dialog-content-B0P-7w24.js";
import { nosskey as P } from "./nosskeyService.svelte-NEKE74vF.js";
var F = a("<p class=\"nosskey-approval-status svelte-1uesgi2\" role=\"status\"> </p>"), I = a("<!> <button type=\"button\" class=\"nosskey-close svelte-1uesgi2\"><span class=\"nosskey-close-icon svelte-1uesgi2\" aria-hidden=\"true\"></span> <span> </span></button> <div></div> <!>", 1), L = {
	hash: "svelte-1uesgi2",
	code: ".nosskey-approval-layer {position:fixed;inset:0;z-index:20000;display:grid;place-content:center;justify-items:center;padding:12px;background:rgb(0 0 0 / 55%);}.nosskey-approval-layer[hidden] {display:none;}.nosskey-approval-frame.svelte-1uesgi2 {--frame-background: #fff;}.nosskey-approval-frame.dark.svelte-1uesgi2 {--frame-background: #141414;}.nosskey-approval-frame.svelte-1uesgi2 iframe {width:min(420px, calc(100vw - 24px));height:min(560px, calc(100dvh - 100px));border:0;border-radius:12px;background:var(--frame-background);}.nosskey-close.svelte-1uesgi2 {justify-self:end;display:inline-flex;align-items:center;gap:4px;margin-bottom:8px;min-height:44px;padding:6px 14px 6px 10px;font-size:0.95rem;color:var(--text);background:var(--dialog-bg);border:1px solid var(--btn-border);border-radius:999px;cursor:pointer;}.nosskey-close.svelte-1uesgi2:focus-visible {outline:2px solid var(--theme, #1fc26f);outline-offset:2px;}.nosskey-close-icon.svelte-1uesgi2 {width:20px;height:20px;background-color:currentColor;mask:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667) center / contain no-repeat;}.nosskey-approval-status.svelte-1uesgi2 {max-width:420px;margin:8px 0 0;color:white;}"
};
function R(a, d) {
	l(d, !0), s(a, L);
	let R = () => T(O, "$_", z), [z, B] = S(), V = h(void 0), H = h(null), U = null;
	E(() => {
		if (y(V)) return P.attach(y(V));
	}), E(() => {
		let e = y(H);
		if (!P.state.visible || !e) return;
		let t = e.ownerDocument, n = /* @__PURE__ */ new Set();
		function r() {
			for (let r of t.body.children) !(r instanceof HTMLElement) || r.contains(e ?? null) || r.inert || (r.inert = !0, n.add(r));
		}
		r();
		let i = new MutationObserver(r);
		return i.observe(t.body, { childList: !0 }), () => {
			i.disconnect();
			for (let e of n) e.inert = !1;
		};
	});
	function W(e) {
		e.preventDefault();
		let t = y(H), n = U;
		U = null, t && requestAnimationFrame(() => {
			if (P.state.visible || !t.isConnected) return;
			let e = t.ownerDocument, r = e.querySelector("[data-state=\"open\"]:is([role=\"dialog\"], [role=\"alertdialog\"]):not([hidden])"), i = [
				n,
				r,
				r?.querySelector("button:not(:disabled)"),
				e.querySelector(".login-btn, .profile-display"),
				e.querySelector("main[tabindex]")
			];
			for (let n of i) if (!(!n?.isConnected || t.contains(n) || n.closest("[inert], [hidden]") || n.matches(":disabled")) && (n.focus({ preventScroll: !0 }), e.activeElement === n)) break;
		});
	}
	var G = w(), K = C(G);
	i(K, () => M, (r, a) => {
		a(r, {
			get open() {
				return P.state.visible;
			},
			children: (r, a) => {
				var s = w(), l = C(s);
				i(l, () => j, (r, a) => {
					a(r, {
						to: document.body,
						children: (r, a) => {
							var s = w(), l = C(s);
							{
								let r = t(() => !P.state.visible);
								i(l, () => N, (t, a) => {
									a(t, {
										forceMount: !0,
										class: "nosskey-approval-layer",
										get hidden() {
											return y(r);
										},
										onEscapeKeydown: (e) => {
											e.preventDefault(), P.dismissApproval();
										},
										interactOutsideBehavior: "ignore",
										onOpenAutoFocus: () => {
											U = k(y(H)?.ownerDocument);
										},
										onCloseAutoFocus: W,
										preventScroll: !1,
										get ref() {
											return y(H);
										},
										set ref(e) {
											D(H, e, !0);
										},
										children: (t, r) => {
											var a = I(), s = C(a);
											i(s, () => A, (e, t) => {
												t(e, {
													class: "visually-hidden",
													children: (e, t) => {
														c();
														var n = m("Nosskey");
														o(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var l = v(s, 2), d = v(_(l), 2), h = x(d, !0);
											u(l);
											var S = v(l, 2);
											let w;
											g(S, (e) => D(V, e), () => y(V));
											var T = v(S, 2), E = (e) => {
												var t = F(), n = x(t, !0);
												b((e) => f(n, e), [() => R()("nosskey.close_previous")]), o(e, t);
											}, O = (e) => {
												var t = F(), n = x(t, !0);
												b((e) => f(n, e), [() => R()("nosskey.waiting")]), o(e, t);
											};
											p(T, (e) => {
												P.state.notice === "timeout" ? e(E) : P.state.pending > 1 && e(O, 1);
											}), b((e) => {
												f(h, e), w = n(S, 1, "nosskey-approval-frame svelte-1uesgi2", null, w, { dark: P.state.theme === "neutral-dark" });
											}, [() => R()("nosskey.close_approval")]), e("click", l, function(...e) {
												P.dismissApproval?.apply(this, e);
											}), o(t, a);
										},
										$$slots: { default: !0 }
									});
								});
							}
							o(r, s);
						},
						$$slots: { default: !0 }
					});
				}), o(r, s);
			},
			$$slots: { default: !0 }
		});
	}), o(a, G), r(), B();
}
d(["click"]);
export { R as default };

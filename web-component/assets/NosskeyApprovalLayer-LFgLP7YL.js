import { $ as e, At as t, D as n, F as r, Ft as i, It as a, J as o, K as s, M as c, Q as l, U as u, V as d, Z as f, f as p, gt as m, ht as h, it as g, kt as _, lt as v, mt as y, o as b, pt as x, q as S, s as C, ut as w, wt as T, xt as E, yt as D } from "./index-client-BT0G1IZp.js";
import { Y as O } from "./create-id-CKC7oW-9.js";
import { n as k, p as A } from "./dialogCloseFocus-DwRITIuq.js";
import { t as j } from "./portal-ByNG4UnY.js";
import { n as M, t as N } from "./dialog-content-D5fRwCGa.js";
import { nosskey as P } from "./nosskeyService.svelte-IuVoWpPJ.js";
var F = o("<p class=\"nosskey-approval-status svelte-1uesgi2\" role=\"status\"> </p>"), I = o("<!> <button type=\"button\" class=\"nosskey-close svelte-1uesgi2\"><span class=\"nosskey-close-icon svelte-1uesgi2\" aria-hidden=\"true\"></span> <span> </span></button> <div></div> <!>", 1), L = {
	hash: "svelte-1uesgi2",
	code: ".nosskey-approval-layer {position:fixed;inset:0;z-index:20000;display:grid;place-content:center;justify-items:center;padding:12px;background:rgb(0 0 0 / 55%);}.nosskey-approval-layer[hidden] {display:none;}.nosskey-approval-frame.svelte-1uesgi2 {--frame-background: #fff;}.nosskey-approval-frame.dark.svelte-1uesgi2 {--frame-background: #141414;}.nosskey-approval-frame.svelte-1uesgi2 iframe {width:min(420px, calc(100vw - 24px));height:min(560px, calc(100dvh - 100px));border:0;border-radius:6px;background:var(--frame-background);}.nosskey-close.svelte-1uesgi2 {justify-self:end;display:inline-flex;align-items:center;gap:4px;margin-bottom:8px;min-height:44px;padding:6px 14px 6px 10px;font-size:0.95rem;color:var(--text);background:var(--dialog-bg);border:1px solid var(--btn-border);border-radius:999px;cursor:pointer;}.nosskey-close.svelte-1uesgi2:focus-visible {outline:2px solid var(--theme, #1fc26f);outline-offset:2px;}.nosskey-close-icon.svelte-1uesgi2 {width:20px;height:20px;background-color:currentColor;mask:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667) center / contain no-repeat;}.nosskey-approval-status.svelte-1uesgi2 {max-width:420px;margin:8px 0 0;color:white;}"
};
function R(o, l) {
	t(l, !0), c(o, L);
	let R = () => C(O, "$_", z), [z, B] = b(), V = E(void 0), H = E(null), U = null;
	w(() => {
		if (g(V)) return P.attach(g(V));
	}), w(() => {
		let e = g(H);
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
		let t = g(H), n = U;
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
	var G = S(), K = y(G);
	r(K, () => M, (t, o) => {
		o(t, {
			get open() {
				return P.state.visible;
			},
			children: (t, o) => {
				var c = S(), l = y(c);
				r(l, () => j, (t, o) => {
					o(t, {
						to: document.body,
						children: (t, o) => {
							var c = S(), l = y(c);
							{
								let t = T(() => !P.state.visible);
								r(l, () => N, (o, c) => {
									c(o, {
										forceMount: !0,
										class: "nosskey-approval-layer",
										get hidden() {
											return g(t);
										},
										onEscapeKeydown: (e) => {
											e.preventDefault(), P.dismissApproval();
										},
										interactOutsideBehavior: "ignore",
										onOpenAutoFocus: () => {
											U = k(g(H)?.ownerDocument);
										},
										onCloseAutoFocus: W,
										preventScroll: !1,
										get ref() {
											return g(H);
										},
										set ref(e) {
											D(H, e, !0);
										},
										children: (t, o) => {
											var c = I(), l = y(c);
											r(l, () => A, (e, t) => {
												t(e, {
													class: "visually-hidden",
													children: (e, t) => {
														i();
														var n = f("Nosskey");
														s(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var _ = m(l, 2), b = m(x(_), 2), S = h(b, !0);
											a(_);
											var C = m(_, 2);
											let w;
											p(C, (e) => D(V, e), () => g(V));
											var T = m(C, 2), E = (e) => {
												var t = F(), n = h(t, !0);
												v((e) => u(n, e), [() => R()("nosskey.close_previous")]), s(e, t);
											}, O = (e) => {
												var t = F(), n = h(t, !0);
												v((e) => u(n, e), [() => R()("nosskey.waiting")]), s(e, t);
											};
											d(T, (e) => {
												P.state.notice === "timeout" ? e(E) : P.state.pending > 1 && e(O, 1);
											}), v((e) => {
												u(S, e), w = n(C, 1, "nosskey-approval-frame svelte-1uesgi2", null, w, { dark: P.state.theme === "neutral-dark" });
											}, [() => R()("nosskey.close_approval")]), e("click", _, function(...e) {
												P.dismissApproval?.apply(this, e);
											}), s(t, c);
										},
										$$slots: { default: !0 }
									});
								});
							}
							s(t, c);
						},
						$$slots: { default: !0 }
					});
				}), s(t, c);
			},
			$$slots: { default: !0 }
		});
	}), s(o, G), _(), B();
}
l(["click"]);
export { R as default };

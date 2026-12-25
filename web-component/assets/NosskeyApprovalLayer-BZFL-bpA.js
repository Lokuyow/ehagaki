import { So as e, Yc as t, ao as n, ro as r, va as i, wo as a } from "./App-B3jIg9zH.js";
import { $ as o, At as s, D as c, F as l, J as u, K as d, M as f, Mt as p, Nt as m, Q as h, U as g, V as _, Z as v, f as y, gt as b, ht as x, it as S, kt as C, lt as w, mt as T, o as E, pt as D, q as O, s as k, ut as A, wt as j, xt as M, yt as N } from "./index-client-B10c4WQM.js";
import { nosskey as P, nosskeyApprovalState as F } from "./appNosskeyService.svelte-DB07UGCx.js";
var I = u("<p class=\"nosskey-approval-status svelte-1uesgi2\" role=\"status\"> </p>"), L = u("<!> <button type=\"button\" class=\"nosskey-close svelte-1uesgi2\"><span class=\"nosskey-close-icon svelte-1uesgi2\" aria-hidden=\"true\"></span> <span> </span></button> <div></div> <!>", 1), R = {
	hash: "svelte-1uesgi2",
	code: ".nosskey-approval-layer {position:fixed;inset:0;z-index:20000;display:grid;place-content:center;justify-items:center;padding:12px;background:rgb(0 0 0 / 55%);}.nosskey-approval-layer[hidden] {display:none;}.nosskey-approval-frame.svelte-1uesgi2 {--frame-background: #fff;}.nosskey-approval-frame.dark.svelte-1uesgi2 {--frame-background: #141414;}.nosskey-approval-frame.svelte-1uesgi2 iframe {width:min(420px, calc(100vw - 24px));height:min(560px, calc(100dvh - 100px));border:0;border-radius:var(--radius);background:var(--frame-background);}.nosskey-close.svelte-1uesgi2 {justify-self:end;display:inline-flex;align-items:center;gap:4px;margin-bottom:8px;min-height:44px;padding:6px 14px 6px 10px;font-size:0.95rem;color:var(--text);background:var(--dialog-bg);border:1px solid var(--btn-border);border-radius:999px;cursor:pointer;}.nosskey-close.svelte-1uesgi2:focus-visible {outline:2px solid var(--theme, #1fc26f);outline-offset:2px;}.nosskey-close-icon.svelte-1uesgi2 {width:20px;height:20px;background-color:currentColor;mask:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667) center / contain no-repeat;}.nosskey-approval-status.svelte-1uesgi2 {max-width:420px;margin:8px 0 0;color:white;}"
};
function z(u, h) {
	s(h, !0), f(u, R);
	let z = () => k(t, "$_", B), [B, V] = E(), H = M(void 0), U = M(null), W = null;
	A(() => {
		if (S(H)) return P.attach(S(H));
	}), A(() => {
		let e = S(U);
		if (!F.visible || !e) return;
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
	function G(e) {
		e.preventDefault();
		let t = S(U), n = W;
		W = null, t && requestAnimationFrame(() => {
			if (F.visible || !t.isConnected) return;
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
	var K = O(), q = T(K);
	l(q, () => n, (t, n) => {
		n(t, {
			get open() {
				return F.visible;
			},
			children: (t, n) => {
				var s = O(), u = T(s);
				l(u, () => e, (e, t) => {
					t(e, {
						to: document.body,
						children: (e, t) => {
							var n = O(), s = T(n);
							{
								let e = j(() => !F.visible);
								l(s, () => r, (t, n) => {
									n(t, {
										forceMount: !0,
										class: "nosskey-approval-layer",
										get hidden() {
											return S(e);
										},
										onEscapeKeydown: (e) => {
											e.preventDefault(), P.dismissApproval();
										},
										interactOutsideBehavior: "ignore",
										onOpenAutoFocus: () => {
											W = i(S(U)?.ownerDocument);
										},
										onCloseAutoFocus: G,
										preventScroll: !1,
										get ref() {
											return S(U);
										},
										set ref(e) {
											N(U, e, !0);
										},
										children: (e, t) => {
											var n = L(), r = T(n);
											l(r, () => a, (e, t) => {
												t(e, {
													class: "visually-hidden",
													children: (e, t) => {
														p();
														var n = v("Nosskey");
														d(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = b(r, 2), s = b(D(i), 2), u = x(s, !0);
											m(i);
											var f = b(i, 2);
											let h;
											y(f, (e) => N(H, e), () => S(H));
											var C = b(f, 2), E = (e) => {
												var t = I(), n = x(t, !0);
												w((e) => g(n, e), [() => z()("nosskey.close_previous")]), d(e, t);
											}, O = (e) => {
												var t = I(), n = x(t, !0);
												w((e) => g(n, e), [() => z()("nosskey.waiting")]), d(e, t);
											};
											_(C, (e) => {
												F.notice === "timeout" ? e(E) : F.pending > 1 && e(O, 1);
											}), w((e) => {
												g(u, e), h = c(f, 1, "nosskey-approval-frame svelte-1uesgi2", null, h, { dark: F.theme === "neutral-dark" });
											}, [() => z()("nosskey.close_approval")]), o("click", i, function(...e) {
												P.dismissApproval?.apply(this, e);
											}), d(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							d(e, n);
						},
						$$slots: { default: !0 }
					});
				}), d(t, s);
			},
			$$slots: { default: !0 }
		});
	}), d(u, K), C(), V();
}
h(["click"]);
export { z as default };

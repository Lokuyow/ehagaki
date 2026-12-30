import { Ta as e, tl as t } from "./App-BWe8HNPG.js";
import { $ as n, Et as r, H, Ht as a, M, Ot as x, Rt as c, W, Y as u, _t as d, at as h, bt as p, et as m, f, k, mt as _, o, pt as y, q as b, s, tt as S, xt as C, zt as w } from "./index-client-w1jwvPgF.js";
import { nosskey as T, t as E } from "./appNosskeyService.svelte-COeuzhdd.js";
var D = u("<p class=\"nosskey-approval-status svelte-1uesgi2\" role=\"status\"> </p>"), O = u("<dialog class=\"nosskey-approval-layer svelte-1uesgi2\" aria-label=\"Nosskey\"><button type=\"button\" class=\"nosskey-close svelte-1uesgi2\"><span class=\"nosskey-close-icon svelte-1uesgi2\" aria-hidden=\"true\"></span> <span> </span></button> <div></div> <!></dialog>"), g = {
	hash: "svelte-1uesgi2",
	code: ".nosskey-approval-layer.svelte-1uesgi2:not([open]) {display:none;}.nosskey-approval-layer[open].svelte-1uesgi2 {position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:12px;border:0;display:grid;place-content:center;justify-items:center;background:rgb(0 0 0 / 55%);color:inherit;}.nosskey-approval-layer.svelte-1uesgi2::backdrop {background:transparent;}.nosskey-approval-frame.svelte-1uesgi2 {--frame-background: #fff;}.nosskey-approval-frame.dark.svelte-1uesgi2 {--frame-background: #141414;}.nosskey-approval-frame.svelte-1uesgi2 iframe {width:min(420px, calc(100vw - 24px));height:min(560px, calc(100dvh - 100px));border:0;border-radius:var(--radius);background:var(--frame-background);}.nosskey-close.svelte-1uesgi2 {justify-self:end;display:inline-flex;align-items:center;gap:4px;margin-bottom:8px;min-height:44px;padding:6px 14px 6px 10px;font-size:0.95rem;color:var(--text);background:var(--dialog-bg);border:1px solid var(--btn-border);border-radius:999px;cursor:pointer;}.nosskey-close.svelte-1uesgi2:focus-visible {outline:2px solid var(--theme, #1fc26f);outline-offset:2px;}.nosskey-close-icon.svelte-1uesgi2 {width:20px;height:20px;background-color:currentColor;mask:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667) center / contain no-repeat;}.nosskey-approval-status.svelte-1uesgi2 {max-width:420px;margin:8px 0 0;color:white;}"
};
function A(n, u) {
	w(u, !0), M(n, g);
	let A = () => s(t, "$_", j), [j, v] = o(), N = x(void 0), P = x(null), F = null, I = !1;
	_(() => {
		if (h(N)) return T.attach(h(N));
	}), _(() => {
		let t = h(P), n = E.visible;
		t && (n ? (I ||= (F = e(t.ownerDocument), !0), t.open || t.showModal()) : I && (I = !1, t.open && t.close(), function(e) {
			let t = F;
			F = null, requestAnimationFrame(() => {
				if (E.visible || !e.isConnected) return;
				let n = e.ownerDocument, r = n.querySelector("[data-state=\"open\"]:is([role=\"dialog\"], [role=\"alertdialog\"]):not([hidden])"), H = [
					t,
					r,
					r?.querySelector("button:not(:disabled)"),
					n.querySelector(".login-btn, .profile-display"),
					n.querySelector("main[tabindex]")
				];
				for (let t of H) {
					if (!t?.isConnected || e.contains(t) || t.closest("[inert], [hidden]") || t.matches(":disabled")) continue;
					t.focus({ preventScroll: !0 });
					let r = t.getRootNode();
					if ((r instanceof ShadowRoot ? r.activeElement : n.activeElement) === t) break;
				}
			});
		}(t)));
	});
	var L = O(), R = d(L), z = C(d(R), 2), B = p(z, !0);
	a(R);
	var V = C(R, 2);
	let i;
	f(V, (e) => r(N, e), () => h(N));
	var U = C(V, 2), l = (e) => {
		var t = D(), n = p(t, !0);
		y((e) => W(n, e), [() => A()("nosskey.close_previous")]), b(e, t);
	}, G = (e) => {
		var t = D(), n = p(t, !0);
		y((e) => W(n, e), [() => A()("nosskey.waiting")]), b(e, t);
	};
	H(U, (e) => {
		E.notice === "timeout" ? e(l) : E.pending > 1 && e(G, 1);
	}), a(L), f(L, (e) => r(P, e), () => h(P)), y((e) => {
		W(B, e), i = k(V, 1, "nosskey-approval-frame svelte-1uesgi2", null, i, { dark: E.theme === "neutral-dark" });
	}, [() => A()("nosskey.close_approval")]), m("pointerdown", L, (e) => e.stopPropagation()), m("keydown", L, (e) => {
		e.key === "Escape" && e.stopPropagation();
	}), S("cancel", L, function(e) {
		e.cancelable && (e.preventDefault(), T.dismissApproval());
	}), S("close", L, function() {
		E.visible && T.dismissApproval();
	}), m("click", R, function(...e) {
		T.dismissApproval?.apply(this, e);
	}), b(n, L), c(), v();
}
n([
	"pointerdown",
	"keydown",
	"click"
]);
export { A as default };

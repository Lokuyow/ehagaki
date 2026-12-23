import { Gc as e, La as t } from "./App-UDTR5mux.js";
import { At as n, D as r, J as i, K as a, M as o, Nt as s, U as c, V as l, gt as u, ht as d, it as f, kt as p, lt as m, o as h, pt as g, r as _, s as v, wt as y } from "./index-client-B10c4WQM.js";
var b = i("<span class=\"panel-page-back-icon svg-icon svelte-nv2fjm\" aria-hidden=\"true\"></span>"), x = i("<h2 class=\"panel-page-title svelte-nv2fjm\"> </h2>"), S = i("<div class=\"panel-page-title svelte-nv2fjm\" aria-hidden=\"true\"> </div>"), C = i("<header><!> <!></header>"), w = {
	hash: "svelte-nv2fjm",
	code: ".panel-page-header.svelte-nv2fjm {display:flex;flex:none;align-items:center;gap:4px;width:100%;min-height:50px;padding:0 12px;border-bottom:1px solid var(--border-hr);}.panel-page-header.has-back.svelte-nv2fjm {padding-inline-start:0;}.panel-page-title.svelte-nv2fjm {flex:1 1 auto;min-width:0;margin:0;overflow:hidden;color:var(--text);font-size:1.125rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.ehagaki-app-root button.panel-page-back-button {width:50px;min-width:50px;height:50px;flex:0 0 50px;padding:0;border:none;border-radius:0;--btn-bg: transparent;background-color:transparent;}\n\n    @media (hover: hover) and (pointer: fine) {button.panel-page-back-button:hover .panel-page-back-icon.svelte-nv2fjm {translate:-3px 0;}\n    }.panel-page-back-icon.svelte-nv2fjm {transition:translate var(--motion-base) var(--ease-out);width:24px;height:24px;mask-image:var(--ehagaki-icon-6172726f775f6261636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function T(i, T) {
	n(T, !0), o(i, w);
	let E = () => v(e, "$_", D), [D, O] = h(), k = _(T, "heading", 3, !1);
	var A = C();
	let j;
	var M = g(A), N = (e) => {
		{
			let n = y(() => T.backLabel ?? E()("global.back"));
			t(e, {
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				className: "panel-page-back-button",
				get ariaLabel() {
					return f(n);
				},
				get onClick() {
					return T.onBack;
				},
				children: (e, t) => {
					var n = b();
					a(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	l(M, (e) => {
		T.onBack && e(N);
	});
	var P = u(M, 2), F = (e) => {
		var t = x(), n = d(t, !0);
		m(() => c(n, T.title)), a(e, t);
	}, I = (e) => {
		var t = S(), n = d(t, !0);
		m(() => c(n, T.title)), a(e, t);
	};
	l(P, (e) => {
		k() ? e(F) : e(I, -1);
	}), s(A), m(() => j = r(A, 1, "panel-page-header svelte-nv2fjm", null, j, { "has-back": !!T.onBack })), a(i, A), p(), O();
}
export { T as t };

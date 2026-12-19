import { At as e, D as t, It as n, J as r, K as i, M as a, U as o, V as s, gt as c, ht as l, it as u, kt as d, lt as f, o as p, pt as m, r as h, s as g, wt as _ } from "./index-client-BT0G1IZp.js";
import { Y as v } from "./create-id-CKC7oW-9.js";
import { t as y } from "./Button-9_UETx-2.js";
var b = r("<span class=\"panel-page-back-icon svg-icon svelte-nv2fjm\" aria-hidden=\"true\"></span>"), x = r("<h2 class=\"panel-page-title svelte-nv2fjm\"> </h2>"), S = r("<div class=\"panel-page-title svelte-nv2fjm\" aria-hidden=\"true\"> </div>"), C = r("<header><!> <!></header>"), w = {
	hash: "svelte-nv2fjm",
	code: ".panel-page-header.svelte-nv2fjm {display:flex;flex:none;align-items:center;gap:4px;width:100%;min-height:50px;padding:0 12px;border-bottom:1px solid var(--border-hr);}.panel-page-header.has-back.svelte-nv2fjm {padding-inline-start:0;}.panel-page-title.svelte-nv2fjm {flex:1 1 auto;min-width:0;margin:0;overflow:hidden;color:var(--text);font-size:1.125rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.ehagaki-app-root button.panel-page-back-button {width:50px;min-width:50px;height:50px;flex:0 0 50px;padding:0;border:none;border-radius:0;--btn-bg: transparent;background-color:transparent;}.panel-page-back-icon.svelte-nv2fjm {width:24px;height:24px;mask-image:var(--ehagaki-icon-6172726f775f6261636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function T(r, T) {
	e(T, !0), a(r, w);
	let E = () => g(v, "$_", D), [D, O] = p(), k = h(T, "heading", 3, !1);
	var A = C();
	let j;
	var M = m(A), N = (e) => {
		{
			let t = _(() => T.backLabel ?? E()("global.back"));
			y(e, {
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				className: "panel-page-back-button",
				get ariaLabel() {
					return u(t);
				},
				get onClick() {
					return T.onBack;
				},
				children: (e, t) => {
					var n = b();
					i(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	s(M, (e) => {
		T.onBack && e(N);
	});
	var P = c(M, 2), F = (e) => {
		var t = x(), n = l(t, !0);
		f(() => o(n, T.title)), i(e, t);
	}, I = (e) => {
		var t = S(), n = l(t, !0);
		f(() => o(n, T.title)), i(e, t);
	};
	s(P, (e) => {
		k() ? e(F) : e(I, -1);
	}), n(A), f(() => j = t(A, 1, "panel-page-header svelte-nv2fjm", null, j, { "has-back": !!T.onBack })), i(r, A), d(), O();
}
export { T as t };

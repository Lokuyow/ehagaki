import { Ja as e, tl as t } from "./App-BWe8HNPG.js";
import { H as n, Ht as g, M, Pt as a, Rt as p, W as _, Y as c, _t as l, at as u, bt as d, k, o, pt as m, q as h, r, s, xt as v, zt as y } from "./index-client-w1jwvPgF.js";
var b = c("<span class=\"panel-page-back-icon svg-icon svelte-nv2fjm\" aria-hidden=\"true\"></span>"), x = c("<h2 class=\"panel-page-title svelte-nv2fjm\"> </h2>"), S = c("<div class=\"panel-page-title svelte-nv2fjm\" aria-hidden=\"true\"> </div>"), C = c("<header><!> <!></header>"), w = {
	hash: "svelte-nv2fjm",
	code: ".panel-page-header.svelte-nv2fjm {display:flex;flex:none;align-items:center;gap:4px;width:100%;min-height:50px;padding:0 12px;border-bottom:1px solid var(--border-hr);}.panel-page-header.has-back.svelte-nv2fjm {padding-inline-start:0;}.panel-page-title.svelte-nv2fjm {flex:1 1 auto;min-width:0;margin:0;overflow:hidden;color:var(--text);font-size:1.125rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.ehagaki-app-root button.panel-page-back-button {width:50px;min-width:50px;height:50px;flex:0 0 50px;padding:0;border:none;border-radius:0;--btn-bg: transparent;background-color:transparent;}\n\n    @media (hover: hover) and (pointer: fine) {button.panel-page-back-button:hover .panel-page-back-icon.svelte-nv2fjm {translate:-3px 0;}\n    }.panel-page-back-icon.svelte-nv2fjm {transition:translate var(--motion-base) var(--ease-out);width:24px;height:24px;mask-image:var(--ehagaki-icon-6172726f775f6261636b5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function T(c, T) {
	y(T, !0), M(c, w);
	let [E, D] = o(), O = r(T, "heading", 3, !1);
	var f = C();
	let A;
	var j = l(f), i = (n) => {
		{
			let g = a(() => T.backLabel ?? s(t, "$_", E)("global.back"));
			e(n, {
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				className: "panel-page-back-button",
				get ariaLabel() {
					return u(g);
				},
				get onClick() {
					return T.onBack;
				},
				children: (e, t) => {
					var n = b();
					h(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	};
	n(j, (e) => {
		T.onBack && e(i);
	});
	var N = v(j, 2), P = (e) => {
		var t = x(), n = d(t, !0);
		m(() => _(n, T.title)), h(e, t);
	}, F = (e) => {
		var t = S(), n = d(t, !0);
		m(() => _(n, T.title)), h(e, t);
	};
	n(N, (e) => {
		O() ? e(P) : e(F, -1);
	}), g(f), m(() => A = k(f, 1, "panel-page-header svelte-nv2fjm", null, A, { "has-back": !!T.onBack })), h(c, f), p(), D();
}
export { T as t };

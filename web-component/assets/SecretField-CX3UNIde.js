import { $ as e, Ht as t, I as n, M as d, Rt as i, Y as a, _t as o, et as s, k as c, pt as l, q as u, r, x, xt as p, zt as m } from "./index-client-w1jwvPgF.js";
import { ii as h } from "./App-BWe8HNPG.js";
function g(e, t) {
	return t ? `${e}（${t}）` : e;
}
var _ = a("<div class=\"secret-field svelte-rqjvly\"><!> <button type=\"button\" class=\"svelte-rqjvly\"><span aria-hidden=\"true\"></span></button></div>"), v = {
	hash: "svelte-rqjvly",
	code: ".secret-field.svelte-rqjvly {position:relative;display:flex;align-items:center;flex:1 1 auto;width:100%;min-width:0;}\n\n    /* `div` too, to win over the padding each form gives its inputs. */div.secret-field.svelte-rqjvly > input {flex:1;min-width:0;padding-inline-end:48px;}\n\n    /* Edge adds its own button to show a password. */div.secret-field.svelte-rqjvly > input::-ms-reveal {display:none;}\n\n    /* The app's hover background would cover the field. */.secret-field.svelte-rqjvly button[aria-pressed]:where(.svelte-rqjvly) {position:absolute;inset-block:0;inset-inline-end:2px;width:44px;height:auto;background-color:transparent;color:var(--text-muted);\n        /* Keeps the focus ring inside the field. */outline-offset:-4px;}.svg-icon.svelte-rqjvly {--svg: currentColor;--icon-size: 24px;}.show-icon.svelte-rqjvly {mask-image:var(--ehagaki-icon-7669736962696c6974795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hide-icon.svelte-rqjvly {mask-image:var(--ehagaki-icon-7669736962696c6974795f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function y(e, a) {
	m(a, !0), d(e, v);
	let g = r(a, "shown", 15);
	var y = _(), b = o(y);
	n(b, () => a.children);
	var f = p(b, 2), S = o(f);
	let C;
	t(f), t(y), l(() => {
		x(f, "aria-label", a.showLabel), x(f, "aria-pressed", g()), C = c(S, 1, "svg-icon svelte-rqjvly", null, C, {
			"show-icon": !g(),
			"hide-icon": g()
		});
	}), s("click", f, () => g(!g())), s("mousedown", f, function(...e) {
		h?.apply(this, e);
	}), u(e, y), i();
}
e(["click", "mousedown"]);
export { g as n, y as t };

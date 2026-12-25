import { $ as e, At as t, D as n, I as r, J as i, K as a, M as o, Nt as s, Q as c, gt as l, kt as u, lt as d, pt as f, r as p, x as m } from "./index-client-B10c4WQM.js";
import { Zr as h } from "./App-B3jIg9zH.js";
function g(e, t) {
	return t ? `${e}（${t}）` : e;
}
var _ = i("<div class=\"secret-field svelte-rqjvly\"><!> <button type=\"button\" class=\"svelte-rqjvly\"><span aria-hidden=\"true\"></span></button></div>"), v = {
	hash: "svelte-rqjvly",
	code: ".secret-field.svelte-rqjvly {position:relative;display:flex;align-items:center;flex:1 1 auto;width:100%;min-width:0;}\n\n    /* `div` too, to win over the padding each form gives its inputs. */div.secret-field.svelte-rqjvly > input {flex:1;min-width:0;padding-inline-end:48px;}\n\n    /* Edge adds its own button to show a password. */div.secret-field.svelte-rqjvly > input::-ms-reveal {display:none;}\n\n    /* The app's hover background would cover the field. */.secret-field.svelte-rqjvly button[aria-pressed]:where(.svelte-rqjvly) {position:absolute;inset-block:0;inset-inline-end:2px;width:44px;height:auto;background-color:transparent;color:var(--text-muted);\n        /* Keeps the focus ring inside the field. */outline-offset:-4px;}.svg-icon.svelte-rqjvly {--svg: currentColor;--icon-size: 24px;}.show-icon.svelte-rqjvly {mask-image:var(--ehagaki-icon-7669736962696c6974795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.hide-icon.svelte-rqjvly {mask-image:var(--ehagaki-icon-7669736962696c6974795f6f66665f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function y(i, c) {
	t(c, !0), o(i, v);
	let g = p(c, "shown", 15);
	var y = _(), b = f(y);
	r(b, () => c.children);
	var x = l(b, 2), S = f(x);
	let C;
	s(x), s(y), d(() => {
		m(x, "aria-label", c.showLabel), m(x, "aria-pressed", g()), C = n(S, 1, "svg-icon svelte-rqjvly", null, C, {
			"show-icon": !g(),
			"hide-icon": g()
		});
	}), e("click", x, () => g(!g())), e("mousedown", x, function(...e) {
		h?.apply(this, e);
	}), a(i, y), u();
}
c(["click", "mousedown"]);
export { g as n, y as t };

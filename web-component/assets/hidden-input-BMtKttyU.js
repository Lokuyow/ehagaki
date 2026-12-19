import { At as e, J as t, K as n, V as r, i, it as a, kt as o, mt as s, q as c, r as l, wt as u, y as d } from "./index-client-BT0G1IZp.js";
import { I as f } from "./create-id-CKC7oW-9.js";
import { t as p } from "./sr-only-styles-zlyS2NpG.js";
var m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value"
]), h = t("<input/>");
function g(t, g) {
	e(g, !0);
	let _ = l(g, "value", 15), v = i(g, m), y = u(() => f(v, {
		"aria-hidden": "true",
		tabindex: -1,
		style: {
			...p,
			position: "absolute",
			top: "0",
			left: "0"
		}
	}));
	var b = c(), x = s(b), S = (e) => {
		var t = h();
		d(t, () => ({
			...a(y),
			value: _(),
			defaultChecked: a(y).checked
		})), n(e, t);
	}, C = (e) => {
		var t = h(), r = (e) => _(e.currentTarget.value);
		d(t, () => ({
			...a(y),
			value: _(),
			defaultValue: _() ?? "",
			oninput: r
		})), n(e, t);
	};
	r(x, (e) => {
		a(y).type === "checkbox" ? e(S) : e(C, -1);
	}), n(t, b), o();
}
export { g as t };

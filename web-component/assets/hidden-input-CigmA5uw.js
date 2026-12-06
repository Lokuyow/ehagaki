import { Ct as e, Dt as t, J as n, K as r, Ot as i, V as a, i as o, it as s, pt as c, q as l, r as u, y as d } from "./index-client-CqCiFHFs.js";
import { I as f } from "./create-id-Cd4xXLEB.js";
import { t as p } from "./sr-only-styles-CPo3ME6H.js";
var m = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"value"
]), h = n("<input/>");
function g(n, g) {
	i(g, !0);
	let _ = u(g, "value", 15), v = o(g, m), y = e(() => f(v, {
		"aria-hidden": "true",
		tabindex: -1,
		style: {
			...p,
			position: "absolute",
			top: "0",
			left: "0"
		}
	}));
	var b = l(), x = c(b), S = (e) => {
		var t = h();
		d(t, () => ({
			...s(y),
			value: _(),
			defaultChecked: s(y).checked
		})), r(e, t);
	}, C = (e) => {
		var t = h(), n = (e) => _(e.currentTarget.value);
		d(t, () => ({
			...s(y),
			value: _(),
			defaultValue: _() ?? "",
			oninput: n
		})), r(e, t);
	};
	a(x, (e) => {
		s(y).type === "checkbox" ? e(S) : e(C, -1);
	}), r(n, b), t();
}
export { g as t };

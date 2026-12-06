import { Ct as e, Dt as t, Ft as n, I as r, J as i, K as a, Ot as o, Pt as s, V as c, X as l, ft as u, i as d, it as f, pt as p, q as m, r as h, y as g } from "./index-client-CqCiFHFs.js";
import { I as _, U as v, t as y } from "./create-id-Cd4xXLEB.js";
import { g as b } from "./dialogCloseFocus-zD2uC3ta.js";
var x = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"disabled"
]), S = i("<button><!></button>");
function C(i, C) {
	let w = l();
	o(C, !0);
	let T = h(C, "id", 19, () => y(w)), E = h(C, "ref", 15, null), D = h(C, "disabled", 3, !1), O = d(C, x), k = b.create({
		variant: v(() => "close"),
		id: v(() => T()),
		ref: v(() => E(), (e) => E(e)),
		disabled: v(() => !!D())
	}), A = e(() => _(O, k.props));
	var j = m(), M = p(j), N = (e) => {
		var t = m(), n = p(t);
		r(n, () => C.child, () => ({ props: f(A) })), a(e, t);
	}, P = (e) => {
		var t = S();
		g(t, () => ({ ...f(A) }));
		var i = u(t);
		r(i, () => C.children ?? n), s(t), a(e, t);
	};
	c(M, (e) => {
		C.child ? e(N) : e(P, -1);
	}), a(i, j), t();
}
export { C as t };

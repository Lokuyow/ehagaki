import { Qo as e, Xo as t, oo as n, xo as r } from "./App-UDTR5mux.js";
import { At as i, I as a, It as o, J as s, K as c, Nt as l, V as u, X as d, i as f, it as p, kt as m, mt as h, pt as g, q as _, r as v, wt as y, y as b } from "./index-client-B10c4WQM.js";
var x = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children"
]), S = s("<div><!></div>");
function C(s, C) {
	let w = d();
	i(C, !0);
	let T = v(C, "ref", 15, null), E = v(C, "id", 19, () => r(w)), D = f(C, x), O = n.create({
		id: e(() => E()),
		ref: e(() => T(), (e) => T(e))
	}), k = y(() => t(D, O.props));
	var A = _(), j = h(A), M = (e) => {
		var t = _(), n = h(t);
		a(n, () => C.child, () => ({ props: p(k) })), c(e, t);
	}, N = (e) => {
		var t = S();
		b(t, () => ({ ...p(k) }));
		var n = g(t);
		a(n, () => C.children ?? o), l(t), c(e, t);
	};
	u(j, (e) => {
		C.child ? e(M) : e(N, -1);
	}), c(s, A), m();
}
export { C as t };

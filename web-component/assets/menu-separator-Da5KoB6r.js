import { as as e, ho as t, ko as n, ss as _ } from "./App-BWe8HNPG.js";
import { H as m, Ht as a, I as o, J as s, Pt as c, Rt as l, Y as u, Z as d, _t as f, at as p, i, q as h, qt as g, r, vt as v, y, zt as b } from "./index-client-w1jwvPgF.js";
var x = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children"
]), S = u("<div><!></div>");
function C(u, C) {
	let w = d();
	b(C, !0);
	let T = r(C, "ref", 15, null), E = r(C, "id", 19, () => n(w)), D = i(C, x), O = t.create({
		id: _(() => E()),
		ref: _(() => T(), (e) => T(e))
	}), k = c(() => e(D, O.props));
	var A = s(), j = v(A), M = (e) => {
		var t = s(), n = v(t);
		o(n, () => C.child, () => ({ props: p(k) })), h(e, t);
	}, N = (e) => {
		var t = S();
		y(t, () => ({ ...p(k) }));
		var n = f(t);
		o(n, () => C.children ?? g), a(t), h(e, t);
	};
	m(j, (e) => {
		C.child ? e(M) : e(N, -1);
	}), h(u, A), l();
}
export { C as t };

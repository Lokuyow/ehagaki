import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, i as c, it as l, kt as u, mt as d, pt as f, q as p, r as m, wt as h, y as g } from "./index-client-BT0G1IZp.js";
import { I as _, U as v, t as y } from "./create-id-CKC7oW-9.js";
import { v as b, y as x } from "./dialogCloseFocus-DwRITIuq.js";
var S = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"forceMount",
	"child",
	"children",
	"ref"
]), C = r("<div><!></div>");
function w(r, b) {
	let w = s();
	e(b, !0);
	let T = m(b, "id", 19, () => y(w)), E = m(b, "forceMount", 3, !1), D = m(b, "ref", 15, null), O = c(b, S), k = x.create({
		id: v(() => T()),
		ref: v(() => D(), (e) => D(e))
	}), A = h(() => _(O, k.props));
	var j = p(), M = d(j), N = (e) => {
		var r = p(), s = d(r), c = (e) => {
			var n = p(), r = d(n);
			{
				let e = h(() => ({
					props: _(l(A)),
					...k.snippetProps
				}));
				t(r, () => b.child, () => l(e));
			}
			i(e, n);
		}, u = (e) => {
			var r = C();
			g(r, (e) => ({ ...e }), [() => _(l(A))]);
			var o = f(r);
			t(o, () => b.children ?? a, () => k.snippetProps), n(r), i(e, r);
		};
		o(s, (e) => {
			b.child ? e(c) : e(u, -1);
		}), i(e, r);
	};
	o(M, (e) => {
		(k.shouldRender || E()) && e(N);
	}), i(r, j), u();
}
var T = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref"
]), E = r("<div><!></div>");
function D(r, x) {
	let S = s();
	e(x, !0);
	let C = m(x, "id", 19, () => y(S)), w = m(x, "ref", 15, null), D = c(x, T), O = b.create({
		id: v(() => C()),
		ref: v(() => w(), (e) => w(e))
	}), k = h(() => _(D, O.props));
	var A = p(), j = d(A), M = (e) => {
		var n = p(), r = d(n);
		t(r, () => x.child, () => ({ props: l(k) })), i(e, n);
	}, N = (e) => {
		var r = E();
		g(r, () => ({ ...l(k) }));
		var o = f(r);
		t(o, () => x.children ?? a), n(r), i(e, r);
	};
	o(j, (e) => {
		x.child ? e(M) : e(N, -1);
	}), i(r, A), u();
}
export { w as n, D as t };

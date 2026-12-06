import { B as e, Ct as t, Dt as n, Ft as r, H as i, I as a, K as o, Ot as s, V as c, W as l, it as u, pt as d, q as f, wt as p } from "./index-client-CqCiFHFs.js";
import { N as m, U as h, j as g, n as _ } from "./create-id-Cd4xXLEB.js";
function v(t, n) {
	var i = f(), s = d(i);
	e(s, () => n.children, (e) => {
		var t = f(), i = d(t);
		a(i, () => n.children ?? r), o(e, t);
	}), o(t, i);
}
var y = new m("BitsConfig");
function b() {
	let e = new x(null, {});
	return y.getOr(e).opts;
}
var x = class {
	opts;
	constructor(e, t) {
		let n = S(e, t);
		this.opts = {
			defaultPortalTo: n((e) => e.defaultPortalTo),
			defaultLocale: n((e) => e.defaultLocale)
		};
	}
};
function S(e, t) {
	return (n) => h(() => {
		let r = n(t)?.current;
		if (r !== void 0) return r;
		if (e !== null) return n(e.opts)?.current;
	});
}
function C(e, t) {
	return (n) => {
		let r = b();
		return h(() => {
			let i = n();
			if (i !== void 0) return i;
			let a = e(r).current;
			return a === void 0 ? t : a;
		});
	};
}
var w = C((e) => e.defaultLocale, "en"), T = C((e) => e.defaultPortalTo, "body");
function E(e, m) {
	s(m, !0);
	let h = T(() => m.to), y = p(), b = t(x);
	function x() {
		if (!_ || m.disabled) return null;
		let e = null;
		return e = typeof h.current == "string" ? document.querySelector(h.current) : h.current, e;
	}
	let S;
	function C() {
		S &&= (l(S), null);
	}
	g([() => u(b), () => m.disabled], ([e, t]) => {
		if (!e || t) C();
		else return S = i(v, {
			target: e,
			props: { children: m.children },
			context: y
		}), () => {
			C();
		};
	});
	var w = f(), E = d(w), D = (e) => {
		var t = f(), n = d(t);
		a(n, () => m.children ?? r), o(e, t);
	};
	c(E, (e) => {
		m.disabled && e(D);
	}), o(e, w), n();
}
export { w as n, E as t };

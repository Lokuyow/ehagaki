import { At as e, B as t, Et as n, H as r, I as i, K as a, Lt as o, V as s, W as c, it as l, kt as u, mt as d, q as f, wt as p } from "./index-client-BT0G1IZp.js";
import { N as m, U as h, j as g, n as _ } from "./create-id-CKC7oW-9.js";
function v(e, n) {
	var r = f(), s = d(r);
	t(s, () => n.children, (e) => {
		var t = f(), r = d(t);
		i(r, () => n.children ?? o), a(e, t);
	}), a(e, r);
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
function E(t, m) {
	e(m, !0);
	let h = T(() => m.to), y = n(), b = p(x);
	function x() {
		if (!_ || m.disabled) return null;
		let e = null;
		return e = typeof h.current == "string" ? document.querySelector(h.current) : h.current, e;
	}
	let S;
	function C() {
		S &&= (c(S), null);
	}
	g([() => l(b), () => m.disabled], ([e, t]) => {
		if (!e || t) C();
		else return S = r(v, {
			target: e,
			props: { children: m.children },
			context: y
		}), () => {
			C();
		};
	});
	var w = f(), E = d(w), D = (e) => {
		var t = f(), n = d(t);
		i(n, () => m.children ?? o), a(e, t);
	};
	s(E, (e) => {
		m.disabled && e(D);
	}), a(t, w), u();
}
export { w as n, E as t };

import { Ct as e, Dt as t, Ft as n, I as r, J as i, K as a, Ot as o, Pt as s, V as c, X as l, a as u, ft as d, ht as f, i as p, it as m, pt as h, q as g, r as _, y as v } from "./index-client-CqCiFHFs.js";
import { I as y, U as b, t as x } from "./create-id-Cd4xXLEB.js";
import { i as S } from "./use-id-COFcH4_4.js";
import { _ as C, a as w, b as T, d as E, f as D, i as O, o as k } from "./dialogCloseFocus-zD2uC3ta.js";
function A(e, i) {
	o(i, !0);
	let s = _(i, "open", 15, !1), c = _(i, "onOpenChange", 3, S), l = _(i, "onOpenChangeComplete", 3, S);
	T.create({
		variant: b(() => "dialog"),
		open: b(() => s(), (e) => {
			s(e), c()(e);
		}),
		onOpenChangeComplete: b(() => l())
	});
	var u = g(), d = h(u);
	r(d, () => i.children ?? n), a(e, u), t();
}
var j = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"children",
	"child",
	"ref",
	"forceMount",
	"onCloseAutoFocus",
	"onOpenAutoFocus",
	"onEscapeKeydown",
	"onInteractOutside",
	"trapFocus",
	"preventScroll",
	"preventOverflowTextSelection",
	"restoreScrollDelay"
]), M = i("<!> <!>", 1), N = i("<!> <div><!></div>", 1);
function P(i, T) {
	let A = l();
	o(T, !0);
	let P = _(T, "id", 19, () => x(A)), F = _(T, "ref", 15, null), I = _(T, "forceMount", 3, !1), L = _(T, "onCloseAutoFocus", 3, S), R = _(T, "onOpenAutoFocus", 3, S), z = _(T, "onEscapeKeydown", 3, S), B = _(T, "onInteractOutside", 3, S), V = _(T, "trapFocus", 3, !0), H = _(T, "preventScroll", 3, !0), U = _(T, "preventOverflowTextSelection", 3, !0), W = _(T, "restoreScrollDelay", 3, null), G = p(T, j), K = C.create({
		id: b(() => P()),
		ref: b(() => F(), (e) => F(e))
	}), q = e(() => y(G, K.props));
	var J = g(), Y = h(J), X = (t) => {
		k(t, {
			get ref() {
				return K.opts.ref;
			},
			loop: !0,
			get trapFocus() {
				return V();
			},
			get enabled() {
				return K.root.opts.open.current;
			},
			get onOpenAutoFocus() {
				return R();
			},
			get onCloseAutoFocus() {
				return L();
			},
			focusScope: (t, i) => {
				let o = () => (i?.()).props;
				E(t, u(() => m(q), {
					get enabled() {
						return K.root.opts.open.current;
					},
					get ref() {
						return K.opts.ref;
					},
					onEscapeKeydown: (e) => {
						z()(e), !e.defaultPrevented && K.root.handleClose();
					},
					children: (t, i) => {
						D(t, u(() => m(q), {
							get ref() {
								return K.opts.ref;
							},
							get enabled() {
								return K.root.opts.open.current;
							},
							onInteractOutside: (e) => {
								B()(e), !e.defaultPrevented && K.root.handleClose();
							},
							children: (t, i) => {
								w(t, u(() => m(q), {
									get preventOverflowTextSelection() {
										return U();
									},
									get ref() {
										return K.opts.ref;
									},
									get enabled() {
										return K.root.opts.open.current;
									},
									children: (t, i) => {
										var l = g(), u = h(l), p = (t) => {
											var n = M(), i = h(n), s = (e) => {
												O(e, {
													get preventScroll() {
														return H();
													},
													get restoreScrollDelay() {
														return W();
													}
												});
											};
											c(i, (e) => {
												K.root.opts.open.current && e(s);
											});
											var l = f(i, 2);
											{
												let t = e(() => ({
													props: y(m(q), o()),
													...K.snippetProps
												}));
												r(l, () => T.child, () => m(t));
											}
											a(t, n);
										}, _ = (e) => {
											var t = N(), i = h(t);
											O(i, { get preventScroll() {
												return H();
											} });
											var c = f(i, 2);
											v(c, (e) => ({ ...e }), [() => y(m(q), o())]);
											var l = d(c);
											r(l, () => T.children ?? n), s(c), a(e, t);
										};
										c(u, (e) => {
											T.child ? e(p) : e(_, -1);
										}), a(t, l);
									},
									$$slots: { default: !0 }
								}));
							},
							$$slots: { default: !0 }
						}));
					},
					$$slots: { default: !0 }
				}));
			},
			$$slots: { focusScope: !0 }
		});
	};
	c(Y, (e) => {
		(K.shouldRender || I()) && e(X);
	}), a(i, J), t();
}
export { A as n, P as t };

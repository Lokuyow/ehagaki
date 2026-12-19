import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, a as c, gt as l, i as u, it as d, kt as f, mt as p, pt as m, q as h, r as g, wt as _, y as v } from "./index-client-BT0G1IZp.js";
import { I as y, U as b, t as x } from "./create-id-CKC7oW-9.js";
import { i as S } from "./use-id-C44D_NPk.js";
import { _ as C, a as w, b as T, d as E, f as D, i as O, o as k } from "./dialogCloseFocus-DwRITIuq.js";
function A(n, r) {
	e(r, !0);
	let o = g(r, "open", 15, !1), s = g(r, "onOpenChange", 3, S), c = g(r, "onOpenChangeComplete", 3, S);
	T.create({
		variant: b(() => "dialog"),
		open: b(() => o(), (e) => {
			o(e), s()(e);
		}),
		onOpenChangeComplete: b(() => c())
	});
	var l = h(), u = p(l);
	t(u, () => r.children ?? a), i(n, l), f();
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
]), M = r("<!> <!>", 1), N = r("<!> <div><!></div>", 1);
function P(r, T) {
	let A = s();
	e(T, !0);
	let P = g(T, "id", 19, () => x(A)), F = g(T, "ref", 15, null), I = g(T, "forceMount", 3, !1), L = g(T, "onCloseAutoFocus", 3, S), R = g(T, "onOpenAutoFocus", 3, S), z = g(T, "onEscapeKeydown", 3, S), B = g(T, "onInteractOutside", 3, S), V = g(T, "trapFocus", 3, !0), H = g(T, "preventScroll", 3, !0), U = g(T, "preventOverflowTextSelection", 3, !0), W = g(T, "restoreScrollDelay", 3, null), G = u(T, j), K = C.create({
		id: b(() => P()),
		ref: b(() => F(), (e) => F(e))
	}), q = _(() => y(G, K.props));
	var J = h(), Y = p(J), X = (e) => {
		k(e, {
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
			focusScope: (e, r) => {
				let s = () => (r?.()).props;
				E(e, c(() => d(q), {
					get enabled() {
						return K.root.opts.open.current;
					},
					get ref() {
						return K.opts.ref;
					},
					onEscapeKeydown: (e) => {
						z()(e), !e.defaultPrevented && K.root.handleClose();
					},
					children: (e, r) => {
						D(e, c(() => d(q), {
							get ref() {
								return K.opts.ref;
							},
							get enabled() {
								return K.root.opts.open.current;
							},
							onInteractOutside: (e) => {
								B()(e), !e.defaultPrevented && K.root.handleClose();
							},
							children: (e, r) => {
								w(e, c(() => d(q), {
									get preventOverflowTextSelection() {
										return U();
									},
									get ref() {
										return K.opts.ref;
									},
									get enabled() {
										return K.root.opts.open.current;
									},
									children: (e, r) => {
										var c = h(), u = p(c), f = (e) => {
											var n = M(), r = p(n), a = (e) => {
												O(e, {
													get preventScroll() {
														return H();
													},
													get restoreScrollDelay() {
														return W();
													}
												});
											};
											o(r, (e) => {
												K.root.opts.open.current && e(a);
											});
											var c = l(r, 2);
											{
												let e = _(() => ({
													props: y(d(q), s()),
													...K.snippetProps
												}));
												t(c, () => T.child, () => d(e));
											}
											i(e, n);
										}, g = (e) => {
											var r = N(), o = p(r);
											O(o, { get preventScroll() {
												return H();
											} });
											var c = l(o, 2);
											v(c, (e) => ({ ...e }), [() => y(d(q), s())]);
											var u = m(c);
											t(u, () => T.children ?? a), n(c), i(e, r);
										};
										o(u, (e) => {
											T.child ? e(f) : e(g, -1);
										}), i(e, c);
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
	o(Y, (e) => {
		(K.shouldRender || I()) && e(X);
	}), i(r, J), f();
}
export { A as n, P as t };

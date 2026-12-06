import { Ct as e, Dt as t, Ft as n, I as r, J as i, K as a, Ot as o, V as s, a as c, bt as l, gt as u, ht as d, i as f, it as p, n as m, ot as h, pt as g, q as _, r as v, tt as y, ut as b, vt as x } from "./index-client-CqCiFHFs.js";
import { A as S, C, D as w, H as T, I as E, L as D, N as O, O as k, U as A, i as j, j as M, l as N, q as P, z as F } from "./create-id-Cd4xXLEB.js";
import { t as I } from "./use-id-COFcH4_4.js";
import { a as L, d as R, f as ee, i as z, o as te } from "./dialogCloseFocus-zD2uC3ta.js";
import { a as ne, c as re, i as ie, l as ae, n as oe, o as se, r as ce, s as le, t as ue } from "./floating-ui.dom-YPLH28eg.js";
var B = new O("Floating.Root"), V = new O("Floating.Root"), H = class e {
	static create(t = !1) {
		return t ? V.set(new e()) : B.set(new e());
	}
	anchorNode = P(null);
	customAnchorNode = P(null);
	triggerNode = P(null);
	constructor() {
		b(() => {
			this.customAnchorNode.current ? typeof this.customAnchorNode.current == "string" ? this.anchorNode.current = document.querySelector(this.customAnchorNode.current) : this.anchorNode.current = this.customAnchorNode.current : this.anchorNode.current = this.triggerNode.current;
		});
	}
}, U = class e {
	static create(t, n = !1) {
		return n ? new e(t, V.get()) : new e(t, B.get());
	}
	opts;
	root;
	constructor(e, t) {
		this.opts = e, this.root = t, t.triggerNode = e.virtualEl && e.virtualEl.current ? T(e.virtualEl.current) : e.ref;
	}
};
function de(e, i) {
	o(i, !0);
	let s = v(i, "tooltip", 3, !1);
	H.create(h(() => s()));
	var c = _(), l = g(c);
	r(l, () => i.children ?? n), a(e, c), t();
}
function W(e) {
	return typeof e == "function" ? e() : e;
}
function G(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function K(e, t) {
	let n = G(e);
	return Math.round(t * n) / n;
}
function fe(e) {
	return {
		[`--bits-${e}-content-transform-origin`]: "var(--bits-floating-transform-origin)",
		[`--bits-${e}-content-available-width`]: "var(--bits-floating-available-width)",
		[`--bits-${e}-content-available-height`]: "var(--bits-floating-available-height)",
		[`--bits-${e}-anchor-width`]: "var(--bits-floating-anchor-width)",
		[`--bits-${e}-anchor-height`]: "var(--bits-floating-anchor-height)"
	};
}
function pe(e, i) {
	o(i, !0);
	let s = v(i, "tooltip", 3, !1);
	U.create({
		id: A(() => i.id),
		virtualEl: A(() => i.virtualEl),
		ref: h(() => i.ref)
	}, h(() => s()));
	var c = _(), l = g(c);
	r(l, () => i.children ?? n), a(e, c), t();
}
function me(t) {
	let n = t.whileElementsMounted, r = e(() => W(t.open) ?? !0), i = e(() => W(t.middleware)), a = e(() => W(t.transform) ?? !0), o = e(() => W(t.placement) ?? "bottom"), s = e(() => W(t.strategy) ?? "absolute"), c = e(() => W(t.sideOffset) ?? 0), d = e(() => W(t.alignOffset) ?? 0), f = t.reference, m = l(0), h = l(0), g = P(null), _ = l(u(p(s))), v = l(u(p(o))), y = l(u({})), S = l(!1), C = !1, w = 0, T = !1, E = e(() => {
		let e = g.current ? K(g.current, p(m)) : p(m), t = g.current ? K(g.current, p(h)) : p(h);
		return p(a) ? {
			position: p(_),
			left: "0",
			top: "0",
			transform: `translate(${e}px, ${t}px)`,
			...g.current && G(g.current) >= 1.5 && { willChange: "transform" }
		} : {
			position: p(_),
			left: `${e}px`,
			top: `${t}px`
		};
	}), D;
	function O() {
		if (T || f.current === null || g.current === null) return;
		let e = f.current, t = g.current, n = ++w;
		ce(e, t, {
			middleware: p(i),
			placement: p(o),
			strategy: p(s)
		}).then((i) => {
			if (n === w && f.current === e && g.current === t) {
				if (he(e)) x(y, {
					...p(y),
					hide: {
						...p(y).hide,
						referenceHidden: !0
					}
				}, !0);
				else {
					if (!p(r) && p(m) !== 0 && p(h) !== 0) {
						let e = Math.max(Math.abs(p(c)), Math.abs(p(d)), 15);
						if (i.x <= e && i.y <= e) return;
					}
					x(m, i.x, !0), x(h, i.y, !0), x(_, i.strategy, !0), x(v, i.placement, !0), x(y, i.middlewareData, !0), x(S, !0);
				}
			}
		});
	}
	function k() {
		typeof D == "function" && (D(), D = void 0), w++;
	}
	function A() {
		k(), n === void 0 ? O() : p(r) && f.current !== null && g.current !== null && (D = n(f.current, g.current, O));
	}
	function j() {
		!p(r) && g.current === null && x(S, !1);
	}
	function M() {
		return [
			p(i),
			p(o),
			p(s),
			p(c),
			p(d),
			p(r)
		];
	}
	return b(() => {
		n === void 0 && p(r) && O();
	}), b(A), b(() => {
		n !== void 0 && (M(), p(r) && p(S) ? C ? O() : C = !0 : C = !1);
	}), b(j), b(() => () => {
		T = !0, k();
	}), {
		floating: g,
		reference: f,
		get strategy() {
			return p(_);
		},
		get placement() {
			return p(v);
		},
		get middlewareData() {
			return p(y);
		},
		get isPositioned() {
			return p(S);
		},
		get floatingStyles() {
			return p(E);
		},
		get update() {
			return O;
		}
	};
}
function he(e) {
	return e instanceof Element ? !e.isConnected || e instanceof HTMLElement && e.hidden ? !0 : e.getClientRects().length === 0 : !1;
}
var ge = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, q = new O("Floating.Content"), _e = class t {
	static create(e, n = !1) {
		return n ? q.set(new t(e, V.get())) : q.set(new t(e, B.get()));
	}
	opts;
	root;
	contentRef = P(null);
	wrapperRef = P(null);
	arrowRef = P(null);
	contentAttachment = C(this.contentRef);
	wrapperAttachment = C(this.wrapperRef);
	arrowAttachment = C(this.arrowRef);
	arrowId = P(I());
	#e = e(() => {
		if (typeof this.opts.style == "string") return F(this.opts.style);
		if (!this.opts.style) return {};
	});
	#t = void 0;
	#n = new S(() => this.arrowRef.current ?? void 0);
	#r = e(() => this.#n?.width ?? 0);
	#i = e(() => this.#n?.height ?? 0);
	#a = e(() => this.opts.side?.current + (this.opts.align.current === "center" ? "" : `-${this.opts.align.current}`));
	#o = e(() => Array.isArray(this.opts.collisionBoundary.current) ? this.opts.collisionBoundary.current : [this.opts.collisionBoundary.current]);
	#s = e(() => p(this.#o).length > 0);
	get hasExplicitBoundaries() {
		return p(this.#s);
	}
	set hasExplicitBoundaries(e) {
		x(this.#s, e);
	}
	#c = e(() => ({
		padding: this.opts.collisionPadding.current,
		boundary: p(this.#o).filter(N),
		altBoundary: this.hasExplicitBoundaries
	}));
	get detectOverflowOptions() {
		return p(this.#c);
	}
	set detectOverflowOptions(e) {
		x(this.#c, e);
	}
	#l = l(void 0);
	#u = l(void 0);
	#d = l(void 0);
	#f = l(void 0);
	#p = e(() => [
		le({
			mainAxis: this.opts.sideOffset.current + p(this.#i),
			alignmentAxis: this.opts.alignOffset.current
		}),
		this.opts.avoidCollisions.current && re({
			mainAxis: !0,
			crossAxis: !1,
			limiter: this.opts.sticky.current === "partial" ? se() : void 0,
			...this.detectOverflowOptions
		}),
		this.opts.avoidCollisions.current && ie({ ...this.detectOverflowOptions }),
		ae({
			...this.detectOverflowOptions,
			apply: ({ rects: e, availableWidth: t, availableHeight: n }) => {
				let { width: r, height: i } = e.reference;
				x(this.#l, t, !0), x(this.#u, n, !0), x(this.#d, r, !0), x(this.#f, i, !0);
			}
		}),
		this.arrowRef.current && ue({
			element: this.arrowRef.current,
			padding: this.opts.arrowPadding.current
		}),
		ve({
			arrowWidth: p(this.#r),
			arrowHeight: p(this.#i)
		}),
		this.opts.hideWhenDetached.current && ne({
			strategy: "referenceHidden",
			...this.detectOverflowOptions
		})
	].filter(Boolean));
	get middleware() {
		return p(this.#p);
	}
	set middleware(e) {
		x(this.#p, e);
	}
	floating;
	#m = e(() => ye(this.floating.placement));
	get placedSide() {
		return p(this.#m);
	}
	set placedSide(e) {
		x(this.#m, e);
	}
	#h = e(() => be(this.floating.placement));
	get placedAlign() {
		return p(this.#h);
	}
	set placedAlign(e) {
		x(this.#h, e);
	}
	#g = e(() => this.floating.middlewareData.arrow?.x ?? 0);
	get arrowX() {
		return p(this.#g);
	}
	set arrowX(e) {
		x(this.#g, e);
	}
	#_ = e(() => this.floating.middlewareData.arrow?.y ?? 0);
	get arrowY() {
		return p(this.#_);
	}
	set arrowY(e) {
		x(this.#_, e);
	}
	#v = e(() => this.floating.middlewareData.arrow?.centerOffset !== 0);
	get cannotCenterArrow() {
		return p(this.#v);
	}
	set cannotCenterArrow(e) {
		x(this.#v, e);
	}
	#y = l("auto");
	get contentZIndex() {
		return p(this.#y);
	}
	set contentZIndex(e) {
		x(this.#y, e, !0);
	}
	#b = e(() => ge[this.placedSide]);
	get arrowBaseSide() {
		return p(this.#b);
	}
	set arrowBaseSide(e) {
		x(this.#b, e);
	}
	#x = e(() => ({
		id: this.opts.wrapperId.current,
		"data-bits-floating-content-wrapper": "",
		style: {
			...this.floating.floatingStyles,
			transform: this.floating.isPositioned ? this.floating.floatingStyles.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: this.contentZIndex,
			"--bits-floating-transform-origin": `${this.floating.middlewareData.transformOrigin?.x} ${this.floating.middlewareData.transformOrigin?.y}`,
			"--bits-floating-available-width": `${p(this.#l)}px`,
			"--bits-floating-available-height": `${p(this.#u)}px`,
			"--bits-floating-anchor-width": `${p(this.#d)}px`,
			"--bits-floating-anchor-height": `${p(this.#f)}px`,
			...this.floating.middlewareData.hide?.referenceHidden && {
				visibility: "hidden",
				"pointer-events": "none"
			},
			...p(this.#e)
		},
		dir: this.opts.dir.current,
		...this.wrapperAttachment
	}));
	get wrapperProps() {
		return p(this.#x);
	}
	set wrapperProps(e) {
		x(this.#x, e);
	}
	#S = e(() => ({
		"data-side": this.placedSide,
		"data-align": this.placedAlign,
		style: D({ ...p(this.#e) }),
		...this.contentAttachment
	}));
	get props() {
		return p(this.#S);
	}
	set props(e) {
		x(this.#S, e);
	}
	#C = e(() => ({
		position: "absolute",
		left: this.arrowX ? `${this.arrowX}px` : void 0,
		top: this.arrowY ? `${this.arrowY}px` : void 0,
		[this.arrowBaseSide]: 0,
		"transform-origin": {
			top: "",
			right: "0 0",
			bottom: "center 0",
			left: "100% 0"
		}[this.placedSide],
		transform: {
			top: "translateY(100%)",
			right: "translateY(50%) rotate(90deg) translateX(-50%)",
			bottom: "rotate(180deg)",
			left: "translateY(50%) rotate(-90deg) translateX(50%)"
		}[this.placedSide],
		visibility: this.cannotCenterArrow ? "hidden" : void 0
	}));
	get arrowStyle() {
		return p(this.#C);
	}
	set arrowStyle(e) {
		x(this.#C, e);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.#t = e.updatePositionStrategy, e.customAnchor && (this.root.customAnchorNode.current = e.customAnchor.current), M(() => e.customAnchor.current, (e) => {
			this.root.customAnchorNode.current = e;
		}), this.floating = me({
			strategy: () => this.opts.strategy.current,
			placement: () => p(this.#a),
			middleware: () => this.middleware,
			reference: this.root.anchorNode,
			whileElementsMounted: (...e) => oe(...e, { animationFrame: this.#t?.current === "always" }),
			open: () => this.opts.enabled.current,
			sideOffset: () => this.opts.sideOffset.current,
			alignOffset: () => this.opts.alignOffset.current
		}), b(() => {
			this.floating.isPositioned && this.opts.onPlaced?.current();
		}), M([() => this.contentRef.current, () => this.opts.enabled.current], ([e, t]) => {
			if (!e || !t) return;
			let n = k(e), r = n.requestAnimationFrame(() => {
				if (this.contentRef.current !== e || !this.opts.enabled.current) return;
				let t = n.getComputedStyle(e).zIndex;
				t !== this.contentZIndex && (this.contentZIndex = t);
			});
			return () => {
				n.cancelAnimationFrame(r);
			};
		}), b(() => {
			this.floating.floating.current = this.wrapperRef.current;
		});
	}
};
function ve(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = J(n), u = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
			return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
				x: p,
				y: m
			} };
		}
	};
}
function J(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
function ye(e) {
	return J(e)[0];
}
function be(e) {
	return J(e)[1];
}
function xe(i, s) {
	o(s, !0);
	let c = v(s, "side", 3, "bottom"), l = v(s, "sideOffset", 3, 0), u = v(s, "align", 3, "center"), d = v(s, "alignOffset", 3, 0), f = v(s, "arrowPadding", 3, 0), m = v(s, "avoidCollisions", 3, !0), y = v(s, "collisionBoundary", 19, () => []), b = v(s, "collisionPadding", 3, 0), x = v(s, "hideWhenDetached", 3, !1), S = v(s, "onPlaced", 3, () => {}), C = v(s, "sticky", 3, "partial"), w = v(s, "updatePositionStrategy", 3, "optimized"), T = v(s, "strategy", 3, "fixed"), D = v(s, "dir", 3, "ltr"), O = v(s, "style", 19, () => ({})), k = v(s, "wrapperId", 19, I), j = v(s, "customAnchor", 3, null), M = v(s, "tooltip", 3, !1), N = _e.create({
		side: A(() => c()),
		sideOffset: A(() => l()),
		align: A(() => u()),
		alignOffset: A(() => d()),
		id: A(() => s.id),
		arrowPadding: A(() => f()),
		avoidCollisions: A(() => m()),
		collisionBoundary: A(() => y()),
		collisionPadding: A(() => b()),
		hideWhenDetached: A(() => x()),
		onPlaced: A(() => S()),
		sticky: A(() => C()),
		updatePositionStrategy: A(() => w()),
		strategy: A(() => T()),
		dir: A(() => D()),
		style: A(() => O()),
		enabled: A(() => s.enabled),
		wrapperId: A(() => k()),
		customAnchor: A(() => j())
	}, h(() => M())), P = e(() => E(N.wrapperProps, { style: { pointerEvents: "auto" } }));
	var F = _(), L = g(F);
	r(L, () => s.content ?? n, () => ({
		props: N.props,
		wrapperProps: p(P)
	})), a(i, F), t();
}
function Se(e, i) {
	o(i, !0), m(() => {
		i.onPlaced?.();
	});
	var s = _(), c = g(s);
	r(c, () => i.content ?? n, () => ({
		props: {},
		wrapperProps: {}
	})), a(e, s), t();
}
var Ce = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"content",
	"isStatic",
	"onPlaced"
]);
function we(e, t) {
	let n = v(t, "isStatic", 3, !1), r = f(t, Ce);
	var i = _(), o = g(i), l = (e) => {
		Se(e, {
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		});
	}, u = (e) => {
		xe(e, c({
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		}, () => r));
	};
	s(o, (e) => {
		n() ? e(l) : e(u, -1);
	}), a(e, i);
}
var Y = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled.forceMount.ref.tooltip.contentPointerEvents".split(".")), Te = i("<!> <!>", 1);
function X(i, c) {
	o(c, !0);
	let l = v(c, "interactOutsideBehavior", 3, "close"), u = v(c, "trapFocus", 3, !0), m = v(c, "isValidEvent", 3, () => !1), h = v(c, "customAnchor", 3, null), y = v(c, "isStatic", 3, !1), b = v(c, "tooltip", 3, !1), x = v(c, "contentPointerEvents", 3, "auto"), S = f(c, Y), C = e(() => c.preventScroll ?? !0), w = e(() => c.strategy ?? (p(C) ? "fixed" : "absolute"));
	we(i, {
		get isStatic() {
			return y();
		},
		get id() {
			return c.id;
		},
		get side() {
			return c.side;
		},
		get sideOffset() {
			return c.sideOffset;
		},
		get align() {
			return c.align;
		},
		get alignOffset() {
			return c.alignOffset;
		},
		get arrowPadding() {
			return c.arrowPadding;
		},
		get avoidCollisions() {
			return c.avoidCollisions;
		},
		get collisionBoundary() {
			return c.collisionBoundary;
		},
		get collisionPadding() {
			return c.collisionPadding;
		},
		get sticky() {
			return c.sticky;
		},
		get hideWhenDetached() {
			return c.hideWhenDetached;
		},
		get updatePositionStrategy() {
			return c.updatePositionStrategy;
		},
		get strategy() {
			return p(w);
		},
		get dir() {
			return c.dir;
		},
		get wrapperId() {
			return c.wrapperId;
		},
		get style() {
			return c.style;
		},
		get onPlaced() {
			return c.onPlaced;
		},
		get customAnchor() {
			return h();
		},
		get enabled() {
			return c.enabled;
		},
		get tooltip() {
			return b();
		},
		content: (t, i) => {
			let o = () => (i?.()).props, f = () => (i?.()).wrapperProps;
			var h = Te(), v = g(h), y = (e) => {
				z(e, { get preventScroll() {
					return p(C);
				} });
			}, b = (e) => {
				z(e, { get preventScroll() {
					return p(C);
				} });
			};
			s(v, (e) => {
				c.forceMount && c.enabled ? e(y) : c.forceMount || e(b, 1);
			});
			var w = d(v, 2);
			te(w, {
				get onOpenAutoFocus() {
					return c.onOpenAutoFocus;
				},
				get onCloseAutoFocus() {
					return c.onCloseAutoFocus;
				},
				get loop() {
					return c.loop;
				},
				get enabled() {
					return c.enabled;
				},
				get trapFocus() {
					return u();
				},
				get forceMount() {
					return c.forceMount;
				},
				get ref() {
					return c.ref;
				},
				focusScope: (t, i) => {
					let s = () => (i?.()).props;
					R(t, {
						get onEscapeKeydown() {
							return c.onEscapeKeydown;
						},
						get escapeKeydownBehavior() {
							return c.escapeKeydownBehavior;
						},
						get enabled() {
							return c.enabled;
						},
						get ref() {
							return c.ref;
						},
						children: (t, i) => {
							ee(t, {
								get id() {
									return c.id;
								},
								get onInteractOutside() {
									return c.onInteractOutside;
								},
								get onFocusOutside() {
									return c.onFocusOutside;
								},
								get interactOutsideBehavior() {
									return l();
								},
								get isValidEvent() {
									return m();
								},
								get enabled() {
									return c.enabled;
								},
								get ref() {
									return c.ref;
								},
								children: (t, i) => {
									let l = () => (i?.()).props;
									L(t, {
										get id() {
											return c.id;
										},
										get preventOverflowTextSelection() {
											return c.preventOverflowTextSelection;
										},
										get onPointerDown() {
											return c.onPointerDown;
										},
										get onPointerUp() {
											return c.onPointerUp;
										},
										get enabled() {
											return c.enabled;
										},
										get ref() {
											return c.ref;
										},
										children: (t, i) => {
											var u = _(), d = g(u);
											{
												let t = e(() => ({
													props: E(S, o(), l(), s(), {
														id: c.id,
														style: { pointerEvents: x() }
													}),
													wrapperProps: f()
												}));
												r(d, () => c.popper ?? n, () => p(t));
											}
											a(t, u);
										},
										$$slots: { default: !0 }
									});
								},
								$$slots: { default: !0 }
							});
						},
						$$slots: { default: !0 }
					});
				},
				$$slots: { focusScope: !0 }
			}), a(t, h);
		},
		$$slots: { content: !0 }
	}), t();
}
var Ee = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.open.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.ref.shouldRender".split("."));
function De(e, t) {
	let n = v(t, "interactOutsideBehavior", 3, "close"), r = v(t, "trapFocus", 3, !0), i = v(t, "isValidEvent", 3, () => !1), o = v(t, "customAnchor", 3, null), l = v(t, "isStatic", 3, !1), u = f(t, Ee);
	var d = _(), p = g(d), m = (e) => {
		X(e, c({
			get popper() {
				return t.popper;
			},
			get onEscapeKeydown() {
				return t.onEscapeKeydown;
			},
			get escapeKeydownBehavior() {
				return t.escapeKeydownBehavior;
			},
			get preventOverflowTextSelection() {
				return t.preventOverflowTextSelection;
			},
			get id() {
				return t.id;
			},
			get onPointerDown() {
				return t.onPointerDown;
			},
			get onPointerUp() {
				return t.onPointerUp;
			},
			get side() {
				return t.side;
			},
			get sideOffset() {
				return t.sideOffset;
			},
			get align() {
				return t.align;
			},
			get alignOffset() {
				return t.alignOffset;
			},
			get arrowPadding() {
				return t.arrowPadding;
			},
			get avoidCollisions() {
				return t.avoidCollisions;
			},
			get collisionBoundary() {
				return t.collisionBoundary;
			},
			get collisionPadding() {
				return t.collisionPadding;
			},
			get sticky() {
				return t.sticky;
			},
			get hideWhenDetached() {
				return t.hideWhenDetached;
			},
			get updatePositionStrategy() {
				return t.updatePositionStrategy;
			},
			get strategy() {
				return t.strategy;
			},
			get dir() {
				return t.dir;
			},
			get preventScroll() {
				return t.preventScroll;
			},
			get wrapperId() {
				return t.wrapperId;
			},
			get style() {
				return t.style;
			},
			get onPlaced() {
				return t.onPlaced;
			},
			get customAnchor() {
				return o();
			},
			get isStatic() {
				return l();
			},
			get enabled() {
				return t.open;
			},
			get onInteractOutside() {
				return t.onInteractOutside;
			},
			get onCloseAutoFocus() {
				return t.onCloseAutoFocus;
			},
			get onOpenAutoFocus() {
				return t.onOpenAutoFocus;
			},
			get interactOutsideBehavior() {
				return n();
			},
			get loop() {
				return t.loop;
			},
			get trapFocus() {
				return r();
			},
			get isValidEvent() {
				return i();
			},
			get onFocusOutside() {
				return t.onFocusOutside;
			},
			forceMount: !1,
			get ref() {
				return t.ref;
			}
		}, () => u));
	};
	s(p, (e) => {
		t.shouldRender && e(m);
	}), a(e, d);
}
var Oe = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled".split("."));
function ke(e, t) {
	let n = v(t, "interactOutsideBehavior", 3, "close"), r = v(t, "trapFocus", 3, !0), i = v(t, "isValidEvent", 3, () => !1), a = v(t, "customAnchor", 3, null), o = v(t, "isStatic", 3, !1), s = f(t, Oe);
	X(e, c({
		get popper() {
			return t.popper;
		},
		get onEscapeKeydown() {
			return t.onEscapeKeydown;
		},
		get escapeKeydownBehavior() {
			return t.escapeKeydownBehavior;
		},
		get preventOverflowTextSelection() {
			return t.preventOverflowTextSelection;
		},
		get id() {
			return t.id;
		},
		get onPointerDown() {
			return t.onPointerDown;
		},
		get onPointerUp() {
			return t.onPointerUp;
		},
		get side() {
			return t.side;
		},
		get sideOffset() {
			return t.sideOffset;
		},
		get align() {
			return t.align;
		},
		get alignOffset() {
			return t.alignOffset;
		},
		get arrowPadding() {
			return t.arrowPadding;
		},
		get avoidCollisions() {
			return t.avoidCollisions;
		},
		get collisionBoundary() {
			return t.collisionBoundary;
		},
		get collisionPadding() {
			return t.collisionPadding;
		},
		get sticky() {
			return t.sticky;
		},
		get hideWhenDetached() {
			return t.hideWhenDetached;
		},
		get updatePositionStrategy() {
			return t.updatePositionStrategy;
		},
		get strategy() {
			return t.strategy;
		},
		get dir() {
			return t.dir;
		},
		get preventScroll() {
			return t.preventScroll;
		},
		get wrapperId() {
			return t.wrapperId;
		},
		get style() {
			return t.style;
		},
		get onPlaced() {
			return t.onPlaced;
		},
		get customAnchor() {
			return a();
		},
		get isStatic() {
			return o();
		},
		get enabled() {
			return t.enabled;
		},
		get onInteractOutside() {
			return t.onInteractOutside;
		},
		get onCloseAutoFocus() {
			return t.onCloseAutoFocus;
		},
		get onOpenAutoFocus() {
			return t.onOpenAutoFocus;
		},
		get interactOutsideBehavior() {
			return n();
		},
		get loop() {
			return t.loop;
		},
		get trapFocus() {
			return r();
		},
		get isValidEvent() {
			return i();
		},
		get onFocusOutside() {
			return t.onFocusOutside;
		}
	}, () => s, { forceMount: !0 }));
}
function Z(e, t) {
	let [n, r] = e, i = !1, a = t.length;
	for (let e = 0, o = a - 1; e < a; o = e++) {
		let [a, s] = t[e] ?? [0, 0], [c, l] = t[o] ?? [0, 0];
		s >= r != l >= r && n <= (c - a) * (r - s) / (l - s) + a && (i = !i);
	}
	return i;
}
function Q(e, t) {
	return e[0] >= t.left && e[0] <= t.right && e[1] >= t.top && e[1] <= t.bottom;
}
function $(e, t) {
	let n = e.left + e.width / 2, r = e.top + e.height / 2, i = t.left + t.width / 2, a = t.top + t.height / 2, o = i - n, s = a - r;
	return Math.abs(o) > Math.abs(s) ? o > 0 ? "right" : "left" : s > 0 ? "bottom" : "top";
}
var Ae = class {
	#e;
	#t;
	#n;
	#r = null;
	#i = null;
	#a = [];
	#o = null;
	#s = null;
	#c = null;
	#l() {
		this.#s !== null && (cancelAnimationFrame(this.#s), this.#s = null);
	}
	#u() {
		this.#l(), this.#s = requestAnimationFrame(() => {
			this.#s = null, this.#r && this.#i && (this.#m(), this.#e.onPointerExit());
		});
	}
	#d() {
		this.#c !== null && (clearTimeout(this.#c), this.#c = null);
	}
	#f() {
		this.#n !== null && (this.#d(), this.#c = window.setTimeout(() => {
			this.#c = null, this.#r && this.#i && (this.#m(), this.#e.onPointerExit());
		}, this.#n));
	}
	constructor(e) {
		this.#e = e, this.#t = e.buffer ?? 1;
		let t = e.transitIntentTimeout;
		this.#n = typeof t == "number" && t > 0 ? t : null, M([
			e.triggerNode,
			e.contentNode,
			e.enabled
		], ([e, t, n]) => {
			if (!e || !t || !n) {
				this.#o = null, this.#m();
				return;
			}
			this.#o && this.#o !== e && this.#m(), this.#o = e;
			let r = w(e);
			return [
				y(r, "pointermove", (n) => {
					this.#p([n.clientX, n.clientY], e, t);
				}),
				y(e, "pointerleave", (e) => {
					let n = e.relatedTarget;
					if (j(n) && t.contains(n)) return;
					let r = this.#e.ignoredTargets?.() ?? [];
					j(n) && r.some((e) => e === n || e.contains(n)) || (this.#a = j(n) && r.length > 0 ? r.filter((e) => n.contains(e)) : [], this.#r = [e.clientX, e.clientY], this.#i = "content", this.#u());
				}),
				y(e, "pointerenter", () => {
					this.#m();
				}),
				y(t, "pointerenter", () => {
					this.#m();
				}),
				y(t, "pointerleave", (t) => {
					let n = t.relatedTarget;
					j(n) && e.contains(n) || (this.#r = [t.clientX, t.clientY], this.#i = "trigger", this.#u());
				})
			].reduce((e, t) => () => {
				e(), t();
			}, () => {});
		});
	}
	#p(e, t, n) {
		if (!this.#r || !this.#i) return;
		this.#l(), this.#f();
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
		if (this.#i === "content" && Q(e, i) || this.#i === "trigger" && Q(e, r)) {
			this.#m();
			return;
		}
		if (this.#i === "content" && this.#a.length > 0) for (let t of this.#a) {
			let n = t.getBoundingClientRect();
			if (Q(e, n)) return;
			let i = $(r, n), a = this.#h(r, n, i);
			if (a && Z(e, a)) return;
		}
		let a = $(r, i), o = this.#h(r, i, a);
		if (o && Z(e, o)) return;
		let s = this.#i === "content" ? i : r;
		Z(e, this.#g(this.#r, s, a, this.#i)) || (this.#m(), this.#e.onPointerExit());
	}
	#m() {
		this.#r = null, this.#i = null, this.#a = [], this.#l(), this.#d();
	}
	#h(e, t, n) {
		let r = this.#t;
		switch (n) {
			case "top": return [
				[Math.min(e.left, t.left) - r, e.top],
				[Math.min(e.left, t.left) - r, t.bottom],
				[Math.max(e.right, t.right) + r, t.bottom],
				[Math.max(e.right, t.right) + r, e.top]
			];
			case "bottom": return [
				[Math.min(e.left, t.left) - r, e.bottom],
				[Math.min(e.left, t.left) - r, t.top],
				[Math.max(e.right, t.right) + r, t.top],
				[Math.max(e.right, t.right) + r, e.bottom]
			];
			case "left": return [
				[e.left, Math.min(e.top, t.top) - r],
				[t.right, Math.min(e.top, t.top) - r],
				[t.right, Math.max(e.bottom, t.bottom) + r],
				[e.left, Math.max(e.bottom, t.bottom) + r]
			];
			case "right": return [
				[e.right, Math.min(e.top, t.top) - r],
				[t.left, Math.min(e.top, t.top) - r],
				[t.left, Math.max(e.bottom, t.bottom) + r],
				[e.right, Math.max(e.bottom, t.bottom) + r]
			];
		}
	}
	#g(e, t, n, r) {
		let i = this.#t * 4, [a, o] = e;
		switch (r === "trigger" ? this.#_(n) : n) {
			case "top": return [
				[a - i, o + i],
				[a + i, o + i],
				[t.right + i, t.bottom],
				[t.right + i, t.top],
				[t.left - i, t.top],
				[t.left - i, t.bottom]
			];
			case "bottom": return [
				[a - i, o - i],
				[a + i, o - i],
				[t.right + i, t.top],
				[t.right + i, t.bottom],
				[t.left - i, t.bottom],
				[t.left - i, t.top]
			];
			case "left": return [
				[a + i, o - i],
				[a + i, o + i],
				[t.right, t.bottom + i],
				[t.left, t.bottom + i],
				[t.left, t.top - i],
				[t.right, t.top - i]
			];
			case "right": return [
				[a - i, o - i],
				[a - i, o + i],
				[t.left, t.bottom + i],
				[t.right, t.bottom + i],
				[t.right, t.top - i],
				[t.left, t.top - i]
			];
		}
	}
	#_(e) {
		switch (e) {
			case "top": return "bottom";
			case "bottom": return "top";
			case "left": return "right";
			case "right": return "left";
		}
	}
};
export { fe as a, pe as i, ke as n, de as o, De as r, Ae as t };

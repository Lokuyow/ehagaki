import { At as e, I as t, J as n, K as r, Lt as i, V as a, _t as o, a as s, gt as c, i as l, it as u, kt as d, mt as f, n as p, ot as m, q as h, r as g, tt as _, ut as v, wt as y, xt as b, yt as x } from "./index-client-BT0G1IZp.js";
import { A as S, C, D as w, H as T, I as E, L as D, N as O, O as k, U as A, i as j, j as M, l as N, q as P, z as F } from "./create-id-CKC7oW-9.js";
import { t as I } from "./use-id-C44D_NPk.js";
import { a as L, d as R, f as ee, i as z, o as te } from "./dialogCloseFocus-DwRITIuq.js";
import { a as ne, c as re, i as ie, l as ae, n as oe, o as se, r as ce, s as le, t as ue } from "./floating-ui.dom-YPLH28eg.js";
var B = new O("Floating.Root"), V = new O("Floating.Root"), H = class e {
	static create(t = !1) {
		return t ? V.set(new e()) : B.set(new e());
	}
	anchorNode = P(null);
	customAnchorNode = P(null);
	triggerNode = P(null);
	constructor() {
		v(() => {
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
function de(n, a) {
	e(a, !0);
	let o = g(a, "tooltip", 3, !1);
	H.create(m(() => o()));
	var s = h(), c = f(s);
	t(c, () => a.children ?? i), r(n, s), d();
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
function pe(e) {
	let t = e.whileElementsMounted, n = y(() => W(e.open) ?? !0), r = y(() => W(e.middleware)), i = y(() => W(e.transform) ?? !0), a = y(() => W(e.placement) ?? "bottom"), s = y(() => W(e.strategy) ?? "absolute"), c = y(() => W(e.sideOffset) ?? 0), l = y(() => W(e.alignOffset) ?? 0), d = e.reference, f = b(0), p = b(0), m = P(null), h = b(o(u(s))), g = b(o(u(a))), _ = b(o({})), S = b(!1), C = !1, w = 0, T = !1, E = y(() => {
		let e = m.current ? K(m.current, u(f)) : u(f), t = m.current ? K(m.current, u(p)) : u(p);
		return u(i) ? {
			position: u(h),
			left: "0",
			top: "0",
			transform: `translate(${e}px, ${t}px)`,
			...m.current && G(m.current) >= 1.5 && { willChange: "transform" }
		} : {
			position: u(h),
			left: `${e}px`,
			top: `${t}px`
		};
	}), D;
	function O() {
		if (T || d.current === null || m.current === null) return;
		let e = d.current, t = m.current, i = ++w;
		ce(e, t, {
			middleware: u(r),
			placement: u(a),
			strategy: u(s)
		}).then((r) => {
			if (i === w && d.current === e && m.current === t) {
				if (me(e)) x(_, {
					...u(_),
					hide: {
						...u(_).hide,
						referenceHidden: !0
					}
				}, !0);
				else {
					if (!u(n) && u(f) !== 0 && u(p) !== 0) {
						let e = Math.max(Math.abs(u(c)), Math.abs(u(l)), 15);
						if (r.x <= e && r.y <= e) return;
					}
					x(f, r.x, !0), x(p, r.y, !0), x(h, r.strategy, !0), x(g, r.placement, !0), x(_, r.middlewareData, !0), x(S, !0);
				}
			}
		});
	}
	function k() {
		typeof D == "function" && (D(), D = void 0), w++;
	}
	function A() {
		k(), t === void 0 ? O() : u(n) && d.current !== null && m.current !== null && (D = t(d.current, m.current, O));
	}
	function j() {
		!u(n) && m.current === null && x(S, !1);
	}
	function M() {
		return [
			u(r),
			u(a),
			u(s),
			u(c),
			u(l),
			u(n)
		];
	}
	return v(() => {
		t === void 0 && u(n) && O();
	}), v(A), v(() => {
		t !== void 0 && (M(), u(n) && u(S) ? C ? O() : C = !0 : C = !1);
	}), v(j), v(() => () => {
		T = !0, k();
	}), {
		floating: m,
		reference: d,
		get strategy() {
			return u(h);
		},
		get placement() {
			return u(g);
		},
		get middlewareData() {
			return u(_);
		},
		get isPositioned() {
			return u(S);
		},
		get floatingStyles() {
			return u(E);
		},
		get update() {
			return O;
		}
	};
}
function me(e) {
	return e instanceof Element ? !e.isConnected || e instanceof HTMLElement && e.hidden ? !0 : e.getClientRects().length === 0 : !1;
}
var he = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, q = new O("Floating.Content"), ge = class e {
	static create(t, n = !1) {
		return n ? q.set(new e(t, V.get())) : q.set(new e(t, B.get()));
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
	#e = y(() => {
		if (typeof this.opts.style == "string") return F(this.opts.style);
		if (!this.opts.style) return {};
	});
	#t = void 0;
	#n = new S(() => this.arrowRef.current ?? void 0);
	#r = y(() => this.#n?.width ?? 0);
	#i = y(() => this.#n?.height ?? 0);
	#a = y(() => this.opts.side?.current + (this.opts.align.current === "center" ? "" : `-${this.opts.align.current}`));
	#o = y(() => Array.isArray(this.opts.collisionBoundary.current) ? this.opts.collisionBoundary.current : [this.opts.collisionBoundary.current]);
	#s = y(() => u(this.#o).length > 0);
	get hasExplicitBoundaries() {
		return u(this.#s);
	}
	set hasExplicitBoundaries(e) {
		x(this.#s, e);
	}
	#c = y(() => ({
		padding: this.opts.collisionPadding.current,
		boundary: u(this.#o).filter(N),
		altBoundary: this.hasExplicitBoundaries
	}));
	get detectOverflowOptions() {
		return u(this.#c);
	}
	set detectOverflowOptions(e) {
		x(this.#c, e);
	}
	#l = b(void 0);
	#u = b(void 0);
	#d = b(void 0);
	#f = b(void 0);
	#p = y(() => [
		le({
			mainAxis: this.opts.sideOffset.current + u(this.#i),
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
		_e({
			arrowWidth: u(this.#r),
			arrowHeight: u(this.#i)
		}),
		this.opts.hideWhenDetached.current && ne({
			strategy: "referenceHidden",
			...this.detectOverflowOptions
		})
	].filter(Boolean));
	get middleware() {
		return u(this.#p);
	}
	set middleware(e) {
		x(this.#p, e);
	}
	floating;
	#m = y(() => ve(this.floating.placement));
	get placedSide() {
		return u(this.#m);
	}
	set placedSide(e) {
		x(this.#m, e);
	}
	#h = y(() => ye(this.floating.placement));
	get placedAlign() {
		return u(this.#h);
	}
	set placedAlign(e) {
		x(this.#h, e);
	}
	#g = y(() => this.floating.middlewareData.arrow?.x ?? 0);
	get arrowX() {
		return u(this.#g);
	}
	set arrowX(e) {
		x(this.#g, e);
	}
	#_ = y(() => this.floating.middlewareData.arrow?.y ?? 0);
	get arrowY() {
		return u(this.#_);
	}
	set arrowY(e) {
		x(this.#_, e);
	}
	#v = y(() => this.floating.middlewareData.arrow?.centerOffset !== 0);
	get cannotCenterArrow() {
		return u(this.#v);
	}
	set cannotCenterArrow(e) {
		x(this.#v, e);
	}
	#y = b("auto");
	get contentZIndex() {
		return u(this.#y);
	}
	set contentZIndex(e) {
		x(this.#y, e, !0);
	}
	#b = y(() => he[this.placedSide]);
	get arrowBaseSide() {
		return u(this.#b);
	}
	set arrowBaseSide(e) {
		x(this.#b, e);
	}
	#x = y(() => ({
		id: this.opts.wrapperId.current,
		"data-bits-floating-content-wrapper": "",
		style: {
			...this.floating.floatingStyles,
			transform: this.floating.isPositioned ? this.floating.floatingStyles.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: this.contentZIndex,
			"--bits-floating-transform-origin": `${this.floating.middlewareData.transformOrigin?.x} ${this.floating.middlewareData.transformOrigin?.y}`,
			"--bits-floating-available-width": `${u(this.#l)}px`,
			"--bits-floating-available-height": `${u(this.#u)}px`,
			"--bits-floating-anchor-width": `${u(this.#d)}px`,
			"--bits-floating-anchor-height": `${u(this.#f)}px`,
			...this.floating.middlewareData.hide?.referenceHidden && {
				visibility: "hidden",
				"pointer-events": "none"
			},
			...u(this.#e)
		},
		dir: this.opts.dir.current,
		...this.wrapperAttachment
	}));
	get wrapperProps() {
		return u(this.#x);
	}
	set wrapperProps(e) {
		x(this.#x, e);
	}
	#S = y(() => ({
		"data-side": this.placedSide,
		"data-align": this.placedAlign,
		style: D({ ...u(this.#e) }),
		...this.contentAttachment
	}));
	get props() {
		return u(this.#S);
	}
	set props(e) {
		x(this.#S, e);
	}
	#C = y(() => ({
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
		return u(this.#C);
	}
	set arrowStyle(e) {
		x(this.#C, e);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.#t = e.updatePositionStrategy, e.customAnchor && (this.root.customAnchorNode.current = e.customAnchor.current), M(() => e.customAnchor.current, (e) => {
			this.root.customAnchorNode.current = e;
		}), this.floating = pe({
			strategy: () => this.opts.strategy.current,
			placement: () => u(this.#a),
			middleware: () => this.middleware,
			reference: this.root.anchorNode,
			whileElementsMounted: (...e) => oe(...e, { animationFrame: this.#t?.current === "always" }),
			open: () => this.opts.enabled.current,
			sideOffset: () => this.opts.sideOffset.current,
			alignOffset: () => this.opts.alignOffset.current
		}), v(() => {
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
		}), v(() => {
			this.floating.floating.current = this.wrapperRef.current;
		});
	}
};
function _e(e) {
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
function ve(e) {
	return J(e)[0];
}
function ye(e) {
	return J(e)[1];
}
function be(n, a) {
	e(a, !0);
	let o = g(a, "side", 3, "bottom"), s = g(a, "sideOffset", 3, 0), c = g(a, "align", 3, "center"), l = g(a, "alignOffset", 3, 0), p = g(a, "arrowPadding", 3, 0), _ = g(a, "avoidCollisions", 3, !0), v = g(a, "collisionBoundary", 19, () => []), b = g(a, "collisionPadding", 3, 0), x = g(a, "hideWhenDetached", 3, !1), S = g(a, "onPlaced", 3, () => {}), C = g(a, "sticky", 3, "partial"), w = g(a, "updatePositionStrategy", 3, "optimized"), T = g(a, "strategy", 3, "fixed"), D = g(a, "dir", 3, "ltr"), O = g(a, "style", 19, () => ({})), k = g(a, "wrapperId", 19, I), j = g(a, "customAnchor", 3, null), M = g(a, "tooltip", 3, !1), N = ge.create({
		side: A(() => o()),
		sideOffset: A(() => s()),
		align: A(() => c()),
		alignOffset: A(() => l()),
		id: A(() => a.id),
		arrowPadding: A(() => p()),
		avoidCollisions: A(() => _()),
		collisionBoundary: A(() => v()),
		collisionPadding: A(() => b()),
		hideWhenDetached: A(() => x()),
		onPlaced: A(() => S()),
		sticky: A(() => C()),
		updatePositionStrategy: A(() => w()),
		strategy: A(() => T()),
		dir: A(() => D()),
		style: A(() => O()),
		enabled: A(() => a.enabled),
		wrapperId: A(() => k()),
		customAnchor: A(() => j())
	}, m(() => M())), P = y(() => E(N.wrapperProps, { style: { pointerEvents: "auto" } }));
	var F = h(), L = f(F);
	t(L, () => a.content ?? i, () => ({
		props: N.props,
		wrapperProps: u(P)
	})), r(n, F), d();
}
function xe(n, a) {
	e(a, !0), p(() => {
		a.onPlaced?.();
	});
	var o = h(), s = f(o);
	t(s, () => a.content ?? i, () => ({
		props: {},
		wrapperProps: {}
	})), r(n, o), d();
}
var Se = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"content",
	"isStatic",
	"onPlaced"
]);
function Ce(e, t) {
	let n = g(t, "isStatic", 3, !1), i = l(t, Se);
	var o = h(), c = f(o), u = (e) => {
		xe(e, {
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		});
	}, d = (e) => {
		be(e, s({
			get content() {
				return t.content;
			},
			get onPlaced() {
				return t.onPlaced;
			}
		}, () => i));
	};
	a(c, (e) => {
		n() ? e(u) : e(d, -1);
	}), r(e, o);
}
var we = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled.forceMount.ref.tooltip.contentPointerEvents".split(".")), Y = n("<!> <!>", 1);
function X(n, o) {
	e(o, !0);
	let s = g(o, "interactOutsideBehavior", 3, "close"), p = g(o, "trapFocus", 3, !0), m = g(o, "isValidEvent", 3, () => !1), _ = g(o, "customAnchor", 3, null), v = g(o, "isStatic", 3, !1), b = g(o, "tooltip", 3, !1), x = g(o, "contentPointerEvents", 3, "auto"), S = l(o, we), C = y(() => o.preventScroll ?? !0), w = y(() => o.strategy ?? (u(C) ? "fixed" : "absolute"));
	Ce(n, {
		get isStatic() {
			return v();
		},
		get id() {
			return o.id;
		},
		get side() {
			return o.side;
		},
		get sideOffset() {
			return o.sideOffset;
		},
		get align() {
			return o.align;
		},
		get alignOffset() {
			return o.alignOffset;
		},
		get arrowPadding() {
			return o.arrowPadding;
		},
		get avoidCollisions() {
			return o.avoidCollisions;
		},
		get collisionBoundary() {
			return o.collisionBoundary;
		},
		get collisionPadding() {
			return o.collisionPadding;
		},
		get sticky() {
			return o.sticky;
		},
		get hideWhenDetached() {
			return o.hideWhenDetached;
		},
		get updatePositionStrategy() {
			return o.updatePositionStrategy;
		},
		get strategy() {
			return u(w);
		},
		get dir() {
			return o.dir;
		},
		get wrapperId() {
			return o.wrapperId;
		},
		get style() {
			return o.style;
		},
		get onPlaced() {
			return o.onPlaced;
		},
		get customAnchor() {
			return _();
		},
		get enabled() {
			return o.enabled;
		},
		get tooltip() {
			return b();
		},
		content: (e, n) => {
			let l = () => (n?.()).props, d = () => (n?.()).wrapperProps;
			var g = Y(), _ = f(g), v = (e) => {
				z(e, { get preventScroll() {
					return u(C);
				} });
			}, b = (e) => {
				z(e, { get preventScroll() {
					return u(C);
				} });
			};
			a(_, (e) => {
				o.forceMount && o.enabled ? e(v) : o.forceMount || e(b, 1);
			});
			var w = c(_, 2);
			te(w, {
				get onOpenAutoFocus() {
					return o.onOpenAutoFocus;
				},
				get onCloseAutoFocus() {
					return o.onCloseAutoFocus;
				},
				get loop() {
					return o.loop;
				},
				get enabled() {
					return o.enabled;
				},
				get trapFocus() {
					return p();
				},
				get forceMount() {
					return o.forceMount;
				},
				get ref() {
					return o.ref;
				},
				focusScope: (e, n) => {
					let a = () => (n?.()).props;
					R(e, {
						get onEscapeKeydown() {
							return o.onEscapeKeydown;
						},
						get escapeKeydownBehavior() {
							return o.escapeKeydownBehavior;
						},
						get enabled() {
							return o.enabled;
						},
						get ref() {
							return o.ref;
						},
						children: (e, n) => {
							ee(e, {
								get id() {
									return o.id;
								},
								get onInteractOutside() {
									return o.onInteractOutside;
								},
								get onFocusOutside() {
									return o.onFocusOutside;
								},
								get interactOutsideBehavior() {
									return s();
								},
								get isValidEvent() {
									return m();
								},
								get enabled() {
									return o.enabled;
								},
								get ref() {
									return o.ref;
								},
								children: (e, n) => {
									let s = () => (n?.()).props;
									L(e, {
										get id() {
											return o.id;
										},
										get preventOverflowTextSelection() {
											return o.preventOverflowTextSelection;
										},
										get onPointerDown() {
											return o.onPointerDown;
										},
										get onPointerUp() {
											return o.onPointerUp;
										},
										get enabled() {
											return o.enabled;
										},
										get ref() {
											return o.ref;
										},
										children: (e, n) => {
											var c = h(), p = f(c);
											{
												let e = y(() => ({
													props: E(S, l(), s(), a(), {
														id: o.id,
														style: { pointerEvents: x() }
													}),
													wrapperProps: d()
												}));
												t(p, () => o.popper ?? i, () => u(e));
											}
											r(e, c);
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
			}), r(e, g);
		},
		$$slots: { content: !0 }
	}), d();
}
var Te = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.open.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.ref.shouldRender".split("."));
function Ee(e, t) {
	let n = g(t, "interactOutsideBehavior", 3, "close"), i = g(t, "trapFocus", 3, !0), o = g(t, "isValidEvent", 3, () => !1), c = g(t, "customAnchor", 3, null), u = g(t, "isStatic", 3, !1), d = l(t, Te);
	var p = h(), m = f(p), _ = (e) => {
		X(e, s({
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
				return c();
			},
			get isStatic() {
				return u();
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
				return i();
			},
			get isValidEvent() {
				return o();
			},
			get onFocusOutside() {
				return t.onFocusOutside;
			},
			forceMount: !1,
			get ref() {
				return t.ref;
			}
		}, () => d));
	};
	a(m, (e) => {
		t.shouldRender && e(_);
	}), r(e, p);
}
var De = /* @__PURE__ */ new Set(/* @__PURE__ */ "$$slots.$$events.$$legacy.popper.onEscapeKeydown.escapeKeydownBehavior.preventOverflowTextSelection.id.onPointerDown.onPointerUp.side.sideOffset.align.alignOffset.arrowPadding.avoidCollisions.collisionBoundary.collisionPadding.sticky.hideWhenDetached.updatePositionStrategy.strategy.dir.preventScroll.wrapperId.style.onPlaced.onInteractOutside.onCloseAutoFocus.onOpenAutoFocus.onFocusOutside.interactOutsideBehavior.loop.trapFocus.isValidEvent.customAnchor.isStatic.enabled".split("."));
function Oe(e, t) {
	let n = g(t, "interactOutsideBehavior", 3, "close"), r = g(t, "trapFocus", 3, !0), i = g(t, "isValidEvent", 3, () => !1), a = g(t, "customAnchor", 3, null), o = g(t, "isStatic", 3, !1), c = l(t, De);
	X(e, s({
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
	}, () => c, { forceMount: !0 }));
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
var ke = class {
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
				_(r, "pointermove", (n) => {
					this.#p([n.clientX, n.clientY], e, t);
				}),
				_(e, "pointerleave", (e) => {
					let n = e.relatedTarget;
					if (j(n) && t.contains(n)) return;
					let r = this.#e.ignoredTargets?.() ?? [];
					j(n) && r.some((e) => e === n || e.contains(n)) || (this.#a = j(n) && r.length > 0 ? r.filter((e) => n.contains(e)) : [], this.#r = [e.clientX, e.clientY], this.#i = "content", this.#u());
				}),
				_(e, "pointerenter", () => {
					this.#m();
				}),
				_(t, "pointerenter", () => {
					this.#m();
				}),
				_(t, "pointerleave", (t) => {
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
export { de as a, fe as i, Oe as n, U as o, Ee as r, ke as t };

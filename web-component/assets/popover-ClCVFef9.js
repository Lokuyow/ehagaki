import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, a as c, i as l, it as u, kt as d, mt as f, pt as p, q as m, r as h, wt as g, xt as _, y as v, yt as y } from "./index-client-BT0G1IZp.js";
import { C as b, I as x, N as S, S as C, U as w, h as T, i as E, j as D, p as O, t as k, v as A, w as j, x as M } from "./create-id-CKC7oW-9.js";
import { i as N } from "./use-id-C44D_NPk.js";
import { l as P, x as F } from "./dialogCloseFocus-DwRITIuq.js";
import { a as I, i as L, n as R, r as z, t as B } from "./safe-polygon.svelte-DFUeHD-4.js";
var V = A({
	component: "popover",
	parts: [
		"root",
		"trigger",
		"content",
		"close",
		"overlay"
	]
}), H = new S("Popover.Root"), U = class e {
	static create(t) {
		return H.set(new e(t));
	}
	opts;
	#e = _(null);
	get contentNode() {
		return u(this.#e);
	}
	set contentNode(e) {
		y(this.#e, e, !0);
	}
	contentPresence;
	#t = _(null);
	get triggerNode() {
		return u(this.#t);
	}
	set triggerNode(e) {
		y(this.#t, e, !0);
	}
	#n = _(null);
	get overlayNode() {
		return u(this.#n);
	}
	set overlayNode(e) {
		y(this.#n, e, !0);
	}
	overlayPresence;
	#r = _(!1);
	get openedViaHover() {
		return u(this.#r);
	}
	set openedViaHover(e) {
		y(this.#r, e, !0);
	}
	#i = _(!1);
	get hasInteractedWithContent() {
		return u(this.#i);
	}
	set hasInteractedWithContent(e) {
		y(this.#i, e, !0);
	}
	#a = _(!1);
	get hoverCooldown() {
		return u(this.#a);
	}
	set hoverCooldown(e) {
		y(this.#a, e, !0);
	}
	#o = _(0);
	get closeDelay() {
		return u(this.#o);
	}
	set closeDelay(e) {
		y(this.#o, e, !0);
	}
	#s = null;
	#c = null;
	constructor(e) {
		this.opts = e, this.contentPresence = new F({
			ref: w(() => this.contentNode),
			open: this.opts.open,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), this.overlayPresence = new F({
			ref: w(() => this.overlayNode),
			open: this.opts.open
		}), D(() => this.opts.open.current, (e) => {
			e || (this.openedViaHover = !1, this.hasInteractedWithContent = !1, this.#l());
		});
	}
	setDomContext(e) {
		this.#c = e;
	}
	#l() {
		this.#s !== null && this.#c && (this.#c.clearTimeout(this.#s), this.#s = null);
	}
	toggleOpen() {
		this.#l(), this.opts.open.current = !this.opts.open.current;
	}
	handleClose() {
		this.#l(), this.opts.open.current && (this.opts.open.current = !1);
	}
	handleHoverOpen() {
		this.#l(), !this.opts.open.current && (this.openedViaHover = !0, this.opts.open.current = !0);
	}
	handleHoverClose() {
		this.opts.open.current && this.openedViaHover && !this.hasInteractedWithContent && (this.opts.open.current = !1);
	}
	handleDelayedHoverClose() {
		this.opts.open.current && this.openedViaHover && !this.hasInteractedWithContent && (this.#l(), this.closeDelay <= 0 ? this.opts.open.current = !1 : this.#c && (this.#s = this.#c.setTimeout(() => {
			this.openedViaHover && !this.hasInteractedWithContent && (this.opts.open.current = !1), this.#s = null;
		}, this.closeDelay)));
	}
	cancelDelayedClose() {
		this.#l();
	}
	markInteraction() {
		this.hasInteractedWithContent = !0, this.#l();
	}
}, W = class e {
	static create(t) {
		return new e(t, H.get());
	}
	opts;
	root;
	attachment;
	domContext;
	#e = null;
	#t = null;
	#n = _(!1);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = b(this.opts.ref, (e) => this.root.triggerNode = e), this.domContext = new j(e.ref), this.root.setDomContext(this.domContext), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this), this.onpointerenter = this.onpointerenter.bind(this), this.onpointerleave = this.onpointerleave.bind(this), D(() => this.opts.closeDelay.current, (e) => {
			this.root.closeDelay = e;
		});
	}
	#r() {
		this.#e !== null && (this.domContext.clearTimeout(this.#e), this.#e = null);
	}
	#i() {
		this.#t !== null && (this.domContext.clearTimeout(this.#t), this.#t = null);
	}
	#a() {
		this.#r(), this.#i();
	}
	onpointerenter(e) {
		if (this.opts.disabled.current || !this.opts.openOnHover.current || O(e) || (y(this.#n, !0), this.#i(), this.root.cancelDelayedClose(), this.root.opts.open.current || this.root.hoverCooldown)) return;
		let t = this.opts.openDelay.current;
		t <= 0 ? this.root.handleHoverOpen() : this.#e = this.domContext.setTimeout(() => {
			this.root.handleHoverOpen(), this.#e = null;
		}, t);
	}
	onpointerleave(e) {
		this.opts.disabled.current || this.opts.openOnHover.current && (O(e) || (y(this.#n, !1), this.#r(), this.root.hoverCooldown = !1));
	}
	onclick(e) {
		this.opts.disabled.current || e.button === 0 && (this.#a(), u(this.#n) && this.root.opts.open.current && this.root.openedViaHover ? (this.root.openedViaHover = !1, this.root.hasInteractedWithContent = !0) : (u(this.#n) && this.opts.openOnHover.current && this.root.opts.open.current && (this.root.hoverCooldown = !0), this.root.hoverCooldown && !this.root.opts.open.current && (this.root.hoverCooldown = !1), this.root.toggleOpen()));
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.#a(), this.root.toggleOpen());
	}
	#o() {
		if (this.root.opts.open.current && this.root.contentNode?.id) return this.root.contentNode?.id;
	}
	#s = g(() => ({
		id: this.opts.id.current,
		"aria-haspopup": "dialog",
		"aria-expanded": T(this.root.opts.open.current),
		"data-state": M(this.root.opts.open.current),
		"aria-controls": this.#o(),
		[V.trigger]: "",
		disabled: this.opts.disabled.current,
		onkeydown: this.onkeydown,
		onclick: this.onclick,
		onpointerenter: this.onpointerenter,
		onpointerleave: this.onpointerleave,
		...this.attachment
	}));
	get props() {
		return u(this.#s);
	}
	set props(e) {
		y(this.#s, e);
	}
}, G = class e {
	static create(t) {
		return new e(t, H.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = b(this.opts.ref, (e) => this.root.contentNode = e), this.onpointerdown = this.onpointerdown.bind(this), this.onfocusin = this.onfocusin.bind(this), this.onpointerenter = this.onpointerenter.bind(this), this.onpointerleave = this.onpointerleave.bind(this), new B({
			triggerNode: () => this.root.triggerNode,
			contentNode: () => this.root.contentNode,
			enabled: () => this.root.opts.open.current && this.root.openedViaHover && !this.root.hasInteractedWithContent,
			onPointerExit: () => {
				this.root.handleDelayedHoverClose();
			}
		});
	}
	onpointerdown(e) {
		this.root.markInteraction();
	}
	onfocusin(e) {
		let t = e.target;
		E(t) && P(t) && this.root.markInteraction();
	}
	onpointerenter(e) {
		O(e) || this.root.cancelDelayedClose();
	}
	onpointerleave(e) {
		O(e);
	}
	onInteractOutside = (e) => {
		if (this.opts.onInteractOutside.current(e), e.defaultPrevented || !E(e.target)) return;
		let t = e.target.closest(V.selector("trigger"));
		if (!(t && t === this.root.triggerNode)) {
			if (this.opts.customAnchor.current) {
				if (E(this.opts.customAnchor.current)) {
					if (this.opts.customAnchor.current.contains(e.target)) return;
				} else if (typeof this.opts.customAnchor.current == "string") {
					let t = document.querySelector(this.opts.customAnchor.current);
					if (t && t.contains(e.target)) return;
				}
			}
			this.root.handleClose();
		}
	};
	onEscapeKeydown = (e) => {
		this.opts.onEscapeKeydown.current(e), !e.defaultPrevented && this.root.handleClose();
	};
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
	get shouldTrapFocus() {
		return !(this.root.openedViaHover && !this.root.hasInteractedWithContent);
	}
	#e = g(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return u(this.#e);
	}
	set snippetProps(e) {
		y(this.#e, e);
	}
	#t = g(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		"data-state": M(this.root.opts.open.current),
		...C(this.root.contentPresence.transitionStatus),
		[V.content]: "",
		style: {
			pointerEvents: "auto",
			contain: "layout style"
		},
		onpointerdown: this.onpointerdown,
		onfocusin: this.onfocusin,
		onpointerenter: this.onpointerenter,
		onpointerleave: this.onpointerleave,
		...this.attachment
	}));
	get props() {
		return u(this.#t);
	}
	set props(e) {
		y(this.#t, e);
	}
	popperProps = {
		onInteractOutside: this.onInteractOutside,
		onEscapeKeydown: this.onEscapeKeydown
	};
}, K = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id",
	"forceMount",
	"onOpenAutoFocus",
	"onCloseAutoFocus",
	"onEscapeKeydown",
	"onInteractOutside",
	"trapFocus",
	"preventScroll",
	"customAnchor",
	"style"
]), q = r("<div><div><!></div></div>");
function J(r, _) {
	let y = s();
	e(_, !0);
	let b = h(_, "ref", 15, null), S = h(_, "id", 19, () => k(y)), C = h(_, "forceMount", 3, !1), T = h(_, "onOpenAutoFocus", 3, N), E = h(_, "onCloseAutoFocus", 3, N), D = h(_, "onEscapeKeydown", 3, N), O = h(_, "onInteractOutside", 3, N), A = h(_, "trapFocus", 3, !0), j = h(_, "preventScroll", 3, !1), M = h(_, "customAnchor", 3, null), P = l(_, K), F = G.create({
		id: w(() => S()),
		ref: w(() => b(), (e) => b(e)),
		onInteractOutside: w(() => O()),
		onEscapeKeydown: w(() => D()),
		customAnchor: w(() => M())
	}), I = g(() => x(P, F.props)), B = g(() => A() && F.shouldTrapFocus);
	function V(e) {
		F.shouldTrapFocus || e.preventDefault(), T()(e);
	}
	var H = m(), U = f(H), W = (e) => {
		R(e, c(() => u(I), () => F.popperProps, {
			get ref() {
				return F.opts.ref;
			},
			get enabled() {
				return F.root.opts.open.current;
			},
			get id() {
				return S();
			},
			get trapFocus() {
				return u(B);
			},
			get preventScroll() {
				return j();
			},
			loop: !0,
			forceMount: !0,
			get customAnchor() {
				return M();
			},
			onOpenAutoFocus: V,
			get onCloseAutoFocus() {
				return E();
			},
			get shouldRender() {
				return F.shouldRender;
			},
			popper: (e, r) => {
				let s = () => (r?.()).props, c = () => (r?.()).wrapperProps, l = g(() => x(s(), { style: L("popover") }, { style: _.style }));
				var d = m(), h = f(d), y = (e) => {
					var n = m(), r = f(n);
					{
						let e = g(() => ({
							props: u(l),
							wrapperProps: c(),
							...F.snippetProps
						}));
						t(r, () => _.child, () => u(e));
					}
					i(e, n);
				}, b = (e) => {
					var r = q();
					v(r, () => ({ ...c() }));
					var o = p(r);
					v(o, () => ({ ...u(l) }));
					var s = p(o);
					t(s, () => _.children ?? a), n(o), n(r), i(e, r);
				};
				o(h, (e) => {
					_.child ? e(y) : e(b, -1);
				}), i(e, d);
			},
			$$slots: { popper: !0 }
		}));
	}, J = (e) => {
		z(e, c(() => u(I), () => F.popperProps, {
			get ref() {
				return F.opts.ref;
			},
			get open() {
				return F.root.opts.open.current;
			},
			get id() {
				return S();
			},
			get trapFocus() {
				return u(B);
			},
			get preventScroll() {
				return j();
			},
			loop: !0,
			forceMount: !1,
			get customAnchor() {
				return M();
			},
			onOpenAutoFocus: V,
			get onCloseAutoFocus() {
				return E();
			},
			get shouldRender() {
				return F.shouldRender;
			},
			popper: (e, r) => {
				let s = () => (r?.()).props, c = () => (r?.()).wrapperProps, l = g(() => x(s(), { style: L("popover") }, { style: _.style }));
				var d = m(), h = f(d), y = (e) => {
					var n = m(), r = f(n);
					{
						let e = g(() => ({
							props: u(l),
							wrapperProps: c(),
							...F.snippetProps
						}));
						t(r, () => _.child, () => u(e));
					}
					i(e, n);
				}, b = (e) => {
					var r = q();
					v(r, () => ({ ...c() }));
					var o = p(r);
					v(o, () => ({ ...u(l) }));
					var s = p(o);
					t(s, () => _.children ?? a), n(o), n(r), i(e, r);
				};
				o(h, (e) => {
					_.child ? e(y) : e(b, -1);
				}), i(e, d);
			},
			$$slots: { popper: !0 }
		}));
	};
	o(U, (e) => {
		C() ? e(W) : C() || e(J, 1);
	}), i(r, H), d();
}
function Y(n, r) {
	e(r, !0);
	let o = h(r, "open", 15, !1), s = h(r, "onOpenChange", 3, N), c = h(r, "onOpenChangeComplete", 3, N);
	U.create({
		open: w(() => o(), (e) => {
			o(e), s()(e);
		}),
		onOpenChangeComplete: w(() => c())
	}), I(n, {
		children: (e, n) => {
			var o = m(), s = f(o);
			t(s, () => r.children ?? a), i(e, o);
		},
		$$slots: { default: !0 }
	}), d();
}
export { W as i, J as n, U as r, Y as t };

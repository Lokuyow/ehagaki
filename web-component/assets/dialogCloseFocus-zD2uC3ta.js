import { Ct as e, Dt as t, Ft as n, I as r, J as i, K as a, Ot as o, Pt as s, V as c, X as l, bt as u, ct as d, ft as f, i as p, it as m, ot as h, pt as g, q as _, r as v, tt as y, ut as ee, vt as b, y as te } from "./index-client-CqCiFHFs.js";
import { C as x, E as S, I as ne, N as C, P as re, R as w, S as T, T as ie, U as E, a as ae, c as oe, j as D, m as O, q as se, s as k, t as ce, v as le, w as ue, x as de } from "./create-id-Cd4xXLEB.js";
import { _ as A, a as fe, g as pe, i as j, r as me, t as he } from "./use-id-COFcH4_4.js";
var M = class {
	#e;
	#t;
	#n;
	#r = u(!1);
	#i = u(void 0);
	#a = !1;
	#o = null;
	constructor(e) {
		this.#e = e, b(this.#r, e.open.current, !0), this.#t = e.enabled ?? !0, this.#n = new fe({
			ref: this.#e.ref,
			afterTick: this.#e.open
		}), A(() => this.#s()), D(() => this.#e.open.current, (e) => {
			this.#a ? (this.#s(), !e && this.#e.shouldSkipExitAnimation?.() ? (b(this.#r, !1), b(this.#i, void 0), this.#e.onComplete?.()) : (e && b(this.#r, !0), b(this.#i, e ? "starting" : "ending", !0), e && (this.#o = window.requestAnimationFrame(() => {
				this.#o = null, this.#e.open.current && b(this.#i, void 0);
			})), this.#t ? this.#n.run(() => {
				e === this.#e.open.current && (this.#e.open.current || b(this.#r, !1), b(this.#i, void 0), this.#e.onComplete?.());
			}) : (e || b(this.#r, !1), b(this.#i, void 0), this.#e.onComplete?.()))) : this.#a = !0;
		});
	}
	get shouldRender() {
		return m(this.#r);
	}
	get transitionStatus() {
		return m(this.#i);
	}
	#s() {
		this.#o !== null && (window.cancelAnimationFrame(this.#o), this.#o = null);
	}
}, ge = le({
	component: "dialog",
	parts: [
		"content",
		"trigger",
		"overlay",
		"title",
		"description",
		"close",
		"cancel",
		"action"
	]
}), N = new C("Dialog.Root | AlertDialog.Root"), _e = class t {
	static create(e) {
		let n = N.getOr(null);
		return N.set(new t(e, n));
	}
	opts;
	#e = u(null);
	get triggerNode() {
		return m(this.#e);
	}
	set triggerNode(e) {
		b(this.#e, e, !0);
	}
	#t = u(null);
	get contentNode() {
		return m(this.#t);
	}
	set contentNode(e) {
		b(this.#t, e, !0);
	}
	#n = u(null);
	get overlayNode() {
		return m(this.#n);
	}
	set overlayNode(e) {
		b(this.#n, e, !0);
	}
	#r = u(null);
	get descriptionNode() {
		return m(this.#r);
	}
	set descriptionNode(e) {
		b(this.#r, e, !0);
	}
	#i = u(void 0);
	get contentId() {
		return m(this.#i);
	}
	set contentId(e) {
		b(this.#i, e, !0);
	}
	#a = u(void 0);
	get titleId() {
		return m(this.#a);
	}
	set titleId(e) {
		b(this.#a, e, !0);
	}
	#o = u(void 0);
	get triggerId() {
		return m(this.#o);
	}
	set triggerId(e) {
		b(this.#o, e, !0);
	}
	#s = u(void 0);
	get descriptionId() {
		return m(this.#s);
	}
	set descriptionId(e) {
		b(this.#s, e, !0);
	}
	#c = u(null);
	get cancelNode() {
		return m(this.#c);
	}
	set cancelNode(e) {
		b(this.#c, e, !0);
	}
	#l = u(0);
	get nestedOpenCount() {
		return m(this.#l);
	}
	set nestedOpenCount(e) {
		b(this.#l, e, !0);
	}
	depth;
	parent;
	contentPresence;
	overlayPresence;
	constructor(e, t) {
		this.opts = e, this.parent = t, this.depth = t ? t.depth + 1 : 0, this.handleOpen = this.handleOpen.bind(this), this.handleClose = this.handleClose.bind(this), this.contentPresence = new M({
			ref: E(() => this.contentNode),
			open: this.opts.open,
			enabled: !0,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), this.overlayPresence = new M({
			ref: E(() => this.overlayNode),
			open: this.opts.open,
			enabled: !0
		}), D(() => this.opts.open.current, (e) => {
			this.parent && (e ? this.parent.incrementNested() : this.parent.decrementNested());
		}, { lazy: !0 }), A(() => {
			this.opts.open.current && this.parent?.decrementNested();
		});
	}
	handleOpen() {
		this.opts.open.current || (this.opts.open.current = !0);
	}
	handleClose() {
		this.opts.open.current && (this.opts.open.current = !1);
	}
	getBitsAttr = (e) => ge.getAttr(e, this.opts.variant.current);
	incrementNested() {
		this.nestedOpenCount++, this.parent?.incrementNested();
	}
	decrementNested() {
		this.nestedOpenCount !== 0 && (this.nestedOpenCount--, this.parent?.decrementNested());
	}
	#u = e(() => ({ "data-state": de(this.opts.open.current) }));
	get sharedProps() {
		return m(this.#u);
	}
	set sharedProps(e) {
		b(this.#u, e);
	}
}, ve = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(this.opts.ref), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = e(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr(this.opts.variant.current)]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		disabled: this.opts.disabled.current ? !0 : void 0,
		tabindex: 0,
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		b(this.#e, e);
	}
}, ye = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(this.opts.ref);
	}
	#e = e(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("action")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		b(this.#e, e);
	}
}, be = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.titleId = this.opts.id.current, this.attachment = x(this.opts.ref), D.pre(() => this.opts.id.current, (e) => {
			this.root.titleId = e;
		});
	}
	#e = e(() => ({
		id: this.opts.id.current,
		role: "heading",
		"aria-level": this.opts.level.current,
		[this.root.getBitsAttr("title")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		b(this.#e, e);
	}
}, xe = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.descriptionId = this.opts.id.current, this.attachment = x(this.opts.ref, (e) => {
			this.root.descriptionNode = e;
		}), D.pre(() => this.opts.id.current, (e) => {
			this.root.descriptionId = e;
		});
	}
	#e = e(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("description")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		b(this.#e, e);
	}
}, Se = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(this.opts.ref, (e) => {
			this.root.contentNode = e, this.root.contentId = e?.id;
		});
	}
	#e = e(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return m(this.#e);
	}
	set snippetProps(e) {
		b(this.#e, e);
	}
	#t = e(() => ({
		id: this.opts.id.current,
		role: this.root.opts.variant.current === "alert-dialog" ? "alertdialog" : "dialog",
		"aria-modal": "true",
		"aria-describedby": this.root.descriptionId,
		"aria-labelledby": this.root.titleId,
		[this.root.getBitsAttr("content")]: "",
		style: {
			pointerEvents: "auto",
			outline: this.root.opts.variant.current === "alert-dialog" ? "none" : void 0,
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount,
			contain: "layout style"
		},
		tabindex: this.root.opts.variant.current === "alert-dialog" ? -1 : void 0,
		"data-nested-open": O(this.root.nestedOpenCount > 0),
		"data-nested": O(this.root.parent !== null),
		...T(this.root.contentPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#t);
	}
	set props(e) {
		b(this.#t, e);
	}
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
}, Ce = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(this.opts.ref, (e) => this.root.overlayNode = e);
	}
	#e = e(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return m(this.#e);
	}
	set snippetProps(e) {
		b(this.#e, e);
	}
	#t = e(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("overlay")]: "",
		style: {
			pointerEvents: "auto",
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount
		},
		"data-nested-open": O(this.root.nestedOpenCount > 0),
		"data-nested": O(this.root.parent !== null),
		...T(this.root.overlayPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#t);
	}
	set props(e) {
		b(this.#t, e);
	}
	get shouldRender() {
		return this.root.overlayPresence.shouldRender;
	}
}, we = class t {
	static create(e) {
		return new t(e, N.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(this.opts.ref, (e) => this.root.cancelNode = e), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = e(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("cancel")]: "",
		onclick: this.onclick,
		onkeydown: this.onkeydown,
		tabindex: 0,
		disabled: this.opts.disabled.current,
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return m(this.#e);
	}
	set props(e) {
		b(this.#e, e);
	}
}, Te = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"level"
]), Ee = i("<div><!></div>");
function De(i, u) {
	let d = l();
	o(u, !0);
	let h = v(u, "id", 19, () => ce(d)), y = v(u, "ref", 15, null), ee = v(u, "level", 3, 2), b = p(u, Te), x = be.create({
		id: E(() => h()),
		level: E(() => ee()),
		ref: E(() => y(), (e) => y(e))
	}), S = e(() => ne(b, x.props));
	var C = _(), re = g(C), w = (e) => {
		var t = _(), n = g(t);
		r(n, () => u.child, () => ({ props: m(S) })), a(e, t);
	}, T = (e) => {
		var t = Ee();
		te(t, () => ({ ...m(S) }));
		var i = f(t);
		r(i, () => u.children ?? n), s(t), a(e, t);
	};
	c(re, (e) => {
		u.child ? e(w) : e(T, -1);
	}), a(i, C), t();
}
function Oe(e, t = 500) {
	let n = null, r = null, i = (...e) => {
		i.destroy(), r = e, n = setTimeout(i.flush, t);
	};
	return i.flush = () => {
		if (r === null) return;
		let t = r;
		i.destroy(), e(...t);
	}, i.destroy = () => {
		n !== null && (clearTimeout(n), n = null), r = null;
	}, i;
}
function ke(e, t) {
	return e === t || e.contains(t);
}
function Ae(e) {
	return e?.ownerDocument ?? document;
}
var je = "data-context-menu-trigger", Me = "data-context-menu-content";
globalThis.bitsDismissableLayers ??= /* @__PURE__ */ new Map();
var Ne = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	#e;
	#t;
	#n = { pointerdown: !1 };
	#r = !1;
	#i = null;
	#a = !1;
	#o = void 0;
	#s;
	#c = j;
	#l = !1;
	constructor(e) {
		this.opts = e, this.#t = e.interactOutsideBehavior, this.#e = e.onInteractOutside, this.#s = e.onFocusOutside;
		let t = j, n = null, r = () => {
			n = null, this.#y(), globalThis.bitsDismissableLayers.delete(this), this.#m.destroy(), this.#c(), t();
		};
		D([() => this.opts.enabled.current, () => this.opts.ref.current], ([e, i]) => {
			let a = e ? i : null;
			n !== a && (r(), a && (n = a, this.#o = Ae(a), globalThis.bitsDismissableLayers.set(this, this.#t), t = this.#d()));
		}), A(() => {
			this.#l = !0, r();
		});
	}
	#u = (e) => {
		e.defaultPrevented || this.#l || !this.opts.ref.current || pe(() => {
			this.#l || this.opts.ref.current && !this.#v(e.target) && e.target && !this.#a && this.#s.current?.(e);
		});
	};
	#d() {
		let e = this.#o, t = (e) => {
			h(() => {
				this.#m.flush(), this.#h(e), this.#_(e);
			});
		}, n = (e) => {
			e.cancelBubble || e !== this.#i || (this.#g(e), e.pointerType === "touch" ? (this.#m.destroy(), this.#p(e)) : this.#m(e));
		};
		return e.addEventListener("pointerdown", t, !0), e.addEventListener("pointerdown", n), w(() => e.removeEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", n), y(e, "focusin", this.#u));
	}
	#f = (e) => {
		let t = e;
		t.defaultPrevented && (t = Le(e)), this.#e.current(e);
	};
	#p = (e) => {
		if (!this.opts.ref.current) {
			this.#c();
			return;
		}
		let t = this.opts.isValidEvent.current(e, this.opts.ref.current) || Ie(e, this.opts.ref.current);
		if (!this.#r || this.#b() || !t) {
			this.#c();
			return;
		}
		let n = e;
		if (n.defaultPrevented && (n = Le(n)), this.#t.current !== "close" && this.#t.current !== "defer-otherwise-close") this.#c();
		else if (e.pointerType === "touch") {
			this.#c();
			let e = null, t = j, n = (e) => {
				t(), this.#f(e);
			};
			t = w(y(this.#o, "click", n, { once: !0 }), y(this.#o, "click", (t) => {
				e = setTimeout(() => n(t), 0);
			}, {
				once: !0,
				capture: !0
			}), () => {
				e !== null && clearTimeout(e), e = null;
			}), this.#c = t;
		} else this.#e.current(n);
	};
	#m = Oe(this.#p, 10);
	#h = (e) => {
		this.#n[e.type] = !0;
	};
	#g = (e) => {
		this.#n[e.type] = !1;
	};
	#_ = (e) => {
		this.#i = e, this.opts.ref.current && (this.#r = Fe(this.opts.ref.current));
	};
	#v = (e) => this.opts.ref.current ? ke(this.opts.ref.current, e) : !1;
	#y = () => {
		for (let e in this.#n) this.#n[e] = !1;
		this.#r = !1, this.#i = null;
	};
	#b() {
		return Object.values(this.#n).some(Boolean);
	}
	#x = () => {
		this.#a = !0;
	};
	#S = () => {
		this.#a = !1;
	};
	props = {
		onfocuscapture: this.#x,
		onblurcapture: this.#S
	};
};
function Pe(e = [...globalThis.bitsDismissableLayers]) {
	return e.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
}
function Fe(e) {
	let t = [...globalThis.bitsDismissableLayers], n = Pe(t);
	if (n) return n[0].opts.ref.current === e;
	let [r] = t[0];
	return r.opts.ref.current === e;
}
function Ie(e, t) {
	let n = e.target;
	if (!ae(n)) return !1;
	let r = !!n.closest(`[${je}]`), i = !!t.closest(`[${Me}]`);
	return "button" in e && e.button > 0 && !r ? !1 : "button" in e && e.button === 0 && r && i ? !0 : r && i ? !1 : Ae(n).documentElement.contains(n) && !ke(t, n) && me(e, t);
}
function Le(e) {
	let t = e.currentTarget, n = e.target, r;
	r = e instanceof PointerEvent ? new PointerEvent(e.type, e) : new PointerEvent("pointerdown", e);
	let i = !1;
	return new Proxy(r, { get: (r, a) => a === "currentTarget" ? t : a === "target" ? n : a === "preventDefault" ? () => {
		i = !0, typeof r.preventDefault == "function" && r.preventDefault();
	} : a === "defaultPrevented" ? i : a in r ? r[a] : e[a] });
}
function Re(e, i) {
	o(i, !0);
	let s = v(i, "interactOutsideBehavior", 3, "close"), c = v(i, "onInteractOutside", 3, j), l = v(i, "onFocusOutside", 3, j), u = v(i, "isValidEvent", 3, () => !1), d = Ne.create({
		id: E(() => i.id),
		interactOutsideBehavior: E(() => s()),
		onInteractOutside: E(() => c()),
		enabled: E(() => i.enabled),
		onFocusOutside: E(() => l()),
		isValidEvent: E(() => u()),
		ref: h(() => i.ref)
	});
	var f = _(), p = g(f);
	r(p, () => i.children ?? n, () => ({ props: d.props })), a(e, f), t();
}
globalThis.bitsEscapeLayers ??= /* @__PURE__ */ new Map();
var ze = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	constructor(e) {
		this.opts = e, this.domContext = new ue(this.opts.ref);
		let t = j;
		D(() => e.enabled.current, (n) => (n && (globalThis.bitsEscapeLayers.set(this, e.escapeKeydownBehavior), t = this.#e()), () => {
			t(), globalThis.bitsEscapeLayers.delete(this);
		}));
	}
	#e = () => y(this.domContext.getDocument(), "keydown", this.#t, { passive: !1 });
	#t = (e) => {
		if (e.key !== "Escape" || !Be(this)) return;
		let t = new KeyboardEvent(e.type, e);
		e.preventDefault();
		let n = this.opts.escapeKeydownBehavior.current;
		(n === "close" || n === "defer-otherwise-close") && this.opts.onEscapeKeydown.current(t);
	};
};
function Be(e) {
	let t = [...globalThis.bitsEscapeLayers], n = t.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
	if (n) return n[0] === e;
	let [r] = t[0];
	return r === e;
}
function Ve(e, i) {
	o(i, !0);
	let s = v(i, "escapeKeydownBehavior", 3, "close"), c = v(i, "onEscapeKeydown", 3, j);
	ze.create({
		escapeKeydownBehavior: E(() => s()),
		onEscapeKeydown: E(() => c()),
		enabled: E(() => i.enabled),
		ref: h(() => i.ref)
	});
	var l = _(), u = g(l);
	r(u, () => i.children ?? n), a(e, l), t();
}
var He = class e {
	static instance;
	#e = se([]);
	#t = /* @__PURE__ */ new WeakMap();
	#n = /* @__PURE__ */ new WeakMap();
	static getInstance() {
		return this.instance ||= new e(), this.instance;
	}
	register(e) {
		let t = this.getActive();
		t && t !== e && t.pause();
		let n = S(document);
		n && n !== document.body && this.#n.set(e, n), this.#e.current = this.#e.current.filter((t) => t !== e), this.#e.current.unshift(e), e.resume();
	}
	unregister(e) {
		this.#e.current = this.#e.current.filter((t) => t !== e);
		let t = this.getActive();
		t && t.resume();
	}
	getActive() {
		return this.#e.current[0];
	}
	setFocusMemory(e, t) {
		this.#t.set(e, t);
	}
	getFocusMemory(e) {
		return this.#t.get(e);
	}
	isActiveScope(e) {
		return this.getActive() === e;
	}
	setPreFocusMemory(e, t) {
		this.#n.set(e, t);
	}
	getPreFocusMemory(e) {
		return this.#n.get(e);
	}
	clearPreFocusMemory(e) {
		this.#n.delete(e);
	}
}, Ue = [
	"input:not([inert]):not([inert] *)",
	"select:not([inert]):not([inert] *)",
	"textarea:not([inert]):not([inert] *)",
	"a[href]:not([inert]):not([inert] *)",
	"area[href]:not([inert]):not([inert] *)",
	"button:not([inert]):not([inert] *)",
	"[tabindex]:not(slot):not([inert]):not([inert] *)",
	"audio[controls]:not([inert]):not([inert] *)",
	"video[controls]:not([inert]):not([inert] *)",
	"[contenteditable]:not([contenteditable=\"false\"]):not([inert]):not([inert] *)",
	"details>summary:first-of-type:not([inert]):not([inert] *)",
	"details:not([inert]):not([inert] *)"
], P = /* #__PURE__ */ Ue.join(","), We = typeof Element > "u", F = We ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, I = !We && Element.prototype.getRootNode ? function(e) {
	return e?.getRootNode?.call(e);
} : function(e) {
	return e?.ownerDocument;
}, L = function(e, t) {
	t === void 0 && (t = !0);
	var n = e?.getAttribute?.call(e, "inert");
	return n === "" || n === "true" || t && e && (typeof e.closest == "function" ? e.closest("[inert]") : L(e.parentNode));
}, Ge = function(e) {
	var t = e?.getAttribute?.call(e, "contenteditable");
	return t === "" || t === "true";
}, Ke = function(e, t, n) {
	if (L(e)) return [];
	var r = Array.prototype.slice.apply(e.querySelectorAll(P));
	return t && F.call(e, P) && r.unshift(e), r = r.filter(n), r;
}, R = function(e, t, n) {
	for (var r = [], i = Array.from(e); i.length;) {
		var a = i.shift();
		if (!L(a, !1)) {
			if (a.tagName === "SLOT") {
				var o = a.assignedElements(), s = R(o.length ? o : a.children, !0, n);
				n.flatten ? r.push.apply(r, s) : r.push({
					scopeParent: a,
					candidates: s
				});
			} else {
				F.call(a, P) && n.filter(a) && (t || !e.includes(a)) && r.push(a);
				var c = a.shadowRoot || typeof n.getShadowRoot == "function" && n.getShadowRoot(a), l = !L(c, !1) && (!n.shadowRootFilter || n.shadowRootFilter(a));
				if (c && l) {
					var u = R(c === !0 ? a.children : c.children, !0, n);
					n.flatten ? r.push.apply(r, u) : r.push({
						scopeParent: a,
						candidates: u
					});
				} else i.unshift.apply(i, a.children);
			}
		}
	}
	return r;
}, qe = function(e) {
	return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
}, z = function(e) {
	if (!e) throw Error("No node provided");
	return e.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || Ge(e)) && !qe(e) ? 0 : e.tabIndex;
}, Je = function(e, t) {
	var n = z(e);
	return n < 0 && t && !qe(e) ? 0 : n;
}, Ye = function(e, t) {
	return e.tabIndex === t.tabIndex ? e.documentOrder - t.documentOrder : e.tabIndex - t.tabIndex;
}, B = function(e) {
	return e.tagName === "INPUT";
}, Xe = function(e) {
	return B(e) && e.type === "hidden";
}, Ze = function(e) {
	return e.tagName === "DETAILS" && Array.prototype.slice.apply(e.children).some(function(e) {
		return e.tagName === "SUMMARY";
	});
}, Qe = function(e, t) {
	for (var n = 0; n < e.length; n++) if (e[n].checked && e[n].form === t) return e[n];
}, $e = function(e) {
	if (!e.name) return !0;
	var t = e.form || I(e), n = function(e) {
		return t.querySelectorAll("input[type=\"radio\"][name=\"" + e + "\"]");
	}, r;
	if (typeof window < "u" && window.CSS !== void 0 && typeof window.CSS.escape == "function") r = n(window.CSS.escape(e.name));
	else try {
		r = n(e.name);
	} catch (e) {
		return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", e.message), !1;
	}
	var i = Qe(r, e.form);
	return !i || i === e;
}, et = function(e) {
	return B(e) && e.type === "radio";
}, tt = function(e) {
	return et(e) && !$e(e);
}, nt = function(e) {
	var t = e && I(e), n = t?.host, r = !1;
	if (t && t !== e) {
		var i, a, o;
		for (r = !!((i = n) != null && (a = i.ownerDocument) != null && a.contains(n) || e != null && (o = e.ownerDocument) != null && o.contains(e)); !r && n;) {
			var s, c;
			t = I(n), n = t?.host, r = !!((s = n) != null && (c = s.ownerDocument) != null && c.contains(n));
		}
	}
	return r;
}, V = function(e) {
	var t = e.getBoundingClientRect(), n = t.width, r = t.height;
	return n === 0 && r === 0;
}, rt = function(e, t) {
	var n = t.displayCheck, r = t.getShadowRoot;
	if (n === "full-native" && "checkVisibility" in e) return !e.checkVisibility({
		checkOpacity: !1,
		opacityProperty: !1,
		contentVisibilityAuto: !0,
		visibilityProperty: !0,
		checkVisibilityCSS: !0
	});
	var i = getComputedStyle(e).visibility;
	if (i === "hidden" || i === "collapse") return !0;
	var a = F.call(e, "details>summary:first-of-type") ? e.parentElement : e;
	if (F.call(a, "details:not([open]) *")) return !0;
	if (!n || n === "full" || n === "full-native" || n === "legacy-full") {
		if (typeof r == "function") {
			for (var o = e; e;) {
				var s = e.parentElement, c = I(e);
				if (s && !s.shadowRoot && r(s) === !0) return V(e);
				e = e.assignedSlot ? e.assignedSlot : !s && c !== e.ownerDocument ? c.host : s;
			}
			e = o;
		}
		if (nt(e)) return !e.getClientRects().length;
		if (n !== "legacy-full") return !0;
	} else if (n === "non-zero-area") return V(e);
	return !1;
}, it = function(e) {
	if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)) for (var t = e.parentElement; t;) {
		if (t.tagName === "FIELDSET" && t.disabled) {
			for (var n = 0; n < t.children.length; n++) {
				var r = t.children.item(n);
				if (r.tagName === "LEGEND") return F.call(t, "fieldset[disabled] *") ? !0 : !r.contains(e);
			}
			return !0;
		}
		t = t.parentElement;
	}
	return !1;
}, H = function(e, t) {
	return !(t.disabled || Xe(t) || rt(t, e) || Ze(t) || it(t));
}, U = function(e, t) {
	return !(tt(t) || z(t) < 0 || !H(e, t));
}, at = function(e) {
	var t = parseInt(e.getAttribute("tabindex"), 10);
	return !!(isNaN(t) || t >= 0);
}, ot = function(e) {
	var t = [], n = [];
	return e.forEach(function(e, r) {
		var i = !!e.scopeParent, a = i ? e.scopeParent : e, o = Je(a, i), s = i ? ot(e.candidates) : a;
		o === 0 ? i ? t.push.apply(t, s) : t.push(a) : n.push({
			documentOrder: r,
			tabIndex: o,
			item: e,
			isScope: i,
			content: s
		});
	}), n.sort(Ye).reduce(function(e, t) {
		return t.isScope ? e.push.apply(e, t.content) : e.push(t.content), e;
	}, []).concat(t);
}, st = function(e, t) {
	return t ||= {}, ot(t.getShadowRoot ? R([e], t.includeContainer, {
		filter: U.bind(null, t),
		flatten: !1,
		getShadowRoot: t.getShadowRoot,
		shadowRootFilter: at
	}) : Ke(e, t.includeContainer, U.bind(null, t)));
}, ct = function(e, t) {
	return t ||= {}, t.getShadowRoot ? R([e], t.includeContainer, {
		filter: H.bind(null, t),
		flatten: !0,
		getShadowRoot: t.getShadowRoot
	}) : Ke(e, t.includeContainer, H.bind(null, t));
}, lt = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return F.call(e, P) !== !1 && U(t, e);
}, ut = /* #__PURE__ */ Ue.concat("iframe:not([inert]):not([inert] *)").join(","), dt = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return F.call(e, ut) !== !1 && H(t, e);
};
function ft(e, t) {
	let n = t.getRootNode();
	for (; e;) {
		let t = e.getRootNode();
		if (t === n) return e;
		e = t !== e && "host" in t ? t.host : null;
	}
	return null;
}
var pt = class e {
	#e = !1;
	#t = null;
	#n = He.getInstance();
	#r = [];
	#i;
	constructor(e) {
		this.#i = e;
	}
	get paused() {
		return this.#e;
	}
	pause() {
		this.#e = !0;
	}
	resume() {
		this.#e = !1;
	}
	#a() {
		for (let e of this.#r) e();
		this.#r = [];
	}
	mount(e) {
		this.#t && this.unmount(), this.#t = e, this.#n.register(this), this.#c(), this.#o();
	}
	unmount() {
		this.#t &&= (this.#a(), this.#s(), this.#n.unregister(this), this.#n.clearPreFocusMemory(this), null);
	}
	#o() {
		if (!this.#t) return;
		let e = new CustomEvent("focusScope.onOpenAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		this.#i.onOpenAutoFocus.current(e), e.defaultPrevented || requestAnimationFrame(() => {
			if (!this.#t || this.#e || !this.#n.isActiveScope(this) || this.#t.contains(ft(S(this.#t.ownerDocument), this.#t))) return;
			let e = this.#u();
			e ? (e.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, e)) : this.#t.focus({ preventScroll: !0 });
		});
	}
	#s() {
		let e = new CustomEvent("focusScope.onCloseAutoFocus", {
			bubbles: !1,
			cancelable: !0
		});
		if (this.#i.onCloseAutoFocus.current?.(e), !e.defaultPrevented) {
			let e = this.#n.getPreFocusMemory(this);
			if (e && e.isConnected) try {
				e.focus({ preventScroll: !0 });
			} catch {
				document.body.focus();
			}
		}
	}
	#c() {
		if (!this.#t || !this.#i.trap.current) return;
		let e = this.#t, t = e.ownerDocument;
		this.#r.push(y(t, "focusin", (t) => {
			if (this.#e || !this.#n.isActiveScope(this)) return;
			let n = ft(t.composedPath()[0], e);
			if (n !== null && e.contains(n)) this.#n.setFocusMemory(this, n);
			else {
				let n = this.#n.getFocusMemory(this);
				if (n && e.contains(n) && dt(n)) t.preventDefault(), n.focus({ preventScroll: !0 });
				else {
					let t = this.#u(), n = this.#d()[0];
					(t || n || e).focus({ preventScroll: !0 });
				}
			}
		}, { capture: !0 }), y(e, "keydown", (e) => {
			if (!this.#i.loop || this.#e || e.key !== "Tab" || !this.#n.isActiveScope(this)) return;
			let n = this.#l();
			if (n.length === 0) return;
			let r = n[0], i = n[n.length - 1];
			!e.shiftKey && S(t) === i ? (e.preventDefault(), r.focus()) : e.shiftKey && S(t) === r && (e.preventDefault(), i.focus());
		}));
		let n = new MutationObserver(() => {
			let t = this.#n.getFocusMemory(this);
			if (t && !e.contains(t)) {
				let t = this.#u(), n = this.#d()[0], r = t || n;
				r ? (r.focus({ preventScroll: !0 }), this.#n.setFocusMemory(this, r)) : e.focus({ preventScroll: !0 });
			}
		});
		n.observe(e, {
			childList: !0,
			subtree: !0
		}), this.#r.push(() => n.disconnect());
	}
	#l() {
		return this.#t ? st(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	#u() {
		return this.#l()[0] || null;
	}
	#d() {
		return this.#t ? ct(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	static use(t) {
		let n = null;
		return D([() => t.ref.current, () => t.enabled.current], ([r, i]) => {
			r && i ? (n ||= new e(t), n.mount(r)) : n &&= (n.unmount(), null);
		}), A(() => {
			n?.unmount();
		}), { get props() {
			return { tabindex: -1 };
		} };
	}
};
function mt(e, i) {
	o(i, !0);
	let s = v(i, "enabled", 3, !1), c = v(i, "trapFocus", 3, !1), l = v(i, "loop", 3, !1), u = v(i, "onCloseAutoFocus", 3, j), d = v(i, "onOpenAutoFocus", 3, j), f = pt.use({
		enabled: E(() => s()),
		trap: E(() => c()),
		loop: h(() => l()),
		onCloseAutoFocus: E(() => u()),
		onOpenAutoFocus: E(() => d()),
		ref: h(() => i.ref)
	});
	var p = _(), m = g(p);
	r(m, () => i.focusScope ?? n, () => ({ props: f.props })), a(e, p), t();
}
var W = () => {};
globalThis.bitsTextSelectionLayers ??= /* @__PURE__ */ new Map();
var ht = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	#e = j;
	#t = !1;
	#n = W;
	#r = W;
	constructor(e) {
		this.opts = e, this.domContext = new ue(e.ref);
		let t = j;
		D(() => [
			this.opts.enabled.current,
			this.opts.onPointerDown.current,
			this.opts.onPointerUp.current
		], ([e, n, r]) => (this.#t = e, this.#n = n, this.#r = r, e && (globalThis.bitsTextSelectionLayers.set(this, this.opts.enabled), t(), t = this.#i()), () => {
			this.#t = !1, t(), this.#s(), globalThis.bitsTextSelectionLayers.delete(this);
		}));
	}
	#i() {
		return w(y(this.domContext.getDocument(), "pointerdown", this.#o), y(this.domContext.getDocument(), "pointerup", this.#a));
	}
	#a = (e) => {
		this.#s(), !e.defaultPrevented && this.#r(e);
	};
	#o = (e) => {
		if (!this.#t) return;
		this.#s();
		let t = this.opts.ref.current, n = e.target;
		k(t) && k(n) && vt(this) && ie(t, n) && (this.#n(e), !e.defaultPrevented && (this.#e = _t(t, this.domContext.getDocument().body)));
	};
	#s = () => {
		this.#e(), this.#e = j;
	};
}, gt = (e) => e.style.userSelect || e.style.webkitUserSelect;
function _t(e, t) {
	let n = gt(t), r = gt(e);
	return G(t, "none"), G(e, "text"), () => {
		G(t, n), G(e, r);
	};
}
function G(e, t) {
	e.style.userSelect = t, e.style.webkitUserSelect = t;
}
function vt(e) {
	let t = [...globalThis.bitsTextSelectionLayers];
	if (!t.length) return !1;
	let n = t.at(-1);
	return n ? n[0] === e : !1;
}
function yt(e, i) {
	o(i, !0);
	let s = v(i, "preventOverflowTextSelection", 3, !0), c = v(i, "onPointerDown", 3, j), l = v(i, "onPointerUp", 3, j);
	ht.create({
		id: E(() => i.id),
		onPointerDown: E(() => c()),
		onPointerUp: E(() => l()),
		enabled: E(() => i.enabled && s()),
		ref: h(() => i.ref)
	});
	var u = _(), d = g(u);
	r(d, () => i.children ?? n), a(e, u), t();
}
var bt = class {
	#e;
	#t = 0;
	#n = u();
	#r;
	constructor(e) {
		this.#e = e;
	}
	#i() {
		--this.#t, this.#r && this.#t <= 0 && (this.#r(), b(this.#n, void 0), this.#r = void 0);
	}
	get(...e) {
		return this.#t += 1, m(this.#n) === void 0 && (this.#r = d(() => {
			b(this.#n, this.#e(...e), !0);
		})), ee(() => () => {
			this.#i();
		}), m(this.#n);
	}
}, K = new re(), xt = [
	"padding-right",
	"margin-right",
	"overflow",
	"overflow-x",
	"overflow-y",
	"pointer-events",
	"--scrollbar-width"
], q = null, St = !1, J = /* @__PURE__ */ new Set(), Y = null, X = null, Z = !1;
function Q(e, t, n) {
	e.setProperty(t, n), J.add(t), t === "overflow" && (J.add("overflow-x"), J.add("overflow-y"));
}
var Ct = E(() => {
	for (let e of K.values()) if (e) return !0;
	return !1;
}), $ = null, wt = new bt(() => {
	function e(e, t) {
		let n = q?.get(t);
		n?.value ? e.body.style.setProperty(t, n.value, n.priority) : e.body.style.removeProperty(t);
	}
	function t(t) {
		for (let n of xt) J.has(n) && e(t, n);
		!St && t.body.style.length === 0 && t.body.removeAttribute("style"), q = null, J.clear(), oe && Y?.();
	}
	function n(t) {
		J.delete("pointer-events") && e(t, "pointer-events");
	}
	function r() {
		X !== null && (window.clearTimeout(X), X = null);
	}
	function i(e, t) {
		r(), Z = !0, $ = Date.now();
		let n = $, i = () => {
			X = null, $ === n && (Et(K) ? Z = !1 : (Z = !1, t()));
		}, a = e === null ? 24 : e;
		X = window.setTimeout(i, a);
	}
	function a() {
		if (q === null && K.size === 0 && !Z) {
			St = document.body.hasAttribute("style"), q = /* @__PURE__ */ new Map();
			for (let e of xt) q.set(e, {
				value: document.body.style.getPropertyValue(e),
				priority: document.body.style.getPropertyPriority(e)
			});
		}
	}
	return D(() => Ct.current, () => {
		if (!Ct.current) return;
		a(), Z = !1;
		let e = getComputedStyle(document.documentElement), t = getComputedStyle(document.body), n = e.scrollbarGutter?.includes("stable") || t.scrollbarGutter?.includes("stable"), r = window.innerWidth - document.documentElement.clientWidth, i = {
			padding: Number.parseInt(t.paddingRight ?? "0", 10) + r,
			margin: Number.parseInt(t.marginRight ?? "0", 10)
		};
		r > 0 && !n && (Q(document.body.style, "padding-right", `${i.padding}px`), Q(document.body.style, "margin-right", `${i.margin}px`), Q(document.body.style, "--scrollbar-width", `${r}px`)), Q(document.body.style, "overflow", "hidden"), oe && (Y = y(document, "touchmove", (e) => {
			e.target === document.documentElement && (e.touches.length > 1 || e.preventDefault());
		}, { passive: !1 })), pe(() => {
			Q(document.body.style, "pointer-events", "none"), Q(document.body.style, "overflow", "hidden");
		});
	}), A(() => () => {
		Y?.();
	}), {
		get lockMap() {
			return K;
		},
		resetBodyStyle: t,
		restorePointerEvents: n,
		scheduleCleanupIfNoNewLocks: i,
		cancelPendingCleanup: r,
		ensureInitialStyleCaptured: a
	};
}), Tt = class {
	#e = he();
	#t;
	#n = () => null;
	#r;
	locked;
	constructor(e, t = () => null) {
		this.#t = e, this.#n = t, this.#r = wt.get(), this.#r && (this.#r.cancelPendingCleanup(), this.#r.ensureInitialStyleCaptured(), this.#r.lockMap.set(this.#e, this.#t ?? !1), this.locked = E(() => this.#r.lockMap.get(this.#e) ?? !1, (e) => this.#r.lockMap.set(this.#e, e)), A(() => {
			if (this.#r.lockMap.delete(this.#e), Et(this.#r.lockMap)) return;
			let e = this.#n(), t = document;
			this.#r.restorePointerEvents(t), this.#r.scheduleCleanupIfNoNewLocks(e, () => {
				this.#r.resetBodyStyle(t);
			});
		}));
	}
};
function Et(e) {
	for (let [t, n] of e) if (n) return !0;
	return !1;
}
function Dt(e, n) {
	o(n, !0);
	let r = v(n, "preventScroll", 3, !0), i = v(n, "restoreScrollDelay", 3, null);
	h(() => {
		r() && new Tt(r(), () => i());
	}), t();
}
function Ot(e, t) {
	return !t || e !== t && !t.contains(e);
}
function kt(e) {
	if (!e) return null;
	let t = e.activeElement;
	for (; t?.shadowRoot;) {
		let e = t.shadowRoot.activeElement;
		if (!e || e === t) break;
		t = e;
	}
	return !(t instanceof HTMLElement) || t === e.body || t === e.documentElement ? null : t;
}
function At(e, t, n) {
	return !t || !Ot(t, n) ? e : t;
}
function jt(e, t, n) {
	let r = e ? [e, t] : [t];
	for (let e of r) if (e instanceof HTMLElement && e.isConnected && Ot(e, n)) return e;
	return null;
}
function Mt(e) {
	try {
		e.focus({ preventScroll: !0 });
	} catch {}
}
function Nt(e, t) {
	if (e.preventDefault(), !t.restore) return;
	let n = jt(t.explicit, t.opener, t.container);
	n && Mt(n);
}
export { Se as _, yt as a, _e as b, dt as c, Ve as d, Re as f, ve as g, ye as h, Dt as i, lt as l, we as m, kt as n, mt as o, De as p, At as r, ct as s, Nt as t, st as u, xe as v, M as x, Ce as y };

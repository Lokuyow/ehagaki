import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, ct as c, i as l, it as u, kt as d, mt as f, ot as p, pt as m, q as h, r as g, tt as _, ut as v, wt as y, xt as b, y as ee, yt as x } from "./index-client-BT0G1IZp.js";
import { C as S, E as C, I as te, N as w, P as ne, R as T, S as E, T as re, U as D, a as ie, c as ae, j as O, m as k, q as oe, s as se, t as ce, v as le, w as A, x as ue } from "./create-id-CKC7oW-9.js";
import { _ as j, a as de, g as fe, i as M, r as pe, t as me } from "./use-id-C44D_NPk.js";
var N = class {
	#e;
	#t;
	#n;
	#r = b(!1);
	#i = b(void 0);
	#a = !1;
	#o = null;
	constructor(e) {
		this.#e = e, x(this.#r, e.open.current, !0), this.#t = e.enabled ?? !0, this.#n = new de({
			ref: this.#e.ref,
			afterTick: this.#e.open
		}), j(() => this.#s()), O(() => this.#e.open.current, (e) => {
			this.#a ? (this.#s(), !e && this.#e.shouldSkipExitAnimation?.() ? (x(this.#r, !1), x(this.#i, void 0), this.#e.onComplete?.()) : (e && x(this.#r, !0), x(this.#i, e ? "starting" : "ending", !0), e && (this.#o = window.requestAnimationFrame(() => {
				this.#o = null, this.#e.open.current && x(this.#i, void 0);
			})), this.#t ? this.#n.run(() => {
				e === this.#e.open.current && (this.#e.open.current || x(this.#r, !1), x(this.#i, void 0), this.#e.onComplete?.());
			}) : (e || x(this.#r, !1), x(this.#i, void 0), this.#e.onComplete?.()))) : this.#a = !0;
		});
	}
	get shouldRender() {
		return u(this.#r);
	}
	get transitionStatus() {
		return u(this.#i);
	}
	#s() {
		this.#o !== null && (window.cancelAnimationFrame(this.#o), this.#o = null);
	}
}, he = le({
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
}), P = new w("Dialog.Root | AlertDialog.Root"), ge = class e {
	static create(t) {
		let n = P.getOr(null);
		return P.set(new e(t, n));
	}
	opts;
	#e = b(null);
	get triggerNode() {
		return u(this.#e);
	}
	set triggerNode(e) {
		x(this.#e, e, !0);
	}
	#t = b(null);
	get contentNode() {
		return u(this.#t);
	}
	set contentNode(e) {
		x(this.#t, e, !0);
	}
	#n = b(null);
	get overlayNode() {
		return u(this.#n);
	}
	set overlayNode(e) {
		x(this.#n, e, !0);
	}
	#r = b(null);
	get descriptionNode() {
		return u(this.#r);
	}
	set descriptionNode(e) {
		x(this.#r, e, !0);
	}
	#i = b(void 0);
	get contentId() {
		return u(this.#i);
	}
	set contentId(e) {
		x(this.#i, e, !0);
	}
	#a = b(void 0);
	get titleId() {
		return u(this.#a);
	}
	set titleId(e) {
		x(this.#a, e, !0);
	}
	#o = b(void 0);
	get triggerId() {
		return u(this.#o);
	}
	set triggerId(e) {
		x(this.#o, e, !0);
	}
	#s = b(void 0);
	get descriptionId() {
		return u(this.#s);
	}
	set descriptionId(e) {
		x(this.#s, e, !0);
	}
	#c = b(null);
	get cancelNode() {
		return u(this.#c);
	}
	set cancelNode(e) {
		x(this.#c, e, !0);
	}
	#l = b(0);
	get nestedOpenCount() {
		return u(this.#l);
	}
	set nestedOpenCount(e) {
		x(this.#l, e, !0);
	}
	depth;
	parent;
	contentPresence;
	overlayPresence;
	constructor(e, t) {
		this.opts = e, this.parent = t, this.depth = t ? t.depth + 1 : 0, this.handleOpen = this.handleOpen.bind(this), this.handleClose = this.handleClose.bind(this), this.contentPresence = new N({
			ref: D(() => this.contentNode),
			open: this.opts.open,
			enabled: !0,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), this.overlayPresence = new N({
			ref: D(() => this.overlayNode),
			open: this.opts.open,
			enabled: !0
		}), O(() => this.opts.open.current, (e) => {
			this.parent && (e ? this.parent.incrementNested() : this.parent.decrementNested());
		}, { lazy: !0 }), j(() => {
			this.opts.open.current && this.parent?.decrementNested();
		});
	}
	handleOpen() {
		this.opts.open.current || (this.opts.open.current = !0);
	}
	handleClose() {
		this.opts.open.current && (this.opts.open.current = !1);
	}
	getBitsAttr = (e) => he.getAttr(e, this.opts.variant.current);
	incrementNested() {
		this.nestedOpenCount++, this.parent?.incrementNested();
	}
	decrementNested() {
		this.nestedOpenCount !== 0 && (this.nestedOpenCount--, this.parent?.decrementNested());
	}
	#u = y(() => ({ "data-state": ue(this.opts.open.current) }));
	get sharedProps() {
		return u(this.#u);
	}
	set sharedProps(e) {
		x(this.#u, e);
	}
}, _e = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = S(this.opts.ref), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = y(() => ({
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
		return u(this.#e);
	}
	set props(e) {
		x(this.#e, e);
	}
}, ve = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = S(this.opts.ref);
	}
	#e = y(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("action")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return u(this.#e);
	}
	set props(e) {
		x(this.#e, e);
	}
}, ye = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.titleId = this.opts.id.current, this.attachment = S(this.opts.ref), O.pre(() => this.opts.id.current, (e) => {
			this.root.titleId = e;
		});
	}
	#e = y(() => ({
		id: this.opts.id.current,
		role: "heading",
		"aria-level": this.opts.level.current,
		[this.root.getBitsAttr("title")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return u(this.#e);
	}
	set props(e) {
		x(this.#e, e);
	}
}, be = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.root.descriptionId = this.opts.id.current, this.attachment = S(this.opts.ref, (e) => {
			this.root.descriptionNode = e;
		}), O.pre(() => this.opts.id.current, (e) => {
			this.root.descriptionId = e;
		});
	}
	#e = y(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("description")]: "",
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return u(this.#e);
	}
	set props(e) {
		x(this.#e, e);
	}
}, xe = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = S(this.opts.ref, (e) => {
			this.root.contentNode = e, this.root.contentId = e?.id;
		});
	}
	#e = y(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return u(this.#e);
	}
	set snippetProps(e) {
		x(this.#e, e);
	}
	#t = y(() => ({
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
		"data-nested-open": k(this.root.nestedOpenCount > 0),
		"data-nested": k(this.root.parent !== null),
		...E(this.root.contentPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return u(this.#t);
	}
	set props(e) {
		x(this.#t, e);
	}
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
}, Se = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = S(this.opts.ref, (e) => this.root.overlayNode = e);
	}
	#e = y(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return u(this.#e);
	}
	set snippetProps(e) {
		x(this.#e, e);
	}
	#t = y(() => ({
		id: this.opts.id.current,
		[this.root.getBitsAttr("overlay")]: "",
		style: {
			pointerEvents: "auto",
			"--bits-dialog-depth": this.root.depth,
			"--bits-dialog-nested-count": this.root.nestedOpenCount
		},
		"data-nested-open": k(this.root.nestedOpenCount > 0),
		"data-nested": k(this.root.parent !== null),
		...E(this.root.overlayPresence.transitionStatus),
		...this.root.sharedProps,
		...this.attachment
	}));
	get props() {
		return u(this.#t);
	}
	set props(e) {
		x(this.#t, e);
	}
	get shouldRender() {
		return this.root.overlayPresence.shouldRender;
	}
}, Ce = class e {
	static create(t) {
		return new e(t, P.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = S(this.opts.ref, (e) => this.root.cancelNode = e), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	onclick(e) {
		this.opts.disabled.current || e.button > 0 || this.root.handleClose();
	}
	onkeydown(e) {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.root.handleClose());
	}
	#e = y(() => ({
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
		return u(this.#e);
	}
	set props(e) {
		x(this.#e, e);
	}
}, we = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"level"
]), Te = r("<div><!></div>");
function Ee(r, c) {
	let p = s();
	e(c, !0);
	let _ = g(c, "id", 19, () => ce(p)), v = g(c, "ref", 15, null), b = g(c, "level", 3, 2), x = l(c, we), S = ye.create({
		id: D(() => _()),
		level: D(() => b()),
		ref: D(() => v(), (e) => v(e))
	}), C = y(() => te(x, S.props));
	var w = h(), ne = f(w), T = (e) => {
		var n = h(), r = f(n);
		t(r, () => c.child, () => ({ props: u(C) })), i(e, n);
	}, E = (e) => {
		var r = Te();
		ee(r, () => ({ ...u(C) }));
		var o = m(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(ne, (e) => {
		c.child ? e(T) : e(E, -1);
	}), i(r, w), d();
}
function De(e, t = 500) {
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
function Oe(e, t) {
	return e === t || e.contains(t);
}
function ke(e) {
	return e?.ownerDocument ?? document;
}
var Ae = "data-context-menu-trigger", je = "data-context-menu-content";
globalThis.bitsDismissableLayers ??= /* @__PURE__ */ new Map();
var Me = class e {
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
	#c = M;
	#l = !1;
	constructor(e) {
		this.opts = e, this.#t = e.interactOutsideBehavior, this.#e = e.onInteractOutside, this.#s = e.onFocusOutside;
		let t = M, n = null, r = () => {
			n = null, this.#y(), globalThis.bitsDismissableLayers.delete(this), this.#m.destroy(), this.#c(), t();
		};
		O([() => this.opts.enabled.current, () => this.opts.ref.current], ([e, i]) => {
			let a = e ? i : null;
			n !== a && (r(), a && (n = a, this.#o = ke(a), globalThis.bitsDismissableLayers.set(this, this.#t), t = this.#d()));
		}), j(() => {
			this.#l = !0, r();
		});
	}
	#u = (e) => {
		e.defaultPrevented || this.#l || !this.opts.ref.current || fe(() => {
			this.#l || this.opts.ref.current && !this.#v(e.target) && e.target && !this.#a && this.#s.current?.(e);
		});
	};
	#d() {
		let e = this.#o, t = (e) => {
			p(() => {
				this.#m.flush(), this.#h(e), this.#_(e);
			});
		}, n = (e) => {
			e.cancelBubble || e !== this.#i || (this.#g(e), e.pointerType === "touch" ? (this.#m.destroy(), this.#p(e)) : this.#m(e));
		};
		return e.addEventListener("pointerdown", t, !0), e.addEventListener("pointerdown", n), T(() => e.removeEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", n), _(e, "focusin", this.#u));
	}
	#f = (e) => {
		let t = e;
		t.defaultPrevented && (t = Ie(e)), this.#e.current(e);
	};
	#p = (e) => {
		if (!this.opts.ref.current) {
			this.#c();
			return;
		}
		let t = this.opts.isValidEvent.current(e, this.opts.ref.current) || Fe(e, this.opts.ref.current);
		if (!this.#r || this.#b() || !t) {
			this.#c();
			return;
		}
		let n = e;
		if (n.defaultPrevented && (n = Ie(n)), this.#t.current !== "close" && this.#t.current !== "defer-otherwise-close") this.#c();
		else if (e.pointerType === "touch") {
			this.#c();
			let e = null, t = M, n = (e) => {
				t(), this.#f(e);
			};
			t = T(_(this.#o, "click", n, { once: !0 }), _(this.#o, "click", (t) => {
				e = setTimeout(() => n(t), 0);
			}, {
				once: !0,
				capture: !0
			}), () => {
				e !== null && clearTimeout(e), e = null;
			}), this.#c = t;
		} else this.#e.current(n);
	};
	#m = De(this.#p, 10);
	#h = (e) => {
		this.#n[e.type] = !0;
	};
	#g = (e) => {
		this.#n[e.type] = !1;
	};
	#_ = (e) => {
		this.#i = e, this.opts.ref.current && (this.#r = Pe(this.opts.ref.current));
	};
	#v = (e) => this.opts.ref.current ? Oe(this.opts.ref.current, e) : !1;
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
function Ne(e = [...globalThis.bitsDismissableLayers]) {
	return e.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
}
function Pe(e) {
	let t = [...globalThis.bitsDismissableLayers], n = Ne(t);
	if (n) return n[0].opts.ref.current === e;
	let [r] = t[0];
	return r.opts.ref.current === e;
}
function Fe(e, t) {
	let n = e.target;
	if (!ie(n)) return !1;
	let r = !!n.closest(`[${Ae}]`), i = !!t.closest(`[${je}]`);
	return "button" in e && e.button > 0 && !r ? !1 : "button" in e && e.button === 0 && r && i ? !0 : r && i ? !1 : ke(n).documentElement.contains(n) && !Oe(t, n) && pe(e, t);
}
function Ie(e) {
	let t = e.currentTarget, n = e.target, r;
	r = e instanceof PointerEvent ? new PointerEvent(e.type, e) : new PointerEvent("pointerdown", e);
	let i = !1;
	return new Proxy(r, { get: (r, a) => a === "currentTarget" ? t : a === "target" ? n : a === "preventDefault" ? () => {
		i = !0, typeof r.preventDefault == "function" && r.preventDefault();
	} : a === "defaultPrevented" ? i : a in r ? r[a] : e[a] });
}
function Le(n, r) {
	e(r, !0);
	let o = g(r, "interactOutsideBehavior", 3, "close"), s = g(r, "onInteractOutside", 3, M), c = g(r, "onFocusOutside", 3, M), l = g(r, "isValidEvent", 3, () => !1), u = Me.create({
		id: D(() => r.id),
		interactOutsideBehavior: D(() => o()),
		onInteractOutside: D(() => s()),
		enabled: D(() => r.enabled),
		onFocusOutside: D(() => c()),
		isValidEvent: D(() => l()),
		ref: p(() => r.ref)
	});
	var m = h(), _ = f(m);
	t(_, () => r.children ?? a, () => ({ props: u.props })), i(n, m), d();
}
globalThis.bitsEscapeLayers ??= /* @__PURE__ */ new Map();
var Re = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	constructor(e) {
		this.opts = e, this.domContext = new A(this.opts.ref);
		let t = M;
		O(() => e.enabled.current, (n) => (n && (globalThis.bitsEscapeLayers.set(this, e.escapeKeydownBehavior), t = this.#e()), () => {
			t(), globalThis.bitsEscapeLayers.delete(this);
		}));
	}
	#e = () => _(this.domContext.getDocument(), "keydown", this.#t, { passive: !1 });
	#t = (e) => {
		if (e.key !== "Escape" || !ze(this)) return;
		let t = new KeyboardEvent(e.type, e);
		e.preventDefault();
		let n = this.opts.escapeKeydownBehavior.current;
		(n === "close" || n === "defer-otherwise-close") && this.opts.onEscapeKeydown.current(t);
	};
};
function ze(e) {
	let t = [...globalThis.bitsEscapeLayers], n = t.findLast(([e, { current: t }]) => t === "close" || t === "ignore");
	if (n) return n[0] === e;
	let [r] = t[0];
	return r === e;
}
function Be(n, r) {
	e(r, !0);
	let o = g(r, "escapeKeydownBehavior", 3, "close"), s = g(r, "onEscapeKeydown", 3, M);
	Re.create({
		escapeKeydownBehavior: D(() => o()),
		onEscapeKeydown: D(() => s()),
		enabled: D(() => r.enabled),
		ref: p(() => r.ref)
	});
	var c = h(), l = f(c);
	t(l, () => r.children ?? a), i(n, c), d();
}
var Ve = class e {
	static instance;
	#e = oe([]);
	#t = /* @__PURE__ */ new WeakMap();
	#n = /* @__PURE__ */ new WeakMap();
	static getInstance() {
		return this.instance ||= new e(), this.instance;
	}
	register(e) {
		let t = this.getActive();
		t && t !== e && t.pause();
		let n = C(document);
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
}, F = [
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
], I = /* #__PURE__ */ F.join(","), He = typeof Element > "u", L = He ? function() {} : Element.prototype.matches || Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector, R = !He && Element.prototype.getRootNode ? function(e) {
	return e?.getRootNode?.call(e);
} : function(e) {
	return e?.ownerDocument;
}, z = function(e, t) {
	t === void 0 && (t = !0);
	var n = e?.getAttribute?.call(e, "inert");
	return n === "" || n === "true" || t && e && (typeof e.closest == "function" ? e.closest("[inert]") : z(e.parentNode));
}, Ue = function(e) {
	var t = e?.getAttribute?.call(e, "contenteditable");
	return t === "" || t === "true";
}, We = function(e, t, n) {
	if (z(e)) return [];
	var r = Array.prototype.slice.apply(e.querySelectorAll(I));
	return t && L.call(e, I) && r.unshift(e), r = r.filter(n), r;
}, B = function(e, t, n) {
	for (var r = [], i = Array.from(e); i.length;) {
		var a = i.shift();
		if (!z(a, !1)) {
			if (a.tagName === "SLOT") {
				var o = a.assignedElements(), s = B(o.length ? o : a.children, !0, n);
				n.flatten ? r.push.apply(r, s) : r.push({
					scopeParent: a,
					candidates: s
				});
			} else {
				L.call(a, I) && n.filter(a) && (t || !e.includes(a)) && r.push(a);
				var c = a.shadowRoot || typeof n.getShadowRoot == "function" && n.getShadowRoot(a), l = !z(c, !1) && (!n.shadowRootFilter || n.shadowRootFilter(a));
				if (c && l) {
					var u = B(c === !0 ? a.children : c.children, !0, n);
					n.flatten ? r.push.apply(r, u) : r.push({
						scopeParent: a,
						candidates: u
					});
				} else i.unshift.apply(i, a.children);
			}
		}
	}
	return r;
}, Ge = function(e) {
	return !isNaN(parseInt(e.getAttribute("tabindex"), 10));
}, Ke = function(e) {
	if (!e) throw Error("No node provided");
	return e.tabIndex < 0 && (/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName) || Ue(e)) && !Ge(e) ? 0 : e.tabIndex;
}, qe = function(e, t) {
	var n = Ke(e);
	return n < 0 && t && !Ge(e) ? 0 : n;
}, Je = function(e, t) {
	return e.tabIndex === t.tabIndex ? e.documentOrder - t.documentOrder : e.tabIndex - t.tabIndex;
}, V = function(e) {
	return e.tagName === "INPUT";
}, Ye = function(e) {
	return V(e) && e.type === "hidden";
}, Xe = function(e) {
	return e.tagName === "DETAILS" && Array.prototype.slice.apply(e.children).some(function(e) {
		return e.tagName === "SUMMARY";
	});
}, Ze = function(e, t) {
	for (var n = 0; n < e.length; n++) if (e[n].checked && e[n].form === t) return e[n];
}, Qe = function(e) {
	if (!e.name) return !0;
	var t = e.form || R(e), n = function(e) {
		return t.querySelectorAll("input[type=\"radio\"][name=\"" + e + "\"]");
	}, r;
	if (typeof window < "u" && window.CSS !== void 0 && typeof window.CSS.escape == "function") r = n(window.CSS.escape(e.name));
	else try {
		r = n(e.name);
	} catch (e) {
		return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s", e.message), !1;
	}
	var i = Ze(r, e.form);
	return !i || i === e;
}, $e = function(e) {
	return V(e) && e.type === "radio";
}, et = function(e) {
	return $e(e) && !Qe(e);
}, tt = function(e) {
	var t = e && R(e), n = t?.host, r = !1;
	if (t && t !== e) {
		var i, a, o;
		for (r = !!((i = n) != null && (a = i.ownerDocument) != null && a.contains(n) || e != null && (o = e.ownerDocument) != null && o.contains(e)); !r && n;) {
			var s, c;
			t = R(n), n = t?.host, r = !!((s = n) != null && (c = s.ownerDocument) != null && c.contains(n));
		}
	}
	return r;
}, H = function(e) {
	var t = e.getBoundingClientRect(), n = t.width, r = t.height;
	return n === 0 && r === 0;
}, nt = function(e, t) {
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
	var a = L.call(e, "details>summary:first-of-type") ? e.parentElement : e;
	if (L.call(a, "details:not([open]) *")) return !0;
	if (!n || n === "full" || n === "full-native" || n === "legacy-full") {
		if (typeof r == "function") {
			for (var o = e; e;) {
				var s = e.parentElement, c = R(e);
				if (s && !s.shadowRoot && r(s) === !0) return H(e);
				e = e.assignedSlot ? e.assignedSlot : !s && c !== e.ownerDocument ? c.host : s;
			}
			e = o;
		}
		if (tt(e)) return !e.getClientRects().length;
		if (n !== "legacy-full") return !0;
	} else if (n === "non-zero-area") return H(e);
	return !1;
}, rt = function(e) {
	if (/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)) for (var t = e.parentElement; t;) {
		if (t.tagName === "FIELDSET" && t.disabled) {
			for (var n = 0; n < t.children.length; n++) {
				var r = t.children.item(n);
				if (r.tagName === "LEGEND") return L.call(t, "fieldset[disabled] *") ? !0 : !r.contains(e);
			}
			return !0;
		}
		t = t.parentElement;
	}
	return !1;
}, U = function(e, t) {
	return !(t.disabled || Ye(t) || nt(t, e) || Xe(t) || rt(t));
}, W = function(e, t) {
	return !(et(t) || Ke(t) < 0 || !U(e, t));
}, it = function(e) {
	var t = parseInt(e.getAttribute("tabindex"), 10);
	return !!(isNaN(t) || t >= 0);
}, at = function(e) {
	var t = [], n = [];
	return e.forEach(function(e, r) {
		var i = !!e.scopeParent, a = i ? e.scopeParent : e, o = qe(a, i), s = i ? at(e.candidates) : a;
		o === 0 ? i ? t.push.apply(t, s) : t.push(a) : n.push({
			documentOrder: r,
			tabIndex: o,
			item: e,
			isScope: i,
			content: s
		});
	}), n.sort(Je).reduce(function(e, t) {
		return t.isScope ? e.push.apply(e, t.content) : e.push(t.content), e;
	}, []).concat(t);
}, ot = function(e, t) {
	return t ||= {}, at(t.getShadowRoot ? B([e], t.includeContainer, {
		filter: W.bind(null, t),
		flatten: !1,
		getShadowRoot: t.getShadowRoot,
		shadowRootFilter: it
	}) : We(e, t.includeContainer, W.bind(null, t)));
}, st = function(e, t) {
	return t ||= {}, t.getShadowRoot ? B([e], t.includeContainer, {
		filter: U.bind(null, t),
		flatten: !0,
		getShadowRoot: t.getShadowRoot
	}) : We(e, t.includeContainer, U.bind(null, t));
}, ct = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return L.call(e, I) !== !1 && W(t, e);
}, lt = /* #__PURE__ */ F.concat("iframe:not([inert]):not([inert] *)").join(","), ut = function(e, t) {
	if (t ||= {}, !e) throw Error("No node provided");
	return L.call(e, lt) !== !1 && U(t, e);
};
function dt(e, t) {
	let n = t.getRootNode();
	for (; e;) {
		let t = e.getRootNode();
		if (t === n) return e;
		e = t !== e && "host" in t ? t.host : null;
	}
	return null;
}
var ft = class e {
	#e = !1;
	#t = null;
	#n = Ve.getInstance();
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
			if (!this.#t || this.#e || !this.#n.isActiveScope(this) || this.#t.contains(dt(C(this.#t.ownerDocument), this.#t))) return;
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
		this.#r.push(_(t, "focusin", (t) => {
			if (this.#e || !this.#n.isActiveScope(this)) return;
			let n = dt(t.composedPath()[0], e);
			if (n !== null && e.contains(n)) this.#n.setFocusMemory(this, n);
			else {
				let n = this.#n.getFocusMemory(this);
				if (n && e.contains(n) && ut(n)) t.preventDefault(), n.focus({ preventScroll: !0 });
				else {
					let t = this.#u(), n = this.#d()[0];
					(t || n || e).focus({ preventScroll: !0 });
				}
			}
		}, { capture: !0 }), _(e, "keydown", (e) => {
			if (!this.#i.loop || this.#e || e.key !== "Tab" || !this.#n.isActiveScope(this)) return;
			let n = this.#l();
			if (n.length === 0) return;
			let r = n[0], i = n[n.length - 1];
			!e.shiftKey && C(t) === i ? (e.preventDefault(), r.focus()) : e.shiftKey && C(t) === r && (e.preventDefault(), i.focus());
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
		return this.#t ? ot(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	#u() {
		return this.#l()[0] || null;
	}
	#d() {
		return this.#t ? st(this.#t, {
			includeContainer: !1,
			getShadowRoot: !0
		}) : [];
	}
	static use(t) {
		let n = null;
		return O([() => t.ref.current, () => t.enabled.current], ([r, i]) => {
			r && i ? (n ||= new e(t), n.mount(r)) : n &&= (n.unmount(), null);
		}), j(() => {
			n?.unmount();
		}), { get props() {
			return { tabindex: -1 };
		} };
	}
};
function pt(n, r) {
	e(r, !0);
	let o = g(r, "enabled", 3, !1), s = g(r, "trapFocus", 3, !1), c = g(r, "loop", 3, !1), l = g(r, "onCloseAutoFocus", 3, M), u = g(r, "onOpenAutoFocus", 3, M), m = ft.use({
		enabled: D(() => o()),
		trap: D(() => s()),
		loop: p(() => c()),
		onCloseAutoFocus: D(() => l()),
		onOpenAutoFocus: D(() => u()),
		ref: p(() => r.ref)
	});
	var _ = h(), v = f(_);
	t(v, () => r.focusScope ?? a, () => ({ props: m.props })), i(n, _), d();
}
var mt = () => {};
globalThis.bitsTextSelectionLayers ??= /* @__PURE__ */ new Map();
var ht = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	domContext;
	#e = M;
	#t = !1;
	#n = mt;
	#r = mt;
	constructor(e) {
		this.opts = e, this.domContext = new A(e.ref);
		let t = M;
		O(() => [
			this.opts.enabled.current,
			this.opts.onPointerDown.current,
			this.opts.onPointerUp.current
		], ([e, n, r]) => (this.#t = e, this.#n = n, this.#r = r, e && (globalThis.bitsTextSelectionLayers.set(this, this.opts.enabled), t(), t = this.#i()), () => {
			this.#t = !1, t(), this.#s(), globalThis.bitsTextSelectionLayers.delete(this);
		}));
	}
	#i() {
		return T(_(this.domContext.getDocument(), "pointerdown", this.#o), _(this.domContext.getDocument(), "pointerup", this.#a));
	}
	#a = (e) => {
		this.#s(), !e.defaultPrevented && this.#r(e);
	};
	#o = (e) => {
		if (!this.#t) return;
		this.#s();
		let t = this.opts.ref.current, n = e.target;
		se(t) && se(n) && vt(this) && re(t, n) && (this.#n(e), !e.defaultPrevented && (this.#e = _t(t, this.domContext.getDocument().body)));
	};
	#s = () => {
		this.#e(), this.#e = M;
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
function yt(n, r) {
	e(r, !0);
	let o = g(r, "preventOverflowTextSelection", 3, !0), s = g(r, "onPointerDown", 3, M), c = g(r, "onPointerUp", 3, M);
	ht.create({
		id: D(() => r.id),
		onPointerDown: D(() => s()),
		onPointerUp: D(() => c()),
		enabled: D(() => r.enabled && o()),
		ref: p(() => r.ref)
	});
	var l = h(), u = f(l);
	t(u, () => r.children ?? a), i(n, l), d();
}
var bt = class {
	#e;
	#t = 0;
	#n = b();
	#r;
	constructor(e) {
		this.#e = e;
	}
	#i() {
		--this.#t, this.#r && this.#t <= 0 && (this.#r(), x(this.#n, void 0), this.#r = void 0);
	}
	get(...e) {
		return this.#t += 1, u(this.#n) === void 0 && (this.#r = c(() => {
			x(this.#n, this.#e(...e), !0);
		})), v(() => () => {
			this.#i();
		}), u(this.#n);
	}
}, K = new ne(), xt = [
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
var Ct = D(() => {
	for (let e of K.values()) if (e) return !0;
	return !1;
}), $ = null, wt = new bt(() => {
	function e(e, t) {
		let n = q?.get(t);
		n?.value ? e.body.style.setProperty(t, n.value, n.priority) : e.body.style.removeProperty(t);
	}
	function t(t) {
		for (let n of xt) J.has(n) && e(t, n);
		!St && t.body.style.length === 0 && t.body.removeAttribute("style"), q = null, J.clear(), ae && Y?.();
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
	return O(() => Ct.current, () => {
		if (!Ct.current) return;
		a(), Z = !1;
		let e = getComputedStyle(document.documentElement), t = getComputedStyle(document.body), n = e.scrollbarGutter?.includes("stable") || t.scrollbarGutter?.includes("stable"), r = window.innerWidth - document.documentElement.clientWidth, i = {
			padding: Number.parseInt(t.paddingRight ?? "0", 10) + r,
			margin: Number.parseInt(t.marginRight ?? "0", 10)
		};
		r > 0 && !n && (Q(document.body.style, "padding-right", `${i.padding}px`), Q(document.body.style, "margin-right", `${i.margin}px`), Q(document.body.style, "--scrollbar-width", `${r}px`)), Q(document.body.style, "overflow", "hidden"), ae && (Y = _(document, "touchmove", (e) => {
			e.target === document.documentElement && (e.touches.length > 1 || e.preventDefault());
		}, { passive: !1 })), fe(() => {
			Q(document.body.style, "pointer-events", "none"), Q(document.body.style, "overflow", "hidden");
		});
	}), j(() => () => {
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
	#e = me();
	#t;
	#n = () => null;
	#r;
	locked;
	constructor(e, t = () => null) {
		this.#t = e, this.#n = t, this.#r = wt.get(), this.#r && (this.#r.cancelPendingCleanup(), this.#r.ensureInitialStyleCaptured(), this.#r.lockMap.set(this.#e, this.#t ?? !1), this.locked = D(() => this.#r.lockMap.get(this.#e) ?? !1, (e) => this.#r.lockMap.set(this.#e, e)), j(() => {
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
function Dt(t, n) {
	e(n, !0);
	let r = g(n, "preventScroll", 3, !0), i = g(n, "restoreScrollDelay", 3, null);
	p(() => {
		r() && new Tt(r(), () => i());
	}), d();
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
export { xe as _, yt as a, ge as b, ut as c, Be as d, Le as f, _e as g, ve as h, Dt as i, ct as l, Ce as m, kt as n, pt as o, Ee as p, At as r, st as s, Nt as t, ot as u, be as v, N as x, Se as y };

import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, _t as c, a as l, ct as u, i as d, it as f, kt as p, mt as m, pt as h, q as g, r as _, tt as v, ut as y, wt as b, xt as x, y as S, yt as C } from "./index-client-BT0G1IZp.js";
import { C as w, D as T, I as E, N as D, R as O, S as k, U as A, a as j, f as M, h as N, i as P, j as F, m as I, r as L, s as R, t as z, v as ee, w as te, x as B } from "./create-id-CKC7oW-9.js";
import { t as ne } from "./roving-focus-group-8piFpN8y.js";
import { _ as re, d as ie, g as V, h as ae, i as H, l as oe, m as se, o as ce, p as le } from "./use-id-C44D_NPk.js";
import { c as ue, l as U, s as de, u as fe, x as pe } from "./dialogCloseFocus-DwRITIuq.js";
import { a as me, i as W, n as he, r as ge } from "./safe-polygon.svelte-DFUeHD-4.js";
import { t as _e } from "./floating-layer-anchor-Dy6xKV9a.js";
var ve = class {
	eventName;
	options;
	constructor(e, t = {
		bubbles: !0,
		cancelable: !0
	}) {
		this.eventName = e, this.options = t;
	}
	createEvent(e) {
		return new CustomEvent(this.eventName, {
			...this.options,
			detail: e
		});
	}
	dispatch(e, t) {
		let n = this.createEvent(t);
		return e.dispatchEvent(n), n;
	}
	listen(e, t, n) {
		return v(e, this.eventName, (e) => {
			t(e);
		}, n);
	}
};
function ye(e, t) {
	if (t <= 0) return [];
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
function be(e, t) {
	return e >= 0 && e < t.length;
}
function G(e, t, n) {
	let r = t.toLowerCase();
	if (r.endsWith(" ")) {
		let i = r.slice(0, -1);
		if (e.filter((e) => e.toLowerCase().startsWith(i)).length <= 1) return G(e, i, n);
		let a = n?.toLowerCase();
		if (a && a.startsWith(i) && a.charAt(i.length) === " " && t.trim() === i) return n;
		let o = e.filter((e) => e.toLowerCase().startsWith(r));
		if (o.length > 0) {
			let t = n ? e.indexOf(n) : -1;
			return K(o, Math.max(t, 0)).find((e) => e !== n) || n;
		}
	}
	let i = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, a = i.toLowerCase(), o = n ? e.indexOf(n) : -1, s = K(e, Math.max(o, 0));
	i.length === 1 && (s = s.filter((e) => e !== n));
	let c = s.find((e) => e?.toLowerCase().startsWith(a));
	return c === n ? void 0 : c;
}
function K(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var xe = {
	afterMs: 1e4,
	onChange: H
};
function Se(e, t) {
	let { afterMs: n, onChange: r, getWindow: i } = {
		...xe,
		...t
	}, a = null, o = x(c(e));
	function s() {
		return i().setTimeout(() => {
			C(o, e, !0), r?.(e);
		}, n);
	}
	return y(() => () => {
		a && i().clearTimeout(a);
	}), A(() => f(o), (e) => {
		C(o, e, !0), r?.(e), a && i().clearTimeout(a), a = s();
	});
}
var Ce = class {
	#e;
	#t;
	#n = b(() => this.#e.onMatch ? this.#e.onMatch : (e) => e.focus());
	#r = b(() => this.#e.getCurrentItem ? this.#e.getCurrentItem : this.#e.getActiveElement);
	constructor(e) {
		this.#e = e, this.#t = Se("", {
			afterMs: 1e3,
			getWindow: e.getWindow
		}), this.handleTypeaheadSearch = this.handleTypeaheadSearch.bind(this), this.resetTypeahead = this.resetTypeahead.bind(this);
	}
	handleTypeaheadSearch(e, t) {
		if (!t.length) return;
		this.#t.current = this.#t.current + e;
		let n = f(this.#r)(), r = t.find((e) => e === n)?.textContent?.trim() ?? "", i = G(t.map((e) => e.textContent?.trim() ?? ""), this.#t.current, r), a = t.find((e) => e.textContent?.trim() === i);
		return a && f(this.#n)(a), a;
	}
	resetTypeahead() {
		this.#t.current = "";
	}
	get search() {
		return this.#t.current;
	}
}, q = [ie, " "], we = [
	ce,
	ae,
	le
], J = [
	oe,
	se,
	"End"
], Te = [...we, ...J];
[...q], [...q];
function Y(e) {
	return e.pointerType === "mouse";
}
function Ee(e, { select: t = !1 } = {}) {
	if (!e || !e.focus) return;
	let n = T(e);
	if (n.activeElement === e) return;
	let r = n.activeElement;
	e.focus({ preventScroll: !0 }), e !== r && M(e) && t && e.select();
}
function De(e, { select: t = !1 } = {}, n) {
	let r = n();
	for (let i of e) if (Ee(i, { select: t }), n() !== r) return !0;
}
var X = x(!1), Oe = class e {
	static _refs = 0;
	static _cleanup;
	constructor() {
		y(() => (e._refs === 0 && (e._cleanup = u(() => {
			let e = [], t = (e) => {
				C(X, !1);
			};
			return e.push(v(document, "pointerdown", t, { capture: !0 }), v(document, "keydown", (e) => {
				C(X, !0);
			}, { capture: !0 })), y(() => {
				if (f(X)) return v(document, "pointermove", t, { capture: !0 });
			}), O(...e);
		})), e._refs++, () => {
			e._refs--, e._refs === 0 && (C(X, !1), e._cleanup?.());
		}));
	}
	get current() {
		return f(X);
	}
	set current(e) {
		C(X, e, !0);
	}
};
function Z() {
	return {
		getShadowRoot: !0,
		displayCheck: typeof ResizeObserver == "function" && ResizeObserver.toString().includes("[native code]") ? "full" : "none"
	};
}
function ke(e, t) {
	if (!U(e, Z())) return Ae(e, t);
	let n = T(e), r = fe(n.body, Z());
	t === "prev" && r.reverse();
	let i = r.indexOf(e);
	return i === -1 ? n.body : r.slice(i + 1)[0];
}
function Ae(e, t) {
	let n = T(e);
	if (!ue(e, Z())) return n.body;
	let r = de(n.body, Z());
	t === "prev" && r.reverse();
	let i = r.indexOf(e);
	return i === -1 ? n.body : r.slice(i + 1).find((e) => U(e, Z())) ?? n.body;
}
var Q = new D("Menu.Root"), $ = new D("Menu.Root | Menu.Sub"), je = new D("Menu.Content");
new D("Menu.Group | Menu.RadioGroup"), new D("Menu.RadioGroup"), new D("Menu.CheckboxGroup");
var Me = new ve("bitsmenuopen", {
	bubbles: !1,
	cancelable: !0
}), Ne = ee({
	component: "menu",
	parts: [
		"trigger",
		"content",
		"sub-trigger",
		"item",
		"group",
		"group-heading",
		"checkbox-group",
		"checkbox-item",
		"radio-group",
		"radio-item",
		"separator",
		"sub-content",
		"arrow"
	]
}), Pe = class {
	#e;
	#t = null;
	#n = null;
	#r = !1;
	#i = null;
	#a = null;
	#o = null;
	#s = null;
	constructor(e) {
		this.#e = e, F([
			e.triggerNode,
			e.contentNode,
			e.enabled
		], ([e, t, n]) => {
			if (this.#_(), !e || !t || !n) return;
			let r = (e) => {
				Y(e) && (this.#s = {
					x: e.clientX,
					y: e.clientY
				}, this.#r || this.#d(e, "content"));
			}, i = (e) => {
				Y(e) && this.#f(e, "content");
			}, a = (e) => {
				Y(e) && (this.#r || this.#d(e, "trigger"));
			}, o = (e) => {
				if (Y(e)) {
					if (P(e.relatedTarget)) {
						let n = this.#e.subContentSelector(), r = e.relatedTarget.closest(n);
						if (r && r !== t && r.id && t.querySelector(`[aria-controls="${r.id}"]`)) return;
					}
					this.#f(e, "trigger");
				}
			}, s = (e) => {
				Y(e) && this.#m();
			}, c = (e) => {
				Y(e) && this.#m();
			};
			return e.addEventListener("pointermove", r), e.addEventListener("pointerleave", i), e.addEventListener("pointerenter", s), t.addEventListener("pointermove", a), t.addEventListener("pointerleave", o), t.addEventListener("pointerenter", c), () => {
				e.removeEventListener("pointermove", r), e.removeEventListener("pointerleave", i), e.removeEventListener("pointerenter", s), t.removeEventListener("pointermove", a), t.removeEventListener("pointerleave", o), t.removeEventListener("pointerenter", c), this.#_();
			};
		}), re(() => {
			this.#_();
		});
	}
	#c() {
		let e = this.#e.parentContentNode();
		return e ? e.getBoundingClientRect() : this.#e.triggerNode()?.getBoundingClientRect() ?? null;
	}
	#l(e, t) {
		let n = this.#e.triggerNode(), r = this.#e.contentNode();
		if (!n || !r) return null;
		let i = n.getBoundingClientRect(), a = r.getBoundingClientRect(), o = Re(i, a), s, c, l;
		return t === "content" ? (s = this.#r ? this.#a ?? e : e, c = a) : (s = this.#s ?? e, c = this.#c() ?? i, l = a), this.#a = s, {
			corridor: ze(i, a, o),
			intent: Be(s, c, o, t, l),
			targetRect: c,
			side: o
		};
	}
	#u(e, t, n) {
		return Fe(e, t) || Fe(e, n);
	}
	#d(e, t) {
		let n = {
			x: e.clientX,
			y: e.clientY
		};
		this.#l(n, t) && (this.#i = t, this.#o = n);
	}
	#f(e, t) {
		if (!this.#e.enabled()) return;
		let n = this.#e.triggerNode(), r = this.#e.contentNode();
		if (!n || !r) return;
		let i = e.relatedTarget;
		if (P(i) && (t === "content" && r.contains(i) || t === "trigger" && n.contains(i))) return;
		let a = {
			x: e.clientX,
			y: e.clientY
		}, o = this.#l(a, t);
		o && (!Ie(a, o.targetRect) && !this.#u(a, o.corridor, o.intent) ? this.#w() : (this.#r = !0, this.#i = t, this.#o = a, this.#e.setIsPointerInTransit(!0), this.#b(), this.#S()));
	}
	#p = null;
	#m() {
		if (!this.#r) return;
		let e = this.#i === "trigger";
		this.#x(), this.#C(), this.#r = !1, this.#w(), e ? (this.#h(), this.#p = setTimeout(() => {
			this.#p = null, this.#e.setIsPointerInTransit(!1);
		}, 100)) : this.#e.setIsPointerInTransit(!1);
	}
	#h() {
		this.#p !== null && (clearTimeout(this.#p), this.#p = null);
	}
	#g() {
		let e = this.#o;
		this.#x(), this.#C(), this.#h(), this.#r = !1, this.#e.setIsPointerInTransit(!1), this.#w(), this.#e.onIntentExit(e);
	}
	#_() {
		this.#x(), this.#C(), this.#h(), this.#r && this.#e.setIsPointerInTransit(!1), this.#r = !1, this.#i = null, this.#a = null, this.#o = null, this.#s = null;
	}
	#v(e) {
		let t = this.#e.contentNode();
		if (!t) return !1;
		let n = t.ownerDocument.elementFromPoint(e.x, e.y);
		if (!n) return !1;
		let r = this.#e.subContentSelector(), i = n.closest(r);
		return !i || i === t ? !1 : i.id ? !!t.querySelector(`[aria-controls="${i.id}"]`) : !1;
	}
	#y = (e) => {
		if (!this.#r || !this.#i || !Y(e)) return;
		let t = this.#e.triggerNode(), n = this.#e.contentNode();
		if (!t || !n) {
			this.#g();
			return;
		}
		this.#C();
		let r = {
			x: e.clientX,
			y: e.clientY
		};
		this.#o = r;
		let i = t.getBoundingClientRect(), a = n.getBoundingClientRect();
		if (this.#i === "content" && Ie(r, a) || this.#i === "trigger" && Le(r, i, 4)) {
			this.#m();
			return;
		}
		if (this.#v(r)) {
			this.#S();
			return;
		}
		let o = this.#l(r, this.#i);
		o && this.#u(r, o.corridor, o.intent) ? this.#S() : this.#g();
	};
	#b() {
		if (this.#t) return;
		let e = T(this.#e.triggerNode() ?? this.#e.contentNode());
		e && (e.addEventListener("pointermove", this.#y, !0), this.#t = () => {
			e.removeEventListener("pointermove", this.#y, !0), this.#t = null;
		});
	}
	#x() {
		this.#t?.();
	}
	#S() {
		this.#C(), this.#n = setTimeout(() => {
			this.#n = null, this.#r && this.#g();
		}, 500);
	}
	#C() {
		this.#n !== null && (clearTimeout(this.#n), this.#n = null);
	}
	#w() {
		this.#i = null, this.#a = null, this.#o = null;
	}
};
function Fe(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function Ie(e, t) {
	return e.x >= t.left && e.x <= t.right && e.y >= t.top && e.y <= t.bottom;
}
function Le(e, t, n) {
	return e.x >= t.left + n && e.x <= t.right - n && e.y >= t.top + n && e.y <= t.bottom - n;
}
function Re(e, t) {
	let n = e.left + e.width / 2, r = e.top + e.height / 2, i = t.left + t.width / 2, a = t.top + t.height / 2, o = i - n, s = a - r;
	return Math.abs(o) > Math.abs(s) ? o > 0 ? "right" : "left" : s > 0 ? "bottom" : "top";
}
function ze(e, t, n) {
	switch (n) {
		case "top": return [
			{
				x: Math.min(e.left, t.left) - 2,
				y: e.top
			},
			{
				x: Math.min(e.left, t.left) - 2,
				y: t.bottom
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: t.bottom
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: e.top
			}
		];
		case "bottom": return [
			{
				x: Math.min(e.left, t.left) - 2,
				y: e.bottom
			},
			{
				x: Math.min(e.left, t.left) - 2,
				y: t.top
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: t.top
			},
			{
				x: Math.max(e.right, t.right) + 2,
				y: e.bottom
			}
		];
		case "left": return [
			{
				x: e.left,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.right,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.right,
				y: Math.max(e.bottom, t.bottom) + 2
			},
			{
				x: e.left,
				y: Math.max(e.bottom, t.bottom) + 2
			}
		];
		case "right": return [
			{
				x: e.right,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.left,
				y: Math.min(e.top, t.top) - 2
			},
			{
				x: t.left,
				y: Math.max(e.bottom, t.bottom) + 2
			},
			{
				x: e.right,
				y: Math.max(e.bottom, t.bottom) + 2
			}
		];
	}
}
function Be(e, t, n, r, i) {
	let a = r === "trigger" ? Ve(n) : n, o = i ? Math.min(t.top, i.top) - 8 : t.top - 8, s = i ? Math.max(t.bottom, i.bottom) + 8 : t.bottom + 8, c = i ? Math.min(t.left, i.left) - 8 : t.left - 8, l = i ? Math.max(t.right, i.right) + 8 : t.right + 8;
	switch (a) {
		case "right": return [
			e,
			{
				x: t.left,
				y: o
			},
			{
				x: t.left,
				y: s
			}
		];
		case "left": return [
			e,
			{
				x: t.right,
				y: o
			},
			{
				x: t.right,
				y: s
			}
		];
		case "bottom": return [
			e,
			{
				x: c,
				y: t.top
			},
			{
				x: l,
				y: t.top
			}
		];
		case "top": return [
			e,
			{
				x: c,
				y: t.bottom
			},
			{
				x: l,
				y: t.bottom
			}
		];
	}
}
function Ve(e) {
	switch (e) {
		case "top": return "bottom";
		case "bottom": return "top";
		case "left": return "right";
		case "right": return "left";
	}
}
var He = class e {
	static create(t) {
		let n = new e(t);
		return Q.set(n);
	}
	opts;
	isUsingKeyboard = new Oe();
	#e = x(!1);
	get ignoreCloseAutoFocus() {
		return f(this.#e);
	}
	set ignoreCloseAutoFocus(e) {
		C(this.#e, e, !0);
	}
	#t = x(!1);
	get isPointerInTransit() {
		return f(this.#t);
	}
	set isPointerInTransit(e) {
		C(this.#t, e, !0);
	}
	constructor(e) {
		this.opts = e;
	}
	getBitsAttr = (e) => Ne.getAttr(e, this.opts.variant.current);
}, Ue = class e {
	static create(t, n) {
		return $.set(new e(t, n, null));
	}
	opts;
	root;
	parentMenu;
	#e = x(A(() => ""));
	get contentId() {
		return f(this.#e);
	}
	set contentId(e) {
		C(this.#e, e);
	}
	#t = x(null);
	get contentNode() {
		return f(this.#t);
	}
	set contentNode(e) {
		C(this.#t, e, !0);
	}
	contentPresence;
	#n = x(null);
	get triggerNode() {
		return f(this.#n);
	}
	set triggerNode(e) {
		C(this.#n, e, !0);
	}
	constructor(e, t, n) {
		this.opts = e, this.root = t, this.parentMenu = n, this.contentPresence = new pe({
			ref: A(() => this.contentNode),
			open: this.opts.open,
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			},
			shouldSkipExitAnimation: () => this.root.opts.variant.current !== "menubar" || this.parentMenu !== null ? !1 : this.root.opts.shouldSkipExitAnimation?.() ?? !1
		}), n && F(() => n.opts.open.current, () => {
			n.opts.open.current || (this.opts.open.current = !1);
		});
	}
	toggleOpen() {
		this.opts.open.current = !this.opts.open.current;
	}
	onOpen() {
		this.opts.open.current = !0;
	}
	onClose() {
		this.opts.open.current = !1;
	}
}, We = class e {
	static create(t) {
		return je.set(new e(t, $.get()));
	}
	opts;
	parentMenu;
	rovingFocusGroup;
	domContext;
	attachment;
	#e = x("");
	get search() {
		return f(this.#e);
	}
	set search(e) {
		C(this.#e, e, !0);
	}
	#t = 0;
	#n;
	#r = x(!1);
	get mounted() {
		return f(this.#r);
	}
	set mounted(e) {
		C(this.#r, e, !0);
	}
	pressedItem = null;
	#i;
	constructor(e, t) {
		this.opts = e, this.parentMenu = t, this.domContext = new te(e.ref), this.attachment = w(this.opts.ref, (e) => {
			this.parentMenu.contentNode !== e && (this.parentMenu.contentNode = e);
		}), t.contentId = e.id, this.#i = e.isSub ?? !1, this.onkeydown = this.onkeydown.bind(this), this.onblur = this.onblur.bind(this), this.onfocus = this.onfocus.bind(this), this.handleInteractOutside = this.handleInteractOutside.bind(this), new Pe({
			contentNode: () => this.parentMenu.contentNode,
			triggerNode: () => this.parentMenu.triggerNode,
			parentContentNode: () => this.parentMenu.parentMenu?.contentNode ?? null,
			subContentSelector: () => `[${this.parentMenu.root.getBitsAttr("sub-content")}]`,
			enabled: () => this.parentMenu.opts.open.current && !!this.parentMenu.triggerNode?.hasAttribute(this.parentMenu.root.getBitsAttr("sub-trigger")),
			onIntentExit: (e) => {
				this.parentMenu.opts.open.current = !1, this.#s(e);
			},
			setIsPointerInTransit: (e) => {
				this.parentMenu.root.isPointerInTransit = e;
			}
		}), this.#n = new Ce({
			getActiveElement: () => this.domContext.getActiveElement(),
			getWindow: () => this.domContext.getWindow()
		}).handleTypeaheadSearch, this.rovingFocusGroup = new ne({
			rootNode: A(() => this.parentMenu.contentNode),
			candidateAttr: this.parentMenu.root.getBitsAttr("item"),
			loop: this.opts.loop,
			orientation: A(() => "vertical")
		}), F(() => this.parentMenu.contentNode, (e) => e ? Me.listen(e, () => {
			V(() => {
				this.parentMenu.root.isUsingKeyboard.current && this.rovingFocusGroup.focusFirstCandidate();
			});
		}) : void 0), y(() => {
			this.parentMenu.opts.open.current || (this.domContext.getWindow().clearTimeout(this.#t), this.clearPressedItem());
		});
	}
	#a() {
		let e = this.parentMenu.contentNode;
		return e ? Array.from(e.querySelectorAll(`[${this.parentMenu.root.getBitsAttr("item")}]:not([data-disabled])`)) : [];
	}
	#o() {
		return this.parentMenu.root.isPointerInTransit;
	}
	#s(e) {
		if (!e) return;
		let t = this.parentMenu.parentMenu?.contentNode;
		if (!t) return;
		let n = this.domContext.getDocument().elementFromPoint(e.x, e.y);
		if (!P(n)) return;
		let r = n.closest(`[${this.parentMenu.root.getBitsAttr("sub-trigger")}]`);
		r && t.contains(r) && r !== this.parentMenu.triggerNode && r.dispatchEvent(new PointerEvent("pointermove", {
			bubbles: !0,
			cancelable: !0,
			pointerType: "mouse",
			clientX: e.x,
			clientY: e.y
		}));
	}
	onCloseAutoFocus = (e) => {
		this.opts.onCloseAutoFocus.current?.(e), !(e.defaultPrevented || this.#i) && (this.parentMenu.root.ignoreCloseAutoFocus ? e.preventDefault() : this.parentMenu.triggerNode && U(this.parentMenu.triggerNode) && (e.preventDefault(), this.parentMenu.triggerNode.focus()));
	};
	handleTabKeyDown(e) {
		let t = this.parentMenu;
		for (; t.parentMenu !== null;) t = t.parentMenu;
		if (!t.triggerNode) return;
		e.preventDefault();
		let n = ke(t.triggerNode, e.shiftKey ? "prev" : "next");
		n ? (this.parentMenu.root.ignoreCloseAutoFocus = !0, t.onClose(), V(() => {
			n.focus(), V(() => {
				this.parentMenu.root.ignoreCloseAutoFocus = !1;
			});
		})) : this.domContext.getDocument().body.focus();
	}
	onkeydown(e) {
		if (e.defaultPrevented) return;
		if (e.key === "Tab") {
			this.handleTabKeyDown(e);
			return;
		}
		let t = e.target, n = e.currentTarget;
		if (!R(t) || !R(n)) return;
		let r = t.closest(`[${this.parentMenu.root.getBitsAttr("content")}]`)?.id === this.parentMenu.contentId.current, i = e.ctrlKey || e.altKey || e.metaKey, a = e.key.length === 1;
		if (this.rovingFocusGroup.handleKeydown(t, e) || e.code === "Space") return;
		let o = this.#a();
		r && !i && a && this.#n(e.key, o), e.target?.id === this.parentMenu.contentId.current && Te.includes(e.key) && (e.preventDefault(), J.includes(e.key) && o.reverse(), De(o, { select: !1 }, () => this.domContext.getActiveElement()));
	}
	onblur(e) {
		P(e.currentTarget) && P(e.target) && (e.currentTarget.contains?.(e.target) || (this.domContext.getWindow().clearTimeout(this.#t), this.search = ""));
	}
	onfocus(e) {
		this.parentMenu.root.isUsingKeyboard.current && V(() => this.rovingFocusGroup.focusFirstCandidate());
	}
	onItemEnter() {
		return this.#o();
	}
	onItemLeave(e) {
		e.currentTarget.hasAttribute(this.parentMenu.root.getBitsAttr("sub-trigger")) || this.#o() || this.parentMenu.root.isUsingKeyboard.current || (this.parentMenu.contentNode?.focus({ preventScroll: !0 }), this.rovingFocusGroup.setCurrentTabStopId(""));
	}
	onTriggerLeave() {
		return !!this.#o();
	}
	handleInteractOutside(e) {
		if (!j(e.target)) return;
		let t = this.parentMenu.triggerNode?.id;
		e.target.id === t || e.target.closest(`#${t}`) ? e.preventDefault() : (this.parentMenu.root.ignoreCloseAutoFocus = !0, V(() => {
			this.parentMenu.root.ignoreCloseAutoFocus = !1;
		}));
	}
	clearPressedItem = () => {
		this.pressedItem = null;
	};
	get shouldRender() {
		return this.parentMenu.contentPresence.shouldRender;
	}
	#c = b(() => ({ open: this.parentMenu.opts.open.current }));
	get snippetProps() {
		return f(this.#c);
	}
	set snippetProps(e) {
		C(this.#c, e);
	}
	#l = b(() => ({
		id: this.opts.id.current,
		role: "menu",
		"aria-orientation": "vertical",
		[this.parentMenu.root.getBitsAttr("content")]: "",
		"data-state": B(this.parentMenu.opts.open.current),
		...k(this.parentMenu.contentPresence.transitionStatus),
		onkeydown: this.onkeydown,
		onblur: this.onblur,
		onfocus: this.onfocus,
		onpointerdowncapture: this.clearPressedItem,
		dir: this.parentMenu.root.opts.dir.current,
		style: {
			pointerEvents: "auto",
			contain: "layout style"
		},
		...this.attachment
	}));
	get props() {
		return f(this.#l);
	}
	set props(e) {
		C(this.#l, e);
	}
	popperProps = { onCloseAutoFocus: (e) => this.onCloseAutoFocus(e) };
}, Ge = class {
	opts;
	content;
	attachment;
	#e = x(!1);
	constructor(e, t) {
		this.opts = e, this.content = t, this.attachment = w(this.opts.ref), this.onpointermove = this.onpointermove.bind(this), this.onpointerleave = this.onpointerleave.bind(this), this.onfocus = this.onfocus.bind(this), this.onblur = this.onblur.bind(this);
	}
	onpointermove(e) {
		if (!e.defaultPrevented && Y(e)) {
			if (this.opts.disabled.current) this.content.onItemLeave(e);
			else {
				if (this.content.onItemEnter()) return;
				let t = e.currentTarget;
				if (!R(t)) return;
				t.focus({ preventScroll: !0 });
			}
		}
	}
	onpointerleave(e) {
		e.defaultPrevented || Y(e) && this.content.onItemLeave(e);
	}
	onfocus(e) {
		V(() => {
			e.defaultPrevented || this.opts.disabled.current || C(this.#e, !0);
		});
	}
	onblur(e) {
		V(() => {
			e.defaultPrevented || C(this.#e, !1);
		});
	}
	#t = b(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		role: "menuitem",
		"aria-disabled": N(this.opts.disabled.current),
		"data-disabled": I(this.opts.disabled.current),
		"data-highlighted": f(this.#e) ? "" : void 0,
		[this.content.parentMenu.root.getBitsAttr("item")]: "",
		onpointermove: this.onpointermove,
		onpointerleave: this.onpointerleave,
		onfocus: this.onfocus,
		onblur: this.onblur,
		...this.attachment
	}));
	get props() {
		return f(this.#t);
	}
	set props(e) {
		C(this.#t, e);
	}
}, Ke = class e {
	static create(t) {
		let n = new Ge(t, je.get());
		return new e(t, n);
	}
	opts;
	item;
	root;
	constructor(e, t) {
		this.opts = e, this.item = t, this.root = t.content.parentMenu.root, this.onkeydown = this.onkeydown.bind(this), this.onclick = this.onclick.bind(this), this.onpointerdown = this.onpointerdown.bind(this), this.onpointerup = this.onpointerup.bind(this);
	}
	#e() {
		if (this.item.opts.disabled.current) return;
		let e = new CustomEvent("menuitemselect", {
			bubbles: !0,
			cancelable: !0
		});
		this.opts.onSelect.current(e), e.defaultPrevented ? this.item.content.parentMenu.root.isUsingKeyboard.current = !1 : this.opts.closeOnSelect.current && this.item.content.parentMenu.root.opts.onClose();
	}
	onkeydown(e) {
		let t = this.item.content.search !== "";
		if (!(this.item.opts.disabled.current || t && e.key === " ") && q.includes(e.key)) {
			if (!R(e.currentTarget)) return;
			e.currentTarget.click(), e.preventDefault();
		}
	}
	onclick(e) {
		this.item.opts.disabled.current || this.#e();
	}
	onpointerup(e) {
		let t = this.item.content, n = t.pressedItem;
		if (t.pressedItem = null, e.defaultPrevented || n?.item === this) return;
		let r = n && Math.hypot(e.clientX - n.x, e.clientY - n.y) < 4 ? n.item.item.opts.ref.current : e.currentTarget;
		R(r) && r.click();
	}
	onpointerdown(e) {
		this.item.content.pressedItem = {
			item: this,
			x: e.clientX,
			y: e.clientY
		};
	}
	#t = b(() => E(this.item.props, {
		onclick: this.onclick,
		onpointerdown: this.onpointerdown,
		onpointerup: this.onpointerup,
		onkeydown: this.onkeydown
	}));
	get props() {
		return f(this.#t);
	}
	set props(e) {
		C(this.#t, e);
	}
}, qe = class e {
	static create(t) {
		return new e(t, Q.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = w(this.opts.ref);
	}
	#e = b(() => ({
		id: this.opts.id.current,
		role: "separator",
		[this.root.getBitsAttr("separator")]: "",
		...this.attachment
	}));
	get props() {
		return f(this.#e);
	}
	set props(e) {
		C(this.#e, e);
	}
}, Je = class e {
	static create(t) {
		return new e(t, $.get());
	}
	opts;
	parentMenu;
	attachment;
	constructor(e, t) {
		this.opts = e, this.parentMenu = t, this.attachment = w(this.opts.ref, (e) => this.parentMenu.triggerNode = e);
	}
	onclick = (e) => {
		this.opts.disabled.current || e.detail !== 0 || (this.parentMenu.toggleOpen(), e.preventDefault());
	};
	onpointerdown = (e) => {
		if (!(this.opts.disabled.current || L(this.opts.ref.current))) {
			if (e.pointerType === "touch") return e.preventDefault();
			e.button === 0 && e.ctrlKey === !1 && (this.parentMenu.toggleOpen(), this.parentMenu.opts.open.current || e.preventDefault());
		}
	};
	onpointerup = (e) => {
		this.opts.disabled.current || L(this.opts.ref.current) || e.pointerType === "touch" && (e.preventDefault(), this.parentMenu.toggleOpen());
	};
	onkeydown = (e) => {
		this.opts.disabled.current || (e.key === " " || e.key === "Enter" ? (this.parentMenu.toggleOpen(), e.preventDefault()) : e.key === "ArrowDown" && (this.parentMenu.onOpen(), e.preventDefault()));
	};
	#e = b(() => {
		if (this.parentMenu.opts.open.current && this.parentMenu.contentId.current) return this.parentMenu.contentId.current;
	});
	#t = b(() => ({
		id: this.opts.id.current,
		disabled: this.opts.disabled.current,
		"aria-haspopup": "menu",
		"aria-expanded": N(this.parentMenu.opts.open.current),
		"aria-controls": f(this.#e),
		"data-disabled": I(this.opts.disabled.current),
		"data-state": B(this.parentMenu.opts.open.current),
		[this.parentMenu.root.getBitsAttr("trigger")]: "",
		onclick: this.onclick,
		onpointerdown: this.onpointerdown,
		onpointerup: this.onpointerup,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return f(this.#t);
	}
	set props(e) {
		C(this.#t, e);
	}
}, Ye = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"ref",
	"id",
	"disabled",
	"onSelect",
	"closeOnSelect"
]), Xe = r("<div><!></div>");
function Ze(r, c) {
	let l = s();
	e(c, !0);
	let u = _(c, "ref", 15, null), v = _(c, "id", 19, () => z(l)), y = _(c, "disabled", 3, !1), x = _(c, "onSelect", 3, H), C = _(c, "closeOnSelect", 3, !0), w = d(c, Ye), T = Ke.create({
		id: A(() => v()),
		disabled: A(() => y()),
		onSelect: A(() => x()),
		ref: A(() => u(), (e) => u(e)),
		closeOnSelect: A(() => C())
	}), D = b(() => E(w, T.props));
	var O = g(), k = m(O), j = (e) => {
		var n = g(), r = m(n);
		t(r, () => c.child, () => ({ props: f(D) })), i(e, n);
	}, M = (e) => {
		var r = Xe();
		S(r, () => ({ ...f(D) }));
		var o = h(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(k, (e) => {
		c.child ? e(j) : e(M, -1);
	}), i(r, O), p();
}
var Qe = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children"
]), $e = r("<div><!></div>");
function et(r, c) {
	let l = s();
	e(c, !0);
	let u = _(c, "ref", 15, null), v = _(c, "id", 19, () => z(l)), y = d(c, Qe), x = qe.create({
		id: A(() => v()),
		ref: A(() => u(), (e) => u(e))
	}), C = b(() => E(y, x.props));
	var w = g(), T = m(w), D = (e) => {
		var n = g(), r = m(n);
		t(r, () => c.child, () => ({ props: f(C) })), i(e, n);
	}, O = (e) => {
		var r = $e();
		S(r, () => ({ ...f(C) }));
		var o = h(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(T, (e) => {
		c.child ? e(D) : e(O, -1);
	}), i(r, w), p();
}
function tt(n, r) {
	e(r, !0);
	let o = _(r, "open", 15, !1), s = _(r, "dir", 3, "ltr"), c = _(r, "onOpenChange", 3, H), l = _(r, "onOpenChangeComplete", 3, H), u = _(r, "_internal_variant", 3, "dropdown-menu"), d = _(r, "_internal_should_skip_exit_animation", 3, void 0), f = He.create({
		variant: A(() => u()),
		dir: A(() => s()),
		onClose: () => {
			o(!1), c()(!1);
		},
		shouldSkipExitAnimation: () => d()?.() ?? !1
	});
	Ue.create({
		open: A(() => o(), (e) => {
			o(e), c()(e);
		}),
		onOpenChangeComplete: A(() => l())
	}, f), me(n, {
		children: (e, n) => {
			var o = g(), s = m(o);
			t(s, () => r.children ?? a), i(e, o);
		},
		$$slots: { default: !0 }
	}), p();
}
var nt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"child",
	"children",
	"ref",
	"loop",
	"onInteractOutside",
	"onEscapeKeydown",
	"onCloseAutoFocus",
	"forceMount",
	"trapFocus",
	"style"
]), rt = r("<div><div><!></div></div>");
function it(r, c) {
	let u = s();
	e(c, !0);
	let v = _(c, "id", 19, () => z(u)), y = _(c, "ref", 15, null), x = _(c, "loop", 3, !0), C = _(c, "onInteractOutside", 3, H), w = _(c, "onEscapeKeydown", 3, H), T = _(c, "onCloseAutoFocus", 3, H), D = _(c, "forceMount", 3, !1), O = _(c, "trapFocus", 3, !1), k = d(c, nt), j = We.create({
		id: A(() => v()),
		loop: A(() => x()),
		ref: A(() => y(), (e) => y(e)),
		onCloseAutoFocus: A(() => T())
	}), M = b(() => E(k, j.props));
	function N(e) {
		if (j.handleInteractOutside(e), !e.defaultPrevented && (C()(e), !e.defaultPrevented)) {
			if (e.target && e.target instanceof Element) {
				let t = `[${j.parentMenu.root.getBitsAttr("sub-content")}]`;
				if (e.target.closest(t)) return;
			}
			j.parentMenu.onClose();
		}
	}
	function P(e) {
		w()(e), !e.defaultPrevented && j.parentMenu.onClose();
	}
	var F = g(), I = m(F), L = (e) => {
		he(e, l(() => f(M), () => j.popperProps, {
			get ref() {
				return j.opts.ref;
			},
			get enabled() {
				return j.parentMenu.opts.open.current;
			},
			onInteractOutside: N,
			onEscapeKeydown: P,
			get trapFocus() {
				return O();
			},
			get loop() {
				return x();
			},
			forceMount: !0,
			get id() {
				return v();
			},
			get shouldRender() {
				return j.shouldRender;
			},
			popper: (e, r) => {
				let s = () => (r?.()).props, l = () => (r?.()).wrapperProps, u = b(() => E(s(), { style: W("dropdown-menu") }, { style: c.style }));
				var d = g(), p = m(d), _ = (e) => {
					var n = g(), r = m(n);
					{
						let e = b(() => ({
							props: f(u),
							wrapperProps: l(),
							...j.snippetProps
						}));
						t(r, () => c.child, () => f(e));
					}
					i(e, n);
				}, v = (e) => {
					var r = rt();
					S(r, () => ({ ...l() }));
					var o = h(r);
					S(o, () => ({ ...f(u) }));
					var s = h(o);
					t(s, () => c.children ?? a), n(o), n(r), i(e, r);
				};
				o(p, (e) => {
					c.child ? e(_) : e(v, -1);
				}), i(e, d);
			},
			$$slots: { popper: !0 }
		}));
	}, R = (e) => {
		ge(e, l(() => f(M), () => j.popperProps, {
			get ref() {
				return j.opts.ref;
			},
			get open() {
				return j.parentMenu.opts.open.current;
			},
			onInteractOutside: N,
			onEscapeKeydown: P,
			get trapFocus() {
				return O();
			},
			get loop() {
				return x();
			},
			forceMount: !1,
			get id() {
				return v();
			},
			get shouldRender() {
				return j.shouldRender;
			},
			popper: (e, r) => {
				let s = () => (r?.()).props, l = () => (r?.()).wrapperProps, u = b(() => E(s(), { style: W("dropdown-menu") }, { style: c.style }));
				var d = g(), p = m(d), _ = (e) => {
					var n = g(), r = m(n);
					{
						let e = b(() => ({
							props: f(u),
							wrapperProps: l(),
							...j.snippetProps
						}));
						t(r, () => c.child, () => f(e));
					}
					i(e, n);
				}, v = (e) => {
					var r = rt();
					S(r, () => ({ ...l() }));
					var o = h(r);
					S(o, () => ({ ...f(u) }));
					var s = h(o);
					t(s, () => c.children ?? a), n(o), n(r), i(e, r);
				};
				o(p, (e) => {
					c.child ? e(_) : e(v, -1);
				}), i(e, d);
			},
			$$slots: { popper: !0 }
		}));
	};
	o(I, (e) => {
		D() ? e(L) : D() || e(R, 1);
	}), i(r, F), p();
}
var at = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"disabled",
	"type"
]), ot = r("<button><!></button>");
function st(r, c) {
	let l = s();
	e(c, !0);
	let u = _(c, "id", 19, () => z(l)), v = _(c, "ref", 15, null), y = _(c, "disabled", 3, !1), x = _(c, "type", 3, "button"), C = d(c, at), w = Je.create({
		id: A(() => u()),
		disabled: A(() => y() ?? !1),
		ref: A(() => v(), (e) => v(e))
	}), T = b(() => E(C, w.props, { type: x() }));
	_e(r, {
		get id() {
			return u();
		},
		get ref() {
			return w.opts.ref;
		},
		children: (e, r) => {
			var s = g(), l = m(s), u = (e) => {
				var n = g(), r = m(n);
				t(r, () => c.child, () => ({ props: f(T) })), i(e, n);
			}, d = (e) => {
				var r = ot();
				S(r, () => ({ ...f(T) }));
				var o = h(r);
				t(o, () => c.children ?? a), n(r), i(e, r);
			};
			o(l, (e) => {
				c.child ? e(u) : e(d, -1);
			}), i(e, s);
		},
		$$slots: { default: !0 }
	}), p();
}
export { Ze as a, et as i, it as n, ye as o, tt as r, be as s, st as t };

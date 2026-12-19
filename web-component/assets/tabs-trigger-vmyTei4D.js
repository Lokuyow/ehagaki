import { At as e, I as t, It as n, J as r, K as i, Lt as a, V as o, X as s, _t as c, i as l, it as u, kt as d, mt as f, pt as p, q as m, r as h, ut as g, wt as _, xt as v, y, yt as b } from "./index-client-BT0G1IZp.js";
import { C as x, I as S, N as C, P as w, U as T, _ as E, h as D, j as O, m as k, t as A, v as j } from "./create-id-CKC7oW-9.js";
import { t as M } from "./roving-focus-group-8piFpN8y.js";
import { i as N } from "./use-id-C44D_NPk.js";
var P = j({
	component: "tabs",
	parts: [
		"root",
		"list",
		"trigger",
		"content"
	]
}), F = new C("Tabs.Root"), I = class e {
	static create(t) {
		return F.set(new e(t));
	}
	opts;
	attachment;
	rovingFocusGroup;
	#e = v(c([]));
	get triggerIds() {
		return u(this.#e);
	}
	set triggerIds(e) {
		b(this.#e, e, !0);
	}
	valueToTriggerId = new w();
	valueToContentId = new w();
	constructor(e) {
		this.opts = e, this.attachment = x(e.ref), this.rovingFocusGroup = new M({
			candidateAttr: P.trigger,
			rootAttr: P.root,
			rootNode: this.opts.ref,
			loop: this.opts.loop,
			orientation: this.opts.orientation
		});
	}
	registerTrigger(e, t) {
		return this.triggerIds.push(e), this.valueToTriggerId.set(t, e), () => {
			this.triggerIds = this.triggerIds.filter((t) => t !== e), this.valueToTriggerId.delete(t);
		};
	}
	registerContent(e, t) {
		return this.valueToContentId.set(t, e), () => {
			this.valueToContentId.delete(t);
		};
	}
	setValue(e) {
		this.opts.value.current = e;
	}
	#t = _(() => ({
		id: this.opts.id.current,
		"data-orientation": this.opts.orientation.current,
		[P.root]: "",
		...this.attachment
	}));
	get props() {
		return u(this.#t);
	}
	set props(e) {
		b(this.#t, e);
	}
}, L = class e {
	static create(t) {
		return new e(t, F.get());
	}
	opts;
	root;
	attachment;
	#e = _(() => this.root.opts.disabled.current);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref);
	}
	#t = _(() => ({
		id: this.opts.id.current,
		role: "tablist",
		"aria-orientation": this.root.opts.orientation.current,
		"data-orientation": this.root.opts.orientation.current,
		[P.list]: "",
		"data-disabled": k(u(this.#e)),
		...this.attachment
	}));
	get props() {
		return u(this.#t);
	}
	set props(e) {
		b(this.#t, e);
	}
}, R = class e {
	static create(t) {
		return new e(t, F.get());
	}
	opts;
	root;
	attachment;
	#e = v(0);
	#t = _(() => this.root.opts.value.current === this.opts.value.current);
	#n = _(() => this.opts.disabled.current || this.root.opts.disabled.current);
	#r = _(() => this.root.valueToContentId.get(this.opts.value.current));
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref), O([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerTrigger(e, t)), g(() => {
			this.root.triggerIds.length, u(this.#t) || !this.root.opts.value.current ? b(this.#e, 0) : b(this.#e, -1);
		}), this.onfocus = this.onfocus.bind(this), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	#i() {
		this.root.opts.value.current !== this.opts.value.current && this.root.setValue(this.opts.value.current);
	}
	onfocus(e) {
		this.root.opts.activationMode.current !== "automatic" || u(this.#n) || this.#i();
	}
	onclick(e) {
		u(this.#n) || this.#i();
	}
	onkeydown(e) {
		u(this.#n) || (e.key === " " || e.key === "Enter" ? (e.preventDefault(), this.#i()) : this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e));
	}
	#a = _(() => ({
		id: this.opts.id.current,
		role: "tab",
		"data-state": B(u(this.#t)),
		"data-value": this.opts.value.current,
		"data-orientation": this.root.opts.orientation.current,
		"data-disabled": k(u(this.#n)),
		"aria-selected": D(u(this.#t)),
		"aria-controls": u(this.#r),
		[P.trigger]: "",
		disabled: E(u(this.#n)),
		tabindex: u(this.#e),
		onclick: this.onclick,
		onfocus: this.onfocus,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return u(this.#a);
	}
	set props(e) {
		b(this.#a, e);
	}
}, z = class e {
	static create(t) {
		return new e(t, F.get());
	}
	opts;
	root;
	attachment;
	#e = _(() => this.root.opts.value.current === this.opts.value.current);
	#t = _(() => this.root.valueToTriggerId.get(this.opts.value.current));
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref), O([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerContent(e, t));
	}
	#n = _(() => ({
		id: this.opts.id.current,
		role: "tabpanel",
		hidden: E(!u(this.#e)),
		tabindex: this.opts.tabindex.current,
		"data-value": this.opts.value.current,
		"data-state": B(u(this.#e)),
		"aria-labelledby": u(this.#t),
		"data-orientation": this.root.opts.orientation.current,
		[P.content]: "",
		...this.attachment
	}));
	get props() {
		return u(this.#n);
	}
	set props(e) {
		b(this.#n, e);
	}
};
function B(e) {
	return e ? "active" : "inactive";
}
var V = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"value",
	"onValueChange",
	"orientation",
	"loop",
	"activationMode",
	"disabled",
	"children",
	"child"
]), H = r("<div><!></div>");
function U(r, c) {
	let g = s();
	e(c, !0);
	let v = h(c, "id", 19, () => A(g)), b = h(c, "ref", 15, null), x = h(c, "value", 15, ""), C = h(c, "onValueChange", 3, N), w = h(c, "orientation", 3, "horizontal"), E = h(c, "loop", 3, !0), D = h(c, "activationMode", 3, "automatic"), O = h(c, "disabled", 3, !1), k = l(c, V), j = I.create({
		id: T(() => v()),
		value: T(() => x(), (e) => {
			x(e), C()(e);
		}),
		orientation: T(() => w()),
		loop: T(() => E()),
		activationMode: T(() => D()),
		disabled: T(() => O()),
		ref: T(() => b(), (e) => b(e))
	}), M = _(() => S(k, j.props));
	var P = m(), F = f(P), L = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(M) })), i(e, n);
	}, R = (e) => {
		var r = H();
		y(r, () => ({ ...u(M) }));
		var o = p(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(F, (e) => {
		c.child ? e(L) : e(R, -1);
	}), i(r, P), d();
}
var W = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"value",
	"tabindex"
]), G = r("<div><!></div>");
function K(r, c) {
	let g = s();
	e(c, !0);
	let v = h(c, "id", 19, () => A(g)), b = h(c, "ref", 15, null), x = h(c, "tabindex", 3, 0), C = l(c, W), w = z.create({
		value: T(() => c.value),
		tabindex: T(() => x() ?? 0),
		id: T(() => v()),
		ref: T(() => b(), (e) => b(e))
	}), E = _(() => S(C, w.props));
	var D = m(), O = f(D), k = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(E) })), i(e, n);
	}, j = (e) => {
		var r = G();
		y(r, () => ({ ...u(E) }));
		var o = p(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(O, (e) => {
		c.child ? e(k) : e(j, -1);
	}), i(r, D), d();
}
var q = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"id",
	"ref"
]), J = r("<div><!></div>");
function Y(r, c) {
	let g = s();
	e(c, !0);
	let v = h(c, "id", 19, () => A(g)), b = h(c, "ref", 15, null), x = l(c, q), C = L.create({
		id: T(() => v()),
		ref: T(() => b(), (e) => b(e))
	}), w = _(() => S(x, C.props));
	var E = m(), D = f(E), O = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(w) })), i(e, n);
	}, k = (e) => {
		var r = J();
		y(r, () => ({ ...u(w) }));
		var o = p(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(D, (e) => {
		c.child ? e(O) : e(k, -1);
	}), i(r, E), d();
}
var X = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"disabled",
	"id",
	"type",
	"value",
	"ref"
]), Z = r("<button><!></button>");
function Q(r, c) {
	let g = s();
	e(c, !0);
	let v = h(c, "disabled", 3, !1), b = h(c, "id", 19, () => A(g)), x = h(c, "type", 3, "button"), C = h(c, "ref", 15, null), w = l(c, X), E = R.create({
		id: T(() => b()),
		disabled: T(() => v() ?? !1),
		value: T(() => c.value),
		ref: T(() => C(), (e) => C(e))
	}), D = _(() => S(w, E.props, { type: x() }));
	var O = m(), k = f(O), j = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(D) })), i(e, n);
	}, M = (e) => {
		var r = Z();
		y(r, () => ({ ...u(D) }));
		var o = p(r);
		t(o, () => c.children ?? a), n(r), i(e, r);
	};
	o(k, (e) => {
		c.child ? e(j) : e(M, -1);
	}), i(r, O), d();
}
export { U as i, Y as n, K as r, Q as t };

import { Ct as e, Dt as t, Ft as n, I as r, J as i, K as a, Ot as o, Pt as s, V as c, X as l, bt as u, ft as d, gt as f, i as p, it as m, pt as h, q as g, r as _, ut as v, vt as y, y as b } from "./index-client-CqCiFHFs.js";
import { C as x, I as S, N as C, P as w, U as T, _ as E, h as D, j as O, m as k, t as A, v as j } from "./create-id-Cd4xXLEB.js";
import { t as M } from "./roving-focus-group-K0uW_FT0.js";
import { i as N } from "./use-id-COFcH4_4.js";
var P = j({
	component: "tabs",
	parts: [
		"root",
		"list",
		"trigger",
		"content"
	]
}), F = new C("Tabs.Root"), I = class t {
	static create(e) {
		return F.set(new t(e));
	}
	opts;
	attachment;
	rovingFocusGroup;
	#e = u(f([]));
	get triggerIds() {
		return m(this.#e);
	}
	set triggerIds(e) {
		y(this.#e, e, !0);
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
	#t = e(() => ({
		id: this.opts.id.current,
		"data-orientation": this.opts.orientation.current,
		[P.root]: "",
		...this.attachment
	}));
	get props() {
		return m(this.#t);
	}
	set props(e) {
		y(this.#t, e);
	}
}, L = class t {
	static create(e) {
		return new t(e, F.get());
	}
	opts;
	root;
	attachment;
	#e = e(() => this.root.opts.disabled.current);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref);
	}
	#t = e(() => ({
		id: this.opts.id.current,
		role: "tablist",
		"aria-orientation": this.root.opts.orientation.current,
		"data-orientation": this.root.opts.orientation.current,
		[P.list]: "",
		"data-disabled": k(m(this.#e)),
		...this.attachment
	}));
	get props() {
		return m(this.#t);
	}
	set props(e) {
		y(this.#t, e);
	}
}, R = class t {
	static create(e) {
		return new t(e, F.get());
	}
	opts;
	root;
	attachment;
	#e = u(0);
	#t = e(() => this.root.opts.value.current === this.opts.value.current);
	#n = e(() => this.opts.disabled.current || this.root.opts.disabled.current);
	#r = e(() => this.root.valueToContentId.get(this.opts.value.current));
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref), O([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerTrigger(e, t)), v(() => {
			this.root.triggerIds.length, m(this.#t) || !this.root.opts.value.current ? y(this.#e, 0) : y(this.#e, -1);
		}), this.onfocus = this.onfocus.bind(this), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	#i() {
		this.root.opts.value.current !== this.opts.value.current && this.root.setValue(this.opts.value.current);
	}
	onfocus(e) {
		this.root.opts.activationMode.current !== "automatic" || m(this.#n) || this.#i();
	}
	onclick(e) {
		m(this.#n) || this.#i();
	}
	onkeydown(e) {
		m(this.#n) || (e.key === " " || e.key === "Enter" ? (e.preventDefault(), this.#i()) : this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e));
	}
	#a = e(() => ({
		id: this.opts.id.current,
		role: "tab",
		"data-state": B(m(this.#t)),
		"data-value": this.opts.value.current,
		"data-orientation": this.root.opts.orientation.current,
		"data-disabled": k(m(this.#n)),
		"aria-selected": D(m(this.#t)),
		"aria-controls": m(this.#r),
		[P.trigger]: "",
		disabled: E(m(this.#n)),
		tabindex: m(this.#e),
		onclick: this.onclick,
		onfocus: this.onfocus,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return m(this.#a);
	}
	set props(e) {
		y(this.#a, e);
	}
}, z = class t {
	static create(e) {
		return new t(e, F.get());
	}
	opts;
	root;
	attachment;
	#e = e(() => this.root.opts.value.current === this.opts.value.current);
	#t = e(() => this.root.valueToTriggerId.get(this.opts.value.current));
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = x(e.ref), O([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerContent(e, t));
	}
	#n = e(() => ({
		id: this.opts.id.current,
		role: "tabpanel",
		hidden: E(!m(this.#e)),
		tabindex: this.opts.tabindex.current,
		"data-value": this.opts.value.current,
		"data-state": B(m(this.#e)),
		"aria-labelledby": m(this.#t),
		"data-orientation": this.root.opts.orientation.current,
		[P.content]: "",
		...this.attachment
	}));
	get props() {
		return m(this.#n);
	}
	set props(e) {
		y(this.#n, e);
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
]), H = i("<div><!></div>");
function U(i, u) {
	let f = l();
	o(u, !0);
	let v = _(u, "id", 19, () => A(f)), y = _(u, "ref", 15, null), x = _(u, "value", 15, ""), C = _(u, "onValueChange", 3, N), w = _(u, "orientation", 3, "horizontal"), E = _(u, "loop", 3, !0), D = _(u, "activationMode", 3, "automatic"), O = _(u, "disabled", 3, !1), k = p(u, V), j = I.create({
		id: T(() => v()),
		value: T(() => x(), (e) => {
			x(e), C()(e);
		}),
		orientation: T(() => w()),
		loop: T(() => E()),
		activationMode: T(() => D()),
		disabled: T(() => O()),
		ref: T(() => y(), (e) => y(e))
	}), M = e(() => S(k, j.props));
	var P = g(), F = h(P), L = (e) => {
		var t = g(), n = h(t);
		r(n, () => u.child, () => ({ props: m(M) })), a(e, t);
	}, R = (e) => {
		var t = H();
		b(t, () => ({ ...m(M) }));
		var i = d(t);
		r(i, () => u.children ?? n), s(t), a(e, t);
	};
	c(F, (e) => {
		u.child ? e(L) : e(R, -1);
	}), a(i, P), t();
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
]), G = i("<div><!></div>");
function K(i, u) {
	let f = l();
	o(u, !0);
	let v = _(u, "id", 19, () => A(f)), y = _(u, "ref", 15, null), x = _(u, "tabindex", 3, 0), C = p(u, W), w = z.create({
		value: T(() => u.value),
		tabindex: T(() => x() ?? 0),
		id: T(() => v()),
		ref: T(() => y(), (e) => y(e))
	}), E = e(() => S(C, w.props));
	var D = g(), O = h(D), k = (e) => {
		var t = g(), n = h(t);
		r(n, () => u.child, () => ({ props: m(E) })), a(e, t);
	}, j = (e) => {
		var t = G();
		b(t, () => ({ ...m(E) }));
		var i = d(t);
		r(i, () => u.children ?? n), s(t), a(e, t);
	};
	c(O, (e) => {
		u.child ? e(k) : e(j, -1);
	}), a(i, D), t();
}
var q = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"id",
	"ref"
]), J = i("<div><!></div>");
function Y(i, u) {
	let f = l();
	o(u, !0);
	let v = _(u, "id", 19, () => A(f)), y = _(u, "ref", 15, null), x = p(u, q), C = L.create({
		id: T(() => v()),
		ref: T(() => y(), (e) => y(e))
	}), w = e(() => S(x, C.props));
	var E = g(), D = h(E), O = (e) => {
		var t = g(), n = h(t);
		r(n, () => u.child, () => ({ props: m(w) })), a(e, t);
	}, k = (e) => {
		var t = J();
		b(t, () => ({ ...m(w) }));
		var i = d(t);
		r(i, () => u.children ?? n), s(t), a(e, t);
	};
	c(D, (e) => {
		u.child ? e(O) : e(k, -1);
	}), a(i, E), t();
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
]), Z = i("<button><!></button>");
function Q(i, u) {
	let f = l();
	o(u, !0);
	let v = _(u, "disabled", 3, !1), y = _(u, "id", 19, () => A(f)), x = _(u, "type", 3, "button"), C = _(u, "ref", 15, null), w = p(u, X), E = R.create({
		id: T(() => y()),
		disabled: T(() => v() ?? !1),
		value: T(() => u.value),
		ref: T(() => C(), (e) => C(e))
	}), D = e(() => S(w, E.props, { type: x() }));
	var O = g(), k = h(O), j = (e) => {
		var t = g(), n = h(t);
		r(n, () => u.child, () => ({ props: m(D) })), a(e, t);
	}, M = (e) => {
		var t = Z();
		b(t, () => ({ ...m(D) }));
		var i = d(t);
		r(i, () => u.children ?? n), s(t), a(e, t);
	};
	c(k, (e) => {
		u.child ? e(j) : e(M, -1);
	}), a(i, O), t();
}
export { U as i, Y as n, K as r, Q as t };

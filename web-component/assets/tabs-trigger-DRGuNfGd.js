import { At as e, I as t, It as n, J as r, K as i, Nt as a, V as o, X as s, _t as c, i as l, it as u, kt as d, mt as f, pt as p, q as m, r as h, ut as g, wt as _, xt as v, y, yt as b } from "./index-client-B10c4WQM.js";
import { Co as x, Fo as S, Jo as C, Ko as w, Lo as T, Po as E, Qo as D, Ro as O, So as k, Vo as A, Xo as j, qo as M, xo as N } from "./App-UDTR5mux.js";
var P = O({
	component: "tabs",
	parts: [
		"root",
		"list",
		"trigger",
		"content"
	]
}), F = new M("Tabs.Root"), I = class e {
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
	valueToTriggerId = new C();
	valueToContentId = new C();
	constructor(e) {
		this.opts = e, this.attachment = A(e.ref), this.rovingFocusGroup = new x({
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
		this.opts = e, this.root = t, this.attachment = A(e.ref);
	}
	#t = _(() => ({
		id: this.opts.id.current,
		role: "tablist",
		"aria-orientation": this.root.opts.orientation.current,
		"data-orientation": this.root.opts.orientation.current,
		[P.list]: "",
		"data-disabled": E(u(this.#e)),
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
		this.opts = e, this.root = t, this.attachment = A(e.ref), w([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerTrigger(e, t)), g(() => {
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
		"data-disabled": E(u(this.#n)),
		"aria-selected": S(u(this.#t)),
		"aria-controls": u(this.#r),
		[P.trigger]: "",
		disabled: T(u(this.#n)),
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
		this.opts = e, this.root = t, this.attachment = A(e.ref), w([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerContent(e, t));
	}
	#n = _(() => ({
		id: this.opts.id.current,
		role: "tabpanel",
		hidden: T(!u(this.#e)),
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
	let v = h(c, "id", 19, () => N(g)), b = h(c, "ref", 15, null), x = h(c, "value", 15, ""), S = h(c, "onValueChange", 3, k), C = h(c, "orientation", 3, "horizontal"), w = h(c, "loop", 3, !0), T = h(c, "activationMode", 3, "automatic"), E = h(c, "disabled", 3, !1), O = l(c, V), A = I.create({
		id: D(() => v()),
		value: D(() => x(), (e) => {
			x(e), S()(e);
		}),
		orientation: D(() => C()),
		loop: D(() => w()),
		activationMode: D(() => T()),
		disabled: D(() => E()),
		ref: D(() => b(), (e) => b(e))
	}), M = _(() => j(O, A.props));
	var P = m(), F = f(P), L = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(M) })), i(e, n);
	}, R = (e) => {
		var r = H();
		y(r, () => ({ ...u(M) }));
		var o = p(r);
		t(o, () => c.children ?? n), a(r), i(e, r);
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
	let v = h(c, "id", 19, () => N(g)), b = h(c, "ref", 15, null), x = h(c, "tabindex", 3, 0), S = l(c, W), C = z.create({
		value: D(() => c.value),
		tabindex: D(() => x() ?? 0),
		id: D(() => v()),
		ref: D(() => b(), (e) => b(e))
	}), w = _(() => j(S, C.props));
	var T = m(), E = f(T), O = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(w) })), i(e, n);
	}, k = (e) => {
		var r = G();
		y(r, () => ({ ...u(w) }));
		var o = p(r);
		t(o, () => c.children ?? n), a(r), i(e, r);
	};
	o(E, (e) => {
		c.child ? e(O) : e(k, -1);
	}), i(r, T), d();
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
	let v = h(c, "id", 19, () => N(g)), b = h(c, "ref", 15, null), x = l(c, q), S = L.create({
		id: D(() => v()),
		ref: D(() => b(), (e) => b(e))
	}), C = _(() => j(x, S.props));
	var w = m(), T = f(w), E = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(C) })), i(e, n);
	}, O = (e) => {
		var r = J();
		y(r, () => ({ ...u(C) }));
		var o = p(r);
		t(o, () => c.children ?? n), a(r), i(e, r);
	};
	o(T, (e) => {
		c.child ? e(E) : e(O, -1);
	}), i(r, w), d();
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
	let v = h(c, "disabled", 3, !1), b = h(c, "id", 19, () => N(g)), x = h(c, "type", 3, "button"), S = h(c, "ref", 15, null), C = l(c, X), w = R.create({
		id: D(() => b()),
		disabled: D(() => v() ?? !1),
		value: D(() => c.value),
		ref: D(() => S(), (e) => S(e))
	}), T = _(() => j(C, w.props, { type: x() }));
	var E = m(), O = f(E), k = (e) => {
		var n = m(), r = f(n);
		t(r, () => c.child, () => ({ props: u(T) })), i(e, n);
	}, A = (e) => {
		var r = Z();
		y(r, () => ({ ...u(T) }));
		var o = p(r);
		t(o, () => c.children ?? n), a(r), i(e, r);
	};
	o(O, (e) => {
		c.child ? e(k) : e(A, -1);
	}), i(r, E), d();
}
export { U as i, Y as n, K as r, Q as t };

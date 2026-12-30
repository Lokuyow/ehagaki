import { Et as e, H as t, Ht as n, I, J, Ot as a, Pt as o, Rt as s, St as c, Y, Z, _t as d, at as f, i, mt as m, q, qt as g, r, vt as v, y, zt as b } from "./index-client-w1jwvPgF.js";
import { Ao as x, Ko as S, Mo as C, Uo as w, Wo as T, Xo as E, as as D, jo as O, ko as k, ns as A, qo as j, rs as M, ss as N, ts as P } from "./App-BWe8HNPG.js";
var F = j({
	component: "tabs",
	parts: [
		"root",
		"list",
		"trigger",
		"content"
	]
}), _ = new A("Tabs.Root"), L = class t {
	static create(e) {
		return _.set(new t(e));
	}
	opts;
	attachment;
	rovingFocusGroup;
	#e = a(c([]));
	get triggerIds() {
		return f(this.#e);
	}
	set triggerIds(t) {
		e(this.#e, t, !0);
	}
	valueToTriggerId = new M();
	valueToContentId = new M();
	constructor(e) {
		this.opts = e, this.attachment = E(e.ref), this.rovingFocusGroup = new C({
			candidateAttr: F.trigger,
			rootAttr: F.root,
			rootNode: this.opts.ref,
			loop: this.opts.loop,
			orientation: this.opts.orientation
		}), O(this, {
			component: "tabs",
			closed: !0,
			reveals: !0,
			getElements: () => {
				let e = this.opts.ref.current;
				return [e?.querySelector(F.selector("list")), e];
			},
			isDisabled: () => this.opts.disabled.current,
			getState: () => ({ value: this.opts.value.current }),
			getItems: () => {
				let e = this.opts.ref.current?.ownerDocument;
				return e ? [...this.valueToTriggerId.entries()].map(([t, n]) => {
					let I = e.getElementById(n);
					return {
						value: t,
						element: I,
						...I?.hasAttribute("data-disabled") ? { disabled: !0 } : {}
					};
				}) : [];
			},
			reveal: {
				getCandidates: () => {
					let e = this.opts.ref.current?.ownerDocument;
					return e ? [...this.valueToTriggerId.entries()].filter(([e]) => e !== this.opts.value.current).map(([t, n]) => ({
						key: t,
						element: e.getElementById(n)
					})).filter((e) => !e.element?.hasAttribute("data-disabled")) : [];
				},
				save: () => this.opts.value.current,
				open: (e) => {
					this.opts.disabled.current || this.setValue(e);
				},
				restore: (e) => {
					this.setValue(String(e ?? ""));
				}
			},
			actions: { setValue: (e) => {
				this.opts.disabled.current || this.setValue(String(e ?? ""));
			} }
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
	#t = o(() => ({
		id: this.opts.id.current,
		"data-orientation": this.opts.orientation.current,
		[F.root]: "",
		...this.attachment
	}));
	get props() {
		return f(this.#t);
	}
	set props(t) {
		e(this.#t, t);
	}
}, R = class t {
	static create(e) {
		return new t(e, _.get());
	}
	opts;
	root;
	attachment;
	#e = o(() => this.root.opts.disabled.current);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(e.ref);
	}
	#t = o(() => ({
		id: this.opts.id.current,
		role: "tablist",
		"aria-orientation": this.root.opts.orientation.current,
		"data-orientation": this.root.opts.orientation.current,
		[F.list]: "",
		"data-disabled": w(f(this.#e)),
		...this.attachment
	}));
	get props() {
		return f(this.#t);
	}
	set props(t) {
		e(this.#t, t);
	}
}, z = class t {
	static create(e) {
		return new t(e, _.get());
	}
	opts;
	root;
	attachment;
	#e = a(0);
	#t = o(() => this.root.opts.value.current === this.opts.value.current);
	#n = o(() => this.opts.disabled.current || this.root.opts.disabled.current);
	#r = o(() => this.root.valueToContentId.get(this.opts.value.current));
	constructor(t, n) {
		this.opts = t, this.root = n, this.attachment = E(t.ref), P([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerTrigger(e, t)), m(() => {
			this.root.triggerIds.length, f(this.#t) || !this.root.opts.value.current ? e(this.#e, 0) : e(this.#e, -1);
		}), this.onfocus = this.onfocus.bind(this), this.onclick = this.onclick.bind(this), this.onkeydown = this.onkeydown.bind(this);
	}
	#i() {
		this.root.opts.value.current !== this.opts.value.current && this.root.setValue(this.opts.value.current);
	}
	onfocus(e) {
		this.root.opts.activationMode.current !== "automatic" || f(this.#n) || this.#i();
	}
	onclick(e) {
		f(this.#n) || this.#i();
	}
	onkeydown(e) {
		f(this.#n) || (e.key === " " || e.key === "Enter" ? (e.preventDefault(), this.#i()) : this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e));
	}
	#a = o(() => ({
		id: this.opts.id.current,
		role: "tab",
		"data-state": V(f(this.#t)),
		"data-value": this.opts.value.current,
		"data-orientation": this.root.opts.orientation.current,
		"data-disabled": w(f(this.#n)),
		"aria-selected": T(f(this.#t)),
		"aria-controls": f(this.#r),
		[F.trigger]: "",
		disabled: S(f(this.#n)),
		tabindex: f(this.#e),
		onclick: this.onclick,
		onfocus: this.onfocus,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return f(this.#a);
	}
	set props(t) {
		e(this.#a, t);
	}
}, B = class t {
	static create(e) {
		return new t(e, _.get());
	}
	opts;
	root;
	attachment;
	#e = o(() => this.root.opts.value.current === this.opts.value.current);
	#t = o(() => this.root.valueToTriggerId.get(this.opts.value.current));
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(e.ref), P([() => this.opts.id.current, () => this.opts.value.current], ([e, t]) => this.root.registerContent(e, t));
	}
	#n = o(() => ({
		id: this.opts.id.current,
		role: "tabpanel",
		hidden: S(!f(this.#e)),
		tabindex: this.opts.tabindex.current,
		"data-value": this.opts.value.current,
		"data-state": V(f(this.#e)),
		"aria-labelledby": f(this.#t),
		"data-orientation": this.root.opts.orientation.current,
		[F.content]: "",
		...this.attachment
	}));
	get props() {
		return f(this.#n);
	}
	set props(t) {
		e(this.#n, t);
	}
};
function V(e) {
	return e ? "active" : "inactive";
}
var H = /* @__PURE__ */ new Set([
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
]), U = Y("<div><!></div>");
function W(e, a) {
	let c = Z();
	b(a, !0);
	let Y = r(a, "id", 19, () => k(c)), m = r(a, "ref", 15, null), S = r(a, "value", 15, ""), C = r(a, "onValueChange", 3, x), w = r(a, "orientation", 3, "horizontal"), T = r(a, "loop", 3, !0), E = r(a, "activationMode", 3, "automatic"), O = r(a, "disabled", 3, !1), A = i(a, H), j = L.create({
		id: N(() => Y()),
		value: N(() => S(), (e) => {
			S(e), C()(e);
		}),
		orientation: N(() => w()),
		loop: N(() => T()),
		activationMode: N(() => E()),
		disabled: N(() => O()),
		ref: N(() => m(), (e) => m(e))
	}), M = o(() => D(A, j.props));
	var P = J(), F = v(P), _ = (e) => {
		var t = J(), n = v(t);
		I(n, () => a.child, () => ({ props: f(M) })), q(e, t);
	}, R = (e) => {
		var t = U();
		y(t, () => ({ ...f(M) }));
		var J = d(t);
		I(J, () => a.children ?? g), n(t), q(e, t);
	};
	t(F, (e) => {
		a.child ? e(_) : e(R, -1);
	}), q(e, P), s();
}
var G = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"value",
	"tabindex"
]), K = Y("<div><!></div>");
function h(e, a) {
	let c = Z();
	b(a, !0);
	let Y = r(a, "id", 19, () => k(c)), m = r(a, "ref", 15, null), x = r(a, "tabindex", 3, 0), S = i(a, G), C = B.create({
		value: N(() => a.value),
		tabindex: N(() => x() ?? 0),
		id: N(() => Y()),
		ref: N(() => m(), (e) => m(e))
	}), w = o(() => D(S, C.props));
	var T = J(), E = v(T), O = (e) => {
		var t = J(), n = v(t);
		I(n, () => a.child, () => ({ props: f(w) })), q(e, t);
	}, A = (e) => {
		var t = K();
		y(t, () => ({ ...f(w) }));
		var J = d(t);
		I(J, () => a.children ?? g), n(t), q(e, t);
	};
	t(E, (e) => {
		a.child ? e(O) : e(A, -1);
	}), q(e, T), s();
}
var p = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children",
	"id",
	"ref"
]), l = Y("<div><!></div>");
function X(e, a) {
	let c = Z();
	b(a, !0);
	let Y = r(a, "id", 19, () => k(c)), m = r(a, "ref", 15, null), x = i(a, p), S = R.create({
		id: N(() => Y()),
		ref: N(() => m(), (e) => m(e))
	}), C = o(() => D(x, S.props));
	var w = J(), T = v(w), E = (e) => {
		var t = J(), n = v(t);
		I(n, () => a.child, () => ({ props: f(C) })), q(e, t);
	}, O = (e) => {
		var t = l();
		y(t, () => ({ ...f(C) }));
		var J = d(t);
		I(J, () => a.children ?? g), n(t), q(e, t);
	};
	t(T, (e) => {
		a.child ? e(E) : e(O, -1);
	}), q(e, w), s();
}
var u = /* @__PURE__ */ new Set([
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
]), Q = Y("<button><!></button>");
function $(e, a) {
	let c = Z();
	b(a, !0);
	let Y = r(a, "disabled", 3, !1), m = r(a, "id", 19, () => k(c)), x = r(a, "type", 3, "button"), S = r(a, "ref", 15, null), C = i(a, u), w = z.create({
		id: N(() => m()),
		disabled: N(() => Y() ?? !1),
		value: N(() => a.value),
		ref: N(() => S(), (e) => S(e))
	}), T = o(() => D(C, w.props, { type: x() }));
	var E = J(), O = v(E), A = (e) => {
		var t = J(), n = v(t);
		I(n, () => a.child, () => ({ props: f(T) })), q(e, t);
	}, j = (e) => {
		var t = Q();
		y(t, () => ({ ...f(T) }));
		var J = d(t);
		I(J, () => a.children ?? g), n(t), q(e, t);
	};
	t(O, (e) => {
		a.child ? e(A) : e(j, -1);
	}), q(e, E), s();
}
export { W as i, X as n, h as r, $ as t };

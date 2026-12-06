import { B as e, Ct as t, Dt as n, Ft as r, I as i, J as a, K as o, M as s, Mt as c, Nt as l, Ot as u, Pt as d, U as f, V as p, X as m, Z as h, a as g, bt as _, dt as v, ft as y, gt as b, ht as x, i as S, it as C, lt as ee, ot as w, pt as T, q as E, r as D, tt as O, ut as k, vt as A, x as te, y as j } from "./index-client-CqCiFHFs.js";
import { C as M, I as N, M as ne, N as P, O as re, R as ie, U as F, h as I, j as L, k as ae, m as oe, q as se, t as R, v as ce, w as le } from "./create-id-Cd4xXLEB.js";
import { t as ue } from "./sr-only-styles-CPo3ME6H.js";
import { _ as de, a as fe, c as pe, d as me, g as he, i as ge, l as _e, n as ve, o as ye, p as be, s as xe, t as Se } from "./use-id-COFcH4_4.js";
import { t as Ce } from "./after-sleep-k-oCVv1u.js";
import { a as we, g as Te, m as Ee, n as De } from "./customEmoji-DKExTlDD.js";
function Oe(e, t) {
	let n = e.nextElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.nextElementSibling;
	}
}
function ke(e, t) {
	let n = e.previousElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.previousElementSibling;
	}
}
function Ae(e) {
	if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(e);
	let t = e.length, n = -1, r, i = "", a = e.charCodeAt(0);
	if (t === 1 && a === 45) return "\\" + e;
	for (; ++n < t;) r = e.charCodeAt(n), i += r === 0 ? "�" : r >= 1 && r <= 31 || r === 127 || n === 0 && r >= 48 && r <= 57 || n === 1 && r >= 48 && r <= 57 && a === 45 ? "\\" + r.toString(16) + " " : r >= 128 || r === 45 || r === 95 || r >= 48 && r <= 57 || r >= 65 && r <= 90 || r >= 97 && r <= 122 ? e.charAt(n) : "\\" + e.charAt(n);
	return i;
}
var z = "data-value", B = ce({
	component: "command",
	parts: [
		"root",
		"list",
		"input",
		"separator",
		"loading",
		"empty",
		"group",
		"group-items",
		"group-heading",
		"item",
		"viewport",
		"input-label"
	]
}), V = B.selector("group"), je = B.selector("group-items"), Me = B.selector("group-heading"), Ne = B.selector("item"), Pe = `${B.selector("item")}:not([aria-disabled="true"])`, H = new P("Command.Root"), Fe = new P("Command.List"), Ie = new P("Command.Group"), Le = {
	search: "",
	value: "",
	filtered: {
		count: 0,
		items: /* @__PURE__ */ new Map(),
		groups: /* @__PURE__ */ new Set()
	}
}, Re = class e {
	static create(t) {
		return H.set(new e(t));
	}
	opts;
	attachment;
	#e = !1;
	#t = !0;
	#n = !1;
	sortAfterTick = !1;
	sortAndFilterAfterTick = !1;
	allItems = /* @__PURE__ */ new Set();
	allGroups = /* @__PURE__ */ new Map();
	allIds = /* @__PURE__ */ new Map();
	#r = _(0);
	get key() {
		return C(this.#r);
	}
	set key(e) {
		A(this.#r, e, !0);
	}
	#i = _(null);
	get viewportNode() {
		return C(this.#i);
	}
	set viewportNode(e) {
		A(this.#i, e, !0);
	}
	#a = _(null);
	get inputNode() {
		return C(this.#a);
	}
	set inputNode(e) {
		A(this.#a, e, !0);
	}
	#o = _(null);
	get labelNode() {
		return C(this.#o);
	}
	set labelNode(e) {
		A(this.#o, e, !0);
	}
	#s = _(Le);
	get commandState() {
		return C(this.#s);
	}
	set commandState(e) {
		A(this.#s, e);
	}
	#c = _(b(Le));
	get _commandState() {
		return C(this.#c);
	}
	set _commandState(e) {
		A(this.#c, e, !0);
	}
	#l() {
		return c(this._commandState);
	}
	#u(e) {
		he(() => {
			this.#n || e();
		});
	}
	#d() {
		this.#e || (this.#e = !0, this.#u(() => {
			this.#e = !1;
			let e = this.#l();
			Object.is(this.commandState, e) || (this.commandState = e, this.opts.onStateChange?.current?.(e));
		}));
	}
	setState(e, t, n) {
		Object.is(this._commandState[e], t) || (this._commandState[e] = t, e === "search" ? (this.#_(), this.#p({ forceSelectFirst: !this.#t })) : e === "value" && (n || this.#y()), this.#d());
	}
	constructor(e) {
		this.opts = e, this.attachment = M(this.opts.ref);
		let t = {
			...this._commandState,
			value: this.opts.value.current ?? ""
		};
		this._commandState = t, this.commandState = t, this.onkeydown = this.onkeydown.bind(this), de(() => {
			this.#n = !0;
		});
	}
	#f(e, t) {
		let n = this.opts.filter.current ?? bt;
		return e ? n(e, this._commandState.search, t) : 0;
	}
	#p(e = {}) {
		if (!this._commandState.search || this.opts.shouldFilter.current === !1) {
			!this._commandState.value || e.forceSelectFirst ? this.#m() : this.#t && this._commandState.value && this.#g();
			return;
		}
		let t = this._commandState.filtered.items, n = [];
		for (let e of this._commandState.filtered.groups) {
			let r = this.allGroups.get(e), i = 0;
			if (!r) n.push([e, i]);
			else {
				for (let e of r) {
					let n = t.get(e);
					i = Math.max(n ?? 0, i);
				}
				n.push([e, i]);
			}
		}
		let r = this.viewportNode, i = this.getValidItems().sort((e, n) => {
			let r = e.getAttribute("data-value"), i = n.getAttribute("data-value"), a = t.get(r) ?? 0;
			return (t.get(i) ?? 0) - a;
		});
		for (let e of i) {
			let t = e.closest(je);
			if (t) {
				let n = e.parentElement === t ? e : e.closest(`${je} > *`);
				n && t.appendChild(n);
			} else {
				let t = e.parentElement === r ? e : e.closest(`${je} > *`);
				t && r?.appendChild(t);
			}
		}
		let a = n.sort((e, t) => t[1] - e[1]);
		for (let e of a) {
			let t = r?.querySelector(`${V}[${z}="${Ae(e[0])}"]`);
			t?.parentElement?.appendChild(t);
		}
		this.#m();
	}
	setValue(e, t) {
		e !== this.opts.value.current && e === "" && this.#u(() => {
			this.key++;
		}), this.setState("value", e, t), this.opts.value.current = e;
	}
	#m() {
		this.#u(() => {
			let e = this.getValidItems().find((e) => e.getAttribute("aria-disabled") !== "true")?.getAttribute(z), t = this.#t && this.opts.disableInitialScroll.current;
			this.setValue(e ?? "", t), this.#t = !1;
		});
	}
	#h(e) {
		he(() => {
			this._commandState.value === e && (this.getValidItems().some((t) => t.getAttribute(z) === e) || this.#m());
		});
	}
	#g() {
		this.#u(() => {
			this.opts.disableInitialScroll.current || this.#y(), this.#t = !1;
		});
	}
	#_() {
		if (!this._commandState.search || this.opts.shouldFilter.current === !1) {
			this._commandState.filtered.count = this.allItems.size;
			return;
		}
		this._commandState.filtered.groups = /* @__PURE__ */ new Set();
		let e = 0;
		for (let t of this.allItems) {
			let n = this.allIds.get(t)?.value ?? "", r = this.allIds.get(t)?.keywords ?? [], i = this.#f(n, r);
			this._commandState.filtered.items.set(t, i), i > 0 && e++;
		}
		for (let [e, t] of this.allGroups) for (let n of t) {
			let t = this._commandState.filtered.items.get(n);
			if (t && t > 0) {
				this._commandState.filtered.groups.add(e);
				break;
			}
		}
		this._commandState.filtered.count = e;
	}
	getValidItems() {
		let e = this.opts.ref.current;
		return e ? Array.from(e.querySelectorAll(Pe)).filter((e) => !!e) : [];
	}
	getVisibleItems() {
		let e = this.opts.ref.current;
		return e ? Array.from(e.querySelectorAll(Ne)).filter((e) => !!e) : [];
	}
	get itemsGrid() {
		if (!this.isGrid) return [];
		let e = this.opts.columns.current ?? 1, t = this.getVisibleItems(), n = [[]], r = t[0]?.getAttribute("data-group"), i = 0, a = 0;
		for (let o = 0; o < t.length; o++) {
			let s = t[o], c = s?.getAttribute("data-group");
			r === c ? (i++, i > e && (a++, i = 1, n.push([])), n[a]?.push({
				index: o,
				firstRowOfGroup: n[a]?.[0]?.firstRowOfGroup ?? o === 0,
				ref: s
			})) : (r = c, i = 1, a++, n.push([{
				index: o,
				firstRowOfGroup: !0,
				ref: s
			}]));
		}
		return n;
	}
	#v() {
		let e = this.opts.ref.current;
		if (!e) return;
		let t = e.querySelector(`${Pe}[data-selected]`);
		if (t) return t;
	}
	#y() {
		this.#u(() => {
			let e = this.#v();
			if (!e) return;
			let t = e.parentElement?.parentElement;
			if (t) {
				if (this.isGrid) {
					let t = this.#b(e);
					if (e.scrollIntoView({ block: "nearest" }), t) {
						(e?.closest(V)?.querySelector(Me))?.scrollIntoView({ block: "nearest" });
						return;
					}
				} else {
					let n = ve(t);
					if (n && n.dataset?.value === e.dataset?.value) {
						let t = e?.closest(V)?.querySelector(Me);
						if (t) {
							t.scrollIntoView({ block: "nearest" });
							return;
						}
					}
				}
				e.scrollIntoView({ block: "nearest" });
			}
		});
	}
	#b(e) {
		let t = this.itemsGrid;
		if (t.length === 0) return !1;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (r !== void 0) for (let t = 0; t < r.length; t++) {
				let n = r[t];
				if (n !== void 0 && n.ref === e) return n.firstRowOfGroup;
			}
		}
		return !1;
	}
	updateSelectedToIndex(e) {
		let t = this.getValidItems()[e];
		t && this.setValue(t.getAttribute(z) ?? "");
	}
	updateSelectedByItem(e) {
		let t = this.#v(), n = this.getValidItems(), r = n.findIndex((e) => e === t), i = n[r + e];
		this.opts.loop.current && (i = r + e < 0 ? n[n.length - 1] : r + e === n.length ? n[0] : n[r + e]), i && this.setValue(i.getAttribute(z) ?? "");
	}
	updateSelectedByGroup(e) {
		let t = this.#v()?.closest(V), n;
		for (; t && !n;) t = e > 0 ? Oe(t, V) : ke(t, V), n = t?.querySelector(Pe);
		n ? this.setValue(n.getAttribute(z) ?? "") : this.updateSelectedByItem(e);
	}
	registerValue(e, t) {
		return e && e === this.allIds.get(e)?.value || this.allIds.set(e, {
			value: e,
			keywords: t
		}), this._commandState.filtered.items.set(e, this.#f(e, t)), this.sortAfterTick || (this.sortAfterTick = !0, this.#u(() => {
			this.#p(), this.sortAfterTick = !1;
		})), () => {
			this.allIds.delete(e);
		};
	}
	registerItem(e, t) {
		return this.allItems.add(e), t && (this.allGroups.has(t) ? this.allGroups.get(t).add(e) : this.allGroups.set(t, /* @__PURE__ */ new Set([e]))), this.sortAndFilterAfterTick || (this.sortAndFilterAfterTick = !0, this.#u(() => {
			this.#_(), this.#p(), this.sortAndFilterAfterTick = !1;
		})), this.#d(), () => {
			let t = this.#v();
			if (this.allItems.delete(e), this.commandState.filtered.items.delete(e), this.#_(), t?.getAttribute("id") === e) {
				let e = t.getAttribute(z);
				e ? this.#h(e) : this.#m();
			}
			this.#d();
		};
	}
	registerGroup(e) {
		return this.allGroups.has(e) || this.allGroups.set(e, /* @__PURE__ */ new Set()), () => {
			this.allIds.delete(e), this.allGroups.delete(e);
		};
	}
	get isGrid() {
		return this.opts.columns.current !== null;
	}
	#x() {
		return this.updateSelectedToIndex(this.getValidItems().length - 1);
	}
	#S(e) {
		e.preventDefault(), e.metaKey ? this.#x() : e.altKey ? this.updateSelectedByGroup(1) : this.updateSelectedByItem(1);
	}
	#C(e) {
		this.opts.columns.current !== null && (e.preventDefault(), e.metaKey ? this.updateSelectedByGroup(1) : this.updateSelectedByItem(this.#T(e)));
	}
	#w(e, t) {
		if (t.length === 0) return null;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			if (r !== void 0) for (let t = 0; t < r.length; t++) {
				let i = r[t];
				if (i !== void 0 && i.ref === e) return {
					columnIndex: t,
					rowIndex: n
				};
			}
		}
		return null;
	}
	#T(e) {
		let t = this.itemsGrid, n = this.#v();
		if (!n) return 0;
		let r = this.#w(n, t);
		if (!r) return 0;
		let i = null, a = +!!e.altKey;
		if (e.altKey && r.rowIndex === t.length - 2 && !this.opts.loop.current) i = this.#E({
			start: t.length - 1,
			end: t.length,
			expectedColumnIndex: r.columnIndex,
			grid: t
		});
		else if (r.rowIndex === t.length - 1) {
			if (!this.opts.loop.current) return 0;
			i = this.#E({
				start: 0 + a,
				end: r.rowIndex,
				expectedColumnIndex: r.columnIndex,
				grid: t
			});
		} else i = this.#E({
			start: r.rowIndex + 1 + a,
			end: t.length,
			expectedColumnIndex: r.columnIndex,
			grid: t
		}), i === null && this.opts.loop.current && (i = this.#E({
			start: 0,
			end: r.rowIndex,
			expectedColumnIndex: r.columnIndex,
			grid: t
		}));
		return this.#D(n, i);
	}
	#E({ start: e, end: t, grid: n, expectedColumnIndex: r }) {
		let i = null;
		for (let a = e; a < t; a++) {
			let e = n[a];
			if (i = e[r]?.ref ?? null, i !== null && ze(i)) i = null;
			else {
				if (i === null) for (let t = e.length - 1; t >= 0; t--) {
					let t = e[e.length - 1];
					if (!(t === void 0 || ze(t.ref))) {
						i = t.ref;
						break;
					}
				}
				break;
			}
		}
		return i;
	}
	#D(e, t) {
		if (t === null) return 0;
		let n = this.getValidItems(), r = n.findIndex((t) => t === e);
		return n.findIndex((e) => e === t) - r;
	}
	#O(e) {
		this.opts.columns.current !== null && (e.preventDefault(), e.metaKey ? this.updateSelectedByGroup(-1) : this.updateSelectedByItem(this.#k(e)));
	}
	#k(e) {
		let t = this.itemsGrid, n = this.#v();
		if (n === void 0) return 0;
		let r = this.#w(n, t);
		if (r === null) return 0;
		let i = null, a = +!!e.altKey;
		if (e.altKey && r.rowIndex === 1 && this.opts.loop.current === !1) i = this.#A({
			start: 0,
			end: 0,
			expectedColumnIndex: r.columnIndex,
			grid: t
		});
		else if (r.rowIndex === 0) {
			if (this.opts.loop.current === !1) return 0;
			i = this.#A({
				start: t.length - 1 - a,
				end: r.rowIndex + 1,
				expectedColumnIndex: r.columnIndex,
				grid: t
			});
		} else i = this.#A({
			start: r.rowIndex - 1 - a,
			end: 0,
			expectedColumnIndex: r.columnIndex,
			grid: t
		}), i === null && this.opts.loop.current && (i = this.#A({
			start: t.length - 1,
			end: r.rowIndex + 1,
			expectedColumnIndex: r.columnIndex,
			grid: t
		}));
		return this.#D(n, i);
	}
	#A({ start: e, end: t, grid: n, expectedColumnIndex: r }) {
		let i = null;
		for (let a = e; a >= t; a--) {
			let e = n[a];
			if (e !== void 0) {
				if (i = e[r]?.ref ?? null, i !== null && ze(i)) i = null;
				else {
					if (i === null) for (let t = e.length - 1; t >= 0; t--) {
						let t = e[e.length - 1];
						if (!(t === void 0 || ze(t.ref))) {
							i = t.ref;
							break;
						}
					}
					break;
				}
			}
		}
		return i;
	}
	#j(e) {
		e.preventDefault(), e.metaKey ? this.updateSelectedToIndex(0) : e.altKey ? this.updateSelectedByGroup(-1) : this.updateSelectedByItem(-1);
	}
	onkeydown(e) {
		let t = this.opts.vimBindings.current && e.ctrlKey;
		switch (e.key) {
			case "n":
			case "j":
				t && (this.isGrid ? this.#C(e) : this.#S(e));
				break;
			case "l":
				t && this.isGrid && this.#S(e);
				break;
			case ye:
				this.isGrid ? this.#C(e) : this.#S(e);
				break;
			case pe:
				if (!this.isGrid) break;
				this.#S(e);
				break;
			case "p":
			case "k":
				t && (this.isGrid ? this.#O(e) : this.#j(e));
				break;
			case "h":
				t && this.isGrid && this.#j(e);
				break;
			case _e:
				this.isGrid ? this.#O(e) : this.#j(e);
				break;
			case xe:
				if (!this.isGrid) break;
				this.#j(e);
				break;
			case be:
				e.preventDefault(), this.updateSelectedToIndex(0);
				break;
			case "End":
				e.preventDefault(), this.#x();
				break;
			case me: if (!e.isComposing && e.keyCode !== 229) {
				e.preventDefault();
				let t = this.#v();
				t && t?.click();
			}
		}
	}
	#M = t(() => ({
		id: this.opts.id.current,
		role: "application",
		[B.root]: "",
		tabindex: -1,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return C(this.#M);
	}
	set props(e) {
		A(this.#M, e);
	}
};
function ze(e) {
	return e.getAttribute("aria-disabled") === "true";
}
var Be = class e {
	static create(t) {
		return new e(t, H.get());
	}
	opts;
	root;
	attachment;
	#e = t(() => this.root._commandState.filtered.count === 0 && this.#t === !1 || this.opts.forceMount.current);
	get shouldRender() {
		return C(this.#e);
	}
	set shouldRender(e) {
		A(this.#e, e);
	}
	#t = !0;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = M(this.opts.ref), v(() => {
			this.#t = !1;
		});
	}
	#n = t(() => ({
		id: this.opts.id.current,
		role: "presentation",
		[B.empty]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#n);
	}
	set props(e) {
		A(this.#n, e);
	}
}, Ve = class e {
	static create(t) {
		return new e(t, H.get());
	}
	opts;
	root;
	attachment;
	#e = t(() => {
		let e = this.root.viewportNode?.querySelector(`${Ne}[${z}="${Ae(this.root.opts.value.current)}"]`);
		if (e != null) return e.getAttribute("id") ?? void 0;
	});
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = M(this.opts.ref, (e) => this.root.inputNode = e), L(() => this.opts.ref.current, () => {
			let e = this.opts.ref.current;
			e && this.opts.autofocus.current && Ce(10, () => e.focus());
		}), L(() => this.opts.value.current, () => {
			this.root.commandState.search !== this.opts.value.current && this.root.setState("search", this.opts.value.current);
		});
	}
	#t = t(() => ({
		id: this.opts.id.current,
		type: "text",
		[B.input]: "",
		autocomplete: "off",
		autocorrect: "off",
		spellcheck: !1,
		"aria-autocomplete": "list",
		role: "combobox",
		"aria-expanded": I(!0),
		"aria-controls": this.root.viewportNode?.id ?? void 0,
		"aria-labelledby": this.root.labelNode?.id ?? void 0,
		"aria-activedescendant": C(this.#e),
		...this.attachment
	}));
	get props() {
		return C(this.#t);
	}
	set props(e) {
		A(this.#t, e);
	}
}, He = class e {
	static create(t) {
		let n = Ie.getOr(null);
		return new e({
			...t,
			group: n
		}, H.get());
	}
	opts;
	root;
	attachment;
	#e = null;
	#t = t(() => this.opts.forceMount.current || this.#e?.opts.forceMount.current === !0);
	#n = t(() => {
		if (this.opts.ref.current, C(this.#t) || this.root.opts.shouldFilter.current === !1 || !this.root.commandState.search) return !0;
		let e = this.root.commandState.filtered.items.get(this.trueValue);
		return e !== void 0 && e > 0;
	});
	get shouldRender() {
		return C(this.#n);
	}
	set shouldRender(e) {
		A(this.#n, e);
	}
	#r = t(() => this.root.opts.value.current === this.trueValue && this.trueValue !== "");
	get isSelected() {
		return C(this.#r);
	}
	set isSelected(e) {
		A(this.#r, e);
	}
	#i = _("");
	get trueValue() {
		return C(this.#i);
	}
	set trueValue(e) {
		A(this.#i, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.#e = Ie.getOr(null), this.trueValue = e.value.current, this.attachment = M(this.opts.ref), L([
			() => this.trueValue,
			() => this.#e?.trueValue,
			() => this.opts.forceMount.current
		], () => {
			if (!this.opts.forceMount.current && this.trueValue) return this.root.registerItem(this.trueValue, this.#e?.trueValue);
		}), L([() => this.opts.value.current, () => this.opts.ref.current], () => {
			this.opts.value.current ? this.trueValue = this.opts.value.current : this.opts.ref.current?.textContent && (this.trueValue = this.opts.ref.current.textContent.trim()), this.trueValue && (this.root.registerValue(this.trueValue, e.keywords.current.map((e) => e.trim())), this.opts.ref.current?.setAttribute(z, this.trueValue));
		}), this.onclick = this.onclick.bind(this), this.onpointermove = this.onpointermove.bind(this);
	}
	#a() {
		this.opts.disabled.current || (this.#o(), this.opts.onSelect?.current());
	}
	#o() {
		this.opts.disabled.current || this.root.setValue(this.trueValue, !0);
	}
	onpointermove(e) {
		this.opts.disabled.current || this.root.opts.disablePointerSelection.current || this.#o();
	}
	onclick(e) {
		this.opts.disabled.current || this.#a();
	}
	#s = t(() => ({
		id: this.opts.id.current,
		"aria-disabled": I(this.opts.disabled.current),
		"aria-selected": I(this.isSelected),
		"data-disabled": oe(this.opts.disabled.current),
		"data-selected": oe(this.isSelected),
		"data-value": this.trueValue,
		"data-group": this.#e?.trueValue,
		[B.item]: "",
		role: "option",
		onpointermove: this.onpointermove,
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return C(this.#s);
	}
	set props(e) {
		A(this.#s, e);
	}
}, Ue = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = M(this.opts.ref);
	}
	#e = t(() => ({
		id: this.opts.id.current,
		role: "progressbar",
		"aria-valuenow": this.opts.progress.current,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-label": "Loading...",
		[B.loading]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#e);
	}
	set props(e) {
		A(this.#e, e);
	}
}, We = class e {
	static create(t) {
		return Fe.set(new e(t, H.get()));
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = M(this.opts.ref);
	}
	#e = t(() => ({
		id: this.opts.id.current,
		role: "listbox",
		"aria-label": this.opts.ariaLabel.current,
		[B.list]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#e);
	}
	set props(e) {
		A(this.#e, e);
	}
}, Ge = class e {
	static create(t) {
		return new e(t, H.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = M(this.opts.ref, (e) => this.root.labelNode = e);
	}
	#e = t(() => ({
		id: this.opts.id.current,
		[B["input-label"]]: "",
		for: this.opts.for?.current,
		style: ue,
		...this.attachment
	}));
	get props() {
		return C(this.#e);
	}
	set props(e) {
		A(this.#e, e);
	}
}, Ke = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children"
]), qe = a("<label><!></label>");
function Je(e, a) {
	let s = m();
	u(a, !0);
	let c = D(a, "id", 19, () => R(s)), l = D(a, "ref", 15, null), f = S(a, Ke), p = Ge.create({
		id: F(() => c()),
		ref: F(() => l(), (e) => l(e))
	}), h = t(() => N(f, p.props));
	var g = qe();
	j(g, () => ({ ...C(h) }));
	var _ = y(g);
	i(_, () => a.children ?? r), d(g), o(e, g), n();
}
var Ye = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"value",
	"onValueChange",
	"onStateChange",
	"loop",
	"shouldFilter",
	"filter",
	"label",
	"vimBindings",
	"disablePointerSelection",
	"disableInitialScroll",
	"columns",
	"children",
	"child"
]), Xe = a("<!> <!>", 1), Ze = a("<div><!> <!></div>");
function Qe(e, a) {
	let s = m();
	u(a, !0);
	let c = (e) => {
		Je(e, {
			children: (e, t) => {
				l();
				var n = h();
				ee(() => f(n, te())), o(e, n);
			},
			$$slots: { default: !0 }
		});
	}, g = D(a, "id", 19, () => R(s)), _ = D(a, "ref", 15, null), v = D(a, "value", 15, ""), b = D(a, "onValueChange", 3, ge), w = D(a, "onStateChange", 3, ge), O = D(a, "loop", 3, !1), k = D(a, "shouldFilter", 3, !0), A = D(a, "filter", 3, bt), te = D(a, "label", 3, ""), M = D(a, "vimBindings", 3, !0), ne = D(a, "disablePointerSelection", 3, !1), P = D(a, "disableInitialScroll", 3, !1), re = D(a, "columns", 3, null), ie = S(a, Ye), I = Re.create({
		id: F(() => g()),
		ref: F(() => _(), (e) => _(e)),
		filter: F(() => A()),
		shouldFilter: F(() => k()),
		loop: F(() => O()),
		value: F(() => v(), (e) => {
			v() !== e && (v(e), b()(e));
		}),
		vimBindings: F(() => M()),
		disablePointerSelection: F(() => ne()),
		disableInitialScroll: F(() => P()),
		onStateChange: F(() => w()),
		columns: F(() => re())
	}), L = (e) => I.updateSelectedToIndex(e), ae = (e) => I.updateSelectedByGroup(e), oe = (e) => I.updateSelectedByItem(e), se = () => I.getValidItems(), ce = t(() => N(ie, I.props));
	var le = {
		updateSelectedToIndex: L,
		updateSelectedByGroup: ae,
		updateSelectedByItem: oe,
		getValidItems: se
	}, ue = E(), de = T(ue), fe = (e) => {
		var t = Xe(), n = T(t);
		c(n);
		var r = x(n, 2);
		i(r, () => a.child, () => ({ props: C(ce) })), o(e, t);
	}, pe = (e) => {
		var t = Ze();
		j(t, () => ({ ...C(ce) }));
		var n = y(t);
		c(n);
		var s = x(n, 2);
		i(s, () => a.children ?? r), d(t), o(e, t);
	};
	return p(de, (e) => {
		a.child ? e(fe) : e(pe, -1);
	}), o(e, ue), n(le);
}
var $e = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"value",
	"disabled",
	"children",
	"child",
	"onSelect",
	"forceMount",
	"keywords"
]), et = a("<div><!></div>"), tt = a("<div style=\"display: contents;\" data-item-wrapper=\"\"><!></div>");
function nt(a, s) {
	let c = m();
	u(s, !0);
	let l = D(s, "id", 19, () => R(c)), f = D(s, "ref", 15, null), h = D(s, "value", 3, ""), g = D(s, "disabled", 3, !1), _ = D(s, "onSelect", 3, ge), v = D(s, "forceMount", 3, !1), b = D(s, "keywords", 19, () => []), x = S(s, $e), w = He.create({
		id: F(() => l()),
		ref: F(() => f(), (e) => f(e)),
		value: F(() => h()),
		disabled: F(() => g()),
		onSelect: F(() => _()),
		forceMount: F(() => v()),
		keywords: F(() => b())
	}), O = t(() => N(x, w.props));
	var k = E(), A = T(k);
	e(A, () => w.root.key, (e) => {
		var t = tt(), n = y(t), a = (e) => {
			var t = E(), n = T(t), a = (e) => {
				var t = E(), n = T(t);
				i(n, () => s.child, () => ({ props: C(O) })), o(e, t);
			}, c = (e) => {
				var t = et();
				j(t, () => ({ ...C(O) }));
				var n = y(t);
				i(n, () => s.children ?? r), d(t), o(e, t);
			};
			p(n, (e) => {
				s.child ? e(a) : e(c, -1);
			}), o(e, t);
		};
		p(n, (e) => {
			w.shouldRender && e(a);
		}), d(t), ee(() => te(t, "data-value", w.trueValue)), o(e, t);
	}), o(a, k), n();
}
var rt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"aria-label"
]), it = a("<div><!></div>");
function at(a, s) {
	let c = m();
	u(s, !0);
	let l = D(s, "id", 19, () => R(c)), f = D(s, "ref", 15, null), h = S(s, rt), g = We.create({
		id: F(() => l()),
		ref: F(() => f(), (e) => f(e)),
		ariaLabel: F(() => s["aria-label"] ?? "Suggestions...")
	}), _ = t(() => N(h, g.props));
	var v = E(), b = T(v);
	e(b, () => g.root.opts.shouldFilter.current === !1 || g.root._commandState.search === "", (e) => {
		var t = E(), n = T(t), a = (e) => {
			var t = E(), n = T(t);
			i(n, () => s.child, () => ({ props: C(_) })), o(e, t);
		}, c = (e) => {
			var t = it();
			j(t, () => ({ ...C(_) }));
			var n = y(t);
			i(n, () => s.children ?? r), d(t), o(e, t);
		};
		p(n, (e) => {
			s.child ? e(a) : e(c, -1);
		}), o(e, t);
	}), o(a, v), n();
}
var ot = 1, st = .9, ct = .8, lt = .17, ut = .1, dt = .999, ft = .9999, pt = .99, mt = /[\\/_+.#"@[({&]/, ht = /[\\/_+.#"@[({&]/g, gt = /[\s-]/, _t = /[\s-]/g;
function vt(e, t, n, r, i, a, o) {
	if (a === t.length) return i === e.length ? ot : pt;
	let s = `${i},${a}`;
	if (o[s] !== void 0) return o[s];
	let c = r.charAt(a), l = n.indexOf(c, i), u = 0, d, f, p, m;
	for (; l >= 0;) d = vt(e, t, n, r, l + 1, a + 1, o), d > u && (l === i ? d *= ot : mt.test(e.charAt(l - 1)) ? (d *= ct, p = e.slice(i, l - 1).match(ht), p && i > 0 && (d *= dt ** p.length)) : gt.test(e.charAt(l - 1)) ? (d *= st, m = e.slice(i, l - 1).match(_t), m && i > 0 && (d *= dt ** m.length)) : (d *= lt, i > 0 && (d *= dt ** (l - i))), e.charAt(l) !== t.charAt(a) && (d *= ft)), (d < ut && n.charAt(l - 1) === r.charAt(a + 1) || r.charAt(a + 1) === r.charAt(a) && n.charAt(l - 1) !== r.charAt(a)) && (f = vt(e, t, n, r, l + 1, a + 2, o), f * ut > d && (d = f * ut)), d > u && (u = d), l = n.indexOf(c, l + 1);
	return o[s] = u, u;
}
function yt(e) {
	return e.toLowerCase().replace(_t, " ");
}
function bt(e, t, n) {
	return e = n && n.length > 0 ? `${`${e} ${n?.join(" ")}`}` : e, vt(e, t, yt(e), yt(t), 0, 0, {});
}
var xt = null, U = /* @__PURE__ */ new WeakMap();
function St() {
	return xt ??= new ResizeObserver((e) => {
		for (let t of e) {
			let e = U.get(t.target);
			if (e) for (let t of [...e]) t();
		}
	}), xt;
}
function Ct(e, t) {
	let n = U.get(e);
	return n === void 0 ? (n = /* @__PURE__ */ new Set(), U.set(e, n), n.add(t), St().observe(e)) : (n.add(t), t()), () => {
		let n = U.get(e);
		n && (n.delete(t), !n.size && (U.delete(e), xt?.unobserve(e)));
	};
}
var wt = class {
	#e;
	#t;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.handler = this.handler.bind(this), k(this.handler);
	}
	handler() {
		let e = 0, t = this.#e();
		if (!t) return;
		let n = Ct(t, () => {
			cancelAnimationFrame(e), e = window.requestAnimationFrame(this.#t);
		});
		return () => {
			window.cancelAnimationFrame(e), n();
		};
	}
}, Tt = class {
	opts;
	present;
	#e;
	#t = _(!1);
	#n = !1;
	#r = _(void 0);
	#i = null;
	constructor(e) {
		this.opts = e, this.present = this.opts.open, A(this.#t, e.open.current, !0), this.#e = new fe({
			ref: this.opts.ref,
			afterTick: this.opts.open
		}), de(() => this.#o()), L(() => this.present.current, (e) => {
			this.#n ? (this.#o(), e && A(this.#t, !0), A(this.#r, e ? "starting" : "ending", !0), e && (this.#i = window.requestAnimationFrame(() => {
				this.#i = null, this.present.current && A(this.#r, void 0);
			})), this.#e.run(() => {
				e === this.present.current && (e || A(this.#t, !1), A(this.#r, void 0));
			})) : this.#n = !0;
		});
	}
	#a = t(() => C(this.#t));
	get isPresent() {
		return C(this.#a);
	}
	set isPresent(e) {
		A(this.#a, e);
	}
	get transitionStatus() {
		return C(this.#r);
	}
	#o() {
		this.#i !== null && (window.cancelAnimationFrame(this.#i), this.#i = null);
	}
};
function Et(e, t) {
	u(t, !0);
	let a = new Tt({
		open: F(() => t.open),
		ref: w(() => t.ref)
	});
	var s = E(), c = T(s), l = (e) => {
		var n = E(), s = T(n);
		i(s, () => t.presence ?? r, () => ({
			present: a.isPresent,
			transitionStatus: a.transitionStatus
		})), o(e, n);
	};
	p(c, (e) => {
		(t.forceMount || t.open || a.isPresent) && e(l);
	}), o(e, s), n();
}
function Dt(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var Ot = class {
	state;
	#e;
	constructor(e, t) {
		this.state = se(e), this.#e = t, this.dispatch = this.dispatch.bind(this);
	}
	#t(e) {
		return this.#e[this.state.current][e] ?? this.state.current;
	}
	dispatch(e) {
		this.state.current = this.#t(e);
	}
}, kt = ce({
	component: "scroll-area",
	parts: [
		"root",
		"viewport",
		"corner",
		"thumb",
		"scrollbar"
	]
}), At = new P("ScrollArea.Root"), W = new P("ScrollArea.Scrollbar"), jt = new P("ScrollArea.ScrollbarVisible"), Mt = new P("ScrollArea.ScrollbarAxis"), Nt = new P("ScrollArea.ScrollbarShared"), Pt = class e {
	static create(t) {
		return At.set(new e(t));
	}
	opts;
	attachment;
	#e = _(null);
	get scrollAreaNode() {
		return C(this.#e);
	}
	set scrollAreaNode(e) {
		A(this.#e, e, !0);
	}
	#t = _(null);
	get viewportNode() {
		return C(this.#t);
	}
	set viewportNode(e) {
		A(this.#t, e, !0);
	}
	#n = _(null);
	get contentNode() {
		return C(this.#n);
	}
	set contentNode(e) {
		A(this.#n, e, !0);
	}
	#r = _(null);
	get scrollbarXNode() {
		return C(this.#r);
	}
	set scrollbarXNode(e) {
		A(this.#r, e, !0);
	}
	#i = _(null);
	get scrollbarYNode() {
		return C(this.#i);
	}
	set scrollbarYNode(e) {
		A(this.#i, e, !0);
	}
	#a = _(0);
	get cornerWidth() {
		return C(this.#a);
	}
	set cornerWidth(e) {
		A(this.#a, e, !0);
	}
	#o = _(0);
	get cornerHeight() {
		return C(this.#o);
	}
	set cornerHeight(e) {
		A(this.#o, e, !0);
	}
	#s = _(!1);
	get scrollbarXEnabled() {
		return C(this.#s);
	}
	set scrollbarXEnabled(e) {
		A(this.#s, e, !0);
	}
	#c = _(!1);
	get scrollbarYEnabled() {
		return C(this.#c);
	}
	set scrollbarYEnabled(e) {
		A(this.#c, e, !0);
	}
	domContext;
	constructor(e) {
		this.opts = e, this.attachment = M(e.ref, (e) => this.scrollAreaNode = e), this.domContext = new le(e.ref);
	}
	#l = t(() => ({
		id: this.opts.id.current,
		dir: this.opts.dir.current,
		style: {
			position: "relative",
			"--bits-scroll-area-corner-height": `${this.cornerHeight}px`,
			"--bits-scroll-area-corner-width": `${this.cornerWidth}px`
		},
		[kt.root]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#l);
	}
	set props(e) {
		A(this.#l, e);
	}
}, Ft = class e {
	static create(t) {
		return new e(t, At.get());
	}
	opts;
	root;
	attachment;
	#e = se(Se());
	#t = se(null);
	contentAttachment = M(this.#t, (e) => this.root.contentNode = e);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = M(e.ref, (e) => this.root.viewportNode = e);
	}
	#n = t(() => ({
		id: this.opts.id.current,
		style: {
			overflowX: this.root.scrollbarXEnabled ? "scroll" : "hidden",
			overflowY: this.root.scrollbarYEnabled ? "scroll" : "hidden"
		},
		[kt.viewport]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#n);
	}
	set props(e) {
		A(this.#n, e);
	}
	#r = t(() => ({
		id: this.#e.current,
		"data-scroll-area-content": "",
		style: { minWidth: this.root.scrollbarXEnabled ? "fit-content" : void 0 },
		...this.contentAttachment
	}));
	get contentProps() {
		return C(this.#r);
	}
	set contentProps(e) {
		A(this.#r, e);
	}
}, It = class e {
	static create(t) {
		return W.set(new e(t, At.get()));
	}
	opts;
	root;
	#e = t(() => this.opts.orientation.current === "horizontal");
	get isHorizontal() {
		return C(this.#e);
	}
	set isHorizontal(e) {
		A(this.#e, e);
	}
	#t = _(!1);
	get hasThumb() {
		return C(this.#t);
	}
	set hasThumb(e) {
		A(this.#t, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, L(() => this.isHorizontal, (e) => e ? (this.root.scrollbarXEnabled = !0, () => {
			this.root.scrollbarXEnabled = !1;
		}) : (this.root.scrollbarYEnabled = !0, () => {
			this.root.scrollbarYEnabled = !1;
		}));
	}
}, Lt = class e {
	static create() {
		return new e(W.get());
	}
	scrollbar;
	root;
	#e = _(!1);
	get isVisible() {
		return C(this.#e);
	}
	set isVisible(e) {
		A(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, k(() => {
			let e = this.root.scrollAreaNode, t = this.root.opts.scrollHideDelay.current, n = 0;
			if (!e) return;
			let r = ie(O(e, "pointerenter", () => {
				this.root.domContext.clearTimeout(n), w(() => this.isVisible = !0);
			}), O(e, "pointerleave", () => {
				n && this.root.domContext.clearTimeout(n), n = this.root.domContext.setTimeout(() => {
					w(() => {
						this.scrollbar.hasThumb = !1, this.isVisible = !1;
					});
				}, t);
			}));
			return () => {
				this.root.domContext.getWindow().clearTimeout(n), r();
			};
		});
	}
	#t = t(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return C(this.#t);
	}
	set props(e) {
		A(this.#t, e);
	}
}, Rt = class e {
	static create() {
		return new e(W.get());
	}
	scrollbar;
	root;
	machine = new Ot("hidden", {
		hidden: { SCROLL: "scrolling" },
		scrolling: {
			SCROLL_END: "idle",
			POINTER_ENTER: "interacting"
		},
		interacting: {
			SCROLL: "interacting",
			POINTER_LEAVE: "idle"
		},
		idle: {
			HIDE: "hidden",
			SCROLL: "scrolling",
			POINTER_ENTER: "interacting"
		}
	});
	#e = t(() => this.machine.state.current === "hidden");
	get isHidden() {
		return C(this.#e);
	}
	set isHidden(e) {
		A(this.#e, e);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = ne(() => this.machine.dispatch("SCROLL_END"), 100);
		k(() => {
			let e = this.machine.state.current, t = this.root.opts.scrollHideDelay.current;
			if (e === "idle") {
				let e = this.root.domContext.setTimeout(() => this.machine.dispatch("HIDE"), t);
				return () => this.root.domContext.clearTimeout(e);
			}
		}), k(() => {
			let e = this.root.viewportNode;
			if (!e) return;
			let n = this.scrollbar.isHorizontal ? "scrollLeft" : "scrollTop", r = e[n];
			return O(e, "scroll", () => {
				let i = e[n];
				r !== i && (this.machine.dispatch("SCROLL"), t()), r = i;
			});
		}), this.onpointerenter = this.onpointerenter.bind(this), this.onpointerleave = this.onpointerleave.bind(this);
	}
	onpointerenter(e) {
		this.machine.dispatch("POINTER_ENTER");
	}
	onpointerleave(e) {
		this.machine.dispatch("POINTER_LEAVE");
	}
	#t = t(() => ({
		"data-state": this.machine.state.current === "hidden" ? "hidden" : "visible",
		onpointerenter: this.onpointerenter,
		onpointerleave: this.onpointerleave
	}));
	get props() {
		return C(this.#t);
	}
	set props(e) {
		A(this.#t, e);
	}
}, zt = class e {
	static create() {
		return new e(W.get());
	}
	scrollbar;
	root;
	#e = _(!1);
	get isVisible() {
		return C(this.#e);
	}
	set isVisible(e) {
		A(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = () => {
			let e = this.root.viewportNode;
			if (!e) return;
			let t = e.offsetWidth < e.scrollWidth, n = e.offsetHeight < e.scrollHeight;
			this.isVisible = this.scrollbar.isHorizontal ? t : n;
		};
		new wt(() => this.root.viewportNode, t), new wt(() => this.root.contentNode, t);
	}
	#t = t(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return C(this.#t);
	}
	set props(e) {
		A(this.#t, e);
	}
}, Bt = class e {
	static create() {
		return jt.set(new e(W.get()));
	}
	scrollbar;
	root;
	#e = _(null);
	get thumbNode() {
		return C(this.#e);
	}
	set thumbNode(e) {
		A(this.#e, e, !0);
	}
	#t = _(0);
	get pointerOffset() {
		return C(this.#t);
	}
	set pointerOffset(e) {
		A(this.#t, e, !0);
	}
	#n = _({
		content: 0,
		viewport: 0,
		scrollbar: {
			size: 0,
			paddingStart: 0,
			paddingEnd: 0
		}
	});
	get sizes() {
		return C(this.#n);
	}
	set sizes(e) {
		A(this.#n, e);
	}
	#r = t(() => Kt(this.sizes.viewport, this.sizes.content));
	get thumbRatio() {
		return C(this.#r);
	}
	set thumbRatio(e) {
		A(this.#r, e);
	}
	#i = t(() => this.thumbRatio > 0 && this.thumbRatio < 1);
	get hasThumb() {
		return C(this.#i);
	}
	set hasThumb(e) {
		A(this.#i, e);
	}
	#a = _("");
	get prevTransformStyle() {
		return C(this.#a);
	}
	set prevTransformStyle(e) {
		A(this.#a, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, k(() => {
			this.scrollbar.hasThumb = this.hasThumb;
		}), k(() => {
			!this.scrollbar.hasThumb && this.thumbNode && (this.prevTransformStyle = this.thumbNode.style.transform);
		});
	}
	setSizes(e) {
		this.sizes = e;
	}
	getScrollPosition(e, t) {
		return Jt({
			pointerPos: e,
			pointerOffset: this.pointerOffset,
			sizes: this.sizes,
			dir: t
		});
	}
	onThumbPointerUp() {
		this.pointerOffset = 0;
	}
	onThumbPointerDown(e) {
		this.pointerOffset = e;
	}
	xOnThumbPositionChange() {
		if (!(this.root.viewportNode && this.thumbNode)) return;
		let e = this.root.viewportNode.scrollLeft, t = `translate3d(${Yt({
			scrollPos: e,
			sizes: this.sizes,
			dir: this.root.opts.dir.current
		})}px, 0, 0)`;
		this.thumbNode.style.transform = t, this.prevTransformStyle = t;
	}
	xOnWheelScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollLeft = e);
	}
	xOnDragScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollLeft = this.getScrollPosition(e, this.root.opts.dir.current));
	}
	yOnThumbPositionChange() {
		if (!(this.root.viewportNode && this.thumbNode)) return;
		let e = this.root.viewportNode.scrollTop, t = `translate3d(0, ${Yt({
			scrollPos: e,
			sizes: this.sizes
		})}px, 0)`;
		this.thumbNode.style.transform = t, this.prevTransformStyle = t;
	}
	yOnWheelScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollTop = e);
	}
	yOnDragScroll(e) {
		this.root.viewportNode && (this.root.viewportNode.scrollTop = this.getScrollPosition(e, this.root.opts.dir.current));
	}
}, Vt = class e {
	static create(t) {
		return Mt.set(new e(t, jt.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = _();
	get computedStyle() {
		return C(this.#e);
	}
	set computedStyle(e) {
		A(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = M(this.scrollbar.opts.ref, (e) => this.root.scrollbarXNode = e), k(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), k(() => {
			this.onResize();
		});
	}
	onThumbPointerDown = (e) => {
		this.scrollbarVis.onThumbPointerDown(e.x);
	};
	onDragScroll = (e) => {
		this.scrollbarVis.xOnDragScroll(e.x);
	};
	onThumbPointerUp = () => {
		this.scrollbarVis.onThumbPointerUp();
	};
	onThumbPositionChange = () => {
		this.scrollbarVis.xOnThumbPositionChange();
	};
	onWheelScroll = (e, t) => {
		if (!this.root.viewportNode) return;
		let n = this.root.viewportNode.scrollLeft + e.deltaX;
		this.scrollbarVis.xOnWheelScroll(n), Zt(n, t) && e.preventDefault();
	};
	onResize = () => {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollWidth,
			viewport: this.root.viewportNode.offsetWidth,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientWidth,
				paddingStart: Gt(this.computedStyle.paddingLeft),
				paddingEnd: Gt(this.computedStyle.paddingRight)
			}
		});
	};
	#t = t(() => qt(this.scrollbarVis.sizes));
	get thumbSize() {
		return C(this.#t);
	}
	set thumbSize(e) {
		A(this.#t, e);
	}
	#n = t(() => ({
		id: this.scrollbar.opts.id.current,
		"data-orientation": "horizontal",
		style: {
			bottom: 0,
			left: this.root.opts.dir.current === "rtl" ? "var(--bits-scroll-area-corner-width)" : 0,
			right: this.root.opts.dir.current === "ltr" ? "var(--bits-scroll-area-corner-width)" : 0,
			"--bits-scroll-area-thumb-width": `${this.thumbSize}px`
		},
		...this.attachment
	}));
	get props() {
		return C(this.#n);
	}
	set props(e) {
		A(this.#n, e);
	}
}, Ht = class e {
	static create(t) {
		return Mt.set(new e(t, jt.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = _();
	get computedStyle() {
		return C(this.#e);
	}
	set computedStyle(e) {
		A(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = M(this.scrollbar.opts.ref, (e) => this.root.scrollbarYNode = e), k(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), k(() => {
			this.onResize();
		}), this.onThumbPointerDown = this.onThumbPointerDown.bind(this), this.onDragScroll = this.onDragScroll.bind(this), this.onThumbPointerUp = this.onThumbPointerUp.bind(this), this.onThumbPositionChange = this.onThumbPositionChange.bind(this), this.onWheelScroll = this.onWheelScroll.bind(this), this.onResize = this.onResize.bind(this);
	}
	onThumbPointerDown(e) {
		this.scrollbarVis.onThumbPointerDown(e.y);
	}
	onDragScroll(e) {
		this.scrollbarVis.yOnDragScroll(e.y);
	}
	onThumbPointerUp() {
		this.scrollbarVis.onThumbPointerUp();
	}
	onThumbPositionChange() {
		this.scrollbarVis.yOnThumbPositionChange();
	}
	onWheelScroll(e, t) {
		if (!this.root.viewportNode) return;
		let n = this.root.viewportNode.scrollTop + e.deltaY;
		this.scrollbarVis.yOnWheelScroll(n), Zt(n, t) && e.preventDefault();
	}
	onResize() {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollHeight,
			viewport: this.root.viewportNode.offsetHeight,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientHeight,
				paddingStart: Gt(this.computedStyle.paddingTop),
				paddingEnd: Gt(this.computedStyle.paddingBottom)
			}
		});
	}
	#t = t(() => qt(this.scrollbarVis.sizes));
	get thumbSize() {
		return C(this.#t);
	}
	set thumbSize(e) {
		A(this.#t, e);
	}
	#n = t(() => ({
		id: this.scrollbar.opts.id.current,
		"data-orientation": "vertical",
		style: {
			top: 0,
			right: this.root.opts.dir.current === "ltr" ? 0 : void 0,
			left: this.root.opts.dir.current === "rtl" ? 0 : void 0,
			bottom: "var(--bits-scroll-area-corner-height)",
			"--bits-scroll-area-thumb-height": `${this.thumbSize}px`
		},
		...this.attachment
	}));
	get props() {
		return C(this.#n);
	}
	set props(e) {
		A(this.#n, e);
	}
}, Ut = class e {
	static create() {
		return Nt.set(new e(Mt.get()));
	}
	scrollbarState;
	root;
	scrollbarVis;
	scrollbar;
	#e = _(null);
	get rect() {
		return C(this.#e);
	}
	set rect(e) {
		A(this.#e, e);
	}
	#t = _("");
	get prevWebkitUserSelect() {
		return C(this.#t);
	}
	set prevWebkitUserSelect(e) {
		A(this.#t, e, !0);
	}
	handleResize;
	handleThumbPositionChange;
	handleWheelScroll;
	handleThumbPointerDown;
	handleThumbPointerUp;
	#n = t(() => this.scrollbarVis.sizes.content - this.scrollbarVis.sizes.viewport);
	get maxScrollPos() {
		return C(this.#n);
	}
	set maxScrollPos(e) {
		A(this.#n, e);
	}
	constructor(e) {
		this.scrollbarState = e, this.root = e.root, this.scrollbarVis = e.scrollbarVis, this.scrollbar = e.scrollbarVis.scrollbar, this.handleResize = () => this.scrollbarState.onResize(), this.handleThumbPositionChange = this.scrollbarState.onThumbPositionChange, this.handleWheelScroll = this.scrollbarState.onWheelScroll, this.handleThumbPointerDown = this.scrollbarState.onThumbPointerDown, this.handleThumbPointerUp = this.scrollbarState.onThumbPointerUp, k(() => {
			let e = this.maxScrollPos, t = this.scrollbar.opts.ref.current;
			return this.root.viewportNode, O(this.root.domContext.getDocument(), "wheel", (n) => {
				let r = n.target;
				t?.contains(r) && this.handleWheelScroll(n, e);
			}, { passive: !1 });
		}), v(() => {
			this.scrollbarVis.sizes, w(() => this.handleThumbPositionChange());
		}), new wt(() => this.scrollbar.opts.ref.current, this.handleResize), new wt(() => this.root.contentNode, this.handleResize), this.onpointerdown = this.onpointerdown.bind(this), this.onpointermove = this.onpointermove.bind(this), this.onpointerup = this.onpointerup.bind(this), this.onlostpointercapture = this.onlostpointercapture.bind(this);
	}
	handleDragScroll(e) {
		if (!this.rect) return;
		let t = e.clientX - this.rect.left, n = e.clientY - this.rect.top;
		this.scrollbarState.onDragScroll({
			x: t,
			y: n
		});
	}
	#r() {
		this.rect !== null && (this.root.domContext.getDocument().body.style.webkitUserSelect = this.prevWebkitUserSelect, this.root.viewportNode && (this.root.viewportNode.style.scrollBehavior = ""), this.rect = null);
	}
	onpointerdown(e) {
		e.button === 0 && (e.target.setPointerCapture(e.pointerId), this.rect = this.scrollbar.opts.ref.current?.getBoundingClientRect() ?? null, this.prevWebkitUserSelect = this.root.domContext.getDocument().body.style.webkitUserSelect, this.root.domContext.getDocument().body.style.webkitUserSelect = "none", this.root.viewportNode && (this.root.viewportNode.style.scrollBehavior = "auto"), this.handleDragScroll(e));
	}
	onpointermove(e) {
		this.handleDragScroll(e);
	}
	onpointerup(e) {
		let t = e.target;
		t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), this.#r();
	}
	onlostpointercapture(e) {
		this.#r();
	}
	#i = t(() => N({
		...this.scrollbarState.props,
		style: {
			position: "absolute",
			...this.scrollbarState.props.style
		},
		[kt.scrollbar]: "",
		onpointerdown: this.onpointerdown,
		onpointermove: this.onpointermove,
		onpointerup: this.onpointerup,
		onlostpointercapture: this.onlostpointercapture
	}));
	get props() {
		return C(this.#i);
	}
	set props(e) {
		A(this.#i, e);
	}
}, Wt = class e {
	static create(t) {
		return new e(t, Nt.get());
	}
	opts;
	scrollbarState;
	attachment;
	#e;
	#t = _();
	#n = ne(() => {
		C(this.#t) && (C(this.#t)(), A(this.#t, void 0));
	}, 100);
	constructor(e, t) {
		this.opts = e, this.scrollbarState = t, this.#e = t.root, this.attachment = M(this.opts.ref, (e) => this.scrollbarState.scrollbarVis.thumbNode = e), k(() => {
			let e = this.#e.viewportNode;
			return e ? (w(() => this.scrollbarState.handleThumbPositionChange()), O(e, "scroll", () => {
				if (this.#n(), !C(this.#t)) {
					let t = Qt(e, this.scrollbarState.handleThumbPositionChange);
					A(this.#t, t, !0), this.scrollbarState.handleThumbPositionChange();
				}
			})) : void 0;
		}), this.onpointerdowncapture = this.onpointerdowncapture.bind(this), this.onpointerup = this.onpointerup.bind(this);
	}
	onpointerdowncapture(e) {
		let t = e.target;
		if (!t) return;
		let n = t.getBoundingClientRect(), r = e.clientX - n.left, i = e.clientY - n.top;
		this.scrollbarState.handleThumbPointerDown({
			x: r,
			y: i
		});
	}
	onpointerup(e) {
		this.scrollbarState.handleThumbPointerUp();
	}
	#r = t(() => ({
		id: this.opts.id.current,
		"data-state": this.scrollbarState.scrollbarVis.hasThumb ? "visible" : "hidden",
		style: {
			width: "var(--bits-scroll-area-thumb-width)",
			height: "var(--bits-scroll-area-thumb-height)",
			transform: this.scrollbarState.scrollbarVis.prevTransformStyle
		},
		onpointerdowncapture: this.onpointerdowncapture,
		onpointerup: this.onpointerup,
		[kt.thumb]: "",
		...this.attachment
	}));
	get props() {
		return C(this.#r);
	}
	set props(e) {
		A(this.#r, e);
	}
};
function Gt(e) {
	return e ? Number.parseInt(e, 10) : 0;
}
function Kt(e, t) {
	let n = e / t;
	return Number.isNaN(n) ? 0 : n;
}
function qt(e) {
	let t = Kt(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
	return Math.max(r, 18);
}
function Jt({ pointerPos: e, pointerOffset: t, sizes: n, dir: r = "ltr" }) {
	let i = qt(n), a = i / 2, o = t || a, s = i - o, c = n.scrollbar.paddingStart + o, l = n.scrollbar.size - n.scrollbar.paddingEnd - s, u = n.content - n.viewport, d = r === "ltr" ? [0, u] : [u * -1, 0];
	return Xt([c, l], d)(e);
}
function Yt({ scrollPos: e, sizes: t, dir: n = "ltr" }) {
	let r = qt(t), i = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - i, o = t.content - t.viewport, s = a - r, c = n === "ltr" ? [0, o] : [o * -1, 0], l = Dt(e, c[0], c[1]);
	return Xt([0, o], [0, s])(l);
}
function Xt(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
function Zt(e, t) {
	return e > 0 && e < t;
}
function Qt(e, t) {
	let n = {
		left: e.scrollLeft,
		top: e.scrollTop
	}, r = 0, i = re(e);
	return (function a() {
		let o = {
			left: e.scrollLeft,
			top: e.scrollTop
		}, s = n.left !== o.left, c = n.top !== o.top;
		(s || c) && t(), n = o, r = i.requestAnimationFrame(a);
	})(), () => i.cancelAnimationFrame(r);
}
var $t = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"type",
	"dir",
	"scrollHideDelay",
	"children",
	"child"
]), en = a("<div><!></div>");
function tn(e, a) {
	let s = m();
	u(a, !0);
	let c = D(a, "ref", 15, null), l = D(a, "id", 19, () => R(s)), f = D(a, "type", 3, "hover"), h = D(a, "dir", 3, "ltr"), g = D(a, "scrollHideDelay", 3, 600), _ = S(a, $t), v = Pt.create({
		type: F(() => f()),
		dir: F(() => h()),
		scrollHideDelay: F(() => g()),
		id: F(() => l()),
		ref: F(() => c(), (e) => c(e))
	}), b = t(() => N(_, v.props));
	var x = E(), ee = T(x), w = (e) => {
		var t = E(), n = T(t);
		i(n, () => a.child, () => ({ props: C(b) })), o(e, t);
	}, O = (e) => {
		var t = en();
		j(t, () => ({ ...C(b) }));
		var n = y(t);
		i(n, () => a.children ?? r), d(t), o(e, t);
	};
	p(ee, (e) => {
		a.child ? e(w) : e(O, -1);
	}), o(e, x), n();
}
var nn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"children"
]), rn = a("<div><div><!></div></div>"), an = {
	hash: "svelte-1gl71oa",
	code: "\n	/* Hide scrollbars cross browser and enable momentum scroll for touch devices */[data-scroll-area-viewport] {scrollbar-width:none !important;-ms-overflow-style:none !important;-webkit-overflow-scrolling:touch !important;}[data-scroll-area-viewport]::-webkit-scrollbar {display:none !important;}:where([data-scroll-area-viewport]) {display:flex;flex-direction:column;align-items:stretch;}:where([data-scroll-area-content]) {flex-grow:1;}"
};
function on(e, a) {
	let c = m();
	u(a, !0), s(e, an);
	let l = D(a, "ref", 15, null), f = D(a, "id", 19, () => R(c)), p = S(a, nn), h = Ft.create({
		id: F(() => f()),
		ref: F(() => l(), (e) => l(e))
	}), g = t(() => N(p, h.props)), _ = t(() => N({}, h.contentProps));
	var v = rn();
	j(v, () => ({ ...C(g) }));
	var b = y(v);
	j(b, () => ({ ...C(_) }));
	var x = y(b);
	i(x, () => a.children ?? r), d(b), d(v), o(e, v), n();
}
var sn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children"
]), cn = a("<div><!></div>");
function ln(e, a) {
	u(a, !0);
	let s = S(a, sn), c = Ut.create(), l = t(() => N(s, c.props));
	var f = E(), m = T(f), h = (e) => {
		var t = E(), n = T(t);
		i(n, () => a.child, () => ({ props: C(l) })), o(e, t);
	}, g = (e) => {
		var t = cn();
		j(t, () => ({ ...C(l) }));
		var n = y(t);
		i(n, () => a.children ?? r), d(t), o(e, t);
	};
	p(m, (e) => {
		a.child ? e(h) : e(g, -1);
	}), o(e, f), n();
}
var un = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function dn(e, r) {
	u(r, !0);
	let i = S(r, un), a = new ae(), o = Vt.create({ mounted: F(() => a.current) }), s = t(() => N(i, o.props));
	ln(e, g(() => C(s))), n();
}
var fn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function pn(e, r) {
	u(r, !0);
	let i = S(r, fn), a = new ae(), o = Ht.create({ mounted: F(() => a.current) }), s = t(() => N(i, o.props));
	ln(e, g(() => C(s))), n();
}
var mn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function hn(e, t) {
	u(t, !0);
	let r = S(t, mn), i = Bt.create();
	var a = E(), s = T(a), c = (e) => {
		dn(e, g(() => r));
	}, l = (e) => {
		pn(e, g(() => r));
	};
	p(s, (e) => {
		i.scrollbar.opts.orientation.current === "horizontal" ? e(c) : e(l, -1);
	}), o(e, a), n();
}
var gn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function _n(e, r) {
	u(r, !0);
	let i = D(r, "forceMount", 3, !1), a = S(r, gn), o = zt.create(), s = t(() => N(a, o.props));
	{
		let n = (e) => {
			hn(e, g(() => C(s)));
		}, r = t(() => i() || o.isVisible);
		Et(e, {
			get open() {
				return C(r);
			},
			get ref() {
				return o.scrollbar.opts.ref;
			},
			presence: n,
			$$slots: { presence: !0 }
		});
	}
	n();
}
var vn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function yn(e, r) {
	u(r, !0);
	let i = D(r, "forceMount", 3, !1), a = S(r, vn), o = Rt.create(), s = t(() => N(a, o.props));
	{
		let n = (e) => {
			hn(e, g(() => C(s)));
		}, r = t(() => i() || !o.isHidden);
		Et(e, g(() => C(s), {
			get open() {
				return C(r);
			},
			get ref() {
				return o.scrollbar.opts.ref;
			},
			presence: n,
			$$slots: { presence: !0 }
		}));
	}
	n();
}
var bn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function xn(e, r) {
	u(r, !0);
	let i = D(r, "forceMount", 3, !1), a = S(r, bn), o = Lt.create(), s = zt.create(), c = t(() => N(a, o.props, s.props, { "data-state": o.isVisible ? "visible" : "hidden" })), l = t(() => i() || o.isVisible && s.isVisible);
	Et(e, {
		get open() {
			return C(l);
		},
		get ref() {
			return s.scrollbar.opts.ref;
		},
		presence: (e) => {
			hn(e, g(() => C(c)));
		},
		$$slots: { presence: !0 }
	}), n();
}
var Sn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation"
]);
function Cn(e, r) {
	let i = m();
	u(r, !0);
	let a = D(r, "ref", 15, null), s = D(r, "id", 19, () => R(i)), c = S(r, Sn), l = It.create({
		orientation: F(() => r.orientation),
		id: F(() => s()),
		ref: F(() => a(), (e) => a(e))
	}), d = t(() => l.root.opts.type.current);
	var f = E(), h = T(f), _ = (e) => {
		xn(e, g(() => c, { get id() {
			return s();
		} }));
	}, v = (e) => {
		yn(e, g(() => c, { get id() {
			return s();
		} }));
	}, y = (e) => {
		_n(e, g(() => c, { get id() {
			return s();
		} }));
	}, b = (e) => {
		hn(e, g(() => c, { get id() {
			return s();
		} }));
	};
	p(h, (e) => {
		C(d) === "hover" ? e(_) : C(d) === "scroll" ? e(v, 1) : C(d) === "auto" ? e(y, 2) : C(d) === "always" && e(b, 3);
	}), o(e, f), n();
}
var wn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children",
	"present"
]), Tn = a("<div><!></div>");
function En(e, a) {
	u(a, !0);
	let s = D(a, "ref", 15, null), c = S(a, wn), l = new ae(), f = Wt.create({
		id: F(() => a.id),
		ref: F(() => s(), (e) => s(e)),
		mounted: F(() => l.current)
	}), m = t(() => N(c, f.props, { style: { hidden: !a.present } }));
	var h = E(), g = T(h), _ = (e) => {
		var t = E(), n = T(t);
		i(n, () => a.child, () => ({ props: C(m) })), o(e, t);
	}, v = (e) => {
		var t = Tn();
		j(t, () => ({ ...C(m) }));
		var n = y(t);
		i(n, () => a.children ?? r), d(t), o(e, t);
	};
	p(g, (e) => {
		a.child ? e(_) : e(v, -1);
	}), o(e, h), n();
}
var Dn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"forceMount"
]);
function On(e, r) {
	let i = m();
	u(r, !0);
	let a = D(r, "id", 19, () => R(i)), o = D(r, "ref", 15, null), s = D(r, "forceMount", 3, !1), c = S(r, Dn), l = jt.get();
	{
		let n = (e, t) => {
			let n = () => (t?.()).present;
			En(e, g(() => c, {
				get id() {
					return a();
				},
				get present() {
					return n();
				},
				get ref() {
					return o();
				},
				set ref(e) {
					o(e);
				}
			}));
		}, r = t(() => s() || l.hasThumb);
		Et(e, {
			get open() {
				return C(r);
			},
			get ref() {
				return l.scrollbar.opts.ref;
			},
			presence: n,
			$$slots: { presence: !0 }
		});
	}
	n();
}
var G = _([]), K = _(!1), q = _(null), J = _(null), Y = null, kn = 0, X = null, Z = 0, Q = 0, An = 0, jn = /* @__PURE__ */ new Map();
function Mn(e) {
	return X !== e && (X = e, Z += 1), Z;
}
function Nn(e) {
	return Q += 1, {
		loadKey: e,
		ownerEpoch: Mn(e),
		generation: Q
	};
}
function $(e) {
	return X === e.loadKey && Z === e.ownerEpoch && Q === e.generation;
}
function Pn(e) {
	return An += 1, {
		loadKey: e,
		ownerEpoch: Mn(e),
		generation: An,
		foregroundGeneration: Q
	};
}
function Fn(e) {
	return X === e.loadKey && Z === e.ownerEpoch && An === e.generation && Q === e.foregroundGeneration;
}
function In() {
	A(G, []), A(K, !1), A(q, null), A(J, null), Y = null, X = null;
}
function Ln() {
	Z += 1, A(K, !1);
}
function Rn(e) {
	let t = jn.get(e);
	if (t) return t;
	let n = Ee(e).finally(() => {
		jn.delete(e);
	});
	return jn.set(e, n), n;
}
async function zn(e, t) {
	let n = await Rn(e.loadKey);
	return !t() || n.length === 0 ? !1 : (A(G, n), A(q, null), A(J, e.loadKey, !0), !0);
}
var Bn = {
	get items() {
		return C(G);
	},
	get loading() {
		return C(K);
	},
	get error() {
		return C(q);
	},
	async prefetchCache(e) {
		if (!e.pubkey) return;
		let t = e.pubkey;
		if (C(J) === t && C(G).length > 0) return;
		let n = Pn(t);
		try {
			if (C(K) && X === t) return;
			await zn(n, () => Fn(n));
		} catch {}
	},
	async load(e) {
		if (!e.rxNostr || !e.pubkey) {
			Z += 1, In();
			return;
		}
		let t = e.pubkey, n = Nn(t);
		if (!e.force && Y === t && C(G).length > 0) return;
		let r = e.force ? !1 : C(J) === t && C(G).length > 0 || await zn(n, () => $(n));
		if (!$(n)) return;
		A(K, !r), A(q, null), A(J, t, !0);
		let i = kn;
		try {
			let t = await we({
				rxNostr: e.rxNostr,
				pubkey: e.pubkey
			});
			if (!$(n) || (A(G, t), await Te(n.loadKey, t), !$(n))) return;
			De(t.map((e) => e.src)), kn === i && (Y = n.loadKey);
		} catch {
			if (!$(n)) return;
			A(q, "customEmoji.load_failed"), r || A(G, []);
		} finally {
			$(n) && A(K, !1);
		}
	},
	invalidatePendingLoads() {
		Ln();
	},
	markRemoteChanged(e) {
		kn += 1, Y === e && (Y = null);
	},
	reset() {
		Ln(), In(), jn.clear();
	}
};
export { tn as a, Qe as c, Ue as d, on as i, Be as l, On as n, at as o, Cn as r, nt as s, Bn as t, Ve as u };

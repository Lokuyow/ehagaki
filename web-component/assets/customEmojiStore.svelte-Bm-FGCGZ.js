import { At as e, B as t, Ft as n, I as r, It as i, J as a, K as o, Lt as s, M as c, Pt as l, U as u, V as d, X as f, Z as p, _t as m, a as h, dt as g, gt as _, i as v, it as y, kt as b, lt as x, mt as S, ot as C, pt as w, q as T, r as E, tt as D, ut as O, wt as k, x as ee, xt as A, y as j, yt as M } from "./index-client-BT0G1IZp.js";
import { C as N, I as P, M as te, N as F, O as ne, R as re, U as I, h as L, j as R, k as ie, m as ae, q as oe, t as z, v as se, w as ce } from "./create-id-CKC7oW-9.js";
import { t as le } from "./sr-only-styles-zlyS2NpG.js";
import { _ as ue, a as de, c as fe, d as pe, g as me, i as he, l as ge, n as _e, o as ve, p as ye, s as be, t as xe } from "./use-id-C44D_NPk.js";
import { t as Se } from "./after-sleep-k-oCVv1u.js";
import { _ as Ce, h as we, n as Te, o as Ee } from "./customEmoji-Rt5I5VFo.js";
function De(e, t) {
	let n = e.nextElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.nextElementSibling;
	}
}
function Oe(e, t) {
	let n = e.previousElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.previousElementSibling;
	}
}
function ke(e) {
	if (typeof CSS < "u" && typeof CSS.escape == "function") return CSS.escape(e);
	let t = e.length, n = -1, r, i = "", a = e.charCodeAt(0);
	if (t === 1 && a === 45) return "\\" + e;
	for (; ++n < t;) r = e.charCodeAt(n), i += r === 0 ? "�" : r >= 1 && r <= 31 || r === 127 || n === 0 && r >= 48 && r <= 57 || n === 1 && r >= 48 && r <= 57 && a === 45 ? "\\" + r.toString(16) + " " : r >= 128 || r === 45 || r === 95 || r >= 48 && r <= 57 || r >= 65 && r <= 90 || r >= 97 && r <= 122 ? e.charAt(n) : "\\" + e.charAt(n);
	return i;
}
var B = "data-value", V = se({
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
}), H = V.selector("group"), Ae = V.selector("group-items"), je = V.selector("group-heading"), Me = V.selector("item"), Ne = `${V.selector("item")}:not([aria-disabled="true"])`, U = new F("Command.Root"), Pe = new F("Command.List"), Fe = new F("Command.Group"), Ie = {
	search: "",
	value: "",
	filtered: {
		count: 0,
		items: /* @__PURE__ */ new Map(),
		groups: /* @__PURE__ */ new Set()
	}
}, Le = class e {
	static create(t) {
		return U.set(new e(t));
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
	#r = A(0);
	get key() {
		return y(this.#r);
	}
	set key(e) {
		M(this.#r, e, !0);
	}
	#i = A(null);
	get viewportNode() {
		return y(this.#i);
	}
	set viewportNode(e) {
		M(this.#i, e, !0);
	}
	#a = A(null);
	get inputNode() {
		return y(this.#a);
	}
	set inputNode(e) {
		M(this.#a, e, !0);
	}
	#o = A(null);
	get labelNode() {
		return y(this.#o);
	}
	set labelNode(e) {
		M(this.#o, e, !0);
	}
	#s = A(Ie);
	get commandState() {
		return y(this.#s);
	}
	set commandState(e) {
		M(this.#s, e);
	}
	#c = A(m(Ie));
	get _commandState() {
		return y(this.#c);
	}
	set _commandState(e) {
		M(this.#c, e, !0);
	}
	#l() {
		return l(this._commandState);
	}
	#u(e) {
		me(() => {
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
		this.opts = e, this.attachment = N(this.opts.ref);
		let t = {
			...this._commandState,
			value: this.opts.value.current ?? ""
		};
		this._commandState = t, this.commandState = t, this.onkeydown = this.onkeydown.bind(this), ue(() => {
			this.#n = !0;
		});
	}
	#f(e, t) {
		let n = this.opts.filter.current ?? yt;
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
			let t = e.closest(Ae);
			if (t) {
				let n = e.parentElement === t ? e : e.closest(`${Ae} > *`);
				n && t.appendChild(n);
			} else {
				let t = e.parentElement === r ? e : e.closest(`${Ae} > *`);
				t && r?.appendChild(t);
			}
		}
		let a = n.sort((e, t) => t[1] - e[1]);
		for (let e of a) {
			let t = r?.querySelector(`${H}[${B}="${ke(e[0])}"]`);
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
			let e = this.getValidItems().find((e) => e.getAttribute("aria-disabled") !== "true")?.getAttribute(B), t = this.#t && this.opts.disableInitialScroll.current;
			this.setValue(e ?? "", t), this.#t = !1;
		});
	}
	#h(e) {
		me(() => {
			this._commandState.value === e && (this.getValidItems().some((t) => t.getAttribute(B) === e) || this.#m());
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
		return e ? Array.from(e.querySelectorAll(Ne)).filter((e) => !!e) : [];
	}
	getVisibleItems() {
		let e = this.opts.ref.current;
		return e ? Array.from(e.querySelectorAll(Me)).filter((e) => !!e) : [];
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
		let t = e.querySelector(`${Ne}[data-selected]`);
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
						(e?.closest(H)?.querySelector(je))?.scrollIntoView({ block: "nearest" });
						return;
					}
				} else {
					let n = _e(t);
					if (n && n.dataset?.value === e.dataset?.value) {
						let t = e?.closest(H)?.querySelector(je);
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
		t && this.setValue(t.getAttribute(B) ?? "");
	}
	updateSelectedByItem(e) {
		let t = this.#v(), n = this.getValidItems(), r = n.findIndex((e) => e === t), i = n[r + e];
		this.opts.loop.current && (i = r + e < 0 ? n[n.length - 1] : r + e === n.length ? n[0] : n[r + e]), i && this.setValue(i.getAttribute(B) ?? "");
	}
	updateSelectedByGroup(e) {
		let t = this.#v()?.closest(H), n;
		for (; t && !n;) t = e > 0 ? De(t, H) : Oe(t, H), n = t?.querySelector(Ne);
		n ? this.setValue(n.getAttribute(B) ?? "") : this.updateSelectedByItem(e);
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
				let e = t.getAttribute(B);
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
			if (i = e[r]?.ref ?? null, i !== null && Re(i)) i = null;
			else {
				if (i === null) for (let t = e.length - 1; t >= 0; t--) {
					let t = e[e.length - 1];
					if (!(t === void 0 || Re(t.ref))) {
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
				if (i = e[r]?.ref ?? null, i !== null && Re(i)) i = null;
				else {
					if (i === null) for (let t = e.length - 1; t >= 0; t--) {
						let t = e[e.length - 1];
						if (!(t === void 0 || Re(t.ref))) {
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
			case ve:
				this.isGrid ? this.#C(e) : this.#S(e);
				break;
			case fe:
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
			case ge:
				this.isGrid ? this.#O(e) : this.#j(e);
				break;
			case be:
				if (!this.isGrid) break;
				this.#j(e);
				break;
			case ye:
				e.preventDefault(), this.updateSelectedToIndex(0);
				break;
			case "End":
				e.preventDefault(), this.#x();
				break;
			case pe: if (!e.isComposing && e.keyCode !== 229) {
				e.preventDefault();
				let t = this.#v();
				t && t?.click();
			}
		}
	}
	#M = k(() => ({
		id: this.opts.id.current,
		role: "application",
		[V.root]: "",
		tabindex: -1,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return y(this.#M);
	}
	set props(e) {
		M(this.#M, e);
	}
};
function Re(e) {
	return e.getAttribute("aria-disabled") === "true";
}
var ze = class e {
	static create(t) {
		return new e(t, U.get());
	}
	opts;
	root;
	attachment;
	#e = k(() => this.root._commandState.filtered.count === 0 && this.#t === !1 || this.opts.forceMount.current);
	get shouldRender() {
		return y(this.#e);
	}
	set shouldRender(e) {
		M(this.#e, e);
	}
	#t = !0;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = N(this.opts.ref), g(() => {
			this.#t = !1;
		});
	}
	#n = k(() => ({
		id: this.opts.id.current,
		role: "presentation",
		[V.empty]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#n);
	}
	set props(e) {
		M(this.#n, e);
	}
}, Be = class e {
	static create(t) {
		return new e(t, U.get());
	}
	opts;
	root;
	attachment;
	#e = k(() => {
		let e = this.root.viewportNode?.querySelector(`${Me}[${B}="${ke(this.root.opts.value.current)}"]`);
		if (e != null) return e.getAttribute("id") ?? void 0;
	});
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = N(this.opts.ref, (e) => this.root.inputNode = e), R(() => this.opts.ref.current, () => {
			let e = this.opts.ref.current;
			e && this.opts.autofocus.current && Se(10, () => e.focus());
		}), R(() => this.opts.value.current, () => {
			this.root.commandState.search !== this.opts.value.current && this.root.setState("search", this.opts.value.current);
		});
	}
	#t = k(() => ({
		id: this.opts.id.current,
		type: "text",
		[V.input]: "",
		autocomplete: "off",
		autocorrect: "off",
		spellcheck: !1,
		"aria-autocomplete": "list",
		role: "combobox",
		"aria-expanded": L(!0),
		"aria-controls": this.root.viewportNode?.id ?? void 0,
		"aria-labelledby": this.root.labelNode?.id ?? void 0,
		"aria-activedescendant": y(this.#e),
		...this.attachment
	}));
	get props() {
		return y(this.#t);
	}
	set props(e) {
		M(this.#t, e);
	}
}, Ve = class e {
	static create(t) {
		let n = Fe.getOr(null);
		return new e({
			...t,
			group: n
		}, U.get());
	}
	opts;
	root;
	attachment;
	#e = null;
	#t = k(() => this.opts.forceMount.current || this.#e?.opts.forceMount.current === !0);
	#n = k(() => {
		if (this.opts.ref.current, y(this.#t) || this.root.opts.shouldFilter.current === !1 || !this.root.commandState.search) return !0;
		let e = this.root.commandState.filtered.items.get(this.trueValue);
		return e !== void 0 && e > 0;
	});
	get shouldRender() {
		return y(this.#n);
	}
	set shouldRender(e) {
		M(this.#n, e);
	}
	#r = k(() => this.root.opts.value.current === this.trueValue && this.trueValue !== "");
	get isSelected() {
		return y(this.#r);
	}
	set isSelected(e) {
		M(this.#r, e);
	}
	#i = A("");
	get trueValue() {
		return y(this.#i);
	}
	set trueValue(e) {
		M(this.#i, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, this.#e = Fe.getOr(null), this.trueValue = e.value.current, this.attachment = N(this.opts.ref), R([
			() => this.trueValue,
			() => this.#e?.trueValue,
			() => this.opts.forceMount.current
		], () => {
			if (!this.opts.forceMount.current && this.trueValue) return this.root.registerItem(this.trueValue, this.#e?.trueValue);
		}), R([() => this.opts.value.current, () => this.opts.ref.current], () => {
			this.opts.value.current ? this.trueValue = this.opts.value.current : this.opts.ref.current?.textContent && (this.trueValue = this.opts.ref.current.textContent.trim()), this.trueValue && (this.root.registerValue(this.trueValue, e.keywords.current.map((e) => e.trim())), this.opts.ref.current?.setAttribute(B, this.trueValue));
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
	#s = k(() => ({
		id: this.opts.id.current,
		"aria-disabled": L(this.opts.disabled.current),
		"aria-selected": L(this.isSelected),
		"data-disabled": ae(this.opts.disabled.current),
		"data-selected": ae(this.isSelected),
		"data-value": this.trueValue,
		"data-group": this.#e?.trueValue,
		[V.item]: "",
		role: "option",
		onpointermove: this.onpointermove,
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return y(this.#s);
	}
	set props(e) {
		M(this.#s, e);
	}
}, He = class e {
	static create(t) {
		return new e(t);
	}
	opts;
	attachment;
	constructor(e) {
		this.opts = e, this.attachment = N(this.opts.ref);
	}
	#e = k(() => ({
		id: this.opts.id.current,
		role: "progressbar",
		"aria-valuenow": this.opts.progress.current,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-label": "Loading...",
		[V.loading]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#e);
	}
	set props(e) {
		M(this.#e, e);
	}
}, Ue = class e {
	static create(t) {
		return Pe.set(new e(t, U.get()));
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = N(this.opts.ref);
	}
	#e = k(() => ({
		id: this.opts.id.current,
		role: "listbox",
		"aria-label": this.opts.ariaLabel.current,
		[V.list]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#e);
	}
	set props(e) {
		M(this.#e, e);
	}
}, We = class e {
	static create(t) {
		return new e(t, U.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = N(this.opts.ref, (e) => this.root.labelNode = e);
	}
	#e = k(() => ({
		id: this.opts.id.current,
		[V["input-label"]]: "",
		for: this.opts.for?.current,
		style: le,
		...this.attachment
	}));
	get props() {
		return y(this.#e);
	}
	set props(e) {
		M(this.#e, e);
	}
}, Ge = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children"
]), Ke = a("<label><!></label>");
function qe(t, n) {
	let a = f();
	e(n, !0);
	let c = E(n, "id", 19, () => z(a)), l = E(n, "ref", 15, null), u = v(n, Ge), d = We.create({
		id: I(() => c()),
		ref: I(() => l(), (e) => l(e))
	}), p = k(() => P(u, d.props));
	var m = Ke();
	j(m, () => ({ ...y(p) }));
	var h = w(m);
	r(h, () => n.children ?? s), i(m), o(t, m), b();
}
var Je = /* @__PURE__ */ new Set([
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
]), Ye = a("<!> <!>", 1), Xe = a("<div><!> <!></div>");
function Ze(t, a) {
	let c = f();
	e(a, !0);
	let l = (e) => {
		qe(e, {
			children: (e, t) => {
				n();
				var r = p();
				x(() => u(r, M())), o(e, r);
			},
			$$slots: { default: !0 }
		});
	}, m = E(a, "id", 19, () => z(c)), h = E(a, "ref", 15, null), g = E(a, "value", 15, ""), C = E(a, "onValueChange", 3, he), D = E(a, "onStateChange", 3, he), O = E(a, "loop", 3, !1), ee = E(a, "shouldFilter", 3, !0), A = E(a, "filter", 3, yt), M = E(a, "label", 3, ""), N = E(a, "vimBindings", 3, !0), te = E(a, "disablePointerSelection", 3, !1), F = E(a, "disableInitialScroll", 3, !1), ne = E(a, "columns", 3, null), re = v(a, Je), L = Le.create({
		id: I(() => m()),
		ref: I(() => h(), (e) => h(e)),
		filter: I(() => A()),
		shouldFilter: I(() => ee()),
		loop: I(() => O()),
		value: I(() => g(), (e) => {
			g() !== e && (g(e), C()(e));
		}),
		vimBindings: I(() => N()),
		disablePointerSelection: I(() => te()),
		disableInitialScroll: I(() => F()),
		onStateChange: I(() => D()),
		columns: I(() => ne())
	}), R = (e) => L.updateSelectedToIndex(e), ie = (e) => L.updateSelectedByGroup(e), ae = (e) => L.updateSelectedByItem(e), oe = () => L.getValidItems(), se = k(() => P(re, L.props));
	var ce = {
		updateSelectedToIndex: R,
		updateSelectedByGroup: ie,
		updateSelectedByItem: ae,
		getValidItems: oe
	}, le = T(), ue = S(le), de = (e) => {
		var t = Ye(), n = S(t);
		l(n);
		var i = _(n, 2);
		r(i, () => a.child, () => ({ props: y(se) })), o(e, t);
	}, fe = (e) => {
		var t = Xe();
		j(t, () => ({ ...y(se) }));
		var n = w(t);
		l(n);
		var c = _(n, 2);
		r(c, () => a.children ?? s), i(t), o(e, t);
	};
	return d(ue, (e) => {
		a.child ? e(de) : e(fe, -1);
	}), o(t, le), b(ce);
}
var Qe = /* @__PURE__ */ new Set([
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
]), $e = a("<div><!></div>"), et = a("<div style=\"display: contents;\" data-item-wrapper=\"\"><!></div>");
function tt(n, a) {
	let c = f();
	e(a, !0);
	let l = E(a, "id", 19, () => z(c)), u = E(a, "ref", 15, null), p = E(a, "value", 3, ""), m = E(a, "disabled", 3, !1), h = E(a, "onSelect", 3, he), g = E(a, "forceMount", 3, !1), _ = E(a, "keywords", 19, () => []), C = v(a, Qe), D = Ve.create({
		id: I(() => l()),
		ref: I(() => u(), (e) => u(e)),
		value: I(() => p()),
		disabled: I(() => m()),
		onSelect: I(() => h()),
		forceMount: I(() => g()),
		keywords: I(() => _())
	}), O = k(() => P(C, D.props));
	var A = T(), M = S(A);
	t(M, () => D.root.key, (e) => {
		var t = et(), n = w(t), c = (e) => {
			var t = T(), n = S(t), c = (e) => {
				var t = T(), n = S(t);
				r(n, () => a.child, () => ({ props: y(O) })), o(e, t);
			}, l = (e) => {
				var t = $e();
				j(t, () => ({ ...y(O) }));
				var n = w(t);
				r(n, () => a.children ?? s), i(t), o(e, t);
			};
			d(n, (e) => {
				a.child ? e(c) : e(l, -1);
			}), o(e, t);
		};
		d(n, (e) => {
			D.shouldRender && e(c);
		}), i(t), x(() => ee(t, "data-value", D.trueValue)), o(e, t);
	}), o(n, A), b();
}
var nt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"child",
	"children",
	"aria-label"
]), rt = a("<div><!></div>");
function it(n, a) {
	let c = f();
	e(a, !0);
	let l = E(a, "id", 19, () => z(c)), u = E(a, "ref", 15, null), p = v(a, nt), m = Ue.create({
		id: I(() => l()),
		ref: I(() => u(), (e) => u(e)),
		ariaLabel: I(() => a["aria-label"] ?? "Suggestions...")
	}), h = k(() => P(p, m.props));
	var g = T(), _ = S(g);
	t(_, () => m.root.opts.shouldFilter.current === !1 || m.root._commandState.search === "", (e) => {
		var t = T(), n = S(t), c = (e) => {
			var t = T(), n = S(t);
			r(n, () => a.child, () => ({ props: y(h) })), o(e, t);
		}, l = (e) => {
			var t = rt();
			j(t, () => ({ ...y(h) }));
			var n = w(t);
			r(n, () => a.children ?? s), i(t), o(e, t);
		};
		d(n, (e) => {
			a.child ? e(c) : e(l, -1);
		}), o(e, t);
	}), o(n, g), b();
}
var at = 1, ot = .9, st = .8, ct = .17, lt = .1, ut = .999, dt = .9999, ft = .99, pt = /[\\/_+.#"@[({&]/, mt = /[\\/_+.#"@[({&]/g, ht = /[\s-]/, gt = /[\s-]/g;
function _t(e, t, n, r, i, a, o) {
	if (a === t.length) return i === e.length ? at : ft;
	let s = `${i},${a}`;
	if (o[s] !== void 0) return o[s];
	let c = r.charAt(a), l = n.indexOf(c, i), u = 0, d, f, p, m;
	for (; l >= 0;) d = _t(e, t, n, r, l + 1, a + 1, o), d > u && (l === i ? d *= at : pt.test(e.charAt(l - 1)) ? (d *= st, p = e.slice(i, l - 1).match(mt), p && i > 0 && (d *= ut ** p.length)) : ht.test(e.charAt(l - 1)) ? (d *= ot, m = e.slice(i, l - 1).match(gt), m && i > 0 && (d *= ut ** m.length)) : (d *= ct, i > 0 && (d *= ut ** (l - i))), e.charAt(l) !== t.charAt(a) && (d *= dt)), (d < lt && n.charAt(l - 1) === r.charAt(a + 1) || r.charAt(a + 1) === r.charAt(a) && n.charAt(l - 1) !== r.charAt(a)) && (f = _t(e, t, n, r, l + 1, a + 2, o), f * lt > d && (d = f * lt)), d > u && (u = d), l = n.indexOf(c, l + 1);
	return o[s] = u, u;
}
function vt(e) {
	return e.toLowerCase().replace(gt, " ");
}
function yt(e, t, n) {
	return e = n && n.length > 0 ? `${`${e} ${n?.join(" ")}`}` : e, _t(e, t, vt(e), vt(t), 0, 0, {});
}
var bt = null, W = /* @__PURE__ */ new WeakMap();
function xt() {
	return bt ??= new ResizeObserver((e) => {
		for (let t of e) {
			let e = W.get(t.target);
			if (e) for (let t of [...e]) t();
		}
	}), bt;
}
function St(e, t) {
	let n = W.get(e);
	return n === void 0 ? (n = /* @__PURE__ */ new Set(), W.set(e, n), n.add(t), xt().observe(e)) : (n.add(t), t()), () => {
		let n = W.get(e);
		n && (n.delete(t), !n.size && (W.delete(e), bt?.unobserve(e)));
	};
}
var Ct = class {
	#e;
	#t;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.handler = this.handler.bind(this), O(this.handler);
	}
	handler() {
		let e = 0, t = this.#e();
		if (!t) return;
		let n = St(t, () => {
			cancelAnimationFrame(e), e = window.requestAnimationFrame(this.#t);
		});
		return () => {
			window.cancelAnimationFrame(e), n();
		};
	}
}, wt = class {
	opts;
	present;
	#e;
	#t = A(!1);
	#n = !1;
	#r = A(void 0);
	#i = null;
	constructor(e) {
		this.opts = e, this.present = this.opts.open, M(this.#t, e.open.current, !0), this.#e = new de({
			ref: this.opts.ref,
			afterTick: this.opts.open
		}), ue(() => this.#o()), R(() => this.present.current, (e) => {
			this.#n ? (this.#o(), e && M(this.#t, !0), M(this.#r, e ? "starting" : "ending", !0), e && (this.#i = window.requestAnimationFrame(() => {
				this.#i = null, this.present.current && M(this.#r, void 0);
			})), this.#e.run(() => {
				e === this.present.current && (e || M(this.#t, !1), M(this.#r, void 0));
			})) : this.#n = !0;
		});
	}
	#a = k(() => y(this.#t));
	get isPresent() {
		return y(this.#a);
	}
	set isPresent(e) {
		M(this.#a, e);
	}
	get transitionStatus() {
		return y(this.#r);
	}
	#o() {
		this.#i !== null && (window.cancelAnimationFrame(this.#i), this.#i = null);
	}
};
function Tt(t, n) {
	e(n, !0);
	let i = new wt({
		open: I(() => n.open),
		ref: C(() => n.ref)
	});
	var a = T(), c = S(a), l = (e) => {
		var t = T(), a = S(t);
		r(a, () => n.presence ?? s, () => ({
			present: i.isPresent,
			transitionStatus: i.transitionStatus
		})), o(e, t);
	};
	d(c, (e) => {
		(n.forceMount || n.open || i.isPresent) && e(l);
	}), o(t, a), b();
}
function Et(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
var Dt = class {
	state;
	#e;
	constructor(e, t) {
		this.state = oe(e), this.#e = t, this.dispatch = this.dispatch.bind(this);
	}
	#t(e) {
		return this.#e[this.state.current][e] ?? this.state.current;
	}
	dispatch(e) {
		this.state.current = this.#t(e);
	}
}, Ot = se({
	component: "scroll-area",
	parts: [
		"root",
		"viewport",
		"corner",
		"thumb",
		"scrollbar"
	]
}), kt = new F("ScrollArea.Root"), G = new F("ScrollArea.Scrollbar"), At = new F("ScrollArea.ScrollbarVisible"), jt = new F("ScrollArea.ScrollbarAxis"), Mt = new F("ScrollArea.ScrollbarShared"), Nt = class e {
	static create(t) {
		return kt.set(new e(t));
	}
	opts;
	attachment;
	#e = A(null);
	get scrollAreaNode() {
		return y(this.#e);
	}
	set scrollAreaNode(e) {
		M(this.#e, e, !0);
	}
	#t = A(null);
	get viewportNode() {
		return y(this.#t);
	}
	set viewportNode(e) {
		M(this.#t, e, !0);
	}
	#n = A(null);
	get contentNode() {
		return y(this.#n);
	}
	set contentNode(e) {
		M(this.#n, e, !0);
	}
	#r = A(null);
	get scrollbarXNode() {
		return y(this.#r);
	}
	set scrollbarXNode(e) {
		M(this.#r, e, !0);
	}
	#i = A(null);
	get scrollbarYNode() {
		return y(this.#i);
	}
	set scrollbarYNode(e) {
		M(this.#i, e, !0);
	}
	#a = A(0);
	get cornerWidth() {
		return y(this.#a);
	}
	set cornerWidth(e) {
		M(this.#a, e, !0);
	}
	#o = A(0);
	get cornerHeight() {
		return y(this.#o);
	}
	set cornerHeight(e) {
		M(this.#o, e, !0);
	}
	#s = A(!1);
	get scrollbarXEnabled() {
		return y(this.#s);
	}
	set scrollbarXEnabled(e) {
		M(this.#s, e, !0);
	}
	#c = A(!1);
	get scrollbarYEnabled() {
		return y(this.#c);
	}
	set scrollbarYEnabled(e) {
		M(this.#c, e, !0);
	}
	domContext;
	constructor(e) {
		this.opts = e, this.attachment = N(e.ref, (e) => this.scrollAreaNode = e), this.domContext = new ce(e.ref);
	}
	#l = k(() => ({
		id: this.opts.id.current,
		dir: this.opts.dir.current,
		style: {
			position: "relative",
			"--bits-scroll-area-corner-height": `${this.cornerHeight}px`,
			"--bits-scroll-area-corner-width": `${this.cornerWidth}px`
		},
		[Ot.root]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#l);
	}
	set props(e) {
		M(this.#l, e);
	}
}, Pt = class e {
	static create(t) {
		return new e(t, kt.get());
	}
	opts;
	root;
	attachment;
	#e = oe(xe());
	#t = oe(null);
	contentAttachment = N(this.#t, (e) => this.root.contentNode = e);
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = N(e.ref, (e) => this.root.viewportNode = e);
	}
	#n = k(() => ({
		id: this.opts.id.current,
		style: {
			overflowX: this.root.scrollbarXEnabled ? "scroll" : "hidden",
			overflowY: this.root.scrollbarYEnabled ? "scroll" : "hidden"
		},
		[Ot.viewport]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#n);
	}
	set props(e) {
		M(this.#n, e);
	}
	#r = k(() => ({
		id: this.#e.current,
		"data-scroll-area-content": "",
		style: { minWidth: this.root.scrollbarXEnabled ? "fit-content" : void 0 },
		...this.contentAttachment
	}));
	get contentProps() {
		return y(this.#r);
	}
	set contentProps(e) {
		M(this.#r, e);
	}
}, Ft = class e {
	static create(t) {
		return G.set(new e(t, kt.get()));
	}
	opts;
	root;
	#e = k(() => this.opts.orientation.current === "horizontal");
	get isHorizontal() {
		return y(this.#e);
	}
	set isHorizontal(e) {
		M(this.#e, e);
	}
	#t = A(!1);
	get hasThumb() {
		return y(this.#t);
	}
	set hasThumb(e) {
		M(this.#t, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.root = t, R(() => this.isHorizontal, (e) => e ? (this.root.scrollbarXEnabled = !0, () => {
			this.root.scrollbarXEnabled = !1;
		}) : (this.root.scrollbarYEnabled = !0, () => {
			this.root.scrollbarYEnabled = !1;
		}));
	}
}, It = class e {
	static create() {
		return new e(G.get());
	}
	scrollbar;
	root;
	#e = A(!1);
	get isVisible() {
		return y(this.#e);
	}
	set isVisible(e) {
		M(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, O(() => {
			let e = this.root.scrollAreaNode, t = this.root.opts.scrollHideDelay.current, n = 0;
			if (!e) return;
			let r = re(D(e, "pointerenter", () => {
				this.root.domContext.clearTimeout(n), C(() => this.isVisible = !0);
			}), D(e, "pointerleave", () => {
				n && this.root.domContext.clearTimeout(n), n = this.root.domContext.setTimeout(() => {
					C(() => {
						this.scrollbar.hasThumb = !1, this.isVisible = !1;
					});
				}, t);
			}));
			return () => {
				this.root.domContext.getWindow().clearTimeout(n), r();
			};
		});
	}
	#t = k(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return y(this.#t);
	}
	set props(e) {
		M(this.#t, e);
	}
}, Lt = class e {
	static create() {
		return new e(G.get());
	}
	scrollbar;
	root;
	machine = new Dt("hidden", {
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
	#e = k(() => this.machine.state.current === "hidden");
	get isHidden() {
		return y(this.#e);
	}
	set isHidden(e) {
		M(this.#e, e);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = te(() => this.machine.dispatch("SCROLL_END"), 100);
		O(() => {
			let e = this.machine.state.current, t = this.root.opts.scrollHideDelay.current;
			if (e === "idle") {
				let e = this.root.domContext.setTimeout(() => this.machine.dispatch("HIDE"), t);
				return () => this.root.domContext.clearTimeout(e);
			}
		}), O(() => {
			let e = this.root.viewportNode;
			if (!e) return;
			let n = this.scrollbar.isHorizontal ? "scrollLeft" : "scrollTop", r = e[n];
			return D(e, "scroll", () => {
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
	#t = k(() => ({
		"data-state": this.machine.state.current === "hidden" ? "hidden" : "visible",
		onpointerenter: this.onpointerenter,
		onpointerleave: this.onpointerleave
	}));
	get props() {
		return y(this.#t);
	}
	set props(e) {
		M(this.#t, e);
	}
}, Rt = class e {
	static create() {
		return new e(G.get());
	}
	scrollbar;
	root;
	#e = A(!1);
	get isVisible() {
		return y(this.#e);
	}
	set isVisible(e) {
		M(this.#e, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root;
		let t = () => {
			let e = this.root.viewportNode;
			if (!e) return;
			let t = e.offsetWidth < e.scrollWidth, n = e.offsetHeight < e.scrollHeight;
			this.isVisible = this.scrollbar.isHorizontal ? t : n;
		};
		new Ct(() => this.root.viewportNode, t), new Ct(() => this.root.contentNode, t);
	}
	#t = k(() => ({ "data-state": this.isVisible ? "visible" : "hidden" }));
	get props() {
		return y(this.#t);
	}
	set props(e) {
		M(this.#t, e);
	}
}, zt = class e {
	static create() {
		return At.set(new e(G.get()));
	}
	scrollbar;
	root;
	#e = A(null);
	get thumbNode() {
		return y(this.#e);
	}
	set thumbNode(e) {
		M(this.#e, e, !0);
	}
	#t = A(0);
	get pointerOffset() {
		return y(this.#t);
	}
	set pointerOffset(e) {
		M(this.#t, e, !0);
	}
	#n = A({
		content: 0,
		viewport: 0,
		scrollbar: {
			size: 0,
			paddingStart: 0,
			paddingEnd: 0
		}
	});
	get sizes() {
		return y(this.#n);
	}
	set sizes(e) {
		M(this.#n, e);
	}
	#r = k(() => Gt(this.sizes.viewport, this.sizes.content));
	get thumbRatio() {
		return y(this.#r);
	}
	set thumbRatio(e) {
		M(this.#r, e);
	}
	#i = k(() => this.thumbRatio > 0 && this.thumbRatio < 1);
	get hasThumb() {
		return y(this.#i);
	}
	set hasThumb(e) {
		M(this.#i, e);
	}
	#a = A("");
	get prevTransformStyle() {
		return y(this.#a);
	}
	set prevTransformStyle(e) {
		M(this.#a, e, !0);
	}
	constructor(e) {
		this.scrollbar = e, this.root = e.root, O(() => {
			this.scrollbar.hasThumb = this.hasThumb;
		}), O(() => {
			!this.scrollbar.hasThumb && this.thumbNode && (this.prevTransformStyle = this.thumbNode.style.transform);
		});
	}
	setSizes(e) {
		this.sizes = e;
	}
	getScrollPosition(e, t) {
		return qt({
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
		let e = this.root.viewportNode.scrollLeft, t = `translate3d(${Jt({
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
		let e = this.root.viewportNode.scrollTop, t = `translate3d(0, ${Jt({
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
}, Bt = class e {
	static create(t) {
		return jt.set(new e(t, At.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = A();
	get computedStyle() {
		return y(this.#e);
	}
	set computedStyle(e) {
		M(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = N(this.scrollbar.opts.ref, (e) => this.root.scrollbarXNode = e), O(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), O(() => {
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
		this.scrollbarVis.xOnWheelScroll(n), Xt(n, t) && e.preventDefault();
	};
	onResize = () => {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollWidth,
			viewport: this.root.viewportNode.offsetWidth,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientWidth,
				paddingStart: Wt(this.computedStyle.paddingLeft),
				paddingEnd: Wt(this.computedStyle.paddingRight)
			}
		});
	};
	#t = k(() => Kt(this.scrollbarVis.sizes));
	get thumbSize() {
		return y(this.#t);
	}
	set thumbSize(e) {
		M(this.#t, e);
	}
	#n = k(() => ({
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
		return y(this.#n);
	}
	set props(e) {
		M(this.#n, e);
	}
}, Vt = class e {
	static create(t) {
		return jt.set(new e(t, At.get()));
	}
	opts;
	scrollbarVis;
	root;
	scrollbar;
	attachment;
	#e = A();
	get computedStyle() {
		return y(this.#e);
	}
	set computedStyle(e) {
		M(this.#e, e, !0);
	}
	constructor(e, t) {
		this.opts = e, this.scrollbarVis = t, this.root = t.root, this.scrollbar = t.scrollbar, this.attachment = N(this.scrollbar.opts.ref, (e) => this.root.scrollbarYNode = e), O(() => {
			this.scrollbar.opts.ref.current && this.opts.mounted.current && (this.computedStyle = getComputedStyle(this.scrollbar.opts.ref.current));
		}), O(() => {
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
		this.scrollbarVis.yOnWheelScroll(n), Xt(n, t) && e.preventDefault();
	}
	onResize() {
		this.scrollbar.opts.ref.current && this.root.viewportNode && this.computedStyle && this.scrollbarVis.setSizes({
			content: this.root.viewportNode.scrollHeight,
			viewport: this.root.viewportNode.offsetHeight,
			scrollbar: {
				size: this.scrollbar.opts.ref.current.clientHeight,
				paddingStart: Wt(this.computedStyle.paddingTop),
				paddingEnd: Wt(this.computedStyle.paddingBottom)
			}
		});
	}
	#t = k(() => Kt(this.scrollbarVis.sizes));
	get thumbSize() {
		return y(this.#t);
	}
	set thumbSize(e) {
		M(this.#t, e);
	}
	#n = k(() => ({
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
		return y(this.#n);
	}
	set props(e) {
		M(this.#n, e);
	}
}, Ht = class e {
	static create() {
		return Mt.set(new e(jt.get()));
	}
	scrollbarState;
	root;
	scrollbarVis;
	scrollbar;
	#e = A(null);
	get rect() {
		return y(this.#e);
	}
	set rect(e) {
		M(this.#e, e);
	}
	#t = A("");
	get prevWebkitUserSelect() {
		return y(this.#t);
	}
	set prevWebkitUserSelect(e) {
		M(this.#t, e, !0);
	}
	handleResize;
	handleThumbPositionChange;
	handleWheelScroll;
	handleThumbPointerDown;
	handleThumbPointerUp;
	#n = k(() => this.scrollbarVis.sizes.content - this.scrollbarVis.sizes.viewport);
	get maxScrollPos() {
		return y(this.#n);
	}
	set maxScrollPos(e) {
		M(this.#n, e);
	}
	constructor(e) {
		this.scrollbarState = e, this.root = e.root, this.scrollbarVis = e.scrollbarVis, this.scrollbar = e.scrollbarVis.scrollbar, this.handleResize = () => this.scrollbarState.onResize(), this.handleThumbPositionChange = this.scrollbarState.onThumbPositionChange, this.handleWheelScroll = this.scrollbarState.onWheelScroll, this.handleThumbPointerDown = this.scrollbarState.onThumbPointerDown, this.handleThumbPointerUp = this.scrollbarState.onThumbPointerUp, O(() => {
			let e = this.maxScrollPos, t = this.scrollbar.opts.ref.current;
			return this.root.viewportNode, D(this.root.domContext.getDocument(), "wheel", (n) => {
				let r = n.target;
				t?.contains(r) && this.handleWheelScroll(n, e);
			}, { passive: !1 });
		}), g(() => {
			this.scrollbarVis.sizes, C(() => this.handleThumbPositionChange());
		}), new Ct(() => this.scrollbar.opts.ref.current, this.handleResize), new Ct(() => this.root.contentNode, this.handleResize), this.onpointerdown = this.onpointerdown.bind(this), this.onpointermove = this.onpointermove.bind(this), this.onpointerup = this.onpointerup.bind(this), this.onlostpointercapture = this.onlostpointercapture.bind(this);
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
	#i = k(() => P({
		...this.scrollbarState.props,
		style: {
			position: "absolute",
			...this.scrollbarState.props.style
		},
		[Ot.scrollbar]: "",
		onpointerdown: this.onpointerdown,
		onpointermove: this.onpointermove,
		onpointerup: this.onpointerup,
		onlostpointercapture: this.onlostpointercapture
	}));
	get props() {
		return y(this.#i);
	}
	set props(e) {
		M(this.#i, e);
	}
}, Ut = class e {
	static create(t) {
		return new e(t, Mt.get());
	}
	opts;
	scrollbarState;
	attachment;
	#e;
	#t = A();
	#n = te(() => {
		y(this.#t) && (y(this.#t)(), M(this.#t, void 0));
	}, 100);
	constructor(e, t) {
		this.opts = e, this.scrollbarState = t, this.#e = t.root, this.attachment = N(this.opts.ref, (e) => this.scrollbarState.scrollbarVis.thumbNode = e), O(() => {
			let e = this.#e.viewportNode;
			return e ? (C(() => this.scrollbarState.handleThumbPositionChange()), D(e, "scroll", () => {
				if (this.#n(), !y(this.#t)) {
					let t = Zt(e, this.scrollbarState.handleThumbPositionChange);
					M(this.#t, t, !0), this.scrollbarState.handleThumbPositionChange();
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
	#r = k(() => ({
		id: this.opts.id.current,
		"data-state": this.scrollbarState.scrollbarVis.hasThumb ? "visible" : "hidden",
		style: {
			width: "var(--bits-scroll-area-thumb-width)",
			height: "var(--bits-scroll-area-thumb-height)",
			transform: this.scrollbarState.scrollbarVis.prevTransformStyle
		},
		onpointerdowncapture: this.onpointerdowncapture,
		onpointerup: this.onpointerup,
		[Ot.thumb]: "",
		...this.attachment
	}));
	get props() {
		return y(this.#r);
	}
	set props(e) {
		M(this.#r, e);
	}
};
function Wt(e) {
	return e ? Number.parseInt(e, 10) : 0;
}
function Gt(e, t) {
	let n = e / t;
	return Number.isNaN(n) ? 0 : n;
}
function Kt(e) {
	let t = Gt(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
	return Math.max(r, 18);
}
function qt({ pointerPos: e, pointerOffset: t, sizes: n, dir: r = "ltr" }) {
	let i = Kt(n), a = i / 2, o = t || a, s = i - o, c = n.scrollbar.paddingStart + o, l = n.scrollbar.size - n.scrollbar.paddingEnd - s, u = n.content - n.viewport, d = r === "ltr" ? [0, u] : [u * -1, 0];
	return Yt([c, l], d)(e);
}
function Jt({ scrollPos: e, sizes: t, dir: n = "ltr" }) {
	let r = Kt(t), i = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - i, o = t.content - t.viewport, s = a - r, c = n === "ltr" ? [0, o] : [o * -1, 0], l = Et(e, c[0], c[1]);
	return Yt([0, o], [0, s])(l);
}
function Yt(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
function Xt(e, t) {
	return e > 0 && e < t;
}
function Zt(e, t) {
	let n = {
		left: e.scrollLeft,
		top: e.scrollTop
	}, r = 0, i = ne(e);
	return (function a() {
		let o = {
			left: e.scrollLeft,
			top: e.scrollTop
		}, s = n.left !== o.left, c = n.top !== o.top;
		(s || c) && t(), n = o, r = i.requestAnimationFrame(a);
	})(), () => i.cancelAnimationFrame(r);
}
var Qt = /* @__PURE__ */ new Set([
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
]), $t = a("<div><!></div>");
function en(t, n) {
	let a = f();
	e(n, !0);
	let c = E(n, "ref", 15, null), l = E(n, "id", 19, () => z(a)), u = E(n, "type", 3, "hover"), p = E(n, "dir", 3, "ltr"), m = E(n, "scrollHideDelay", 3, 600), h = v(n, Qt), g = Nt.create({
		type: I(() => u()),
		dir: I(() => p()),
		scrollHideDelay: I(() => m()),
		id: I(() => l()),
		ref: I(() => c(), (e) => c(e))
	}), _ = k(() => P(h, g.props));
	var x = T(), C = S(x), D = (e) => {
		var t = T(), i = S(t);
		r(i, () => n.child, () => ({ props: y(_) })), o(e, t);
	}, O = (e) => {
		var t = $t();
		j(t, () => ({ ...y(_) }));
		var a = w(t);
		r(a, () => n.children ?? s), i(t), o(e, t);
	};
	d(C, (e) => {
		n.child ? e(D) : e(O, -1);
	}), o(t, x), b();
}
var tn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"children"
]), nn = a("<div><div><!></div></div>"), rn = {
	hash: "svelte-1gl71oa",
	code: "\n	/* Hide scrollbars cross browser and enable momentum scroll for touch devices */[data-scroll-area-viewport] {scrollbar-width:none !important;-ms-overflow-style:none !important;-webkit-overflow-scrolling:touch !important;}[data-scroll-area-viewport]::-webkit-scrollbar {display:none !important;}:where([data-scroll-area-viewport]) {display:flex;flex-direction:column;align-items:stretch;}:where([data-scroll-area-content]) {flex-grow:1;}"
};
function an(t, n) {
	let a = f();
	e(n, !0), c(t, rn);
	let l = E(n, "ref", 15, null), u = E(n, "id", 19, () => z(a)), d = v(n, tn), p = Pt.create({
		id: I(() => u()),
		ref: I(() => l(), (e) => l(e))
	}), m = k(() => P(d, p.props)), h = k(() => P({}, p.contentProps));
	var g = nn();
	j(g, () => ({ ...y(m) }));
	var _ = w(g);
	j(_, () => ({ ...y(h) }));
	var x = w(_);
	r(x, () => n.children ?? s), i(_), i(g), o(t, g), b();
}
var on = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"child",
	"children"
]), sn = a("<div><!></div>");
function cn(t, n) {
	e(n, !0);
	let a = v(n, on), c = Ht.create(), l = k(() => P(a, c.props));
	var u = T(), f = S(u), p = (e) => {
		var t = T(), i = S(t);
		r(i, () => n.child, () => ({ props: y(l) })), o(e, t);
	}, m = (e) => {
		var t = sn();
		j(t, () => ({ ...y(l) }));
		var a = w(t);
		r(a, () => n.children ?? s), i(t), o(e, t);
	};
	d(f, (e) => {
		n.child ? e(p) : e(m, -1);
	}), o(t, u), b();
}
var ln = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function un(t, n) {
	e(n, !0);
	let r = v(n, ln), i = new ie(), a = Bt.create({ mounted: I(() => i.current) }), o = k(() => P(r, a.props));
	cn(t, h(() => y(o))), b();
}
var dn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function fn(t, n) {
	e(n, !0);
	let r = v(n, dn), i = new ie(), a = Vt.create({ mounted: I(() => i.current) }), o = k(() => P(r, a.props));
	cn(t, h(() => y(o))), b();
}
var pn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]);
function mn(t, n) {
	e(n, !0);
	let r = v(n, pn), i = zt.create();
	var a = T(), s = S(a), c = (e) => {
		un(e, h(() => r));
	}, l = (e) => {
		fn(e, h(() => r));
	};
	d(s, (e) => {
		i.scrollbar.opts.orientation.current === "horizontal" ? e(c) : e(l, -1);
	}), o(t, a), b();
}
var hn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function gn(t, n) {
	e(n, !0);
	let r = E(n, "forceMount", 3, !1), i = v(n, hn), a = Rt.create(), o = k(() => P(i, a.props));
	{
		let e = (e) => {
			mn(e, h(() => y(o)));
		}, n = k(() => r() || a.isVisible);
		Tt(t, {
			get open() {
				return y(n);
			},
			get ref() {
				return a.scrollbar.opts.ref;
			},
			presence: e,
			$$slots: { presence: !0 }
		});
	}
	b();
}
var _n = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function vn(t, n) {
	e(n, !0);
	let r = E(n, "forceMount", 3, !1), i = v(n, _n), a = Lt.create(), o = k(() => P(i, a.props));
	{
		let e = (e) => {
			mn(e, h(() => y(o)));
		}, n = k(() => r() || !a.isHidden);
		Tt(t, h(() => y(o), {
			get open() {
				return y(n);
			},
			get ref() {
				return a.scrollbar.opts.ref;
			},
			presence: e,
			$$slots: { presence: !0 }
		}));
	}
	b();
}
var yn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"forceMount"
]);
function bn(t, n) {
	e(n, !0);
	let r = E(n, "forceMount", 3, !1), i = v(n, yn), a = It.create(), o = Rt.create(), s = k(() => P(i, a.props, o.props, { "data-state": a.isVisible ? "visible" : "hidden" })), c = k(() => r() || a.isVisible && o.isVisible);
	Tt(t, {
		get open() {
			return y(c);
		},
		get ref() {
			return o.scrollbar.opts.ref;
		},
		presence: (e) => {
			mn(e, h(() => y(s)));
		},
		$$slots: { presence: !0 }
	}), b();
}
var xn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"orientation"
]);
function Sn(t, n) {
	let r = f();
	e(n, !0);
	let i = E(n, "ref", 15, null), a = E(n, "id", 19, () => z(r)), s = v(n, xn), c = Ft.create({
		orientation: I(() => n.orientation),
		id: I(() => a()),
		ref: I(() => i(), (e) => i(e))
	}), l = k(() => c.root.opts.type.current);
	var u = T(), p = S(u), m = (e) => {
		bn(e, h(() => s, { get id() {
			return a();
		} }));
	}, g = (e) => {
		vn(e, h(() => s, { get id() {
			return a();
		} }));
	}, _ = (e) => {
		gn(e, h(() => s, { get id() {
			return a();
		} }));
	}, x = (e) => {
		mn(e, h(() => s, { get id() {
			return a();
		} }));
	};
	d(p, (e) => {
		y(l) === "hover" ? e(m) : y(l) === "scroll" ? e(g, 1) : y(l) === "auto" ? e(_, 2) : y(l) === "always" && e(x, 3);
	}), o(t, u), b();
}
var Cn = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"id",
	"child",
	"children",
	"present"
]), wn = a("<div><!></div>");
function Tn(t, n) {
	e(n, !0);
	let a = E(n, "ref", 15, null), c = v(n, Cn), l = new ie(), u = Ut.create({
		id: I(() => n.id),
		ref: I(() => a(), (e) => a(e)),
		mounted: I(() => l.current)
	}), f = k(() => P(c, u.props, { style: { hidden: !n.present } }));
	var p = T(), m = S(p), h = (e) => {
		var t = T(), i = S(t);
		r(i, () => n.child, () => ({ props: y(f) })), o(e, t);
	}, g = (e) => {
		var t = wn();
		j(t, () => ({ ...y(f) }));
		var a = w(t);
		r(a, () => n.children ?? s), i(t), o(e, t);
	};
	d(m, (e) => {
		n.child ? e(h) : e(g, -1);
	}), o(t, p), b();
}
var En = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"forceMount"
]);
function Dn(t, n) {
	let r = f();
	e(n, !0);
	let i = E(n, "id", 19, () => z(r)), a = E(n, "ref", 15, null), o = E(n, "forceMount", 3, !1), s = v(n, En), c = At.get();
	{
		let e = (e, t) => {
			let n = () => (t?.()).present;
			Tn(e, h(() => s, {
				get id() {
					return i();
				},
				get present() {
					return n();
				},
				get ref() {
					return a();
				},
				set ref(e) {
					a(e);
				}
			}));
		}, n = k(() => o() || c.hasThumb);
		Tt(t, {
			get open() {
				return y(n);
			},
			get ref() {
				return c.scrollbar.opts.ref;
			},
			presence: e,
			$$slots: { presence: !0 }
		});
	}
	b();
}
var K = A([]), q = A(!1), J = A(null), Y = A(null), X = null, On = 0, Z = null, Q = 0, kn = 0, An = 0, jn = /* @__PURE__ */ new Map();
function Mn(e) {
	return Z !== e && (Z = e, Q += 1), Q;
}
function Nn(e) {
	return kn += 1, {
		loadKey: e,
		ownerEpoch: Mn(e),
		generation: kn
	};
}
function $(e) {
	return Z === e.loadKey && Q === e.ownerEpoch && kn === e.generation;
}
function Pn(e) {
	return An += 1, {
		loadKey: e,
		ownerEpoch: Mn(e),
		generation: An,
		foregroundGeneration: kn
	};
}
function Fn(e) {
	return Z === e.loadKey && Q === e.ownerEpoch && An === e.generation && kn === e.foregroundGeneration;
}
function In() {
	M(K, []), M(q, !1), M(J, null), M(Y, null), X = null, Z = null;
}
function Ln() {
	Q += 1, M(q, !1);
}
function Rn(e) {
	let t = jn.get(e);
	if (t) return t;
	let n = we(e).finally(() => {
		jn.delete(e);
	});
	return jn.set(e, n), n;
}
async function zn(e, t) {
	let n = await Rn(e.loadKey);
	return !t() || n.length === 0 ? !1 : (M(K, n), M(J, null), M(Y, e.loadKey, !0), !0);
}
var Bn = {
	get items() {
		return y(K);
	},
	get loading() {
		return y(q);
	},
	get error() {
		return y(J);
	},
	async prefetchCache(e) {
		if (!e.pubkey) return;
		let t = e.pubkey;
		if (y(Y) === t && y(K).length > 0) return;
		let n = Pn(t);
		try {
			if (y(q) && Z === t) return;
			await zn(n, () => Fn(n));
		} catch {}
	},
	async load(e) {
		if (!e.rxNostr || !e.pubkey) {
			Q += 1, In();
			return;
		}
		let t = e.pubkey, n = Nn(t);
		if (!e.force && X === t && y(K).length > 0) return;
		let r = e.force ? !1 : y(Y) === t && y(K).length > 0 || await zn(n, () => $(n));
		if (!$(n)) return;
		M(q, !r), M(J, null), M(Y, t, !0);
		let i = On;
		try {
			let t = await Ee({
				rxNostr: e.rxNostr,
				pubkey: e.pubkey
			});
			if (!$(n) || (M(K, t), await Ce(n.loadKey, t), !$(n))) return;
			Te(t.map((e) => e.src)), On === i && (X = n.loadKey);
		} catch {
			if (!$(n)) return;
			M(J, "customEmoji.load_failed"), r || M(K, []);
		} finally {
			$(n) && M(q, !1);
		}
	},
	invalidatePendingLoads() {
		Ln();
	},
	markRemoteChanged(e) {
		On += 1, X === e && (X = null);
	},
	reset() {
		Ln(), In(), jn.clear();
	}
};
export { en as a, Ze as c, He as d, an as i, ze as l, Dn as n, it as o, Sn as r, tt as s, Bn as t, Be as u };

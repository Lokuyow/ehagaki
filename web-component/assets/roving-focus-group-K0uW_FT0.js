import { bt as e, gt as t, it as n, vt as r } from "./index-client-CqCiFHFs.js";
import { B as i, G as a, H as o, J as s, K as c, U as l, V as u, W as d, s as f } from "./create-id-Cd4xXLEB.js";
import { c as p, h as m, l as h, m as g, o as _, p as v, s as y } from "./use-id-COFcH4_4.js";
function b(a) {
	let o = e(t(a));
	return {
		[i]: !0,
		[c]: !0,
		get current() {
			return n(o);
		},
		set current(e) {
			r(o, e, !0);
		}
	};
}
b.from = o, b.with = l, b.flatten = u, b.readonly = s, b.isBox = d, b.isWritableBox = a;
function x(e) {
	return window.getComputedStyle(e).getPropertyValue("direction");
}
var S = [
	_,
	m,
	v
], C = [
	h,
	g,
	"End"
];
[...S, ...C];
function w(e = "ltr", t = "horizontal") {
	return {
		horizontal: e === "rtl" ? y : p,
		vertical: _
	}[t];
}
function T(e = "ltr", t = "horizontal") {
	return {
		horizontal: e === "rtl" ? p : y,
		vertical: h
	}[t];
}
function E(e = "ltr", t = "horizontal") {
	return ["ltr", "rtl"].includes(e) || (e = "ltr"), ["horizontal", "vertical"].includes(t) || (t = "horizontal"), {
		nextKey: w(e, t),
		prevKey: T(e, t)
	};
}
var D = class {
	#e;
	#t = b(null);
	constructor(e) {
		this.#e = e;
	}
	getCandidateNodes() {
		if (!this.#e.rootNode.current) return [];
		if (this.#e.candidateSelector) {
			let e = Array.from(this.#e.rootNode.current.querySelectorAll(this.#e.candidateSelector));
			return this.#n(this.#e.rootNode.current, e);
		}
		if (this.#e.candidateAttr) {
			let e = Array.from(this.#e.rootNode.current.querySelectorAll(`[${this.#e.candidateAttr}]:not([data-disabled])`));
			return this.#n(this.#e.rootNode.current, e);
		}
		return [];
	}
	#n(e, t) {
		let n = this.#e.rootAttr;
		if (!n) return t;
		let r = `[${n}]`;
		return t.filter((t) => t.closest(r) === e);
	}
	focusFirstCandidate() {
		let e = this.getCandidateNodes();
		e.length && e[0]?.focus();
	}
	handleKeydown(e, t, n = !1) {
		let r = this.#e.rootNode.current;
		if (!r || !e) return;
		let i = this.getCandidateNodes();
		if (!i.length) return;
		let a = i.indexOf(e), { nextKey: o, prevKey: s } = E(x(r), this.#e.orientation.current), c = this.#e.loop.current, l = {
			[o]: a + 1,
			[s]: a - 1,
			[v]: 0,
			End: i.length - 1
		};
		if (n) {
			let e = o === "ArrowDown" ? p : _, t = s === "ArrowUp" ? y : h;
			l[e] = a + 1, l[t] = a - 1;
		}
		let u = l[t.key];
		if (u === void 0) return;
		t.preventDefault(), u < 0 && c ? u = i.length - 1 : u === i.length && c && (u = 0);
		let d = i[u];
		if (d) return d.focus(), this.#t.current = d.id, this.#e.onCandidateFocus?.(d), d;
	}
	getTabIndex(e) {
		let t = this.getCandidateNodes(), n = this.#t.current !== null;
		return e && !n && t[0] === e ? (this.#t.current = e.id, 0) : e?.id === this.#t.current ? 0 : -1;
	}
	setCurrentTabStopId(e) {
		this.#t.current = e;
	}
	focusCurrentTabStop() {
		let e = this.#t.current;
		if (!e) return;
		let t = this.#e.rootNode.current?.querySelector(`#${e}`);
		t && f(t) && t.focus();
	}
};
export { D as t };

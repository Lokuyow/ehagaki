import { $ as e, At as t, D as n, Dt as r, E as i, F as a, H as o, I as s, It as c, J as l, K as u, Lt as d, M as f, N as p, O as m, Q as h, R as g, U as _, V as v, W as y, _t as b, at as x, ct as S, et as C, f as ee, gt as w, ht as T, i as te, it as E, kt as D, l as ne, lt as re, mt as O, n as ie, nt as ae, o as oe, ot as se, pt as ce, q as le, r as ue, s as de, t as fe, u as pe, ut as me, wt as k, x as A, xt as he, y as ge, yt as j } from "./index-client-BT0G1IZp.js";
import { a as _e, n as ve } from "./appRuntimeEnvironment-COhOGhyf.js";
import { r as ye, t as be } from "./uploadOperation-Dz6z8i7n.js";
import { P as xe, Y as Se } from "./create-id-CKC7oW-9.js";
import { C as Ce, _ as we, m as Te } from "./constants-81dMk1ua.js";
import { a as Ee } from "./nostrUtils-CQaga5_m.js";
import { n as De } from "./ehagakiDb-Db6fb6pk.js";
import { o as Oe } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { a as ke, i as Ae, r as je } from "./appUtils-qT-VilDm.js";
import { C as Me, _ as Ne, a as Pe, c as Fe, d as Ie, f as Le, g as Re, h as ze, i as Be, l as Ve, m as He, n as Ue, o as We, p as Ge, r as Ke, s as qe, t as Je, u as Ye, v as Xe } from "./mediaNodeUtils-Ea03xmA_.js";
import { S as Ze, a as Qe, b as $e, w as et, x as tt } from "./uploadStore.svelte-By2rDbTj.js";
import { n as nt } from "./httpUrlCandidates-Cy5u86dC.js";
import { t as rt } from "./Button-9_UETx-2.js";
import { t as it } from "./ProfileAvatar-5FgAsi3L.js";
import { i as at, n as ot, r as st, s as ct } from "./floating-ui.dom-YPLH28eg.js";
import { a as lt, c as ut, i as dt, n as ft, o as pt, r as mt, s as ht, t as gt } from "./customEmojiStore.svelte-Bm-FGCGZ.js";
import { t as _t } from "./LoadingPlaceholder-B958_92K.js";
import { a as vt, c as yt, d as bt, f as xt, n as St, s as Ct, t as wt } from "./profileMention-CqIJe0O0.js";
import { _ as Tt, b as Et, d as Dt, f as Ot, h as kt, m as At, n as jt, p as Mt, t as Nt, v as Pt } from "./PollSummary-gkcrAd5Z.js";
import { a as Ft, d as It, i as Lt, n as Rt, o as zt, p as Bt, r as Vt, s as Ht, u as Ut } from "./clipboardUtils-kYAPKACk.js";
import { c as Wt, d as Gt, f as Kt, i as qt, s as Jt } from "./customEmoji-Rt5I5VFo.js";
import { t as Yt } from "./audioDisplayName-BAvVOb9p.js";
import { i as Xt, r as Zt } from "./keyboardFocusUtils-sbEpyz33.js";
import { t as Qt } from "./uploadAbortUtils-CpnVTG0p.js";
var $t = Object.defineProperty, en = (e, t) => {
	let n = {};
	for (var r in e) $t(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || $t(n, Symbol.toStringTag, { value: "Module" }), n;
};
function tn(e) {
	this.content = e;
}
tn.prototype = {
	constructor: tn,
	find: function(e) {
		for (var t = 0; t < this.content.length; t += 2) if (this.content[t] === e) return t;
		return -1;
	},
	get: function(e) {
		var t = this.find(e);
		return t == -1 ? void 0 : this.content[t + 1];
	},
	update: function(e, t, n) {
		var r = n && n != e ? this.remove(n) : this, i = r.find(e), a = r.content.slice();
		return i == -1 ? a.push(n || e, t) : (a[i + 1] = t, n && (a[i] = n)), new tn(a);
	},
	remove: function(e) {
		var t = this.find(e);
		if (t == -1) return this;
		var n = this.content.slice();
		return n.splice(t, 2), new tn(n);
	},
	addToStart: function(e, t) {
		return new tn([e, t].concat(this.remove(e).content));
	},
	addToEnd: function(e, t) {
		var n = this.remove(e).content.slice();
		return n.push(e, t), new tn(n);
	},
	addBefore: function(e, t, n) {
		var r = this.remove(t), i = r.content.slice(), a = r.find(e);
		return i.splice(a == -1 ? i.length : a, 0, t, n), new tn(i);
	},
	forEach: function(e) {
		for (var t = 0; t < this.content.length; t += 2) e(this.content[t], this.content[t + 1]);
	},
	prepend: function(e) {
		return e = tn.from(e), e.size ? new tn(e.content.concat(this.subtract(e).content)) : this;
	},
	append: function(e) {
		return e = tn.from(e), e.size ? new tn(this.subtract(e).content.concat(e.content)) : this;
	},
	subtract: function(e) {
		var t = this;
		e = tn.from(e);
		for (var n = 0; n < e.content.length; n += 2) t = t.remove(e.content[n]);
		return t;
	},
	toObject: function() {
		var e = {};
		return this.forEach(function(t, n) {
			e[t] = n;
		}), e;
	},
	get size() {
		return this.content.length >> 1;
	}
}, tn.from = function(e) {
	if (e instanceof tn) return e;
	var t = [];
	if (e) for (var n in e) t.push(n, e[n]);
	return new tn(t);
};
function nn(e, t, n) {
	for (let r = 0;; r++) {
		if (r == e.childCount || r == t.childCount) return e.childCount == t.childCount ? null : n;
		let i = e.child(r), a = t.child(r);
		if (i == a) n += i.nodeSize;
		else {
			if (!i.sameMarkup(a)) return n;
			if (i.isText && i.text != a.text) {
				let e = i.text, t = a.text, r = 0;
				for (; e[r] == t[r]; r++) n++;
				return r && r < e.length && r < t.length && on(e.charCodeAt(r - 1)) && an(e.charCodeAt(r)) && n--, n;
			}
			if (i.content.size || a.content.size) {
				let e = nn(i.content, a.content, n + 1);
				if (e != null) return e;
			}
			n += i.nodeSize;
		}
	}
}
function rn(e, t, n, r) {
	for (let i = e.childCount, a = t.childCount;;) {
		if (i == 0 || a == 0) return i == a ? null : {
			a: n,
			b: r
		};
		let o = e.child(--i), s = t.child(--a), c = o.nodeSize;
		if (o == s) n -= c, r -= c;
		else {
			if (!o.sameMarkup(s)) return {
				a: n,
				b: r
			};
			if (o.isText && o.text != s.text) {
				let e = o.text, t = s.text, i = e.length, a = t.length;
				for (; i > 0 && a > 0 && e[i - 1] == t[a - 1];) i--, a--, n--, r--;
				return i && a && i < e.length && on(e.charCodeAt(i - 1)) && an(e.charCodeAt(i)) && (n++, r++), {
					a: n,
					b: r
				};
			}
			if (o.content.size || s.content.size) {
				let e = rn(o.content, s.content, n - 1, r - 1);
				if (e) return e;
			}
			n -= c, r -= c;
		}
	}
}
function an(e) {
	return e >= 56320 && e < 57344;
}
function on(e) {
	return e >= 55296 && e < 56320;
}
var M = class e {
	constructor(e, t) {
		if (this.content = e, this.size = t || 0, t == null) for (let t = 0; t < e.length; t++) this.size += e[t].nodeSize;
	}
	nodesBetween(e, t, n, r = 0, i) {
		for (let a = 0, o = 0; o < t; a++) {
			let s = this.content[a], c = o + s.nodeSize;
			if (c > e && n(s, r + o, i || null, a) !== !1 && s.content.size) {
				let i = o + 1;
				s.nodesBetween(Math.max(0, e - i), Math.min(s.content.size, t - i), n, r + i);
			}
			o = c;
		}
	}
	descendants(e) {
		this.nodesBetween(0, this.size, e);
	}
	textBetween(e, t, n, r) {
		let i = "", a = !0;
		return this.nodesBetween(e, t, (o, s) => {
			let c = o.isText ? o.text.slice(Math.max(e, s) - s, t - s) : o.isLeaf ? r ? typeof r == "function" ? r(o) : r : o.type.spec.leafText ? o.type.spec.leafText(o) : "" : "";
			o.isBlock && (o.isLeaf && c || o.isTextblock) && n && (a ? a = !1 : i += n), i += c;
		}, 0), i;
	}
	append(t) {
		if (!t.size) return this;
		if (!this.size) return t;
		let n = this.lastChild, r = t.firstChild, i = this.content.slice(), a = 0;
		for (n.isText && n.sameMarkup(r) && (i[i.length - 1] = n.withText(n.text + r.text), a = 1); a < t.content.length; a++) i.push(t.content[a]);
		return new e(i, this.size + t.size);
	}
	cut(t, n = this.size) {
		if (t == 0 && n == this.size) return this;
		let r = [], i = 0;
		if (n > t) for (let e = 0, a = 0; a < n; e++) {
			let o = this.content[e], s = a + o.nodeSize;
			s > t && ((a < t || s > n) && (o = o.isText ? o.cut(Math.max(0, t - a), Math.min(o.text.length, n - a)) : o.cut(Math.max(0, t - a - 1), Math.min(o.content.size, n - a - 1))), r.push(o), i += o.nodeSize), a = s;
		}
		return new e(r, i);
	}
	cutByIndex(t, n) {
		return t == n ? e.empty : t == 0 && n == this.content.length ? this : new e(this.content.slice(t, n));
	}
	replaceChild(t, n) {
		let r = this.content[t];
		if (r == n) return this;
		let i = this.content.slice(), a = this.size + n.nodeSize - r.nodeSize;
		return i[t] = n, new e(i, a);
	}
	addToStart(t) {
		return new e([t].concat(this.content), this.size + t.nodeSize);
	}
	addToEnd(t) {
		return new e(this.content.concat(t), this.size + t.nodeSize);
	}
	eq(e) {
		if (this.content.length != e.content.length) return !1;
		for (let t = 0; t < this.content.length; t++) if (!this.content[t].eq(e.content[t])) return !1;
		return !0;
	}
	get firstChild() {
		return this.content.length ? this.content[0] : null;
	}
	get lastChild() {
		return this.content.length ? this.content[this.content.length - 1] : null;
	}
	get childCount() {
		return this.content.length;
	}
	child(e) {
		let t = this.content[e];
		if (!t) throw RangeError("Index " + e + " out of range for " + this);
		return t;
	}
	maybeChild(e) {
		return this.content[e] || null;
	}
	forEach(e) {
		for (let t = 0, n = 0; t < this.content.length; t++) {
			let r = this.content[t];
			e(r, n, t), n += r.nodeSize;
		}
	}
	findDiffStart(e, t = 0) {
		return nn(this, e, t);
	}
	findDiffEnd(e, t = this.size, n = e.size) {
		return rn(this, e, t, n);
	}
	findIndex(e) {
		if (e == 0) return cn(0, e);
		if (e == this.size) return cn(this.content.length, e);
		if (e > this.size || e < 0) throw RangeError(`Position ${e} outside of fragment (${this})`);
		for (let t = 0, n = 0;; t++) {
			let r = this.child(t), i = n + r.nodeSize;
			if (i >= e) return i == e ? cn(t + 1, i) : cn(t, n);
			n = i;
		}
	}
	toString() {
		return "<" + this.toStringInner() + ">";
	}
	toStringInner() {
		return this.content.join(", ");
	}
	toJSON() {
		return this.content.length ? this.content.map((e) => e.toJSON()) : null;
	}
	static fromJSON(t, n) {
		if (!n) return e.empty;
		if (!Array.isArray(n)) throw RangeError("Invalid input for Fragment.fromJSON");
		return e.fromArray(n.map(t.nodeFromJSON));
	}
	static fromArray(t) {
		if (!t.length) return e.empty;
		let n, r = 0;
		for (let e = 0; e < t.length; e++) {
			let i = t[e];
			r += i.nodeSize, e && i.isText && t[e - 1].sameMarkup(i) ? (n ||= t.slice(0, e), n[n.length - 1] = i.withText(n[n.length - 1].text + i.text)) : n && n.push(i);
		}
		return new e(n || t, r);
	}
	static from(t) {
		if (!t) return e.empty;
		if (t instanceof e) return t;
		if (Array.isArray(t)) return this.fromArray(t);
		if (t.attrs) return new e([t], t.nodeSize);
		throw RangeError("Can not convert " + t + " to a Fragment" + (t.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
	}
};
M.empty = new M([], 0);
var sn = {
	index: 0,
	offset: 0
};
function cn(e, t) {
	return sn.index = e, sn.offset = t, sn;
}
function ln(e, t) {
	if (e === t) return !0;
	if (!(e && typeof e == "object") || !(t && typeof t == "object")) return !1;
	let n = Array.isArray(e);
	if (Array.isArray(t) != n) return !1;
	if (n) {
		if (e.length != t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!ln(e[n], t[n])) return !1;
	} else {
		for (let n in e) if (!(n in t) || !ln(e[n], t[n])) return !1;
		for (let n in t) if (!(n in e)) return !1;
	}
	return !0;
}
var N = class e {
	constructor(e, t) {
		this.type = e, this.attrs = t;
	}
	addToSet(e) {
		let t, n = !1;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.eq(i)) return e;
			if (this.type.excludes(i.type)) t ||= e.slice(0, r);
			else if (i.type.excludes(this.type)) return e;
			else !n && i.type.rank > this.type.rank && (t ||= e.slice(0, r), t.push(this), n = !0), t && t.push(i);
		}
		return t ||= e.slice(), n || t.push(this), t;
	}
	removeFromSet(e) {
		for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return e.slice(0, t).concat(e.slice(t + 1));
		return e;
	}
	isInSet(e) {
		for (let t = 0; t < e.length; t++) if (this.eq(e[t])) return !0;
		return !1;
	}
	eq(e) {
		return this == e || this.type == e.type && ln(this.attrs, e.attrs);
	}
	toJSON() {
		let e = { type: this.type.name };
		for (let t in this.attrs) {
			e.attrs = this.attrs;
			break;
		}
		return e;
	}
	static fromJSON(e, t) {
		if (!t) throw RangeError("Invalid input for Mark.fromJSON");
		let n = e.marks[t.type];
		if (!n) throw RangeError(`There is no mark type ${t.type} in this schema`);
		return n.create(t.attrs);
	}
	static sameSet(e, t) {
		if (e == t) return !0;
		if (e.length != t.length) return !1;
		for (let n = 0; n < e.length; n++) if (!e[n].eq(t[n])) return !1;
		return !0;
	}
	static setFrom(t) {
		if (!t || Array.isArray(t) && t.length == 0) return e.none;
		if (t instanceof e) return [t];
		let n = t.slice();
		return n.sort((e, t) => e.type.rank - t.type.rank), n;
	}
};
N.none = [];
var un = class extends Error {}, P = class e {
	constructor(e, t, n) {
		this.content = e, this.openStart = t, this.openEnd = n;
	}
	get size() {
		return this.content.size - this.openStart - this.openEnd;
	}
	insertAt(t, n) {
		let r = fn(this.content, t + this.openStart, n, this.openStart + 1, this.openEnd + 1);
		return r && new e(r, this.openStart, this.openEnd);
	}
	removeBetween(t, n) {
		return new e(dn(this.content, t + this.openStart, n + this.openStart), this.openStart, this.openEnd);
	}
	eq(e) {
		return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
	}
	toString() {
		return this.content + "(" + this.openStart + "," + this.openEnd + ")";
	}
	toJSON() {
		if (!this.content.size) return null;
		let e = { content: this.content.toJSON() };
		return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
	}
	static fromJSON(t, n) {
		if (!n) return e.empty;
		let r = n.openStart || 0, i = n.openEnd || 0;
		if (typeof r != "number" || typeof i != "number") throw RangeError("Invalid input for Slice.fromJSON");
		return new e(M.fromJSON(t, n.content), r, i);
	}
	static maxOpen(t, n = !0) {
		let r = 0, i = 0;
		for (let e = t.firstChild; e && !e.isLeaf && (n || !e.type.spec.isolating); e = e.firstChild) r++;
		for (let e = t.lastChild; e && !e.isLeaf && (n || !e.type.spec.isolating); e = e.lastChild) i++;
		return new e(t, r, i);
	}
};
P.empty = new P(M.empty, 0, 0);
function dn(e, t, n) {
	let { index: r, offset: i } = e.findIndex(t), a = e.maybeChild(r), { index: o, offset: s } = e.findIndex(n);
	if (i == t || a.isText) {
		if (s != n && !e.child(o).isText) throw RangeError("Removing non-flat range");
		return e.cut(0, t).append(e.cut(n));
	}
	if (r != o) throw RangeError("Removing non-flat range");
	return e.replaceChild(r, a.copy(dn(a.content, t - i - 1, n - i - 1)));
}
function fn(e, t, n, r, i, a) {
	let { index: o, offset: s } = e.findIndex(t), c = e.maybeChild(o);
	if (s == t || c.isText) return a && r <= 0 && i <= 0 && !a.canReplace(o, o, n) ? null : e.cut(0, t).append(n).append(e.cut(t));
	let l = fn(c.content, t - s - 1, n, o == 0 ? r - 1 : 0, o == e.childCount - 1 ? i - 1 : 0, c);
	return l && e.replaceChild(o, c.copy(l));
}
function pn(e, t, n) {
	if (n.openStart > e.depth) throw new un("Inserted content deeper than insertion position");
	if (e.depth - n.openStart != t.depth - n.openEnd) throw new un("Inconsistent open depths");
	return mn(e, t, n, 0);
}
function mn(e, t, n, r) {
	let i = e.index(r), a = e.node(r);
	if (i == t.index(r) && r < e.depth - n.openStart) {
		let o = mn(e, t, n, r + 1);
		return a.copy(a.content.replaceChild(i, o));
	}
	if (!n.content.size) return yn(a, xn(e, t, r));
	if (!n.openStart && !n.openEnd && e.depth == r && t.depth == r) {
		let r = e.parent, i = r.content;
		return yn(r, i.cut(0, e.parentOffset).append(n.content).append(i.cut(t.parentOffset)));
	}
	{
		let { start: i, end: o } = Sn(n, e);
		return yn(a, bn(e, i, o, t, r));
	}
}
function hn(e, t) {
	if (!t.type.compatibleContent(e.type)) throw new un("Cannot join " + t.type.name + " onto " + e.type.name);
}
function gn(e, t, n) {
	let r = e.node(n);
	return hn(r, t.node(n)), r;
}
function _n(e, t) {
	let n = t.length - 1;
	n >= 0 && e.isText && e.sameMarkup(t[n]) ? t[n] = e.withText(t[n].text + e.text) : t.push(e);
}
function vn(e, t, n, r) {
	let i = (t || e).node(n), a = 0, o = t ? t.index(n) : i.childCount;
	e && (a = e.index(n), e.depth > n ? a++ : e.textOffset && (_n(e.nodeAfter, r), a++));
	for (let e = a; e < o; e++) _n(i.child(e), r);
	t && t.depth == n && t.textOffset && _n(t.nodeBefore, r);
}
function yn(e, t) {
	if (!e.type.validContent(t)) throw new un("Invalid content for node " + e.type.name);
	return e.copy(t);
}
function bn(e, t, n, r, i) {
	let a = e.depth > i && gn(e, t, i + 1), o = r.depth > i && gn(n, r, i + 1), s = [];
	return vn(null, e, i, s), a && o && t.index(i) == n.index(i) ? (hn(a, o), _n(yn(a, bn(e, t, n, r, i + 1)), s)) : (a && _n(yn(a, xn(e, t, i + 1)), s), vn(t, n, i, s), o && _n(yn(o, xn(n, r, i + 1)), s)), vn(r, null, i, s), new M(s);
}
function xn(e, t, n) {
	let r = [];
	return vn(null, e, n, r), e.depth > n && _n(yn(gn(e, t, n + 1), xn(e, t, n + 1)), r), vn(t, null, n, r), new M(r);
}
function Sn(e, t) {
	let n = t.depth - e.openStart, r = t.node(n).copy(e.content);
	for (let e = n - 1; e >= 0; e--) r = t.node(e).copy(M.from(r));
	return {
		start: r.resolveNoCache(e.openStart + n),
		end: r.resolveNoCache(r.content.size - e.openEnd - n)
	};
}
var Cn = class e {
	constructor(e, t, n) {
		this.pos = e, this.path = t, this.parentOffset = n, this.depth = t.length / 3 - 1;
	}
	resolveDepth(e) {
		return e == null ? this.depth : e < 0 ? this.depth + e : e;
	}
	get parent() {
		return this.node(this.depth);
	}
	get doc() {
		return this.node(0);
	}
	node(e) {
		return this.path[this.resolveDepth(e) * 3];
	}
	index(e) {
		return this.path[this.resolveDepth(e) * 3 + 1];
	}
	indexAfter(e) {
		return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
	}
	start(e) {
		return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
	}
	end(e) {
		return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
	}
	before(e) {
		if (e = this.resolveDepth(e), !e) throw RangeError("There is no position before the top-level node");
		return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
	}
	after(e) {
		if (e = this.resolveDepth(e), !e) throw RangeError("There is no position after the top-level node");
		return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
	}
	get textOffset() {
		return this.pos - this.path[this.path.length - 1];
	}
	get nodeAfter() {
		let e = this.parent, t = this.index(this.depth);
		if (t == e.childCount) return null;
		let n = this.pos - this.path[this.path.length - 1], r = e.child(t);
		return n ? e.child(t).cut(n) : r;
	}
	get nodeBefore() {
		let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
		return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
	}
	posAtIndex(e, t) {
		t = this.resolveDepth(t);
		let n = this.path[t * 3], r = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
		for (let t = 0; t < e; t++) r += n.child(t).nodeSize;
		return r;
	}
	marks() {
		let e = this.parent, t = this.index();
		if (e.content.size == 0) return N.none;
		if (this.textOffset) return e.child(t).marks;
		let n = e.maybeChild(t - 1), r = e.maybeChild(t);
		if (!n) {
			let e = n;
			n = r, r = e;
		}
		let i = n.marks;
		for (var a = 0; a < i.length; a++) i[a].type.spec.inclusive !== !1 || r && i[a].isInSet(r.marks) || (i = i[a--].removeFromSet(i));
		return i;
	}
	marksAcross(e) {
		let t = this.parent.maybeChild(this.index());
		if (!t || !t.isInline) return null;
		let n = t.marks, r = e.parent.maybeChild(e.index());
		for (var i = 0; i < n.length; i++) n[i].type.spec.inclusive !== !1 || r && n[i].isInSet(r.marks) || (n = n[i--].removeFromSet(n));
		return n;
	}
	sharedDepth(e) {
		for (let t = this.depth; t > 0; t--) if (this.start(t) <= e && this.end(t) >= e) return t;
		return 0;
	}
	blockRange(e = this, t) {
		if (e.pos < this.pos) return e.blockRange(this);
		for (let n = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); n >= 0; n--) if (e.pos <= this.end(n) && (!t || t(this.node(n)))) return new Dn(this, e, n);
		return null;
	}
	sameParent(e) {
		return this.pos - this.parentOffset == e.pos - e.parentOffset;
	}
	max(e) {
		return e.pos > this.pos ? e : this;
	}
	min(e) {
		return e.pos < this.pos ? e : this;
	}
	toString() {
		let e = "";
		for (let t = 1; t <= this.depth; t++) e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
		return e + ":" + this.parentOffset;
	}
	static resolve(t, n) {
		if (!(n >= 0 && n <= t.content.size)) throw RangeError("Position " + n + " out of range");
		let r = [], i = 0, a = n;
		for (let e = t;;) {
			let { index: t, offset: n } = e.content.findIndex(a), o = a - n;
			if (r.push(e, t, i + n), !o || (e = e.child(t), e.isText)) break;
			a = o - 1, i += n + 1;
		}
		return new e(n, r, a);
	}
	static resolveCached(t, n) {
		let r = En.get(t);
		if (r) for (let e = 0; e < r.elts.length; e++) {
			let t = r.elts[e];
			if (t.pos == n) return t;
		}
		else En.set(t, r = new wn());
		let i = r.elts[r.i] = e.resolve(t, n);
		return r.i = (r.i + 1) % Tn, i;
	}
}, wn = class {
	constructor() {
		this.elts = [], this.i = 0;
	}
}, Tn = 12, En = /* @__PURE__ */ new WeakMap(), Dn = class {
	constructor(e, t, n) {
		this.$from = e, this.$to = t, this.depth = n;
	}
	get start() {
		return this.$from.before(this.depth + 1);
	}
	get end() {
		return this.$to.after(this.depth + 1);
	}
	get parent() {
		return this.$from.node(this.depth);
	}
	get startIndex() {
		return this.$from.index(this.depth);
	}
	get endIndex() {
		return this.$to.indexAfter(this.depth);
	}
}, On = Object.create(null), kn = class e {
	constructor(e, t, n, r = N.none) {
		this.type = e, this.attrs = t, this.marks = r, this.content = n || M.empty;
	}
	get children() {
		return this.content.content;
	}
	get nodeSize() {
		return this.isLeaf ? 1 : 2 + this.content.size;
	}
	get childCount() {
		return this.content.childCount;
	}
	child(e) {
		return this.content.child(e);
	}
	maybeChild(e) {
		return this.content.maybeChild(e);
	}
	forEach(e) {
		this.content.forEach(e);
	}
	nodesBetween(e, t, n, r = 0) {
		this.content.nodesBetween(e, t, n, r, this);
	}
	descendants(e) {
		this.nodesBetween(0, this.content.size, e);
	}
	get textContent() {
		return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
	}
	textBetween(e, t, n, r) {
		return this.content.textBetween(e, t, n, r);
	}
	get firstChild() {
		return this.content.firstChild;
	}
	get lastChild() {
		return this.content.lastChild;
	}
	eq(e) {
		return this == e || this.sameMarkup(e) && this.content.eq(e.content);
	}
	sameMarkup(e) {
		return this.hasMarkup(e.type, e.attrs, e.marks);
	}
	hasMarkup(e, t, n) {
		return this.type == e && ln(this.attrs, t || e.defaultAttrs || On) && N.sameSet(this.marks, n || N.none);
	}
	copy(t = null) {
		return t == this.content ? this : new e(this.type, this.attrs, t, this.marks);
	}
	mark(t) {
		return t == this.marks ? this : new e(this.type, this.attrs, this.content, t);
	}
	cut(e, t = this.content.size) {
		return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
	}
	slice(e, t = this.content.size, n = !1) {
		if (e == t) return P.empty;
		let r = this.resolve(e), i = this.resolve(t), a = n ? 0 : r.sharedDepth(t), o = r.start(a);
		return new P(r.node(a).content.cut(r.pos - o, i.pos - o), r.depth - a, i.depth - a);
	}
	replace(e, t, n) {
		return pn(this.resolve(e), this.resolve(t), n);
	}
	nodeAt(e) {
		for (let t = this;;) {
			let { index: n, offset: r } = t.content.findIndex(e);
			if (t = t.maybeChild(n), !t) return null;
			if (r == e || t.isText) return t;
			e -= r + 1;
		}
	}
	childAfter(e) {
		let { index: t, offset: n } = this.content.findIndex(e);
		return {
			node: this.content.maybeChild(t),
			index: t,
			offset: n
		};
	}
	childBefore(e) {
		if (e == 0) return {
			node: null,
			index: 0,
			offset: 0
		};
		let { index: t, offset: n } = this.content.findIndex(e);
		if (n < e) return {
			node: this.content.child(t),
			index: t,
			offset: n
		};
		let r = this.content.child(t - 1);
		return {
			node: r,
			index: t - 1,
			offset: n - r.nodeSize
		};
	}
	resolve(e) {
		return Cn.resolveCached(this, e);
	}
	resolveNoCache(e) {
		return Cn.resolve(this, e);
	}
	rangeHasMark(e, t, n) {
		let r = !1;
		return t > e && this.nodesBetween(e, t, (e) => (n.isInSet(e.marks) && (r = !0), !r)), r;
	}
	get isBlock() {
		return this.type.isBlock;
	}
	get isTextblock() {
		return this.type.isTextblock;
	}
	get inlineContent() {
		return this.type.inlineContent;
	}
	get isInline() {
		return this.type.isInline;
	}
	get isText() {
		return this.type.isText;
	}
	get isLeaf() {
		return this.type.isLeaf;
	}
	get isAtom() {
		return this.type.isAtom;
	}
	toString() {
		if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
		let e = this.type.name;
		return this.content.size && (e += "(" + this.content.toStringInner() + ")"), jn(this.marks, e);
	}
	contentMatchAt(e) {
		let t = this.type.contentMatch.matchFragment(this.content, 0, e);
		if (!t) throw Error("Called contentMatchAt on a node with invalid content");
		return t;
	}
	canReplace(e, t, n = M.empty, r = 0, i = n.childCount) {
		let a = this.contentMatchAt(e).matchFragment(n, r, i), o = a && a.matchFragment(this.content, t);
		if (!o || !o.validEnd) return !1;
		for (let e = r; e < i; e++) if (!this.type.allowsMarks(n.child(e).marks)) return !1;
		return !0;
	}
	canReplaceWith(e, t, n, r) {
		if (r && !this.type.allowsMarks(r)) return !1;
		let i = this.contentMatchAt(e).matchType(n), a = i && i.matchFragment(this.content, t);
		return a ? a.validEnd : !1;
	}
	canAppend(e) {
		return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
	}
	check() {
		this.type.checkContent(this.content), Mn(this.type.attrs, this.attrs, "node", this.type.name);
		let e = N.none;
		for (let t = 0; t < this.marks.length; t++) {
			let n = this.marks[t];
			Mn(n.type.attrs, n.attrs, "mark", n.type.name), e = n.addToSet(e);
		}
		if (!N.sameSet(e, this.marks)) throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((e) => e.type.name)}`);
		this.content.forEach((e) => e.check());
	}
	toJSON() {
		let e = { type: this.type.name };
		for (let t in this.attrs) {
			e.attrs = this.attrs;
			break;
		}
		return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((e) => e.toJSON())), e;
	}
	static fromJSON(e, t) {
		if (!t) throw RangeError("Invalid input for Node.fromJSON");
		let n;
		if (t.marks) {
			if (!Array.isArray(t.marks)) throw RangeError("Invalid mark data for Node.fromJSON");
			n = t.marks.map(e.markFromJSON);
		}
		if (t.type == "text") {
			if (typeof t.text != "string") throw RangeError("Invalid text node in JSON");
			return e.text(t.text, n);
		}
		let r = M.fromJSON(e, t.content);
		return e.nodeType(t.type).create(t.attrs, r, n);
	}
};
kn.prototype.text = void 0;
var An = class e extends kn {
	constructor(e, t, n, r) {
		if (super(e, t, null, r), !n) throw RangeError("Empty text nodes are not allowed");
		this.text = n;
	}
	toString() {
		return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : jn(this.marks, JSON.stringify(this.text));
	}
	get textContent() {
		return this.text;
	}
	textBetween(e, t) {
		return this.text.slice(e, t);
	}
	get nodeSize() {
		return this.text.length;
	}
	mark(t) {
		return t == this.marks ? this : new e(this.type, this.attrs, this.text, t);
	}
	withText(t) {
		return t == this.text ? this : new e(this.type, this.attrs, t, this.marks);
	}
	cut(e = 0, t = this.text.length) {
		return e == 0 && t == this.text.length ? this : this.withText(this.text.slice(e, t));
	}
	eq(e) {
		return this.sameMarkup(e) && this.text == e.text;
	}
	toJSON() {
		let e = super.toJSON();
		return e.text = this.text, e;
	}
};
function jn(e, t) {
	for (let n = e.length - 1; n >= 0; n--) t = e[n].type.name + "(" + t + ")";
	return t;
}
function Mn(e, t, n, r) {
	for (let i in t) if (!(i in e)) throw RangeError(`Unsupported attribute ${i} for ${n} of type ${r}`);
	for (let n in e) e[n].validate && e[n].validate(t[n]);
}
var Nn = class e {
	constructor(e) {
		this.validEnd = e, this.next = [], this.wrapCache = [];
	}
	static parse(t, n) {
		let r = new Pn(t, n);
		if (r.next == null) return e.empty;
		let i = Fn(r);
		r.next && r.err("Unexpected trailing text");
		let a = Gn(Hn(i));
		return Kn(a, r), a;
	}
	matchType(e) {
		for (let t = 0; t < this.next.length; t++) if (this.next[t].type == e) return this.next[t].next;
		return null;
	}
	matchFragment(e, t = 0, n = e.childCount) {
		let r = this;
		for (let i = t; r && i < n; i++) r = r.matchType(e.child(i).type);
		return r;
	}
	get inlineContent() {
		return this.next.length != 0 && this.next[0].type.isInline;
	}
	get defaultType() {
		for (let e = 0; e < this.next.length; e++) {
			let { type: t } = this.next[e];
			if (!(t.isText || t.hasRequiredAttrs())) return t;
		}
		return null;
	}
	compatible(e) {
		for (let t = 0; t < this.next.length; t++) for (let n = 0; n < e.next.length; n++) if (this.next[t].type == e.next[n].type) return !0;
		return !1;
	}
	fillBefore(e, t = !1, n = 0) {
		let r = [this];
		function i(a, o) {
			let s = a.matchFragment(e, n);
			if (s && (!t || s.validEnd)) return M.from(o.map((e) => e.createAndFill()));
			for (let e = 0; e < a.next.length; e++) {
				let { type: t, next: n } = a.next[e];
				if (!(t.isText || t.hasRequiredAttrs()) && r.indexOf(n) == -1) {
					r.push(n);
					let e = i(n, o.concat(t));
					if (e) return e;
				}
			}
			return null;
		}
		return i(this, []);
	}
	findWrapping(e) {
		for (let t = 0; t < this.wrapCache.length; t += 2) if (this.wrapCache[t] == e) return this.wrapCache[t + 1];
		let t = this.computeWrapping(e);
		return this.wrapCache.push(e, t), t;
	}
	computeWrapping(e) {
		let t = Object.create(null), n = [{
			match: this,
			type: null,
			via: null
		}];
		for (; n.length;) {
			let r = n.shift(), i = r.match;
			if (i.matchType(e)) {
				let e = [];
				for (let t = r; t.type; t = t.via) e.push(t.type);
				return e.reverse();
			}
			for (let e = 0; e < i.next.length; e++) {
				let { type: a, next: o } = i.next[e];
				a.isLeaf || a.hasRequiredAttrs() || a.name in t || r.type && !o.validEnd || (n.push({
					match: a.contentMatch,
					type: a,
					via: r
				}), t[a.name] = !0);
			}
		}
		return null;
	}
	get edgeCount() {
		return this.next.length;
	}
	edge(e) {
		if (e >= this.next.length) throw RangeError(`There's no ${e}th edge in this content match`);
		return this.next[e];
	}
	toString() {
		let e = [];
		function t(n) {
			e.push(n);
			for (let r = 0; r < n.next.length; r++) e.indexOf(n.next[r].next) == -1 && t(n.next[r].next);
		}
		return t(this), e.map((t, n) => {
			let r = n + (t.validEnd ? "*" : " ") + " ";
			for (let n = 0; n < t.next.length; n++) r += (n ? ", " : "") + t.next[n].type.name + "->" + e.indexOf(t.next[n].next);
			return r;
		}).join("\n");
	}
};
Nn.empty = new Nn(!0);
var Pn = class {
	constructor(e, t) {
		this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
	}
	get next() {
		return this.tokens[this.pos];
	}
	eat(e) {
		return this.next == e && (this.pos++ || !0);
	}
	err(e) {
		throw SyntaxError(e + " (in content expression '" + this.string + "')");
	}
};
function Fn(e) {
	let t = [];
	do
		t.push(In(e));
	while (e.eat("|"));
	return t.length == 1 ? t[0] : {
		type: "choice",
		exprs: t
	};
}
function In(e) {
	let t = [];
	do
		t.push(Ln(e));
	while (e.next && e.next != ")" && e.next != "|");
	return t.length == 1 ? t[0] : {
		type: "seq",
		exprs: t
	};
}
function Ln(e) {
	let t = Vn(e);
	for (;;) if (e.eat("+")) t = {
		type: "plus",
		expr: t
	};
	else if (e.eat("*")) t = {
		type: "star",
		expr: t
	};
	else if (e.eat("?")) t = {
		type: "opt",
		expr: t
	};
	else if (e.eat("{")) t = zn(e, t);
	else break;
	return t;
}
function Rn(e) {
	/\D/.test(e.next) && e.err("Expected number, got '" + e.next + "'");
	let t = Number(e.next);
	return e.pos++, t;
}
function zn(e, t) {
	let n = Rn(e), r = n;
	return e.eat(",") && (r = e.next == "}" ? -1 : Rn(e)), e.eat("}") || e.err("Unclosed braced range"), {
		type: "range",
		min: n,
		max: r,
		expr: t
	};
}
function Bn(e, t) {
	let n = e.nodeTypes, r = n[t];
	if (r) return [r];
	let i = [];
	for (let e in n) {
		let r = n[e];
		r.isInGroup(t) && i.push(r);
	}
	return i.length == 0 && e.err("No node type or group '" + t + "' found"), i;
}
function Vn(e) {
	if (e.eat("(")) {
		let t = Fn(e);
		return e.eat(")") || e.err("Missing closing paren"), t;
	}
	if (/\W/.test(e.next)) e.err("Unexpected token '" + e.next + "'");
	else {
		let t = Bn(e, e.next).map((t) => (e.inline == null ? e.inline = t.isInline : e.inline != t.isInline && e.err("Mixing inline and block content"), {
			type: "name",
			value: t
		}));
		return e.pos++, t.length == 1 ? t[0] : {
			type: "choice",
			exprs: t
		};
	}
}
function Hn(e) {
	let t = [[]];
	return i(a(e, 0), n()), t;
	function n() {
		return t.push([]) - 1;
	}
	function r(e, n, r) {
		let i = {
			term: r,
			to: n
		};
		return t[e].push(i), i;
	}
	function i(e, t) {
		e.forEach((e) => e.to = t);
	}
	function a(e, t) {
		if (e.type == "choice") return e.exprs.reduce((e, n) => e.concat(a(n, t)), []);
		if (e.type == "seq") for (let r = 0;; r++) {
			let o = a(e.exprs[r], t);
			if (r == e.exprs.length - 1) return o;
			i(o, t = n());
		}
		else if (e.type == "star") {
			let o = n();
			return r(t, o), i(a(e.expr, o), o), [r(o)];
		} else if (e.type == "plus") {
			let o = n();
			return i(a(e.expr, t), o), i(a(e.expr, o), o), [r(o)];
		} else if (e.type == "opt") return [r(t)].concat(a(e.expr, t));
		else if (e.type == "range") {
			let o = t;
			for (let t = 0; t < e.min; t++) {
				let t = n();
				i(a(e.expr, o), t), o = t;
			}
			if (e.max == -1) i(a(e.expr, o), o);
			else for (let t = e.min; t < e.max; t++) {
				let t = n();
				r(o, t), i(a(e.expr, o), t), o = t;
			}
			return [r(o)];
		} else if (e.type == "name") return [r(t, void 0, e.value)];
		else throw Error("Unknown expr type");
	}
}
function Un(e, t) {
	return t - e;
}
function Wn(e, t) {
	let n = [];
	return r(t), n.sort(Un);
	function r(t) {
		let i = e[t];
		if (i.length == 1 && !i[0].term) return r(i[0].to);
		n.push(t);
		for (let e = 0; e < i.length; e++) {
			let { term: t, to: a } = i[e];
			!t && n.indexOf(a) == -1 && r(a);
		}
	}
}
function Gn(e) {
	let t = Object.create(null);
	return n(Wn(e, 0));
	function n(r) {
		let i = [];
		r.forEach((t) => {
			e[t].forEach(({ term: t, to: n }) => {
				if (!t) return;
				let r;
				for (let e = 0; e < i.length; e++) i[e][0] == t && (r = i[e][1]);
				Wn(e, n).forEach((e) => {
					r || i.push([t, r = []]), r.indexOf(e) == -1 && r.push(e);
				});
			});
		});
		let a = t[r.join(",")] = new Nn(r.indexOf(e.length - 1) > -1);
		for (let e = 0; e < i.length; e++) {
			let r = i[e][1].sort(Un);
			a.next.push({
				type: i[e][0],
				next: t[r.join(",")] || n(r)
			});
		}
		return a;
	}
}
function Kn(e, t) {
	for (let n = 0, r = [e]; n < r.length; n++) {
		let e = r[n], i = !e.validEnd, a = [];
		for (let t = 0; t < e.next.length; t++) {
			let { type: n, next: o } = e.next[t];
			a.push(n.name), i && !(n.isText || n.hasRequiredAttrs()) && (i = !1), r.indexOf(o) == -1 && r.push(o);
		}
		i && t.err("Only non-generatable nodes (" + a.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
	}
}
function qn(e) {
	let t = Object.create(null);
	for (let n in e) {
		let r = e[n];
		if (!r.hasDefault) return null;
		t[n] = r.default;
	}
	return t;
}
function Jn(e, t) {
	let n = Object.create(null);
	for (let r in e) {
		let i = e[r], a = t && t[r];
		if (a === void 0) {
			if (i.hasDefault) a = i.default;
			else throw RangeError("No value supplied for attribute " + r);
		} else i.validate && i.validate(a);
		n[r] = a;
	}
	return n;
}
function Yn(e, t) {
	let n = Object.create(null);
	if (t) for (let r in t) n[r] = new Qn(e, r, t[r]);
	return n;
}
var Xn = class e {
	constructor(e, t, n) {
		this.name = e, this.schema = t, this.spec = n, this.markSet = null, this.groups = n.group ? n.group.split(" ") : [], this.attrs = Yn(e, n.attrs), this.defaultAttrs = qn(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(n.inline || e == "text"), this.isText = e == "text";
	}
	get isInline() {
		return !this.isBlock;
	}
	get isTextblock() {
		return this.isBlock && this.inlineContent;
	}
	get isLeaf() {
		return this.contentMatch == Nn.empty;
	}
	get isAtom() {
		return this.isLeaf || !!this.spec.atom;
	}
	isInGroup(e) {
		return this.groups.indexOf(e) > -1;
	}
	get whitespace() {
		return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
	}
	hasRequiredAttrs() {
		for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
		return !1;
	}
	compatibleContent(e) {
		return this == e || this.contentMatch.compatible(e.contentMatch);
	}
	computeAttrs(e) {
		return !e && this.defaultAttrs ? this.defaultAttrs : Jn(this.attrs, e);
	}
	create(e = null, t, n) {
		if (this.isText) throw Error("NodeType.create can't construct text nodes");
		return new kn(this, this.computeAttrs(e), M.from(t), N.setFrom(n));
	}
	createChecked(e = null, t, n) {
		return t = M.from(t), this.checkContent(t), new kn(this, this.computeAttrs(e), t, N.setFrom(n));
	}
	createAndFill(e = null, t, n) {
		if (e = this.computeAttrs(e), t = M.from(t), t.size) {
			let e = this.contentMatch.fillBefore(t);
			if (!e) return null;
			t = e.append(t);
		}
		let r = this.contentMatch.matchFragment(t), i = r && r.fillBefore(M.empty, !0);
		return i ? new kn(this, e, t.append(i), N.setFrom(n)) : null;
	}
	validContent(e) {
		let t = this.contentMatch.matchFragment(e);
		if (!t || !t.validEnd) return !1;
		for (let t = 0; t < e.childCount; t++) if (!this.allowsMarks(e.child(t).marks)) return !1;
		return !0;
	}
	checkContent(e) {
		if (!this.validContent(e)) throw RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
	}
	checkAttrs(e) {}
	allowsMarkType(e) {
		return this.markSet == null || this.markSet.indexOf(e) > -1;
	}
	allowsMarks(e) {
		if (this.markSet == null) return !0;
		for (let t = 0; t < e.length; t++) if (!this.allowsMarkType(e[t].type)) return !1;
		return !0;
	}
	allowedMarks(e) {
		if (this.markSet == null) return e;
		let t;
		for (let n = 0; n < e.length; n++) this.allowsMarkType(e[n].type) ? t && t.push(e[n]) : t ||= e.slice(0, n);
		return t ? t.length ? t : N.none : e;
	}
	static compile(t, n) {
		let r = Object.create(null);
		t.forEach((t, i) => r[t] = new e(t, n, i));
		let i = n.spec.topNode || "doc";
		if (!r[i]) throw RangeError("Schema is missing its top node type ('" + i + "')");
		if (!r.text) throw RangeError("Every schema needs a 'text' type");
		for (let e in r.text.attrs) throw RangeError("The text node type should not have attributes");
		return r;
	}
};
function Zn(e, t, n) {
	let r = n.split("|");
	return (n) => {
		let i = n === null ? "null" : typeof n;
		if (r.indexOf(i) < 0) throw RangeError(`Expected value of type ${r} for attribute ${t} on type ${e}, got ${i}`);
	};
}
var Qn = class {
	constructor(e, t, n) {
		this.hasDefault = Object.prototype.hasOwnProperty.call(n, "default"), this.default = n.default, this.validate = typeof n.validate == "string" ? Zn(e, t, n.validate) : n.validate;
	}
	get isRequired() {
		return !this.hasDefault;
	}
}, $n = class e {
	constructor(e, t, n, r) {
		this.name = e, this.rank = t, this.schema = n, this.spec = r, this.attrs = Yn(e, r.attrs), this.excluded = null;
		let i = qn(this.attrs);
		this.instance = i ? new N(this, i) : null;
	}
	create(e = null) {
		return !e && this.instance ? this.instance : new N(this, Jn(this.attrs, e));
	}
	static compile(t, n) {
		let r = Object.create(null), i = 0;
		return t.forEach((t, a) => r[t] = new e(t, i++, n, a)), r;
	}
	removeFromSet(e) {
		for (var t = 0; t < e.length; t++) e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
		return e;
	}
	isInSet(e) {
		for (let t = 0; t < e.length; t++) if (e[t].type == this) return e[t];
	}
	excludes(e) {
		return this.excluded.indexOf(e) > -1;
	}
}, er = class {
	constructor(e) {
		this.linebreakReplacement = null, this.cached = Object.create(null);
		let t = this.spec = {};
		for (let n in e) t[n] = e[n];
		t.nodes = tn.from(e.nodes), t.marks = tn.from(e.marks || {}), this.nodes = Xn.compile(this.spec.nodes, this), this.marks = $n.compile(this.spec.marks, this);
		let n = Object.create(null);
		for (let e in this.nodes) {
			if (e in this.marks) throw RangeError(e + " can not be both a node and a mark");
			let t = this.nodes[e], r = t.spec.content || "", i = t.spec.marks;
			if (t.contentMatch = n[r] || (n[r] = Nn.parse(r, this.nodes)), t.inlineContent = t.contentMatch.inlineContent, t.spec.linebreakReplacement) {
				if (this.linebreakReplacement) throw RangeError("Multiple linebreak nodes defined");
				if (!t.isInline || !t.isLeaf) throw RangeError("Linebreak replacement nodes must be inline leaf nodes");
				this.linebreakReplacement = t;
			}
			t.markSet = i == "_" ? null : i ? tr(this, i.split(" ")) : i == "" || !t.inlineContent ? [] : null;
		}
		for (let e in this.marks) {
			let t = this.marks[e], n = t.spec.excludes;
			t.excluded = n == null ? [t] : n == "" ? [] : tr(this, n.split(" "));
		}
		this.nodeFromJSON = (e) => kn.fromJSON(this, e), this.markFromJSON = (e) => N.fromJSON(this, e), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = Object.create(null);
	}
	node(e, t = null, n, r) {
		if (typeof e == "string") e = this.nodeType(e);
		else if (!(e instanceof Xn)) throw RangeError("Invalid node type: " + e);
		else if (e.schema != this) throw RangeError("Node type from different schema used (" + e.name + ")");
		return e.createChecked(t, n, r);
	}
	text(e, t) {
		let n = this.nodes.text;
		return new An(n, n.defaultAttrs, e, N.setFrom(t));
	}
	mark(e, t) {
		return typeof e == "string" && (e = this.marks[e]), e.create(t);
	}
	nodeType(e) {
		let t = this.nodes[e];
		if (!t) throw RangeError("Unknown node type: " + e);
		return t;
	}
};
function tr(e, t) {
	let n = [];
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = e.marks[i], o = a;
		if (a) n.push(a);
		else for (let t in e.marks) {
			let r = e.marks[t];
			(i == "_" || r.spec.group && r.spec.group.split(" ").indexOf(i) > -1) && n.push(o = r);
		}
		if (!o) throw SyntaxError("Unknown mark type: '" + t[r] + "'");
	}
	return n;
}
function nr(e) {
	return e.tag != null;
}
function rr(e) {
	return e.style != null;
}
var ir = class e {
	constructor(e, t) {
		this.schema = e, this.rules = t, this.tags = [], this.styles = [];
		let n = this.matchedStyles = [];
		t.forEach((e) => {
			if (nr(e)) this.tags.push(e);
			else if (rr(e)) {
				let t = /[^=]*/.exec(e.style)[0];
				n.indexOf(t) < 0 && n.push(t), this.styles.push(e);
			}
		}), this.normalizeLists = !this.tags.some((t) => {
			if (!/^(ul|ol)\b/.test(t.tag) || !t.node) return !1;
			let n = e.nodes[t.node];
			return n.contentMatch.matchType(n);
		});
	}
	parse(e, t = {}) {
		let n = new pr(this, t, !1);
		return n.addAll(e, N.none, t.from, t.to), n.finish();
	}
	parseSlice(e, t = {}) {
		let n = new pr(this, t, !0);
		return n.addAll(e, N.none, t.from, t.to), P.maxOpen(n.finish());
	}
	matchTag(e, t, n) {
		for (let r = n ? this.tags.indexOf(n) + 1 : 0; r < this.tags.length; r++) {
			let n = this.tags[r];
			if (hr(e, n.tag) && (n.namespace === void 0 || e.namespaceURI == n.namespace) && (!n.context || t.matchesContext(n.context))) {
				if (n.getAttrs) {
					let t = n.getAttrs(e);
					if (t === !1) continue;
					n.attrs = t || void 0;
				}
				return n;
			}
		}
	}
	matchStyle(e, t, n, r) {
		for (let i = r ? this.styles.indexOf(r) + 1 : 0; i < this.styles.length; i++) {
			let r = this.styles[i], a = r.style;
			if (!(a.indexOf(e) != 0 || r.context && !n.matchesContext(r.context) || a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
				if (r.getAttrs) {
					let e = r.getAttrs(t);
					if (e === !1) continue;
					r.attrs = e || void 0;
				}
				return r;
			}
		}
	}
	static schemaRules(e) {
		let t = [];
		function n(e) {
			let n = e.priority == null ? 50 : e.priority, r = 0;
			for (; r < t.length; r++) {
				let e = t[r];
				if ((e.priority == null ? 50 : e.priority) < n) break;
			}
			t.splice(r, 0, e);
		}
		for (let t in e.marks) {
			let r = e.marks[t].spec.parseDOM;
			r && r.forEach((e) => {
				n(e = gr(e)), e.mark || e.ignore || e.clearMark || (e.mark = t);
			});
		}
		for (let t in e.nodes) {
			let r = e.nodes[t].spec.parseDOM;
			r && r.forEach((e) => {
				n(e = gr(e)), e.node || e.ignore || e.mark || (e.node = t);
			});
		}
		return t;
	}
	static fromSchema(t) {
		return t.cached.domParser || (t.cached.domParser = new e(t, e.schemaRules(t)));
	}
}, ar = {
	address: !0,
	article: !0,
	aside: !0,
	blockquote: !0,
	body: !0,
	canvas: !0,
	dd: !0,
	div: !0,
	dl: !0,
	fieldset: !0,
	figcaption: !0,
	figure: !0,
	footer: !0,
	form: !0,
	h1: !0,
	h2: !0,
	h3: !0,
	h4: !0,
	h5: !0,
	h6: !0,
	header: !0,
	hgroup: !0,
	hr: !0,
	li: !0,
	noscript: !0,
	ol: !0,
	output: !0,
	p: !0,
	pre: !0,
	section: !0,
	table: !0,
	tfoot: !0,
	ul: !0
}, or = {
	head: !0,
	noscript: !0,
	object: !0,
	script: !0,
	style: !0,
	title: !0
}, sr = {
	ol: !0,
	ul: !0
}, cr = 1, lr = 2, ur = 4;
function dr(e, t, n) {
	return t == null ? e && e.whitespace == "pre" ? 3 : n & -5 : (t ? cr : 0) | (t === "full" ? lr : 0);
}
var fr = class {
	constructor(e, t, n, r, i, a) {
		this.type = e, this.attrs = t, this.marks = n, this.solid = r, this.options = a, this.content = [], this.activeMarks = N.none, this.match = i || (a & ur ? null : e.contentMatch);
	}
	findWrapping(e) {
		if (!this.match) {
			if (!this.type) return [];
			let t = this.type.contentMatch.fillBefore(M.from(e));
			if (t) this.match = this.type.contentMatch.matchFragment(t);
			else {
				let t = this.type.contentMatch, n;
				return (n = t.findWrapping(e.type)) ? (this.match = t, n) : null;
			}
		}
		return this.match.findWrapping(e.type);
	}
	finish(e) {
		if (!(this.options & cr)) {
			let e = this.content[this.content.length - 1], t;
			if (e && e.isText && (t = /[ \t\r\n\u000c]+$/.exec(e.text))) {
				let n = e;
				e.text.length == t[0].length ? this.content.pop() : this.content[this.content.length - 1] = n.withText(n.text.slice(0, n.text.length - t[0].length));
			}
		}
		let t = M.from(this.content);
		return !e && this.match && (t = t.append(this.match.fillBefore(M.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
	}
	inlineContext(e) {
		return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ar.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
	}
}, pr = class {
	constructor(e, t, n) {
		this.parser = e, this.options = t, this.isOpen = n, this.open = 0, this.localPreserveWS = !1;
		let r = t.topNode, i, a = dr(null, t.preserveWhitespace, 0) | (n ? ur : 0);
		i = r ? new fr(r.type, r.attrs, N.none, !0, t.topMatch || r.type.contentMatch, a) : n ? new fr(null, null, N.none, !0, null, a) : new fr(e.schema.topNodeType, null, N.none, !0, null, a), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
	}
	get top() {
		return this.nodes[this.open];
	}
	addDOM(e, t) {
		e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
	}
	addTextNode(e, t) {
		let n = e.nodeValue, r = this.top, i = r.options & lr ? "full" : this.localPreserveWS || (r.options & cr) > 0, { schema: a } = this.parser;
		if (i === "full" || r.inlineContext(e) || /[^ \t\r\n\u000c]/.test(n)) {
			if (!i) {
				if (n = n.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(n) && this.open == this.nodes.length - 1) {
					let t = r.content[r.content.length - 1], i = e.previousSibling;
					(!t || i && i.nodeName == "BR" || t.isText && /[ \t\r\n\u000c]$/.test(t.text)) && (n = n.slice(1));
				}
			} else if (i === "full") n = n.replace(/\r\n?/g, "\n");
			else if (a.linebreakReplacement && /[\r\n]/.test(n) && this.top.findWrapping(a.linebreakReplacement.create())) {
				let e = n.split(/\r?\n|\r/);
				for (let n = 0; n < e.length; n++) n && this.insertNode(a.linebreakReplacement.create(), t, !0), e[n] && this.insertNode(a.text(e[n]), t, !/\S/.test(e[n]));
				n = "";
			} else n = n.replace(/\r?\n|\r/g, " ");
			n && this.insertNode(a.text(n), t, !/\S/.test(n)), this.findInText(e);
		} else this.findInside(e);
	}
	addElement(e, t, n) {
		let r = this.localPreserveWS, i = this.top;
		(e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
		let a = e.nodeName.toLowerCase(), o;
		sr.hasOwnProperty(a) && this.parser.normalizeLists && mr(e);
		let s = this.options.ruleFromNode && this.options.ruleFromNode(e) || (o = this.parser.matchTag(e, this, n));
		out: if (s ? s.ignore : or.hasOwnProperty(a)) this.findInside(e), this.ignoreFallback(e, t);
		else if (!s || s.skip || s.closeParent) {
			s && s.closeParent ? this.open = Math.max(0, this.open - 1) : s && s.skip.nodeType && (e = s.skip);
			let n, r = this.needsBlock;
			if (ar.hasOwnProperty(a)) i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), n = !0, i.type || (this.needsBlock = !0);
			else if (!e.firstChild) {
				this.leafFallback(e, t);
				break out;
			}
			let o = s && s.skip ? t : this.readStyles(e, t);
			o && this.addAll(e, o), n && this.sync(i), this.needsBlock = r;
		} else {
			let n = this.readStyles(e, t);
			n && this.addElementByRule(e, s, n, s.consuming === !1 ? o : void 0);
		}
		this.localPreserveWS = r;
	}
	leafFallback(e, t) {
		e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode("\n"), t);
	}
	ignoreFallback(e, t) {
		e.nodeName != "BR" || this.top.type && this.top.type.inlineContent || this.findPlace(this.parser.schema.text("-"), t, !0);
	}
	readStyles(e, t) {
		let n = e.style;
		if (n && n.length) for (let e = 0; e < this.parser.matchedStyles.length; e++) {
			let r = this.parser.matchedStyles[e], i = n.getPropertyValue(r);
			if (i) for (let e;;) {
				let n = this.parser.matchStyle(r, i, this, e);
				if (!n) break;
				if (n.ignore) return null;
				if (t = n.clearMark ? t.filter((e) => !n.clearMark(e)) : t.concat(this.parser.schema.marks[n.mark].create(n.attrs)), n.consuming === !1) e = n;
				else break;
			}
		}
		return t;
	}
	addElementByRule(e, t, n, r) {
		let i, a;
		if (t.node) {
			if (a = this.parser.schema.nodes[t.node], a.isLeaf) this.insertNode(a.create(t.attrs), n, e.nodeName == "BR") || this.leafFallback(e, n);
			else {
				let e = this.enter(a, t.attrs || null, n, t.preserveWhitespace);
				e && (i = !0, n = e);
			}
		} else {
			let e = this.parser.schema.marks[t.mark];
			n = n.concat(e.create(t.attrs));
		}
		let o = this.top;
		if (a && a.isLeaf) this.findInside(e);
		else if (r) this.addElement(e, n, r);
		else if (t.getContent) this.findInside(e), t.getContent(e, this.parser.schema).forEach((e) => this.insertNode(e, n, !1));
		else {
			let r = e;
			typeof t.contentElement == "string" ? r = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? r = t.contentElement(e) : t.contentElement && (r = t.contentElement), this.findAround(e, r, !0), this.addAll(r, n), this.findAround(e, r, !1);
		}
		i && this.sync(o) && this.open--;
	}
	addAll(e, t, n, r) {
		let i = n || 0;
		for (let a = n ? e.childNodes[n] : e.firstChild, o = r == null ? null : e.childNodes[r]; a != o; a = a.nextSibling, ++i) this.findAtPoint(e, i), this.addDOM(a, t);
		this.findAtPoint(e, i);
	}
	findPlace(e, t, n) {
		let r, i;
		for (let t = this.open, a = 0; t >= 0; t--) {
			let o = this.nodes[t], s = o.findWrapping(e);
			if (s && (!r || r.length > s.length + a) && (r = s, i = o, !s.length)) break;
			if (o.solid) {
				if (n) break;
				a += 2;
			}
		}
		if (!r) return null;
		this.sync(i);
		for (let e = 0; e < r.length; e++) t = this.enterInner(r[e], null, t, !1);
		return t;
	}
	insertNode(e, t, n) {
		if (e.isInline && this.needsBlock && !this.top.type) {
			let e = this.textblockFromContext();
			e && (t = this.enterInner(e, null, t));
		}
		let r = this.findPlace(e, t, n);
		if (r) {
			this.closeExtra();
			let t = this.top;
			t.match &&= t.match.matchType(e.type);
			let n = N.none;
			for (let i of r.concat(e.marks)) (t.type ? t.type.allowsMarkType(i.type) : _r(i.type, e.type)) && (n = i.addToSet(n));
			return t.content.push(e.mark(n)), !0;
		}
		return !1;
	}
	enter(e, t, n, r) {
		let i = this.findPlace(e.create(t), n, !1);
		return i &&= this.enterInner(e, t, n, !0, r), i;
	}
	enterInner(e, t, n, r = !1, i) {
		this.closeExtra();
		let a = this.top;
		a.match = a.match && a.match.matchType(e);
		let o = dr(e, i, a.options);
		a.options & ur && a.content.length == 0 && (o |= ur);
		let s = N.none;
		return n = n.filter((t) => !(a.type ? a.type.allowsMarkType(t.type) : _r(t.type, e)) || (s = t.addToSet(s), !1)), this.nodes.push(new fr(e, t, s, r, null, o)), this.open++, n;
	}
	closeExtra(e = !1) {
		let t = this.nodes.length - 1;
		if (t > this.open) {
			for (; t > this.open; t--) this.nodes[t - 1].content.push(this.nodes[t].finish(e));
			this.nodes.length = this.open + 1;
		}
	}
	finish() {
		return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
	}
	sync(e) {
		for (let t = this.open; t >= 0; t--) if (this.nodes[t] == e) return this.open = t, !0;
		else this.localPreserveWS && (this.nodes[t].options |= cr);
		return !1;
	}
	get currentPos() {
		this.closeExtra();
		let e = 0;
		for (let t = this.open; t >= 0; t--) {
			let n = this.nodes[t].content;
			for (let t = n.length - 1; t >= 0; t--) e += n[t].nodeSize;
			t && e++;
		}
		return e;
	}
	findAtPoint(e, t) {
		if (this.find) for (let n = 0; n < this.find.length; n++) this.find[n].node == e && this.find[n].offset == t && (this.find[n].pos = this.currentPos);
	}
	findInside(e) {
		if (this.find) for (let t = 0; t < this.find.length; t++) this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
	}
	findAround(e, t, n) {
		if (e != t && this.find) for (let r = 0; r < this.find.length; r++) this.find[r].pos == null && e.nodeType == 1 && e.contains(this.find[r].node) && t.compareDocumentPosition(this.find[r].node) & (n ? 2 : 4) && (this.find[r].pos = this.currentPos);
	}
	findInText(e) {
		if (this.find) for (let t = 0; t < this.find.length; t++) this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
	}
	matchesContext(e) {
		if (e.indexOf("|") > -1) return e.split(/\s*\|\s*/).some(this.matchesContext, this);
		let t = e.split("/"), n = this.options.context, r = !this.isOpen && (!n || n.parent.type == this.nodes[0].type), i = -(n ? n.depth + 1 : 0) + +!r, a = (e, o) => {
			for (; e >= 0; e--) {
				let s = t[e];
				if (s == "") {
					if (e == t.length - 1 || e == 0) continue;
					for (; o >= i; o--) if (a(e - 1, o)) return !0;
					return !1;
				}
				{
					let e = o > 0 || o == 0 && r ? this.nodes[o].type : n && o >= i ? n.node(o - i).type : null;
					if (!e || e.name != s && !e.isInGroup(s)) return !1;
					o--;
				}
			}
			return !0;
		};
		return a(t.length - 1, this.open);
	}
	textblockFromContext() {
		let e = this.options.context;
		if (e) for (let t = e.depth; t >= 0; t--) {
			let n = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
			if (n && n.isTextblock && n.defaultAttrs) return n;
		}
		for (let e in this.parser.schema.nodes) {
			let t = this.parser.schema.nodes[e];
			if (t.isTextblock && t.defaultAttrs) return t;
		}
	}
};
function mr(e) {
	for (let t = e.firstChild, n = null; t; t = t.nextSibling) {
		let e = t.nodeType == 1 ? t.nodeName.toLowerCase() : null;
		e && sr.hasOwnProperty(e) && n ? (n.appendChild(t), t = n) : e == "li" ? n = t : e && (n = null);
	}
}
function hr(e, t) {
	return (e.matches || e.msMatchesSelector || e.webkitMatchesSelector || e.mozMatchesSelector).call(e, t);
}
function gr(e) {
	let t = {};
	for (let n in e) t[n] = e[n];
	return t;
}
function _r(e, t) {
	let n = t.schema.nodes;
	for (let r in n) {
		let i = n[r];
		if (!i.allowsMarkType(e)) continue;
		let a = [], o = (e) => {
			a.push(e);
			for (let n = 0; n < e.edgeCount; n++) {
				let { type: r, next: i } = e.edge(n);
				if (r == t || a.indexOf(i) < 0 && o(i)) return !0;
			}
		};
		if (o(i.contentMatch)) return !0;
	}
}
var vr = class e {
	constructor(e, t) {
		this.nodes = e, this.marks = t;
	}
	serializeFragment(e, t = {}, n) {
		n ||= br(t).createDocumentFragment();
		let r = n, i = [];
		return e.forEach((e) => {
			if (i.length || e.marks.length) {
				let n = 0, a = 0;
				for (; n < i.length && a < e.marks.length;) {
					let t = e.marks[a];
					if (!this.marks[t.type.name]) a++;
					else {
						if (!t.eq(i[n][0]) || t.type.spec.spanning === !1) break;
						n++, a++;
					}
				}
				for (; n < i.length;) r = i.pop()[1];
				for (; a < e.marks.length;) {
					let n = e.marks[a++], o = this.serializeMark(n, e.isInline, t);
					o && (i.push([n, r]), r.appendChild(o.dom), r = o.contentDOM || o.dom);
				}
			}
			r.appendChild(this.serializeNodeInner(e, t));
		}), n;
	}
	serializeNodeInner(e, t) {
		if (e.isText) return br(t).createTextNode(e.text);
		let { dom: n, contentDOM: r } = wr(br(t), this.nodes[e.type.name](e), null, e.attrs);
		if (r) {
			if (e.isLeaf) throw RangeError("Content hole not allowed in a leaf node spec");
			this.serializeFragment(e.content, t, r);
		}
		return n;
	}
	serializeNode(e, t = {}) {
		let n = this.serializeNodeInner(e, t);
		for (let r = e.marks.length - 1; r >= 0; r--) {
			let i = this.serializeMark(e.marks[r], e.isInline, t);
			i && ((i.contentDOM || i.dom).appendChild(n), n = i.dom);
		}
		return n;
	}
	serializeMark(e, t, n = {}) {
		let r = this.marks[e.type.name];
		return r && wr(br(n), r(e, t), null, e.attrs);
	}
	static renderSpec(e, t, n = null, r) {
		return typeof t == "string" ? { dom: e.createTextNode(t) } : wr(e, t, n, r);
	}
	static fromSchema(t) {
		return t.cached.domSerializer || (t.cached.domSerializer = new e(this.nodesFromSchema(t), this.marksFromSchema(t)));
	}
	static nodesFromSchema(e) {
		let t = yr(e.nodes);
		return t.text ||= (e) => e.text, t;
	}
	static marksFromSchema(e) {
		return yr(e.marks);
	}
};
function yr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n].spec.toDOM;
		r && (t[n] = r);
	}
	return t;
}
function br(e) {
	return e.document || window.document;
}
var xr = /* @__PURE__ */ new WeakMap();
function Sr(e) {
	let t = xr.get(e);
	return t === void 0 && xr.set(e, t = Cr(e)), t;
}
function Cr(e) {
	let t = null;
	function n(e) {
		if (e && typeof e == "object") {
			if (Array.isArray(e)) {
				if (typeof e[0] == "string") t ||= [], t.push(e);
				else for (let t = 0; t < e.length; t++) n(e[t]);
			} else for (let t in e) n(e[t]);
		}
	}
	return n(e), t;
}
function wr(e, t, n, r) {
	if (t.nodeType == 1) return { dom: t };
	if (t.dom && t.dom.nodeType == 1) return t;
	let i = t[0], a;
	if (typeof i != "string") throw RangeError("Invalid array passed to renderSpec");
	if (r && (a = Sr(r)) && a.indexOf(t) > -1) throw RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
	let o = i.indexOf(" ");
	o > 0 && (n = i.slice(0, o), i = i.slice(o + 1));
	let s, c = n ? e.createElementNS(n, i) : e.createElement(i), l = t[1], u = 1;
	if (l && typeof l == "object" && l.nodeType == null && !Array.isArray(l)) {
		u = 2;
		for (let e in l) if (l[e] != null) {
			let t = e.indexOf(" ");
			t > 0 ? c.setAttributeNS(e.slice(0, t), e.slice(t + 1), l[e]) : e == "style" && c.style ? c.style.cssText = l[e] : c.setAttribute(e, l[e]);
		}
	}
	for (let i = u; i < t.length; i++) {
		let a = t[i];
		if (a === 0) {
			if (i < t.length - 1 || i > u) throw RangeError("Content hole must be the only child of its parent node");
			return {
				dom: c,
				contentDOM: c
			};
		}
		if (typeof a == "string") c.appendChild(e.createTextNode(a));
		else {
			let { dom: t, contentDOM: i } = wr(e, a, n, r);
			if (c.appendChild(t), i) {
				if (s) throw RangeError("Multiple content holes");
				s = i;
			}
		}
	}
	return {
		dom: c,
		contentDOM: s
	};
}
var Tr = 65535, Er = 2 ** 16;
function Dr(e, t) {
	return e + t * Er;
}
function Or(e) {
	return e & Tr;
}
function kr(e) {
	return (e - (e & Tr)) / Er;
}
var Ar = 1, jr = 2, Mr = 4, Nr = 8, Pr = class {
	constructor(e, t, n) {
		this.pos = e, this.delInfo = t, this.recover = n;
	}
	get deleted() {
		return (this.delInfo & Nr) > 0;
	}
	get deletedBefore() {
		return (this.delInfo & 5) > 0;
	}
	get deletedAfter() {
		return (this.delInfo & 6) > 0;
	}
	get deletedAcross() {
		return (this.delInfo & Mr) > 0;
	}
}, Fr = class e {
	constructor(t, n = !1) {
		if (this.ranges = t, this.inverted = n, !t.length && e.empty) return e.empty;
	}
	recover(e) {
		let t = 0, n = Or(e);
		if (!this.inverted) for (let e = 0; e < n; e++) t += this.ranges[e * 3 + 2] - this.ranges[e * 3 + 1];
		return this.ranges[n * 3] + t + kr(e);
	}
	mapResult(e, t = 1) {
		return this._map(e, t, !1);
	}
	map(e, t = 1) {
		return this._map(e, t, !0);
	}
	_map(e, t, n) {
		let r = 0, i = this.inverted ? 2 : 1, a = this.inverted ? 1 : 2;
		for (let o = 0; o < this.ranges.length; o += 3) {
			let s = this.ranges[o] - (this.inverted ? r : 0);
			if (s > e) break;
			let c = this.ranges[o + i], l = this.ranges[o + a], u = s + c;
			if (e <= u) {
				let i = c ? e == s ? -1 : e == u ? 1 : t : t, a = s + r + (i < 0 ? 0 : l);
				if (n) return a;
				let d = e == (t < 0 ? s : u) ? null : Dr(o / 3, e - s), f = 0;
				return c && (f |= e == s ? jr : e == u ? Ar : Mr, (t < 0 ? e != s : e != u) && (f |= Nr)), new Pr(a, f, d);
			}
			r += l - c;
		}
		return n ? e + r : new Pr(e + r, 0, null);
	}
	touches(e, t) {
		let n = 0, r = Or(t), i = this.inverted ? 2 : 1, a = this.inverted ? 1 : 2;
		for (let t = 0; t < this.ranges.length; t += 3) {
			let o = this.ranges[t] - (this.inverted ? n : 0);
			if (o > e) break;
			let s = this.ranges[t + i];
			if (e <= o + s && t == r * 3) return !0;
			n += this.ranges[t + a] - s;
		}
		return !1;
	}
	forEach(e) {
		let t = this.inverted ? 2 : 1, n = this.inverted ? 1 : 2;
		for (let r = 0, i = 0; r < this.ranges.length; r += 3) {
			let a = this.ranges[r], o = a - (this.inverted ? i : 0), s = a + (this.inverted ? 0 : i), c = this.ranges[r + t], l = this.ranges[r + n];
			e(o, o + c, s, s + l), i += l - c;
		}
	}
	invert() {
		return new e(this.ranges, !this.inverted);
	}
	toString() {
		return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
	}
	static offset(t) {
		return t == 0 ? e.empty : new e(t < 0 ? [
			0,
			-t,
			0
		] : [
			0,
			0,
			t
		]);
	}
};
Fr.empty = new Fr([]);
var Ir = class e {
	constructor(e, t, n = 0, r = e ? e.length : 0) {
		this.mirror = t, this.from = n, this.to = r, this._maps = e || [], this.ownData = !(e || t);
	}
	get maps() {
		return this._maps;
	}
	slice(t = 0, n = this.maps.length) {
		return new e(this._maps, this.mirror, t, n);
	}
	appendMap(e, t) {
		this.ownData ||= (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
	}
	appendMapping(e) {
		for (let t = 0, n = this._maps.length; t < e._maps.length; t++) {
			let r = e.getMirror(t);
			this.appendMap(e._maps[t], r != null && r < t ? n + r : void 0);
		}
	}
	getMirror(e) {
		if (this.mirror) {
			for (let t = 0; t < this.mirror.length; t++) if (this.mirror[t] == e) return this.mirror[t + (t % 2 ? -1 : 1)];
		}
	}
	setMirror(e, t) {
		this.mirror ||= [], this.mirror.push(e, t);
	}
	appendMappingInverted(e) {
		for (let t = e.maps.length - 1, n = this._maps.length + e._maps.length; t >= 0; t--) {
			let r = e.getMirror(t);
			this.appendMap(e._maps[t].invert(), r != null && r > t ? n - r - 1 : void 0);
		}
	}
	invert() {
		let t = new e();
		return t.appendMappingInverted(this), t;
	}
	map(e, t = 1) {
		if (this.mirror) return this._map(e, t, !0);
		for (let n = this.from; n < this.to; n++) e = this._maps[n].map(e, t);
		return e;
	}
	mapResult(e, t = 1) {
		return this._map(e, t, !1);
	}
	_map(e, t, n) {
		let r = 0;
		for (let n = this.from; n < this.to; n++) {
			let i = this._maps[n].mapResult(e, t);
			if (i.recover != null) {
				let t = this.getMirror(n);
				if (t != null && t > n && t < this.to) {
					n = t, e = this._maps[t].recover(i.recover);
					continue;
				}
			}
			r |= i.delInfo, e = i.pos;
		}
		return n ? e : new Pr(e, r, null);
	}
}, Lr = Object.create(null), F = class {
	getMap() {
		return Fr.empty;
	}
	merge(e) {
		return null;
	}
	static fromJSON(e, t) {
		if (!t || !t.stepType) throw RangeError("Invalid input for Step.fromJSON");
		let n = Lr[t.stepType];
		if (!n) throw RangeError(`No step type ${t.stepType} defined`);
		return n.fromJSON(e, t);
	}
	static jsonID(e, t) {
		if (e in Lr) throw RangeError("Duplicate use of step JSON ID " + e);
		return Lr[e] = t, t.prototype.jsonID = e, t;
	}
}, Rr = class e {
	constructor(e, t) {
		this.doc = e, this.failed = t;
	}
	static ok(t) {
		return new e(t, null);
	}
	static fail(t) {
		return new e(null, t);
	}
	static fromReplace(t, n, r, i) {
		try {
			return e.ok(t.replace(n, r, i));
		} catch (t) {
			if (t instanceof un) return e.fail(t.message);
			throw t;
		}
	}
};
function zr(e, t, n) {
	let r = [];
	for (let i = 0; i < e.childCount; i++) {
		let a = e.child(i);
		a.content.size && (a = a.copy(zr(a.content, t, a))), a.isInline && (a = t(a, n, i)), r.push(a);
	}
	return M.fromArray(r);
}
var Br = class e extends F {
	constructor(e, t, n) {
		super(), this.from = e, this.to = t, this.mark = n;
	}
	apply(e) {
		let t = e.slice(this.from, this.to), n = e.resolve(this.from), r = n.node(n.sharedDepth(this.to)), i = new P(zr(t.content, (e, t) => !e.isAtom || !t.type.allowsMarkType(this.mark.type) ? e : e.mark(this.mark.addToSet(e.marks)), r), t.openStart, t.openEnd);
		return Rr.fromReplace(e, this.from, this.to, i);
	}
	invert(t) {
		let n = [];
		return t.nodesBetween(this.from, this.to, (t, r) => {
			if (t.isInline && t.isAtom) {
				let i = this.mark.addToSet(t.marks);
				if (!N.sameSet(i, t.marks)) {
					let a = Math.max(this.from, r), o = Math.min(this.to, r + t.nodeSize);
					Hr(Vr, a, o, this.mark, n);
					for (let r of t.marks) r.isInSet(i) || Hr(e, a, o, r, n);
				}
			}
		}), n.length == 1 ? n[0] : new Ur(n);
	}
	map(t) {
		let n = t.map(this.from, 1), r = t.map(this.to, -1);
		return n >= r ? null : new e(n, r, this.mark);
	}
	merge(t) {
		return t instanceof e && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from ? new e(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark) : null;
	}
	toJSON() {
		return {
			stepType: "addMark",
			mark: this.mark.toJSON(),
			from: this.from,
			to: this.to
		};
	}
	static fromJSON(t, n) {
		if (typeof n.from != "number" || typeof n.to != "number") throw RangeError("Invalid input for AddMarkStep.fromJSON");
		return new e(n.from, n.to, t.markFromJSON(n.mark));
	}
};
F.jsonID("addMark", Br);
var Vr = class e extends F {
	constructor(e, t, n) {
		super(), this.from = e, this.to = t, this.mark = n;
	}
	apply(e) {
		let t = e.slice(this.from, this.to), n = new P(zr(t.content, (e) => e.mark(this.mark.removeFromSet(e.marks)), e), t.openStart, t.openEnd);
		return Rr.fromReplace(e, this.from, this.to, n);
	}
	invert(e) {
		let t = [];
		return e.nodesBetween(this.from, this.to, (e, n) => {
			e.isInline && e.isAtom && this.mark.isInSet(e.marks) && Hr(Br, Math.max(this.from, n), Math.min(this.to, n + e.nodeSize), this.mark, t);
		}), t.length == 1 ? t[0] : new Ur(t);
	}
	map(t) {
		let n = t.map(this.from, 1), r = t.map(this.to, -1);
		return n >= r ? null : new e(n, r, this.mark);
	}
	merge(t) {
		return t instanceof e && t.mark.eq(this.mark) && this.from <= t.to && this.to >= t.from ? new e(Math.min(this.from, t.from), Math.max(this.to, t.to), this.mark) : null;
	}
	toJSON() {
		return {
			stepType: "removeMark",
			mark: this.mark.toJSON(),
			from: this.from,
			to: this.to
		};
	}
	static fromJSON(t, n) {
		if (typeof n.from != "number" || typeof n.to != "number") throw RangeError("Invalid input for RemoveMarkStep.fromJSON");
		return new e(n.from, n.to, t.markFromJSON(n.mark));
	}
};
F.jsonID("removeMark", Vr);
function Hr(e, t, n, r, i) {
	let a = i.length ? i[i.length - 1] : null;
	a && a instanceof e && a.to == t && a.mark.eq(r) ? i[i.length - 1] = new e(a.from, n, r) : i.push(new e(t, n, r));
}
var Ur = class e extends F {
	constructor(e) {
		super(), this.steps = e;
	}
	apply(e) {
		for (let t of this.steps) {
			let n = t.apply(e);
			if (!n.doc) return n;
			e = n.doc;
		}
		return new Rr(e, null);
	}
	invert(t) {
		return new e(this.steps.map((e) => e.invert(t)));
	}
	map(t) {
		let n = [];
		for (let e of this.steps) {
			let r = e.map(t);
			r && n.push(r);
		}
		return n.length ? new e(n) : null;
	}
	toJSON() {
		return {
			stepType: "markSet",
			steps: this.steps.map((e) => e.toJSON())
		};
	}
	static fromJSON(t, n) {
		if (!Array.isArray(n.steps) || !n.steps.every((e) => e.stepType == "addMark" || e.stepType == "removeMark")) throw RangeError("Invalid JSON for MarkSetStep");
		return new e(n.steps.map((e) => F.fromJSON(t, e)));
	}
};
F.jsonID("markSet", Ur);
var Wr = class e extends F {
	constructor(e, t) {
		super(), this.pos = e, this.mark = t;
	}
	apply(e) {
		let t = e.nodeAt(this.pos);
		if (!t) return Rr.fail("No node at mark step's position");
		let n = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
		return Rr.fromReplace(e, this.pos, this.pos + 1, new P(M.from(n), 0, +!t.isLeaf));
	}
	invert(t) {
		let n = t.nodeAt(this.pos);
		if (n) {
			let t = this.mark.addToSet(n.marks);
			if (t.length == n.marks.length) {
				for (let r = 0; r < n.marks.length; r++) if (!n.marks[r].isInSet(t)) return new e(this.pos, n.marks[r]);
				return new e(this.pos, this.mark);
			}
		}
		return new Gr(this.pos, this.mark);
	}
	map(t) {
		let n = t.mapResult(this.pos, 1);
		return n.deletedAfter ? null : new e(n.pos, this.mark);
	}
	toJSON() {
		return {
			stepType: "addNodeMark",
			pos: this.pos,
			mark: this.mark.toJSON()
		};
	}
	static fromJSON(t, n) {
		if (typeof n.pos != "number") throw RangeError("Invalid input for AddNodeMarkStep.fromJSON");
		return new e(n.pos, t.markFromJSON(n.mark));
	}
};
F.jsonID("addNodeMark", Wr);
var Gr = class e extends F {
	constructor(e, t) {
		super(), this.pos = e, this.mark = t;
	}
	apply(e) {
		let t = e.nodeAt(this.pos);
		if (!t) return Rr.fail("No node at mark step's position");
		let n = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
		return Rr.fromReplace(e, this.pos, this.pos + 1, new P(M.from(n), 0, +!t.isLeaf));
	}
	invert(e) {
		let t = e.nodeAt(this.pos);
		return !t || !this.mark.isInSet(t.marks) ? this : new Wr(this.pos, this.mark);
	}
	map(t) {
		let n = t.mapResult(this.pos, 1);
		return n.deletedAfter ? null : new e(n.pos, this.mark);
	}
	toJSON() {
		return {
			stepType: "removeNodeMark",
			pos: this.pos,
			mark: this.mark.toJSON()
		};
	}
	static fromJSON(t, n) {
		if (typeof n.pos != "number") throw RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
		return new e(n.pos, t.markFromJSON(n.mark));
	}
};
F.jsonID("removeNodeMark", Gr);
var Kr = class e extends F {
	constructor(e, t, n, r = !1) {
		super(), this.from = e, this.to = t, this.slice = n, this.structure = r;
	}
	apply(e) {
		return this.structure && Jr(e, this.from, this.to) ? Rr.fail("Structure replace would overwrite content") : Rr.fromReplace(e, this.from, this.to, this.slice);
	}
	getMap() {
		return new Fr([
			this.from,
			this.to - this.from,
			this.slice.size
		]);
	}
	invert(t) {
		return new e(this.from, this.from + this.slice.size, t.slice(this.from, this.to));
	}
	map(t) {
		let n = t.mapResult(this.to, -1), r = this.from == this.to && e.MAP_BIAS < 0 ? n : t.mapResult(this.from, 1);
		return r.deletedAcross && n.deletedAcross ? null : new e(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
	}
	merge(t) {
		if (!(t instanceof e) || t.structure || this.structure) return null;
		if (this.from + this.slice.size == t.from && !this.slice.openEnd && !t.slice.openStart) {
			let n = this.slice.size + t.slice.size == 0 ? P.empty : new P(this.slice.content.append(t.slice.content), this.slice.openStart, t.slice.openEnd);
			return new e(this.from, this.to + (t.to - t.from), n, this.structure);
		}
		if (t.to == this.from && !this.slice.openStart && !t.slice.openEnd) {
			let n = this.slice.size + t.slice.size == 0 ? P.empty : new P(t.slice.content.append(this.slice.content), t.slice.openStart, this.slice.openEnd);
			return new e(t.from, this.to, n, this.structure);
		}
		return null;
	}
	toJSON() {
		let e = {
			stepType: "replace",
			from: this.from,
			to: this.to
		};
		return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
	}
	static fromJSON(t, n) {
		if (typeof n.from != "number" || typeof n.to != "number") throw RangeError("Invalid input for ReplaceStep.fromJSON");
		return new e(n.from, n.to, P.fromJSON(t, n.slice), !!n.structure);
	}
};
Kr.MAP_BIAS = 1, F.jsonID("replace", Kr);
var qr = class e extends F {
	constructor(e, t, n, r, i, a, o = !1) {
		super(), this.from = e, this.to = t, this.gapFrom = n, this.gapTo = r, this.slice = i, this.insert = a, this.structure = o;
	}
	apply(e) {
		if (this.structure && (Jr(e, this.from, this.gapFrom) || Jr(e, this.gapTo, this.to))) return Rr.fail("Structure gap-replace would overwrite content");
		let t = e.slice(this.gapFrom, this.gapTo);
		if (t.openStart || t.openEnd) return Rr.fail("Gap is not a flat range");
		let n = this.slice.insertAt(this.insert, t.content);
		return n ? Rr.fromReplace(e, this.from, this.to, n) : Rr.fail("Content does not fit in gap");
	}
	getMap() {
		return new Fr([
			this.from,
			this.gapFrom - this.from,
			this.insert,
			this.gapTo,
			this.to - this.gapTo,
			this.slice.size - this.insert
		]);
	}
	invert(t) {
		let n = this.gapTo - this.gapFrom;
		return new e(this.from, this.from + this.slice.size + n, this.from + this.insert, this.from + this.insert + n, t.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
	}
	map(t) {
		let n = t.mapResult(this.from, 1), r = t.mapResult(this.to, -1), i = this.from == this.gapFrom ? n.pos : t.map(this.gapFrom, -1), a = this.to == this.gapTo ? r.pos : t.map(this.gapTo, 1);
		return n.deletedAcross && r.deletedAcross || i < n.pos || a > r.pos ? null : new e(n.pos, r.pos, i, a, this.slice, this.insert, this.structure);
	}
	toJSON() {
		let e = {
			stepType: "replaceAround",
			from: this.from,
			to: this.to,
			gapFrom: this.gapFrom,
			gapTo: this.gapTo,
			insert: this.insert
		};
		return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
	}
	static fromJSON(t, n) {
		if (typeof n.from != "number" || typeof n.to != "number" || typeof n.gapFrom != "number" || typeof n.gapTo != "number" || typeof n.insert != "number") throw RangeError("Invalid input for ReplaceAroundStep.fromJSON");
		return new e(n.from, n.to, n.gapFrom, n.gapTo, P.fromJSON(t, n.slice), n.insert, !!n.structure);
	}
};
F.jsonID("replaceAround", qr);
function Jr(e, t, n) {
	let r = e.resolve(t), i = n - t, a = r.depth;
	for (; i > 0 && a > 0 && r.indexAfter(a) == r.node(a).childCount;) a--, i--;
	if (i > 0) {
		let e = r.node(a).maybeChild(r.indexAfter(a));
		for (; i > 0;) {
			if (!e || e.isLeaf) return !0;
			e = e.firstChild, i--;
		}
	}
	return !1;
}
function Yr(e, t, n, r) {
	let i = [];
	e.doc.nodesBetween(t, n, (e, a, o) => {
		if (!e.isInline) return;
		let s = e.marks;
		!r.isInSet(s) && o.type.allowsMarkType(r.type) && Hr(Br, Math.max(a, t), Math.min(a + e.nodeSize, n), r, i);
	}), i.forEach((t) => e.step(t));
}
function Xr(e, t, n, r) {
	let i = [], a = 0;
	e.doc.nodesBetween(t, n, (e, o) => {
		if (!e.isInline || !e.isAtom) return;
		a++;
		let s = null;
		if (r instanceof $n) {
			let t = e.marks, n;
			for (; n = r.isInSet(t);) (s ||= []).push(n), t = n.removeFromSet(t);
		} else r ? r.isInSet(e.marks) && (s = [r]) : s = e.marks;
		if (s && s.length) {
			let r = Math.min(o + e.nodeSize, n);
			for (let e = 0; e < s.length; e++) {
				let n = s[e], c;
				for (let e = 0; e < i.length; e++) {
					let t = i[e];
					t.step == a - 1 && n.eq(i[e].style) && (c = t);
				}
				c ? (c.to = r, c.step = a) : i.push({
					style: n,
					from: Math.max(o, t),
					to: r,
					step: a
				});
			}
		}
	}), i.forEach((t) => e.step(new Vr(t.from, t.to, t.style)));
}
function Zr(e, t, n, r = n.contentMatch, i = !0) {
	let a = e.doc.nodeAt(t), o = [], s = t + 1;
	for (let t = 0; t < a.childCount; t++) {
		let c = a.child(t), l = s + c.nodeSize, u = r.matchType(c.type);
		if (!u) o.push(new Kr(s, l, P.empty));
		else {
			r = u;
			for (let t = 0; t < c.marks.length; t++) n.allowsMarkType(c.marks[t].type) || e.step(new Vr(s, l, c.marks[t]));
			if (i && c.isText && n.whitespace != "pre") {
				let e, t = /\r?\n|\r/g, r;
				for (; e = t.exec(c.text);) r ||= new P(M.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0), o.push(new Kr(s + e.index, s + e.index + e[0].length, r));
			}
		}
		s = l;
	}
	if (!r.validEnd) {
		let t = r.fillBefore(M.empty, !0);
		e.replace(s, s, new P(t, 0, 0));
	}
	for (let t = o.length - 1; t >= 0; t--) e.step(o[t]);
}
function Qr(e, t, n) {
	return (t == 0 || e.canReplace(t, e.childCount)) && (n == e.childCount || e.canReplace(0, n));
}
function $r(e) {
	let t = e.parent.content.cutByIndex(e.startIndex, e.endIndex);
	for (let n = e.depth, r = 0, i = 0;; --n) {
		let a = e.$from.node(n), o = e.$from.index(n) + r, s = e.$to.indexAfter(n) - i;
		if (n < e.depth && a.canReplace(o, s, t)) return n;
		if (n == 0 || a.type.spec.isolating || !Qr(a, o, s)) break;
		o && (r = 1), s < a.childCount && (i = 1);
	}
	return null;
}
function ei(e, t, n) {
	let { $from: r, $to: i, depth: a } = t, o = r.before(a + 1), s = i.after(a + 1), c = o, l = s, u = M.empty, d = 0;
	for (let e = a, t = !1; e > n; e--) t || r.index(e) > 0 ? (t = !0, u = M.from(r.node(e).copy(u)), d++) : c--;
	let f = M.empty, p = 0;
	for (let e = a, t = !1; e > n; e--) t || i.after(e + 1) < i.end(e) ? (t = !0, f = M.from(i.node(e).copy(f)), p++) : l++;
	e.step(new qr(c, l, o, s, new P(u.append(f), d, p), u.size - d, !0));
}
function ti(e, t, n = null, r = e) {
	let i = ri(e, t), a = i && ii(r, t);
	return a ? i.map(ni).concat({
		type: t,
		attrs: n
	}).concat(a.map(ni)) : null;
}
function ni(e) {
	return {
		type: e,
		attrs: null
	};
}
function ri(e, t) {
	let { parent: n, startIndex: r, endIndex: i } = e, a = n.contentMatchAt(r).findWrapping(t);
	if (!a) return null;
	let o = a.length ? a[0] : t;
	return n.canReplaceWith(r, i, o) ? a : null;
}
function ii(e, t) {
	let { parent: n, startIndex: r, endIndex: i } = e, a = n.child(r), o = t.contentMatch.findWrapping(a.type);
	if (!o) return null;
	let s = (o.length ? o[o.length - 1] : t).contentMatch;
	for (let e = r; s && e < i; e++) s = s.matchType(n.child(e).type);
	return !s || !s.validEnd ? null : o;
}
function ai(e, t, n) {
	let r = M.empty;
	for (let e = n.length - 1; e >= 0; e--) {
		if (r.size) {
			let t = n[e].type.contentMatch.matchFragment(r);
			if (!t || !t.validEnd) throw RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
		}
		r = M.from(n[e].type.create(n[e].attrs, r));
	}
	let i = t.start, a = t.end;
	e.step(new qr(i, a, i, a, new P(r, 0, 0), n.length, !0));
}
function oi(e, t, n, r, i) {
	if (!r.isTextblock) throw RangeError("Type given to setBlockType should be a textblock");
	let a = e.steps.length;
	e.doc.nodesBetween(t, n, (t, n) => {
		let o = typeof i == "function" ? i(t) : i;
		if (t.isTextblock && !t.hasMarkup(r, o) && li(e.doc, e.mapping.slice(a).map(n), r)) {
			let i = null;
			if (r.schema.linebreakReplacement) {
				let e = r.whitespace == "pre", t = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
				e && !t ? i = !1 : !e && t && (i = !0);
			}
			i === !1 && ci(e, t, n, a), Zr(e, e.mapping.slice(a).map(n, 1), r, void 0, i === null);
			let s = e.mapping.slice(a), c = s.map(n, 1), l = s.map(n + t.nodeSize, 1);
			return e.step(new qr(c, l, c + 1, l - 1, new P(M.from(r.create(o, null, t.marks)), 0, 0), 1, !0)), i === !0 && si(e, t, n, a), !1;
		}
	});
}
function si(e, t, n, r) {
	t.forEach((i, a) => {
		if (i.isText) {
			let o, s = /\r?\n|\r/g;
			for (; o = s.exec(i.text);) {
				let i = e.mapping.slice(r).map(n + 1 + a + o.index);
				e.replaceWith(i, i + 1, t.type.schema.linebreakReplacement.create());
			}
		}
	});
}
function ci(e, t, n, r) {
	t.forEach((i, a) => {
		if (i.type == i.type.schema.linebreakReplacement) {
			let i = e.mapping.slice(r).map(n + 1 + a);
			e.replaceWith(i, i + 1, t.type.schema.text("\n"));
		}
	});
}
function li(e, t, n) {
	let r = e.resolve(t), i = r.index();
	return r.parent.canReplaceWith(i, i + 1, n);
}
function ui(e, t, n, r, i) {
	let a = e.doc.nodeAt(t);
	if (!a) throw RangeError("No node at given position");
	n ||= a.type;
	let o = n.create(r, null, i || a.marks);
	if (a.isLeaf) return e.replaceWith(t, t + a.nodeSize, o);
	if (!n.validContent(a.content)) throw RangeError("Invalid content for node type " + n.name);
	e.step(new qr(t, t + a.nodeSize, t + 1, t + a.nodeSize - 1, new P(M.from(o), 0, 0), 1, !0));
}
function di(e, t, n = 1, r) {
	let i = e.resolve(t), a = i.depth - n, o = r && r[r.length - 1] || i.parent;
	if (a < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !o.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount))) return !1;
	for (let e = i.depth - 1, t = n - 2; e > a; e--, t--) {
		let n = i.node(e), a = i.index(e);
		if (n.type.spec.isolating) return !1;
		let o = n.content.cutByIndex(a, n.childCount), s = r && r[t + 1];
		s && (o = o.replaceChild(0, s.type.create(s.attrs)));
		let c = r && r[t] || n;
		if (!n.canReplace(a + 1, n.childCount) || !c.type.validContent(o)) return !1;
	}
	let s = i.indexAfter(a), c = r && r[0];
	return i.node(a).canReplaceWith(s, s, c ? c.type : i.node(a + 1).type);
}
function fi(e, t, n = 1, r) {
	let i = e.doc.resolve(t), a = M.empty, o = M.empty;
	for (let e = i.depth, t = i.depth - n, s = n - 1; e > t; e--, s--) {
		a = M.from(i.node(e).copy(a));
		let t = r && r[s];
		o = M.from(t ? t.type.create(t.attrs, o) : i.node(e).copy(o));
	}
	e.step(new Kr(t, t, new P(a.append(o), n, n), !0));
}
function pi(e, t) {
	let n = e.resolve(t), r = n.index();
	return hi(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function mi(e, t) {
	t.content.size || e.type.compatibleContent(t.type);
	let n = e.contentMatchAt(e.childCount), { linebreakReplacement: r } = e.type.schema;
	for (let i = 0; i < t.childCount; i++) {
		let a = t.child(i), o = a.type == r ? e.type.schema.nodes.text : a.type;
		if (n = n.matchType(o), !n || !e.type.allowsMarks(a.marks)) return !1;
	}
	return n.validEnd;
}
function hi(e, t) {
	return !!(e && t && !e.isLeaf && mi(e, t));
}
function gi(e, t, n = -1) {
	let r = e.resolve(t);
	for (let e = r.depth;; e--) {
		let i, a, o = r.index(e);
		if (e == r.depth ? (i = r.nodeBefore, a = r.nodeAfter) : n > 0 ? (i = r.node(e + 1), o++, a = r.node(e).maybeChild(o)) : (i = r.node(e).maybeChild(o - 1), a = r.node(e + 1)), i && !i.isTextblock && hi(i, a) && r.node(e).canReplace(o, o + 1)) return t;
		if (e == 0) break;
		t = n < 0 ? r.before(e) : r.after(e);
	}
}
function _i(e, t, n) {
	let r = null, { linebreakReplacement: i } = e.doc.type.schema, a = e.doc.resolve(t - n), o = a.node().type;
	if (i && o.inlineContent) {
		let e = o.whitespace == "pre", t = !!o.contentMatch.matchType(i);
		e && !t ? r = !1 : !e && t && (r = !0);
	}
	let s = e.steps.length;
	if (r === !1) {
		let r = e.doc.resolve(t + n);
		ci(e, r.node(), r.before(), s);
	}
	o.inlineContent && Zr(e, t + n - 1, o, a.node().contentMatchAt(a.index()), r == null);
	let c = e.mapping.slice(s), l = c.map(t - n);
	if (e.step(new Kr(l, c.map(t + n, -1), P.empty, !0)), r === !0) {
		let t = e.doc.resolve(l);
		si(e, t.node(), t.before(), e.steps.length);
	}
	return e;
}
function vi(e, t, n) {
	let r = e.resolve(t);
	if (r.parent.canReplaceWith(r.index(), r.index(), n)) return t;
	if (r.parentOffset == 0) for (let e = r.depth - 1; e >= 0; e--) {
		let t = r.index(e);
		if (r.node(e).canReplaceWith(t, t, n)) return r.before(e + 1);
		if (t > 0) return null;
	}
	if (r.parentOffset == r.parent.content.size) for (let e = r.depth - 1; e >= 0; e--) {
		let t = r.indexAfter(e);
		if (r.node(e).canReplaceWith(t, t, n)) return r.after(e + 1);
		if (t < r.node(e).childCount) return null;
	}
	return null;
}
function yi(e, t, n) {
	let r = e.resolve(t);
	if (!n.content.size) return t;
	let i = n.content;
	for (let e = 0; e < n.openStart; e++) i = i.firstChild.content;
	for (let e = 1; e <= (n.openStart == 0 && n.size ? 2 : 1); e++) for (let t = r.depth; t >= 0; t--) {
		let n = t == r.depth ? 0 : r.pos <= (r.start(t + 1) + r.end(t + 1)) / 2 ? -1 : 1, a = r.index(t) + +(n > 0), o = r.node(t), s = !1;
		if (e == 1) s = o.canReplace(a, a, i);
		else {
			let e = o.contentMatchAt(a).findWrapping(i.firstChild.type);
			s = e && o.canReplaceWith(a, a, e[0]);
		}
		if (s) return n == 0 ? r.pos : n < 0 ? r.before(t + 1) : r.after(t + 1);
	}
	return null;
}
function bi(e, t, n = t, r = P.empty) {
	if (t == n && !r.size) return null;
	let i = e.resolve(t), a = e.resolve(n);
	return xi(i, a, r) ? new Kr(t, n, r) : new Si(i, a, r).fit();
}
function xi(e, t, n) {
	return !n.openStart && !n.openEnd && e.start() == t.start() && e.parent.canReplace(e.index(), t.index(), n.content);
}
var Si = class {
	constructor(e, t, n) {
		this.$from = e, this.$to = t, this.unplaced = n, this.frontier = [], this.placed = M.empty;
		for (let t = 0; t <= e.depth; t++) {
			let n = e.node(t);
			this.frontier.push({
				type: n.type,
				match: n.contentMatchAt(e.indexAfter(t))
			});
		}
		for (let t = e.depth; t > 0; t--) this.placed = M.from(e.node(t).copy(this.placed));
	}
	get depth() {
		return this.frontier.length - 1;
	}
	fit() {
		for (; this.unplaced.size;) {
			let e = this.findFittable();
			e ? this.placeNodes(e) : this.openMore() || this.dropNode();
		}
		let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, n = this.$from, r = this.close(e < 0 ? this.$to : n.doc.resolve(e));
		if (!r) return null;
		let i = this.placed, a = n.depth, o = r.depth;
		for (; a && o && i.childCount == 1;) i = i.firstChild.content, a--, o--;
		let s = new P(i, a, o);
		return e > -1 ? new qr(n.pos, e, this.$to.pos, this.$to.end(), s, t) : s.size || n.pos != this.$to.pos ? new Kr(n.pos, r.pos, s) : null;
	}
	findFittable() {
		let e = this.unplaced.openStart;
		for (let t = this.unplaced.content, n = 0, r = this.unplaced.openEnd; n < e; n++) {
			let i = t.firstChild;
			if (t.childCount > 1 && (r = 0), i.type.spec.isolating && r <= n) {
				e = n;
				break;
			}
			t = i.content;
		}
		for (let t = 1; t <= 2; t++) for (let n = t == 1 ? e : this.unplaced.openStart; n >= 0; n--) {
			let e, r = null;
			n ? (r = Ti(this.unplaced.content, n - 1).firstChild, e = r.content) : e = this.unplaced.content;
			let i = e.firstChild;
			for (let e = this.depth; e >= 0; e--) {
				let { type: a, match: o } = this.frontier[e], s, c = null;
				if (t == 1 && (i ? o.matchType(i.type) || (c = o.fillBefore(M.from(i), !1)) : r && a.compatibleContent(r.type))) return {
					sliceDepth: n,
					frontierDepth: e,
					parent: r,
					inject: c
				};
				if (t == 2 && i && (s = o.findWrapping(i.type))) return {
					sliceDepth: n,
					frontierDepth: e,
					parent: r,
					wrap: s
				};
				if (r && o.matchType(r.type)) break;
			}
		}
	}
	openMore() {
		let { content: e, openStart: t, openEnd: n } = this.unplaced;
		return Ai(e, -1) <= t ? !1 : (this.unplaced.size > 1 && Ai(e, 1) > n && n++, this.unplaced = new P(e, t + 1, n), !0);
	}
	dropNode() {
		let { content: e, openStart: t, openEnd: n } = this.unplaced, r = Ti(e, t);
		if (r.childCount <= 1 && t > 0) {
			let i = e.size - t <= t + r.size;
			this.unplaced = new P(Ci(e, t - 1, 1), t - 1, i ? t - 1 : n);
		} else this.unplaced = new P(Ci(e, t, 1), t, n);
	}
	placeNodes({ sliceDepth: e, frontierDepth: t, parent: n, inject: r, wrap: i }) {
		for (; this.depth > t;) this.closeFrontierNode();
		if (i) for (let e = 0; e < i.length; e++) this.openFrontierNode(i[e]);
		let a = this.unplaced, o = n ? n.content : a.content, s = a.openStart - e, c = 0, l = [], { match: u, type: d } = this.frontier[t];
		if (r) {
			for (let e = 0; e < r.childCount; e++) l.push(r.child(e));
			u = u.matchFragment(r);
		}
		let f = o.size + e - (a.content.size - a.openEnd);
		for (; c < o.childCount;) {
			let e = o.child(c), t = u.matchType(e.type);
			if (!t) break;
			c++, (c > 1 || s == 0 || e.content.size) && (u = t, l.push(Ei(e.mark(d.allowedMarks(e.marks)), c == 1 ? s : 0, c == o.childCount ? f : -1)));
		}
		let p = c == o.childCount;
		p || (f = -1), this.placed = wi(this.placed, t, M.from(l)), this.frontier[t].match = u, p && f < 0 && n && n.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
		for (let e = 0, t = o; e < f; e++) {
			let e = t.lastChild;
			this.frontier.push({
				type: e.type,
				match: e.contentMatchAt(e.childCount)
			}), t = e.content;
		}
		this.unplaced = p ? e == 0 ? P.empty : new P(Ci(a.content, e - 1, 1), e - 1, f < 0 ? a.openEnd : e - 1) : new P(Ci(a.content, e, c), a.openStart, a.openEnd);
	}
	mustMoveInline() {
		if (!this.$to.parent.isTextblock) return -1;
		let e = this.frontier[this.depth], t;
		if (!e.type.isTextblock || !Di(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth) return -1;
		let { depth: n } = this.$to, r = this.$to.after(n);
		for (; n > 1 && r == this.$to.end(--n);) ++r;
		return r;
	}
	findCloseLevel(e) {
		scan: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
			let { match: n, type: r } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), a = Di(e, t, r, n, i);
			if (a) {
				for (let n = t - 1; n >= 0; n--) {
					let { match: t, type: r } = this.frontier[n], i = Di(e, n, r, t, !0);
					if (!i || i.childCount) continue scan;
				}
				return {
					depth: t,
					fit: a,
					move: i ? e.doc.resolve(e.after(t + 1)) : e
				};
			}
		}
	}
	close(e) {
		let t = this.findCloseLevel(e);
		if (!t) return null;
		for (; this.depth > t.depth;) this.closeFrontierNode();
		t.fit.childCount && (this.placed = wi(this.placed, t.depth, t.fit)), e = t.move;
		for (let n = t.depth + 1; n <= e.depth; n++) {
			let t = e.node(n), r = t.type.contentMatch.fillBefore(t.content, !0, e.index(n));
			this.openFrontierNode(t.type, t.attrs, r);
		}
		return e;
	}
	openFrontierNode(e, t = null, n) {
		let r = this.frontier[this.depth];
		r.match = r.match.matchType(e), this.placed = wi(this.placed, this.depth, M.from(e.create(t, n))), this.frontier.push({
			type: e,
			match: e.contentMatch
		});
	}
	closeFrontierNode() {
		let e = this.frontier.pop().match.fillBefore(M.empty, !0);
		e.childCount && (this.placed = wi(this.placed, this.frontier.length, e));
	}
};
function Ci(e, t, n) {
	return t == 0 ? e.cutByIndex(n, e.childCount) : e.replaceChild(0, e.firstChild.copy(Ci(e.firstChild.content, t - 1, n)));
}
function wi(e, t, n) {
	return t == 0 ? e.append(n) : e.replaceChild(e.childCount - 1, e.lastChild.copy(wi(e.lastChild.content, t - 1, n)));
}
function Ti(e, t) {
	for (let n = 0; n < t; n++) e = e.firstChild.content;
	return e;
}
function Ei(e, t, n) {
	if (t <= 0) return e;
	let r = e.content;
	return t > 1 && (r = r.replaceChild(0, Ei(r.firstChild, t - 1, r.childCount == 1 ? n - 1 : 0))), t > 0 && (r = e.type.contentMatch.fillBefore(r).append(r), n <= 0 && (r = r.append(e.type.contentMatch.matchFragment(r).fillBefore(M.empty, !0)))), e.copy(r);
}
function Di(e, t, n, r, i) {
	let a = e.node(t), o = i ? e.indexAfter(t) : e.index(t);
	if (o == a.childCount && !n.compatibleContent(a.type)) return null;
	let s = r.fillBefore(a.content, !0, o);
	return s && !Oi(n, a.content, o) ? s : null;
}
function Oi(e, t, n) {
	for (let r = n; r < t.childCount; r++) if (!e.allowsMarks(t.child(r).marks)) return !0;
	return !1;
}
function ki(e) {
	return e.spec.defining || e.spec.definingForContent;
}
function Ai(e, t) {
	for (let n = 0;; n++) {
		let r = t < 0 ? e.firstChild : e.lastChild;
		if (!r || r.isAtom) return n;
		e = r.content;
	}
}
function ji(e, t, n, r) {
	if (!r.size) return e.deleteRange(t, n);
	let i = e.doc.resolve(t), a = e.doc.resolve(n);
	if (xi(i, a, r)) return e.step(new Kr(t, n, r));
	let o = Fi(i, a);
	o[o.length - 1] == 0 && o.pop();
	let s = -(i.depth + 1);
	o.unshift(s);
	for (let e = i.depth, t = i.pos - 1; e > 0; e--, t--) {
		let n = i.node(e).type.spec;
		if (n.defining || n.definingAsContext || n.isolating) break;
		o.indexOf(e) > -1 ? s = e : i.before(e) == t && o.splice(1, 0, -e);
	}
	let c = o.indexOf(s), l = [], u = r.openStart;
	for (let e = r.content, t = 0;; t++) {
		let n = e.firstChild;
		if (l.push(n), t == r.openStart) break;
		e = n.content;
	}
	for (let e = u - 1; e >= 0; e--) {
		let t = l[e], n = ki(t.type);
		if (n && !t.sameMarkup(i.node(Math.abs(s) - 1))) u = e;
		else if (n || !t.type.isTextblock) break;
	}
	for (let t = r.openStart; t >= 0; t--) {
		let s = (t + u + 1) % (r.openStart + 1), d = l[s];
		if (d) for (let t = 0; t < o.length; t++) {
			let l = o[(t + c) % o.length], u = !0;
			l < 0 && (u = !1, l = -l);
			let f = i.node(l - 1), p = i.index(l - 1);
			if (f.canReplaceWith(p, p, d.type, d.marks)) return e.replace(i.before(l), u ? a.after(l) : n, new P(Mi(r.content, 0, r.openStart, s), s, r.openEnd));
		}
	}
	let d = e.steps.length;
	for (let s = o.length - 1; s >= 0 && (e.replace(t, n, r), !(e.steps.length > d)); s--) {
		let e = o[s];
		e < 0 || (t = i.before(e), n = a.after(e));
	}
}
function Mi(e, t, n, r, i) {
	if (t < n) {
		let i = e.firstChild;
		e = e.replaceChild(0, i.copy(Mi(i.content, t + 1, n, r, i)));
	}
	if (t > r) {
		let t = i.contentMatchAt(0), n = t.fillBefore(e).append(e);
		e = n.append(t.matchFragment(n).fillBefore(M.empty, !0));
	}
	return e;
}
function Ni(e, t, n, r) {
	if (!r.isInline && t == n && e.doc.resolve(t).parent.content.size) {
		let i = vi(e.doc, t, r.type);
		i != null && (t = n = i);
	}
	e.replaceRange(t, n, new P(M.from(r), 0, 0));
}
function Pi(e, t, n) {
	let r = e.doc.resolve(t), i = e.doc.resolve(n);
	if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
		let a = r.sharedDepth(n), o = !1;
		for (let e = r.depth; e > a; e--) r.node(e).type.spec.isolating && (o = !0);
		for (let e = i.depth; e > a; e--) i.node(e).type.spec.isolating && (o = !0);
		if (!o) {
			for (let e = r.depth; e > 0 && t == r.start(e); e--) t = r.before(e);
			for (let e = i.depth; e > 0 && n == i.start(e); e--) n = i.before(e);
			r = e.doc.resolve(t), i = e.doc.resolve(n);
		}
	}
	let a = Fi(r, i);
	for (let t = 0; t < a.length; t++) {
		let n = a[t], o = t == a.length - 1;
		if (o && n == 0 || r.node(n).type.contentMatch.validEnd) return e.delete(r.start(n), i.end(n));
		if (n > 0 && (o || r.node(n - 1).canReplace(r.index(n - 1), i.indexAfter(n - 1)))) return e.delete(r.before(n), i.after(n));
	}
	for (let a = 1; a <= r.depth && a <= i.depth; a++) if (t - r.start(a) == r.depth - a && n > r.end(a) && i.end(a) - n != i.depth - a && r.start(a - 1) == i.start(a - 1) && r.node(a - 1).canReplace(r.index(a - 1), i.index(a - 1))) return e.delete(r.before(a), n);
	e.delete(t, n);
}
function Fi(e, t) {
	let n = [], r = Math.min(e.depth, t.depth);
	for (let i = r; i >= 0; i--) {
		let r = e.start(i);
		if (r < e.pos - (e.depth - i) || t.end(i) > t.pos + (t.depth - i) || e.node(i).type.spec.isolating || t.node(i).type.spec.isolating) break;
		(r == t.start(i) || i == e.depth && i == t.depth && e.parent.inlineContent && t.parent.inlineContent && i && t.start(i - 1) == r - 1) && n.push(i);
	}
	return n;
}
var Ii = class e extends F {
	constructor(e, t, n) {
		super(), this.pos = e, this.attr = t, this.value = n;
	}
	apply(e) {
		let t = e.nodeAt(this.pos);
		if (!t) return Rr.fail("No node at attribute step's position");
		let n = Object.create(null);
		for (let e in t.attrs) n[e] = t.attrs[e];
		n[this.attr] = this.value;
		let r = t.type.create(n, null, t.marks);
		return Rr.fromReplace(e, this.pos, this.pos + 1, new P(M.from(r), 0, +!t.isLeaf));
	}
	getMap() {
		return Fr.empty;
	}
	invert(t) {
		return new e(this.pos, this.attr, t.nodeAt(this.pos).attrs[this.attr]);
	}
	map(t) {
		let n = t.mapResult(this.pos, 1);
		return n.deletedAfter ? null : new e(n.pos, this.attr, this.value);
	}
	toJSON() {
		return {
			stepType: "attr",
			pos: this.pos,
			attr: this.attr,
			value: this.value
		};
	}
	static fromJSON(t, n) {
		if (typeof n.pos != "number" || typeof n.attr != "string") throw RangeError("Invalid input for AttrStep.fromJSON");
		return new e(n.pos, n.attr, n.value);
	}
};
F.jsonID("attr", Ii);
var Li = class e extends F {
	constructor(e, t) {
		super(), this.attr = e, this.value = t;
	}
	apply(e) {
		let t = Object.create(null);
		for (let n in e.attrs) t[n] = e.attrs[n];
		t[this.attr] = this.value;
		let n = e.type.create(t, e.content, e.marks);
		return Rr.ok(n);
	}
	getMap() {
		return Fr.empty;
	}
	invert(t) {
		return new e(this.attr, t.attrs[this.attr]);
	}
	map(e) {
		return this;
	}
	toJSON() {
		return {
			stepType: "docAttr",
			attr: this.attr,
			value: this.value
		};
	}
	static fromJSON(t, n) {
		if (typeof n.attr != "string") throw RangeError("Invalid input for DocAttrStep.fromJSON");
		return new e(n.attr, n.value);
	}
};
F.jsonID("docAttr", Li);
var Ri = class extends Error {};
Ri = function e(t) {
	let n = Error.call(this, t);
	return n.__proto__ = e.prototype, n;
}, Ri.prototype = Object.create(Error.prototype), Ri.prototype.constructor = Ri, Ri.prototype.name = "TransformError";
var zi = class {
	constructor(e) {
		this.doc = e, this.steps = [], this.docs = [], this.mapping = new Ir();
	}
	get before() {
		return this.docs.length ? this.docs[0] : this.doc;
	}
	step(e) {
		let t = this.maybeStep(e);
		if (t.failed) throw new Ri(t.failed);
		return this;
	}
	maybeStep(e) {
		let t = e.apply(this.doc);
		return t.failed || this.addStep(e, t.doc), t;
	}
	get docChanged() {
		return this.steps.length > 0;
	}
	changedRange() {
		let e = 1e9, t = -1e9;
		for (let n = 0; n < this.mapping.maps.length; n++) {
			let r = this.mapping.maps[n];
			n && (e = r.map(e, 1), t = r.map(t, -1)), r.forEach((n, r, i, a) => {
				e = Math.min(e, i), t = Math.max(t, a);
			});
		}
		return e == 1e9 ? null : {
			from: e,
			to: t
		};
	}
	addStep(e, t) {
		this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
	}
	replace(e, t = e, n = P.empty) {
		let r = bi(this.doc, e, t, n);
		return r && this.step(r), this;
	}
	replaceWith(e, t, n) {
		return this.replace(e, t, new P(M.from(n), 0, 0));
	}
	delete(e, t) {
		return this.replace(e, t, P.empty);
	}
	insert(e, t) {
		return this.replaceWith(e, e, t);
	}
	replaceRange(e, t, n) {
		return ji(this, e, t, n), this;
	}
	replaceRangeWith(e, t, n) {
		return Ni(this, e, t, n), this;
	}
	deleteRange(e, t) {
		return Pi(this, e, t), this;
	}
	lift(e, t) {
		return ei(this, e, t), this;
	}
	join(e, t = 1) {
		return _i(this, e, t), this;
	}
	wrap(e, t) {
		return ai(this, e, t), this;
	}
	setBlockType(e, t = e, n, r = null) {
		return oi(this, e, t, n, r), this;
	}
	setNodeMarkup(e, t, n = null, r) {
		return ui(this, e, t, n, r), this;
	}
	setNodeAttribute(e, t, n) {
		return this.step(new Ii(e, t, n)), this;
	}
	setDocAttribute(e, t) {
		return this.step(new Li(e, t)), this;
	}
	addNodeMark(e, t) {
		return this.step(new Wr(e, t)), this;
	}
	removeNodeMark(e, t) {
		let n = this.doc.nodeAt(e);
		if (!n) throw RangeError("No node at position " + e);
		if (t instanceof N) t.isInSet(n.marks) && this.step(new Gr(e, t));
		else {
			let r = n.marks, i, a = [];
			for (; i = t.isInSet(r);) a.push(new Gr(e, i)), r = i.removeFromSet(r);
			for (let e = a.length - 1; e >= 0; e--) this.step(a[e]);
		}
		return this;
	}
	split(e, t = 1, n) {
		return fi(this, e, t, n), this;
	}
	addMark(e, t, n) {
		return Yr(this, e, t, n), this;
	}
	removeMark(e, t, n) {
		return Xr(this, e, t, n), this;
	}
	clearIncompatible(e, t, n) {
		return Zr(this, e, t, n), this;
	}
}, Bi = Object.create(null), I = class {
	constructor(e, t, n) {
		this.$anchor = e, this.$head = t, this.ranges = n || [new Vi(e.min(t), e.max(t))];
	}
	get anchor() {
		return this.$anchor.pos;
	}
	get head() {
		return this.$head.pos;
	}
	get from() {
		return this.$from.pos;
	}
	get to() {
		return this.$to.pos;
	}
	get $from() {
		return this.ranges[0].$from;
	}
	get $to() {
		return this.ranges[0].$to;
	}
	get empty() {
		let e = this.ranges;
		for (let t = 0; t < e.length; t++) if (e[t].$from.pos != e[t].$to.pos) return !1;
		return !0;
	}
	content() {
		return this.$from.doc.slice(this.from, this.to, !0);
	}
	replace(e, t = P.empty) {
		let n = t.content.lastChild, r = null;
		for (let e = 0; e < t.openEnd; e++) r = n, n = n.lastChild;
		let i = e.steps.length, a = this.ranges;
		for (let o = 0; o < a.length; o++) {
			let { $from: s, $to: c } = a[o], l = e.mapping.slice(i);
			e.replaceRange(l.map(s.pos), l.map(c.pos), o ? P.empty : t), o == 0 && Yi(e, i, (n ? n.isInline : r && r.isTextblock) ? -1 : 1);
		}
	}
	replaceWith(e, t) {
		let n = e.steps.length, r = this.ranges;
		for (let i = 0; i < r.length; i++) {
			let { $from: a, $to: o } = r[i], s = e.mapping.slice(n), c = s.map(a.pos), l = s.map(o.pos);
			i ? e.deleteRange(c, l) : (e.replaceRangeWith(c, l, t), Yi(e, n, t.isInline ? -1 : 1));
		}
	}
	static findFrom(e, t, n = !1) {
		let r = e.parent.inlineContent ? new L(e) : Ji(e.node(0), e.parent, e.pos, e.index(), t, n);
		if (r) return r;
		for (let r = e.depth - 1; r >= 0; r--) {
			let i = t < 0 ? Ji(e.node(0), e.node(r), e.before(r + 1), e.index(r), t, n) : Ji(e.node(0), e.node(r), e.after(r + 1), e.index(r) + 1, t, n);
			if (i) return i;
		}
		return null;
	}
	static near(e, t = 1) {
		return this.findFrom(e, t) || this.findFrom(e, -t) || new Ki(e.node(0));
	}
	static atStart(e) {
		return Ji(e, e, 0, 0, 1) || new Ki(e);
	}
	static atEnd(e) {
		return Ji(e, e, e.content.size, e.childCount, -1) || new Ki(e);
	}
	static fromJSON(e, t) {
		if (!t || !t.type) throw RangeError("Invalid input for Selection.fromJSON");
		let n = Bi[t.type];
		if (!n) throw RangeError(`No selection type ${t.type} defined`);
		return n.fromJSON(e, t);
	}
	static jsonID(e, t) {
		if (e in Bi) throw RangeError("Duplicate use of selection JSON ID " + e);
		return Bi[e] = t, t.prototype.jsonID = e, t;
	}
	getBookmark() {
		return L.between(this.$anchor, this.$head).getBookmark();
	}
};
I.prototype.visible = !0;
var Vi = class {
	constructor(e, t) {
		this.$from = e, this.$to = t;
	}
}, Hi = !1;
function Ui(e) {
	!Hi && !e.parent.inlineContent && (Hi = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + e.parent.type.name + ")"));
}
var L = class e extends I {
	constructor(e, t = e) {
		Ui(e), Ui(t), super(e, t);
	}
	get $cursor() {
		return this.$anchor.pos == this.$head.pos ? this.$head : null;
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		if (!r.parent.inlineContent) return I.near(r);
		let i = t.resolve(n.map(this.anchor));
		return new e(i.parent.inlineContent ? i : r, r);
	}
	replace(e, t = P.empty) {
		if (super.replace(e, t), t == P.empty) {
			let t = this.$from.marksAcross(this.$to);
			t && e.ensureMarks(t);
		}
	}
	eq(t) {
		return t instanceof e && t.anchor == this.anchor && t.head == this.head;
	}
	getBookmark() {
		return new Wi(this.anchor, this.head);
	}
	toJSON() {
		return {
			type: "text",
			anchor: this.anchor,
			head: this.head
		};
	}
	static fromJSON(t, n) {
		if (typeof n.anchor != "number" || typeof n.head != "number") throw RangeError("Invalid input for TextSelection.fromJSON");
		return new e(t.resolve(n.anchor), t.resolve(n.head));
	}
	static create(e, t, n = t) {
		let r = e.resolve(t);
		return new this(r, n == t ? r : e.resolve(n));
	}
	static between(t, n, r) {
		let i = t.pos - n.pos;
		if ((!r || i) && (r = i >= 0 ? 1 : -1), !n.parent.inlineContent) {
			let e = I.findFrom(n, r, !0) || I.findFrom(n, -r, !0);
			if (e) n = e.$head;
			else return I.near(n, r);
		}
		return t.parent.inlineContent || (i == 0 ? t = n : (t = (I.findFrom(t, -r, !0) || I.findFrom(t, r, !0)).$anchor, t.pos < n.pos != i < 0 && (t = n))), new e(t, n);
	}
};
I.jsonID("text", L);
var Wi = class e {
	constructor(e, t) {
		this.anchor = e, this.head = t;
	}
	map(t) {
		return new e(t.map(this.anchor), t.map(this.head));
	}
	resolve(e) {
		return L.between(e.resolve(this.anchor), e.resolve(this.head));
	}
}, R = class e extends I {
	constructor(e) {
		let t = e.nodeAfter, n = e.node(0).resolve(e.pos + t.nodeSize);
		super(e, n), this.node = t;
	}
	map(t, n) {
		let { deleted: r, pos: i } = n.mapResult(this.anchor), a = t.resolve(i);
		return r ? I.near(a) : new e(a);
	}
	content() {
		return new P(M.from(this.node), 0, 0);
	}
	eq(t) {
		return t instanceof e && t.anchor == this.anchor;
	}
	toJSON() {
		return {
			type: "node",
			anchor: this.anchor
		};
	}
	getBookmark() {
		return new Gi(this.anchor);
	}
	static fromJSON(t, n) {
		if (typeof n.anchor != "number") throw RangeError("Invalid input for NodeSelection.fromJSON");
		return new e(t.resolve(n.anchor));
	}
	static create(t, n) {
		return new e(t.resolve(n));
	}
	static isSelectable(e) {
		return !e.isText && e.type.spec.selectable !== !1;
	}
};
R.prototype.visible = !1, I.jsonID("node", R);
var Gi = class e {
	constructor(e) {
		this.anchor = e;
	}
	map(t) {
		let { deleted: n, pos: r } = t.mapResult(this.anchor);
		return n ? new Wi(r, r) : new e(r);
	}
	resolve(e) {
		let t = e.resolve(this.anchor), n = t.nodeAfter;
		return n && R.isSelectable(n) ? new R(t) : I.near(t);
	}
}, Ki = class e extends I {
	constructor(e) {
		super(e.resolve(0), e.resolve(e.content.size));
	}
	replace(e, t = P.empty) {
		if (t == P.empty) {
			e.delete(0, e.doc.content.size);
			let t = I.atStart(e.doc);
			t.eq(e.selection) || e.setSelection(t);
		} else super.replace(e, t);
	}
	toJSON() {
		return { type: "all" };
	}
	static fromJSON(t) {
		return new e(t);
	}
	map(t) {
		return new e(t);
	}
	eq(t) {
		return t instanceof e;
	}
	getBookmark() {
		return qi;
	}
};
I.jsonID("all", Ki);
var qi = {
	map() {
		return this;
	},
	resolve(e) {
		return new Ki(e);
	}
};
function Ji(e, t, n, r, i, a = !1) {
	if (t.inlineContent) return L.create(e, n);
	for (let o = r - (i > 0 ? 0 : 1); i > 0 ? o < t.childCount : o >= 0; o += i) {
		let r = t.child(o);
		if (!r.isAtom) {
			let t = Ji(e, r, n + i, i < 0 ? r.childCount : 0, i, a);
			if (t) return t;
		} else if (!a && R.isSelectable(r)) return R.create(e, n - (i < 0 ? r.nodeSize : 0));
		n += r.nodeSize * i;
	}
	return null;
}
function Yi(e, t, n) {
	let r = e.steps.length - 1;
	if (r < t) return;
	let i = e.steps[r];
	if (!(i instanceof Kr || i instanceof qr)) return;
	let a = e.mapping.maps[r], o;
	a.forEach((e, t, n, r) => {
		o ??= r;
	}), e.setSelection(I.near(e.doc.resolve(o), n));
}
var Xi = 1, Zi = 2, Qi = 4, $i = class extends zi {
	constructor(e) {
		super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
	}
	get selection() {
		return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
	}
	setSelection(e) {
		if (e.$from.doc != this.doc) throw RangeError("Selection passed to setSelection must point at the current document");
		return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | Xi) & -3, this.storedMarks = null, this;
	}
	get selectionSet() {
		return (this.updated & Xi) > 0;
	}
	setStoredMarks(e) {
		return this.storedMarks = e, this.updated |= Zi, this;
	}
	ensureMarks(e) {
		return N.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
	}
	addStoredMark(e) {
		return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
	}
	removeStoredMark(e) {
		return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
	}
	get storedMarksSet() {
		return (this.updated & Zi) > 0;
	}
	addStep(e, t) {
		super.addStep(e, t), this.updated &= -3, this.storedMarks = null;
	}
	setTime(e) {
		return this.time = e, this;
	}
	replaceSelection(e) {
		return this.selection.replace(this, e), this;
	}
	replaceSelectionWith(e, t = !0) {
		let n = this.selection;
		return t && (e = e.mark(this.storedMarks || (n.empty ? n.$from.marks() : n.$from.marksAcross(n.$to) || N.none))), n.replaceWith(this, e), this;
	}
	deleteSelection() {
		return this.selection.replace(this), this;
	}
	insertText(e, t, n) {
		let r = this.doc.type.schema;
		if (t == null) return e ? this.replaceSelectionWith(r.text(e), !0) : this.deleteSelection();
		{
			if (n ??= t, !e) return this.deleteRange(t, n);
			let i = this.storedMarks;
			if (!i) {
				let e = this.doc.resolve(t);
				i = n == t ? e.marks() : e.marksAcross(this.doc.resolve(n));
			}
			return this.replaceRangeWith(t, n, r.text(e, i)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(I.near(this.selection.$to)), this;
		}
	}
	setMeta(e, t) {
		return this.meta[typeof e == "string" ? e : e.key] = t, this;
	}
	getMeta(e) {
		return this.meta[typeof e == "string" ? e : e.key];
	}
	get isGeneric() {
		for (let e in this.meta) return !1;
		return !0;
	}
	scrollIntoView() {
		return this.updated |= Qi, this;
	}
	get scrolledIntoView() {
		return (this.updated & Qi) > 0;
	}
};
function ea(e, t) {
	return !t || !e ? e : e.bind(t);
}
var ta = class {
	constructor(e, t, n) {
		this.name = e, this.init = ea(t.init, n), this.apply = ea(t.apply, n);
	}
}, na = [
	new ta("doc", {
		init(e) {
			return e.doc || e.schema.topNodeType.createAndFill();
		},
		apply(e) {
			return e.doc;
		}
	}),
	new ta("selection", {
		init(e, t) {
			return e.selection || I.atStart(t.doc);
		},
		apply(e) {
			return e.selection;
		}
	}),
	new ta("storedMarks", {
		init(e) {
			return e.storedMarks || null;
		},
		apply(e, t, n, r) {
			return r.selection.$cursor ? e.storedMarks : null;
		}
	}),
	new ta("scrollToSelection", {
		init() {
			return 0;
		},
		apply(e, t) {
			return e.scrolledIntoView ? t + 1 : t;
		}
	})
], ra = class {
	constructor(e, t) {
		this.schema = e, this.plugins = [], this.pluginsByKey = Object.create(null), this.fields = na.slice(), t && t.forEach((e) => {
			if (this.pluginsByKey[e.key]) throw RangeError("Adding different instances of a keyed plugin (" + e.key + ")");
			this.plugins.push(e), this.pluginsByKey[e.key] = e, e.spec.state && this.fields.push(new ta(e.key, e.spec.state, e));
		});
	}
}, ia = class e {
	constructor(e) {
		this.config = e;
	}
	get schema() {
		return this.config.schema;
	}
	get plugins() {
		return this.config.plugins;
	}
	apply(e) {
		return this.applyTransaction(e).state;
	}
	filterTransaction(e, t = -1) {
		for (let n = 0; n < this.config.plugins.length; n++) if (n != t) {
			let t = this.config.plugins[n];
			if (t.spec.filterTransaction && !t.spec.filterTransaction.call(t, e, this)) return !1;
		}
		return !0;
	}
	applyTransaction(e) {
		if (!this.filterTransaction(e)) return {
			state: this,
			transactions: []
		};
		let t = [e], n = this.applyInner(e), r = null;
		for (;;) {
			let i = !1;
			for (let a = 0; a < this.config.plugins.length; a++) {
				let o = this.config.plugins[a];
				if (o.spec.appendTransaction) {
					let s = r ? r[a].n : 0, c = r ? r[a].state : this, l = s < t.length && o.spec.appendTransaction.call(o, s ? t.slice(s) : t, c, n);
					if (l && n.filterTransaction(l, a)) {
						if (l.setMeta("appendedTransaction", e), !r) {
							r = [];
							for (let e = 0; e < this.config.plugins.length; e++) r.push(e < a ? {
								state: n,
								n: t.length
							} : {
								state: this,
								n: 0
							});
						}
						t.push(l), n = n.applyInner(l), i = !0;
					}
					r && (r[a] = {
						state: n,
						n: t.length
					});
				}
			}
			if (!i) return {
				state: n,
				transactions: t
			};
		}
	}
	applyInner(t) {
		if (!t.before.eq(this.doc)) throw RangeError("Applying a mismatched transaction");
		let n = new e(this.config), r = this.config.fields;
		for (let e = 0; e < r.length; e++) {
			let i = r[e];
			n[i.name] = i.apply(t, this[i.name], this, n);
		}
		return n;
	}
	get tr() {
		return new $i(this);
	}
	static create(t) {
		let n = new ra(t.doc ? t.doc.type.schema : t.schema, t.plugins), r = new e(n);
		for (let e = 0; e < n.fields.length; e++) r[n.fields[e].name] = n.fields[e].init(t, r);
		return r;
	}
	reconfigure(t) {
		let n = new ra(this.schema, t.plugins), r = n.fields, i = new e(n);
		for (let e = 0; e < r.length; e++) {
			let n = r[e].name;
			i[n] = this.hasOwnProperty(n) ? this[n] : r[e].init(t, i);
		}
		return i;
	}
	toJSON(e) {
		let t = {
			doc: this.doc.toJSON(),
			selection: this.selection.toJSON()
		};
		if (this.storedMarks && (t.storedMarks = this.storedMarks.map((e) => e.toJSON())), e && typeof e == "object") for (let n in e) {
			if (n == "doc" || n == "selection") throw RangeError("The JSON fields `doc` and `selection` are reserved");
			let r = e[n], i = r.spec.state;
			i && i.toJSON && (t[n] = i.toJSON.call(r, this[r.key]));
		}
		return t;
	}
	static fromJSON(t, n, r) {
		if (!n) throw RangeError("Invalid input for EditorState.fromJSON");
		if (!t.schema) throw RangeError("Required config field 'schema' missing");
		let i = new ra(t.schema, t.plugins), a = new e(i);
		return i.fields.forEach((e) => {
			if (e.name == "doc") a.doc = kn.fromJSON(t.schema, n.doc);
			else if (e.name == "selection") a.selection = I.fromJSON(a.doc, n.selection);
			else if (e.name == "storedMarks") n.storedMarks && (a.storedMarks = n.storedMarks.map(t.schema.markFromJSON));
			else {
				if (r) for (let i in r) {
					let o = r[i], s = o.spec.state;
					if (o.key == e.name && s && s.fromJSON && Object.prototype.hasOwnProperty.call(n, i)) {
						a[e.name] = s.fromJSON.call(o, t, n[i], a);
						return;
					}
				}
				a[e.name] = e.init(t, a);
			}
		}), a;
	}
};
function aa(e, t, n) {
	for (let r in e) {
		let i = e[r];
		i instanceof Function ? i = i.bind(t) : r == "handleDOMEvents" && (i = aa(i, t, {})), n[r] = i;
	}
	return n;
}
var z = class {
	constructor(e) {
		this.spec = e, this.props = {}, e.props && aa(e.props, this, this.props), this.key = e.key ? e.key.key : sa("plugin");
	}
	getState(e) {
		return e[this.key];
	}
}, oa = Object.create(null);
function sa(e) {
	return e in oa ? e + "$" + ++oa[e] : (oa[e] = 0, e + "$");
}
var B = class {
	constructor(e = "key") {
		this.key = sa(e);
	}
	get(e) {
		return e.config.pluginsByKey[this.key];
	}
	getState(e) {
		return e[this.key];
	}
}, ca = (e, t) => !e.selection.empty && (t && t(e.tr.deleteSelection().scrollIntoView()), !0);
function la(e, t) {
	let { $cursor: n } = e.selection;
	return !n || (t ? !t.endOfTextblock("backward", e) : n.parentOffset > 0) ? null : n;
}
var ua = (e, t, n) => {
	let r = la(e, n);
	if (!r) return !1;
	let i = ga(r);
	if (!i) {
		let n = r.blockRange(), i = n && $r(n);
		return i != null && (t && t(e.tr.lift(n, i).scrollIntoView()), !0);
	}
	let a = i.nodeBefore;
	if (Pa(e, i, t, -1)) return !0;
	if (r.parent.content.size == 0 && (ma(a, "end") || R.isSelectable(a))) for (let n = r.depth;; n--) {
		let o = bi(e.doc, r.before(n), r.after(n), P.empty);
		if (o && o.slice.size < o.to - o.from) {
			if (t) {
				let n = e.tr.step(o);
				n.setSelection(ma(a, "end") ? I.findFrom(n.doc.resolve(n.mapping.map(i.pos, -1)), -1) : R.create(n.doc, i.pos - a.nodeSize)), t(n.scrollIntoView());
			}
			return !0;
		}
		if (n == 1 || r.node(n - 1).childCount > 1) break;
	}
	return a.isAtom && i.depth == r.depth - 1 ? (t && t(e.tr.delete(i.pos - a.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, da = (e, t, n) => {
	let r = la(e, n);
	if (!r) return !1;
	let i = ga(r);
	return i ? pa(e, i, t) : !1;
}, fa = (e, t, n) => {
	let r = _a(e, n);
	if (!r) return !1;
	let i = ba(r);
	return i ? pa(e, i, t) : !1;
};
function pa(e, t, n) {
	let r = t.nodeBefore, i = t.pos - 1;
	for (; !r.isTextblock; i--) {
		if (r.type.spec.isolating) return !1;
		let e = r.lastChild;
		if (!e) return !1;
		r = e;
	}
	let a = t.nodeAfter, o = t.pos + 1;
	for (; !a.isTextblock; o++) {
		if (a.type.spec.isolating) return !1;
		let e = a.firstChild;
		if (!e) return !1;
		a = e;
	}
	let s = bi(e.doc, i, o, P.empty);
	if (!s || s.from != i || s instanceof Kr && s.slice.size >= o - i) return !1;
	if (n) {
		let t = e.tr.step(s);
		t.setSelection(L.create(t.doc, i)), n(t.scrollIntoView());
	}
	return !0;
}
function ma(e, t, n = !1) {
	for (let r = e; r; r = t == "start" ? r.firstChild : r.lastChild) {
		if (r.isTextblock) return !0;
		if (n && r.childCount != 1) return !1;
	}
	return !1;
}
var ha = (e, t, n) => {
	let { $head: r, empty: i } = e.selection, a = r;
	if (!i) return !1;
	if (r.parent.isTextblock) {
		if (n ? !n.endOfTextblock("backward", e) : r.parentOffset > 0) return !1;
		a = ga(r);
	}
	let o = a && a.nodeBefore;
	return !o || !R.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(R.create(e.doc, a.pos - o.nodeSize)).scrollIntoView()), !0);
};
function ga(e) {
	if (!e.parent.type.spec.isolating) for (let t = e.depth - 1; t >= 0; t--) {
		if (e.index(t) > 0) return e.doc.resolve(e.before(t + 1));
		if (e.node(t).type.spec.isolating) break;
	}
	return null;
}
function _a(e, t) {
	let { $cursor: n } = e.selection;
	return !n || (t ? !t.endOfTextblock("forward", e) : n.parentOffset < n.parent.content.size) ? null : n;
}
var va = (e, t, n) => {
	let r = _a(e, n);
	if (!r) return !1;
	let i = ba(r);
	if (!i) return !1;
	let a = i.nodeAfter;
	if (Pa(e, i, t, 1)) return !0;
	if (r.parent.content.size == 0 && (ma(a, "start") || R.isSelectable(a))) {
		let n = bi(e.doc, r.before(), r.after(), P.empty);
		if (n && n.slice.size < n.to - n.from) {
			if (t) {
				let r = e.tr.step(n);
				r.setSelection(ma(a, "start") ? I.findFrom(r.doc.resolve(r.mapping.map(i.pos)), 1) : R.create(r.doc, r.mapping.map(i.pos))), t(r.scrollIntoView());
			}
			return !0;
		}
	}
	return a.isAtom && i.depth == r.depth - 1 ? (t && t(e.tr.delete(i.pos, i.pos + a.nodeSize).scrollIntoView()), !0) : !1;
}, ya = (e, t, n) => {
	let { $head: r, empty: i } = e.selection, a = r;
	if (!i) return !1;
	if (r.parent.isTextblock) {
		if (n ? !n.endOfTextblock("forward", e) : r.parentOffset < r.parent.content.size) return !1;
		a = ba(r);
	}
	let o = a && a.nodeAfter;
	return !o || !R.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(R.create(e.doc, a.pos)).scrollIntoView()), !0);
};
function ba(e) {
	if (!e.parent.type.spec.isolating) for (let t = e.depth - 1; t >= 0; t--) {
		let n = e.node(t);
		if (e.index(t) + 1 < n.childCount) return e.doc.resolve(e.after(t + 1));
		if (n.type.spec.isolating) break;
	}
	return null;
}
var xa = (e, t) => {
	let n = e.selection, r = n instanceof R, i;
	if (r) {
		if (n.node.isTextblock || !pi(e.doc, n.from)) return !1;
		i = n.from;
	} else if (i = gi(e.doc, n.from, -1), i == null) return !1;
	if (t) {
		let n = e.tr.join(i);
		r && n.setSelection(R.create(n.doc, i - e.doc.resolve(i).nodeBefore.nodeSize)), t(n.scrollIntoView());
	}
	return !0;
}, Sa = (e, t) => {
	let n = e.selection, r;
	if (n instanceof R) {
		if (n.node.isTextblock || !pi(e.doc, n.to)) return !1;
		r = n.to;
	} else if (r = gi(e.doc, n.to, 1), r == null) return !1;
	return t && t(e.tr.join(r).scrollIntoView()), !0;
}, Ca = (e, t) => {
	let { $from: n, $to: r } = e.selection, i = n.blockRange(r), a = i && $r(i);
	return a != null && (t && t(e.tr.lift(i, a).scrollIntoView()), !0);
}, wa = (e, t) => {
	let { $head: n, $anchor: r } = e.selection;
	return !n.parent.type.spec.code || !n.sameParent(r) ? !1 : (t && t(e.tr.insertText("\n").scrollIntoView()), !0);
};
function Ta(e) {
	for (let t = 0; t < e.edgeCount; t++) {
		let { type: n } = e.edge(t);
		if (n.isTextblock && !n.hasRequiredAttrs()) return n;
	}
	return null;
}
var Ea = (e, t) => {
	let { $head: n, $anchor: r } = e.selection;
	if (!n.parent.type.spec.code || !n.sameParent(r)) return !1;
	let i = n.node(-1), a = n.indexAfter(-1), o = Ta(i.contentMatchAt(a));
	if (!o || !i.canReplaceWith(a, a, o)) return !1;
	if (t) {
		let r = n.after(), i = e.tr.replaceWith(r, r, o.createAndFill());
		i.setSelection(I.near(i.doc.resolve(r), 1)), t(i.scrollIntoView());
	}
	return !0;
}, Da = (e, t) => {
	let n = e.selection, { $from: r, $to: i } = n;
	if (n instanceof Ki || r.parent.inlineContent || i.parent.inlineContent) return !1;
	let a = Ta(i.parent.contentMatchAt(i.indexAfter()));
	if (!a || !a.isTextblock) return !1;
	if (t) {
		let n = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, o = e.tr.insert(n, a.createAndFill());
		o.setSelection(L.create(o.doc, n + 1)), t(o.scrollIntoView());
	}
	return !0;
}, Oa = (e, t) => {
	let { $cursor: n } = e.selection;
	if (!n || n.parent.content.size) return !1;
	if (n.depth > 1 && n.after() != n.end(-1)) {
		let r = n.before();
		if (di(e.doc, r)) return t && t(e.tr.split(r).scrollIntoView()), !0;
	}
	let r = n.blockRange(), i = r && $r(r);
	return i != null && (t && t(e.tr.lift(r, i).scrollIntoView()), !0);
};
function ka(e) {
	return (t, n) => {
		if (t.selection instanceof R && t.selection.node.isBlock) {
			let { $from: e } = t.selection;
			return !e.parentOffset || !di(t.doc, e.pos) ? !1 : (n && n(t.tr.split(e.pos).scrollIntoView()), !0);
		}
		if (!t.selection.$from.depth) return !1;
		let r = t.tr;
		!t.selection.empty && (t.selection instanceof L || t.selection instanceof Ki) && r.deleteSelection();
		let { $from: i } = r.selection, a = r.steps.length, o = [], s, c, l = !1, u = !1;
		for (let t = i.depth;; t--) if (i.node(t).isBlock) {
			l = i.end(t) == i.pos + (i.depth - t), u = i.start(t) == i.pos - (i.depth - t), c = Ta(i.node(t - 1).contentMatchAt(i.indexAfter(t - 1)));
			let n = e && e(i.parent, l, i);
			o.unshift(n || (l && c ? { type: c } : null)), s = t;
			break;
		} else {
			if (t == 1) return !1;
			o.unshift(null);
		}
		let d = i.pos, f = di(r.doc, d, o.length, o);
		if (f ||= (o[0] = c ? { type: c } : null, di(r.doc, d, o.length, o)), !f) return !1;
		if (r.split(d, o.length, o), !l && u && i.node(s).type != c) {
			let e = r.mapping.slice(a), t = e.map(i.before(s)), n = r.doc.resolve(t);
			c && i.node(s - 1).canReplaceWith(n.index(), n.index() + 1, c) && r.setNodeMarkup(e.map(i.before(s)), c);
		}
		return n && n(r.scrollIntoView()), !0;
	};
}
var Aa = ka(), ja = (e, t) => {
	let { $from: n, to: r } = e.selection, i, a = n.sharedDepth(r);
	return a != 0 && (i = n.before(a), t && t(e.tr.setSelection(R.create(e.doc, i))), !0);
}, Ma = (e, t) => (t && t(e.tr.setSelection(new Ki(e.doc))), !0);
function Na(e, t, n) {
	let r = t.nodeBefore, i = t.nodeAfter, a = t.index();
	return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && t.parent.canReplace(a - 1, a) ? (n && n(e.tr.delete(t.pos - r.nodeSize, t.pos).scrollIntoView()), !0) : !t.parent.canReplace(a, a + 1) || !(i.isTextblock || pi(e.doc, t.pos)) ? !1 : (n && n(e.tr.join(t.pos).scrollIntoView()), !0);
}
function Pa(e, t, n, r) {
	let i = t.nodeBefore, a = t.nodeAfter, o, s, c = i.type.spec.isolating || a.type.spec.isolating;
	if (!c && Na(e, t, n)) return !0;
	let l = !c && t.parent.canReplace(t.index(), t.index() + 1);
	if (l && (o = (s = i.contentMatchAt(i.childCount)).findWrapping(a.type)) && s.matchType(o[0] || a.type).validEnd) {
		if (n) {
			let r = t.pos + a.nodeSize, s = M.empty;
			for (let e = o.length - 1; e >= 0; e--) s = M.from(o[e].create(null, s));
			s = M.from(i.copy(s));
			let c = e.tr.step(new qr(t.pos - 1, r, t.pos, r, new P(s, 1, 0), o.length, !0)), l = c.doc.resolve(r + 2 * o.length);
			l.nodeAfter && l.nodeAfter.type == i.type && pi(c.doc, l.pos) && c.join(l.pos), n(c.scrollIntoView());
		}
		return !0;
	}
	let u = a.type.spec.isolating || r > 0 && c ? null : I.findFrom(t, 1), d = u && u.$from.blockRange(u.$to), f = d && $r(d);
	if (f != null && f >= t.depth) return n && n(e.tr.lift(d, f).scrollIntoView()), !0;
	if (l && ma(a, "start", !0) && ma(i, "end")) {
		let r = i, o = [];
		for (; o.push(r), !r.isTextblock;) r = r.lastChild;
		let s = a, c = 1;
		for (; !s.isTextblock; s = s.firstChild) c++;
		if (r.canReplace(r.childCount, r.childCount, s.content)) {
			if (n) {
				let r = M.empty;
				for (let e = o.length - 1; e >= 0; e--) r = M.from(o[e].copy(r));
				n(e.tr.step(new qr(t.pos - o.length, t.pos + a.nodeSize, t.pos + c, t.pos + a.nodeSize - c, new P(r, o.length, 0), 0, !0)).scrollIntoView());
			}
			return !0;
		}
	}
	return !1;
}
function Fa(e) {
	return function(t, n) {
		let r = t.selection, i = e < 0 ? r.$from : r.$to, a = i.depth;
		for (; i.node(a).isInline;) {
			if (!a) return !1;
			a--;
		}
		return i.node(a).isTextblock ? (n && n(t.tr.setSelection(L.create(t.doc, e < 0 ? i.start(a) : i.end(a)))), !0) : !1;
	};
}
var Ia = Fa(-1), La = Fa(1);
function Ra(e, t = null) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a), s = o && ti(o, e, t);
		return s ? (r && r(n.tr.wrap(o, s).scrollIntoView()), !0) : !1;
	};
}
function za(e, t = null) {
	return function(n, r) {
		let i = !1;
		for (let r = 0; r < n.selection.ranges.length && !i; r++) {
			let { $from: { pos: a }, $to: { pos: o } } = n.selection.ranges[r];
			n.doc.nodesBetween(a, o, (r, a) => {
				if (i) return !1;
				if (r.isTextblock && !r.hasMarkup(e, t)) {
					if (r.type == e) i = !0;
					else {
						let t = n.doc.resolve(a), r = t.index();
						i = t.parent.canReplaceWith(r, r + 1, e);
					}
				}
			});
		}
		if (!i) return !1;
		if (r) {
			let i = n.tr;
			for (let r = 0; r < n.selection.ranges.length; r++) {
				let { $from: { pos: a }, $to: { pos: o } } = n.selection.ranges[r];
				i.setBlockType(a, o, e, t);
			}
			r(i.scrollIntoView());
		}
		return !0;
	};
}
function Ba(...e) {
	return function(t, n, r) {
		for (let i = 0; i < e.length; i++) if (e[i](t, n, r)) return !0;
		return !1;
	};
}
var Va = Ba(ca, ua, ha), Ha = Ba(ca, va, ya), Ua = {
	Enter: Ba(wa, Da, Oa, Aa),
	"Mod-Enter": Ea,
	Backspace: Va,
	"Mod-Backspace": Va,
	"Shift-Backspace": Va,
	Delete: Ha,
	"Mod-Delete": Ha,
	"Mod-a": Ma
}, Wa = {
	"Ctrl-h": Ua.Backspace,
	"Alt-Backspace": Ua["Mod-Backspace"],
	"Ctrl-d": Ua.Delete,
	"Ctrl-Alt-Backspace": Ua["Mod-Delete"],
	"Alt-Delete": Ua["Mod-Delete"],
	"Alt-d": Ua["Mod-Delete"],
	"Ctrl-a": Ia,
	"Ctrl-e": La
};
for (let e in Ua) Wa[e] = Ua[e];
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform();
function Ga(e, t = null) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a);
		if (!o) return !1;
		let s = r ? n.tr : null;
		return Ka(s, o, e, t) ? (r && r(s.scrollIntoView()), !0) : !1;
	};
}
function Ka(e, t, n, r = null) {
	let i = !1, a = t, o = t.$from.doc;
	if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(n) && t.startIndex == 0) {
		if (t.$from.index(t.depth - 1) == 0) return !1;
		let e = o.resolve(t.start - 2);
		a = new Dn(e, e, t.depth), t.endIndex < t.parent.childCount && (t = new Dn(t.$from, o.resolve(t.$to.end(t.depth)), t.depth)), i = !0;
	}
	let s = ti(a, n, r, t);
	return s ? (e && qa(e, t, s, i, n), !0) : !1;
}
function qa(e, t, n, r, i) {
	let a = M.empty;
	for (let e = n.length - 1; e >= 0; e--) a = M.from(n[e].type.create(n[e].attrs, a));
	e.step(new qr(t.start - (r ? 2 : 0), t.end, t.start, t.end, new P(a, 0, 0), n.length, !0));
	let o = 0;
	for (let e = 0; e < n.length; e++) n[e].type == i && (o = e + 1);
	let s = n.length - o, c = t.start + n.length - (r ? 2 : 0), l = t.parent;
	for (let n = t.startIndex, r = t.endIndex, i = !0; n < r; n++, i = !1) !i && di(e.doc, c, s) && (e.split(c, s), c += 2 * s), c += l.child(n).nodeSize;
	return e;
}
function Ja(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && t.firstChild.type == e);
		return a ? n ? r.node(a.depth - 1).type == e ? Ya(t, n, e, a) : Xa(t, n, a) : !0 : !1;
	};
}
function Ya(e, t, n, r) {
	let i = e.tr, a = r.end, o = r.$to.end(r.depth);
	a < o && (i.step(new qr(a - 1, o, a, o, new P(M.from(n.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Dn(i.doc.resolve(r.$from.pos), i.doc.resolve(o), r.depth));
	let s = $r(r);
	if (s == null) return !1;
	i.lift(r, s);
	let c = i.doc.resolve(i.mapping.map(a, -1) - 1);
	return pi(i.doc, c.pos) && c.nodeBefore.type == c.nodeAfter.type && i.join(c.pos), t(i.scrollIntoView()), !0;
}
function Xa(e, t, n) {
	let r = e.tr, i = n.parent;
	for (let e = n.end, t = n.endIndex - 1, a = n.startIndex; t > a; t--) e -= i.child(t).nodeSize, r.delete(e - 1, e + 1);
	let a = r.doc.resolve(n.start), o = a.nodeAfter;
	if (r.mapping.map(n.end) != n.start + a.nodeAfter.nodeSize) return !1;
	let s = n.startIndex == 0, c = n.endIndex == i.childCount, l = a.node(-1), u = a.index(-1);
	if (!l.canReplace(u + +!s, u + 1, o.content.append(c ? M.empty : M.from(i)))) return !1;
	let d = a.pos, f = d + o.nodeSize;
	return r.step(new qr(d - +!!s, f + +!!c, d + 1, f - 1, new P((s ? M.empty : M.from(i.copy(M.empty))).append(c ? M.empty : M.from(i.copy(M.empty))), +!s, +!c), +!s)), t(r.scrollIntoView()), !0;
}
function Za(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && t.firstChild.type == e);
		if (!a) return !1;
		let o = a.startIndex;
		if (o == 0) return !1;
		let s = a.parent, c = s.child(o - 1);
		if (c.type != e) return !1;
		if (n) {
			let r = c.lastChild && c.lastChild.type == s.type, i = M.from(r ? e.create() : null), o = new P(M.from(e.create(null, M.from(s.type.create(null, i)))), r ? 3 : 1, 0), l = a.start, u = a.end;
			n(t.tr.step(new qr(l - (r ? 3 : 1), u, l, u, o, 1, !0)).scrollIntoView());
		}
		return !0;
	};
}
var Qa = function(e) {
	for (var t = 0;; t++) if (e = e.previousSibling, !e) return t;
}, $a = function(e) {
	let t = e.assignedSlot || e.parentNode;
	return t && t.nodeType == 11 ? t.host : t;
}, eo = null, to = function(e, t, n) {
	let r = eo ||= document.createRange();
	return r.setEnd(e, n ?? e.nodeValue.length), r.setStart(e, t || 0), r;
}, no = function() {
	eo = null;
}, ro = function(e, t, n, r) {
	return n && (ao(e, t, n, r, -1) || ao(e, t, n, r, 1));
}, io = /^(img|br|input|textarea|hr)$/i;
function ao(e, t, n, r, i) {
	for (;;) {
		if (e == n && t == r) return !0;
		if (t == (i < 0 ? 0 : oo(e))) {
			let n = e.parentNode;
			if (!n || !V(n) || fo(e) || io.test(e.nodeName) || e.contentEditable == "false") return !1;
			t = Qa(e) + (i < 0 ? 0 : 1), e = n;
		} else if (V(e)) {
			let n = e.childNodes[t + (i < 0 ? -1 : 0)];
			if (V(n) && n.contentEditable == "false") {
				if (n.pmViewDesc?.ignoreForSelection) t += i;
				else return !1;
			} else e = n, t = i < 0 ? oo(e) : 0;
		} else return !1;
	}
}
function oo(e) {
	return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length;
}
function V(e) {
	return e.nodeType == 1;
}
function H(e) {
	return e.nodeType == 3;
}
function so(e, t) {
	return t ? e.contains(V(t) ? t : t.parentNode) : !1;
}
function co(e, t) {
	for (;;) {
		if (H(e) && t) return e;
		if (V(e) && t > 0) {
			if (e.contentEditable == "false") return null;
			e = e.childNodes[t - 1], t = oo(e);
		} else if (e.parentNode && !fo(e)) t = Qa(e), e = e.parentNode;
		else return null;
	}
}
function lo(e, t) {
	for (;;) {
		if (H(e) && t < e.nodeValue.length) return e;
		if (V(e) && t < e.childNodes.length) {
			if (e.contentEditable == "false") return null;
			e = e.childNodes[t], t = 0;
		} else if (e.parentNode && !fo(e)) t = Qa(e) + 1, e = e.parentNode;
		else return null;
	}
}
function uo(e, t, n) {
	for (let r = t == 0, i = t == oo(e); r || i;) {
		if (e == n) return !0;
		let t = Qa(e);
		if (e = e.parentNode, !e) return !1;
		r &&= t == 0, i &&= t == oo(e);
	}
}
function fo(e) {
	let t;
	for (let n = e; n && !(t = n.pmViewDesc); n = n.parentNode);
	return t && t.node && t.node.isBlock && (t.dom == e || t.contentDOM == e);
}
var po = function(e) {
	return e.focusNode && ro(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset);
};
function mo(e, t) {
	let n = document.createEvent("Event");
	return n.initEvent("keydown", !0, !0), n.keyCode = e, n.key = n.code = t, n;
}
function ho(e) {
	let t = e.activeElement;
	for (; t && t.shadowRoot;) t = t.shadowRoot.activeElement;
	return t;
}
function go(e, t, n) {
	if (e.caretPositionFromPoint) try {
		let r = e.caretPositionFromPoint(t, n);
		if (r) return {
			node: r.offsetNode,
			offset: Math.min(oo(r.offsetNode), r.offset)
		};
	} catch {}
	if (e.caretRangeFromPoint) {
		let r = e.caretRangeFromPoint(t, n);
		if (r) return {
			node: r.startContainer,
			offset: Math.min(oo(r.startContainer), r.startOffset)
		};
	}
}
var _o = typeof navigator < "u" ? navigator : null, vo = typeof document < "u" ? document : null, yo = _o && _o.userAgent || "", bo = /Edge\/(\d+)/.exec(yo), xo = /MSIE \d/.exec(yo), So = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(yo), Co = !!(xo || So || bo), wo = xo ? document.documentMode : So ? +So[1] : bo ? +bo[1] : 0, To = !Co && /gecko\/(\d+)/i.test(yo);
To && +(/Firefox\/(\d+)/.exec(yo) || [0, 0])[1];
var Eo = !Co && /Chrome\/(\d+)/.exec(yo), Do = !!Eo, Oo = Eo ? +Eo[1] : 0, ko = !Co && !!_o && /Apple Computer/.test(_o.vendor), Ao = ko && (/Mobile\/\w+/.test(yo) || !!_o && _o.maxTouchPoints > 2), jo = Ao || (_o ? /Mac/.test(_o.platform) : !1), Mo = _o ? /Win/.test(_o.platform) : !1, No = /Android \d/.test(yo), Po = !!vo && "webkitFontSmoothing" in vo.documentElement.style, Fo = Po ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function Io(e) {
	let t = e.defaultView && e.defaultView.visualViewport;
	return t ? {
		left: 0,
		right: t.width,
		top: 0,
		bottom: t.height
	} : {
		left: 0,
		right: e.documentElement.clientWidth,
		top: 0,
		bottom: e.documentElement.clientHeight
	};
}
function Lo(e, t) {
	return typeof e == "number" ? e : e[t];
}
function Ro(e) {
	let t = e.getBoundingClientRect(), n = t.width / e.offsetWidth || 1, r = t.height / e.offsetHeight || 1;
	return {
		left: t.left,
		right: t.left + e.clientWidth * n,
		top: t.top,
		bottom: t.top + e.clientHeight * r
	};
}
function zo(e, t, n) {
	if (!es(t) && t.left == 0) return;
	let r = e.someProp("scrollThreshold") || 0, i = e.someProp("scrollMargin") || 5, a = e.dom.ownerDocument;
	for (let o = n || e.dom; o;) {
		if (!V(o)) {
			o = $a(o);
			continue;
		}
		let e = o == a.body, n = e ? Io(a) : Ro(o), s = 0, c = 0;
		if (t.top < n.top + Lo(r, "top") ? c = -(n.top - t.top + Lo(i, "top")) : t.bottom > n.bottom - Lo(r, "bottom") && (c = t.bottom - t.top > n.bottom - n.top ? t.top + Lo(i, "top") - n.top : t.bottom - n.bottom + Lo(i, "bottom")), t.left < n.left + Lo(r, "left") ? s = -(n.left - t.left + Lo(i, "left")) : t.right > n.right - Lo(r, "right") && (s = t.right - n.right + Lo(i, "right")), s || c) {
			if (e) a.defaultView.scrollBy(s, c);
			else {
				let e = o.scrollLeft, n = o.scrollTop;
				c && (o.scrollTop += c), s && (o.scrollLeft += s);
				let r = o.scrollLeft - e, i = o.scrollTop - n;
				t = {
					left: t.left - r,
					top: t.top - i,
					right: t.right - r,
					bottom: t.bottom - i
				};
			}
		}
		let l = e ? "fixed" : getComputedStyle(o).position;
		if (/^(fixed|sticky)$/.test(l)) break;
		o = l == "absolute" ? o.offsetParent : $a(o);
	}
}
function Bo(e) {
	let t = e.dom.getBoundingClientRect(), n = Math.max(0, t.top), r, i;
	for (let a = (t.left + t.right) / 2, o = n + 1; o < Math.min(innerHeight, t.bottom); o += 5) {
		let t = e.root.elementFromPoint(a, o);
		if (!t || t == e.dom || !e.dom.contains(t)) continue;
		let s = t.getBoundingClientRect();
		if (s.top >= n - 20) {
			r = t, i = s.top;
			break;
		}
	}
	return {
		refDOM: r,
		refTop: i,
		stack: Vo(e.dom)
	};
}
function Vo(e) {
	let t = [], n = e.ownerDocument;
	for (let r = e; r && (t.push({
		dom: r,
		top: r.scrollTop,
		left: r.scrollLeft
	}), e != n); r = $a(r));
	return t;
}
function Ho({ refDOM: e, refTop: t, stack: n }) {
	let r = e ? e.getBoundingClientRect().top : 0;
	Uo(n, r == 0 ? 0 : r - t);
}
function Uo(e, t) {
	for (let n = 0; n < e.length; n++) {
		let { dom: r, top: i, left: a } = e[n];
		r.scrollTop != i + t && (r.scrollTop = i + t), r.scrollLeft != a && (r.scrollLeft = a);
	}
}
var Wo = null;
function Go(e) {
	if (e.setActive) return e.setActive();
	if (Wo) return e.focus(Wo);
	let t = Vo(e);
	e.focus(Wo == null ? { get preventScroll() {
		return Wo = { preventScroll: !0 }, !0;
	} } : void 0), Wo || (Wo = !1, Uo(t, 0));
}
function Ko(e, t) {
	let n, r = 2e8, i, a = 0, o = t.top, s = t.top, c, l;
	for (let u = e.firstChild, d = 0; u; u = u.nextSibling, d++) {
		let e;
		if (V(u)) e = u.getClientRects();
		else if (H(u)) e = to(u).getClientRects();
		else continue;
		for (let f = 0; f < e.length; f++) {
			let p = e[f];
			if (p.top <= o && p.bottom >= s) {
				o = Math.max(p.bottom, o), s = Math.min(p.top, s);
				let e = p.left > t.left ? p.left - t.left : p.right < t.left ? t.left - p.right : 0;
				if (e < r) {
					n = u, r = e, i = e && H(n) ? {
						left: p.right < t.left ? p.right : p.left,
						top: t.top
					} : t, V(u) && e && (a = d + +(t.left >= (p.left + p.right) / 2));
					continue;
				}
			} else p.top > t.top && !c && p.left <= t.left && p.right >= t.left && (c = u, l = {
				left: Math.max(p.left, Math.min(p.right, t.left)),
				top: p.top
			});
			!n && (t.left >= p.right && t.top >= p.top || t.left >= p.left && t.top >= p.bottom) && (a = d + 1);
		}
	}
	return !n && c && (n = c, i = l, r = 0), n && H(n) ? qo(n, i) : !n || r ? {
		node: e,
		offset: a
	} : Ko(n, i);
}
function qo(e, t) {
	let n = e.nodeValue.length, r = document.createRange(), i;
	for (let a = 0; a < n; a++) {
		r.setEnd(e, a + 1), r.setStart(e, a);
		let n = ts(r, 1);
		if (n.top != n.bottom && Jo(t, n)) {
			i = {
				node: e,
				offset: a + +(t.left >= (n.left + n.right) / 2)
			};
			break;
		}
	}
	return r.detach(), i || {
		node: e,
		offset: 0
	};
}
function Jo(e, t) {
	return e.left >= t.left - 1 && e.left <= t.right + 1 && e.top >= t.top - 1 && e.top <= t.bottom + 1;
}
function Yo(e, t) {
	let n = e.parentNode;
	return n && /^li$/i.test(n.nodeName) && t.left < e.getBoundingClientRect().left ? n : e;
}
function Xo(e, t, n) {
	let { node: r, offset: i } = Ko(t, n), a = -1;
	if (V(r) && !r.firstChild) {
		let e = r.getBoundingClientRect();
		a = e.left != e.right && n.left > (e.left + e.right) / 2 ? 1 : -1;
	}
	return e.docView.posFromDOM(r, i, a);
}
function Zo(e, t, n, r) {
	let i = -1;
	for (let n = t, a = !1; n != e.dom;) {
		let t = e.docView.nearestDesc(n, !0), o;
		if (!t) return null;
		if (V(t.dom) && (t.node.isBlock && t.parent || !t.contentDOM) && ((o = t.dom.getBoundingClientRect()).width || o.height) && (t.node.isBlock && t.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(t.dom.nodeName) && (!a && o.left > r.left || o.top > r.top ? i = t.posBefore : (!a && o.right < r.left || o.bottom < r.top) && (i = t.posAfter), a = !0), !t.contentDOM && i < 0 && !t.node.isText)) return (t.node.isBlock ? r.top < (o.top + o.bottom) / 2 : r.left < (o.left + o.right) / 2) ? t.posBefore : t.posAfter;
		n = t.dom.parentNode;
	}
	return i > -1 ? i : e.docView.posFromDOM(t, n, -1);
}
function Qo(e, t, n) {
	let r = e.childNodes.length;
	if (r && n.top < n.bottom) for (let i = Math.max(0, Math.min(r - 1, Math.floor(r * (t.top - n.top) / (n.bottom - n.top)) - 2)), a = i;;) {
		let n = e.childNodes[a];
		if (V(n)) {
			let e = n.getClientRects();
			for (let r = 0; r < e.length; r++) {
				let i = e[r];
				if (Jo(t, i)) return Qo(n, t, i);
			}
		}
		if ((a = (a + 1) % r) == i) break;
	}
	return e;
}
function $o(e, t) {
	let n = e.dom.ownerDocument, r, i = 0, a = go(n, t.left, t.top);
	a && ({node: r, offset: i} = a);
	let o = (e.root.elementFromPoint ? e.root : n).elementFromPoint(t.left, t.top), s;
	if (!o || !e.dom.contains(o)) {
		let n = e.dom.getBoundingClientRect();
		if (!Jo(t, n) || (o = Qo(e.dom, t, n), !o)) return null;
	}
	if (ko) for (let e = o; r && e; e = $a(e)) e.draggable && (r = void 0);
	if (o = Yo(o, t), r) {
		if (To && V(r) && (i = Math.min(i, r.childNodes.length), i < r.childNodes.length)) {
			let e = r.childNodes[i], n;
			e.nodeName == "IMG" && (n = e.getBoundingClientRect()).right <= t.left && n.bottom > t.top && i++;
		}
		let n;
		Po && i && V(r) && V(n = r.childNodes[i - 1]) && n.contentEditable == "false" && n.getBoundingClientRect().top >= t.top && i--, r == e.dom && i == r.childNodes.length - 1 && V(r.lastChild) && t.top > r.lastChild.getBoundingClientRect().bottom ? s = e.state.doc.content.size : i != 0 && V(r) && r.childNodes[i - 1].nodeName == "BR" || (s = Zo(e, r, i, t));
	}
	s ??= Xo(e, o, t);
	let c = e.docView.nearestDesc(o, !0);
	return {
		pos: s,
		inside: c ? c.posAtStart - c.border : -1
	};
}
function es(e) {
	return e.top < e.bottom || e.left < e.right;
}
function ts(e, t) {
	let n = e.getClientRects();
	if (n.length) {
		let e = n[t < 0 ? 0 : n.length - 1];
		if (es(e)) return e;
	}
	return Array.prototype.find.call(n, es) || e.getBoundingClientRect();
}
var ns = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function rs(e, t, n) {
	let { node: r, offset: i, atom: a } = e.docView.domFromPos(t, n < 0 ? -1 : 1), o = Po || To;
	if (H(r)) {
		if (o && (ns.test(r.nodeValue) || (n < 0 ? !i : i == r.nodeValue.length))) {
			let e = ts(to(r, i, i), n);
			if (To && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
				let t = ts(to(r, i - 1, i - 1), -1);
				if (t.top == e.top) {
					let n = ts(to(r, i, i + 1), -1);
					if (n.top != e.top) return is(n, n.left < t.left);
				}
			}
			return e;
		}
		{
			let e = i, t = i, a = n < 0 ? 1 : -1;
			return n < 0 && !i ? (t++, a = -1) : n >= 0 && i == r.nodeValue.length ? (e--, a = 1) : n < 0 ? e-- : t++, is(ts(to(r, e, t), a), a < 0);
		}
	}
	if (!e.state.doc.resolve(t - (a || 0)).parent.inlineContent) {
		if (a == null && i && (n < 0 || i == oo(r))) {
			let e = r.childNodes[i - 1];
			if (V(e)) return as(e.getBoundingClientRect(), !1);
		}
		if (a == null && i < oo(r)) {
			let e = r.childNodes[i];
			if (V(e)) return as(e.getBoundingClientRect(), !0);
		}
		return as(r.getBoundingClientRect(), n >= 0);
	}
	if (a == null && i && (n < 0 || i == oo(r))) {
		let e = r.childNodes[i - 1], t = H(e) ? to(e, oo(e) - +!o) : V(e) && (e.nodeName != "BR" || !e.nextSibling) ? e : null;
		if (t) return is(ts(t, 1), !1);
	}
	if (a == null && i < oo(r)) {
		let e = r.childNodes[i];
		for (; e.pmViewDesc && e.pmViewDesc.ignoreForCoords;) e = e.nextSibling;
		let t = e ? H(e) ? to(e, 0, +!o) : V(e) ? e : null : null;
		if (t) return is(ts(t, -1), !0);
	}
	return is(ts(H(r) ? to(r) : r, -n), n >= 0);
}
function is(e, t) {
	if (e.width == 0) return e;
	let n = t ? e.left : e.right;
	return {
		top: e.top,
		bottom: e.bottom,
		left: n,
		right: n
	};
}
function as(e, t) {
	if (e.height == 0) return e;
	let n = t ? e.top : e.bottom;
	return {
		top: n,
		bottom: n,
		left: e.left,
		right: e.right
	};
}
function ss(e, t, n) {
	let r = e.state, i = e.root.activeElement;
	r != t && e.updateState(t), i != e.dom && e.focus();
	try {
		return n();
	} finally {
		r != t && e.updateState(r), i != e.dom && i && i.focus();
	}
}
function cs(e, t, n) {
	let r = t.selection, i = n == "up" ? r.$from : r.$to;
	return ss(e, t, () => {
		let { node: t } = e.docView.domFromPos(i.pos, n == "up" ? -1 : 1);
		for (;;) {
			let n = e.docView.nearestDesc(t, !0);
			if (!n) break;
			if (n.node.isBlock) {
				t = n.contentDOM || n.dom;
				break;
			}
			t = n.dom.parentNode;
		}
		let r = rs(e, i.pos, 1);
		for (let e = t.firstChild; e; e = e.nextSibling) {
			let t;
			if (V(e)) t = e.getClientRects();
			else if (H(e)) t = to(e, 0, e.nodeValue.length).getClientRects();
			else continue;
			for (let e = 0; e < t.length; e++) {
				let i = t[e];
				if (i.bottom > i.top + 1 && (n == "up" ? r.top - i.top > (i.bottom - r.top) * 2 : i.bottom - r.bottom > (r.bottom - i.top) * 2)) return !1;
			}
		}
		return !0;
	});
}
var ls = /[\u0590-\u08ac]/;
function us(e, t, n) {
	let { $head: r } = t.selection;
	if (!r.parent.isTextblock) return !1;
	let i = r.parentOffset, a = !i, o = i == r.parent.content.size, s = e.domSelection();
	return s ? !ls.test(r.parent.textContent) || !s.modify ? n == "left" || n == "backward" ? a : o : ss(e, t, () => {
		let { focusNode: t, focusOffset: i, anchorNode: a, anchorOffset: o } = e.domSelectionRange(), c = s.caretBidiLevel;
		s.modify("move", n, "character");
		let l = r.depth ? e.docView.domAfterPos(r.before()) : e.dom, { focusNode: u, focusOffset: d } = e.domSelectionRange(), f = u && !so(l, u) || t == u && i == d;
		try {
			s.collapse(a, o), t && (t != a || i != o) && s.extend && s.extend(t, i);
		} catch {}
		return c != null && (s.caretBidiLevel = c), f;
	}) : r.pos == r.start() || r.pos == r.end();
}
var ds = null, fs = null, ps = !1;
function ms(e, t, n) {
	return ds == t && fs == n ? ps : (ds = t, fs = n, ps = n == "up" || n == "down" ? cs(e, t, n) : us(e, t, n));
}
var hs = 0, gs = 1, _s = 2, vs = 3, ys = class {
	constructor(e, t, n, r) {
		this.parent = e, this.children = t, this.dom = n, this.contentDOM = r, this.dirty = hs, n.pmViewDesc = this;
	}
	matchesWidget(e) {
		return !1;
	}
	matchesMark(e) {
		return !1;
	}
	matchesNode(e, t, n) {
		return !1;
	}
	matchesHack(e) {
		return !1;
	}
	parseRule(e) {
		return null;
	}
	stopEvent(e) {
		return !1;
	}
	get size() {
		let e = 0;
		for (let t = 0; t < this.children.length; t++) e += this.children[t].size;
		return e;
	}
	get border() {
		return 0;
	}
	destroy() {
		this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
		for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
	}
	posBeforeChild(e) {
		for (let t = 0, n = this.posAtStart;; t++) {
			let r = this.children[t];
			if (r == e) return n;
			n += r.size;
		}
	}
	get posBefore() {
		return this.parent.posBeforeChild(this);
	}
	get posAtStart() {
		return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
	}
	get posAfter() {
		return this.posBefore + this.size;
	}
	get posAtEnd() {
		return this.posAtStart + this.size - 2 * this.border;
	}
	localPosFromDOM(e, t, n) {
		if (this.contentDOM && so(this.contentDOM, e)) {
			if (n < 0) {
				let n, r;
				if (e == this.contentDOM) n = e.childNodes[t - 1];
				else {
					for (; e.parentNode != this.contentDOM;) e = e.parentNode;
					n = e.previousSibling;
				}
				for (; n && !((r = n.pmViewDesc) && r.parent == this);) n = n.previousSibling;
				return n ? this.posBeforeChild(r) + r.size : this.posAtStart;
			}
			{
				let n, r;
				if (e == this.contentDOM) n = e.childNodes[t];
				else {
					for (; e.parentNode != this.contentDOM;) e = e.parentNode;
					n = e.nextSibling;
				}
				for (; n && !((r = n.pmViewDesc) && r.parent == this);) n = n.nextSibling;
				return n ? this.posBeforeChild(r) : this.posAtEnd;
			}
		}
		let r;
		if (e == this.dom && this.contentDOM) r = t > Qa(this.contentDOM);
		else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) r = !!(e.compareDocumentPosition(this.contentDOM) & 4);
		else if (this.dom.firstChild) {
			if (t == 0) for (let t = e;; t = t.parentNode) {
				if (t == this.dom) {
					r = !1;
					break;
				}
				if (t.previousSibling) break;
			}
			if (r == null && t == e.childNodes.length) for (let t = e;; t = t.parentNode) {
				if (t == this.dom) {
					r = !0;
					break;
				}
				if (t.nextSibling) break;
			}
		}
		return r ?? n > 0 ? this.posAtEnd : this.posAtStart;
	}
	nearestDesc(e, t = !1) {
		for (let n = !0, r = e; r; r = r.parentNode) {
			let i = this.getDesc(r), a;
			if (i && (!t || i.node)) {
				if (n && (a = i.nodeDOM) && !(V(a) ? so(a, e) : a == e)) n = !1;
				else return i;
			}
		}
	}
	getDesc(e) {
		let t = e.pmViewDesc;
		for (let e = t; e; e = e.parent) if (e == this) return t;
	}
	posFromDOM(e, t, n) {
		for (let r = e; r; r = r.parentNode) {
			let i = this.getDesc(r);
			if (i) return i.localPosFromDOM(e, t, n);
		}
		return -1;
	}
	descAt(e) {
		for (let t = 0, n = 0; t < this.children.length; t++) {
			let r = this.children[t], i = n + r.size;
			if (n == e && i != n) {
				for (; !r.border && r.children.length;) for (let e = 0; e < r.children.length; e++) {
					let t = r.children[e];
					if (t.size) {
						r = t;
						break;
					}
				}
				return r;
			}
			if (e < i) return r.descAt(e - n - r.border);
			n = i;
		}
	}
	domFromPos(e, t) {
		if (!this.contentDOM) return {
			node: this.dom,
			offset: 0,
			atom: e + 1
		};
		let n = 0, r = 0;
		for (let t = 0; n < this.children.length; n++) {
			let i = this.children[n], a = t + i.size;
			if (a > e) {
				r = e - t;
				break;
			}
			t = a;
		}
		if (r) return this.children[n].domFromPos(r - this.children[n].border, t);
		for (; n > 0; n--) {
			let e = this.children[n - 1];
			if (e.size || !(e instanceof Es || e instanceof bs && e.side >= 0)) break;
		}
		if (t <= 0) {
			let e, r = !0;
			for (; e = n ? this.children[n - 1] : null, e && e.dom.parentNode != this.contentDOM; n--, r = !1);
			return e && t && r && !e.border && !e.domAtom ? e.domFromPos(e.size, t) : {
				node: this.contentDOM,
				offset: e ? Qa(e.dom) + 1 : 0
			};
		}
		{
			let e, r = !0;
			for (; e = n < this.children.length ? this.children[n] : null, e && e.dom.parentNode != this.contentDOM; n++, r = !1);
			return e && r && !e.border && !e.domAtom ? e.domFromPos(0, t) : {
				node: this.contentDOM,
				offset: e ? Qa(e.dom) : this.contentDOM.childNodes.length
			};
		}
	}
	parseRange(e, t, n = 0) {
		if (this.children.length == 0) return {
			node: this.contentDOM,
			from: e,
			to: t,
			fromOffset: 0,
			toOffset: this.contentDOM.childNodes.length
		};
		let r = -1, i = -1;
		for (let a = n, o = 0;; o++) {
			let n = this.children[o], s = a + n.size;
			if (r == -1 && e <= s) {
				let i = a + n.border;
				if (e >= i && t <= s - n.border && n.node && n.contentDOM && this.contentDOM.contains(n.contentDOM)) return n.parseRange(e, t, i);
				e = a;
				for (let t = o; t > 0; t--) {
					let n = this.children[t - 1];
					if (n.size && n.dom.parentNode == this.contentDOM && !n.emptyChildAt(1)) {
						r = Qa(n.dom) + 1;
						break;
					}
					e -= n.size;
				}
				r == -1 && (r = 0);
			}
			if (r > -1 && (s > t || o == this.children.length - 1)) {
				t = s;
				for (let e = o + 1; e < this.children.length; e++) {
					let n = this.children[e];
					if (n.size && n.dom.parentNode == this.contentDOM && !n.emptyChildAt(-1)) {
						i = Qa(n.dom);
						break;
					}
					t += n.size;
				}
				i == -1 && (i = this.contentDOM.childNodes.length);
				break;
			}
			a = s;
		}
		return {
			node: this.contentDOM,
			from: e,
			to: t,
			fromOffset: r,
			toOffset: i
		};
	}
	emptyChildAt(e) {
		if (this.border || !this.contentDOM || !this.children.length) return !1;
		let t = this.children[e < 0 ? 0 : this.children.length - 1];
		return t.size == 0 || t.emptyChildAt(e);
	}
	domAfterPos(e) {
		let { node: t, offset: n } = this.domFromPos(e, 0);
		if (!V(t) || n == t.childNodes.length) throw RangeError("No node after pos " + e);
		return t.childNodes[n];
	}
	setSelection(e, t, n, r = !1) {
		let i = Math.min(e, t), a = Math.max(e, t);
		for (let o = 0, s = 0; o < this.children.length; o++) {
			let c = this.children[o], l = s + c.size;
			if (i > s && a < l) return c.setSelection(e - s - c.border, t - s - c.border, n, r);
			s = l;
		}
		let o = this.domFromPos(e, e ? -1 : 1), s = t == e ? o : this.domFromPos(t, t ? -1 : 1), c = n.root.getSelection(), l = n.domSelectionRange(), u = !1;
		if ((To || ko) && e == t) {
			let { node: e, offset: t } = o;
			if (H(e)) {
				if (u = !!(t && e.nodeValue[t - 1] == "\n"), u && t == e.nodeValue.length) for (let t = e, n; t; t = t.parentNode) {
					if (n = t.nextSibling) {
						n.nodeName == "BR" && (o = s = {
							node: n.parentNode,
							offset: Qa(n) + 1
						});
						break;
					}
					let e = t.pmViewDesc;
					if (e && e.node && e.node.isBlock) break;
				}
			} else {
				let n = e.childNodes[t - 1];
				u = n && (n.nodeName == "BR" || n.contentEditable == "false");
			}
		}
		if (To && l.focusNode && l.focusNode != s.node && V(l.focusNode)) {
			let e = l.focusNode.childNodes[l.focusOffset];
			e && e.contentEditable == "false" && (r = !0);
		}
		if (!(r || u && ko) && ro(o.node, o.offset, l.anchorNode, l.anchorOffset) && ro(s.node, s.offset, l.focusNode, l.focusOffset)) return;
		let d = !1;
		if ((c.extend || e == t) && !(u && To)) {
			c.collapse(o.node, o.offset);
			try {
				e != t && c.extend(s.node, s.offset), d = !0;
			} catch {}
		}
		if (!d) {
			if (e > t) {
				let e = o;
				o = s, s = e;
			}
			let n = document.createRange();
			n.setEnd(s.node, s.offset), n.setStart(o.node, o.offset), c.removeAllRanges(), c.addRange(n);
		}
	}
	ignoreMutation(e) {
		return !this.contentDOM && e.type != "selection";
	}
	get contentLost() {
		return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
	}
	markDirty(e, t) {
		for (let n = 0, r = 0; r < this.children.length; r++) {
			let i = this.children[r], a = n + i.size;
			if (n == a ? e <= a && t >= n : e < a && t > n) {
				let r = n + i.border, o = a - i.border;
				if (e >= r && t <= o) {
					this.dirty = e == n || t == a ? _s : gs, e == r && t == o && (i.contentLost || i.dom.parentNode != this.contentDOM) ? i.dirty = vs : i.markDirty(e - r, t - r);
					return;
				}
				i.dirty = i.dom == i.contentDOM && i.dom.parentNode == this.contentDOM && !i.children.length ? _s : vs;
			}
			n = a;
		}
		this.dirty = _s;
	}
	markParentsDirty() {
		let e = 1;
		for (let t = this.parent; t; t = t.parent, e++) {
			let n = e == 1 ? _s : gs;
			t.dirty < n && (t.dirty = n);
		}
	}
	get domAtom() {
		return !1;
	}
	get ignoreForCoords() {
		return !1;
	}
	get ignoreForSelection() {
		return !1;
	}
	isText(e) {
		return !1;
	}
}, bs = class extends ys {
	constructor(e, t, n, r) {
		let i, a = t.type.toDOM;
		if (typeof a == "function" && (a = a(n, () => {
			if (!i) return r;
			if (i.parent) return i.parent.posBeforeChild(i);
		})), !t.type.spec.raw) {
			let e = V(a) ? a : document.createElement("span");
			e != a && e.appendChild(a), e.hasAttribute("contenteditable") || (e.contentEditable = "false"), e.classList.add("ProseMirror-widget");
		}
		super(e, [], a, null), this.widget = t, this.widget = t, i = this;
	}
	matchesWidget(e) {
		return this.dirty == hs && e.type.eq(this.widget.type);
	}
	parseRule() {
		return { ignore: !0 };
	}
	stopEvent(e) {
		let t = this.widget.spec.stopEvent;
		return t ? t(e) : !1;
	}
	ignoreMutation(e) {
		return e.type != "selection" || this.widget.spec.ignoreSelection;
	}
	destroy() {
		this.widget.type.destroy(this.dom), super.destroy();
	}
	get domAtom() {
		return !0;
	}
	get ignoreForSelection() {
		return !!this.widget.type.spec.relaxedSide;
	}
	get side() {
		return this.widget.type.side;
	}
}, xs = class extends ys {
	constructor(e, t, n, r) {
		super(e, [], t, null), this.textDOM = n, this.text = r;
	}
	get size() {
		return this.text.length;
	}
	localPosFromDOM(e, t) {
		return e == this.textDOM ? this.posAtStart + t : this.posAtStart + (t ? this.size : 0);
	}
	domFromPos(e) {
		return {
			node: this.textDOM,
			offset: e
		};
	}
	ignoreMutation(e) {
		return e.type === "characterData" && e.target.nodeValue == e.oldValue;
	}
}, Ss = class e extends ys {
	constructor(e, t, n, r, i) {
		super(e, [], n, r), this.mark = t, this.spec = i;
	}
	static create(t, n, r, i) {
		let a = i.nodeViews[n.type.name], o = a && a(n, i, r);
		return o && o.dom || (o = vr.renderSpec(document, n.type.spec.toDOM(n, r), null, n.attrs)), new e(t, n, o.dom, o.contentDOM || o.dom, o);
	}
	parseRule() {
		return this.dirty & vs || this.mark.type.spec.reparseInView ? null : {
			mark: this.mark.type.name,
			attrs: this.mark.attrs,
			contentElement: this.contentDOM
		};
	}
	matchesMark(e) {
		return this.dirty != vs && this.mark.eq(e);
	}
	markDirty(e, t) {
		if (super.markDirty(e, t), this.dirty != hs) {
			let e = this.parent;
			for (; !e.node;) e = e.parent;
			e.dirty < this.dirty && (e.dirty = this.dirty), this.dirty = hs;
		}
	}
	slice(t, n, r) {
		let i = e.create(this.parent, this.mark, !0, r), a = this.children, o = this.size;
		n < o && (a = Us(a, n, o, r)), t > 0 && (a = Us(a, 0, t, r));
		for (let e = 0; e < a.length; e++) a[e].parent = i;
		return i.children = a, i;
	}
	ignoreMutation(e) {
		return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
	}
	destroy() {
		this.spec.destroy && this.spec.destroy(), super.destroy();
	}
}, Cs = class e extends ys {
	constructor(e, t, n, r, i, a, o) {
		super(e, [], i, a), this.node = t, this.outerDeco = n, this.innerDeco = r, this.nodeDOM = o;
	}
	static create(t, n, r, i, a, o) {
		let s = a.nodeViews[n.type.name], c, l = s && s(n, a, () => {
			if (!c) return o;
			if (c.parent) return c.parent.posBeforeChild(c);
		}, r, i), u = l && l.dom, d = l && l.contentDOM;
		if (n.isText) {
			if (!u) u = document.createTextNode(n.text);
			else if (!H(u)) throw RangeError("Text must be rendered as a DOM text node");
		} else if (!u) {
			let e = vr.renderSpec(document, n.type.spec.toDOM(n), null, n.attrs);
			({dom: u, contentDOM: d} = e);
		}
		!d && !n.isText && u.nodeName != "BR" && (u.hasAttribute("contenteditable") || (u.contentEditable = "false"), n.type.spec.draggable && (u.draggable = !0));
		let f = u;
		return u = Ps(u, r, n), l ? c = new Ds(t, n, r, i, u, d || null, f, l) : n.isText ? new Ts(t, n, r, i, u, f) : new e(t, n, r, i, u, d || null, f);
	}
	parseRule(e) {
		if (this.node.type.spec.reparseInView) return null;
		let t = {
			node: this.node.type.name,
			attrs: this.node.attrs
		};
		if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM) t.getContent = () => this.node.content;
		else if (!this.contentLost) t.contentElement = this.contentDOM;
		else {
			for (let e = this.children.length - 1; e >= 0; e--) {
				let n = this.children[e];
				if (this.dom.contains(n.dom.parentNode)) {
					t.contentElement = n.dom.parentNode;
					break;
				}
			}
			if (!t.contentElement) {
				let n = e && e.find((t) => V(t) && e.indexOf(t.parentNode) < 0 && this.dom.contains(t));
				n ? t.contentElement = n : t.getContent = () => M.empty;
			}
		}
		return t;
	}
	matchesNode(e, t, n) {
		return this.dirty == hs && e.eq(this.node) && Fs(t, this.outerDeco) && n.eq(this.innerDeco);
	}
	get size() {
		return this.node.nodeSize;
	}
	get border() {
		return +!this.node.isLeaf;
	}
	updateChildren(e, t) {
		let n = this.node.inlineContent, r = t, i = e.composing ? this.localCompositionInfo(e, t) : null, a = i && i.pos > -1 ? i : null, o = i && i.pos < 0, s = new Ls(this, a && a.node, e), c = this.node.inlineContent, l = c && this.node.isBlock;
		Bs(this.node, this.innerDeco, (t, i, a) => {
			t.spec.marks ? s.syncToMarks(t.spec.marks, n, e, i) : t.type.side >= 0 && !a && s.syncToMarks(i == this.node.childCount ? N.none : this.node.child(i).marks, n, e, i), s.placeWidget(t, e, r);
		}, (t, a, u, d) => {
			s.syncToMarks(t.marks, n, e, d), l && t.isAtom && !t.isText && s.addHackNode("IMG", s.top);
			let f;
			s.findNodeMatch(t, a, u, d) || o && e.state.selection.from > r && e.state.selection.to < r + t.nodeSize && (f = s.findIndexWithChild(i.node)) > -1 && s.updateNodeAt(t, a, u, f, e) || s.updateNextNode(t, a, u, e, d, r) || s.addNode(t, a, u, e, r), r += t.nodeSize, c && (l = t.isAtom && !t.isText);
		}), s.syncToMarks([], n, e, 0), this.node.isTextblock && s.addTextblockHacks(), s.destroyRest(), (s.changed || this.dirty == _s) && (a && this.protectLocalComposition(e, a), Os(this.contentDOM, this.children, e), Ao && Vs(this.dom));
	}
	localCompositionInfo(e, t) {
		let { from: n, to: r } = e.state.selection;
		if (!(e.state.selection instanceof L) || n < t || r > t + this.node.content.size) return null;
		let i = e.input.compositionNode;
		if (!i || !this.dom.contains(i.parentNode)) return null;
		if (this.node.inlineContent) {
			let e = i.nodeValue, a = Hs(this.node.content, e, n - t, r - t);
			return a < 0 ? null : {
				node: i,
				pos: a,
				text: e
			};
		}
		return {
			node: i,
			pos: -1,
			text: ""
		};
	}
	protectLocalComposition(e, { node: t, pos: n, text: r }) {
		if (this.getDesc(t)) return;
		let i = t;
		for (; i.parentNode != this.contentDOM; i = i.parentNode) {
			for (; i.previousSibling;) i.parentNode.removeChild(i.previousSibling);
			for (; i.nextSibling;) i.parentNode.removeChild(i.nextSibling);
			i.pmViewDesc && (i.pmViewDesc = void 0);
		}
		let a = new xs(this, i, t, r);
		e.input.compositionNodes.push(a), this.children = Us(this.children, n, n + r.length, e, a);
	}
	update(e, t, n, r) {
		return this.dirty == vs || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, n, r), !0);
	}
	updateInner(e, t, n, r) {
		this.updateOuterDeco(t), this.node = e, this.innerDeco = n, this.contentDOM && this.updateChildren(r, this.posAtStart), this.dirty = hs;
	}
	updateOuterDeco(e) {
		if (Fs(e, this.outerDeco)) return;
		let t = !V(this.nodeDOM), n = this.dom;
		this.dom = Ms(this.dom, this.nodeDOM, js(this.outerDeco, this.node, t), js(e, this.node, t)), this.dom != n && (n.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
	}
	selectNode() {
		V(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
	}
	deselectNode() {
		V(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
	}
	get domAtom() {
		return this.node.isAtom;
	}
};
function ws(e, t, n, r, i) {
	Ps(r, t, e);
	let a = new Cs(void 0, e, t, n, r, r, r);
	return a.contentDOM && a.updateChildren(i, 0), a;
}
var Ts = class e extends Cs {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, r, i, null, a);
	}
	parseRule() {
		let e = this.nodeDOM.parentNode;
		for (; e && e != this.dom && !e.pmIsDeco;) e = e.parentNode;
		return { skip: e || !0 };
	}
	update(e, t, n, r) {
		return this.dirty == vs || this.dirty != hs && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.dirty != hs || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, r.trackWrites == this.nodeDOM && (r.trackWrites = null)), this.node = e, this.dirty = hs, !0);
	}
	inParent() {
		let e = this.parent.contentDOM;
		for (let t = this.nodeDOM; t; t = t.parentNode) if (t == e) return !0;
		return !1;
	}
	domFromPos(e) {
		return {
			node: this.nodeDOM,
			offset: e
		};
	}
	localPosFromDOM(e, t, n) {
		return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, n);
	}
	ignoreMutation(e) {
		return e.type != "characterData" && e.type != "selection";
	}
	slice(t, n, r) {
		let i = this.node.cut(t, n), a = document.createTextNode(i.text);
		return new e(this.parent, i, this.outerDeco, this.innerDeco, a, a);
	}
	markDirty(e, t) {
		super.markDirty(e, t), this.dom != this.nodeDOM && (e == 0 || t == this.nodeDOM.nodeValue.length) && (this.dirty = vs);
	}
	get domAtom() {
		return !1;
	}
	isText(e) {
		return this.node.text == e;
	}
}, Es = class extends ys {
	parseRule() {
		return { ignore: !0 };
	}
	matchesHack(e) {
		return this.dirty == hs && this.dom.nodeName == e;
	}
	get domAtom() {
		return !0;
	}
	get ignoreForCoords() {
		return this.dom.nodeName == "IMG";
	}
}, Ds = class extends Cs {
	constructor(e, t, n, r, i, a, o, s) {
		super(e, t, n, r, i, a, o), this.spec = s;
	}
	update(e, t, n, r) {
		if (this.dirty == vs) return !1;
		if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
			let i = this.spec.update(e, t, n);
			return i && this.updateInner(e, t, n, r), i;
		}
		return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, n, r);
	}
	selectNode() {
		this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
	}
	deselectNode() {
		this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
	}
	setSelection(e, t, n, r) {
		this.spec.setSelection ? this.spec.setSelection(e, t, n.root) : super.setSelection(e, t, n, r);
	}
	destroy() {
		this.spec.destroy && this.spec.destroy(), super.destroy();
	}
	stopEvent(e) {
		return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
	}
	ignoreMutation(e) {
		return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
	}
};
function Os(e, t, n) {
	let r = e.firstChild, i = !1;
	for (let a = 0; a < t.length; a++) {
		let o = t[a], s = o.dom;
		if (s.parentNode == e) {
			for (; s != r;) r = Is(r), i = !0;
			r = r.nextSibling;
		} else i = !0, e.insertBefore(s, r);
		if (o instanceof Ss) {
			let t = r ? r.previousSibling : e.lastChild;
			Os(o.contentDOM, o.children, n), r = t ? t.nextSibling : e.firstChild;
		}
	}
	for (; r;) r = Is(r), i = !0;
	i && n.trackWrites == e && (n.trackWrites = null);
}
var ks = function(e) {
	e && (this.nodeName = e);
};
ks.prototype = Object.create(null);
var As = [new ks()];
function js(e, t, n) {
	if (e.length == 0) return As;
	let r = n ? As[0] : new ks(), i = [r];
	for (let a = 0; a < e.length; a++) {
		let o = e[a].type.attrs;
		if (o) {
			o.nodeName && i.push(r = new ks(o.nodeName));
			for (let e in o) {
				let a = o[e];
				a != null && (n && i.length == 1 && i.push(r = new ks(t.isInline ? "span" : "div")), e == "class" ? r.class = (r.class ? r.class + " " : "") + a : e == "style" ? r.style = (r.style ? r.style + ";" : "") + a : e != "nodeName" && (r[e] = a));
			}
		}
	}
	return i;
}
function Ms(e, t, n, r) {
	if (n == As && r == As) return t;
	let i = t;
	for (let t = 0; t < r.length; t++) {
		let a = r[t], o = n[t];
		if (t) {
			let t;
			o && o.nodeName == a.nodeName && i != e && (t = i.parentNode) && t.nodeName.toLowerCase() == a.nodeName || (t = document.createElement(a.nodeName), t.pmIsDeco = !0, t.appendChild(i), o = As[0]), i = t;
		}
		Ns(i, o || As[0], a);
	}
	return i;
}
function Ns(e, t, n) {
	for (let r in t) r != "class" && r != "style" && r != "nodeName" && !(r in n) && e.removeAttribute(r);
	for (let r in n) r != "class" && r != "style" && r != "nodeName" && n[r] != t[r] && e.setAttribute(r, n[r]);
	if (t.class != n.class) {
		let r = t.class ? t.class.split(" ").filter(Boolean) : [], i = n.class ? n.class.split(" ").filter(Boolean) : [];
		for (let t = 0; t < r.length; t++) i.indexOf(r[t]) == -1 && e.classList.remove(r[t]);
		for (let t = 0; t < i.length; t++) r.indexOf(i[t]) == -1 && e.classList.add(i[t]);
		e.classList.length == 0 && e.removeAttribute("class");
	}
	if (t.style != n.style) {
		if (t.style) {
			let n = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, r;
			for (; r = n.exec(t.style);) e.style.removeProperty(r[1]);
		}
		n.style && (e.style.cssText += n.style);
	}
}
function Ps(e, t, n) {
	return Ms(e, e, As, js(t, n, !V(e)));
}
function Fs(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) if (!e[n].type.eq(t[n].type)) return !1;
	return !0;
}
function Is(e) {
	let t = e.nextSibling;
	return e.parentNode.removeChild(e), t;
}
var Ls = class {
	constructor(e, t, n) {
		this.lock = t, this.view = n, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = Rs(e.node.content, e);
	}
	destroyBetween(e, t) {
		if (e != t) {
			for (let n = e; n < t; n++) this.top.children[n].destroy();
			this.top.children.splice(e, t - e), this.changed = !0;
		}
	}
	destroyRest() {
		this.destroyBetween(this.index, this.top.children.length);
	}
	syncToMarks(e, t, n, r) {
		let i = 0, a = this.stack.length >> 1, o = Math.min(a, e.length);
		for (; i < o && (i == a - 1 ? this.top : this.stack[i + 1 << 1]).matchesMark(e[i]) && e[i].type.spec.spanning !== !1;) i++;
		for (; i < a;) this.destroyRest(), this.top.dirty = hs, this.index = this.stack.pop(), this.top = this.stack.pop(), a--;
		for (; a < e.length;) {
			this.stack.push(this.top, this.index + 1);
			let i = -1, o = this.top.children.length;
			r < this.preMatch.index && (o = Math.min(this.index + 3, o));
			for (let t = this.index; t < o; t++) {
				let n = this.top.children[t];
				if (n.matchesMark(e[a]) && !this.isLocked(n.dom)) {
					i = t;
					break;
				}
			}
			if (i < 0 && this.index < this.top.children.length) {
				let t = this.top.children[this.index];
				t instanceof Ss && t.dirty != vs && t.mark.type == e[a].type && t.spec.update && !this.isLocked(t.dom) && t.spec.update(e[a]) && (t.mark = e[a], i = this.index, this.changed = !0);
			}
			if (i > -1) i > this.index && (this.changed = !0, this.destroyBetween(this.index, i)), this.top = this.top.children[this.index];
			else {
				let r = Ss.create(this.top, e[a], t, n);
				this.top.children.splice(this.index, 0, r), this.top = r, this.changed = !0;
			}
			this.index = 0, a++;
		}
	}
	findNodeMatch(e, t, n, r) {
		let i = -1, a;
		if (r >= this.preMatch.index && (a = this.preMatch.matches[r - this.preMatch.index]).parent == this.top && a.matchesNode(e, t, n)) i = this.top.children.indexOf(a, this.index);
		else for (let r = this.index, a = Math.min(this.top.children.length, r + 5); r < a; r++) {
			let a = this.top.children[r];
			if (a.matchesNode(e, t, n) && !this.preMatch.matched.has(a)) {
				i = r;
				break;
			}
		}
		return i < 0 ? !1 : (this.destroyBetween(this.index, i), this.index++, !0);
	}
	updateNodeAt(e, t, n, r, i) {
		let a = this.top.children[r];
		return a.dirty == vs && a.dom == a.contentDOM && (a.dirty = _s), a.update(e, t, n, i) ? (this.destroyBetween(this.index, r), this.index++, !0) : !1;
	}
	findIndexWithChild(e) {
		for (;;) {
			let t = e.parentNode;
			if (!t) return -1;
			if (t == this.top.contentDOM) {
				let t = e.pmViewDesc;
				if (t) {
					for (let e = this.index; e < this.top.children.length; e++) if (this.top.children[e] == t) return e;
				}
				return -1;
			}
			e = t;
		}
	}
	updateNextNode(e, t, n, r, i, a) {
		for (let o = this.index; o < this.top.children.length; o++) {
			let s = this.top.children[o];
			if (s instanceof Cs) {
				let c = this.preMatch.matched.get(s);
				if (c != null && c != i) return !1;
				let l = s.dom, u, d = this.isLocked(l) && !(e.isText && s.node && s.node.isText && s.nodeDOM.nodeValue == e.text && s.dirty != vs && Fs(t, s.outerDeco));
				if (!d && s.update(e, t, n, r)) return this.destroyBetween(this.index, o), s.dom != l && (this.changed = !0), this.index++, !0;
				if (!d && (u = this.recreateWrapper(s, e, t, n, r, a))) return this.destroyBetween(this.index, o), this.top.children[this.index] = u, u.contentDOM && (u.dirty = _s, u.updateChildren(r, a + 1), u.dirty = hs), this.changed = !0, this.index++, !0;
				break;
			}
		}
		return !1;
	}
	recreateWrapper(e, t, n, r, i, a) {
		if (e.dirty || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !Fs(n, e.outerDeco) || !r.eq(e.innerDeco)) return null;
		let o = Cs.create(this.top, t, n, r, i, a);
		if (o.contentDOM) {
			o.children = e.children, e.children = [];
			for (let e of o.children) e.parent = o;
		}
		return e.destroy(), o;
	}
	addNode(e, t, n, r, i) {
		let a = Cs.create(this.top, e, t, n, r, i);
		a.contentDOM && a.updateChildren(r, i + 1), this.top.children.splice(this.index++, 0, a), this.changed = !0;
	}
	placeWidget(e, t, n) {
		let r = this.index < this.top.children.length ? this.top.children[this.index] : null;
		if (r && r.matchesWidget(e) && (e == r.widget || !r.widget.type.toDOM.parentNode)) this.index++;
		else {
			let r = new bs(this.top, e, t, n);
			this.top.children.splice(this.index++, 0, r), this.changed = !0;
		}
	}
	addTextblockHacks() {
		let e = this.top.children[this.index - 1], t = this.top;
		for (; e instanceof Ss;) t = e, e = t.children[t.children.length - 1];
		(!e || !(e instanceof Ts) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((ko || Do) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
	}
	addHackNode(e, t) {
		if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e)) this.index++;
		else {
			let n = document.createElement(e);
			e == "IMG" && (n.className = "ProseMirror-separator", n.alt = ""), e == "BR" && (n.className = "ProseMirror-trailingBreak");
			let r = new Es(this.top, [], n, null);
			t == this.top ? t.children.splice(this.index++, 0, r) : t.children.push(r), this.changed = !0;
		}
	}
	isLocked(e) {
		return this.lock && (e == this.lock || V(e) && e.contains(this.lock.parentNode));
	}
};
function Rs(e, t) {
	let n = t, r = n.children.length, i = e.childCount, a = /* @__PURE__ */ new Map(), o = [];
	outer: for (; i > 0;) {
		let s;
		for (;;) if (r) {
			let e = n.children[r - 1];
			if (e instanceof Ss) n = e, r = e.children.length;
			else {
				s = e, r--;
				break;
			}
		} else if (n == t) break outer;
		else r = n.parent.children.indexOf(n), n = n.parent;
		let c = s.node;
		if (c) {
			if (c != e.child(i - 1)) break;
			--i, a.set(s, i), o.push(s);
		}
	}
	return {
		index: i,
		matched: a,
		matches: o.reverse()
	};
}
function zs(e, t) {
	return e.type.side - t.type.side;
}
function Bs(e, t, n, r) {
	let i = t.locals(e), a = 0;
	if (i.length == 0) {
		for (let n = 0; n < e.childCount; n++) {
			let o = e.child(n);
			r(o, i, t.forChild(a, o), n), a += o.nodeSize;
		}
		return;
	}
	let o = 0, s = [], c = null;
	for (let l = 0;;) {
		let u, d;
		for (; o < i.length && i[o].to == a;) {
			let e = i[o++];
			e.widget && (u ? (d ||= [u]).push(e) : u = e);
		}
		if (u) {
			if (d) {
				d.sort(zs);
				for (let e = 0; e < d.length; e++) n(d[e], l, !!c);
			} else n(u, l, !!c);
		}
		let f, p;
		if (c) p = -1, f = c, c = null;
		else if (l < e.childCount) p = l, f = e.child(l++);
		else break;
		for (let e = 0; e < s.length; e++) s[e].to <= a && s.splice(e--, 1);
		for (; o < i.length && i[o].from <= a && i[o].to > a;) s.push(i[o++]);
		let m = a + f.nodeSize;
		if (f.isText) {
			let e = m;
			o < i.length && i[o].from < e && (e = i[o].from);
			for (let t = 0; t < s.length; t++) s[t].to < e && (e = s[t].to);
			e < m && (c = f.cut(e - a), f = f.cut(0, e - a), m = e, p = -1);
		} else for (; o < i.length && i[o].to < m;) o++;
		let h = f.isInline && !f.isLeaf ? s.filter((e) => !e.inline) : s.slice();
		r(f, h, t.forChild(a, f), p), a = m;
	}
}
function Vs(e) {
	if (e.nodeName == "UL" || e.nodeName == "OL") {
		let t = e.style.cssText;
		e.style.cssText = t + "; list-style: square !important", window.getComputedStyle(e).listStyle, e.style.cssText = t;
	}
}
function Hs(e, t, n, r) {
	for (let i = 0, a = 0; i < e.childCount && a <= r;) {
		let o = e.child(i++), s = a;
		if (a += o.nodeSize, !o.isText) continue;
		let c = o.text;
		for (; i < e.childCount;) {
			let t = e.child(i++);
			if (a += t.nodeSize, !t.isText) break;
			c += t.text;
		}
		if (a >= n) {
			if (a >= r && c.slice(r - t.length - s, r - s) == t) return r - t.length;
			let e = s < r ? c.lastIndexOf(t, r - s - 1) : -1;
			if (e >= 0 && e + t.length + s >= n) return s + e;
			if (n == r && c.length >= r + t.length - s && c.slice(r - s, r - s + t.length) == t) return r;
		}
	}
	return -1;
}
function Us(e, t, n, r, i) {
	let a = [];
	for (let o = 0, s = 0; o < e.length; o++) {
		let c = e[o], l = s, u = s += c.size;
		l >= n || u <= t ? a.push(c) : (l < t && a.push(c.slice(0, t - l, r)), i &&= (a.push(i), void 0), u > n && a.push(c.slice(n - l, c.size, r)));
	}
	return a;
}
function Ws(e, t = null) {
	let n = e.domSelectionRange(), r = e.state.doc;
	if (!n.focusNode) return null;
	let i = e.docView.nearestDesc(n.focusNode), a = i && i.size == 0, o = e.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
	if (o < 0) return null;
	let s = r.resolve(o), c, l;
	if (po(n)) {
		for (c = o; i && !i.node;) i = i.parent;
		if (i && i.node.isAtom && R.isSelectable(i.node) && i.parent && !(i.node.isInline && uo(n.focusNode, n.focusOffset, i.dom))) {
			let e = i.posBefore;
			l = new R(o == e ? s : r.resolve(e));
		} else if (To && t == "key" && o > e.state.selection.to && V(n.focusNode) && n.focusOffset == n.focusNode.childNodes.length && i && i.posAtStart > e.state.selection.to) for (let e = n.focusNode;; e = e.parentNode) {
			if (getComputedStyle(e).overflow != "visible") {
				l = I.findFrom(r.resolve(i.posAtStart), 1);
				break;
			}
			if (e == i.dom || e.nextSibling || !e.parentNode || !V(e.parentNode)) break;
		}
	} else {
		if (n instanceof e.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) {
			let t = o, i = o;
			for (let r = 0; r < n.rangeCount; r++) {
				let a = n.getRangeAt(r);
				t = Math.min(t, e.docView.posFromDOM(a.startContainer, a.startOffset, 1)), i = Math.max(i, e.docView.posFromDOM(a.endContainer, a.endOffset, -1));
			}
			if (t < 0) return null;
			[c, o] = i == e.state.selection.anchor ? [i, t] : [t, i], s = r.resolve(o);
		} else c = e.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
		if (c < 0) return null;
	}
	let u = r.resolve(c);
	if (!l) {
		let n = t == "pointer" || e.state.selection.head < s.pos && !a ? 1 : -1;
		l = tc(e, u, s, n);
	}
	return l;
}
function Gs(e) {
	return e.editable ? e.hasFocus() : rc(e) && document.activeElement && document.activeElement.contains(e.dom);
}
function Ks(e, t = !1) {
	let n = e.state.selection;
	if ($s(e, n), !Gs(e)) return;
	let r = e.input.mouseDown;
	if (!t && Do && r) {
		let t = e.domSelectionRange(), n = e.domObserver.currentSelection;
		if (t.anchorNode && n.anchorNode && ro(t.anchorNode, t.anchorOffset, n.anchorNode, n.anchorOffset) && r.delaySelUpdate()) {
			e.domObserver.setCurSelection();
			return;
		}
	}
	if (e.domObserver.disconnectSelection(), e.cursorWrapper) Qs(e);
	else {
		let { anchor: r, head: i } = n, a, o;
		qs && !(n instanceof L) && (n.$from.parent.inlineContent || (a = Js(e, n.from)), !n.empty && !n.$from.parent.inlineContent && (o = Js(e, n.to))), e.docView.setSelection(r, i, e, t), qs && (a && Xs(a), o && Xs(o)), n.visible ? e.dom.classList.remove("ProseMirror-hideselection") : (e.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && Zs(e));
	}
	e.domObserver.setCurSelection(), e.domObserver.connectSelection();
}
var qs = ko || Do && Oo < 63;
function Js(e, t) {
	let { node: n, offset: r } = e.docView.domFromPos(t, 0), i = r < n.childNodes.length ? n.childNodes[r] : null, a = r ? n.childNodes[r - 1] : null;
	if (ko && i && i.contentEditable == "false") return Ys(i);
	if ((!i || i.contentEditable == "false") && (!a || a.contentEditable == "false")) {
		if (i) return Ys(i);
		if (a) return Ys(a);
	}
}
function Ys(e) {
	return e.contentEditable = "true", ko && e.draggable && (e.draggable = !1, e.wasDraggable = !0), e;
}
function Xs(e) {
	e.contentEditable = "false", e.wasDraggable &&= (e.draggable = !0, null);
}
function Zs(e) {
	let t = e.dom.ownerDocument;
	t.removeEventListener("selectionchange", e.input.hideSelectionGuard);
	let n = e.domSelectionRange(), r = n.anchorNode, i = n.anchorOffset;
	t.addEventListener("selectionchange", e.input.hideSelectionGuard = () => {
		(n.anchorNode != r || n.anchorOffset != i) && (t.removeEventListener("selectionchange", e.input.hideSelectionGuard), setTimeout(() => {
			(!Gs(e) || e.state.selection.visible) && e.dom.classList.remove("ProseMirror-hideselection");
		}, 20));
	});
}
function Qs(e) {
	let t = e.domSelection();
	if (!t) return;
	let n = e.cursorWrapper.dom, r = n.nodeName == "IMG";
	r ? t.collapse(n.parentNode, Qa(n) + 1) : t.collapse(n, 0), !r && !e.state.selection.visible && Co && wo <= 11 && (n.disabled = !0, n.disabled = !1);
}
function $s(e, t) {
	if (t instanceof R) {
		let n = e.docView.descAt(t.from);
		n != e.lastSelectedViewDesc && (ec(e), n && n.selectNode(), e.lastSelectedViewDesc = n);
	} else ec(e);
}
function ec(e) {
	e.lastSelectedViewDesc &&= (e.lastSelectedViewDesc.parent && e.lastSelectedViewDesc.deselectNode(), void 0);
}
function tc(e, t, n, r) {
	return e.someProp("createSelectionBetween", (r) => r(e, t, n)) || L.between(t, n, r);
}
function nc(e) {
	return e.editable && !e.hasFocus() ? !1 : rc(e);
}
function rc(e) {
	let t = e.domSelectionRange();
	if (!t.anchorNode) return !1;
	try {
		return so(e.dom, t.anchorNode) && (e.editable || so(e.dom, t.focusNode));
	} catch {
		return !1;
	}
}
function ic(e) {
	let t = e.docView.domFromPos(e.state.selection.anchor, 0), n = e.domSelectionRange();
	return ro(t.node, t.offset, n.anchorNode, n.anchorOffset);
}
function ac(e, t) {
	let { $anchor: n, $head: r } = e.selection, i = t > 0 ? n.max(r) : n.min(r), a = i.parent.inlineContent ? i.depth ? e.doc.resolve(t > 0 ? i.after() : i.before()) : null : i;
	return a && I.findFrom(a, t);
}
function oc(e, t) {
	return e.dispatch(e.state.tr.setSelection(t).scrollIntoView()), !0;
}
function sc(e, t, n) {
	let r = e.state.selection;
	if (r instanceof L) {
		if (n.indexOf("s") > -1) {
			let { $head: n } = r, i = n.textOffset ? null : t < 0 ? n.nodeBefore : n.nodeAfter;
			if (!i || i.isText || !i.isLeaf) return !1;
			let a = e.state.doc.resolve(n.pos + i.nodeSize * (t < 0 ? -1 : 1));
			return oc(e, new L(r.$anchor, a));
		}
		if (!r.empty) return !1;
		if (e.endOfTextblock(t > 0 ? "forward" : "backward")) {
			let n = ac(e.state, t);
			return n && n instanceof R ? oc(e, n) : !1;
		}
		if (!(jo && n.indexOf("m") > -1)) {
			let n = r.$head, i = n.textOffset ? null : t < 0 ? n.nodeBefore : n.nodeAfter, a;
			if (!i || i.isText) return !1;
			let o = t < 0 ? n.pos - i.nodeSize : n.pos;
			return i.isAtom || (a = e.docView.descAt(o)) && !a.contentDOM ? R.isSelectable(i) ? oc(e, new R(t < 0 ? e.state.doc.resolve(n.pos - i.nodeSize) : n)) : oc(e, new L(e.state.doc.resolve(t < 0 ? o : o + i.nodeSize))) : !1;
		}
	} else if (r instanceof R && r.node.isInline) return oc(e, new L(t > 0 ? r.$to : r.$from));
	else {
		let n = ac(e.state, t);
		return n ? oc(e, n) : !1;
	}
}
function cc(e, t) {
	let n = e.pmViewDesc;
	return n ? n.size == 0 && (t < 0 || e.nextSibling || e.nodeName != "BR") : V(e) && e.contentEditable == "false";
}
function lc(e, t) {
	return t < 0 ? uc(e) : dc(e);
}
function uc(e) {
	let t = e.domSelectionRange(), n = t.focusNode, r = t.focusOffset;
	if (!n) return;
	let i, a, o = !1;
	for (To && V(n) && r < oo(n) && cc(n.childNodes[r], -1) && (o = !0);;) if (r > 0) {
		if (!V(n)) break;
		let e = n.childNodes[r - 1];
		if (cc(e, -1)) i = n, a = --r;
		else if (H(e)) n = e, r = n.nodeValue.length;
		else break;
	} else if (fc(n)) break;
	else {
		let t = n.previousSibling;
		for (; t && cc(t, -1);) i = n.parentNode, a = Qa(t), t = t.previousSibling;
		if (t) n = t, r = oo(n);
		else {
			if (n = n.parentNode, n == e.dom) break;
			r = 0;
		}
	}
	o ? hc(e, n, r) : i && hc(e, i, a);
}
function dc(e) {
	let t = e.domSelectionRange(), n = t.focusNode, r = t.focusOffset;
	if (!n) return;
	let i = oo(n), a, o;
	for (;;) if (r < i) {
		if (!V(n)) break;
		let e = n.childNodes[r];
		if (cc(e, 1)) a = n, o = ++r;
		else break;
	} else if (fc(n)) break;
	else {
		let t = n.nextSibling;
		for (; t && cc(t, 1);) a = t.parentNode, o = Qa(t) + 1, t = t.nextSibling;
		if (t) n = t, r = 0, i = oo(n);
		else {
			if (n = n.parentNode, n == e.dom) break;
			r = i = 0;
		}
	}
	a && hc(e, a, o);
}
function fc(e) {
	let t = e.pmViewDesc;
	return t && t.node && t.node.isBlock;
}
function pc(e, t) {
	for (; e && t == e.childNodes.length && !fo(e);) t = Qa(e) + 1, e = e.parentNode;
	for (; e && t < e.childNodes.length;) {
		let n = e.childNodes[t];
		if (H(n)) return n;
		if (V(n) && n.contentEditable == "false") break;
		e = n, t = 0;
	}
}
function mc(e, t) {
	for (; e && !t && !fo(e);) t = Qa(e), e = e.parentNode;
	for (; e && t;) {
		let n = e.childNodes[t - 1];
		if (H(n)) return n;
		if (V(n) && n.contentEditable == "false") break;
		e = n, t = e.childNodes.length;
	}
}
function hc(e, t, n) {
	if (!H(t)) {
		let e, r;
		(r = pc(t, n)) ? (t = r, n = 0) : (e = mc(t, n)) && (t = e, n = e.nodeValue.length);
	}
	let r = e.domSelection();
	if (!r) return;
	if (po(r)) {
		let e = document.createRange();
		e.setEnd(t, n), e.setStart(t, n), r.removeAllRanges(), r.addRange(e);
	} else r.extend && r.extend(t, n);
	e.domObserver.setCurSelection();
	let { state: i } = e;
	setTimeout(() => {
		e.state == i && Ks(e);
	}, 50);
}
function gc(e, t) {
	let n = e.state.doc.resolve(t);
	if (!(Do || Mo) && n.parent.inlineContent) {
		let r = e.coordsAtPos(t);
		if (t > n.start()) {
			let n = e.coordsAtPos(t - 1), i = (n.top + n.bottom) / 2;
			if (i > r.top && i < r.bottom && Math.abs(n.left - r.left) > 1) return n.left < r.left ? "ltr" : "rtl";
		}
		if (t < n.end()) {
			let n = e.coordsAtPos(t + 1), i = (n.top + n.bottom) / 2;
			if (i > r.top && i < r.bottom && Math.abs(n.left - r.left) > 1) return n.left > r.left ? "ltr" : "rtl";
		}
	}
	return getComputedStyle(e.dom).direction == "rtl" ? "rtl" : "ltr";
}
function _c(e, t, n) {
	let r = e.state.selection;
	if (r instanceof L && !r.empty || n.indexOf("s") > -1 || jo && n.indexOf("m") > -1) return !1;
	let { $from: i, $to: a } = r;
	if (!i.parent.inlineContent || e.endOfTextblock(t < 0 ? "up" : "down")) {
		let n = ac(e.state, t);
		if (n && n instanceof R) return oc(e, n);
	}
	if (!i.parent.inlineContent) {
		let n = t < 0 ? i : a, o = r instanceof Ki ? I.near(n, t) : I.findFrom(n, t);
		return o ? oc(e, o) : !1;
	}
	return !1;
}
function vc(e, t) {
	if (!(e.state.selection instanceof L)) return !0;
	let { $head: n, $anchor: r, empty: i } = e.state.selection;
	if (!n.sameParent(r)) return !0;
	if (!i) return !1;
	if (e.endOfTextblock(t > 0 ? "forward" : "backward")) return !0;
	let a = !n.textOffset && (t < 0 ? n.nodeBefore : n.nodeAfter);
	if (a && !a.isText) {
		let r = e.state.tr;
		return t < 0 ? r.delete(n.pos - a.nodeSize, n.pos) : r.delete(n.pos, n.pos + a.nodeSize), e.dispatch(r), !0;
	}
	return !1;
}
function yc(e, t, n) {
	e.domObserver.stop(), t.contentEditable = n, e.domObserver.start();
}
function bc(e) {
	if (!ko || e.state.selection.$head.parentOffset > 0) return !1;
	let { focusNode: t, focusOffset: n } = e.domSelectionRange();
	if (t && V(t) && n == 0 && t.firstChild && V(t.firstChild) && t.firstChild.contentEditable == "false") {
		let n = t.firstChild;
		yc(e, n, "true"), setTimeout(() => yc(e, n, "false"), 20);
	}
	return !1;
}
function xc(e) {
	let t = "";
	return e.ctrlKey && (t += "c"), e.metaKey && (t += "m"), e.altKey && (t += "a"), e.shiftKey && (t += "s"), t;
}
function Sc(e, t) {
	let n = t.keyCode, r = xc(t);
	if (n == 8 || jo && n == 72 && r == "c") return vc(e, -1) || lc(e, -1);
	if (n == 46 && !t.shiftKey || jo && n == 68 && r == "c") return vc(e, 1) || lc(e, 1);
	if (n == 13 || n == 27) return !0;
	if (n == 37 || jo && n == 66 && r == "c") {
		let t = n == 37 ? gc(e, e.state.selection.from) == "ltr" ? -1 : 1 : -1;
		return sc(e, t, r) || lc(e, t);
	}
	if (n == 39 || jo && n == 70 && r == "c") {
		let t = n == 39 ? gc(e, e.state.selection.from) == "ltr" ? 1 : -1 : 1;
		return sc(e, t, r) || lc(e, t);
	}
	return n == 38 || jo && n == 80 && r == "c" ? _c(e, -1, r) || lc(e, -1) : n == 40 || jo && n == 78 && r == "c" ? bc(e) || _c(e, 1, r) || lc(e, 1) : !(r != (jo ? "m" : "c") || n != 66 && n != 73 && n != 89 && n != 90);
}
function Cc(e, t) {
	e.someProp("transformCopied", (n) => {
		t = n(t, e);
	});
	let n = [], { content: r, openStart: i, openEnd: a } = t;
	for (; i > 1 && a > 1 && r.childCount == 1 && r.firstChild.childCount == 1;) {
		i--, a--;
		let e = r.firstChild;
		n.push(e.type.name, e.attrs == e.type.defaultAttrs ? null : e.attrs), r = e.content;
	}
	let o = e.someProp("clipboardSerializer") || vr.fromSchema(e.state.schema), s = Nc(), c = s.createElement("div");
	c.appendChild(o.serializeFragment(r, { document: s }));
	let l = c.firstChild, u, d = 0;
	for (; l && V(l) && (u = Mc[l.nodeName.toLowerCase()]);) {
		for (let e = u.length - 1; e >= 0; e--) {
			let t = s.createElement(u[e]);
			for (; c.firstChild;) t.appendChild(c.firstChild);
			c.appendChild(t), d++;
		}
		l = c.firstChild;
	}
	return l && V(l) && l.setAttribute("data-pm-slice", `${i} ${a}${d ? ` -${d}` : ""} ${JSON.stringify(n)}`), {
		dom: c,
		text: e.someProp("clipboardTextSerializer", (n) => n(t, e)) || t.content.textBetween(0, t.content.size, "\n\n"),
		slice: t
	};
}
function wc(e, t, n, r, i) {
	let a = i.parent.type.spec.code, o, s;
	if (!n && !t) return null;
	let c = !!t && (r || a || !n);
	if (c) {
		if (e.someProp("transformPastedText", (n) => {
			t = n(t, a || r, e);
		}), a) return s = new P(M.from(e.state.schema.text(t.replace(/\r\n?/g, "\n"))), 0, 0), e.someProp("transformPasted", (t) => {
			s = t(s, e, !0);
		}), s;
		let n = e.someProp("clipboardTextParser", (n) => n(t, i, r, e));
		if (n) s = n;
		else {
			let n = i.marks(), { schema: r } = e.state, a = vr.fromSchema(r);
			o = document.createElement("div"), t.split(/(?:\r\n?|\n)+/).forEach((e) => {
				let t = o.appendChild(document.createElement("p"));
				e && t.appendChild(a.serializeNode(r.text(e, n)));
			});
		}
	} else e.someProp("transformPastedHTML", (t) => {
		n = t(n, e);
	}), o = Ic(n), Po && Lc(o);
	let l = o && o.querySelector("[data-pm-slice]"), u = l && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(l.getAttribute("data-pm-slice") || "");
	if (u && u[3]) for (let e = +u[3]; e > 0; e--) {
		let e = o.firstChild;
		for (; e && !V(e);) e = e.nextSibling;
		if (!e) break;
		o = e;
	}
	if (s ||= (e.someProp("clipboardParser") || e.someProp("domParser") || ir.fromSchema(e.state.schema)).parseSlice(o, {
		preserveWhitespace: !!(c || u),
		context: i,
		ruleFromNode(e) {
			return e.nodeName == "BR" && !e.nextSibling && e.parentNode && !Tc.test(e.parentNode.nodeName) ? { ignore: !0 } : null;
		}
	}), u) s = Rc(jc(s, +u[1], +u[2]), u[4]);
	else if (s = P.maxOpen(Ec(s.content, i), !0), s.openStart || s.openEnd) {
		let e = 0, t = 0;
		for (let t = s.content.firstChild; e < s.openStart && !t.type.spec.isolating; e++, t = t.firstChild);
		for (let e = s.content.lastChild; t < s.openEnd && !e.type.spec.isolating; t++, e = e.lastChild);
		s = jc(s, e, t);
	}
	return e.someProp("transformPasted", (t) => {
		s = t(s, e, c);
	}), s;
}
var Tc = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Ec(e, t) {
	if (e.childCount < 2) return e;
	for (let n = t.depth; n >= 0; n--) {
		let r = t.node(n).contentMatchAt(t.index(n)), i, a = [];
		if (e.forEach((e) => {
			if (!a) return;
			let t = r.findWrapping(e.type), n;
			if (!t) return a = null;
			if (n = a.length && i.length && Oc(t, i, e, a[a.length - 1], 0)) a[a.length - 1] = n;
			else {
				a.length && (a[a.length - 1] = kc(a[a.length - 1], i.length));
				let n = Dc(e, t);
				a.push(n), r = r.matchType(n.type), i = t;
			}
		}), a) return M.from(a);
	}
	return e;
}
function Dc(e, t, n = 0) {
	for (let r = t.length - 1; r >= n; r--) e = t[r].create(null, M.from(e));
	return e;
}
function Oc(e, t, n, r, i) {
	if (i < e.length && i < t.length && e[i] == t[i]) {
		let a = Oc(e, t, n, r.lastChild, i + 1);
		if (a) return r.copy(r.content.replaceChild(r.childCount - 1, a));
		if (r.contentMatchAt(r.childCount).matchType(i == e.length - 1 ? n.type : e[i + 1])) return r.copy(r.content.append(M.from(Dc(n, e, i + 1))));
	}
}
function kc(e, t) {
	if (t == 0) return e;
	let n = e.content.replaceChild(e.childCount - 1, kc(e.lastChild, t - 1)), r = e.contentMatchAt(e.childCount).fillBefore(M.empty, !0);
	return e.copy(n.append(r));
}
function Ac(e, t, n, r, i, a) {
	let o = t < 0 ? e.firstChild : e.lastChild, s = o.content;
	return e.childCount > 1 && (a = 0), i < r - 1 && (s = Ac(s, t, n, r, i + 1, a)), i >= n && (s = t < 0 ? o.contentMatchAt(0).fillBefore(s, a <= i).append(s) : s.append(o.contentMatchAt(o.childCount).fillBefore(M.empty, !0))), e.replaceChild(t < 0 ? 0 : e.childCount - 1, o.copy(s));
}
function jc(e, t, n) {
	return t < e.openStart && (e = new P(Ac(e.content, -1, t, e.openStart, 0, e.openEnd), t, e.openEnd)), n < e.openEnd && (e = new P(Ac(e.content, 1, n, e.openEnd, 0, 0), e.openStart, n)), e;
}
var Mc = {
	thead: ["table"],
	tbody: ["table"],
	tfoot: ["table"],
	caption: ["table"],
	colgroup: ["table"],
	col: ["table", "colgroup"],
	tr: ["table", "tbody"],
	td: [
		"table",
		"tbody",
		"tr"
	],
	th: [
		"table",
		"tbody",
		"tr"
	]
};
function Nc() {
	return document.implementation.createHTMLDocument("title");
}
var Pc = null;
function Fc(e) {
	let t = window.trustedTypes;
	if (!t) return e;
	if (!Pc) {
		if (Pc = t.defaultPolicy) try {
			return Pc.createHTML(e);
		} catch {}
		Pc = t.createPolicy("ProseMirrorClipboard", { createHTML: (e) => e });
	}
	return Pc.createHTML(e);
}
function Ic(e) {
	let t = /^(\s*<meta [^>]*>)*/.exec(e);
	t && (e = e.slice(t[0].length));
	let n = Nc(), r = n.body, i = /<([a-z][^>\s]+)/i.exec(e), a;
	if ((a = i && Mc[i[1].toLowerCase()]) && (e = a.map((e) => "<" + e + ">").join("") + e + a.map((e) => "</" + e + ">").reverse().join("")), r.innerHTML = Fc(e), a) for (let e = 0; e < a.length; e++) r = r.querySelector(a[e]) || r;
	for (let e = 0; e < n.styleSheets.length; e++) {
		let t = n.styleSheets[e];
		for (let e = 0; e < t.rules.length; e++) {
			let n = t.rules[e];
			if (n instanceof CSSStyleRule) {
				let e = r.querySelectorAll(n.selectorText);
				for (let t = 0; t < e.length; t++) e[t].style.cssText += n.style.cssText;
			}
		}
	}
	return r;
}
function Lc(e) {
	let t = e.querySelectorAll(Do ? "span:not([class]):not([style])" : "span.Apple-converted-space");
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		r.childNodes.length == 1 && r.textContent == "\xA0" && r.parentNode && r.parentNode.replaceChild(e.ownerDocument.createTextNode(" "), r);
	}
}
function Rc(e, t) {
	if (!e.size) return e;
	let n = e.content.firstChild.type.schema, r;
	try {
		r = JSON.parse(t);
	} catch {
		return e;
	}
	let { content: i, openStart: a, openEnd: o } = e;
	for (let e = r.length - 2; e >= 0; e -= 2) {
		let t = n.nodes[r[e]];
		if (!t || t.hasRequiredAttrs()) break;
		try {
			i = M.from(t.create(r[e + 1], i));
		} catch {
			break;
		}
		a++, o++;
	}
	return new P(i, a, o);
}
var zc = {}, Bc = {}, Vc = {
	touchstart: !0,
	touchmove: !0
}, Hc = class {
	constructor() {
		this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastClick = {
			time: 0,
			x: 0,
			y: 0,
			type: "",
			button: 0
		}, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = Object.create(null), this.hideSelectionGuard = null;
	}
};
function Uc(e) {
	for (let t in zc) {
		let n = zc[t];
		e.dom.addEventListener(t, e.input.eventHandlers[t] = (t) => {
			Jc(e, t) && !qc(e, t) && (e.editable || !(t.type in Bc)) && n(e, t);
		}, Vc[t] ? { passive: !0 } : void 0);
	}
	ko && e.dom.addEventListener("input", () => null), Kc(e);
}
function Wc(e, t) {
	e.input.lastSelectionOrigin = t, e.input.lastSelectionTime = Date.now();
}
function Gc(e) {
	e.input.mouseDown && e.input.mouseDown.done(), e.domObserver.stop();
	for (let t in e.input.eventHandlers) e.dom.removeEventListener(t, e.input.eventHandlers[t]);
	clearTimeout(e.input.composingTimeout), clearTimeout(e.input.lastIOSEnterFallbackTimeout);
}
function Kc(e) {
	e.someProp("handleDOMEvents", (t) => {
		for (let n in t) e.input.eventHandlers[n] || e.dom.addEventListener(n, e.input.eventHandlers[n] = (t) => qc(e, t));
	});
}
function qc(e, t) {
	return e.someProp("handleDOMEvents", (n) => {
		let r = n[t.type];
		return r ? r(e, t) || t.defaultPrevented : !1;
	});
}
function Jc(e, t) {
	if (!t.bubbles) return !0;
	if (t.defaultPrevented) return !1;
	for (let n = t.target; n != e.dom; n = n.parentNode) if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(t)) return !1;
	return !0;
}
function Yc(e, t) {
	!qc(e, t) && zc[t.type] && (e.editable || !(t.type in Bc)) && zc[t.type](e, t);
}
Bc.keydown = (e, t) => {
	let n = t;
	if (e.input.shiftKey = n.keyCode == 16 || n.shiftKey, !fl(e) && (e.input.lastKeyCode = n.keyCode, e.input.lastKeyCodeTime = Date.now(), !(No && Do && n.keyCode == 13))) {
		if (n.keyCode != 229 && e.domObserver.forceFlush(), Ao && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey) {
			let t = Date.now();
			e.input.lastIOSEnter = t, e.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
				e.input.lastIOSEnter == t && (e.someProp("handleKeyDown", (t) => t(e, mo(13, "Enter"))), e.input.lastIOSEnter = 0);
			}, 200);
		} else e.someProp("handleKeyDown", (t) => t(e, n)) || Sc(e, n) ? n.preventDefault() : Wc(e, "key");
	}
}, Bc.keyup = (e, t) => {
	t.keyCode == 16 && (e.input.shiftKey = !1);
}, Bc.keypress = (e, t) => {
	let n = t;
	if (fl(e) || !n.charCode || n.ctrlKey && !n.altKey || jo && n.metaKey) return;
	if (e.someProp("handleKeyPress", (t) => t(e, n))) {
		n.preventDefault();
		return;
	}
	let r = e.state.selection;
	if (!(r instanceof L) || !r.$from.sameParent(r.$to)) {
		let t = String.fromCharCode(n.charCode), i = () => e.state.tr.insertText(t).scrollIntoView();
		!/[\r\n]/.test(t) && !e.someProp("handleTextInput", (n) => n(e, r.$from.pos, r.$to.pos, t, i)) && e.dispatch(i()), n.preventDefault();
	}
};
function Xc(e) {
	return {
		left: e.clientX,
		top: e.clientY
	};
}
function Zc(e, t) {
	let n = t.x - e.clientX, r = t.y - e.clientY;
	return n * n + r * r < 100;
}
function Qc(e, t, n, r, i) {
	if (r == -1) return !1;
	let a = e.state.doc.resolve(r);
	for (let r = a.depth + 1; r > 0; r--) if (e.someProp(t, (t) => r > a.depth ? t(e, n, a.nodeAfter, a.before(r), i, !0) : t(e, n, a.node(r), a.before(r), i, !1))) return !0;
	return !1;
}
function $c(e, t, n) {
	if (e.focused || e.focus(), e.state.selection.eq(t)) return;
	let r = e.state.tr.setSelection(t);
	r.setMeta("pointer", !0), e.dispatch(r);
}
function el(e, t) {
	if (t == -1) return !1;
	let n = e.state.doc.resolve(t), r = n.nodeAfter;
	return r && r.isAtom && R.isSelectable(r) ? ($c(e, new R(n)), !0) : !1;
}
function tl(e, t) {
	if (t == -1) return !1;
	let n = e.state.selection, r, i;
	n instanceof R && (r = n.node);
	let a = e.state.doc.resolve(t);
	for (let e = a.depth + 1; e > 0; e--) {
		let t = e > a.depth ? a.nodeAfter : a.node(e);
		if (R.isSelectable(t)) {
			i = r && n.$from.depth > 0 && e >= n.$from.depth && a.before(n.$from.depth + 1) == n.$from.pos ? a.before(n.$from.depth) : a.before(e);
			break;
		}
	}
	return i != null && ($c(e, R.create(e.state.doc, i)), !0);
}
function nl(e, t, n, r, i) {
	return Qc(e, "handleClickOn", t, n, r) || e.someProp("handleClick", (n) => n(e, t, r)) || (i ? tl(e, n) : el(e, n));
}
function rl(e, t, n, r) {
	return Qc(e, "handleDoubleClickOn", t, n, r) || e.someProp("handleDoubleClick", (n) => n(e, t, r));
}
function il(e, t, n, r) {
	return Qc(e, "handleTripleClickOn", t, n, r) || e.someProp("handleTripleClick", (n) => n(e, t, r)) || al(e, n, r);
}
function al(e, t, n) {
	if (n.button != 0) return !1;
	let r = ol(e, t, !0), i = e.state.doc;
	return r ? ($c(e, r), r instanceof L && i.eq(e.state.doc) && (e.input.mouseDown = new dl(e, r)), !0) : !1;
}
function ol(e, t, n) {
	let r = e.state.doc;
	if (t == -1) return r.inlineContent ? L.create(r, 0, r.content.size) : null;
	let i = r.resolve(t);
	for (let e = i.depth + 1; e > 0; e--) {
		let t = e > i.depth ? i.nodeAfter : i.node(e), a = i.before(e);
		if (t.inlineContent) return L.create(r, a + 1, a + 1 + t.content.size);
		if (n && R.isSelectable(t)) return R.create(r, a);
	}
	return null;
}
function sl(e) {
	return vl(e);
}
var cl = jo ? "metaKey" : "ctrlKey";
zc.mousedown = (e, t) => {
	let n = t;
	e.input.shiftKey = n.shiftKey;
	let r = sl(e), i = Date.now(), a = "singleClick";
	i - e.input.lastClick.time < 500 && Zc(n, e.input.lastClick) && !n[cl] && e.input.lastClick.button == n.button && (e.input.lastClick.type == "singleClick" ? a = "doubleClick" : e.input.lastClick.type == "doubleClick" && (a = "tripleClick")), e.input.lastClick = {
		time: i,
		x: n.clientX,
		y: n.clientY,
		type: a,
		button: n.button
	}, e.input.mouseDown && e.input.mouseDown.done();
	let o = e.posAtCoords(Xc(n));
	o && (a == "singleClick" ? e.input.mouseDown = new ul(e, o, n, !!r) : (a == "doubleClick" ? rl : il)(e, o.pos, o.inside, n) ? n.preventDefault() : Wc(e, "pointer"));
};
var ll = class {
	constructor(e) {
		this.view = e, this.mightDrag = null, e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this));
	}
	up(e) {
		this.done();
	}
	move(e) {
		e.buttons == 0 && this.done();
	}
	done() {
		this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null);
	}
	delaySelUpdate() {
		return !1;
	}
}, ul = class extends ll {
	constructor(e, t, n, r) {
		super(e), this.pos = t, this.event = n, this.flushed = r, this.delayedSelectionSync = !1, this.startDoc = e.state.doc, this.selectNode = !!n[cl], this.allowDefault = n.shiftKey;
		let i, a;
		if (t.inside > -1) i = e.state.doc.nodeAt(t.inside), a = t.inside;
		else {
			let n = e.state.doc.resolve(t.pos);
			i = n.parent, a = n.depth ? n.before() : 0;
		}
		let o = r ? null : n.target, s = o ? e.docView.nearestDesc(o, !0) : null;
		this.target = s && V(s.nodeDOM) ? s.nodeDOM : null;
		let { selection: c } = e.state;
		n.button == 0 && (i.type.spec.draggable && i.type.spec.selectable !== !1 || c instanceof R && c.from <= a && c.to > a) && (this.mightDrag = {
			node: i,
			pos: a,
			addAttr: !(!this.target || this.target.draggable),
			setUneditable: !!(this.target && To && !this.target.hasAttribute("contentEditable"))
		}), this.target && this.mightDrag && (this.mightDrag.addAttr || this.mightDrag.setUneditable) && (this.view.domObserver.stop(), this.mightDrag.addAttr && (this.target.draggable = !0), this.mightDrag.setUneditable && setTimeout(() => {
			this.view.input.mouseDown == this && this.target.setAttribute("contentEditable", "false");
		}, 20), this.view.domObserver.start()), Wc(e, "pointer");
	}
	done() {
		super.done(), this.mightDrag && this.target && (this.view.domObserver.stop(), this.mightDrag.addAttr && this.target.removeAttribute("draggable"), this.mightDrag.setUneditable && this.target.removeAttribute("contentEditable"), this.view.domObserver.start()), this.delayedSelectionSync && setTimeout(() => {
			this.view.isDestroyed || Ks(this.view);
		});
	}
	up(e) {
		if (this.done(), !this.view.dom.contains(e.target)) return;
		let t = this.pos;
		this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Xc(e))), this.updateAllowDefault(e), this.allowDefault || !t ? Wc(this.view, "pointer") : nl(this.view, t.pos, t.inside, e, this.selectNode) ? e.preventDefault() : e.button == 0 && (this.flushed || ko && this.mightDrag && !this.mightDrag.node.isAtom || Do && !this.view.state.selection.visible && Math.min(Math.abs(t.pos - this.view.state.selection.from), Math.abs(t.pos - this.view.state.selection.to)) <= 2) ? ($c(this.view, I.near(this.view.state.doc.resolve(t.pos))), e.preventDefault()) : Wc(this.view, "pointer");
	}
	move(e) {
		this.updateAllowDefault(e), Wc(this.view, "pointer"), super.move(e);
	}
	updateAllowDefault(e) {
		!this.allowDefault && (Math.abs(this.event.x - e.clientX) > 4 || Math.abs(this.event.y - e.clientY) > 4) && (this.allowDefault = !0);
	}
	delaySelUpdate() {
		return this.allowDefault ? (this.delayedSelectionSync = !0, !0) : !1;
	}
}, dl = class extends ll {
	constructor(e, t) {
		super(e), this.startSelection = t, this.startDoc = e.state.doc;
	}
	move(e) {
		if (e.buttons == 0 || this.view.isDestroyed || !this.view.state.doc.eq(this.startDoc)) {
			this.done();
			return;
		}
		e.preventDefault(), Wc(this.view, "pointer");
		let t = this.view.posAtCoords(Xc(e)), n = t && ol(this.view, t.inside, !1);
		if (!n) return;
		let { doc: r } = this.view.state, i = this.startSelection, [a, o] = n.from < i.from ? [i.to, n.from] : [i.from, n.to];
		$c(this.view, L.create(r, a, o));
	}
};
zc.touchstart = (e) => {
	e.input.lastTouch = Date.now(), sl(e), Wc(e, "pointer");
}, zc.touchmove = (e) => {
	e.input.lastTouch = Date.now(), Wc(e, "pointer");
}, zc.contextmenu = (e) => sl(e);
function fl(e, t) {
	return e.composing ? !0 : ko && Math.abs(Date.now() - e.input.compositionEndedAt) < 500 ? (e.input.compositionEndedAt = -2e8, !0) : !1;
}
var pl = No ? 5e3 : -1;
Bc.compositionstart = Bc.compositionupdate = (e) => {
	if (!e.composing) {
		e.domObserver.flush();
		let { state: t } = e, n = t.selection.$to;
		if (t.selection instanceof L && t.selection.empty && (t.storedMarks || !n.textOffset && n.parentOffset && n.nodeBefore.marks.some((e) => e.type.spec.inclusive === !1) || Do && Mo && ml(e))) e.markCursor = e.state.storedMarks || n.marks(), vl(e, !0), e.markCursor = null;
		else if (vl(e, !t.selection.empty), To && t.selection.empty && n.parentOffset && !n.textOffset && n.nodeBefore.marks.length) {
			let t = e.domSelectionRange();
			for (let n = t.focusNode, r = t.focusOffset; n && V(n) && r != 0;) {
				let t = r < 0 ? n.lastChild : n.childNodes[r - 1];
				if (!t) break;
				if (H(t)) {
					let n = e.domSelection();
					n && n.collapse(t, t.nodeValue.length);
					break;
				}
				n = t, r = -1;
			}
		}
		e.input.composing = !0;
	}
	hl(e, pl);
};
function ml(e) {
	let { focusNode: t, focusOffset: n } = e.domSelectionRange();
	if (!t || !V(t) || n >= t.childNodes.length) return !1;
	let r = t.childNodes[n];
	return V(r) && r.contentEditable == "false";
}
Bc.compositionend = (e, t) => {
	e.composing && (e.input.composing = !1, e.input.compositionEndedAt = Date.now(), e.input.compositionPendingChanges = e.domObserver.pendingRecords().length ? e.input.compositionID : 0, e.input.compositionNode = null, e.input.badSafariComposition ? e.domObserver.forceFlush() : e.input.compositionPendingChanges && Promise.resolve().then(() => e.domObserver.flush()), e.input.compositionID++, hl(e, 20));
};
function hl(e, t) {
	clearTimeout(e.input.composingTimeout), t > -1 && (e.input.composingTimeout = setTimeout(() => vl(e), t));
}
function gl(e) {
	for (e.composing && (e.input.composing = !1, e.input.compositionEndedAt = Date.now()); e.input.compositionNodes.length > 0;) e.input.compositionNodes.pop().markParentsDirty();
}
function _l(e) {
	let t = e.domSelectionRange();
	if (!t.focusNode) return null;
	let n = co(t.focusNode, t.focusOffset), r = lo(t.focusNode, t.focusOffset);
	if (n && r && n != r) {
		let t = r.pmViewDesc, i = e.domObserver.lastChangedTextNode;
		if (n == i || r == i) return i;
		if (!t || !t.isText(r.nodeValue)) return r;
		if (e.input.compositionNode == r) {
			let e = n.pmViewDesc;
			if (e && e.isText(n.nodeValue)) return r;
		}
	}
	return n || r;
}
function vl(e, t = !1) {
	if (!(No && e.domObserver.flushingSoon >= 0)) {
		if (e.domObserver.forceFlush(), gl(e), t || e.docView && e.docView.dirty) {
			let n = Ws(e), r = e.state.selection;
			return n && !n.eq(r) ? e.dispatch(e.state.tr.setSelection(n)) : (e.markCursor || t) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? e.dispatch(e.state.tr.deleteSelection()) : e.updateState(e.state), !0;
		}
		return !1;
	}
}
function yl(e, t) {
	if (!e.dom.parentNode) return;
	let n = e.dom.parentNode.appendChild(document.createElement("div"));
	n.appendChild(t), n.style.cssText = "position: fixed; left: -10000px; top: 10px";
	let r = getSelection(), i = document.createRange();
	i.selectNodeContents(t), e.dom.blur(), r.removeAllRanges(), r.addRange(i), setTimeout(() => {
		n.parentNode && n.parentNode.removeChild(n), e.focus();
	}, 50);
}
var bl = Co && wo < 15 || Ao && Fo < 604;
zc.copy = Bc.cut = (e, t) => {
	let n = t, r = e.state.selection, i = n.type == "cut";
	if (r.empty) return;
	let a = bl ? null : n.clipboardData, { dom: o, text: s } = Cc(e, r.content());
	a ? (n.preventDefault(), a.clearData(), a.setData("text/html", o.innerHTML), a.setData("text/plain", s)) : yl(e, o), i && e.dispatch(e.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function xl(e) {
	return e.openStart == 0 && e.openEnd == 0 && e.content.childCount == 1 ? e.content.firstChild : null;
}
function Sl(e, t) {
	if (!e.dom.parentNode) return;
	let n = e.input.shiftKey || e.state.selection.$from.parent.type.spec.code, r = e.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
	n || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
	let i = e.input.shiftKey && e.input.lastKeyCode != 45;
	setTimeout(() => {
		e.focus(), r.parentNode && r.parentNode.removeChild(r), n ? Cl(e, r.value, null, i, t) : Cl(e, r.textContent, r.innerHTML, i, t);
	}, 50);
}
function Cl(e, t, n, r, i) {
	let a = wc(e, t, n, r, e.state.selection.$from);
	if (e.someProp("handlePaste", (t) => t(e, i, a || P.empty))) return !0;
	if (!a) return !1;
	let o = xl(a), s = o ? e.state.tr.replaceSelectionWith(o, r) : e.state.tr.replaceSelection(a);
	return e.dispatch(s.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function wl(e) {
	let t = e.getData("text/plain") || e.getData("Text");
	if (t) return t;
	let n = e.getData("text/uri-list");
	return n ? n.replace(/\r?\n/g, " ") : "";
}
Bc.paste = (e, t) => {
	let n = t;
	if (e.composing && !No) return;
	let r = bl ? null : n.clipboardData, i = e.input.shiftKey && e.input.lastKeyCode != 45;
	r && Cl(e, wl(r), r.getData("text/html"), i, n) ? n.preventDefault() : Sl(e, n);
};
var Tl = class {
	constructor(e, t, n) {
		this.slice = e, this.move = t, this.node = n;
	}
}, El = jo ? "altKey" : "ctrlKey";
function Dl(e, t) {
	let n;
	return e.someProp("dragCopies", (e) => {
		n ||= e(t);
	}), n == null ? !t[El] : !n;
}
zc.dragstart = (e, t) => {
	let n = t, r = e.input.mouseDown;
	if (r && r.done(), !n.dataTransfer) return;
	let i = e.state.selection, a = i.empty ? null : e.posAtCoords(Xc(n)), o;
	if (!(a && a.pos >= i.from && a.pos <= (i instanceof R ? i.to - 1 : i.to))) {
		if (r && r.mightDrag) o = R.create(e.state.doc, r.mightDrag.pos);
		else if (n.target && V(n.target)) {
			let t = e.docView.nearestDesc(n.target, !0);
			t && t.node.type.spec.draggable && t != e.docView && (o = R.create(e.state.doc, t.posBefore));
		}
	}
	let { dom: s, text: c, slice: l } = Cc(e, (o || e.state.selection).content());
	(!n.dataTransfer.files.length || !Do || Oo > 120) && n.dataTransfer.clearData(), n.dataTransfer.setData(bl ? "Text" : "text/html", s.innerHTML), n.dataTransfer.effectAllowed = "copyMove", bl || n.dataTransfer.setData("text/plain", c), e.dragging = new Tl(l, Dl(e, n), o);
}, zc.dragend = (e) => {
	let t = e.dragging;
	window.setTimeout(() => {
		e.dragging == t && (e.dragging = null);
	}, 50);
}, Bc.dragover = Bc.dragenter = (e, t) => t.preventDefault(), Bc.drop = (e, t) => {
	try {
		Ol(e, t, e.dragging);
	} finally {
		e.dragging = null;
	}
};
function Ol(e, t, n) {
	if (!t.dataTransfer) return;
	let r = e.posAtCoords(Xc(t));
	if (!r) return;
	let i = e.state.doc.resolve(r.pos), a = n && n.slice;
	a ? e.someProp("transformPasted", (t) => {
		a = t(a, e, !1);
	}) : a = wc(e, wl(t.dataTransfer), bl ? null : t.dataTransfer.getData("text/html"), !1, i);
	let o = !!(n && Dl(e, t));
	if (e.someProp("handleDrop", (n) => n(e, t, a || P.empty, o))) {
		t.preventDefault();
		return;
	}
	if (!a) return;
	t.preventDefault();
	let s = a ? yi(e.state.doc, i.pos, a) : i.pos;
	s ??= i.pos;
	let c = e.state.tr;
	if (o) {
		let { node: e } = n;
		e ? e.replace(c) : c.deleteSelection();
	}
	let l = c.mapping.map(s), u = a.openStart == 0 && a.openEnd == 0 && a.content.childCount == 1, d = c.doc;
	if (u ? c.replaceRangeWith(l, l, a.content.firstChild) : c.replaceRange(l, l, a), c.doc.eq(d)) return;
	let f = c.doc.resolve(l);
	if (u && R.isSelectable(a.content.firstChild) && f.nodeAfter && f.nodeAfter.sameMarkup(a.content.firstChild)) c.setSelection(new R(f));
	else {
		let t = c.mapping.map(s);
		c.mapping.maps[c.mapping.maps.length - 1].forEach((e, n, r, i) => t = i), c.setSelection(tc(e, f, c.doc.resolve(t)));
	}
	e.focus(), e.dispatch(c.setMeta("uiEvent", "drop"));
}
zc.focus = (e) => {
	e.input.lastFocus = Date.now(), e.focused || (e.domObserver.stop(), e.dom.classList.add("ProseMirror-focused"), e.domObserver.start(), e.focused = !0, setTimeout(() => {
		e.docView && e.hasFocus() && !e.domObserver.currentSelection.eq(e.domSelectionRange()) && Ks(e);
	}, 20));
}, zc.blur = (e, t) => {
	let n = t;
	e.focused &&= (e.domObserver.stop(), e.dom.classList.remove("ProseMirror-focused"), e.domObserver.start(), n.relatedTarget && e.dom.contains(n.relatedTarget) && e.domObserver.currentSelection.clear(), !1);
}, zc.beforeinput = (e, t) => {
	if (No && t.inputType == "deleteContentBackward") {
		e.domObserver.flushSoon();
		let { domChangeCount: t } = e.input;
		setTimeout(() => {
			if (e.input.domChangeCount != t || (e.dom.blur(), e.focus(), e.someProp("handleKeyDown", (t) => t(e, mo(8, "Backspace"))))) return;
			let { $cursor: n } = e.state.selection;
			n && n.pos > 0 && e.dispatch(e.state.tr.delete(n.pos - 1, n.pos).scrollIntoView());
		}, 50);
	}
};
for (let e in Bc) zc[e] = Bc[e];
function kl(e, t) {
	if (e == t) return !0;
	for (let n in e) if (e[n] !== t[n]) return !1;
	for (let n in t) if (!(n in e)) return !1;
	return !0;
}
var Al = class e {
	constructor(e, t) {
		this.toDOM = e, this.spec = t || Fl, this.side = this.spec.side || 0;
	}
	map(e, t, n, r) {
		let { pos: i, deleted: a } = e.mapResult(t.from + r, this.side < 0 ? -1 : 1);
		return a ? null : new Nl(i - n, i - n, this);
	}
	valid() {
		return !0;
	}
	eq(t) {
		return this == t || t instanceof e && (this.spec.key && this.spec.key == t.spec.key || this.toDOM == t.toDOM && kl(this.spec, t.spec));
	}
	destroy(e) {
		this.spec.destroy && this.spec.destroy(e);
	}
}, jl = class e {
	constructor(e, t) {
		this.attrs = e, this.spec = t || Fl;
	}
	map(e, t, n, r) {
		let i = e.map(t.from + r, this.spec.inclusiveStart ? -1 : 1) - n, a = e.map(t.to + r, this.spec.inclusiveEnd ? 1 : -1) - n;
		return i >= a ? null : new Nl(i, a, this);
	}
	valid(e, t) {
		return t.from < t.to;
	}
	eq(t) {
		return this == t || t instanceof e && kl(this.attrs, t.attrs) && kl(this.spec, t.spec);
	}
	static is(t) {
		return t.type instanceof e;
	}
	destroy() {}
}, Ml = class e {
	constructor(e, t) {
		this.attrs = e, this.spec = t || Fl;
	}
	map(e, t, n, r) {
		let i = e.mapResult(t.from + r, 1);
		if (i.deleted) return null;
		let a = e.mapResult(t.to + r, -1);
		return a.deleted || a.pos <= i.pos ? null : new Nl(i.pos - n, a.pos - n, this);
	}
	valid(e, t) {
		let { index: n, offset: r } = e.content.findIndex(t.from), i;
		return r == t.from && !(i = e.child(n)).isText && r + i.nodeSize == t.to;
	}
	eq(t) {
		return this == t || t instanceof e && kl(this.attrs, t.attrs) && kl(this.spec, t.spec);
	}
	destroy() {}
}, Nl = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.type = n;
	}
	copy(t, n) {
		return new e(t, n, this.type);
	}
	eq(e, t = 0) {
		return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
	}
	map(e, t, n) {
		return this.type.map(e, this, t, n);
	}
	static widget(t, n, r) {
		return new e(t, t, new Al(n, r));
	}
	static inline(t, n, r, i) {
		return new e(t, n, new jl(r, i));
	}
	static node(t, n, r, i) {
		return new e(t, n, new Ml(r, i));
	}
	get spec() {
		return this.type.spec;
	}
	get inline() {
		return this.type instanceof jl;
	}
	get widget() {
		return this.type instanceof Al;
	}
}, Pl = [], Fl = {}, U = class e {
	constructor(e, t) {
		this.local = e.length ? e : Pl, this.children = t.length ? t : Pl;
	}
	static create(e, t) {
		return t.length ? Ul(t, e, 0, Fl) : Il;
	}
	find(e, t, n) {
		let r = [];
		return this.findInner(e ?? 0, t ?? 1e9, r, 0, n), r;
	}
	findInner(e, t, n, r, i) {
		for (let a = 0; a < this.local.length; a++) {
			let o = this.local[a];
			o.from <= t && o.to >= e && (!i || i(o.spec)) && n.push(o.copy(o.from + r, o.to + r));
		}
		for (let a = 0; a < this.children.length; a += 3) if (this.children[a] < t && this.children[a + 1] > e) {
			let o = this.children[a] + 1;
			this.children[a + 2].findInner(e - o, t - o, n, r + o, i);
		}
	}
	map(e, t, n) {
		return this == Il || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, n || Fl);
	}
	mapInner(t, n, r, i, a) {
		let o;
		for (let e = 0; e < this.local.length; e++) {
			let s = this.local[e].map(t, r, i);
			s && s.type.valid(n, s) ? (o ||= []).push(s) : a.onRemove && a.onRemove(this.local[e].spec);
		}
		return this.children.length ? Rl(this.children, o || [], t, n, r, i, a) : o ? new e(o.sort(Wl), Pl) : Il;
	}
	add(t, n) {
		return n.length ? this == Il ? e.create(t, n) : this.addInner(t, n, 0) : this;
	}
	addInner(t, n, r) {
		let i, a = 0;
		t.forEach((e, t) => {
			let o = t + r, s;
			if (s = Vl(n, e, o)) {
				for (i ||= this.children.slice(); a < i.length && i[a] < t;) a += 3;
				i[a] == t ? i[a + 2] = i[a + 2].addInner(e, s, o + 1) : i.splice(a, 0, t, t + e.nodeSize, Ul(s, e, o + 1, Fl)), a += 3;
			}
		});
		let o = zl(a ? Hl(n) : n, -r);
		for (let e = 0; e < o.length; e++) o[e].type.valid(t, o[e]) || o.splice(e--, 1);
		return new e(o.length ? this.local.concat(o).sort(Wl) : this.local, i || this.children);
	}
	remove(e) {
		return e.length == 0 || this == Il ? this : this.removeInner(e, 0);
	}
	removeInner(t, n) {
		let r = this.children, i = this.local;
		for (let e = 0; e < r.length; e += 3) {
			let i, a = r[e] + n, o = r[e + 1] + n;
			for (let e = 0, n; e < t.length; e++) (n = t[e]) && n.from > a && n.to < o && (t[e] = null, (i ||= []).push(n));
			if (!i) continue;
			r == this.children && (r = this.children.slice());
			let s = r[e + 2].removeInner(i, a + 1);
			s == Il ? (r.splice(e, 3), e -= 3) : r[e + 2] = s;
		}
		if (i.length) {
			for (let e = 0, r; e < t.length; e++) if (r = t[e]) for (let e = 0; e < i.length; e++) i[e].eq(r, n) && (i == this.local && (i = this.local.slice()), i.splice(e--, 1));
		}
		return r == this.children && i == this.local ? this : i.length || r.length ? new e(i, r) : Il;
	}
	forChild(t, n) {
		if (this == Il) return this;
		if (n.isLeaf) return e.empty;
		let r, i;
		for (let e = 0; e < this.children.length; e += 3) if (this.children[e] >= t) {
			this.children[e] == t && (r = this.children[e + 2]);
			break;
		}
		let a = t + 1, o = a + n.content.size;
		for (let e = 0; e < this.local.length; e++) {
			let t = this.local[e];
			if (t.from < o && t.to > a && t.type instanceof jl) {
				let e = Math.max(a, t.from) - a, n = Math.min(o, t.to) - a;
				e < n && (i ||= []).push(t.copy(e, n));
			}
		}
		if (i) {
			let t = new e(i.sort(Wl), Pl);
			return r ? new Ll([t, r]) : t;
		}
		return r || Il;
	}
	eq(t) {
		if (this == t) return !0;
		if (!(t instanceof e) || this.local.length != t.local.length || this.children.length != t.children.length) return !1;
		for (let e = 0; e < this.local.length; e++) if (!this.local[e].eq(t.local[e])) return !1;
		for (let e = 0; e < this.children.length; e += 3) if (this.children[e] != t.children[e] || this.children[e + 1] != t.children[e + 1] || !this.children[e + 2].eq(t.children[e + 2])) return !1;
		return !0;
	}
	locals(e) {
		return Gl(this.localsInner(e));
	}
	localsInner(e) {
		if (this == Il) return Pl;
		if (e.inlineContent || !this.local.some(jl.is)) return this.local;
		let t = [];
		for (let e = 0; e < this.local.length; e++) this.local[e].type instanceof jl || t.push(this.local[e]);
		return t;
	}
	forEachSet(e) {
		e(this);
	}
};
U.empty = new U([], []), U.removeOverlap = Gl;
var Il = U.empty, Ll = class e {
	constructor(e) {
		this.members = e;
	}
	map(t, n) {
		let r = this.members.map((e) => e.map(t, n, Fl));
		return e.from(r);
	}
	forChild(t, n) {
		if (n.isLeaf) return U.empty;
		let r = [];
		for (let i = 0; i < this.members.length; i++) {
			let a = this.members[i].forChild(t, n);
			a != Il && (a instanceof e ? r = r.concat(a.members) : r.push(a));
		}
		return e.from(r);
	}
	eq(t) {
		if (!(t instanceof e) || t.members.length != this.members.length) return !1;
		for (let e = 0; e < this.members.length; e++) if (!this.members[e].eq(t.members[e])) return !1;
		return !0;
	}
	locals(e) {
		let t, n = !0;
		for (let r = 0; r < this.members.length; r++) {
			let i = this.members[r].localsInner(e);
			if (i.length) {
				if (!t) t = i;
				else {
					n &&= (t = t.slice(), !1);
					for (let e = 0; e < i.length; e++) t.push(i[e]);
				}
			}
		}
		return t ? Gl(n ? t : t.sort(Wl)) : Pl;
	}
	static from(t) {
		switch (t.length) {
			case 0: return Il;
			case 1: return t[0];
			default: return new e(t.every((e) => e instanceof U) ? t : t.reduce((e, t) => e.concat(t instanceof U ? t : t.members), []));
		}
	}
	forEachSet(e) {
		for (let t = 0; t < this.members.length; t++) this.members[t].forEachSet(e);
	}
};
function Rl(e, t, n, r, i, a, o) {
	let s = e.slice();
	for (let e = 0, t = a; e < n.maps.length; e++) {
		let r = 0;
		n.maps[e].forEach((e, n, i, a) => {
			let o = a - i - (n - e);
			for (let i = 0; i < s.length; i += 3) {
				let a = s[i + 1];
				if (a < 0 || e > a + t - r) continue;
				let c = s[i] + t - r;
				n >= c ? s[i + 1] = e <= c ? -2 : -1 : e >= t && o && (s[i] += o, s[i + 1] += o);
			}
			r += o;
		}), t = n.maps[e].map(t, -1);
	}
	let c = !1;
	for (let t = 0; t < s.length; t += 3) if (s[t + 1] < 0) {
		if (s[t + 1] == -2) {
			c = !0, s[t + 1] = -1;
			continue;
		}
		let l = n.map(e[t] + a), u = l - i;
		if (u < 0 || u >= r.content.size) {
			c = !0;
			continue;
		}
		let d = n.map(e[t + 1] + a, -1) - i, { index: f, offset: p } = r.content.findIndex(u), m = r.maybeChild(f);
		if (m && p == u && p + m.nodeSize == d) {
			let r = s[t + 2].mapInner(n, m, l + 1, e[t] + a + 1, o);
			r == Il ? (s[t + 1] = -2, c = !0) : (s[t] = u, s[t + 1] = d, s[t + 2] = r);
		} else c = !0;
	}
	if (c) {
		let c = Ul(Bl(s, e, t, n, i, a, o), r, 0, o);
		t = c.local;
		for (let e = 0; e < s.length; e += 3) s[e + 1] < 0 && (s.splice(e, 3), e -= 3);
		for (let e = 0, t = 0; e < c.children.length; e += 3) {
			let n = c.children[e];
			for (; t < s.length && s[t] < n;) t += 3;
			s.splice(t, 0, c.children[e], c.children[e + 1], c.children[e + 2]);
		}
	}
	return new U(t.sort(Wl), s);
}
function zl(e, t) {
	if (!t || !e.length) return e;
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		n.push(new Nl(i.from + t, i.to + t, i.type));
	}
	return n;
}
function Bl(e, t, n, r, i, a, o) {
	function s(e, t) {
		for (let a = 0; a < e.local.length; a++) {
			let s = e.local[a].map(r, i, t);
			s ? n.push(s) : o.onRemove && o.onRemove(e.local[a].spec);
		}
		for (let n = 0; n < e.children.length; n += 3) s(e.children[n + 2], e.children[n] + t + 1);
	}
	for (let n = 0; n < e.length; n += 3) e[n + 1] == -1 && s(e[n + 2], t[n] + a + 1);
	return n;
}
function Vl(e, t, n) {
	if (t.isLeaf) return null;
	let r = n + t.nodeSize, i = null;
	for (let t = 0, a; t < e.length; t++) (a = e[t]) && a.from > n && a.to < r && ((i ||= []).push(a), e[t] = null);
	return i;
}
function Hl(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) e[n] != null && t.push(e[n]);
	return t;
}
function Ul(e, t, n, r) {
	let i = [], a = !1;
	t.forEach((t, o) => {
		let s = Vl(e, t, o + n);
		if (s) {
			a = !0;
			let e = Ul(s, t, n + o + 1, r);
			e != Il && i.push(o, o + t.nodeSize, e);
		}
	});
	let o = zl(a ? Hl(e) : e, -n).sort(Wl);
	for (let e = 0; e < o.length; e++) o[e].type.valid(t, o[e]) || (r.onRemove && r.onRemove(o[e].spec), o.splice(e--, 1));
	return o.length || i.length ? new U(o, i) : Il;
}
function Wl(e, t) {
	return e.from - t.from || e.to - t.to;
}
function Gl(e) {
	let t = e;
	for (let n = 0; n < t.length - 1; n++) {
		let r = t[n];
		if (r.from != r.to) for (let i = n + 1; i < t.length; i++) {
			let a = t[i];
			if (a.from == r.from) a.to != r.to && (t == e && (t = e.slice()), t[i] = a.copy(a.from, r.to), Kl(t, i + 1, a.copy(r.to, a.to)));
			else {
				a.from < r.to && (t == e && (t = e.slice()), t[n] = r.copy(r.from, a.from), Kl(t, i, r.copy(a.from, r.to)));
				break;
			}
		}
	}
	return t;
}
function Kl(e, t, n) {
	for (; t < e.length && Wl(n, e[t]) > 0;) t++;
	e.splice(t, 0, n);
}
function ql(e) {
	let t = [];
	return e.someProp("decorations", (n) => {
		let r = n(e.state);
		r && r != Il && t.push(r);
	}), e.cursorWrapper && t.push(U.create(e.state.doc, [e.cursorWrapper.deco])), Ll.from(t);
}
var Jl = {
	childList: !0,
	characterData: !0,
	characterDataOldValue: !0,
	attributes: !0,
	attributeOldValue: !0,
	subtree: !0
}, Yl = Co && wo <= 11, Xl = class {
	constructor() {
		this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
	}
	set(e) {
		this.anchorNode = e.anchorNode, this.anchorOffset = e.anchorOffset, this.focusNode = e.focusNode, this.focusOffset = e.focusOffset;
	}
	clear() {
		this.anchorNode = this.focusNode = null;
	}
	eq(e) {
		return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
	}
}, Zl = class {
	constructor(e, t) {
		this.view = e, this.handleDOMChange = t, this.queue = [], this.flushingSoon = -1, this.observer = null, this.currentSelection = new Xl(), this.onCharData = null, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.observer = window.MutationObserver && new window.MutationObserver((t) => {
			for (let e = 0; e < t.length; e++) this.queue.push(t[e]);
			Co && wo <= 11 && t.some((e) => e.type == "childList" && e.removedNodes.length || e.type == "characterData" && e.oldValue.length > e.target.nodeValue.length) ? this.flushSoon() : ko && e.composing && t.some((e) => e.type == "childList" && e.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
		}), Yl && (this.onCharData = (e) => {
			this.queue.push({
				target: e.target,
				type: "characterData",
				oldValue: e.prevValue
			}), this.flushSoon();
		}), this.onSelectionChange = this.onSelectionChange.bind(this);
	}
	flushSoon() {
		this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
			this.flushingSoon = -1, this.flush();
		}, 20));
	}
	forceFlush() {
		this.flushingSoon > -1 && (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush());
	}
	start() {
		this.observer && (this.observer.takeRecords(), this.observer.observe(this.view.dom, Jl)), this.onCharData && this.view.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.connectSelection();
	}
	stop() {
		if (this.observer) {
			let e = this.observer.takeRecords();
			if (e.length) {
				for (let t = 0; t < e.length; t++) this.queue.push(e[t]);
				window.setTimeout(() => this.flush(), 20);
			}
			this.observer.disconnect();
		}
		this.onCharData && this.view.dom.removeEventListener("DOMCharacterDataModified", this.onCharData), this.disconnectSelection();
	}
	connectSelection() {
		this.view.dom.ownerDocument.addEventListener("selectionchange", this.onSelectionChange);
	}
	disconnectSelection() {
		this.view.dom.ownerDocument.removeEventListener("selectionchange", this.onSelectionChange);
	}
	suppressSelectionUpdates() {
		this.suppressingSelectionUpdates = !0, setTimeout(() => this.suppressingSelectionUpdates = !1, 50);
	}
	onSelectionChange() {
		if (nc(this.view)) {
			if (this.suppressingSelectionUpdates) return Ks(this.view);
			if (Co && wo <= 11 && !this.view.state.selection.empty) {
				let e = this.view.domSelectionRange();
				if (e.focusNode && ro(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)) return this.flushSoon();
			}
			this.flush();
		}
	}
	setCurSelection() {
		this.currentSelection.set(this.view.domSelectionRange());
	}
	ignoreSelectionChange(e) {
		if (!e.focusNode) return !0;
		let t = /* @__PURE__ */ new Set(), n;
		for (let n = e.focusNode; n; n = $a(n)) t.add(n);
		for (let r = e.anchorNode; r; r = $a(r)) if (t.has(r)) {
			n = r;
			break;
		}
		let r = n && this.view.docView.nearestDesc(n);
		if (r && r.ignoreMutation({
			type: "selection",
			target: H(n) ? n.parentNode : n
		})) return this.setCurSelection(), !0;
	}
	pendingRecords() {
		if (this.observer) for (let e of this.observer.takeRecords()) this.queue.push(e);
		return this.queue;
	}
	flush() {
		let { view: e } = this;
		if (!e.docView || this.flushingSoon > -1) return;
		let t = this.pendingRecords();
		t.length && (this.queue = []);
		let n = e.domSelectionRange(), r = !this.suppressingSelectionUpdates && !this.currentSelection.eq(n) && nc(e) && !this.ignoreSelectionChange(n), i = -1, a = -1, o = !1, s = [];
		if (e.editable) for (let e = 0; e < t.length; e++) {
			let n = this.registerMutation(t[e], s);
			n && (i = i < 0 ? n.from : Math.min(n.from, i), a = a < 0 ? n.to : Math.max(n.to, a), n.typeOver && (o = !0));
		}
		if (s.some((e) => e.nodeName == "BR") && (e.input.lastKeyCode == 8 || e.input.lastKeyCode == 46 || Do && (e.composing || e.input.compositionEndedAt > Date.now() - 50) && t.some((e) => e.type == "childList" && e.removedNodes.length))) {
			for (let e of s) if (e.nodeName == "BR" && e.parentNode) {
				let t = e.nextSibling;
				for (; t && V(t);) {
					if (t.contentEditable == "false") {
						e.parentNode.removeChild(e);
						break;
					}
					t = t.firstChild;
				}
			}
		} else if (To && s.length) {
			let t = s.filter((e) => e.nodeName == "BR");
			if (t.length == 2) {
				let [e, n] = t;
				e.parentNode && e.parentNode.parentNode == n.parentNode ? n.remove() : e.remove();
			} else {
				let { focusNode: n } = this.currentSelection;
				for (let r of t) {
					let t = r.parentNode;
					t && t.nodeName == "LI" && (!n || ru(e, n) != t) && r.remove();
				}
			}
		}
		let c = null;
		i < 0 && r && e.input.lastFocus > Date.now() - 200 && Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 && po(n) && (c = Ws(e)) && c.eq(I.near(e.state.doc.resolve(0), 1)) ? (e.input.lastFocus = 0, Ks(e), this.currentSelection.set(n), e.scrollToSelection()) : (i > -1 || r) && (i > -1 && (e.docView.markDirty(i, a), eu(e)), e.input.badSafariComposition && (e.input.badSafariComposition = !1, iu(e, s)), this.handleDOMChange(i, a, o, s), e.docView && e.docView.dirty ? e.updateState(e.state) : this.currentSelection.eq(n) || Ks(e), this.currentSelection.set(n));
	}
	registerMutation(e, t) {
		if (t.indexOf(e.target) > -1) return null;
		let n = this.view.docView.nearestDesc(e.target);
		if (e.type == "attributes" && (n == this.view.docView || e.attributeName == "contenteditable" || e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !n || n.ignoreMutation(e)) return null;
		if (e.type == "childList") {
			for (let n = 0; n < e.addedNodes.length; n++) {
				let r = e.addedNodes[n];
				t.push(r), H(r) && (this.lastChangedTextNode = r);
			}
			if (n.contentDOM && n.contentDOM != n.dom && !n.contentDOM.contains(e.target)) return {
				from: n.posBefore,
				to: n.posAfter
			};
			let r = e.previousSibling, i = e.nextSibling;
			if (Co && wo <= 11 && e.addedNodes.length) for (let t = 0; t < e.addedNodes.length; t++) {
				let { previousSibling: n, nextSibling: a } = e.addedNodes[t];
				(!n || Array.prototype.indexOf.call(e.addedNodes, n) < 0) && (r = n), (!a || Array.prototype.indexOf.call(e.addedNodes, a) < 0) && (i = a);
			}
			let a = r && r.parentNode == e.target ? Qa(r) + 1 : 0, o = n.localPosFromDOM(e.target, a, -1), s = i && i.parentNode == e.target ? Qa(i) : e.target.childNodes.length;
			return {
				from: o,
				to: n.localPosFromDOM(e.target, s, 1)
			};
		}
		return e.type == "attributes" ? {
			from: n.posAtStart - n.border,
			to: n.posAtEnd + n.border
		} : (this.lastChangedTextNode = e.target, {
			from: n.posAtStart,
			to: n.posAtEnd,
			typeOver: e.target.nodeValue == e.oldValue
		});
	}
}, Ql = /* @__PURE__ */ new WeakMap(), $l = !1;
function eu(e) {
	if (!Ql.has(e) && (Ql.set(e, null), [
		"normal",
		"nowrap",
		"pre-line"
	].indexOf(getComputedStyle(e.dom).whiteSpace) !== -1)) {
		if (e.requiresGeckoHackNode = To, $l) return;
		console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), $l = !0;
	}
}
function tu(e, t) {
	let n = t.startContainer, r = t.startOffset, i = t.endContainer, a = t.endOffset, o = e.domAtPos(e.state.selection.anchor);
	return ro(o.node, o.offset, i, a) && ([n, r, i, a] = [
		i,
		a,
		n,
		r
	]), {
		anchorNode: n,
		anchorOffset: r,
		focusNode: i,
		focusOffset: a
	};
}
function nu(e, t) {
	if (t.getComposedRanges) {
		let n = t.getComposedRanges(e.root)[0];
		if (n) return tu(e, n);
	}
	let n;
	function r(e) {
		e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0];
	}
	return e.dom.addEventListener("beforeinput", r, !0), document.execCommand("indent"), e.dom.removeEventListener("beforeinput", r, !0), n ? tu(e, n) : null;
}
function ru(e, t) {
	for (let n = t.parentNode; n && n != e.dom; n = n.parentNode) {
		let t = e.docView.nearestDesc(n, !0);
		if (t && t.node.isBlock) return n;
	}
	return null;
}
function iu(e, t) {
	let { focusNode: n, focusOffset: r } = e.domSelectionRange();
	for (let i of t) if (i.parentNode?.nodeName == "TR") {
		let t = i.nextSibling;
		for (; t && t.nodeName != "TD" && t.nodeName != "TH";) t = t.nextSibling;
		if (t) {
			let a = t;
			for (;;) {
				let e = a.firstChild;
				if (!e || !V(e) || e.contentEditable == "false" || /^(BR|IMG)$/.test(e.nodeName)) break;
				a = e;
			}
			a.insertBefore(i, a.firstChild), n == i && e.domSelection().collapse(i, r);
		} else i.parentNode.removeChild(i);
	}
}
function au(e, t, n, r) {
	let { node: i, fromOffset: a, toOffset: o, from: s, to: c } = e.docView.parseRange(t, n), l = e.domSelectionRange(), u, d = l.anchorNode;
	if (d && so(e.dom, d) && (u = [{
		node: d,
		offset: l.anchorOffset
	}], po(l) || u.push({
		node: l.focusNode,
		offset: l.focusOffset
	})), Do && e.input.lastKeyCode === 8) for (let e = o; e > a; e--) {
		let t = i.childNodes[e - 1], n = t.pmViewDesc;
		if (t.nodeName == "BR" && !n) {
			o = e;
			break;
		}
		if (!n || n.size) break;
	}
	let f = e.state.doc, p = e.someProp("domParser") || ir.fromSchema(e.state.schema), m = f.resolve(s), h = null, g = p.parse(i, {
		topNode: m.parent,
		topMatch: m.parent.contentMatchAt(m.index()),
		topOpen: !0,
		from: a,
		to: o,
		preserveWhitespace: m.parent.type.whitespace != "pre" || "full",
		findPositions: u,
		ruleFromNode: ou(r),
		context: m
	});
	if (u && u[0].pos != null) {
		let e = u[0].pos, t = u[1] && u[1].pos;
		t ??= e, h = {
			anchor: e + s,
			head: t + s
		};
	}
	return {
		doc: g,
		sel: h,
		from: s,
		to: c
	};
}
var ou = (e) => (t) => {
	let n = t.pmViewDesc;
	if (n) return n.parseRule(e);
	if (t.nodeName == "BR" && t.parentNode) {
		if (ko && /^(ul|ol)$/i.test(t.parentNode.nodeName)) {
			let e = document.createElement("div");
			return e.appendChild(document.createElement("li")), { skip: e };
		}
		if (t.parentNode.lastChild == t || ko && /^(tr|table)$/i.test(t.parentNode.nodeName)) return { ignore: !0 };
	} else if (t.nodeName == "IMG" && t.getAttribute("mark-placeholder")) return { ignore: !0 };
	return null;
}, su = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function cu(e, t, n, r, i) {
	let a = e.input.compositionPendingChanges || (e.composing ? e.input.compositionID : 0);
	if (e.input.compositionPendingChanges = 0, t < 0) {
		let t = e.input.lastSelectionTime > Date.now() - 50 ? e.input.lastSelectionOrigin : null, n = Ws(e, t);
		if (n && !e.state.selection.eq(n)) {
			if (Do && No && e.input.lastKeyCode === 13 && Date.now() - 100 < e.input.lastKeyCodeTime && e.someProp("handleKeyDown", (t) => t(e, mo(13, "Enter")))) return;
			let r = e.state.tr.setSelection(n);
			t == "pointer" ? r.setMeta("pointer", !0) : t == "key" && r.scrollIntoView(), a && r.setMeta("composition", a), e.dispatch(r);
		}
		return;
	}
	let o = e.state.doc.resolve(t), s = o.sharedDepth(n);
	t = o.before(s + 1), n = e.state.doc.resolve(n).after(s + 1);
	let c = e.state.selection, l = au(e, t, n, i), u = e.state.doc, d = u.slice(l.from, l.to), f, p;
	e.input.lastKeyCode === 8 && Date.now() - 100 < e.input.lastKeyCodeTime ? (f = e.state.selection.to, p = "end") : (f = e.state.selection.from, p = "start"), e.input.lastKeyCode = null;
	let m = mu(d.content, l.doc.content, l.from, f, p);
	if (m && e.input.domChangeCount++, (Ao && e.input.lastIOSEnter > Date.now() - 225 || No) && i.some((e) => V(e) && !su.test(e.nodeName)) && (!m || m.endA >= m.endB) && e.someProp("handleKeyDown", (t) => t(e, mo(13, "Enter")))) {
		e.input.lastIOSEnter = 0;
		return;
	}
	if (!m) {
		if (r && c instanceof L && !c.empty && c.$head.sameParent(c.$anchor) && !e.composing && !(l.sel && l.sel.anchor != l.sel.head)) m = {
			start: c.from,
			endA: c.to,
			endB: c.to
		};
		else {
			if (l.sel) {
				let t = lu(e, e.state.doc, l.sel);
				if (t && !t.eq(e.state.selection)) {
					let n = e.state.tr.setSelection(t);
					a && n.setMeta("composition", a), e.dispatch(n);
				}
			}
			return;
		}
	}
	e.state.selection.from < e.state.selection.to && m.start == m.endB && e.state.selection instanceof L && (m.start > e.state.selection.from && m.start <= e.state.selection.from + 2 && e.state.selection.from >= l.from ? m.start = e.state.selection.from : m.endA < e.state.selection.to && m.endA >= e.state.selection.to - 2 && e.state.selection.to <= l.to && (m.endB += e.state.selection.to - m.endA, m.endA = e.state.selection.to)), Co && wo <= 11 && m.endB == m.start + 1 && m.endA == m.start && m.start > l.from && l.doc.textBetween(m.start - l.from - 1, m.start - l.from + 1) == " \xA0" && (m.start--, m.endA--, m.endB--);
	let h = l.doc.resolveNoCache(m.start - l.from), g = l.doc.resolveNoCache(m.endB - l.from), _ = u.resolve(m.start), v = h.sameParent(g) && h.parent.inlineContent && _.end() >= m.endA;
	if ((Ao && e.input.lastIOSEnter > Date.now() - 225 && (!v || i.some((e) => e.nodeName == "DIV" || e.nodeName == "P")) || !v && fu(l.doc, h.pos, g.pos)) && e.someProp("handleKeyDown", (t) => t(e, mo(13, "Enter")))) {
		e.input.lastIOSEnter = 0;
		return;
	}
	if (e.state.selection.anchor > m.start && du(u, m.start, m.endA, h, g) && e.someProp("handleKeyDown", (t) => t(e, mo(8, "Backspace")))) {
		No && Do && e.domObserver.suppressSelectionUpdates();
		return;
	}
	Do && m.endB == m.start && (e.input.lastChromeDelete = Date.now()), No && !v && h.start() != g.start() && g.parentOffset == 0 && h.depth == g.depth && l.sel && l.sel.anchor == l.sel.head && l.sel.head == m.endA && (m.endB -= 2, g = l.doc.resolveNoCache(m.endB - l.from), setTimeout(() => {
		e.someProp("handleKeyDown", function(t) {
			return t(e, mo(13, "Enter"));
		});
	}, 20));
	let y = m.start, b = m.endA, x = (t) => {
		let n = t || e.state.tr.replace(y, b, l.doc.slice(m.start - l.from, m.endB - l.from));
		if (l.sel) {
			let t = lu(e, n.doc, l.sel);
			t && !(Do && e.composing && t.empty && (m.start != m.endB || e.input.lastChromeDelete < Date.now() - 100) && (t.head == y || t.head == n.mapping.map(b) - 1) || Co && t.empty && t.head == y) && n.setSelection(t);
		}
		return a && n.setMeta("composition", a), n.scrollIntoView();
	}, S;
	if (v) {
		if (h.pos == g.pos) {
			Co && wo <= 11 && h.parentOffset == 0 && (e.domObserver.suppressSelectionUpdates(), setTimeout(() => Ks(e), 20));
			let t = x(e.state.tr.delete(y, b)), n = u.resolve(m.start).marksAcross(u.resolve(m.endA));
			n && t.ensureMarks(n), e.dispatch(t);
		} else if (m.endA == m.endB && (S = uu(h.parent.content.cut(h.parentOffset, g.parentOffset), _.parent.content.cut(_.parentOffset, m.endA - _.start())))) {
			let t = x(e.state.tr);
			S.type == "add" ? t.addMark(y, b, S.mark) : t.removeMark(y, b, S.mark), e.dispatch(t);
		} else if (h.parent.child(h.index()).isText && h.index() == g.index() - +!g.textOffset) {
			let t = h.parent.textBetween(h.parentOffset, g.parentOffset), n = () => x(e.state.tr.insertText(t, y, b));
			e.someProp("handleTextInput", (r) => r(e, y, b, t, n)) || e.dispatch(n());
		} else e.dispatch(x());
	} else e.dispatch(x());
}
function lu(e, t, n) {
	return Math.max(n.anchor, n.head) > t.content.size ? null : tc(e, t.resolve(n.anchor), t.resolve(n.head));
}
function uu(e, t) {
	let n = e.firstChild.marks, r = t.firstChild.marks, i = n, a = r, o, s, c;
	for (let e = 0; e < r.length; e++) i = r[e].removeFromSet(i);
	for (let e = 0; e < n.length; e++) a = n[e].removeFromSet(a);
	if (i.length == 1 && a.length == 0) s = i[0], o = "add", c = (e) => e.mark(s.addToSet(e.marks));
	else if (i.length == 0 && a.length == 1) s = a[0], o = "remove", c = (e) => e.mark(s.removeFromSet(e.marks));
	else return null;
	let l = [];
	for (let e = 0; e < t.childCount; e++) l.push(c(t.child(e)));
	if (M.from(l).eq(e)) return {
		mark: s,
		type: o
	};
}
function du(e, t, n, r, i) {
	if (n - t <= i.pos - r.pos || pu(r, !0, !1) < i.pos) return !1;
	let a = e.resolve(t);
	if (!r.parent.isTextblock) {
		let e = a.nodeAfter;
		return e != null && n == t + e.nodeSize;
	}
	if (a.parentOffset < a.parent.content.size || !a.parent.isTextblock) return !1;
	let o = e.resolve(pu(a, !0, !0));
	return !o.parent.isTextblock || o.pos > n || pu(o, !0, !1) < n ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content);
}
function fu(e, t, n) {
	let r = 0, i = 0;
	return e.nodesBetween(t, n, (e, a) => {
		e.isTextblock && a >= t && a < n ? r++ : (e.isText ? /\S/.test(e.text.slice(Math.max(0, t - a), Math.min(e.nodeSize, n - a))) : e.isLeaf) && i++;
	}), i == 0 && r == 1;
}
function pu(e, t, n) {
	let r = e.depth, i = t ? e.end() : e.pos;
	for (; r > 0 && (t || e.indexAfter(r) == e.node(r).childCount);) r--, i++, t = !1;
	if (n) {
		let t = e.node(r).maybeChild(e.indexAfter(r));
		for (; t && !t.isLeaf;) t = t.firstChild, i++;
	}
	return i;
}
function mu(e, t, n, r, i) {
	let a = e.findDiffStart(t, n), o = n + e.size, s = n + t.size;
	if (a == null) return null;
	let { a: c, b: l } = e.findDiffEnd(t, o, s);
	if (i == "end") {
		let e = Math.max(0, a - Math.min(c, l));
		r -= c + e - a;
	}
	if (c < a && o < s) {
		let e = r <= a && r >= c ? a - r : 0;
		a -= e, l = a + (l - c), c = a;
	} else if (l < a) {
		let e = r <= a && r >= l ? a - r : 0;
		a -= e, c = a + (c - l), l = a;
	}
	return {
		start: a,
		endA: c,
		endB: l
	};
}
var hu = class {
	constructor(e, t) {
		this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new Hc(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Su), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = vu(this), _u(this), this.nodeViews = bu(this), this.docView = ws(this.state.doc, gu(this), ql(this), this.dom, this), this.domObserver = new Zl(this, (e, t, n, r) => cu(this, e, t, n, r)), this.domObserver.start(), Uc(this), this.updatePluginViews();
	}
	get composing() {
		return this.input.composing;
	}
	get props() {
		if (this._props.state != this.state) {
			let e = this._props;
			this._props = {};
			for (let t in e) this._props[t] = e[t];
			this._props.state = this.state;
		}
		return this._props;
	}
	update(e) {
		e.handleDOMEvents != this._props.handleDOMEvents && Kc(this);
		let t = this._props;
		this._props = e, e.plugins && (e.plugins.forEach(Su), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
	}
	setProps(e) {
		let t = {};
		for (let e in this._props) t[e] = this._props[e];
		t.state = this.state;
		for (let n in e) t[n] = e[n];
		this.update(t);
	}
	updateState(e) {
		this.updateStateInner(e, this._props);
	}
	updateStateInner(e, t) {
		let n = this.state, r = !1, i = !1;
		e.storedMarks && this.composing && (gl(this), i = !0), this.state = e;
		let a = n.plugins != e.plugins || this._props.plugins != t.plugins;
		if (a || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
			let e = bu(this);
			xu(e, this.nodeViews) && (this.nodeViews = e, r = !0);
		}
		(a || t.handleDOMEvents != this._props.handleDOMEvents) && Kc(this), this.editable = vu(this), _u(this);
		let o = ql(this), s = gu(this), c = n.plugins != e.plugins && !n.doc.eq(e.doc) ? "reset" : e.scrollToSelection > n.scrollToSelection ? "to selection" : "preserve", l = r || !this.docView.matchesNode(e.doc, s, o);
		(l || !e.selection.eq(n.selection)) && (i = !0);
		let u = c == "preserve" && i && this.dom.style.overflowAnchor == null && Bo(this);
		if (i) {
			this.domObserver.stop();
			let t = l && (Co || Do) && !this.composing && !n.selection.empty && !e.selection.empty && yu(n.selection, e.selection);
			if (l) {
				let n = Do ? this.trackWrites = this.domSelectionRange().focusNode : null;
				this.composing && (this.input.compositionNode = _l(this)), (r || !this.docView.update(e.doc, s, o, this)) && (this.docView.updateOuterDeco(s), this.docView.destroy(), this.docView = ws(e.doc, s, o, this.dom, this)), !n || this.trackWrites && this.dom.contains(this.trackWrites) || (t = !0);
			}
			let i = this.input.mouseDown;
			t || !(i && this.domObserver.currentSelection.eq(this.domSelectionRange()) && ic(this) && i.delaySelUpdate()) ? Ks(this, t) : ($s(this, e.selection), this.domObserver.setCurSelection()), this.domObserver.start();
		}
		this.updatePluginViews(n), this.dragging?.node && !n.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, n), c == "reset" ? this.dom.scrollTop = 0 : c == "to selection" ? this.scrollToSelection() : u && Ho(u);
	}
	scrollToSelection() {
		let e = this.domSelectionRange().focusNode;
		if (e && so(this.dom, e) && !this.someProp("handleScrollToSelection", (e) => e(this))) {
			if (this.state.selection instanceof R) {
				let t = this.docView.domAfterPos(this.state.selection.from);
				V(t) && zo(this, t.getBoundingClientRect(), e);
			} else zo(this, this.coordsAtPos(this.state.selection.head, 1), e);
		}
	}
	destroyPluginViews() {
		let e;
		for (; e = this.pluginViews.pop();) e.destroy && e.destroy();
	}
	updatePluginViews(e) {
		if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
			this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
			for (let e = 0; e < this.directPlugins.length; e++) {
				let t = this.directPlugins[e];
				t.spec.view && this.pluginViews.push(t.spec.view(this));
			}
			for (let e = 0; e < this.state.plugins.length; e++) {
				let t = this.state.plugins[e];
				t.spec.view && this.pluginViews.push(t.spec.view(this));
			}
		} else for (let t = 0; t < this.pluginViews.length; t++) {
			let n = this.pluginViews[t];
			n.update && n.update(this, e);
		}
	}
	updateDraggedNode(e, t) {
		let n = e.node, r = -1;
		if (n.from < this.state.doc.content.size && this.state.doc.nodeAt(n.from) == n.node) r = n.from;
		else {
			let e = n.from + (this.state.doc.content.size - t.doc.content.size);
			(e > 0 && e < this.state.doc.content.size && this.state.doc.nodeAt(e)) == n.node && (r = e);
		}
		this.dragging = new Tl(e.slice, e.move, r < 0 ? void 0 : R.create(this.state.doc, r));
	}
	someProp(e, t) {
		let n = this._props && this._props[e], r;
		if (n != null && (r = t ? t(n) : n)) return r;
		for (let n = 0; n < this.directPlugins.length; n++) {
			let i = this.directPlugins[n].props[e];
			if (i != null && (r = t ? t(i) : i)) return r;
		}
		let i = this.state.plugins;
		if (i) for (let n = 0; n < i.length; n++) {
			let a = i[n].props[e];
			if (a != null && (r = t ? t(a) : a)) return r;
		}
	}
	hasFocus() {
		if (Co) {
			let e = this.root.activeElement;
			if (e == this.dom) return !0;
			if (!e || !this.dom.contains(e)) return !1;
			for (; e && this.dom != e && this.dom.contains(e);) {
				if (e.contentEditable == "false") return !1;
				e = e.parentElement;
			}
			return !0;
		}
		return this.root.activeElement == this.dom;
	}
	focus() {
		this.domObserver.stop(), this.editable && Go(this.dom), Ks(this), this.domObserver.start();
	}
	get root() {
		let e = this._root;
		if (e == null) {
			for (let e = this.dom.parentNode; e; e = e.parentNode) if (e.nodeType == 9 || e.nodeType == 11 && e.host) return e.getSelection || (Object.getPrototypeOf(e).getSelection = () => e.ownerDocument.getSelection()), this._root = e;
		}
		return e || document;
	}
	updateRoot() {
		this._root = null;
	}
	posAtCoords(e) {
		return $o(this, e);
	}
	coordsAtPos(e, t = 1) {
		return rs(this, e, t);
	}
	domAtPos(e, t = 0) {
		return this.docView.domFromPos(e, t);
	}
	nodeDOM(e) {
		let t = this.docView.descAt(e);
		return t ? t.nodeDOM : null;
	}
	posAtDOM(e, t, n = -1) {
		let r = this.docView.posFromDOM(e, t, n);
		if (r == null) throw RangeError("DOM position not inside the editor");
		return r;
	}
	endOfTextblock(e, t) {
		return ms(this, t || this.state, e);
	}
	pasteHTML(e, t) {
		return Cl(this, "", e, !1, t || new ClipboardEvent("paste"));
	}
	pasteText(e, t) {
		return Cl(this, e, null, !0, t || new ClipboardEvent("paste"));
	}
	serializeForClipboard(e) {
		return Cc(this, e);
	}
	destroy() {
		this.docView && (Gc(this), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], ql(this), this), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, no());
	}
	get isDestroyed() {
		return this.docView == null;
	}
	dispatchEvent(e) {
		return Yc(this, e);
	}
	domSelectionRange() {
		let e = this.dom.isConnected !== !1 && this.domSelection();
		return e ? ko && this.root.nodeType === 11 && ho(this.dom.ownerDocument) == this.dom && nu(this, e) || e : {
			focusNode: null,
			focusOffset: 0,
			anchorNode: null,
			anchorOffset: 0
		};
	}
	domSelection() {
		return this.root.getSelection();
	}
};
hu.prototype.dispatch = function(e) {
	let t = this._props.dispatchTransaction;
	t ? t.call(this, e) : this.updateState(this.state.apply(e));
};
function gu(e) {
	let t = Object.create(null);
	return t.class = "ProseMirror", t.contenteditable = String(e.editable), e.someProp("attributes", (n) => {
		if (typeof n == "function" && (n = n(e.state)), n) for (let e in n) e == "class" ? t.class += " " + n[e] : e == "style" ? t.style = (t.style ? t.style + ";" : "") + n[e] : !t[e] && e != "contenteditable" && e != "nodeName" && (t[e] = String(n[e]));
	}), t.translate ||= "no", [Nl.node(0, e.state.doc.content.size, t)];
}
function _u(e) {
	if (e.markCursor) {
		let t = document.createElement("img");
		t.className = "ProseMirror-separator", t.setAttribute("mark-placeholder", "true"), t.setAttribute("alt", ""), e.cursorWrapper = {
			dom: t,
			deco: Nl.widget(e.state.selection.from, t, {
				raw: !0,
				marks: e.markCursor
			})
		};
	} else e.cursorWrapper = null;
}
function vu(e) {
	return !e.someProp("editable", (t) => t(e.state) === !1);
}
function yu(e, t) {
	let n = Math.min(e.$anchor.sharedDepth(e.head), t.$anchor.sharedDepth(t.head));
	return e.$anchor.start(n) != t.$anchor.start(n);
}
function bu(e) {
	let t = Object.create(null);
	function n(e) {
		for (let n in e) Object.prototype.hasOwnProperty.call(t, n) || (t[n] = e[n]);
	}
	return e.someProp("nodeViews", n), e.someProp("markViews", n), t;
}
function xu(e, t) {
	let n = 0, r = 0;
	for (let r in e) {
		if (e[r] != t[r]) return !0;
		n++;
	}
	for (let e in t) r++;
	return n != r;
}
function Su(e) {
	if (e.spec.state || e.spec.filterTransaction || e.spec.appendTransaction) throw RangeError("Plugins passed directly to the view must not have a state component");
}
for (var Cu = {
	8: "Backspace",
	9: "Tab",
	10: "Enter",
	12: "NumLock",
	13: "Enter",
	16: "Shift",
	17: "Control",
	18: "Alt",
	20: "CapsLock",
	27: "Escape",
	32: " ",
	33: "PageUp",
	34: "PageDown",
	35: "End",
	36: "Home",
	37: "ArrowLeft",
	38: "ArrowUp",
	39: "ArrowRight",
	40: "ArrowDown",
	44: "PrintScreen",
	45: "Insert",
	46: "Delete",
	59: ";",
	61: "=",
	91: "Meta",
	92: "Meta",
	106: "*",
	107: "+",
	108: ",",
	109: "-",
	110: ".",
	111: "/",
	144: "NumLock",
	145: "ScrollLock",
	160: "Shift",
	161: "Shift",
	162: "Control",
	163: "Control",
	164: "Alt",
	165: "Alt",
	173: "-",
	186: ";",
	187: "=",
	188: ",",
	189: "-",
	190: ".",
	191: "/",
	192: "`",
	219: "[",
	220: "\\",
	221: "]",
	222: "'"
}, wu = {
	48: ")",
	49: "!",
	50: "@",
	51: "#",
	52: "$",
	53: "%",
	54: "^",
	55: "&",
	56: "*",
	57: "(",
	59: ":",
	61: "+",
	173: "_",
	186: ":",
	187: "+",
	188: "<",
	189: "_",
	190: ">",
	191: "?",
	192: "~",
	219: "{",
	220: "|",
	221: "}",
	222: "\""
}, Tu = typeof navigator < "u" && /Mac/.test(navigator.platform), Eu = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Du = 0; Du < 10; Du++) Cu[48 + Du] = Cu[96 + Du] = String(Du);
for (var Du = 1; Du <= 24; Du++) Cu[Du + 111] = "F" + Du;
for (var Du = 65; Du <= 90; Du++) Cu[Du] = String.fromCharCode(Du + 32), wu[Du] = String.fromCharCode(Du);
for (var Ou in Cu) wu.hasOwnProperty(Ou) || (wu[Ou] = Cu[Ou]);
function ku(e) {
	var t = !(Tu && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || Eu && e.shiftKey && e.key && e.key.length == 1 || e.key == "Unidentified") && e.key || (e.shiftKey ? wu : Cu)[e.keyCode] || e.key || "Unidentified";
	return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
var Au = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), ju = typeof navigator < "u" && /Win/.test(navigator.platform);
function Mu(e) {
	let t = e.split(/-(?!$)/), n = t[t.length - 1];
	n == "Space" && (n = " ");
	let r, i, a, o;
	for (let e = 0; e < t.length - 1; e++) {
		let n = t[e];
		if (/^(cmd|meta|m)$/i.test(n)) o = !0;
		else if (/^a(lt)?$/i.test(n)) r = !0;
		else if (/^(c|ctrl|control)$/i.test(n)) i = !0;
		else if (/^s(hift)?$/i.test(n)) a = !0;
		else if (/^mod$/i.test(n)) Au ? o = !0 : i = !0;
		else throw Error("Unrecognized modifier name: " + n);
	}
	return r && (n = "Alt-" + n), i && (n = "Ctrl-" + n), o && (n = "Meta-" + n), a && (n = "Shift-" + n), n;
}
function Nu(e) {
	let t = Object.create(null);
	for (let n in e) t[Mu(n)] = e[n];
	return t;
}
function Pu(e, t, n = !0) {
	return t.altKey && (e = "Alt-" + e), t.ctrlKey && (e = "Ctrl-" + e), t.metaKey && (e = "Meta-" + e), n && t.shiftKey && (e = "Shift-" + e), e;
}
function Fu(e) {
	return new z({ props: { handleKeyDown: Iu(e) } });
}
function Iu(e) {
	let t = Nu(e);
	return function(e, n) {
		let r = ku(n), i, a = t[Pu(r, n)];
		if (a && a(e.state, e.dispatch, e)) return !0;
		if (r.length == 1 && r != " ") {
			if (n.shiftKey) {
				let i = t[Pu(r, n, !1)];
				if (i && i(e.state, e.dispatch, e)) return !0;
			}
			if ((n.altKey || n.metaKey || n.ctrlKey) && !(ju && n.ctrlKey && n.altKey) && (i = Cu[n.keyCode]) && i != r) {
				let r = t[Pu(i, n)];
				if (r && r(e.state, e.dispatch, e)) return !0;
			}
		}
		return !1;
	};
}
var Lu = 200, Ru = function() {};
Ru.prototype.append = function(e) {
	return e.length ? (e = Ru.from(e), !this.length && e || e.length < Lu && this.leafAppend(e) || this.length < Lu && e.leafPrepend(this) || this.appendInner(e)) : this;
}, Ru.prototype.prepend = function(e) {
	return e.length ? Ru.from(e).append(this) : this;
}, Ru.prototype.appendInner = function(e) {
	return new Bu(this, e);
}, Ru.prototype.slice = function(e, t) {
	return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? Ru.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
}, Ru.prototype.get = function(e) {
	if (!(e < 0 || e >= this.length)) return this.getInner(e);
}, Ru.prototype.forEach = function(e, t, n) {
	t === void 0 && (t = 0), n === void 0 && (n = this.length), t <= n ? this.forEachInner(e, t, n, 0) : this.forEachInvertedInner(e, t, n, 0);
}, Ru.prototype.map = function(e, t, n) {
	t === void 0 && (t = 0), n === void 0 && (n = this.length);
	var r = [];
	return this.forEach(function(t, n) {
		return r.push(e(t, n));
	}, t, n), r;
}, Ru.from = function(e) {
	return e instanceof Ru ? e : e && e.length ? new zu(e) : Ru.empty;
};
var zu = /* @__PURE__ */ function(e) {
	function t(t) {
		e.call(this), this.values = t;
	}
	e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t;
	var n = {
		length: { configurable: !0 },
		depth: { configurable: !0 }
	};
	return t.prototype.flatten = function() {
		return this.values;
	}, t.prototype.sliceInner = function(e, n) {
		return e == 0 && n == this.length ? this : new t(this.values.slice(e, n));
	}, t.prototype.getInner = function(e) {
		return this.values[e];
	}, t.prototype.forEachInner = function(e, t, n, r) {
		for (var i = t; i < n; i++) if (e(this.values[i], r + i) === !1) return !1;
	}, t.prototype.forEachInvertedInner = function(e, t, n, r) {
		for (var i = t - 1; i >= n; i--) if (e(this.values[i], r + i) === !1) return !1;
	}, t.prototype.leafAppend = function(e) {
		if (this.length + e.length <= Lu) return new t(this.values.concat(e.flatten()));
	}, t.prototype.leafPrepend = function(e) {
		if (this.length + e.length <= Lu) return new t(e.flatten().concat(this.values));
	}, n.length.get = function() {
		return this.values.length;
	}, n.depth.get = function() {
		return 0;
	}, Object.defineProperties(t.prototype, n), t;
}(Ru);
Ru.empty = new zu([]);
var Bu = /* @__PURE__ */ function(e) {
	function t(t, n) {
		e.call(this), this.left = t, this.right = n, this.length = t.length + n.length, this.depth = Math.max(t.depth, n.depth) + 1;
	}
	return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.flatten = function() {
		return this.left.flatten().concat(this.right.flatten());
	}, t.prototype.getInner = function(e) {
		return e < this.left.length ? this.left.get(e) : this.right.get(e - this.left.length);
	}, t.prototype.forEachInner = function(e, t, n, r) {
		var i = this.left.length;
		if (t < i && this.left.forEachInner(e, t, Math.min(n, i), r) === !1 || n > i && this.right.forEachInner(e, Math.max(t - i, 0), Math.min(this.length, n) - i, r + i) === !1) return !1;
	}, t.prototype.forEachInvertedInner = function(e, t, n, r) {
		var i = this.left.length;
		if (t > i && this.right.forEachInvertedInner(e, t - i, Math.max(n, i) - i, r + i) === !1 || n < i && this.left.forEachInvertedInner(e, Math.min(t, i), n, r) === !1) return !1;
	}, t.prototype.sliceInner = function(e, t) {
		if (e == 0 && t == this.length) return this;
		var n = this.left.length;
		return t <= n ? this.left.slice(e, t) : e >= n ? this.right.slice(e - n, t - n) : this.left.slice(e, n).append(this.right.slice(0, t - n));
	}, t.prototype.leafAppend = function(e) {
		var n = this.right.leafAppend(e);
		if (n) return new t(this.left, n);
	}, t.prototype.leafPrepend = function(e) {
		var n = this.left.leafPrepend(e);
		if (n) return new t(n, this.right);
	}, t.prototype.appendInner = function(e) {
		return this.left.depth >= Math.max(this.right.depth, e.depth) + 1 ? new t(this.left, new t(this.right, e)) : new t(this, e);
	}, t;
}(Ru), Vu = 500, Hu = class e {
	constructor(e, t) {
		this.items = e, this.eventCount = t;
	}
	popEvent(t, n) {
		if (this.eventCount == 0) return null;
		let r = this.items.length;
		for (;; r--) if (this.items.get(r - 1).selection) {
			--r;
			break;
		}
		let i, a;
		n && (i = this.remapping(r, this.items.length), a = i.maps.length);
		let o = t.tr, s, c, l = [], u = [];
		return this.items.forEach((t, n) => {
			if (!t.step) i || (i = this.remapping(r, n + 1), a = i.maps.length), a--, u.push(t);
			else {
				if (i) {
					u.push(new Wu(t.map));
					let e = t.step.map(i.slice(a)), n;
					e && o.maybeStep(e).doc && (n = o.mapping.maps[o.mapping.maps.length - 1], l.push(new Wu(n, void 0, void 0, l.length + u.length))), a--, n && i.appendMap(n, a);
				} else o.maybeStep(t.step);
				if (t.selection) return s = i ? t.selection.map(i.slice(a)) : t.selection, c = new e(this.items.slice(0, r).append(u.reverse().concat(l)), this.eventCount - 1), !1;
			}
		}, this.items.length, 0), {
			remaining: c,
			transform: o,
			selection: s
		};
	}
	addTransform(t, n, r, i) {
		let a = [], o = this.eventCount, s = this.items, c = !i && s.length ? s.get(s.length - 1) : null;
		for (let e = 0; e < t.steps.length; e++) {
			let r = t.steps[e].invert(t.docs[e]), l = new Wu(t.mapping.maps[e], r, n), u;
			(u = c && c.merge(l)) && (l = u, e ? a.pop() : s = s.slice(0, s.length - 1)), a.push(l), n &&= (o++, void 0), i || (c = l);
		}
		let l = o - r.depth;
		return l > Ku && (s = Uu(s, l), o -= l), new e(s.append(a), o);
	}
	remapping(e, t) {
		let n = new Ir();
		return this.items.forEach((t, r) => {
			let i = t.mirrorOffset != null && r - t.mirrorOffset >= e ? n.maps.length - t.mirrorOffset : void 0;
			n.appendMap(t.map, i);
		}, e, t), n;
	}
	addMaps(t) {
		return this.eventCount == 0 ? this : new e(this.items.append(t.map((e) => new Wu(e))), this.eventCount);
	}
	rebased(t, n) {
		if (!this.eventCount) return this;
		n = Math.min(this.items.length, n);
		let r = [], i = this.items.length - n, a = t.mapping, o = t.steps.length, s = this.eventCount;
		this.items.forEach((e) => {
			e.selection && s--;
		}, i);
		let c = n;
		this.items.forEach((e) => {
			let n = a.getMirror(--c);
			if (n == null) return;
			o = Math.min(o, n);
			let i = a.maps[n];
			if (e.step) {
				let o = t.steps[n].invert(t.docs[n]), l = e.selection && e.selection.map(a.slice(c + 1, n));
				l && s++, r.push(new Wu(i, o, l));
			} else r.push(new Wu(i));
		}, i);
		let l = [];
		for (let e = n; e < o; e++) l.push(new Wu(a.maps[e]));
		let u = this.items.slice(0, i).append(l).append(r), d = new e(u, s);
		return d.emptyItemCount() > Vu && (d = d.compress(this.items.length - r.length)), d;
	}
	emptyItemCount() {
		let e = 0;
		return this.items.forEach((t) => {
			t.step || e++;
		}), e;
	}
	compress(t = this.items.length) {
		let n = this.remapping(0, t), r = n.maps.length, i = [], a = 0;
		return this.items.forEach((e, o) => {
			if (o >= t) i.push(e), e.selection && a++;
			else if (e.step) {
				let t = e.step.map(n.slice(r)), o = t && t.getMap();
				if (r--, o && n.appendMap(o, r), t) {
					let s = e.selection && e.selection.map(n.slice(r));
					s && a++;
					let c = new Wu(o.invert(), t, s), l, u = i.length - 1;
					(l = i.length && i[u].merge(c)) ? i[u] = l : i.push(c);
				}
			} else e.map && r--;
		}, this.items.length, 0), new e(Ru.from(i.reverse()), a);
	}
};
Hu.empty = new Hu(Ru.empty, 0);
function Uu(e, t) {
	let n;
	return e.forEach((e, r) => {
		if (e.selection && t-- == 0) return n = r, !1;
	}), e.slice(n);
}
var Wu = class e {
	constructor(e, t, n, r) {
		this.map = e, this.step = t, this.selection = n, this.mirrorOffset = r;
	}
	merge(t) {
		if (this.step && t.step && !t.selection) {
			let n = t.step.merge(this.step);
			if (n) return new e(n.getMap().invert(), n, this.selection);
		}
	}
}, Gu = class {
	constructor(e, t, n, r, i) {
		this.done = e, this.undone = t, this.prevRanges = n, this.prevTime = r, this.prevComposition = i;
	}
}, Ku = 20;
function qu(e, t, n, r) {
	let i = n.getMeta(nd), a;
	if (i) return i.historyState;
	n.getMeta(rd) && (e = new Gu(e.done, e.undone, null, 0, -1));
	let o = n.getMeta("appendedTransaction");
	if (n.steps.length == 0) return e;
	if (o && o.getMeta(nd)) return o.getMeta(nd).redo ? new Gu(e.done.addTransform(n, void 0, r, ed(t)), e.undone, Yu(n.mapping.maps), e.prevTime, e.prevComposition) : new Gu(e.done, e.undone.addTransform(n, void 0, r, ed(t)), null, e.prevTime, e.prevComposition);
	if (n.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
		let i = n.getMeta("composition"), a = e.prevTime == 0 || !o && e.prevComposition != i && (e.prevTime < (n.time || 0) - r.newGroupDelay || !Ju(n, e.prevRanges)), s = o ? Xu(e.prevRanges, n.mapping) : Yu(n.mapping.maps);
		return new Gu(e.done.addTransform(n, a ? t.selection.getBookmark() : void 0, r, ed(t)), Hu.empty, s, n.time, i ?? e.prevComposition);
	}
	return (a = n.getMeta("rebased")) ? new Gu(e.done.rebased(n, a), e.undone.rebased(n, a), Xu(e.prevRanges, n.mapping), e.prevTime, e.prevComposition) : new Gu(e.done.addMaps(n.mapping.maps), e.undone.addMaps(n.mapping.maps), Xu(e.prevRanges, n.mapping), e.prevTime, e.prevComposition);
}
function Ju(e, t) {
	if (!t) return !1;
	if (!e.docChanged) return !0;
	let n = !1;
	return e.mapping.maps[0].forEach((e, r) => {
		for (let i = 0; i < t.length; i += 2) e <= t[i + 1] && r >= t[i] && (n = !0);
	}), n;
}
function Yu(e) {
	let t = [];
	for (let n = e.length - 1; n >= 0 && t.length == 0; n--) e[n].forEach((e, n, r, i) => t.push(r, i));
	return t;
}
function Xu(e, t) {
	if (!e) return null;
	let n = [];
	for (let r = 0; r < e.length; r += 2) {
		let i = t.map(e[r], 1), a = t.map(e[r + 1], -1);
		i <= a && n.push(i, a);
	}
	return n;
}
function Zu(e, t, n) {
	let r = ed(t), i = nd.get(t).spec.config, a = (n ? e.undone : e.done).popEvent(t, r);
	if (!a) return null;
	let o = a.selection.resolve(a.transform.doc), s = (n ? e.done : e.undone).addTransform(a.transform, t.selection.getBookmark(), i, r), c = new Gu(n ? s : a.remaining, n ? a.remaining : s, null, 0, -1);
	return a.transform.setSelection(o).setMeta(nd, {
		redo: n,
		historyState: c
	});
}
var Qu = !1, $u = null;
function ed(e) {
	let t = e.plugins;
	if ($u != t) {
		Qu = !1, $u = t;
		for (let e = 0; e < t.length; e++) if (t[e].spec.historyPreserveItems) {
			Qu = !0;
			break;
		}
	}
	return Qu;
}
function td(e) {
	return e.setMeta(rd, !0);
}
var nd = new B("history"), rd = new B("closeHistory");
function id(e = {}) {
	return e = {
		depth: e.depth || 100,
		newGroupDelay: e.newGroupDelay || 500
	}, new z({
		key: nd,
		state: {
			init() {
				return new Gu(Hu.empty, Hu.empty, null, 0, -1);
			},
			apply(t, n, r) {
				return qu(n, r, t, e);
			}
		},
		config: e,
		props: { handleDOMEvents: { beforeinput(e, t) {
			let n = t.inputType, r = n == "historyUndo" ? od : n == "historyRedo" ? sd : null;
			return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
		} } }
	});
}
function ad(e, t) {
	return (n, r) => {
		let i = nd.getState(n);
		if (!i || (e ? i.undone : i.done).eventCount == 0) return !1;
		if (r) {
			let a = Zu(i, n, e);
			a && r(t ? a.scrollIntoView() : a);
		}
		return !0;
	};
}
var od = ad(!1, !0), sd = ad(!0, !0);
function cd(e) {
	return e.getMeta(nd) != null;
}
function ld(e) {
	let { state: t, transaction: n } = e, { selection: r } = n, { doc: i } = n, { storedMarks: a } = n;
	return {
		...t,
		apply: t.apply.bind(t),
		applyTransaction: t.applyTransaction.bind(t),
		plugins: t.plugins,
		schema: t.schema,
		reconfigure: t.reconfigure.bind(t),
		toJSON: t.toJSON.bind(t),
		get storedMarks() {
			return a;
		},
		get selection() {
			return r;
		},
		get doc() {
			return i;
		},
		get tr() {
			return r = n.selection, i = n.doc, a = n.storedMarks, n;
		}
	};
}
var ud = class e {
	constructor(e) {
		this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
	}
	get hasCustomState() {
		return !!this.customState;
	}
	get state() {
		return this.customState || this.editor.state;
	}
	get commands() {
		let { rawCommands: e, editor: t, state: n } = this, { view: r } = t, { tr: i } = n, a = this.buildProps(i);
		return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, (...e) => {
			let n = t(...e)(a);
			return !i.getMeta("preventDispatch") && !this.hasCustomState && r.dispatch(i), n;
		}]));
	}
	get chain() {
		return () => this.createChain();
	}
	get can() {
		return () => this.createCan();
	}
	createChain(e, t = !0) {
		let { rawCommands: n, editor: r, state: i } = this, { view: a } = r, o = [], s = !!e, c = e || i.tr, l = () => (!s && t && !c.getMeta("preventDispatch") && !this.hasCustomState && a.dispatch(c), o.every((e) => e === !0)), u = {
			...Object.fromEntries(Object.entries(n).map(([e, n]) => [e, (...e) => {
				let r = this.buildProps(c, t), i = n(...e)(r);
				return o.push(i), u;
			}])),
			run: l
		};
		return u;
	}
	static createFakeChain() {
		let e = new Proxy({}, { get: (t, n) => {
			if (n !== "then") return n === "run" ? () => !1 : () => e;
		} });
		return e;
	}
	createCan(e) {
		let { rawCommands: t, state: n } = this, r = e || n.tr, i = this.buildProps(r, !1);
		return {
			...Object.fromEntries(Object.entries(t).map(([e, t]) => [e, (...e) => t(...e)({
				...i,
				dispatch: void 0
			})])),
			chain: () => this.createChain(r, !1)
		};
	}
	static createFallbackCan() {
		let t = e.createFakeChain();
		return new Proxy({ chain: () => t }, { get: (e, t) => {
			if (t !== "then") return t === "chain" ? e.chain : () => !1;
		} });
	}
	buildProps(e, t = !0) {
		let { rawCommands: n, editor: r, state: i } = this, { view: a } = r, o = {
			tr: e,
			editor: r,
			view: a,
			state: ld({
				state: i,
				transaction: e
			}),
			dispatch: t ? () => void 0 : void 0,
			chain: () => this.createChain(e, t),
			can: () => this.createCan(e),
			get commands() {
				return Object.fromEntries(Object.entries(n).map(([e, t]) => [e, (...e) => t(...e)(o)]));
			}
		};
		return o;
	}
}, dd = () => ({ editor: e, view: t }) => (requestAnimationFrame(() => {
	if (!e.isDestroyed) {
		var n;
		t.dom.blur(), (n = window) == null || (n = n.getSelection()) == null || n.removeAllRanges();
	}
}), !0), fd = (e = !0) => ({ commands: t }) => t.setContent("", { emitUpdate: e }), pd = () => ({ state: e, tr: t, dispatch: n }) => {
	let { selection: r } = t, { ranges: i } = r;
	return n && i.forEach(({ $from: n, $to: r }) => {
		e.doc.nodesBetween(n.pos, r.pos, (e, n) => {
			if (e.type.isText) return;
			let { doc: r, mapping: i } = t, a = r.resolve(i.map(n)), o = r.resolve(i.map(n + e.nodeSize)), s = a.blockRange(o);
			if (!s) return;
			let c = $r(s);
			if (e.type.isTextblock) {
				let { defaultType: e } = a.parent.contentMatchAt(a.index());
				t.setNodeMarkup(s.start, e);
			}
			(c || c === 0) && t.lift(s, c);
		});
	}), !0;
}, md = (e) => (t) => e(t), hd = () => ({ state: e, dispatch: t }) => Da(e, t), gd = (e, t) => ({ editor: n, tr: r }) => {
	let { state: i } = n, a = i.doc.slice(e.from, e.to);
	r.deleteRange(e.from, e.to);
	let o = r.mapping.map(t);
	return r.insert(o, a.content), r.setSelection(new L(r.doc.resolve(Math.max(o - 1, 0)))), !0;
}, _d = () => ({ tr: e, dispatch: t }) => {
	let { selection: n } = e, r = n.$anchor.node();
	if (r.content.size > 0) return !1;
	let i = e.selection.$anchor;
	for (let n = i.depth; n > 0; --n) if (i.node(n).type === r.type) {
		if (t) {
			let t = i.before(n), r = i.after(n);
			e.delete(t, r).scrollIntoView();
		}
		return !0;
	}
	return !1;
};
function W(e, t) {
	if (typeof e == "string") {
		if (!t.nodes[e]) throw Error(`There is no node type named '${e}'. Maybe you forgot to add the extension?`);
		return t.nodes[e];
	}
	return e;
}
var vd = (e) => ({ tr: t, state: n, dispatch: r }) => {
	let i = W(e, n.schema), a = t.selection.$anchor;
	for (let e = a.depth; e > 0; --e) if (a.node(e).type === i) {
		if (r) {
			let n = a.before(e), r = a.after(e);
			t.delete(n, r).scrollIntoView();
		}
		return !0;
	}
	return !1;
}, yd = (e) => ({ tr: t, dispatch: n }) => {
	let { from: r, to: i } = e;
	return n && t.delete(r, i), !0;
}, bd = (e) => e.content ? /^text(\*|\+)/.test(e.content) : !1, xd = (e, t, n) => {
	if (!e.parent.isInline || n === "left" && e.pos > e.start() || n === "right" && e.pos < e.end()) return e.pos;
	let r = t.nodes[e.parent.type.name].spec;
	return bd(r) ? n === "left" ? e.start() - 1 : e.end() + 1 : e.pos;
}, Sd = (e, t, n) => ({
	from: xd(e, n, "left"),
	to: xd(t, n, "right")
}), Cd = () => ({ state: e, dispatch: t }) => {
	if (e.selection.empty) return !1;
	if (t) {
		let n = e.tr, { ranges: r } = e.selection, i = n.steps.length;
		r.forEach((t) => {
			let r = n.mapping.slice(i), { from: a, to: o } = Sd(n.doc.resolve(r.map(t.$from.pos)), n.doc.resolve(r.map(t.$to.pos)), e.schema);
			n.deleteRange(a, o);
		}), n.selection.empty || n.setSelection(L.near(n.doc.resolve(n.selection.from))), n.scrollIntoView(), t(n);
	}
	return !0;
}, wd = () => ({ commands: e }) => e.keyboardShortcut("Enter"), Td = () => ({ state: e, dispatch: t }) => Ea(e, t);
function Ed(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}
function Dd(e, t, n = { strict: !0 }) {
	let r = Object.keys(t);
	return !r.length || r.every((r) => n.strict ? t[r] === e[r] : Ed(t[r]) ? t[r].test(e[r]) : t[r] === e[r]);
}
function Od(e, t, n = {}) {
	return e.find((e) => e.type === t && Dd(Object.fromEntries(Object.keys(n).map((t) => [t, e.attrs[t]])), n));
}
function kd(e, t, n = {}) {
	return !!Od(e, t, n);
}
function Ad(e, t, n) {
	if (!e || !t) return;
	let r = e.parent.childAfter(e.parentOffset);
	if (r.node && r.node.marks.some((e) => e.type === t) || (r = e.parent.childBefore(e.parentOffset)), !r.node || !r.node.marks.some((e) => e.type === t)) return;
	if (!n) {
		let e = r.node.marks.find((e) => e.type === t);
		e && (n = e.attrs);
	}
	if (!Od([...r.node.marks], t, n)) return;
	let i = r.index, a = e.start() + r.offset, o = i + 1, s = a + r.node.nodeSize;
	for (; i > 0 && kd([...e.parent.child(i - 1).marks], t, n);) --i, a -= e.parent.child(i).nodeSize;
	for (; o < e.parent.childCount && kd([...e.parent.child(o).marks], t, n);) s += e.parent.child(o).nodeSize, o += 1;
	return {
		from: a,
		to: s
	};
}
function jd(e, t) {
	if (typeof e == "string") {
		if (!t.marks[e]) throw Error(`There is no mark type named '${e}'. Maybe you forgot to add the extension?`);
		return t.marks[e];
	}
	return e;
}
var Md = (e, t) => ({ tr: n, state: r, dispatch: i }) => {
	let a = jd(e, r.schema), { doc: o, selection: s } = n, { $from: c, from: l, to: u } = s;
	if (i) {
		let e = Ad(c, a, t);
		if (e && e.from <= l && e.to >= u) {
			let t = L.create(o, e.from, e.to);
			n.setSelection(t);
		}
	}
	return !0;
}, Nd = (e) => (t) => {
	let n = typeof e == "function" ? e(t) : e;
	for (let e = 0; e < n.length; e += 1) if (n[e](t)) return !0;
	return !1;
};
function Pd(e) {
	return e instanceof L;
}
function Fd(e = 0, t = 0, n = 0) {
	return Math.min(Math.max(e, t), n);
}
function Id(e, t = null) {
	if (!t) return null;
	let n = I.atStart(e), r = I.atEnd(e);
	if (t === "start" || t === !0) return n;
	if (t === "end") return r;
	let i = n.from, a = r.to;
	return t === "all" ? L.create(e, Fd(0, i, a), Fd(e.content.size, i, a)) : L.create(e, Fd(t, i, a), Fd(t, i, a));
}
function Ld() {
	return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Rd() {
	return [
		"iPad Simulator",
		"iPhone Simulator",
		"iPod Simulator",
		"iPad",
		"iPhone",
		"iPod"
	].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function zd() {
	return typeof navigator < "u" && /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
var Bd = (e = null, t = {}) => ({ editor: n, view: r, tr: i, dispatch: a }) => {
	t = {
		scrollIntoView: !0,
		...t
	};
	let o = () => {
		(Rd() || Ld()) && r.dom.focus(), zd() && !Rd() && !Ld() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
			n.isDestroyed || (r.focus(), t?.scrollIntoView && n.commands.scrollIntoView());
		});
	};
	try {
		if (r.hasFocus() && e === null || e === !1) return !0;
	} catch {
		return !1;
	}
	if (a && e === null && !Pd(n.state.selection)) return o(), !0;
	let s = Id(i.doc, e) || n.state.selection, c = n.state.selection.eq(s);
	return a && (c || i.setSelection(s), c && i.storedMarks && i.setStoredMarks(i.storedMarks), o()), !0;
}, Vd = (e, t) => (n) => e.every((e, r) => t(e, {
	...n,
	index: r
})), Hd = (e, t) => ({ tr: n, commands: r }) => r.insertContentAt({
	from: n.selection.from,
	to: n.selection.to
}, e, t), Ud = (e) => {
	let t = e.childNodes;
	for (let n = t.length - 1; n >= 0; --n) {
		let r = t[n];
		r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? e.removeChild(r) : r.nodeType === 1 && Ud(r);
	}
	return e;
};
function Wd(e) {
	if (typeof window > "u") throw Error("[tiptap error]: there is no window object available, so this function cannot be used");
	let t = `<body>${e}</body>`, n = new window.DOMParser().parseFromString(t, "text/html").body;
	return Ud(n);
}
function Gd(e) {
	return typeof e?.nodesBetween == "function";
}
function Kd(e, t, n) {
	if (Gd(e)) return e;
	let r = typeof e == "object" && !!e;
	n = {
		slice: !0,
		parseOptions: {},
		...n
	};
	let i = typeof e == "string";
	if (r) try {
		if (Array.isArray(e) && e.length > 0) return M.fromArray(e.map((e) => t.nodeFromJSON(e)));
		let r = t.nodeFromJSON(e);
		return n.errorOnInvalidContent && r.check(), r;
	} catch (r) {
		if (n.errorOnInvalidContent) throw Error("[tiptap error]: Invalid JSON content", { cause: r });
		return console.warn("[tiptap warn]: Invalid content.", "Passed value:", e, "Error:", r), Kd("", t, n);
	}
	if (i) {
		if (n.errorOnInvalidContent) {
			let r = !1, i = "", a = new er({
				topNode: t.spec.topNode,
				marks: t.spec.marks,
				nodes: t.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
					content: "inline*",
					group: "block",
					parseDOM: [{
						tag: "*",
						getAttrs: (e) => (r = !0, i = typeof e == "string" ? e : e.outerHTML, null)
					}]
				} })
			});
			if (n.slice ? ir.fromSchema(a).parseSlice(Wd(e), n.parseOptions) : ir.fromSchema(a).parse(Wd(e), n.parseOptions), n.errorOnInvalidContent && r) throw Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ Error(`Invalid element found: ${i}`) });
		}
		let r = ir.fromSchema(t);
		return n.slice ? r.parseSlice(Wd(e), n.parseOptions).content : r.parse(Wd(e), n.parseOptions);
	}
	return Kd("", t, n);
}
function qd(e) {
	return !("type" in e);
}
function Jd(e, t, n) {
	let r = e.steps.length - 1;
	if (r < t) return;
	let i = e.steps[r];
	if (!(i instanceof Kr || i instanceof qr)) return;
	let a = e.mapping.maps[r], o = 0;
	a.forEach((e, t, n, r) => {
		o === 0 && (o = r);
	}), e.setSelection(I.near(e.doc.resolve(o), n));
}
var Yd = (e, t, n) => ({ tr: r, dispatch: i, editor: a }) => {
	if (i) {
		n = {
			parseOptions: a.options.parseOptions,
			updateSelection: !0,
			applyInputRules: !1,
			applyPasteRules: !1,
			...n
		};
		let i, o = (e) => {
			a.emit("contentError", {
				editor: a,
				error: e,
				disableCollaboration: () => {
					"collaboration" in a.storage && typeof a.storage.collaboration == "object" && a.storage.collaboration && (a.storage.collaboration.isDisabled = !0);
				}
			});
		}, s = {
			preserveWhitespace: "full",
			...n.parseOptions
		};
		if (!n.errorOnInvalidContent && !a.options.enableContentCheck && a.options.emitContentError) try {
			Kd(t, a.schema, {
				parseOptions: s,
				errorOnInvalidContent: !0
			});
		} catch (e) {
			o(e);
		}
		try {
			i = Kd(t, a.schema, {
				parseOptions: s,
				errorOnInvalidContent: n.errorOnInvalidContent ?? a.options.enableContentCheck
			});
		} catch (e) {
			return o(e), !1;
		}
		let { from: c, to: l } = typeof e == "number" ? {
			from: e,
			to: e
		} : {
			from: e.from,
			to: e.to
		}, u = !0, d = !0, f = qd(i) ? i.content : [i];
		if (f.forEach((e) => {
			e.check(), u = u ? e.isText && e.marks.length === 0 : !1, d = d ? e.isBlock : !1;
		}), c === l && d) {
			let { parent: e } = r.doc.resolve(c);
			e.isTextblock && !e.type.spec.code && !e.childCount && (--c, l += 1);
		}
		let p;
		if (u) p = Array.isArray(t) ? t.map((e) => e.text || "").join("") : Gd(t) ? f.map((e) => e.text ?? "").join("") : typeof t == "object" && t && t.text ? t.text : t, r.insertText(p, c, l);
		else {
			p = M.from(f);
			let e = r.doc.resolve(c), t = e.node(), n = e.parentOffset === 0, i = t.isText || t.isTextblock, a = t.content.size > 0;
			n && i && a && d && (c = Math.max(0, c - 1)), r.replaceWith(c, l, f);
		}
		n.updateSelection && Jd(r, r.steps.length - 1, -1), n.applyInputRules && r.setMeta("applyInputRules", {
			from: c,
			text: p
		}), n.applyPasteRules && r.setMeta("applyPasteRules", {
			from: c,
			text: p
		});
	}
	return !0;
};
function Xd(e) {
	for (let t = 0; t < e.edgeCount; t += 1) {
		let { type: n } = e.edge(t);
		if (n.isTextblock && !n.hasRequiredAttrs()) return n;
	}
	return null;
}
var Zd = (e = {}) => ({ tr: t, dispatch: n, editor: r }) => {
	let { pos: i, attrs: a, content: o, updateSelection: s = !0 } = e, c;
	c = typeof i == "number" ? t.doc.resolve(i) : i || t.selection.$from;
	let l = Xd(c.parent.contentMatchAt(c.index()));
	if (!l) return !1;
	let u = Object.keys(l.spec.attrs || {}), d = a ? Object.fromEntries(Object.entries(a).filter(([e]) => u.includes(e))) : {}, f;
	if (o) {
		let e = Kd(o, r.schema);
		f = l.createAndFill(d, e);
	} else f = l.createAndFill(d);
	return f ? (n && (t.insert(c.pos, f), s && Jd(t, t.steps.length - 1, -1)), !0) : !1;
}, Qd = () => ({ state: e, dispatch: t }) => xa(e, t), $d = () => ({ state: e, dispatch: t }) => Sa(e, t), ef = () => ({ state: e, dispatch: t }) => ua(e, t), tf = () => ({ state: e, dispatch: t }) => va(e, t), nf = (e, t) => {
	let n = e.resolve(t), r = n.nodeBefore, i = n.nodeAfter;
	return !r || !i ? !1 : !r.type.spec.isolating && !i.type.spec.isolating;
}, rf = () => ({ state: e, dispatch: t, tr: n }) => {
	try {
		let r = gi(e.doc, e.selection.$from.pos, -1);
		return r == null || !nf(e.doc, r) ? !1 : (n.join(r, 2), t && t(n), !0);
	} catch {
		return !1;
	}
}, af = () => ({ state: e, dispatch: t, tr: n }) => {
	try {
		let r = gi(e.doc, e.selection.$from.pos, 1);
		return r == null || !nf(e.doc, r) ? !1 : (n.join(r, 2), t && t(n), !0);
	} catch {
		return !1;
	}
}, of = () => ({ state: e, dispatch: t }) => da(e, t), sf = () => ({ state: e, dispatch: t }) => fa(e, t);
function cf() {
	return typeof navigator < "u" && /Mac/.test(navigator.platform);
}
function lf(e) {
	let t = e.split(/-(?!$)/), n = t[t.length - 1];
	n === "Space" && (n = " ");
	let r, i, a, o;
	for (let e = 0; e < t.length - 1; e += 1) {
		let n = t[e];
		if (/^(cmd|meta|m)$/i.test(n)) o = !0;
		else if (/^a(lt)?$/i.test(n)) r = !0;
		else if (/^(c|ctrl|control)$/i.test(n)) i = !0;
		else if (/^s(hift)?$/i.test(n)) a = !0;
		else if (/^mod$/i.test(n)) Rd() || cf() ? o = !0 : i = !0;
		else throw Error(`Unrecognized modifier name: ${n}`);
	}
	return r && (n = `Alt-${n}`), i && (n = `Ctrl-${n}`), o && (n = `Meta-${n}`), a && (n = `Shift-${n}`), n;
}
var uf = (e) => ({ editor: t, view: n, tr: r, dispatch: i }) => {
	let a = lf(e).split(/-(?!$)/), o = a.find((e) => ![
		"Alt",
		"Ctrl",
		"Meta",
		"Shift"
	].includes(e)), s = new KeyboardEvent("keydown", {
		key: o === "Space" ? " " : o,
		altKey: a.includes("Alt"),
		ctrlKey: a.includes("Ctrl"),
		metaKey: a.includes("Meta"),
		shiftKey: a.includes("Shift"),
		bubbles: !0,
		cancelable: !0
	});
	return t.captureTransaction(() => {
		n.someProp("handleKeyDown", (e) => e(n, s));
	})?.steps.forEach((e) => {
		let t = e.map(r.mapping);
		t && i && r.maybeStep(t);
	}), !0;
};
function df(e, t, n = {}) {
	let { from: r, to: i, empty: a } = e.selection, o = t ? W(t, e.schema) : null, s = [];
	e.doc.nodesBetween(r, i, (e, t) => {
		if (e.isText) return;
		let n = Math.max(r, t), a = Math.min(i, t + e.nodeSize);
		s.push({
			node: e,
			from: n,
			to: a
		});
	});
	let c = i - r, l = s.filter((e) => !o || o.name === e.node.type.name).filter((e) => Dd(e.node.attrs, n, { strict: !1 }));
	return a ? !!l.length : l.reduce((e, t) => e + t.to - t.from, 0) >= c;
}
var ff = (e, t = {}) => ({ state: n, dispatch: r }) => df(n, W(e, n.schema), t) ? Ca(n, r) : !1, pf = () => ({ state: e, dispatch: t }) => Oa(e, t), mf = (e) => ({ state: t, dispatch: n }) => Ja(W(e, t.schema))(t, n), hf = () => ({ state: e, dispatch: t }) => wa(e, t);
function gf(e, t) {
	return t.nodes[e] ? "node" : t.marks[e] ? "mark" : null;
}
function _f(e, t) {
	let n = typeof t == "string" ? [t] : t;
	return Object.keys(e).reduce((t, r) => (n.includes(r) || (t[r] = e[r]), t), {});
}
var vf = (e, t) => ({ tr: n, state: r, dispatch: i }) => {
	let a = null, o = null, s = gf(typeof e == "string" ? e : e.name, r.schema);
	if (!s) return !1;
	s === "node" && (a = W(e, r.schema)), s === "mark" && (o = jd(e, r.schema));
	let c = !1;
	return n.selection.ranges.forEach((e) => {
		r.doc.nodesBetween(e.$from.pos, e.$to.pos, (e, r) => {
			a && a === e.type && (c = !0, i && n.setNodeMarkup(r, void 0, _f(e.attrs, t))), o && e.marks.length && e.marks.forEach((a) => {
				o === a.type && (c = !0, i && n.addMark(r, r + e.nodeSize, o.create(_f(a.attrs, t))));
			});
		});
	}), c;
}, yf = () => ({ tr: e, dispatch: t }) => (t && e.scrollIntoView(), !0), bf = () => ({ tr: e, dispatch: t }) => {
	if (t) {
		let t = new Ki(e.doc);
		e.setSelection(t);
	}
	return !0;
}, xf = () => ({ state: e, dispatch: t }) => ha(e, t), Sf = () => ({ state: e, dispatch: t }) => ya(e, t), Cf = () => ({ state: e, dispatch: t }) => ja(e, t), wf = () => ({ state: e, dispatch: t }) => La(e, t), Tf = () => ({ state: e, dispatch: t }) => Ia(e, t);
function Ef(e, t, n = {}, r = {}) {
	return Kd(e, t, {
		slice: !1,
		parseOptions: n,
		errorOnInvalidContent: r.errorOnInvalidContent
	});
}
var Df = (e, { errorOnInvalidContent: t, emitUpdate: n = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: a, dispatch: o, commands: s }) => {
	let { doc: c } = a;
	if (r.preserveWhitespace !== "full") {
		let s = Ef(e, i.schema, r, { errorOnInvalidContent: t ?? i.options.enableContentCheck });
		if (o) {
			let e = qd(s) ? s.content : [s];
			a.replaceWith(0, c.content.size, e).setMeta("preventUpdate", !n);
		}
		return !0;
	}
	return o && a.setMeta("preventUpdate", !n), s.insertContentAt({
		from: 0,
		to: c.content.size
	}, e, {
		parseOptions: r,
		errorOnInvalidContent: t ?? i.options.enableContentCheck
	});
};
function Of(e, t) {
	let n = jd(t, e.schema), { from: r, to: i, empty: a } = e.selection, o = [];
	a ? (e.storedMarks && o.push(...e.storedMarks), o.push(...e.selection.$head.marks())) : e.doc.nodesBetween(r, i, (e) => {
		o.push(...e.marks);
	});
	let s = o.find((e) => e.type.name === n.name);
	return s ? { ...s.attrs } : {};
}
function kf(e, t) {
	let n = new zi(e);
	return t.forEach((e) => {
		e.steps.forEach((e) => {
			n.step(e);
		});
	}), n;
}
function Af(e, t) {
	let n = [];
	return e.descendants((e, r) => {
		t(e) && n.push({
			node: e,
			pos: r
		});
	}), n;
}
function jf(e, t, n) {
	let r = [];
	return e.nodesBetween(t.from, t.to, (e, t) => {
		n(e) && r.push({
			node: e,
			pos: t
		});
	}), r;
}
function Mf(e, t) {
	for (let n = e.depth; n > 0; --n) {
		let r = e.node(n);
		if (t(r)) return {
			pos: n > 0 ? e.before(n) : 0,
			start: e.start(n),
			depth: n,
			node: r
		};
	}
}
function Nf(e) {
	return (t) => Mf(t.$from, e);
}
function G(e, t, n) {
	return e.config[t] === void 0 && e.parent ? G(e.parent, t, n) : typeof e.config[t] == "function" ? e.config[t].bind({
		...n,
		parent: e.parent ? G(e.parent, t, n) : null
	}) : e.config[t];
}
function Pf(e) {
	return e.map((e) => {
		let t = G(e, "addExtensions", {
			name: e.name,
			options: e.options,
			storage: e.storage
		});
		return t ? [e, ...Pf(t())] : e;
	}).flat(10);
}
function Ff(e, t) {
	let n = vr.fromSchema(t).serializeFragment(e), r = document.implementation.createHTMLDocument().createElement("div");
	return r.appendChild(n), r.innerHTML;
}
function If(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = n.get(t.type) ?? /* @__PURE__ */ new Map();
		e.set(t.name, t), n.set(t.type, e);
	}
	return [...Object.values(t.nodes), ...Object.values(t.marks)].flatMap((e) => Object.entries(e.spec.attrs ?? {}).map(([t, r]) => {
		let i = n.get(e.name)?.get(t), a = Object.hasOwn(r, "default");
		return {
			type: e.name,
			name: t,
			attribute: {
				rendered: !0,
				renderHTML: null,
				parseHTML: null,
				keepOnSplit: !0,
				...i?.attribute,
				default: r.default,
				isRequired: !a,
				validate: r.validate
			}
		};
	}));
}
var Lf = {
	content: "string",
	marks: "string",
	group: "string",
	inline: "boolean",
	atom: "boolean",
	selectable: "boolean",
	draggable: "boolean",
	code: "boolean",
	whitespace: ["pre", "normal"],
	definingAsContext: "boolean",
	definingForContent: "boolean",
	defining: "boolean",
	isolating: "boolean",
	linebreakReplacement: "boolean"
}, Rf = {
	inclusive: "boolean",
	excludes: "string",
	group: "string",
	spanning: "boolean",
	code: "boolean"
};
function zf(e, t, n) {
	return Object.fromEntries(Object.entries(t).flatMap(([t, r]) => {
		let i = e[t];
		if (i === void 0) return [];
		if (!(typeof r == "string" ? typeof i === r : typeof i == "string" && r.includes(i))) throw RangeError(`Invalid schemaSpec field '${n}.${t}'`);
		return [[t, i]];
	}));
}
function Bf(e, t, n, r) {
	return {
		...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "attrs" && !Object.hasOwn(r, e))),
		...zf(n, r, e),
		attrs: n.attrs
	};
}
function Vf(e, t, n) {
	for (let r of Object.keys(t)) if (!Object.hasOwn(e, r)) throw RangeError(`schemaSpec requires a local ${n} extension named '${r}'`);
	for (let r of Object.keys(e)) if (!Object.hasOwn(t, r)) throw RangeError(`Local ${n} extension '${r}' is not in schemaSpec`);
}
function Hf(e, t) {
	Vf(e.nodes, t.nodes, "node"), Vf(e.marks, t.marks, "mark");
	let n = t.spec.nodes, r = t.spec.marks;
	return t.spec.nodes.forEach((t, r) => {
		n = n.update(t, Bf(t, e.nodes[t], r, Lf));
	}), t.spec.marks.forEach((t, n) => {
		r = r.update(t, Bf(t, e.marks[t], n, Rf));
	}), {
		topNode: t.topNodeType.name,
		nodes: n,
		marks: r
	};
}
function Uf(e) {
	let t = e.filter((t, n) => e.indexOf(t) !== n);
	return Array.from(new Set(t));
}
function Wf(e) {
	return {
		baseExtensions: e.filter((e) => e.type === "extension"),
		nodeExtensions: e.filter((e) => e.type === "node"),
		markExtensions: e.filter((e) => e.type === "mark")
	};
}
function Gf(e) {
	let t = [], { nodeExtensions: n, markExtensions: r } = Wf(e), i = [...n, ...r], a = {
		default: null,
		validate: void 0,
		rendered: !0,
		renderHTML: null,
		parseHTML: null,
		keepOnSplit: !0,
		isRequired: !1
	}, o = n.filter((e) => e.name !== "text").map((e) => e.name), s = r.map((e) => e.name), c = [...o, ...s];
	return e.forEach((e) => {
		let n = G(e, "addGlobalAttributes", {
			name: e.name,
			options: e.options,
			storage: e.storage,
			extensions: i
		});
		n && n().forEach((e) => {
			let n;
			n = Array.isArray(e.types) ? e.types : e.types === "*" ? c : e.types === "nodes" ? o : e.types === "marks" ? s : [], n.forEach((n) => {
				Object.entries(e.attributes).forEach(([e, r]) => {
					t.push({
						type: n,
						name: e,
						attribute: {
							...a,
							...r
						}
					});
				});
			});
		});
	}), i.forEach((e) => {
		let n = G(e, "addAttributes", {
			name: e.name,
			options: e.options,
			storage: e.storage
		});
		if (!n) return;
		let r = n();
		Object.entries(r).forEach(([n, r]) => {
			let i = {
				...a,
				...r
			};
			typeof i?.default == "function" && (i.default = i.default()), i?.isRequired && i?.default === void 0 && delete i.default, t.push({
				type: e.name,
				name: n,
				attribute: i
			});
		});
	}), t;
}
function Kf(e) {
	return typeof e == "function";
}
function K(e, t = void 0, ...n) {
	return Kf(e) ? t ? e.bind(t)(...n) : e(...n) : e;
}
function qf(e = {}) {
	return Object.keys(e).length === 0 && e.constructor === Object;
}
function Jf(e) {
	let t = [], n = "", r = !1, i = !1, a = 0, o = e.length;
	for (let s = 0; s < o; s += 1) {
		let o = e[s];
		if (o === "'" && !i) r = !r, n += o;
		else if (o === "\"" && !r) i = !i, n += o;
		else {
			if (!r && !i) {
				if (o === "(") {
					a += 1, n += o;
					continue;
				}
				if (o === ")" && a > 0) {
					--a, n += o;
					continue;
				}
				if (o === ";" && a === 0) {
					t.push(n), n = "";
					continue;
				}
			}
			n += o;
		}
	}
	return n && t.push(n), t;
}
function Yf(e) {
	let t = [], n = Jf(e || ""), r = n.length;
	for (let e = 0; e < r; e += 1) {
		let r = n[e], i = r.indexOf(":");
		if (i === -1) continue;
		let a = r.slice(0, i).trim(), o = r.slice(i + 1).trim();
		a && o && t.push([a, o]);
	}
	return t;
}
function q(...e) {
	return e.filter((e) => !!e).reduce((e, t) => {
		let n = { ...e };
		return Object.entries(t).forEach(([e, t]) => {
			if (e === "__proto__") Object.defineProperty(n, e, {
				configurable: !0,
				enumerable: !0,
				value: t,
				writable: !0
			});
			else if (!n[e]) n[e] = t;
			else if (e === "class") {
				let r = t ? String(t).split(" ") : [], i = n[e] ? n[e].split(" ") : [], a = r.filter((e) => !i.includes(e));
				n[e] = [...i, ...a].join(" ");
			} else if (e === "style") {
				let r = new Map([...Yf(n[e]), ...Yf(t)]);
				n[e] = Array.from(r.entries()).map(([e, t]) => `${e}: ${t}`).join("; ");
			} else n[e] = t;
		}), n;
	}, {});
}
function Xf(e, t) {
	return t.filter((t) => t.type === e.type.name).filter((e) => e.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(e.attrs) || {} : { [t.name]: e.attrs[t.name] }).reduce((e, t) => q(e, t), {});
}
function Zf(e) {
	return typeof e == "string" ? e.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(e) : e === "true" || e !== "false" && e : e;
}
function Qf(e, t) {
	return "style" in e ? e : {
		...e,
		getAttrs: (n) => {
			let r = e.getAttrs ? e.getAttrs(n) : e.attrs;
			if (r === !1) return !1;
			let i = t.reduce((e, t) => {
				let r = t.attribute.parseHTML ? t.attribute.parseHTML(n) : Zf(n.getAttribute(t.name));
				return r == null ? e : {
					...e,
					[t.name]: r
				};
			}, {});
			return {
				...r,
				...i
			};
		}
	};
}
function $f(e) {
	return Object.fromEntries(Object.entries(e).filter(([e, t]) => e === "attrs" && qf(t) ? !1 : t != null));
}
function ep(e) {
	var t, n;
	let r = {};
	return !(e != null && (t = e.attribute) != null && t.isRequired) && "default" in (e?.attribute || {}) && (r.default = e.attribute.default), (e == null || (n = e.attribute) == null ? void 0 : n.validate) !== void 0 && (r.validate = e.attribute.validate), [e.name, r];
}
function tp(e, t, n = Gf(e)) {
	let { nodeExtensions: r, markExtensions: i } = Wf(e);
	return {
		topNode: r.find((e) => G(e, "topNode"))?.name,
		nodes: Object.fromEntries(r.map((r) => {
			let i = n.filter((e) => e.type === r.name), a = {
				name: r.name,
				options: r.options,
				storage: r.storage,
				editor: t
			}, o = $f({
				...e.reduce((e, t) => {
					let n = G(t, "extendNodeSchema", a);
					return {
						...e,
						...n ? n(r) : {}
					};
				}, {}),
				content: K(G(r, "content", a)),
				marks: K(G(r, "marks", a)),
				group: K(G(r, "group", a)),
				inline: K(G(r, "inline", a)),
				atom: K(G(r, "atom", a)),
				selectable: K(G(r, "selectable", a)),
				draggable: K(G(r, "draggable", a)),
				code: K(G(r, "code", a)),
				whitespace: K(G(r, "whitespace", a)),
				linebreakReplacement: K(G(r, "linebreakReplacement", a)),
				defining: K(G(r, "defining", a)),
				isolating: K(G(r, "isolating", a)),
				attrs: Object.fromEntries(i.map(ep))
			}), s = K(G(r, "parseHTML", a));
			s && (o.parseDOM = s.map((e) => Qf(e, i)));
			let c = G(r, "renderHTML", a);
			c && (o.toDOM = (e) => c({
				node: e,
				HTMLAttributes: Xf(e, i)
			}));
			let l = G(r, "renderText", a);
			return l && (o.toText = l), [r.name, o];
		})),
		marks: Object.fromEntries(i.map((r) => {
			let i = n.filter((e) => e.type === r.name), a = {
				name: r.name,
				options: r.options,
				storage: r.storage,
				editor: t
			}, o = $f({
				...e.reduce((e, t) => {
					let n = G(t, "extendMarkSchema", a);
					return {
						...e,
						...n ? n(r) : {}
					};
				}, {}),
				inclusive: K(G(r, "inclusive", a)),
				excludes: K(G(r, "excludes", a)),
				group: K(G(r, "group", a)),
				spanning: K(G(r, "spanning", a)),
				code: K(G(r, "code", a)),
				attrs: Object.fromEntries(i.map(ep))
			}), s = K(G(r, "parseHTML", a));
			s && (o.parseDOM = s.map((e) => Qf(e, i)));
			let c = G(r, "renderHTML", a);
			return c && (o.toDOM = (e) => c({
				mark: e,
				HTMLAttributes: Xf(e, i)
			})), [r.name, o];
		}))
	};
}
function np(e, t, n) {
	if (n === void 0) return new er(tp(e, t));
	let r = Uf(e.filter((e) => e.type !== "extension").map((e) => e.name));
	if (r.length) throw RangeError(`Duplicate local schema types: ${r.join(", ")}`);
	let i = new er(n);
	return new er(Hf(tp(e, t, If(Gf(e), i)), i));
}
function rp(e) {
	return e.sort((e, t) => {
		let n = G(e, "priority") || 100, r = G(t, "priority") || 100;
		return n > r ? -1 : +(n < r);
	});
}
function ip(e) {
	let t = rp(Pf(e)), n = Uf(t.map((e) => e.name));
	return n.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${n.map((e) => `'${e}'`).join(", ")}]. This can lead to issues.`), t;
}
function ap(e, t, n) {
	let { from: r, to: i } = t, { blockSeparator: a = "\n\n", textSerializers: o = {} } = n || {}, s = "";
	return e.nodesBetween(r, i, (e, n, c, l) => {
		e.isBlock && n > r && (s += a);
		let u = o?.[e.type.name];
		if (u) return c && (s += u({
			node: e,
			pos: n,
			parent: c,
			index: l,
			range: t
		})), !1;
		if (e.isText) {
			var d;
			s += e == null || (d = e.text) == null ? void 0 : d.slice(Math.max(r, n) - n, i - n);
		}
	}), s;
}
function op(e, t) {
	return ap(e, {
		from: 0,
		to: e.content.size
	}, t);
}
function sp(e) {
	return Object.fromEntries(Object.entries(e.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function cp(e, t) {
	let n = W(t, e.schema), { from: r, to: i } = e.selection, a = [];
	e.doc.nodesBetween(r, i, (e) => {
		a.push(e);
	});
	let o = a.reverse().find((e) => e.type.name === n.name);
	return o ? { ...o.attrs } : {};
}
function lp(e, t) {
	let n = gf(typeof t == "string" ? t : t.name, e.schema);
	return n === "node" ? cp(e, t) : n === "mark" ? Of(e, t) : {};
}
function up(e, t = JSON.stringify) {
	let n = {};
	return e.filter((e) => {
		let r = t(e);
		return Object.prototype.hasOwnProperty.call(n, r) ? !1 : n[r] = !0;
	});
}
function dp(e) {
	let t = up(e);
	return t.length === 1 ? t : t.filter((e, n) => !t.filter((e, t) => t !== n).some((t) => e.oldRange.from >= t.oldRange.from && e.oldRange.to <= t.oldRange.to && e.newRange.from >= t.newRange.from && e.newRange.to <= t.newRange.to));
}
function fp(e) {
	let { mapping: t, steps: n } = e, r = [];
	return t.maps.forEach((e, i) => {
		let a = [];
		if (e.ranges.length) e.forEach((e, t) => {
			a.push({
				from: e,
				to: t
			});
		});
		else {
			let { from: e, to: t } = n[i];
			if (e === void 0 || t === void 0) return;
			a.push({
				from: e,
				to: t
			});
		}
		a.forEach(({ from: e, to: n }) => {
			let a = t.slice(i).map(e, -1), o = t.slice(i).map(n), s = t.invert().map(a, -1), c = t.invert().map(o);
			r.push({
				oldRange: {
					from: s,
					to: c
				},
				newRange: {
					from: a,
					to: o
				}
			});
		});
	}), dp(r);
}
function pp(e, t, n) {
	let r = [];
	return e === t ? n.resolve(e).marks().forEach((t) => {
		let i = Ad(n.resolve(e), t.type);
		i && r.push({
			mark: t,
			...i
		});
	}) : n.nodesBetween(e, t, (e, t) => {
		e && e?.nodeSize !== void 0 && r.push(...e.marks.map((n) => ({
			from: t,
			to: t + e.nodeSize,
			mark: n
		})));
	}), r;
}
var mp = (e, t, n, r = 20) => {
	let i = e.doc.resolve(n), a = r, o = null;
	for (; a > 0 && o === null;) {
		let e = i.node(a);
		e?.type.name === t ? o = e : --a;
	}
	return [o, a];
}, hp = (e) => {
	let t = e.depth - 1;
	if (t < 0) return null;
	let n = e.index(t);
	return n === 0 ? null : e.node(t).child(n - 1);
};
function gp(e, t) {
	return t.nodes[e] || t.marks[e] || null;
}
function _p(e, t, n) {
	return Object.fromEntries(Object.entries(n).filter(([n]) => {
		let r = e.find((e) => e.type === t && e.name === n);
		return r ? r.attribute.keepOnSplit : !1;
	}));
}
var vp = (e, t = 500) => {
	let n = "", r = e.parentOffset;
	return e.parent.nodesBetween(Math.max(0, r - t), r, (e, t, i, a) => {
		var o;
		let s = (o = e.type.spec).toText?.call(o, {
			node: e,
			pos: t,
			parent: i,
			index: a
		}) || e.textContent || "%leaf%";
		n += e.isAtom && !e.isText ? s : s.slice(0, Math.max(0, r - t));
	}), n;
};
function yp(e, t, n = {}) {
	let { empty: r, ranges: i } = e.selection, a = t ? jd(t, e.schema) : null;
	if (r) return !!(e.storedMarks || e.selection.$from.marks()).filter((e) => !a || a.name === e.type.name).find((e) => Dd(e.attrs, n, { strict: !1 }));
	let o = 0, s = [];
	if (i.forEach(({ $from: t, $to: n }) => {
		let r = t.pos, i = n.pos;
		e.doc.nodesBetween(r, i, (e, t) => {
			if (a && e.inlineContent && !e.type.allowsMarkType(a)) return !1;
			if (!e.isText && !e.marks.length) return;
			let n = Math.max(r, t), c = Math.min(i, t + e.nodeSize), l = c - n;
			o += l, s.push(...e.marks.map((e) => ({
				mark: e,
				from: n,
				to: c
			})));
		});
	}), o === 0) return !1;
	let c = s.filter((e) => !a || a.name === e.mark.type.name).filter((e) => Dd(e.mark.attrs, n, { strict: !1 })).reduce((e, t) => e + t.to - t.from, 0), l = s.filter((e) => !a || e.mark.type !== a && e.mark.type.excludes(a)).reduce((e, t) => e + t.to - t.from, 0);
	return (c > 0 ? c + l : c) >= o;
}
function bp(e, t, n = {}) {
	if (!t) return df(e, null, n) || yp(e, null, n);
	let r = gf(t, e.schema);
	return r === "node" ? df(e, t, n) : r === "mark" && yp(e, t, n);
}
var xp = (e, t) => {
	let { $from: n, $to: r, $anchor: i } = e.selection;
	if (t) {
		let n = Nf((e) => e.type.name === t)(e.selection);
		if (!n) return !1;
		let r = e.doc.resolve(n.pos + 1);
		return i.pos + 1 === r.end();
	}
	return !(r.parentOffset < r.parent.nodeSize - 2 || n.pos !== r.pos);
}, Sp = (e) => {
	let { $from: t, $to: n } = e.selection;
	return !(t.parentOffset > 0 || t.pos !== n.pos);
};
function Cp(e, t) {
	return Array.isArray(t) ? t.some((t) => (typeof t == "string" ? t : t.name) === e.name) : t;
}
function wp(e, t) {
	let { nodeExtensions: n } = Wf(t), r = n.find((t) => t.name === e);
	if (!r) return !1;
	let i = K(G(r, "group", {
		name: r.name,
		options: r.options,
		storage: r.storage
	}));
	return typeof i == "string" && i.split(" ").includes("list");
}
function Tp(e, { checkChildren: t = !0, ignoreWhitespace: n = !1 } = {}) {
	if (n) {
		if (e.type.name === "hardBreak") return !0;
		if (e.isText) return !/\S/.test(e.text ?? "");
	}
	if (e.isText) return !e.text;
	if (e.isAtom || e.isLeaf) return !1;
	if (e.content.childCount === 0) return !0;
	if (t) {
		let r = !0;
		return e.content.forEach((e) => {
			r !== !1 && (Tp(e, {
				ignoreWhitespace: n,
				checkChildren: t
			}) || (r = !1));
		}), r;
	}
	return !1;
}
function Ep(e) {
	return e instanceof R;
}
function Dp(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return typeof t.apply == "function" && typeof t.getMap == "function" && typeof t.invert == "function" && typeof t.map == "function" && typeof t.merge == "function" && typeof t.toJSON == "function";
}
function Op(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	if (!Dp(t)) return !1;
	let n = t.toJSON();
	return !(typeof n != "object" || !n || n.stepType !== "replace");
}
var kp = class e {
	constructor(e) {
		this.position = e;
	}
	static fromJSON(t) {
		return new e(t.position);
	}
	toJSON() {
		return { position: this.position };
	}
};
function Ap(e, t) {
	let n = t.mapping.mapResult(e.position);
	return {
		position: new kp(n.pos),
		mapResult: n
	};
}
function jp(e) {
	return new kp(e);
}
function Mp(e, t, n) {
	let { selection: r } = t, i = null;
	if (Pd(r) && (i = r.$cursor), i) {
		let t = e.storedMarks ?? i.marks();
		return i.parent.type.allowsMarkType(n) && (!!n.isInSet(t) || !t.some((e) => e.type.excludes(n)));
	}
	let { ranges: a } = r;
	return a.some(({ $from: t, $to: r }) => {
		let i = t.depth === 0 && e.doc.inlineContent && e.doc.type.allowsMarkType(n);
		return e.doc.nodesBetween(t.pos, r.pos, (e, t, r) => {
			if (i) return !1;
			if (e.isInline) {
				let t = !r || r.type.allowsMarkType(n), a = !!n.isInSet(e.marks) || !e.marks.some((e) => e.type.excludes(n));
				i = t && a;
			}
			return !i;
		}), i;
	});
}
var Np = (e, t = {}) => ({ tr: n, state: r, dispatch: i }) => {
	let { selection: a } = n, { empty: o, ranges: s } = a, c = jd(e, r.schema);
	if (i) {
		if (o) {
			let e = Of(r, c);
			n.addStoredMark(c.create({
				...e,
				...t
			}));
		} else s.forEach((e) => {
			let i = e.$from.pos, a = e.$to.pos;
			r.doc.nodesBetween(i, a, (e, r) => {
				let o = Math.max(r, i), s = Math.min(r + e.nodeSize, a);
				e.marks.find((e) => e.type === c) ? e.marks.forEach((e) => {
					c === e.type && n.addMark(o, s, c.create({
						...e.attrs,
						...t
					}));
				}) : n.addMark(o, s, c.create(t));
			});
		});
	}
	return Mp(r, n, c);
}, Pp = (e, t) => ({ tr: n }) => (n.setMeta(e, t), !0), Fp = (e, t = {}) => ({ state: n, dispatch: r, chain: i }) => {
	let a = W(e, n.schema), o;
	return n.selection.$anchor.sameParent(n.selection.$head) && (o = n.selection.$anchor.parent.attrs), a.isTextblock ? i().command(({ commands: e }) => za(a, {
		...o,
		...t
	})(n) ? !0 : e.clearNodes()).command(({ state: e }) => za(a, {
		...o,
		...t
	})(e, r)).run() : (console.warn("[tiptap warn]: Currently \"setNode()\" only supports text block nodes."), !1);
}, Ip = (e) => ({ tr: t, dispatch: n }) => {
	if (n) {
		let { doc: n } = t, r = Fd(e, 0, n.content.size), i = R.create(n, r);
		t.setSelection(i);
	}
	return !0;
}, Lp = (e, t) => ({ tr: n, state: r, dispatch: i }) => {
	let { selection: a } = r, o, s;
	return typeof t == "number" ? (o = t, s = t) : t && "from" in t && "to" in t ? (o = t.from, s = t.to) : (o = a.from, s = a.to), i && n.doc.nodesBetween(o, s, (t, r) => {
		t.isText || n.setNodeMarkup(r, void 0, {
			...t.attrs,
			dir: e
		});
	}), !0;
}, Rp = (e) => ({ tr: t, dispatch: n }) => {
	if (n) {
		let { doc: n } = t, { from: r, to: i } = typeof e == "number" ? {
			from: e,
			to: e
		} : e, a = L.atStart(n).from, o = L.atEnd(n).to, s = Fd(r, a, o), c = Fd(i, a, o), l = L.create(n, s, c);
		t.setSelection(l);
	}
	return !0;
}, zp = (e) => ({ state: t, dispatch: n }) => Za(W(e, t.schema))(t, n);
function Bp(e, t) {
	let n = e.storedMarks || e.selection.$to.parentOffset && e.selection.$from.marks();
	if (n) {
		let r = n.filter((e) => t?.includes(e.type.name));
		e.tr.ensureMarks(r);
	}
}
var Vp = ({ keepMarks: e = !0 } = {}) => ({ tr: t, state: n, dispatch: r, editor: i }) => {
	let { selection: a, doc: o } = t, { $from: s, $to: c } = a, l = i.extensionManager.attributes, u = _p(l, s.node().type.name, s.node().attrs);
	if (a instanceof R && a.node.isBlock) return !s.parentOffset || !di(o, s.pos) ? !1 : (r && (e && Bp(n, i.extensionManager.splittableMarks), t.split(s.pos).scrollIntoView()), !0);
	if (!s.parent.isBlock) return !1;
	let d = c.parentOffset === c.parent.content.size, f = s.depth === 0 ? void 0 : Xd(s.node(-1).contentMatchAt(s.indexAfter(-1))), p = d && f ? [{
		type: f,
		attrs: u
	}] : void 0, m = a instanceof L && !a.empty ? ia.create({
		doc: t.doc,
		selection: a
	}).tr.deleteSelection() : null, h = m ? m.doc : t.doc, g = m ? m.mapping.map(s.pos) : s.pos, _ = di(h, g, 1, p);
	if (!p && !_ && di(h, g, 1, f ? [{ type: f }] : void 0) && (_ = !0, p = f ? [{
		type: f,
		attrs: u
	}] : void 0), r) {
		if (_) {
			let e = t.steps.length;
			if (a instanceof L && t.deleteSelection(), t.split(t.mapping.slice(e).map(s.pos), 1, p), f && !d && !s.parentOffset && s.parent.type !== f) {
				let n = t.mapping.slice(e).map(s.before()), r = t.doc.resolve(n);
				s.node(-1).canReplaceWith(r.index(), r.index() + 1, f) && t.setNodeMarkup(t.mapping.slice(e).map(s.before()), f);
			}
		}
		e && Bp(n, i.extensionManager.splittableMarks), t.scrollIntoView();
	}
	return _;
}, Hp = (e, t = {}) => ({ tr: n, state: r, dispatch: i, editor: a }) => {
	let o = W(e, r.schema), { $from: s, $to: c } = r.selection, l = r.selection.node;
	if (l && l.isBlock || s.depth < 2 || !s.sameParent(c)) return !1;
	let u = s.node(-1);
	if (u.type !== o) return !1;
	let d = a.extensionManager.attributes;
	if (s.parent.content.size === 0 && s.node(-1).childCount === s.indexAfter(-1)) {
		if (s.depth === 2 || s.node(-3).type !== o || s.index(-2) !== s.node(-2).childCount - 1) return !1;
		if (i) {
			let e = M.empty, r = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
			for (let t = s.depth - r; t >= s.depth - 3; --t) e = M.from(s.node(t).copy(e));
			let i = s.indexAfter(-1) < s.node(-2).childCount ? 1 : s.indexAfter(-2) < s.node(-3).childCount ? 2 : 3, a = {
				..._p(d, s.node().type.name, s.node().attrs),
				...t
			}, c = o.contentMatch.defaultType?.createAndFill(a) || void 0;
			e = e.append(M.from(o.createAndFill(null, c) || void 0));
			let l = s.before(s.depth - (r - 1));
			n.replace(l, s.after(-i), new P(e, 4 - r, 0));
			let u = -1;
			n.doc.nodesBetween(l, n.doc.content.size, (e, t) => {
				if (u > -1) return !1;
				e.isTextblock && e.content.size === 0 && (u = t + 1);
			}), u > -1 && n.setSelection(L.near(n.doc.resolve(u))), n.scrollIntoView();
		}
		return !0;
	}
	let f = c.pos === s.end() ? u.contentMatchAt(0).defaultType : null, p = {
		..._p(d, u.type.name, u.attrs),
		...t
	}, m = {
		..._p(d, s.node().type.name, s.node().attrs),
		...t
	}, h = s.parentOffset === 0 && s.index(-1) === 0, g = s.before(-1);
	n.delete(s.pos, c.pos);
	let _ = h ? u.attrs : p, v = f ? [{
		type: o,
		attrs: _
	}, {
		type: f,
		attrs: m
	}] : [{
		type: o,
		attrs: _
	}];
	if (!di(n.doc, s.pos, 2)) return !1;
	if (i) {
		let { selection: e, storedMarks: t } = r, { splittableMarks: o } = a.extensionManager, c = t || e.$to.parentOffset && e.$from.marks();
		if (n.split(s.pos, 2, v).scrollIntoView(), h && n.setNodeMarkup(g, void 0, p), !c || !i) return !0;
		let l = c.filter((e) => o.includes(e.type.name));
		n.ensureMarks(l);
	}
	return !0;
};
function Up(e, t, n) {
	if (!e.validContent(t)) return null;
	try {
		return e.create(n, t);
	} catch {
		return null;
	}
}
function Wp(e, t) {
	if (e.pendingContent.length === 0) return !0;
	let n = Up(t, M.from(e.pendingContent));
	return n ? (e.items.push(n), e.pendingContent = [], !0) : !1;
}
function Gp(e, t, n) {
	return n.validContent(M.from([...t.pendingContent, e])) ? (t.pendingContent.push(e), !0) : !Wp(t, n) || !n.validContent(M.from(e)) ? !1 : (t.pendingContent.push(e), !0);
}
function Kp(e, t, n, r) {
	let i = r(e, n);
	if (!i) return !1;
	let a = Up(n.listType, M.from(i), e.attrs);
	return a ? n.itemType.validContent(M.from([...t.pendingContent, a])) ? (t.pendingContent.push(a), !0) : Wp(t, n.itemType) ? (t.items.push(...i), !0) : !1 : !1;
}
function qp(e, t, n) {
	let r = {
		items: [],
		pendingContent: []
	};
	for (let i = 0; i < e.childCount; i += 1) {
		let a = e.child(i);
		if (!(t.isListNode(a) ? Kp(a, r, t, n) : Gp(a, r, t.itemType))) return null;
	}
	return Wp(r, t.itemType) ? r.items : null;
}
function Jp(e, t) {
	let n = [];
	for (let r = 0; r < e.childCount; r += 1) {
		let i = qp(e.child(r), t, Jp);
		if (!i) return null;
		n.push(...i);
	}
	return n;
}
function Yp(e, t) {
	let n = null;
	return e.descendants((e, r) => e !== t || (n = r, !1)), n;
}
function Xp(e) {
	return !e || e === "1" ? null : e;
}
function Zp(e, t) {
	return Xp(e) === Xp(t);
}
var Qp = (e, t) => {
	let n = Nf((e) => e.type === t)(e.selection);
	if (!n) return !0;
	let r = e.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
	if (r === void 0) return !0;
	let i = e.doc.nodeAt(r);
	return !(n.node.type === i?.type && pi(e.doc, n.pos)) || !Zp(n.node.attrs.type, i?.attrs.type) || e.join(n.pos), !0;
}, $p = (e, t) => {
	let n = Nf((e) => e.type === t)(e.selection);
	if (!n) return !0;
	let r = e.doc.resolve(n.start).after(n.depth);
	if (r === void 0) return !0;
	let i = e.doc.nodeAt(r);
	return !(n.node.type === i?.type && pi(e.doc, r)) || !Zp(n.node.attrs.type, i?.attrs.type) || e.join(r), !0;
};
function em(e) {
	let t = e.doc, n = t.firstChild;
	if (!n) return null;
	let r = t.resolve(1), i = t.resolve(n.nodeSize - 1);
	return L.between(r, i);
}
var tm = (e, t, n, r = {}) => ({ editor: i, tr: a, state: o, dispatch: s, chain: c, commands: l, can: u }) => {
	let { extensions: d, splittableMarks: f } = i.extensionManager, p = W(e, o.schema), m = W(t, o.schema), { selection: h, storedMarks: g } = o, { $from: _, $to: v } = h, y = _.blockRange(v), b = g || h.$to.parentOffset && h.$from.marks();
	if (!y) return !1;
	let x = Nf((e) => wp(e.type.name, d))(h), S = h.from === 0 && h.to === o.doc.content.size, C = o.doc.content.content, ee = C.length === 1 ? C[0] : null, w = S && ee && wp(ee.type.name, d) ? {
		node: ee,
		pos: 0,
		depth: 0
	} : null, T = x ?? w, te = !!x && y.depth >= 1 && y.depth - x.depth <= 1, E = !!w;
	if ((te || E) && T) {
		if (T.node.type === p) return S && E ? c().command(({ tr: e, dispatch: t }) => {
			let n = em(e);
			return n ? (e.setSelection(n), t && t(e), !0) : !1;
		}).liftListItem(m).run() : l.liftListItem(m);
		if (wp(T.node.type.name, d) && p.validContent(T.node.content)) return c().command(() => (a.setNodeMarkup(T.pos, p), !0)).command(() => Qp(a, p)).command(() => $p(a, p)).run();
		if (wp(T.node.type.name, d)) {
			let e = T.node.firstChild?.type;
			if (e && e !== m) {
				let e = Jp(T.node, {
					listType: p,
					itemType: m,
					isListNode: (e) => wp(e.type.name, d)
				}), t = e ? M.from(e) : null;
				return !t || !p.validContent(t) ? !1 : c().command(() => {
					let { $anchor: e, $head: n } = a.selection, i = e.parent, o = n.parent, s = e.parentOffset, c = n.parentOffset, l;
					try {
						l = p.create(r, t);
					} catch {
						return !1;
					}
					if (a.replaceWith(T.pos, T.pos + T.node.nodeSize, l), i.inlineContent && o.inlineContent) {
						let e = Yp(l, i), t = Yp(l, o);
						if (e !== null && t !== null) {
							let n = T.pos + e + 2 + s, r = T.pos + t + 2 + c;
							a.setSelection(L.create(a.doc, n, r));
						}
					}
					return !0;
				}).command(() => Qp(a, p)).command(() => $p(a, p)).run();
			}
		}
	}
	return !n || !b || !s ? c().command(() => u().wrapInList(p, r) ? !0 : l.clearNodes()).wrapInList(p, r).command(() => Qp(a, p)).command(() => $p(a, p)).run() : c().command(() => {
		let e = u().wrapInList(p, r), t = b.filter((e) => f.includes(e.type.name));
		return a.ensureMarks(t), e ? !0 : l.clearNodes();
	}).wrapInList(p, r).command(() => Qp(a, p)).command(() => $p(a, p)).run();
}, nm = (e, t = {}, n = {}) => ({ state: r, commands: i }) => {
	let { extendEmptyMarkRange: a = !1 } = n, o = jd(e, r.schema);
	return yp(r, o, t) ? i.unsetMark(o, { extendEmptyMarkRange: a }) : i.setMark(o, t);
}, rm = (e, t, n = {}) => ({ state: r, commands: i }) => {
	let a = W(e, r.schema), o = W(t, r.schema), s = df(r, a, n), c;
	return r.selection.$anchor.sameParent(r.selection.$head) && (c = r.selection.$anchor.parent.attrs), s ? i.setNode(o, c) : i.setNode(a, {
		...c,
		...n
	});
}, im = (e, t = {}) => ({ state: n, commands: r }) => {
	let i = W(e, n.schema);
	return df(n, i, t) ? r.lift(i) : r.wrapIn(i, t);
}, am = () => ({ state: e, dispatch: t }) => {
	let n = e.plugins;
	for (let r = 0; r < n.length; r += 1) {
		let i = n[r], a;
		if (i.spec.isInputRules && (a = i.getState(e))) {
			if (t) {
				let t = e.tr, n = a.transform;
				for (let e = n.steps.length - 1; e >= 0; --e) t.step(n.steps[e].invert(n.docs[e]));
				if (a.text) {
					let n = t.doc.resolve(a.from).marks();
					t.replaceWith(a.from, a.to, e.schema.text(a.text, n));
				} else t.delete(a.from, a.to);
			}
			return !0;
		}
	}
	return !1;
}, om = (e = {}) => ({ tr: t, dispatch: n, editor: r }) => {
	let { ignoreClearable: i = !1 } = e, { selection: a } = t, { empty: o, ranges: s } = a;
	if (o) return !0;
	let { nonClearableMarks: c } = r.extensionManager;
	if (n) {
		let e = Object.values(r.schema.marks).filter((e) => i || !c.includes(e.name));
		s.forEach((n) => {
			for (let r of e) t.removeMark(n.$from.pos, n.$to.pos, r);
		});
	}
	return !0;
}, sm = (e, t = {}) => ({ tr: n, state: r, dispatch: i }) => {
	let { extendEmptyMarkRange: a = !1 } = t, { selection: o } = n, s = jd(e, r.schema), { $from: c, empty: l, ranges: u } = o;
	if (!i) return !0;
	if (l && a) {
		let { from: e, to: t } = o, r = Ad(c, s, c.marks().find((e) => e.type === s)?.attrs);
		r && (e = r.from, t = r.to), n.removeMark(e, t, s);
	} else u.forEach((e) => {
		n.removeMark(e.$from.pos, e.$to.pos, s);
	});
	return n.removeStoredMark(s), !0;
}, cm = (e) => ({ tr: t, state: n, dispatch: r }) => {
	let { selection: i } = n, a, o;
	return typeof e == "number" ? (a = e, o = e) : e && "from" in e && "to" in e ? (a = e.from, o = e.to) : (a = i.from, o = i.to), r && t.doc.nodesBetween(a, o, (e, n) => {
		if (e.isText) return;
		let r = { ...e.attrs };
		delete r.dir, t.setNodeMarkup(n, void 0, r);
	}), !0;
}, lm = (e, t = {}) => ({ tr: n, state: r, dispatch: i }) => {
	let a = null, o = null, s = gf(typeof e == "string" ? e : e.name, r.schema);
	if (!s) return !1;
	s === "node" && (a = W(e, r.schema)), s === "mark" && (o = jd(e, r.schema));
	let c = !1;
	return n.selection.ranges.forEach((e) => {
		let s = e.$from.pos, l = e.$to.pos, u, d, f, p;
		n.selection.empty ? r.doc.nodesBetween(s, l, (e, t) => {
			a && a === e.type && (c = !0, f = Math.max(t, s), p = Math.min(t + e.nodeSize, l), u = t, d = e);
		}) : r.doc.nodesBetween(s, l, (e, r) => {
			r < s && a && a === e.type && (c = !0, f = Math.max(r, s), p = Math.min(r + e.nodeSize, l), u = r, d = e), r >= s && r <= l && (a && a === e.type && (c = !0, i && n.setNodeMarkup(r, void 0, {
				...e.attrs,
				...t
			})), o && e.marks.length && e.marks.forEach((a) => {
				if (o === a.type && (c = !0, i)) {
					let i = Math.max(r, s), c = Math.min(r + e.nodeSize, l);
					n.addMark(i, c, o.create({
						...a.attrs,
						...t
					}));
				}
			}));
		}), d && (u !== void 0 && i && n.setNodeMarkup(u, void 0, {
			...d.attrs,
			...t
		}), o && d.marks.length && d.marks.forEach((e) => {
			o === e.type && i && n.addMark(f, p, o.create({
				...e.attrs,
				...t
			}));
		}));
	}), c;
}, um = new B("__tiptap_decorations__"), dm = (e) => ({ tr: t, dispatch: n }) => (n && t.setMeta(um, {
	type: "force",
	name: e
}), !0), fm = (e, t = {}) => ({ state: n, dispatch: r }) => Ra(W(e, n.schema), t)(n, r), pm = (e, t = {}) => ({ state: n, dispatch: r }) => Ga(W(e, n.schema), t)(n, r), mm = /* @__PURE__ */ en({
	blur: () => dd,
	clearContent: () => fd,
	clearNodes: () => pd,
	command: () => md,
	createParagraphNear: () => hd,
	cut: () => gd,
	deleteCurrentNode: () => _d,
	deleteNode: () => vd,
	deleteRange: () => yd,
	deleteSelection: () => Cd,
	enter: () => wd,
	exitCode: () => Td,
	extendMarkRange: () => Md,
	first: () => Nd,
	focus: () => Bd,
	forEach: () => Vd,
	insertContent: () => Hd,
	insertContentAt: () => Yd,
	insertDefaultBlock: () => Zd,
	joinBackward: () => ef,
	joinDown: () => $d,
	joinForward: () => tf,
	joinItemBackward: () => rf,
	joinItemForward: () => af,
	joinTextblockBackward: () => of,
	joinTextblockForward: () => sf,
	joinUp: () => Qd,
	keyboardShortcut: () => uf,
	lift: () => ff,
	liftEmptyBlock: () => pf,
	liftListItem: () => mf,
	newlineInCode: () => hf,
	resetAttributes: () => vf,
	scrollIntoView: () => yf,
	selectAll: () => bf,
	selectNodeBackward: () => xf,
	selectNodeForward: () => Sf,
	selectParentNode: () => Cf,
	selectTextblockEnd: () => wf,
	selectTextblockStart: () => Tf,
	setContent: () => Df,
	setMark: () => Np,
	setMeta: () => Pp,
	setNode: () => Fp,
	setNodeSelection: () => Ip,
	setTextDirection: () => Lp,
	setTextSelection: () => Rp,
	sinkListItem: () => zp,
	splitBlock: () => Vp,
	splitListItem: () => Hp,
	toggleList: () => tm,
	toggleMark: () => nm,
	toggleNode: () => rm,
	toggleWrap: () => im,
	undoInputRule: () => am,
	unsetAllMarks: () => om,
	unsetMark: () => sm,
	unsetTextDirection: () => cm,
	updateAttributes: () => lm,
	updateDecorations: () => dm,
	wrapIn: () => fm,
	wrapInList: () => pm
}), hm = /* @__PURE__ */ new WeakMap();
function gm(e, t) {
	hm.set(e, (hm.get(e) ?? 0) + 1);
	try {
		return t();
	} finally {
		let t = (hm.get(e) ?? 1) - 1;
		t > 0 ? hm.set(e, t) : hm.delete(e);
	}
}
function _m(e) {
	return hm.has(e);
}
var vm = class {
	constructor() {
		this.callbacks = {};
	}
	on(e, t) {
		return this.callbacks[e] || (this.callbacks[e] = []), this.callbacks[e].push(t), this;
	}
	emit(e, ...t) {
		let n = this.callbacks[e];
		return n && n.forEach((e) => e.apply(this, t)), this;
	}
	off(e, t) {
		let n = this.callbacks[e];
		return n && (t ? this.callbacks[e] = n.filter((e) => e !== t) : delete this.callbacks[e]), this;
	}
	once(e, t) {
		let n = (...r) => {
			this.off(e, n), t.apply(this, r);
		};
		return this.on(e, n);
	}
	removeAllListeners() {
		this.callbacks = {};
	}
}, ym = typeof process < "u" && process.env.NODE_ENV !== "production";
function bm(e) {
	return e.kind === "widget";
}
function xm(e, t) {
	let n = [], r = /* @__PURE__ */ new Set();
	for (let i of e) i.kind === "widget" && bm(i) && r.add(i.key), n.push(i.toPMDecoration(t));
	return {
		decorations: n,
		widgetKeys: r
	};
}
function Sm(e, t, n) {
	let { decorations: r, widgetKeys: i } = xm(t, n);
	return {
		set: U.create(e, r),
		widgetKeys: i
	};
}
function Cm({ position: e, from: t, to: n, docSize: r }) {
	return e < t ? !1 : e < n || e === n && n === r;
}
function wm({ decorations: e, from: t, to: n, docSize: r, extensionName: i, warnedExtensions: a }) {
	return e.filter((e) => Cm({
		position: e.anchor,
		from: t,
		to: n,
		docSize: r
	}) ? !0 : (e.anchor === n || a.has(i) || (a.add(i), console.warn(`[tiptap warn]: Extension "${i}" returned a decoration outside the requested range [${t}, ${n}). It was ignored.`)), !1));
}
function Tm(e) {
	let t = e.spec?.key;
	return typeof t == "string" ? t : void 0;
}
function Em(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let r of e.find()) {
		let e = Tm(r);
		if (!e) continue;
		let i = r.spec.extensionName ?? "unknown", a = t.get(e) ?? /* @__PURE__ */ new Set();
		a.add(i), t.set(e, a), n.set(e, (n.get(e) ?? 0) + 1);
	}
	return Array.from(t, ([e, t]) => ({
		key: e,
		extensions: t
	})).filter(({ key: e }) => (n.get(e) ?? 0) > 1);
}
function Dm(e) {
	return e.jsonID === "attr";
}
function Om(e) {
	let t = !1;
	if (e.getMap().forEach(() => {
		t = !0;
	}), t || Dm(e)) return !0;
	let n = e;
	return typeof n.from == "number" && typeof n.to == "number";
}
function km(e, t) {
	let n = null, r = 0, i = 0;
	for (let a = 0; a < e.childCount && !(i > t.to); a += 1) {
		let o = i + e.child(a).nodeSize;
		o >= t.from && (n === null && (n = i), r = o), i = o;
	}
	return n === null ? null : {
		from: n,
		to: r
	};
}
function Am(e, t) {
	if (e.steps.some((e) => !Om(e))) return { type: "full" };
	let n = fp(e).map(({ newRange: e }) => e);
	e.steps.forEach((t, r) => {
		if (!Dm(t)) return;
		let i = e.mapping.slice(r);
		n.push({
			from: i.map(t.pos, -1),
			to: i.map(t.pos + 1)
		});
	});
	let r = [];
	for (let e of n) {
		let n = km(t, e);
		n && r.push(n);
	}
	r.sort((e, t) => e.from - t.from);
	let i = [];
	for (let e of r) {
		let t = i[i.length - 1];
		t && e.from <= t.to ? t.to = Math.max(t.to, e.to) : i.push({ ...e });
	}
	return {
		type: "ranges",
		ranges: i
	};
}
function jm(e, t, n, r) {
	return e.map(t, n, { onRemove: (e) => {
		let t = e?.key;
		typeof t == "string" && r.delete(t);
	} });
}
function Mm(e, t, n) {
	let r = t.decorationSetsByExtension[e] ?? U.empty, i = new Set(t.widgetKeysByExtension[e] ?? []);
	return {
		set: jm(r, n.mapping, n.doc, i),
		widgetKeys: i
	};
}
function Nm(e, t) {
	let n = Object.values(t).flatMap((e) => e.find());
	return U.create(e, n);
}
function Pm(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.values(e)) for (let e of n) t.add(e);
	return t;
}
function Fm(e, t) {
	switch (t.update ?? "document") {
		case "document":
			if (t.createInRange) throw Error(`[tiptap error]: Extension "${e}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`);
			return;
		case "changedRanges":
			if (!t.createInRange) throw Error(`[tiptap error]: Extension "${e}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`);
			return;
		case "manual":
			if (t.createInRange) throw Error(`[tiptap error]: Extension "${e}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`);
			if (t.shouldUpdate) throw Error(`[tiptap error]: Extension "${e}" cannot combine the "manual" decoration update strategy with shouldUpdate().`);
			return;
		default: throw Error(`[tiptap error]: Extension "${e}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`);
	}
}
function Im(e, t, n) {
	return n ? !0 : e.update === "manual" ? !1 : e.shouldUpdate ? e.shouldUpdate(t) : t.tr.docChanged;
}
var Lm = /* @__PURE__ */ new Set(), Rm = class {
	constructor(e) {
		this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
			let t = um.getState(e);
			t && this.warnDuplicateWidgetKeys(t);
		}, this.editor = e.editor, this.entries = this.resolveEntries(e.entries), this.entries.forEach(({ name: e, spec: t }) => Fm(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
	}
	destroy() {
		this.editor.off("beforeTransaction", this.handleBeforeTransaction);
	}
	liveWidgetKeys() {
		return um.getState(this.editor.state)?.widgetKeys ?? Lm;
	}
	get mountedView() {
		return this.editor.isDestroyed ? null : this.editor.view;
	}
	resolveEntries(e) {
		let t = [];
		for (let { name: n, addDecorations: r } of e) {
			let e = r();
			e && t.push({
				name: n,
				spec: e
			});
		}
		return t;
	}
	createPlugin() {
		let { editor: e, entries: t } = this;
		return new z({
			key: um,
			state: {
				init: (e, n) => {
					let r = {}, i = {};
					for (let { name: e, spec: a } of t) {
						let { set: t, widgetKeys: o } = this.buildFullSet(e, a, n);
						r[e] = t, i[e] = o;
					}
					let a = {
						decorationSetsByExtension: r,
						widgetKeysByExtension: i,
						mergedDecorationSet: this.buildMergedSet(n.doc, r),
						widgetKeys: Pm(i)
					};
					return this.warnDuplicateWidgetKeys(a), a;
				},
				apply: (n, r, i, a) => {
					let o = n.getMeta(um), s = o?.type === "force" && !o.name, c = o?.type === "force" ? o.name : void 0, l = {}, u = {}, d = /* @__PURE__ */ new Set();
					return gm(e, () => {
						for (let { name: o, spec: f } of t) {
							let t = s || c === o;
							if (!Im(f, {
								editor: e,
								tr: n,
								oldState: i,
								newState: a
							}, t)) {
								let e = Mm(o, r, n);
								l[o] = e.set, u[o] = e.widgetKeys;
							} else if (f.update === "changedRanges" && n.docChanged && !t) {
								let e = this.applyChangedRangesRecompute(o, f, r, n, a);
								l[o] = e.set, u[o] = e.widgetKeys, d.add(o);
							} else {
								let { set: e, widgetKeys: t } = this.buildFullSet(o, f, a);
								l[o] = e, u[o] = t, d.add(o);
							}
						}
					}), d.size === 0 && !n.docChanged ? r : {
						decorationSetsByExtension: l,
						widgetKeysByExtension: u,
						mergedDecorationSet: this.mergeAfterApply({
							entries: t,
							previous: r,
							tr: n,
							decorationSetsByExtension: l,
							recomputedNames: d
						}),
						widgetKeys: Pm(u)
					};
				}
			},
			props: { decorations(e) {
				return um.getState(e)?.mergedDecorationSet ?? U.empty;
			} }
		});
	}
	applyChangedRangesRecompute(e, t, n, r, i) {
		let a = Am(r, i.doc);
		return a.type === "full" ? this.buildFullSet(e, t, i) : this.rebuildRanges(e, t, n, r, i, a.ranges);
	}
	rebuildRanges(e, t, n, r, i, a) {
		let o = n.decorationSetsByExtension[e] ?? U.empty, s = new Set(n.widgetKeysByExtension[e] ?? []), c = jm(o, r.mapping, r.doc, s), l = i.doc.content.size;
		for (let { from: n, to: r } of a) {
			let a = c.find(n, r).filter((e) => Cm({
				position: e.from,
				from: n,
				to: r,
				docSize: l
			}));
			for (let e of a) {
				let t = Tm(e);
				t && s.delete(t);
			}
			c = c.remove(a);
			let { decorations: o, widgetKeys: u } = xm(wm({
				decorations: this.runCreate(e, "createInRange", () => t.createInRange({
					editor: this.editor,
					state: i,
					view: this.mountedView,
					from: n,
					to: r
				})),
				from: n,
				to: r,
				docSize: l,
				extensionName: e,
				warnedExtensions: this.warnedOutOfRangeExtensions
			}), e);
			c = c.add(i.doc, o);
			for (let e of u) s.add(e);
		}
		return {
			set: c,
			widgetKeys: s
		};
	}
	buildFullSet(e, t, n) {
		let r = this.runCreate(e, "create", () => t.create({
			editor: this.editor,
			state: n,
			view: this.mountedView
		}));
		return Sm(n.doc, r, e);
	}
	runCreate(e, t, n) {
		try {
			return n();
		} catch (n) {
			return console.error(`[tiptap error]: Extension "${e}" threw in \`addDecorations().${t}()\`. Its decorations were dropped for this update.`, n), [];
		}
	}
	warnDuplicateWidgetKeys(e) {
		if (!ym) return;
		if (e.widgetKeys.size === 0) {
			this.warnedWidgetKeys.clear();
			return;
		}
		let t = Em(e.mergedDecorationSet), n = new Set(t.map(({ key: e }) => e));
		for (let { key: e, extensions: n } of t) {
			if (this.warnedWidgetKeys.has(e)) continue;
			let t = Array.from(n).map((e) => `"${e}"`).join(", ");
			console.warn(`[tiptap warn]: Duplicate widget decoration key "${e}" in extension${n.size === 1 ? "" : "s"} ${t}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
		}
		this.warnedWidgetKeys = n;
	}
	buildMergedSet(e, t) {
		let n = Object.keys(t);
		return n.length === 1 ? t[n[0]] : Nm(e, t);
	}
	mergeAfterApply({ entries: e, previous: t, tr: n, decorationSetsByExtension: r, recomputedNames: i }) {
		return e.length === 1 ? r[e[0].name] : i.size === 0 ? t.mergedDecorationSet.map(n.mapping, n.doc) : Nm(n.doc, r);
	}
};
function zm(e, t) {
	let { selection: n } = e, { $from: r } = n;
	if (n instanceof R) {
		let e = r.index();
		return r.parent.canReplaceWith(e, e + 1, t);
	}
	let i = r.depth;
	for (; i >= 0;) {
		let e = r.index(i);
		if (r.node(i).contentMatchAt(e).matchType(t)) return !0;
		--i;
	}
	return !1;
}
function Bm(e, t, n) {
	let r = document.querySelector(`style[data-tiptap-style${n ? `-${n}` : ""}]`);
	if (r !== null) return r;
	let i = document.createElement("style");
	return t && i.setAttribute("nonce", t), i.setAttribute(`data-tiptap-style${n ? `-${n}` : ""}`, ""), i.innerHTML = e, document.getElementsByTagName("head")[0].appendChild(i), i;
}
function Vm(e) {
	return e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
}
function Hm(e) {
	return typeof e == "number";
}
function Um(e) {
	return Object.prototype.toString.call(e).slice(8, -1);
}
function Wm(e) {
	return Um(e) === "Object" && e.constructor === Object && Object.getPrototypeOf(e) === Object.prototype;
}
function Gm(e, t, n) {
	let r = e.split("\n"), i = [], a = "", o = 0, s = t.baseIndentSize || 2;
	for (; o < r.length;) {
		let e = r[o], u = e.match(t.itemPattern);
		if (!u) {
			if (i.length > 0) break;
			if (e.trim() === "") {
				o += 1, a = `${a}${e}\n`;
				continue;
			}
			return;
		}
		let d = t.extractItemData(u), { indentLevel: f, mainContent: p } = d;
		a = `${a}${e}\n`;
		let m = [p];
		for (o += 1; o < r.length;) {
			var c;
			let e = r[o];
			if (e.trim() === "") {
				var l;
				let t = r.slice(o + 1).findIndex((e) => e.trim() !== "");
				if (t === -1) break;
				if ((((l = r[o + 1 + t].match(/^(\s*)/)) == null || (l = l[1]) == null ? void 0 : l.length) || 0) > f) {
					m.push(e), a = `${a}${e}\n`, o += 1;
					continue;
				}
				break;
			}
			if ((((c = e.match(/^(\s*)/)) == null || (c = c[1]) == null ? void 0 : c.length) || 0) > f) m.push(e), a = `${a}${e}\n`, o += 1;
			else break;
		}
		let h, g = m.slice(1);
		if (g.length > 0) {
			let e = g.map((e) => e.slice(f + s)).join("\n");
			e.trim() && (h = t.customNestedParser ? t.customNestedParser(e) : n.blockTokens(e));
		}
		let _ = t.createToken(d, h);
		i.push(_);
	}
	if (i.length !== 0) return {
		items: i,
		raw: a
	};
}
var Km = 4;
function qm(e) {
	let t = 0;
	for (let n of e) t = n === "	" ? t + Km - t % Km : t + 1;
	return t;
}
function Jm(e, t, n, r, i) {
	if (!e || !Array.isArray(e.content)) return "";
	let a = typeof n == "function" ? n(r) : n, [o, ...s] = e.content, c = `${a}${t.renderChildren([o])}`;
	return s && s.length > 0 && s.forEach((e, n) => {
		let r = t.renderChild?.call(t, e, n + 1) ?? t.renderChildren([e]);
		if (r != null) {
			let n = (e) => {
				if (!i?.alignNestedToPrefix) return t.indent(e);
				let n = t.indent(""), r = qm(a);
				return (qm(n) >= r ? n : " ".repeat(r)) + e;
			}, o = r.split("\n").map((e) => n(e || "")).join("\n");
			c += e.type === "paragraph" ? `\n\n${o}` : `\n${o}`;
		}
	}), c;
}
function Ym(e, t) {
	let n = { ...e };
	return Wm(e) && Wm(t) && Object.keys(t).forEach((r) => {
		Wm(t[r]) && Wm(e[r]) ? n[r] = Ym(e[r], t[r]) : n[r] = t[r];
	}), n;
}
function Xm(e, t, n = {}) {
	let { state: r } = t, { doc: i, tr: a } = r, o = e;
	i.descendants((t, r) => {
		let i = a.mapping.map(r), s = a.mapping.map(r) + t.nodeSize, c = null;
		if (t.marks.forEach((e) => {
			if (e !== o) return !1;
			c = e;
		}), !c) return;
		let l = !1;
		if (Object.keys(n).forEach((e) => {
			n[e] !== c.attrs[e] && (l = !0);
		}), l) {
			let t = e.type.create({
				...e.attrs,
				...n
			});
			a.removeMark(i, s, e.type), a.addMark(i, s, t);
		}
	}), a.docChanged && t.view.dispatch(a);
}
var Zm = class {
	constructor(e) {
		this.find = e.find, this.handler = e.handler, this.undoable = e.undoable ?? !0;
	}
}, Qm = (e, t) => {
	if (Ed(t)) return t.exec(e);
	let n = t(e);
	if (!n) return null;
	let r = [n.text];
	return r.index = n.index, r.input = e, r.data = n.data, n.replaceWith && (n.text.includes(n.replaceWith) || console.warn("[tiptap warn]: \"inputRuleMatch.replaceWith\" must be part of \"inputRuleMatch.text\"."), r.push(n.replaceWith)), r;
};
function $m(e) {
	let { editor: t, from: n, to: r, text: i, insertText: a } = e;
	if (!a) return {
		inputTransaction: null,
		tr: t.view.state.tr
	};
	let o = t.view.state.tr.insertText(i, n, r);
	return {
		inputTransaction: o,
		tr: ia.create({
			doc: o.doc,
			selection: o.selection,
			storedMarks: o.storedMarks
		}).tr
	};
}
function eh(e) {
	let { editor: t, from: n, to: r, text: i, rule: a, match: o, plugin: s, insertText: c } = e, { view: l } = t, { inputTransaction: u, tr: d } = $m({
		editor: t,
		from: n,
		to: r,
		text: i,
		insertText: c
	}), f = u ? n + i.length : r, p = ld({
		state: l.state,
		transaction: d
	}), m = {
		from: n - (o[0].length - i.length),
		to: f
	}, { commands: h, chain: g, can: _ } = new ud({
		editor: t,
		state: p
	});
	return a.handler({
		state: p,
		range: m,
		match: o,
		commands: h,
		chain: g,
		can: _
	}) === null || !d.steps.length ? !1 : (u && (l.dispatch(u), !l.state.doc.eq(u.doc)) || (td(d), d.setMeta("inputRule", !0), a.undoable && d.setMeta(s, {
		transform: d,
		from: n,
		to: f,
		text: i
	}), l.dispatch(d)), !0);
}
function th(e, t, n) {
	let r = t[0].length - n.length;
	if (r <= 0) return !0;
	let i = e.parentOffset - r;
	return i >= 0 && e.parent.textBetween(i, e.parentOffset) === t[0].slice(0, r);
}
function nh(e) {
	let { editor: t, from: n, to: r, text: i, rules: a, plugin: o, insertText: s } = e, { view: c } = t;
	if (c.composing) return !1;
	let l = c.state.doc.resolve(n);
	if (l.parent.type.spec.code || (l.nodeBefore || l.nodeAfter)?.marks.find((e) => e.type.spec.code)) return !1;
	let u = vp(l) + i;
	for (let e of a) {
		let a = Qm(u, e.find);
		if (a && th(l, a, i) && eh({
			editor: t,
			from: n,
			to: r,
			text: i,
			rule: e,
			match: a,
			plugin: o,
			insertText: s
		})) return !0;
	}
	return !1;
}
function rh(e) {
	let { editor: t, rules: n } = e, r = new z({
		state: {
			init() {
				return null;
			},
			apply(e, i, a) {
				let o = e.getMeta(r);
				if (o) return o;
				let s = e.getMeta("applyInputRules");
				return s && setTimeout(() => {
					let { text: e } = s;
					e = typeof e == "string" ? e : Ff(M.from(e), a.schema);
					let { from: i } = s, o = i + e.length;
					nh({
						editor: t,
						from: i,
						to: o,
						text: e,
						rules: n,
						plugin: r
					});
				}), e.selectionSet || e.docChanged ? null : i;
			}
		},
		props: {
			handleTextInput(e, i, a, o) {
				return nh({
					editor: t,
					from: i,
					to: a,
					text: o,
					rules: n,
					plugin: r,
					insertText: !0
				});
			},
			handleDOMEvents: { compositionend: (e) => (setTimeout(() => {
				let { $cursor: i } = e.state.selection;
				i && nh({
					editor: t,
					from: i.pos,
					to: i.pos,
					text: "",
					rules: n,
					plugin: r
				});
			}), !1) },
			handleKeyDown(e, i) {
				if (i.key !== "Enter") return !1;
				let { $cursor: a } = e.state.selection;
				return a ? nh({
					editor: t,
					from: a.pos,
					to: a.pos,
					text: "\n",
					rules: n,
					plugin: r
				}) : !1;
			}
		},
		isInputRules: !0
	});
	return r;
}
var ih = class {
	constructor(e = {}) {
		this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
			...this.config,
			...e
		}, this.name = this.config.name;
	}
	get options() {
		return { ...K(G(this, "addOptions", { name: this.name })) };
	}
	get storage() {
		return { ...K(G(this, "addStorage", {
			name: this.name,
			options: this.options
		})) };
	}
	configure(e = {}) {
		let t = this.extend({
			...this.config,
			addOptions: () => Ym(this.options, e)
		});
		return t.name = this.name, t.parent = this.parent, this.child = null, t;
	}
	extend(e = {}) {
		let t = new this.constructor({
			...this.config,
			...e
		});
		return t.parent = this, this.child = t, t.name = "name" in e ? e.name : t.parent.name, t;
	}
}, ah = class e extends ih {
	constructor(...e) {
		super(...e), this.type = "mark";
	}
	static create(t = {}) {
		let n = typeof t == "function" ? t() : t;
		return new e(n);
	}
	static handleExit({ editor: e, mark: t }) {
		let { tr: n } = e.state, r = e.state.selection.$from;
		if (r.pos === r.end()) {
			let i = r.marks();
			if (!i.find((e) => e?.type.name === t.name)) return !1;
			let a = i.find((e) => e?.type.name === t.name);
			return a && n.removeStoredMark(a), n.insertText(" ", r.pos), e.view.dispatch(n), !0;
		}
		return !1;
	}
	configure(e) {
		return super.configure(e);
	}
	extend(e) {
		let t = typeof e == "function" ? e() : e;
		return super.extend(t);
	}
}, oh = class {
	constructor(e) {
		this.find = e.find, this.handler = e.handler;
	}
}, sh = (e, t, n) => {
	if (Ed(t)) return [...e.matchAll(t)];
	let r = t(e, n);
	return r ? r.map((t) => {
		let n = [t.text];
		return n.index = t.index, n.input = e, n.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn("[tiptap warn]: \"pasteRuleMatch.replaceWith\" must be part of \"pasteRuleMatch.text\"."), n.push(t.replaceWith)), n;
	}) : [];
};
function ch(e) {
	let { editor: t, state: n, from: r, to: i, rule: a, pasteEvent: o, dropEvent: s } = e, { commands: c, chain: l, can: u } = new ud({
		editor: t,
		state: n
	}), d = [];
	return n.doc.nodesBetween(r, i, (e, t) => {
		var f;
		if ((f = e.type) != null && (f = f.spec) != null && f.code || !(e.isText || e.isTextblock || e.isInline)) return;
		let p = e.content?.size ?? e.nodeSize ?? 0, m = Math.max(r, t), h = Math.min(i, t + p);
		m >= h || sh(e.isText ? e.text || "" : e.textBetween(m - t, h - t, void 0, "￼"), a.find, o).forEach((e) => {
			if (e.index === void 0) return;
			let t = m + e.index + 1, r = t + e[0].length, i = {
				from: n.tr.mapping.map(t),
				to: n.tr.mapping.map(r)
			}, f = a.handler({
				state: n,
				range: i,
				match: e,
				commands: c,
				chain: l,
				can: u,
				pasteEvent: o,
				dropEvent: s
			});
			d.push(f);
		});
	}), d.every((e) => e !== null);
}
var lh = null, uh = (e) => {
	var t;
	let n = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
	return (t = n.clipboardData) == null || t.setData("text/html", e), n;
};
function dh(e) {
	let { editor: t, rules: n } = e, r = null, i = !1, a = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, s;
	try {
		s = typeof DragEvent < "u" ? new DragEvent("drop") : null;
	} catch {
		s = null;
	}
	let c = ({ state: e, from: n, to: r, rule: i, pasteEvt: a }) => {
		let c = e.tr, l = ld({
			state: e,
			transaction: c
		});
		if (ch({
			editor: t,
			state: l,
			from: Math.max(n - 1, 0),
			to: r.b - 1,
			rule: i,
			pasteEvent: a,
			dropEvent: s
		}) && c.steps.length) {
			try {
				s = typeof DragEvent < "u" ? new DragEvent("drop") : null;
			} catch {
				s = null;
			}
			return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, c;
		}
	};
	return t.on("destroy", () => {
		lh === t && (lh = null);
	}), n.map((e) => new z({
		view(e) {
			let n = (n) => {
				r = e.dom.parentElement?.contains(n.target) ? e.dom.parentElement : null, r && (lh = t);
			}, i = () => {
				lh &&= null;
			};
			return window.addEventListener("dragstart", n), window.addEventListener("dragend", i), { destroy() {
				window.removeEventListener("dragstart", n), window.removeEventListener("dragend", i);
			} };
		},
		props: { handleDOMEvents: {
			drop: (e, t) => {
				if (a = r === e.dom.parentElement, s = t, !a) {
					let e = lh;
					e?.isEditable && setTimeout(() => {
						if (e.isDestroyed) return;
						let t = e.state.selection;
						t && e.commands.deleteRange({
							from: t.from,
							to: t.to
						});
					}, 10);
				}
				return !1;
			},
			paste: (e, t) => {
				let n = t.clipboardData?.getData("text/html");
				return o = t, i = !!n?.includes("data-pm-slice"), !1;
			}
		} },
		appendTransaction: (t, n, r) => {
			let s = t[0], l = s.getMeta("uiEvent") === "paste" && !i, u = s.getMeta("uiEvent") === "drop" && !a, d = s.getMeta("applyPasteRules"), f = !!d;
			if (!l && !u && !f) return;
			if (f) {
				let { text: t } = d;
				t = typeof t == "string" ? t : Ff(M.from(t), r.schema);
				let { from: n } = d, i = n + t.length, a = uh(t);
				return c({
					rule: e,
					state: r,
					from: n,
					to: { b: i },
					pasteEvt: a
				});
			}
			let p = n.doc.content.findDiffStart(r.doc.content), m = n.doc.content.findDiffEnd(r.doc.content);
			if (Hm(p) && m && p !== m.b) return c({
				rule: e,
				state: r,
				from: p,
				to: m,
				pasteEvt: o
			});
		}
	}));
}
var fh = class {
	constructor(e, t) {
		this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = t, this.baseExtensions = e, this.extensions = ip(e), this.hasSchemaSpec = t.options.schemaSpec !== void 0, this.schema = np(this.extensions, t, t.options.schemaSpec), this.setupExtensions();
	}
	get commands() {
		return this.extensions.reduce((e, t) => {
			let n = G(t, "addCommands", {
				name: t.name,
				options: t.options,
				storage: this.editor.extensionStorage[t.name],
				editor: this.editor,
				type: gp(t.name, this.schema)
			});
			return n ? {
				...e,
				...n()
			} : e;
		}, {});
	}
	get plugins() {
		let { editor: e } = this, t = rp([...this.extensions].reverse()).flatMap((t) => {
			let n = {
				name: t.name,
				options: t.options,
				storage: this.editor.extensionStorage[t.name],
				editor: e,
				type: gp(t.name, this.schema)
			}, r = [], i = G(t, "addKeyboardShortcuts", n), a = {};
			if (t.type === "mark" && G(t, "exitable", n) && (a.ArrowRight = () => ah.handleExit({
				editor: e,
				mark: t
			})), i) {
				let t = Object.fromEntries(Object.entries(i()).map(([t, n]) => [t, () => n({ editor: e })]));
				a = {
					...a,
					...t
				};
			}
			let o = Fu(a);
			r.push(o);
			let s = G(t, "addInputRules", n);
			if (Cp(t, e.options.enableInputRules) && s) {
				let t = s();
				if (t && t.length) {
					let n = rh({
						editor: e,
						rules: t
					}), i = Array.isArray(n) ? n : [n];
					r.push(...i);
				}
			}
			let c = G(t, "addPasteRules", n);
			if (Cp(t, e.options.enablePasteRules) && c) {
				let t = c();
				if (t && t.length) {
					let n = dh({
						editor: e,
						rules: t
					});
					r.push(...n);
				}
			}
			let l = G(t, "addProseMirrorPlugins", n);
			if (l) {
				let e = l();
				r.push(...e);
			}
			return r;
		}), n = this.createDecorationPlugin();
		return n && t.push(n), t;
	}
	createDecorationPlugin() {
		var e;
		let { editor: t } = this;
		(e = this.decorationManager) == null || e.destroy();
		let n = [];
		return this.extensions.forEach((e) => {
			let r = G(e, "addDecorations", {
				name: e.name,
				options: e.options,
				storage: this.editor.extensionStorage[e.name],
				editor: t,
				type: gp(e.name, this.schema)
			});
			r && n.push({
				name: e.name,
				addDecorations: r
			});
		}), this.decorationManager = new Rm({
			editor: t,
			entries: n
		}), this.decorationManager.plugin;
	}
	get attributes() {
		let e = Gf(this.extensions);
		return this.hasSchemaSpec ? If(e, this.schema) : e;
	}
	get nodeViews() {
		let { editor: e } = this, { nodeExtensions: t } = Wf(this.extensions);
		return Object.fromEntries(t.filter((e) => !!G(e, "addNodeView")).map((t) => {
			let n = this.attributes.filter((e) => e.type === t.name), r = G(t, "addNodeView", {
				name: t.name,
				options: t.options,
				storage: this.editor.extensionStorage[t.name],
				editor: e,
				type: W(t.name, this.schema)
			});
			if (!r) return [];
			let i = r();
			return i ? [t.name, (r, a, o, s, c) => {
				let l = Xf(r, n);
				return i({
					node: r,
					view: a,
					getPos: o,
					decorations: s,
					innerDecorations: c,
					editor: e,
					extension: t,
					HTMLAttributes: l
				});
			}] : [];
		}));
	}
	dispatchTransaction(e) {
		let { editor: t } = this;
		return rp([...this.extensions].reverse()).reduceRight((e, n) => {
			let r = {
				name: n.name,
				options: n.options,
				storage: this.editor.extensionStorage[n.name],
				editor: t,
				type: gp(n.name, this.schema)
			}, i = G(n, "dispatchTransaction", r);
			return i ? (t) => {
				i.call(r, {
					transaction: t,
					next: e
				});
			} : e;
		}, e);
	}
	transformPastedHTML(e) {
		let { editor: t } = this;
		return rp([...this.extensions]).reduce((e, n) => {
			let r = {
				name: n.name,
				options: n.options,
				storage: this.editor.extensionStorage[n.name],
				editor: t,
				type: gp(n.name, this.schema)
			}, i = G(n, "transformPastedHTML", r);
			return i ? (t, n) => {
				let a = e(t, n);
				return i.call(r, a);
			} : e;
		}, e || ((e) => e));
	}
	get markViews() {
		let { editor: e } = this, { markExtensions: t } = Wf(this.extensions);
		return Object.fromEntries(t.filter((e) => !!G(e, "addMarkView")).map((t) => {
			let n = this.attributes.filter((e) => e.type === t.name), r = G(t, "addMarkView", {
				name: t.name,
				options: t.options,
				storage: this.editor.extensionStorage[t.name],
				editor: e,
				type: jd(t.name, this.schema)
			});
			return r ? [t.name, (i, a, o) => {
				let s = Xf(i, n);
				return r()({
					mark: i,
					view: a,
					inline: o,
					editor: e,
					extension: t,
					HTMLAttributes: s,
					updateAttributes: (t) => {
						Xm(i, e, t);
					}
				});
			}] : [];
		}));
	}
	destroy() {
		var e;
		(e = this.decorationManager) == null || e.destroy(), this.extensions.forEach((e) => {
			let t = e;
			for (; t.parent;) {
				let e = t.parent;
				e.child === t && (e.child = null), t = e;
			}
		}), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
	}
	setupExtensions() {
		let e = this.extensions;
		this.editor.extensionStorage = Object.fromEntries(e.map((e) => [e.name, e.storage])), e.forEach((e) => {
			let t = {
				name: e.name,
				options: e.options,
				storage: this.editor.extensionStorage[e.name],
				editor: this.editor,
				type: gp(e.name, this.schema)
			};
			e.type === "mark" && ((K(G(e, "keepOnSplit", t)) ?? !0) && this.splittableMarks.push(e.name), (K(G(e, "clearable", t)) ?? !0) || this.nonClearableMarks.push(e.name));
			let n = G(e, "onBeforeCreate", t), r = G(e, "onCreate", t), i = G(e, "onUpdate", t), a = G(e, "onSelectionUpdate", t), o = G(e, "onTransaction", t), s = G(e, "onFocus", t), c = G(e, "onBlur", t), l = G(e, "onDestroy", t);
			n && this.editor.on("beforeCreate", n), r && this.editor.on("create", r), i && this.editor.on("update", i), a && this.editor.on("selectionUpdate", a), o && this.editor.on("transaction", o), s && this.editor.on("focus", s), c && this.editor.on("blur", c), l && this.editor.on("destroy", l);
		});
	}
};
fh.resolve = ip, fh.sort = rp, fh.flatten = Pf;
var J = class e extends ih {
	constructor(...e) {
		super(...e), this.type = "extension";
	}
	static create(t = {}) {
		let n = typeof t == "function" ? t() : t;
		return new e(n);
	}
	configure(e) {
		return super.configure(e);
	}
	extend(e) {
		let t = typeof e == "function" ? e() : e;
		return super.extend(t);
	}
}, ph = J.create({
	name: "clipboardTextSerializer",
	addOptions() {
		return { blockSeparator: void 0 };
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("clipboardTextSerializer"),
			props: { clipboardTextSerializer: () => {
				let { editor: e } = this, { state: t, schema: n } = e, { doc: r, selection: i } = t, a = sp(n), { blockSeparator: o } = this.options, s = {
					...o === void 0 ? {} : { blockSeparator: o },
					textSerializers: a
				};
				return [...i.ranges].sort((e, t) => e.$from.pos - t.$from.pos).map(({ $from: e, $to: t }) => ap(r, {
					from: e.pos,
					to: t.pos
				}, s)).join(o ?? "\n\n");
			} }
		})];
	}
}), mh = J.create({
	name: "commands",
	addCommands() {
		return { ...mm };
	}
}), hh = J.create({
	name: "delete",
	onUpdate({ transaction: e, appendedTransactions: t }) {
		var n;
		let r = () => {
			var n, r;
			if (((n = this.editor.options.coreExtensionOptions) == null || (n = n.delete) == null || (r = n.filterTransaction) == null ? void 0 : r.call(n, e)) ?? e.getMeta("y-sync$")) return;
			let i = kf(e.before, [e, ...t]);
			fp(i).forEach((t) => {
				i.mapping.mapResult(t.oldRange.from).deletedAfter && i.mapping.mapResult(t.oldRange.to).deletedBefore && i.before.nodesBetween(t.oldRange.from, t.oldRange.to, (n, r) => {
					let a = r + n.nodeSize - 2, o = t.oldRange.from <= r && a <= t.oldRange.to;
					this.editor.emit("delete", {
						type: "node",
						node: n,
						from: r,
						to: a,
						newFrom: i.mapping.map(r),
						newTo: i.mapping.map(a),
						deletedRange: t.oldRange,
						newRange: t.newRange,
						partial: !o,
						editor: this.editor,
						transaction: e,
						combinedTransform: i
					});
				});
			});
			let a = i.mapping;
			i.steps.forEach((t, n) => {
				if (t instanceof Vr) {
					let r = a.slice(n).map(t.from, -1), o = a.slice(n).map(t.to), s = a.invert().map(r, -1), c = a.invert().map(o), l = r > 0 && i.doc.nodeAt(r - 1)?.marks.some((e) => e.eq(t.mark)), u = i.doc.nodeAt(o)?.marks.some((e) => e.eq(t.mark));
					this.editor.emit("delete", {
						type: "mark",
						mark: t.mark,
						from: t.from,
						to: t.to,
						deletedRange: {
							from: s,
							to: c
						},
						newRange: {
							from: r,
							to: o
						},
						partial: !!(u || l),
						editor: this.editor,
						transaction: e,
						combinedTransform: i
					});
				}
			});
		};
		((n = this.editor.options.coreExtensionOptions) == null || (n = n.delete) == null ? void 0 : n.async) ?? !0 ? setTimeout(r, 0) : r();
	}
}), gh = J.create({
	name: "drop",
	addProseMirrorPlugins() {
		return [new z({
			key: new B("tiptapDrop"),
			props: { handleDrop: (e, t, n, r) => {
				this.editor.emit("drop", {
					editor: this.editor,
					event: t,
					slice: n,
					moved: r
				});
			} }
		})];
	}
}), _h = J.create({
	name: "editable",
	addProseMirrorPlugins() {
		return [new z({
			key: new B("editable"),
			props: { editable: () => this.editor.options.editable }
		})];
	}
}), vh = new B("focusEvents"), yh = J.create({
	name: "focusEvents",
	addProseMirrorPlugins() {
		let { editor: e } = this;
		return [new z({
			key: vh,
			props: { handleDOMEvents: {
				focus: (t, n) => {
					e.isFocused = !0;
					let r = e.state.tr.setMeta("focus", { event: n }).setMeta("addToHistory", !1);
					return t.dispatch(r), !1;
				},
				blur: (t, n) => {
					e.isFocused = !1;
					let r = e.state.tr.setMeta("blur", { event: n }).setMeta("addToHistory", !1);
					return t.dispatch(r), !1;
				}
			} }
		})];
	}
}), bh = J.create({
	name: "keymap",
	addKeyboardShortcuts() {
		let e = () => this.editor.commands.first(({ commands: e }) => [
			() => e.undoInputRule(),
			() => e.command(({ tr: t }) => {
				let { selection: n, doc: r } = t, { empty: i, $anchor: a } = n, { pos: o, parent: s } = a, c = a.parent.isTextblock && o > 0 ? t.doc.resolve(o - 1) : a, l = c.parent.type.spec.isolating, u = a.pos - a.parentOffset, d = l && c.parent.childCount === 1 ? u === a.pos : I.atStart(r).from === o;
				return !i || !s.type.isTextblock || s.textContent.length || !d || d && a.parent.type.name === "paragraph" ? !1 : e.clearNodes();
			}),
			() => e.deleteSelection(),
			() => e.joinBackward(),
			() => e.selectNodeBackward()
		]), t = () => this.editor.commands.first(({ commands: e }) => [
			() => e.deleteSelection(),
			() => e.deleteCurrentNode(),
			() => e.joinForward(),
			() => e.selectNodeForward()
		]), n = {
			Enter: () => this.editor.commands.first(({ commands: e }) => [
				() => e.newlineInCode(),
				() => e.createParagraphNear(),
				() => e.liftEmptyBlock(),
				() => e.splitBlock()
			]),
			"Mod-Enter": () => this.editor.commands.exitCode(),
			Backspace: e,
			"Mod-Backspace": e,
			"Shift-Backspace": e,
			Delete: t,
			"Mod-Delete": t,
			"Mod-a": () => this.editor.commands.selectAll()
		}, r = { ...n }, i = {
			...n,
			"Ctrl-h": e,
			"Alt-Backspace": e,
			"Ctrl-d": t,
			"Ctrl-Alt-Backspace": t,
			"Alt-Delete": t,
			"Alt-d": t,
			"Ctrl-a": () => this.editor.commands.selectTextblockStart(),
			"Ctrl-e": () => this.editor.commands.selectTextblockEnd()
		};
		return Rd() || cf() ? i : r;
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("clearDocument"),
			appendTransaction: (e, t, n) => {
				if (e.some((e) => e.getMeta("composition"))) return;
				let r = e.some((e) => e.docChanged) && !t.doc.eq(n.doc), i = e.some((e) => e.getMeta("preventClearDocument"));
				if (!r || i) return;
				let { empty: a, from: o, to: s } = t.selection, c = I.atStart(t.doc).from, l = I.atEnd(t.doc).to;
				if (a || o !== c || s !== l || !Tp(n.doc)) return;
				let u = n.tr, d = ld({
					state: n,
					transaction: u
				}), { commands: f } = new ud({
					editor: this.editor,
					state: d
				});
				if (f.clearNodes(), u.steps.length) return u;
			}
		})];
	}
}), xh = J.create({
	name: "paste",
	addProseMirrorPlugins() {
		return [new z({
			key: new B("tiptapPaste"),
			props: { handlePaste: (e, t, n) => {
				this.editor.emit("paste", {
					editor: this.editor,
					event: t,
					slice: n
				});
			} }
		})];
	}
}), Sh = J.create({
	name: "tabindex",
	addOptions() {
		return { value: void 0 };
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("tabindex"),
			props: { attributes: () => !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: this.options.value ?? "0" } }
		})];
	}
}), Ch = J.create({
	name: "textDirection",
	addOptions() {
		return { direction: void 0 };
	},
	addGlobalAttributes() {
		if (!this.options.direction) return [];
		let { nodeExtensions: e } = Wf(this.extensions);
		return [{
			types: e.filter((e) => e.name !== "text").map((e) => e.name),
			attributes: { dir: {
				default: this.options.direction,
				parseHTML: (e) => {
					let t = e.getAttribute("dir");
					return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
				},
				renderHTML: (e) => e.dir ? { dir: e.dir } : {}
			} }
		}];
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("textDirection"),
			props: { attributes: () => {
				let e = this.options.direction;
				return e ? { dir: e } : {};
			} }
		})];
	}
}), wh = !1;
function Th(e) {
	if (wh) return;
	wh = !0;
	let t;
	try {
		let n = Kr.fromJSON(e, {
			from: 0,
			to: 0
		});
		if (!Op(n)) return;
		t = n.slice.content;
	} catch {
		return;
	}
	t instanceof M || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var Eh = class e {
	get name() {
		return this.node.type.name;
	}
	constructor(e, t, n = !1, r = null) {
		this.currentNode = null, this.actualDepth = null, this.isBlock = n, this.resolvedPos = e, this.editor = t, this.currentNode = r;
	}
	get node() {
		return this.currentNode || this.resolvedPos.node();
	}
	get element() {
		return this.editor.view.domAtPos(this.pos).node;
	}
	get depth() {
		return this.actualDepth ?? this.resolvedPos.depth;
	}
	get pos() {
		return this.resolvedPos.pos;
	}
	get content() {
		return this.node.content;
	}
	set content(e) {
		let t = this.from, n = this.to;
		if (this.isBlock) {
			if (this.content.size === 0) {
				console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
				return;
			}
			t = this.from + 1, n = this.to - 1;
		}
		this.editor.commands.insertContentAt({
			from: t,
			to: n
		}, e);
	}
	get attributes() {
		return this.node.attrs;
	}
	get textContent() {
		return this.node.textContent;
	}
	get size() {
		return this.node.nodeSize;
	}
	get from() {
		return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
	}
	get range() {
		return {
			from: this.from,
			to: this.to
		};
	}
	get to() {
		return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + +!this.node.isText;
	}
	get parent() {
		if (this.depth === 0) return null;
		let t = this.resolvedPos.start(this.resolvedPos.depth - 1), n = this.resolvedPos.doc.resolve(t);
		return new e(n, this.editor);
	}
	get before() {
		let t = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
		return t.depth !== this.depth && (t = this.resolvedPos.doc.resolve(this.from - 3)), new e(t, this.editor);
	}
	get after() {
		let t = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
		return t.depth !== this.depth && (t = this.resolvedPos.doc.resolve(this.to + 3)), new e(t, this.editor);
	}
	get children() {
		let t = [];
		return this.node.content.forEach((n, r) => {
			let i = n.isBlock && !n.isTextblock, a = n.isAtom && !n.isText, o = n.isInline, s = this.pos + r + +!a;
			if (s < 0 || s > this.resolvedPos.doc.nodeSize - 2) return;
			let c = this.resolvedPos.doc.resolve(s);
			if (!i && !o && c.depth <= this.depth) return;
			let l = new e(c, this.editor, i, i || o ? n : null);
			i && (l.actualDepth = this.depth + 1), t.push(l);
		}), t;
	}
	get firstChild() {
		return this.children[0] || null;
	}
	get lastChild() {
		let e = this.children;
		return e[e.length - 1] || null;
	}
	closest(e, t = {}) {
		let n = null, r = this.parent;
		for (; r && !n;) {
			if (r.node.type.name === e) {
				if (Object.keys(t).length > 0) {
					let e = r.node.attrs, n = Object.keys(t);
					for (let r = 0; r < n.length; r += 1) {
						let i = n[r];
						if (e[i] !== t[i]) break;
					}
				} else n = r;
			}
			r = r.parent;
		}
		return n;
	}
	querySelector(e, t = {}) {
		return this.querySelectorAll(e, t, !0)[0] || null;
	}
	querySelectorAll(e, t = {}, n = !1) {
		let r = [];
		if (!this.children || this.children.length === 0) return r;
		let i = Object.keys(t);
		return this.children.forEach((a) => {
			n && r.length > 0 || (a.node.type.name === e && i.every((e) => t[e] === a.node.attrs[e]) && r.push(a), !(n && r.length > 0) && (r = r.concat(a.querySelectorAll(e, t, n))));
		}), r;
	}
	setAttribute(e) {
		let { tr: t } = this.editor.state;
		t.setNodeMarkup(this.from, void 0, {
			...this.node.attrs,
			...e
		}), this.editor.view.dispatch(t);
	}
}, Dh = ".ProseMirror {\n  position: relative;\n}\n\n.ProseMirror {\n  word-wrap: break-word;\n  white-space: pre-wrap;\n  white-space: break-spaces;\n  -webkit-font-variant-ligatures: none;\n  font-variant-ligatures: none;\n  font-feature-settings: \"liga\" 0; /* the above doesn't seem to work in Edge */\n}\n\n.ProseMirror [contenteditable=\"false\"] {\n  white-space: normal;\n}\n\n.ProseMirror [contenteditable=\"false\"] [contenteditable=\"true\"] {\n  white-space: pre-wrap;\n}\n\n.ProseMirror pre {\n  white-space: pre-wrap;\n}\n\nimg.ProseMirror-separator {\n  display: inline !important;\n  border: none !important;\n  margin: 0 !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n\n.ProseMirror-gapcursor {\n  display: none;\n  pointer-events: none;\n  position: absolute;\n  margin: 0;\n}\n\n.ProseMirror-gapcursor:after {\n  content: \"\";\n  display: block;\n  position: absolute;\n  top: -2px;\n  width: 20px;\n  border-top: 1px solid black;\n  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;\n}\n\n@keyframes ProseMirror-cursor-blink {\n  to {\n    visibility: hidden;\n  }\n}\n\n.ProseMirror-hideselection *::selection {\n  background: transparent;\n}\n\n.ProseMirror-hideselection *::-moz-selection {\n  background: transparent;\n}\n\n.ProseMirror-hideselection * {\n  caret-color: transparent;\n}\n\n.ProseMirror-focused .ProseMirror-gapcursor {\n  display: block;\n}", Oh = class extends vm {
	constructor(e = {}) {
		super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = {
			element: typeof document < "u" ? document.createElement("div") : null,
			content: "",
			injectCSS: !0,
			injectNonce: void 0,
			extensions: [],
			autofocus: !1,
			editable: !0,
			textDirection: void 0,
			editorProps: {},
			parseOptions: {},
			coreExtensionOptions: {},
			enableInputRules: !0,
			enablePasteRules: !0,
			enableCoreExtensions: !0,
			enableContentCheck: !1,
			emitContentError: !1,
			onBeforeCreate: () => null,
			onCreate: () => null,
			onMount: () => null,
			onUnmount: () => null,
			onUpdate: () => null,
			onSelectionUpdate: () => null,
			onTransaction: () => null,
			onFocus: () => null,
			onBlur: () => null,
			onDestroy: () => null,
			onContentError: ({ error: e }) => {
				throw e;
			},
			onPaste: () => null,
			onDrop: () => null,
			onDelete: () => null,
			enableExtensionDispatchTransaction: !0
		}, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = {
			getUpdatedPosition: Ap,
			createMappablePosition: jp
		}, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: e, slice: t, moved: n }) => this.options.onDrop(e, t, n)), this.on("paste", ({ event: e, slice: t }) => this.options.onPaste(e, t)), this.on("delete", this.options.onDelete);
		let t = this.createDoc();
		if (!this.editorState) {
			let e = Id(t, this.options.autofocus);
			this.editorState = ia.create({
				doc: t,
				schema: this.schema,
				selection: e || void 0
			});
		}
		Th(this.schema), this.options.element && this.mount(this.options.element);
	}
	mount(e) {
		if (typeof document > "u") throw Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
		this.createView(e), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
			this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
		}, 0);
	}
	unmount() {
		if (this.editorView) {
			this.editorState = this.editorView.state;
			let e = this.editorView.dom;
			e?.editor && delete e.editor, this.editorView.destroy();
		}
		if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
			typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
		} catch (e) {
			console.warn("Failed to remove CSS element:", e);
		}
		this.css = null, this.emit("unmount", { editor: this });
	}
	get storage() {
		return this.extensionStorage;
	}
	get commands() {
		return this.commandManager.commands;
	}
	chain() {
		return this.commandManager ? this.commandManager.chain() : ud.createFakeChain();
	}
	can() {
		return this.commandManager ? this.commandManager.can() : ud.createFallbackCan();
	}
	injectCSS() {
		this.options.injectCSS && typeof document < "u" && (this.css = Bm(Dh, this.options.injectNonce));
	}
	setOptions(e = {}) {
		this.options = {
			...this.options,
			...e
		}, this.editorView && this.state && !this.isDestroyed && (this.options.editorProps && this.view.setProps({
			...this.options.editorProps,
			attributes: this.getEditorViewAttributes()
		}), this.view.updateState(this.state));
	}
	setEditable(e, t = !0) {
		this.setOptions({ editable: e }), t && this.emit("update", {
			editor: this,
			transaction: this.state.tr,
			appendedTransactions: []
		});
	}
	get isEditable() {
		return this.options.editable && this.view && this.view.editable;
	}
	get view() {
		return this.editorView ? this.editorView : new Proxy({
			state: this.editorState,
			updateState: (e) => {
				this.editorState = e;
			},
			dispatch: (e) => {
				this.dispatchTransaction(e);
			},
			composing: !1,
			dragging: null,
			editable: !0,
			isDestroyed: !1
		}, { get: (e, t) => {
			if (this.editorView) return this.editorView[t];
			if (t === "state") return this.editorState;
			if (t in e) return Reflect.get(e, t);
			throw Error(`[tiptap error]: The editor view is not available. Cannot access view['${t}']. The editor may not be mounted yet.`);
		} });
	}
	get state() {
		return ym && !this.hasWarnedStaleDecorationRead && _m(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
	}
	registerPlugin(e, t) {
		let n = Kf(t) ? t(e, [...this.state.plugins]) : [...this.state.plugins, e], r = this.state.reconfigure({ plugins: n });
		return this.view.updateState(r), r;
	}
	unregisterPlugin(e) {
		if (this.isDestroyed) return;
		let t = this.state.plugins, n = t;
		if ([].concat(e).forEach((e) => {
			let t = typeof e == "string" ? `${e}$` : e.key;
			n = n.filter((e) => !e.key.startsWith(t));
		}), t.length === n.length) return;
		let r = this.state.reconfigure({ plugins: n });
		return this.view.updateState(r), r;
	}
	createExtensionManager() {
		var e, t;
		let n = [...this.options.enableCoreExtensions ? [
			_h,
			ph.configure({ blockSeparator: (e = this.options.coreExtensionOptions) == null || (e = e.clipboardTextSerializer) == null ? void 0 : e.blockSeparator }),
			mh,
			yh,
			bh,
			Sh.configure({ value: (t = this.options.coreExtensionOptions) == null || (t = t.tabindex) == null ? void 0 : t.value }),
			gh,
			xh,
			hh,
			Ch.configure({ direction: this.options.textDirection })
		].filter((e) => typeof this.options.enableCoreExtensions != "object" || this.options.enableCoreExtensions[e.name] !== !1) : [], ...this.options.extensions].filter((e) => [
			"extension",
			"node",
			"mark"
		].includes(e?.type));
		this.extensionManager = new fh(n, this);
	}
	createCommandManager() {
		this.commandManager = new ud({ editor: this });
	}
	createSchema() {
		this.schema = this.extensionManager.schema;
	}
	createDoc() {
		let e;
		try {
			e = Ef(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
		} catch (e) {
			if (!(e instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e.message)) throw e;
			let t = Ef(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
			return this.editorState = ia.create({
				doc: t,
				schema: this.schema,
				selection: Id(t, this.options.autofocus) || void 0
			}), this.emit("contentError", {
				editor: this,
				error: e,
				disableCollaboration: () => {
					"collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((e) => e.name !== "collaboration"), this.createExtensionManager();
				}
			}), this.editorState.doc;
		}
		return e;
	}
	getEditorViewAttributes() {
		let e = this.options.editorProps?.attributes;
		return Kf(e) ? (t) => ({
			role: "textbox",
			...e(t)
		}) : {
			role: "textbox",
			...e
		};
	}
	createView(e) {
		let { editorProps: t, enableExtensionDispatchTransaction: n } = this.options, r = t.dispatchTransaction || this.dispatchTransaction.bind(this), i = n ? this.extensionManager.dispatchTransaction(r) : r, a = t.transformPastedHTML, o = this.extensionManager.transformPastedHTML(a);
		this.editorView = new hu(e, {
			...t,
			attributes: this.getEditorViewAttributes(),
			dispatchTransaction: i,
			transformPastedHTML: o,
			state: this.editorState,
			markViews: this.extensionManager.markViews,
			nodeViews: this.extensionManager.nodeViews
		});
		let s = this.state.reconfigure({ plugins: this.extensionManager.plugins });
		this.view.updateState(s), this.prependClass(), this.injectCSS();
		let c = this.view.dom;
		c.editor = this;
	}
	createNodeViews() {
		this.view.isDestroyed || this.view.setProps({
			markViews: this.extensionManager.markViews,
			nodeViews: this.extensionManager.nodeViews
		});
	}
	prependClass() {
		this.view.dom.className = `${this.className} ${this.view.dom.className}`;
	}
	captureTransaction(e) {
		this.isCapturingTransaction = !0, e(), this.isCapturingTransaction = !1;
		let t = this.capturedTransaction;
		return this.capturedTransaction = null, t;
	}
	dispatchTransaction(e) {
		if (this.view.isDestroyed) return;
		if (this.isCapturingTransaction) {
			if (!this.capturedTransaction) {
				this.capturedTransaction = e;
				return;
			}
			e.steps.forEach((e) => this.capturedTransaction?.step(e));
			return;
		}
		let { state: t, transactions: n } = this.state.applyTransaction(e), r = !this.state.selection.eq(t.selection), i = n.includes(e), a = this.state;
		if (this.emit("beforeTransaction", {
			editor: this,
			transaction: e,
			nextState: t
		}), !i) return;
		this.view.updateState(t), this.emit("transaction", {
			editor: this,
			transaction: e,
			appendedTransactions: n.slice(1)
		}), r && this.emit("selectionUpdate", {
			editor: this,
			transaction: e
		});
		let o = n.findLast((e) => e.getMeta("focus") || e.getMeta("blur")), s = o?.getMeta("focus"), c = o?.getMeta("blur");
		s && this.emit("focus", {
			editor: this,
			event: s.event,
			transaction: o
		}), c && this.emit("blur", {
			editor: this,
			event: c.event,
			transaction: o
		}), !(e.getMeta("preventUpdate") || !n.some((e) => e.docChanged) || a.doc.eq(t.doc)) && this.emit("update", {
			editor: this,
			transaction: e,
			appendedTransactions: n.slice(1)
		});
	}
	getAttributes(e) {
		return lp(this.state, e);
	}
	isActive(e, t) {
		let n = typeof e == "string" ? e : null, r = typeof e == "string" ? t : e;
		return bp(this.state, n, r);
	}
	getJSON() {
		return this.state.doc.toJSON();
	}
	getHTML() {
		return Ff(this.state.doc.content, this.schema);
	}
	getText(e) {
		let { blockSeparator: t = "\n\n", textSerializers: n = {} } = e || {};
		return op(this.state.doc, {
			blockSeparator: t,
			textSerializers: {
				...sp(this.schema),
				...n
			}
		});
	}
	get isEmpty() {
		return Tp(this.state.doc);
	}
	destroy() {
		this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
	}
	get isDestroyed() {
		return this.editorView?.isDestroyed ?? !0;
	}
	$node(e, t) {
		return this.$doc?.querySelector(e, t) || null;
	}
	$nodes(e, t) {
		return this.$doc?.querySelectorAll(e, t) || null;
	}
	$pos(e) {
		let t = this.state.doc.resolve(e), n = e > 0 && t.nodeAfter && !t.nodeAfter.isText && t.nodeAfter.isAtom ? t.nodeAfter : null;
		return new Eh(t, this, !1, n);
	}
	get $doc() {
		return this.$pos(0);
	}
};
function kh(e) {
	return new Zm({
		find: e.find,
		handler: ({ state: t, range: n, match: r }) => {
			let i = K(e.getAttributes, void 0, r);
			if (i === !1 || i === null) return null;
			let { tr: a } = t, o = r[r.length - 1], s = r[0];
			if (o) {
				let r = s.search(/\S/), c = n.from + s.indexOf(o), l = c + o.length;
				if (pp(n.from, n.to, t.doc).filter((t) => t.mark.type.excluded.find((n) => n === e.type && n !== t.mark.type)).filter((e) => e.to > c).length) return null;
				l < n.to && a.delete(l, n.to), c > n.from && a.delete(n.from + r, c);
				let u = n.from + r + o.length;
				a.addMark(n.from + r, u, e.type.create(i || {})), a.removeStoredMark(e.type);
			}
		},
		undoable: e.undoable
	});
}
function Ah(e) {
	return new Zm({
		find: e.find,
		handler: ({ state: t, range: n, match: r }) => {
			let i = K(e.getAttributes, void 0, r) || {}, { tr: a } = t, o = n.from, s = n.to, c = e.type.create(i);
			if (r[1]) {
				let e = o + r[0].lastIndexOf(r[1]);
				e > s ? e = s : s = e + r[1].length;
				let t = r[0][r[0].length - 1];
				a.insertText(t, o + r[0].length - 1), a.replaceWith(e, s, c);
			} else if (r[0]) {
				let t = e.type.isInline ? o : o - 1;
				a.insert(t, e.type.create(i)).delete(a.mapping.map(o), a.mapping.map(s));
			}
			a.scrollIntoView();
		},
		undoable: e.undoable
	});
}
function jh(e) {
	return new Zm({
		find: e.find,
		handler: ({ state: t, range: n, match: r }) => {
			let i = t.doc.resolve(n.from), a = K(e.getAttributes, void 0, r) || {};
			if (!i.node(-1).canReplaceWith(i.index(-1), i.indexAfter(-1), e.type)) return null;
			t.tr.delete(n.from, n.to).setBlockType(n.from, n.from, e.type, a);
		},
		undoable: e.undoable
	});
}
function Mh(e) {
	return new Zm({
		find: e.find,
		handler: ({ state: t, range: n, match: r, chain: i }) => {
			let a = K(e.getAttributes, void 0, r) || {}, o = t.tr.delete(n.from, n.to), s = o.doc.resolve(n.from).blockRange(), c = s && ti(s, e.type, a);
			if (!c) return null;
			if (o.wrap(s, c), e.keepMarks && e.editor) {
				let { selection: n, storedMarks: r } = t, { splittableMarks: i } = e.editor.extensionManager, a = r || n.$to.parentOffset && n.$from.marks();
				if (a) {
					let e = a.filter((e) => i.includes(e.type.name));
					o.ensureMarks(e);
				}
			}
			if (e.keepAttributes) {
				let t = e.type.name === "bulletList" || e.type.name === "orderedList" ? "listItem" : "taskList";
				i().updateAttributes(t, a).run();
			}
			let l = o.doc.resolve(n.from - 1).nodeBefore;
			l && l.type === e.type && pi(o.doc, n.from - 1) && (!e.joinPredicate || e.joinPredicate(r, l)) && o.join(n.from - 1);
		},
		undoable: e.undoable
	});
}
var Nh = (e) => "touches" in e, Ph = class {
	constructor(e) {
		var t;
		this.directions = [
			"bottom-left",
			"bottom-right",
			"top-left",
			"top-right"
		], this.minSize = {
			height: 8,
			width: 8
		}, this.preserveAspectRatio = !1, this.classNames = {
			container: "",
			wrapper: "",
			handle: "",
			resizing: ""
		}, this.initialWidth = 0, this.initialHeight = 0, this.aspectRatio = 1, this.isResizing = !1, this.activeHandle = null, this.startX = 0, this.startY = 0, this.startWidth = 0, this.startHeight = 0, this.isShiftKeyPressed = !1, this.lastEditableState = void 0, this.handleMap = /* @__PURE__ */ new Map(), this.handleMouseMove = (e) => {
			if (!this.isResizing || !this.activeHandle) return;
			let t = e.clientX - this.startX, n = e.clientY - this.startY;
			this.handleResize(t, n);
		}, this.handleTouchMove = (e) => {
			if (!this.isResizing || !this.activeHandle) return;
			let t = e.touches[0];
			if (!t) return;
			let n = t.clientX - this.startX, r = t.clientY - this.startY;
			this.handleResize(n, r);
		}, this.handleMouseUp = () => {
			if (!this.isResizing) return;
			let e = this.element.offsetWidth, t = this.element.offsetHeight;
			this.onCommit(e, t), this.isResizing = !1, this.activeHandle = null, this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp);
		}, this.handleKeyDown = (e) => {
			e.key === "Shift" && (this.isShiftKeyPressed = !0);
		}, this.handleKeyUp = (e) => {
			e.key === "Shift" && (this.isShiftKeyPressed = !1);
		}, this.node = e.node, this.editor = e.editor, this.element = e.element, this.element.draggable = !1, this.contentElement = e.contentElement, this.getPos = e.getPos, this.onResize = e.onResize, this.onCommit = e.onCommit, this.onUpdate = e.onUpdate, e.options?.min && (this.minSize = {
			...this.minSize,
			...e.options.min
		}), e.options?.max && (this.maxSize = e.options.max), e != null && (t = e.options) != null && t.directions && (this.directions = e.options.directions), e.options?.preserveAspectRatio && (this.preserveAspectRatio = e.options.preserveAspectRatio), e.options?.className && (this.classNames = {
			container: e.options.className.container || "",
			wrapper: e.options.className.wrapper || "",
			handle: e.options.className.handle || "",
			resizing: e.options.className.resizing || ""
		}), e.options?.createCustomHandle && (this.createCustomHandle = e.options.createCustomHandle), this.wrapper = this.createWrapper(), this.container = this.createContainer(), this.applyInitialSize(), this.attachHandles(), this.editor.on("update", this.handleEditorUpdate.bind(this));
	}
	get dom() {
		return this.container;
	}
	get contentDOM() {
		return this.contentElement ?? null;
	}
	handleEditorUpdate() {
		let e = this.editor.isEditable;
		e !== this.lastEditableState && (this.lastEditableState = e, e ? e && this.handleMap.size === 0 && this.attachHandles() : this.removeHandles());
	}
	update(e, t, n) {
		return e.type === this.node.type && (this.node = e, !this.onUpdate || this.onUpdate(e, t, n));
	}
	destroy() {
		this.isResizing && (this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp), this.isResizing = !1, this.activeHandle = null), this.editor.off("update", this.handleEditorUpdate.bind(this)), this.container.remove();
	}
	createContainer() {
		let e = document.createElement("div");
		return e.dataset.resizeContainer = "", e.dataset.node = this.node.type.name, e.style.display = this.node.type.isInline ? "inline-flex" : "flex", this.classNames.container && (e.className = this.classNames.container), e.appendChild(this.wrapper), e;
	}
	createWrapper() {
		let e = document.createElement("div");
		return e.style.position = "relative", e.style.display = "block", e.dataset.resizeWrapper = "", this.classNames.wrapper && (e.className = this.classNames.wrapper), e.appendChild(this.element), e;
	}
	createHandle(e) {
		let t = document.createElement("div");
		return t.dataset.resizeHandle = e, t.style.position = "absolute", this.classNames.handle && (t.className = this.classNames.handle), t;
	}
	positionHandle(e, t) {
		let n = t.includes("top"), r = t.includes("bottom"), i = t.includes("left"), a = t.includes("right");
		n && (e.style.top = "0"), r && (e.style.bottom = "0"), i && (e.style.left = "0"), a && (e.style.right = "0"), (t === "top" || t === "bottom") && (e.style.left = "0", e.style.right = "0"), (t === "left" || t === "right") && (e.style.top = "0", e.style.bottom = "0");
	}
	attachHandles() {
		this.directions.forEach((e) => {
			let t;
			t = this.createCustomHandle ? this.createCustomHandle(e) : this.createHandle(e), t instanceof HTMLElement || (console.warn(`[ResizableNodeView] createCustomHandle("${e}") did not return an HTMLElement. Falling back to default handle.`), t = this.createHandle(e)), this.createCustomHandle || this.positionHandle(t, e), t.addEventListener("mousedown", (t) => this.handleResizeStart(t, e)), t.addEventListener("touchstart", (t) => this.handleResizeStart(t, e)), this.handleMap.set(e, t), this.wrapper.appendChild(t);
		});
	}
	removeHandles() {
		this.handleMap.forEach((e) => e.remove()), this.handleMap.clear();
	}
	applyInitialSize() {
		let e = this.node.attrs.width, t = this.node.attrs.height;
		e ? (this.element.style.width = `${e}px`, this.initialWidth = e) : this.initialWidth = this.element.offsetWidth, t ? (this.element.style.height = `${t}px`, this.initialHeight = t) : this.initialHeight = this.element.offsetHeight, this.initialWidth > 0 && this.initialHeight > 0 && (this.aspectRatio = this.initialWidth / this.initialHeight);
	}
	handleResizeStart(e, t) {
		e.preventDefault(), e.stopPropagation(), this.isResizing = !0, this.activeHandle = t, Nh(e) ? (this.startX = e.touches[0].clientX, this.startY = e.touches[0].clientY) : (this.startX = e.clientX, this.startY = e.clientY), this.startWidth = this.element.offsetWidth, this.startHeight = this.element.offsetHeight, this.startWidth > 0 && this.startHeight > 0 && (this.aspectRatio = this.startWidth / this.startHeight), this.getPos(), this.container.dataset.resizeState = "true", this.classNames.resizing && this.container.classList.add(this.classNames.resizing), document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("touchmove", this.handleTouchMove), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("keydown", this.handleKeyDown), document.addEventListener("keyup", this.handleKeyUp);
	}
	handleResize(e, t) {
		if (!this.activeHandle) return;
		let n = this.preserveAspectRatio || this.isShiftKeyPressed, { width: r, height: i } = this.calculateNewDimensions(this.activeHandle, e, t), a = this.applyConstraints(r, i, n);
		this.element.style.width = `${a.width}px`, this.element.style.height = `${a.height}px`, this.onResize && this.onResize(a.width, a.height);
	}
	calculateNewDimensions(e, t, n) {
		let r = this.startWidth, i = this.startHeight, a = e.includes("right"), o = e.includes("left"), s = e.includes("bottom"), c = e.includes("top");
		return a ? r = this.startWidth + t : o && (r = this.startWidth - t), s ? i = this.startHeight + n : c && (i = this.startHeight - n), (e === "right" || e === "left") && (r = this.startWidth + (a ? t : -t)), (e === "top" || e === "bottom") && (i = this.startHeight + (s ? n : -n)), this.preserveAspectRatio || this.isShiftKeyPressed ? this.applyAspectRatio(r, i, e) : {
			width: r,
			height: i
		};
	}
	applyConstraints(e, t, n) {
		if (!n) {
			let n = Math.max(this.minSize.width, e), r = Math.max(this.minSize.height, t);
			return this.maxSize?.width && (n = Math.min(this.maxSize.width, n)), this.maxSize?.height && (r = Math.min(this.maxSize.height, r)), {
				width: n,
				height: r
			};
		}
		let r = e, i = t;
		return r < this.minSize.width && (r = this.minSize.width, i = r / this.aspectRatio), i < this.minSize.height && (i = this.minSize.height, r = i * this.aspectRatio), this.maxSize?.width && r > this.maxSize.width && (r = this.maxSize.width, i = r / this.aspectRatio), this.maxSize?.height && i > this.maxSize.height && (i = this.maxSize.height, r = i * this.aspectRatio), {
			width: r,
			height: i
		};
	}
	applyAspectRatio(e, t, n) {
		return n === "left" || n === "right" ? {
			width: e,
			height: e / this.aspectRatio
		} : n === "top" || n === "bottom" ? {
			width: t * this.aspectRatio,
			height: t
		} : {
			width: e,
			height: e / this.aspectRatio
		};
	}
}, Y = class e extends ih {
	constructor(...e) {
		super(...e), this.type = "node";
	}
	static create(t = {}) {
		let n = typeof t == "function" ? t() : t;
		return new e(n);
	}
	configure(e) {
		return super.configure(e);
	}
	extend(e) {
		let t = typeof e == "function" ? e() : e;
		return super.extend(t);
	}
}, Fh = class {
	constructor(e, t, n) {
		this.isDragging = !1, this.component = e, this.editor = t.editor, this.options = {
			stopEvent: null,
			ignoreMutation: null,
			...n
		}, this.extension = t.extension, this.node = t.node, this.decorations = t.decorations, this.innerDecorations = t.innerDecorations, this.view = t.view, this.HTMLAttributes = t.HTMLAttributes, this.getPos = () => {
			try {
				return t.getPos();
			} catch {
				return;
			}
		}, this.mount();
	}
	mount() {}
	get dom() {
		return this.editor.view.dom;
	}
	get contentDOM() {
		return null;
	}
	onDragStart(e) {
		let { view: t } = this.editor, n = e.target, r = n.nodeType === 3 ? n.parentElement?.closest("[data-drag-handle]") : n.closest("[data-drag-handle]");
		if (!this.dom || this.contentDOM?.contains(n) || !r) return;
		let i = 0, a = 0;
		if (this.dom !== r) {
			let t = this.dom.getBoundingClientRect(), n = r.getBoundingClientRect(), o = e.offsetX ?? e.nativeEvent?.offsetX, s = e.offsetY ?? e.nativeEvent?.offsetY;
			i = n.x - t.x + o, a = n.y - t.y + s;
		}
		let o = this.dom.cloneNode(!0);
		try {
			let e = this.dom.getBoundingClientRect();
			o.style.width = `${Math.round(e.width)}px`, o.style.height = `${Math.round(e.height)}px`, o.style.boxSizing = "border-box", o.style.pointerEvents = "none";
		} catch {}
		let s = null;
		try {
			var c;
			s = document.createElement("div"), s.style.position = "absolute", s.style.top = "-9999px", s.style.left = "-9999px", s.style.pointerEvents = "none", s.appendChild(o), document.body.appendChild(s), (c = e.dataTransfer) == null || c.setDragImage(o, i, a);
		} finally {
			s && setTimeout(() => {
				try {
					s?.remove();
				} catch {}
			}, 0);
		}
		let l = this.getPos();
		if (typeof l != "number") return;
		let u = R.create(t.state.doc, l), d = t.state.tr.setSelection(u);
		t.dispatch(d);
	}
	stopEvent(e) {
		if (!this.dom) return !1;
		if (typeof this.options.stopEvent == "function") return this.options.stopEvent({ event: e });
		let t = e.target;
		if (!this.dom.contains(t) || this.contentDOM?.contains(t)) return !1;
		let n = e.type.startsWith("drag"), r = e.type === "dragover" || e.type === "dragenter", i = e.type === "drop";
		if (([
			"INPUT",
			"BUTTON",
			"SELECT",
			"TEXTAREA"
		].includes(t.tagName) || t.isContentEditable) && !i && !n) return !0;
		let { isEditable: a } = this.editor, { isDragging: o } = this, s = !!this.node.type.spec.draggable, c = R.isSelectable(this.node), l = e.type === "copy", u = e.type === "paste", d = e.type === "cut", f = e.type === "mousedown";
		if (!s && c && n && e.target === this.dom && e.preventDefault(), s && n && !o && e.target === this.dom) return e.preventDefault(), !1;
		if (s && a && !o && f) {
			let e = t.closest("[data-drag-handle]");
			e && (this.dom === e || this.dom.contains(e)) && (this.isDragging = !0, document.addEventListener("dragend", () => {
				this.isDragging = !1;
			}, { once: !0 }), document.addEventListener("drop", () => {
				this.isDragging = !1;
			}, { once: !0 }), document.addEventListener("mouseup", () => {
				this.isDragging = !1;
			}, { once: !0 }));
		}
		return !(o || r || i || l || u || d || f && c);
	}
	ignoreMutation(e) {
		return this.dom ? this.contentDOM ? typeof this.options.ignoreMutation == "function" ? this.options.ignoreMutation({ mutation: e }) : this.node.isLeaf || this.node.isAtom ? !0 : e.type === "selection" || this.contentDOM.contains(e.target) && e.type === "childList" && (Rd() || Ld()) && this.editor.isFocused && [...Array.from(e.addedNodes), ...Array.from(e.removedNodes)].every((e) => e.isContentEditable) ? !1 : this.contentDOM === e.target && e.type === "attributes" || !this.contentDOM.contains(e.target) : e.type !== "selection" : !0;
	}
	updateAttributes(e) {
		this.editor.commands.command(({ tr: t }) => {
			let n = this.getPos();
			return typeof n == "number" && (t.setNodeMarkup(n, void 0, {
				...this.node.attrs,
				...e
			}), !0);
		});
	}
	deleteNode() {
		let e = this.getPos();
		if (typeof e != "number") return;
		let t = e + this.node.nodeSize;
		this.editor.commands.deleteRange({
			from: e,
			to: t
		});
	}
};
function Ih(e) {
	return new oh({
		find: e.find,
		handler: ({ state: t, range: n, match: r, pasteEvent: i }) => {
			let a = K(e.getAttributes, void 0, r, i);
			if (a === !1 || a === null) return null;
			let { tr: o } = t, s = r[r.length - 1], c = r[0], l = n.to;
			if (s) {
				let i = c.search(/\S/), u = n.from + c.indexOf(s), d = u + s.length;
				if (pp(n.from, n.to, t.doc).filter((t) => t.mark.type.excluded.find((n) => n === e.type && n !== t.mark.type)).filter((e) => e.to > u).length) return null;
				d < n.to && o.delete(d, n.to), u > n.from && o.delete(n.from + i, u), l = n.from + i + s.length, o.addMark(n.from + i, l, e.type.create(a || {})), r.index !== void 0 && r.input !== void 0 && r.index + r[0].length >= r.input.length || o.removeStoredMark(e.type);
			}
		}
	});
}
var Lh = [
	"image",
	"video",
	"audio"
], Rh = [
	"image/*",
	"video/*",
	"audio/*",
	".avif"
];
function zh(e) {
	return !!e && Lh.includes(e);
}
function Bh(e) {
	if (!e) return null;
	let t = e.toLowerCase();
	return t.startsWith("image/") ? "image" : t.startsWith("video/") ? "video" : t.startsWith("audio/") ? "audio" : null;
}
function Vh(e) {
	return Bh(e.type);
}
function Hh(e) {
	if (e.childCount === 1) {
		let t = e.firstChild;
		return t?.type.name === "paragraph" && t.content.size === 0;
	}
	return e.childCount === 0;
}
function Uh(e) {
	return Hh(e.doc);
}
function Wh(e, t) {
	return e.type.name === "paragraph" && e.content.size === t && e.textContent.trim().length === t;
}
var Gh = /:([A-Za-z0-9_-]{1,64}):/g;
function Kh(e, t) {
	typeof e.forEach == "function" && e.forEach((e) => t(e));
}
function qh(e) {
	if (typeof e != "string" || !e) return !1;
	try {
		let t = new URL(e);
		return t.protocol === "http:" || t.protocol === "https:";
	} catch {
		return !1;
	}
}
function Jh(e) {
	let t = Gt(e?.shortcode), n = e?.src;
	if (!t || !qh(n)) return null;
	let r = typeof e?.setAddress == "string" ? e.setAddress.trim() : "";
	return {
		identityKey: typeof e?.identityKey == "string" && e.identityKey ? e.identityKey : qt({
			shortcodeLower: Kt(t),
			src: n,
			setAddress: r || null
		}),
		shortcode: t,
		shortcodeLower: Kt(t),
		src: n,
		setAddress: r
	};
}
function Yh(e) {
	let t = Jh(e);
	if (t) return {
		type: "customEmoji",
		emoji: t
	};
	let n = Gt(e?.shortcode);
	return {
		type: "text",
		text: n ? `:${n}:` : ""
	};
}
function Xh(e) {
	let t = [];
	return Kh(e, (e) => {
		e.isText ? t.push({
			type: "text",
			text: e.text ?? ""
		}) : e.type.name === "customEmoji" ? t.push(Yh(e.attrs)) : e.type.name === "profileMention" ? t.push({
			type: "mention",
			uri: e.attrs.uri
		}) : t.push({
			type: "text",
			text: e.textContent ?? ""
		});
	}), t;
}
function Zh(e, t) {
	for (let n of e.matchAll(Gh)) {
		let e = Kt(n[1]);
		e && t.add(e);
	}
}
function Qh(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	for (let a of e) if (a.type === "media") Zh(a.text, t);
	else for (let e of a.parts) {
		if (e.type === "mention") continue;
		if (e.type === "text") {
			Zh(e.text, t);
			continue;
		}
		let a = i.get(e.emoji.shortcodeLower) ?? /* @__PURE__ */ new Set();
		a.add(e.emoji.identityKey), i.set(e.emoji.shortcodeLower, a), r.has(e.emoji.identityKey) || (r.add(e.emoji.identityKey), n.push(e.emoji));
	}
	return {
		reservedTextShortcodes: t,
		emojiOrder: n,
		originalOwners: i
	};
}
function $h(e) {
	let t = Kt(e.alias);
	if (!t || e.usedAliasShortcodes.has(t) || e.reservedTextShortcodes.has(t)) return !1;
	if (!e.isOriginalShortcode) {
		let n = e.originalOwners.get(t);
		if (n && !(n.size === 1 && n.has(e.emoji.identityKey))) return !1;
	}
	return !0;
}
function eg(e) {
	let { reservedTextShortcodes: t, emojiOrder: n, originalOwners: r } = Qh(e), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
	for (let e of n) {
		if ($h({
			alias: e.shortcode,
			emoji: e,
			isOriginalShortcode: !0,
			usedAliasShortcodes: a,
			reservedTextShortcodes: t,
			originalOwners: r
		})) {
			i.set(e.identityKey, e.shortcode), a.add(e.shortcodeLower);
			continue;
		}
		let n = 2;
		for (;;) {
			let o = `${e.shortcode}_${n}`, s = Kt(o);
			if ($h({
				alias: o,
				emoji: e,
				isOriginalShortcode: !1,
				usedAliasShortcodes: a,
				reservedTextShortcodes: t,
				originalOwners: r
			})) {
				i.set(e.identityKey, o), a.add(s);
				break;
			}
			n++;
		}
	}
	return i;
}
function tg(e) {
	let t = eg(e), n = [], r = /* @__PURE__ */ new Set();
	return {
		content: e.map((e) => {
			if (e.type === "media") return e.text;
			let i = "";
			for (let [a, o] of e.parts.entries()) {
				if (o.type === "text") {
					i += o.text;
					continue;
				}
				if (o.type === "mention") {
					let t = e.parts[a + 1];
					i += bt(o.uri, i, t?.type === "text" ? t.text : "");
					continue;
				}
				let s = t.get(o.emoji.identityKey) ?? o.emoji.shortcode;
				if (i += `:${s}:`, !r.has(o.emoji.identityKey)) {
					r.add(o.emoji.identityKey);
					let e = [
						"emoji",
						s,
						o.emoji.src
					];
					o.emoji.setAddress && e.push(o.emoji.setAddress), n.push(e);
				}
			}
			return i;
		}).join("\n"),
		emojiTags: n
	};
}
function ng(e) {
	let t = [];
	return typeof e.forEach != "function" && typeof e.descendants == "function" ? (e.descendants((e) => {
		if (e.type.name === "paragraph") t.push({
			type: "inline",
			parts: [{
				type: "text",
				text: e.textContent
			}]
		});
		else if (zh(e.type.name)) {
			let n = e.attrs?.src;
			n && t.push({
				type: "media",
				text: n
			});
		} else if (e.type.name === "customEmoji") t.push({
			type: "inline",
			parts: [Yh(e.attrs)]
		});
		else if (e.type.name === "pollQuote") {
			let n = kt(e.attrs?.uri);
			n && t.push({
				type: "media",
				text: n
			});
		}
	}), tg(t)) : (Kh(e, (e) => {
		if (e.type.name === "paragraph") t.push({
			type: "inline",
			parts: Xh(e)
		});
		else if (zh(e.type.name)) {
			let n = e.attrs?.src;
			n && t.push({
				type: "media",
				text: n
			});
		} else if (e.type.name === "customEmoji") t.push({
			type: "inline",
			parts: [Yh(e.attrs)]
		});
		else if (e.type.name === "pollQuote") {
			let n = kt(e.attrs?.uri);
			n && t.push({
				type: "media",
				text: n
			});
		}
	}), tg(t));
}
function rg(e) {
	if (!e) return null;
	try {
		return e.state?.doc ?? e.view?.state?.doc ?? null;
	} catch {
		return null;
	}
}
function ig(e) {
	let t = rg(e);
	return t ? ng(t).content : "";
}
function ag(e) {
	let t = rg(e);
	return t ? ng(t) : {
		content: "",
		emojiTags: []
	};
}
var og = /* @__PURE__ */ new WeakMap();
function sg(e) {
	return typeof e == "string" && /\S/.test(e);
}
function cg(e) {
	return zh(e.type.name);
}
function lg(e) {
	return Gt(e.attrs?.shortcode).length > 0;
}
function ug(e, t) {
	if (typeof e.childCount == "number" && typeof e.child == "function") {
		for (let n = 0; n < e.childCount; n += 1) if (t(e.child(n))) return !0;
		return !1;
	}
	let n = !1;
	return typeof e.forEach == "function" && e.forEach((e) => {
		!n && t(e) && (n = !0);
	}), n;
}
function dg(e) {
	return e.isText ? sg(e.text) : e.type.name === "customEmoji" ? lg(e) : e.type.name === "profileMention" ? vt(e.attrs?.uri) !== null : cg(e) ? !0 : sg(e.textContent);
}
function fg(e) {
	return cg(e) ? !0 : e.type.name === "paragraph" ? ug(e, dg) : e.type.name === "customEmoji" ? lg(e) : e.type.name === "pollQuote" && kt(e.attrs?.uri) !== null;
}
function pg(e) {
	let t = !1;
	return e.descendants((e) => {
		if (t) return !1;
		if (cg(e)) return t = !0, !1;
	}), t;
}
function mg(e) {
	let t = og.get(e);
	if (t !== void 0) return t;
	let n = typeof e.childCount == "number" || typeof e.forEach == "function" ? ug(e, fg) || pg(e) : pg(e) || !!ng(e).content.trim();
	return og.set(e, n), n;
}
function hg(e, t) {
	return !e || e.isDestroyed ? t : t ? !0 : mg(e.state.doc);
}
function gg(e) {
	let t = [], n = we.source;
	return e.descendants((e, r) => {
		if (!e.isText || !e.text) return;
		let i = e.text, a = new RegExp(n, "g"), o;
		for (; (o = a.exec(i)) !== null;) {
			let e = o[0].indexOf("#");
			if (e === -1) continue;
			let n = r + o.index + e, i = n + 1 + o[1].length;
			t.push({
				from: n,
				to: i,
				hashtag: o[1]
			});
		}
	}), t;
}
function _g(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	we.lastIndex = 0;
	let r;
	for (; (r = we.exec(e)) !== null;) {
		let e = r[1];
		e && e.trim() && (n.has(e) || (n.add(e), t.push(e)));
	}
	return t;
}
function vg(e) {
	let t = gg(e), n = [], r = /* @__PURE__ */ new Set();
	for (let e of t) r.has(e.hashtag) || (r.add(e.hashtag), n.push(e.hashtag));
	return n;
}
function yg(e) {
	let t, n;
	typeof e == "string" ? (n = e, t = _g(n)) : (t = vg(e), n = e.textContent);
	let r = t.map((e) => ["t", e.toLowerCase()]);
	return {
		content: n,
		hashtags: t,
		tags: r
	};
}
function bg(e, t) {
	e.content = t.content, e.hashtags = t.hashtags, e.tags = t.tags;
}
function xg(e) {
	bg($e, yg(e));
}
var Sg = new B("hashtagSuggestion"), Cg = "hashtag-pin-changed", wg = "pinned", Tg = "content-tracking-normalized";
function Eg(e) {
	return { class: tt.has(e) ? `${Te.HASHTAG_CLASS} ${wg}` : Te.HASHTAG_CLASS };
}
var Dg = "hashtag-split-head", Og = "hashtag-split-tail";
function kg(e, t) {
	let n = Sg.getState(e);
	if (!n?.active || !n.range) return t;
	let { from: r, to: i } = n.range, a = t.find(r, i).filter((e) => e.from < r && r < e.to || e.from < i && i < e.to);
	if (a.length === 0) return t;
	let o = [];
	for (let t of a) {
		let n = Eg(e.doc.textBetween(t.from + 1, t.to)).class, a = [
			t.from,
			r,
			i,
			t.to
		].filter((e, n, r) => e >= t.from && e <= t.to && r.indexOf(e) === n).sort((e, t) => e - t);
		for (let e = 0; e < a.length - 1; e += 1) {
			let t = [n];
			e < a.length - 2 && t.push(Dg), e > 0 && t.push(Og), o.push(Nl.inline(a[e], a[e + 1], { class: t.join(" ") }));
		}
	}
	return t.remove(a).add(e.doc, o);
}
function Ag(e) {
	let t = gg(e).map(({ from: e, to: t, hashtag: n }) => Nl.inline(e, t, Eg(n)));
	return U.create(e, t);
}
function jg(e) {
	return gg(e.node).map(({ from: t, to: n, hashtag: r }) => Nl.inline(e.pos + 1 + t, e.pos + 1 + n, Eg(r)));
}
function Mg(e, t) {
	return Math.max(0, Math.min(t, e.content.size));
}
function Ng(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(n, r.b)
	} : {
		from: n,
		to: n
	};
}
function Pg(e, t, n) {
	let r = e.resolve(Mg(e, t));
	for (let e = r.depth; e > 0; --e) {
		let t = r.node(e);
		if (!t.isTextblock) continue;
		let i = r.start(e), a = r.end(e), o = `${i}:${a}`;
		n.has(o) || n.set(o, {
			from: i,
			to: a,
			pos: i - 1,
			node: t
		});
		return;
	}
}
function Fg(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = Mg(e, Math.min(t, n)), a = Mg(e, Math.max(t, n));
	return Pg(e, i, r), Pg(e, a, r), e.nodesBetween(i, a, (e, t) => {
		if (!e.isTextblock) return;
		let n = t + 1, i = t + e.nodeSize - 1, a = `${n}:${i}`;
		return r.has(a) || r.set(a, {
			from: n,
			to: i,
			pos: t,
			node: e
		}), !1;
	}), Array.from(r.values()).sort((e, t) => e.from - t.from);
}
function Ig(e) {
	return `${e.from}:${e.to}`;
}
function Lg(e, t, n) {
	let r = new Map(e.map((e) => [Ig(e), e])), i = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = r.get(Ig(e));
		t && t.mark.eq(e.mark) ? i.add(t) : n.addMarks.push(e);
	}
	for (let t of e) i.has(t) || n.removeMarks.push({
		from: t.from,
		to: t.to
	});
}
function Rg(e, t, n, r, i, a) {
	let o = [], s = [], c = "", l = !1;
	if (e.node.forEach((n, i) => {
		if (!n.isText || !n.text) {
			c += " ".repeat(n.nodeSize);
			return;
		}
		let a = e.pos + 1 + i, s = a + n.nodeSize;
		if (r) {
			let e = n.marks.find((e) => e.type === t);
			if (e) {
				let t = o[o.length - 1];
				t && t.to === a && t.mark.eq(e) ? t.to = s : o.push({
					from: a,
					to: s,
					mark: e
				});
			}
		}
		c += n.text;
	}), c) {
		if (c.includes("http://") || c.includes("https://")) {
			for (let o of nt(c)) {
				let u = o.start, d = u > 0 ? c[u - 1] : void 0;
				if (!Ht(d)) continue;
				let f = o.displayText, p = o.end, m = e.pos + 1 + u, h = e.pos + 1 + p;
				if (i && n) {
					let e = It(f);
					if (e) {
						l || (l = !0, a.replaceImages.push({
							from: m,
							to: h,
							imageUrl: e
						}));
						continue;
					}
				}
				if (r && !(f.length < 8) && /^https?:\/\/[a-zA-Z0-9]/.test(f)) try {
					let e = new URL(f).hostname;
					if (!e.includes(".")) continue;
					let n = e.split("."), r = n[n.length - 1];
					r && r.length >= 2 && s.push({
						from: m,
						to: h,
						mark: t.create({ href: f })
					});
				} catch {
					continue;
				}
			}
			r && Lg(o, s, a);
		} else for (let e of o) a.removeMarks.push({
			from: e.from,
			to: e.to
		});
	}
}
function zg(e, t, n, r, i, a) {
	let o = t.doc.resolve(i), s = o.parent, c = s.type.name === "paragraph" && s.textContent.trim().length === 0, l = Wh(s, a - i), u = Uh(t), d = n.create({
		src: r,
		alt: "Image"
	});
	if (c || l) {
		let n = o.depth, r = o.start(n), i = o.end(n);
		return u || t.doc.childCount === 1 && l ? e.delete(0, t.doc.content.size).insert(0, d) : e.replaceWith(r, i, d);
	}
	return e.replaceWith(i, a, d);
}
function Bg(e, t, n, r) {
	let i = e.schema.marks.link, a = e.schema.nodes.image;
	if (!i) return null;
	let o = {
		removeMarks: [],
		addMarks: [],
		replaceImages: []
	};
	for (let e of r) Rg(e, i, a, t, n, o);
	if (o.removeMarks.length === 0 && o.addMarks.length === 0 && o.replaceImages.length === 0) return null;
	let s = e.tr;
	for (let e of o.removeMarks) s = s.removeMark(e.from, e.to, i);
	for (let e of o.addMarks) s = s.addMark(e.from, e.to, e.mark);
	o.replaceImages.sort((e, t) => t.from - e.from);
	for (let t of o.replaceImages) Qe.value ? s = zg(s, e, a, t.imageUrl, t.from, t.to) : (et.addItem({
		id: je(),
		type: "image",
		src: t.imageUrl,
		isPlaceholder: !1
	}), s = s.delete(t.from, t.to));
	return s.docChanged ? s : null;
}
var Vg = J.create({
	name: "contentTracking",
	addOptions() {
		return {
			debounceDelay: Te.DEBOUNCE_DELAY,
			enableHashtags: Te.ENABLE_HASHTAGS,
			enableAutoLink: Te.ENABLE_AUTO_LINK,
			enableImageConversion: Te.ENABLE_IMAGE_CONVERSION
		};
	},
	addStorage() {
		return { updateTimeout: null };
	},
	addProseMirrorPlugins() {
		let e = this.storage, t = this.options;
		return [
			...t.enableHashtags ? [new z({
				key: new B(Te.PLUGIN_KEYS.HASHTAG_DECORATION),
				state: {
					init: (e, { doc: t }) => Ag(t),
					apply(e, t, n, r) {
						if (e.getMeta("hashtag-pin-changed")) return Ag(e.doc);
						if (!e.docChanged) return t.map(e.mapping, e.doc);
						let i = Ng(n.doc, r.doc);
						if (!i) return t.map(e.mapping, e.doc);
						let a = Fg(e.doc, i.from, i.to), o = t.map(e.mapping, e.doc);
						if (a.length === 0) return o;
						let s = a.flatMap((e) => o.find(e.from, e.to));
						s.length > 0 && (o = o.remove(s));
						let c = a.flatMap(jg);
						return c.length > 0 ? o.add(e.doc, c) : o;
					}
				},
				props: { decorations(e) {
					let t = this.getState(e);
					return t && kg(e, t);
				} }
			})] : [],
			...t.enableAutoLink || t.enableImageConversion ? [new z({
				key: new B(Te.PLUGIN_KEYS.LINK_AND_IMAGE_CONVERSION),
				appendTransaction: (e, n, r) => {
					if (!e.some((e) => e.docChanged) || e.some((e) => e.getMeta(Tg))) return null;
					let i = Ng(n.doc, r.doc);
					if (!i) return null;
					let a = Fg(r.doc, i.from, i.to);
					if (a.length === 0) return null;
					let o = !e.some((e) => e.getMeta("paste")), s = Bg(r, t.enableAutoLink ?? !0, o && !t.isMediaConversionDisabled?.() && (t.enableImageConversion ?? !0), a);
					return s && (s.setMeta("addToHistory", !1), s.setMeta(Tg, !0)), s;
				}
			})] : [],
			new z({
				key: new B(Te.PLUGIN_KEYS.CONTENT_UPDATE_TRACKER),
				state: {
					init: () => null,
					apply(n) {
						return n.docChanged && (e.updateTimeout && clearTimeout(e.updateTimeout), e.updateTimeout = setTimeout(() => {
							xg(n.doc), window.dispatchEvent(new CustomEvent("editor-content-changed", { detail: { plainText: ng(n.doc).content } }));
						}, t.debounceDelay ?? Te.DEBOUNCE_DELAY)), null;
					}
				}
			})
		];
	},
	onDestroy() {
		this.storage.updateTimeout && clearTimeout(this.storage.updateTimeout);
	}
});
function Hg(e) {
	return e.split(/[\n ]+/).map((e) => e.trim()).filter(Boolean).map((e) => {
		let t = It(e);
		if (t) return {
			url: t,
			type: "image"
		};
		let n = Bt(e);
		if (n) return {
			url: n,
			type: "video"
		};
		let r = Ut(e);
		return r ? {
			url: r,
			type: "audio"
		} : null;
	}).filter((e) => e !== null);
}
function Ug(e) {
	return e.type.name === "paragraph" && e.textContent.trim().length === 0 && e.children.every((e) => e.isText || e.type.name === "hardBreak");
}
function Wg(e) {
	let { selection: t } = e, n = e.doc.resolve(t.from);
	if (Ug(n.parent)) {
		let e = n.depth;
		return {
			start: n.start(e),
			end: n.end(e)
		};
	}
	return null;
}
function Gg(e, t) {
	return e.map((e, n) => {
		let r = Date.now();
		if (e.type === "image") return t.nodes.image.create({
			src: e.url,
			alt: "Pasted image"
		});
		if (e.type === "audio") return t.nodes.audio.create({
			src: e.url,
			id: `pasted-audio-${r}-${n}`
		});
		{
			let i = `pasted-video-${r}-${n}`;
			return t.nodes.video.create({
				src: e.url,
				id: i
			});
		}
	});
}
function Kg(e) {
	let t = e.doc;
	if (!t) return e;
	let n = [];
	return t.descendants((e, r) => {
		Ug(e) && (t.childCount !== 1 || t.firstChild !== e) && n.push([r, r + e.nodeSize]);
	}), n.sort((e, t) => t[0] - e[0]), n.forEach(([t, n]) => {
		e = e.delete(t, n);
	}), e;
}
function qg(e) {
	let t = e.trim().split(/\s+/u).map((e) => It(e) ? e : null);
	return t.length && t.every((e) => e !== null) ? t : null;
}
var Jg = J.create({
	name: "mediaPaste",
	addOptions: () => ({ isMediaConversionDisabled: () => !1 }),
	addProseMirrorPlugins() {
		return [new z({
			key: new B("image-paste"),
			props: {
				handlePaste: (e, t) => {
					if (this.options.isMediaConversionDisabled?.()) {
						if (e.editable === !1) return !0;
						if (t.clipboardData?.files.length || Array.from(t.clipboardData?.items ?? []).some((e) => e.kind === "file")) return !1;
						let n = qg(t.clipboardData?.getData("text/plain") ?? "");
						return !n || !this.options.onReactionImageUrls ? !1 : (t.preventDefault(), this.options.onReactionImageUrls(n), !0);
					}
					if (e.editable === !1) return t.preventDefault(), !0;
					if (Rt(t.clipboardData).length > 0) return !1;
					let n = Hg(t.clipboardData?.getData("text/plain") || "");
					if (n.length > 0) {
						if (t.preventDefault(), !Qe.value) return n.forEach((e) => {
							et.addItem({
								id: je(),
								type: e.type,
								src: e.url,
								isPlaceholder: !1
							});
						}), !0;
						let { state: r, dispatch: i } = e, { tr: a, selection: o, schema: s } = r, c = Gg(n, s), l = a, u = Wg(r);
						if (u && c.length > 0) {
							l = l.replaceWith(u.start, u.end, c[0]);
							let e = u.start + c[0].nodeSize;
							for (let t = 1; t < c.length; t++) l = l.insert(e, c[t]), e += c[t].nodeSize;
						} else {
							let e = o.from;
							c.forEach((t) => {
								l = l.insert(e, t), e += t.nodeSize;
							});
						}
						return l = Kg(l), i(l), !0;
					}
					return !1;
				},
				handleTextInput: (e, t, n, r) => {
					if (this.options.isMediaConversionDisabled?.()) {
						if (e.editable === !1) return !0;
						let t = qg(r);
						return !t || !this.options.onReactionImageUrls ? !1 : (this.options.onReactionImageUrls(t), !0);
					}
					if (e.editable === !1) return !0;
					if (r.includes("\n") || r.length > 20) {
						let i = Hg(r);
						if (i.length > 0) {
							let { state: r, dispatch: a } = e, { tr: o, schema: s } = r;
							if (!Qe.value) return i.forEach((e) => {
								et.addItem({
									id: je(),
									type: e.type,
									src: e.url,
									isPlaceholder: !1
								});
							}), a(o.delete(t, n)), !0;
							let c = Gg(i, s), l = o;
							l = l.delete(t, n);
							let u = t;
							return c.forEach((e) => {
								l = l.insert(u, e), u += e.nodeSize;
							}), l = Kg(l), a(l), !0;
						}
					}
					return !1;
				}
			}
		})];
	}
}), Yg = ["image", Mt];
function Xg(e) {
	return typeof e == "string" && Yg.includes(e);
}
function Zg(e, t, n) {
	if (e === t) return null;
	let r = e;
	if (n) {
		let t = n.resolve(e);
		t.parent.type.name === "paragraph" && (r = t.after());
	}
	return r < t ? {
		insertPos: r,
		deleteStart: t + 1,
		deleteEnd: t + 2
	} : r > t + 1 ? {
		insertPos: r - 1,
		deleteStart: t,
		deleteEnd: t + 1
	} : null;
}
function Qg(e, t, n) {
	return n.insertPos < n.deleteStart ? e.insert(n.insertPos, t).delete(n.deleteStart, n.deleteEnd) : e.delete(n.deleteStart, n.deleteEnd).insert(n.insertPos, t);
}
function $g(e, t, n) {
	let { tr: r, doc: i, schema: a } = e.state, o = t.pos, s = t.type ?? "image", c = Xg(s) ? a.nodes[s] : void 0;
	if (!c) return !1;
	let l = i.nodeAt(o);
	if (!l || l.type !== c) return !1;
	let u = Zg(n, o, i);
	if (!u) return !0;
	try {
		let t = Qg(r, l, u);
		return e.dispatch(t), !0;
	} catch (e) {
		return console.error("Error moving image:", e), !1;
	}
}
function e_(e, t) {
	let n = /* @__PURE__ */ new Set();
	if (e.descendants((e, t) => {
		if (e.type.name !== "paragraph") return;
		let r = t + 1, i = t + e.nodeSize - 1;
		n.add(r), n.add(i), e.descendants((e, t) => {
			if (e.type.name !== "customEmoji") return;
			let i = r + t;
			n.add(i), n.add(i + e.nodeSize);
		});
	}), typeof t == "number") {
		let r = e.nodeAt(t), i = r?.type.name === "customEmoji" ? r.nodeSize : 1;
		n.delete(t), n.delete(t + i);
	}
	return [...n].sort((e, t) => e - t);
}
function t_(e, t, n) {
	if (typeof n != "number") return !1;
	let r = e.nodeAt(n);
	return r?.type.name === "customEmoji" && t >= n && t <= n + r.nodeSize;
}
function n_(e, t, n) {
	if (t_(e, t, n)) return n ?? null;
	let r = e_(e, n);
	return r.length === 0 ? null : r.reduce((e, n) => {
		let r = Math.abs(e - t);
		return Math.abs(n - t) < r ? n : e;
	}, r[0]);
}
function r_(e, t, n) {
	let { tr: r, doc: i, schema: a } = e.state, o = t.pos, s = i.nodeAt(o);
	if (s?.type.name !== "customEmoji") return !1;
	if (n === o || n === o + s.nodeSize || !e_(i, o).includes(n)) return !0;
	let c = a.nodes.customEmoji.create({
		...s.attrs,
		...t.attrs
	});
	try {
		let t = n < o ? n : n - s.nodeSize, i = n < o ? r.insert(t, c).delete(o + c.nodeSize, o + c.nodeSize + s.nodeSize) : r.delete(o, o + s.nodeSize).insert(t, c);
		return i.setSelection(R.create(i.doc, t)), e.dispatch(i.scrollIntoView()), !0;
	} catch (e) {
		return console.error("Error moving custom emoji:", e), !1;
	}
}
function i_(e) {
	e.dispatch(e.state.tr.setMeta("imageDrag", {
		isDragging: !1,
		draggedNodePos: null
	}));
}
function a_(e, t, n) {
	e && e.state.doc.descendants((e, r) => {
		if (t(e, r)) return n(e, r), !1;
	});
}
function o_(e, t, n, r) {
	e.update((e) => {
		let i = { ...e };
		return t && delete i[t], n && r && (i[n] = r), i;
	});
}
function s_(e, t, n, r, i = !1) {
	n && (o_(r, e), a_(n, (n) => n.type?.name === t && (n.attrs?.src === e || n.attrs?.id === e), (t, r) => {
		let a = n.state.tr.delete(r, r + t.nodeSize);
		n.view.dispatch(a), i && console.log("[uploadHelper] Deleted placeholder:", e);
	}));
}
function c_(e, t = !1) {
	if (!e) return;
	let { state: n } = e, { doc: r } = n, i = n.tr, a = 0, o = [];
	r.descendants((e, t) => {
		let n = e.type?.name, r = Le(e.attrs);
		zh(n) && r && o.push({
			pos: t,
			size: e.nodeSize
		});
	}), o.reverse().forEach(({ pos: e, size: t }) => {
		i.delete(e, e + t), a++;
	}), a > 0 && (e.view.dispatch(i), t && console.log(`[editorNodeActions] Deleted ${a} placeholder(s)`));
}
var l_ = "block-node-dragging", u_ = J.create({
	name: "imageDragDrop",
	addProseMirrorPlugins() {
		let e = new B("image-drag-drop"), t = new B("drop-zone-indicator");
		return [new z({
			key: e,
			state: {
				init: () => ({
					isDragging: !1,
					draggedNodePos: null,
					autoScrollInterval: null
				}),
				apply: (e, t) => {
					let n = e.getMeta("imageDrag");
					return n ? n.isDragging === !1 && t.autoScrollInterval ? (clearInterval(t.autoScrollInterval), {
						...t,
						...n,
						autoScrollInterval: null
					}) : {
						...t,
						...n
					} : t;
				}
			},
			props: {
				handleDrop: (e, t, n, r) => {
					if (e.editable === !1) return t.preventDefault(), !0;
					let i = t.dataTransfer?.getData(Je);
					if (!r && i) try {
						let n = JSON.parse(i);
						if (Xg(n.type)) {
							t.preventDefault();
							let r = Fe(qe(t.clientY, e.dom)), i = r === null ? e.posAtCoords({
								left: t.clientX,
								top: t.clientY
							}) : null, a = r ?? i?.pos;
							if (Be(), typeof a == "number" && typeof n.pos == "number") return i_(e), $g(e, n, a), !0;
						}
					} catch (e) {
						console.warn("Failed to parse drag data:", e);
					}
					let a = t.dataTransfer;
					return !!(!r && a && a.files && a.files.length > 0 && !i);
				},
				handleDOMEvents: {
					dragstart: (e, t) => e.editable === !1 || Me() ? (t.preventDefault(), !0) : !1,
					dragover: (t, n) => {
						if (t.editable === !1 || Me()) return n.preventDefault(), !0;
						let r = n;
						return e.getState(t.state)?.isDragging && r.dataTransfer?.types?.includes("application/x-tiptap-node") && (n.preventDefault(), r.dataTransfer.dropEffect = "move", Ie(r.clientY, t.dom)), !1;
					},
					drop: (e, t) => e.editable === !1 || Me() ? (t.preventDefault(), !0) : !1
				}
			},
			view: (t) => {
				let n = null, r = (e, r) => {
					n &&= (cancelAnimationFrame(n), null);
					let i = t.dom;
					if (!i) return;
					let a = i.getBoundingClientRect(), o = 0;
					o = e === "up" ? r - a.top : a.bottom - r;
					let s = 1 + 9 * (1 - Math.max(0, Math.min(1, o / 100))), c = () => {
						let t = i.scrollTop, r = i.scrollHeight, a = i.clientHeight;
						if (e === "up" && t > 0) {
							let e = Math.max(0, t - s);
							i.scrollTop = e, e > 0 && (n = requestAnimationFrame(c));
						} else if (e === "down" && t < r - a) {
							let e = Math.min(r - a, t + s);
							i.scrollTop = e, e < r - a && (n = requestAnimationFrame(c));
						}
					};
					n = requestAnimationFrame(c);
				}, i = () => {
					n &&= (cancelAnimationFrame(n), null);
				}, a = (e) => {
					if (t.editable === !1) {
						i();
						return;
					}
					let { nodeData: n, dropPosition: r, dropX: a, dropY: o } = e.detail;
					if (i(), t.dispatch(t.state.tr.setMeta("imageDrag", {
						isDragging: !1,
						draggedNodePos: null
					})), n && Xg(n.type)) {
						let e;
						e = typeof r == "number" ? r : t.posAtCoords({
							left: a,
							top: o
						})?.pos ?? n.pos, typeof n.pos == "number" && $g(t, n, e);
					}
				}, o = (e) => {
					if (t.editable === !1) return;
					let { nodePos: n } = e.detail;
					t.dispatch(t.state.tr.setMeta("imageDrag", {
						isDragging: !0,
						draggedNodePos: n
					}));
				}, s = (n) => {
					if (t.editable === !1) {
						i();
						return;
					}
					let { touchY: a } = n.detail;
					if (typeof a != "number" || !e.getState(t.state)?.isDragging) return;
					let o = t.dom;
					if (!o) return;
					let s = o.getBoundingClientRect();
					a < s.top + 100 ? r("up", a) : a > s.bottom - 100 ? r("down", a) : i();
				}, c = !1, l = () => {
					let n = !!e.getState(t.state)?.isDragging;
					n !== c && (c = n, (t.dom.offsetParent ?? t.dom.parentElement)?.classList.toggle(l_, n), n || Be());
				};
				return window.addEventListener("touch-image-drop", a), window.addEventListener("touch-image-drag-start", o), window.addEventListener("touch-image-drag-move", s), {
					update() {
						l();
					},
					destroy() {
						i(), (t.dom.offsetParent ?? t.dom.parentElement)?.classList.remove(l_), window.removeEventListener("touch-image-drop", a), window.removeEventListener("touch-image-drag-start", o), window.removeEventListener("touch-image-drag-move", s);
					}
				};
			}
		}), new z({
			key: t,
			state: {
				init() {
					return U.empty;
				},
				apply(t, n, r, i) {
					let a = e.getState(i);
					if (!a?.isDragging) return U.empty;
					let o = [], s = i.doc, c = !1;
					if (typeof a.draggedNodePos == "number") {
						let e = s.firstChild;
						e && Xg(e.type.name) && e.attrs && a.draggedNodePos === 0 && (c = !0);
					}
					return c || o.push(Nl.widget(0, () => {
						let e = document.createElement("div");
						e.className = "drop-zone-indicator drop-zone-top", e.setAttribute("data-drop-pos", "0");
						let t = document.createElement("div");
						return t.className = "drop-zone-bar", e.appendChild(t), e;
					}, { side: -1 })), s.descendants((e, t) => {
						if (e.type.name === "paragraph" || Xg(e.type.name)) {
							let n = t + e.nodeSize;
							if (typeof a.draggedNodePos == "number" && n === a.draggedNodePos) return;
							a.draggedNodePos !== t && o.push(Nl.widget(n, () => {
								let e = document.createElement("div");
								e.className = "drop-zone-indicator drop-zone-between", e.setAttribute("data-drop-pos", n.toString());
								let t = document.createElement("div");
								return t.className = "drop-zone-bar", e.appendChild(t), e;
							}, { side: 1 }));
						}
					}), U.create(s, o);
				}
			},
			props: { decorations(e) {
				return this.getState(e);
			} }
		})];
	},
	addStorage() {
		return { moveImageNode: (e, t, n) => (i_(e), $g(e, t, n)) };
	}
}), d_ = J.create({
	name: "smartBackspace",
	addProseMirrorPlugins() {
		return [new z({
			key: new B("smart-backspace"),
			props: { handleKeyDown(e, t) {
				if (t.key !== "Backspace" || Me() && document.activeElement !== e.dom) return !1;
				let { state: n } = e, { selection: r, doc: i } = n;
				if (r.empty && r.from === 1) {
					let t = i.firstChild, r = i.childCount > 1 ? i.child(1) : null;
					if (t && t.type.name === "paragraph" && t.content.size === 0 && r && r.type.name === "image") return e.dispatch(n.tr.delete(0, t.nodeSize)), !0;
				}
				return !1;
			} }
		})];
	}
}), f_ = class extends Oh {
	contentElement = null;
}, p_ = (e) => {
	let t = new f_(e);
	return pe(t, (e) => (t.on("transaction", () => {
		e(t);
	}), () => {
		t.destroy();
	}));
}, m_ = class {
	component;
	props;
	dom;
	constructor(e, { element: t, props: n }) {
		this.component = e, this.props = n, this.dom = t, this.dom.classList.add("svelte-renderer");
	}
	updateProps(e) {
		Object.assign(this.props, e);
	}
	updateAttributes(e) {
		Object.keys(e).forEach((t) => {
			this.dom.setAttribute(t, e[t]);
		});
	}
	destroy() {
		y(this.component);
	}
}, h_ = "TipTapNodeView", g_ = (e, t) => {
	if (!e) throw Error(t);
}, __ = class extends Fh {
	mount() {
		let e = this.component, t = b({
			editor: this.editor,
			node: this.node,
			decorations: this.decorations,
			innerDecorations: this.innerDecorations,
			view: this.view,
			selected: !1,
			extension: this.extension,
			HTMLAttributes: this.HTMLAttributes,
			getPos: () => this.getPos(),
			updateAttributes: (e = {}) => this.updateAttributes(e),
			deleteNode: () => this.deleteNode()
		});
		this.contentDOMElement = this.node.isLeaf ? null : document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement && (this.contentDOMElement.style.whiteSpace = "inherit");
		let n = new xe(this.options.context);
		n.set(h_, { onDragStart: this.onDragStart.bind(this) });
		let r = this.options.as ?? (this.node.isInline ? "span" : "div"), i = document.createElement(r);
		i.classList.add(`node-${this.node.type.name}`), this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.editor.on("selectionUpdate", this.handleSelectionUpdate);
		let a = o(e, {
			target: i,
			props: t,
			context: n
		});
		this.renderer = new m_(a, {
			element: i,
			props: t
		}), this.appendContendDom(), this.updateElementAttributes();
	}
	appendContendDom() {
		let e = this.dom.querySelector("[data-node-view-content]");
		this.contentDOMElement && e && !e.contains(this.contentDOMElement) && e.appendChild(this.contentDOMElement);
	}
	get dom() {
		return g_(this.renderer.dom.firstElementChild?.hasAttribute("data-node-view-wrapper"), "Please use the NodeViewWrapper component for your node view."), this.renderer.dom;
	}
	get contentDOM() {
		return this.node.isLeaf ? null : this.contentDOMElement;
	}
	handleSelectionUpdate() {
		let { from: e, to: t } = this.editor.state.selection, n = this.getPos();
		if (typeof n == "number") {
			if (e <= n && t >= n + this.node.nodeSize) {
				if (this.renderer.props.selected) return;
				this.selectNode();
			} else {
				if (!this.renderer.props.selected) return;
				this.deselectNode();
			}
		}
	}
	update(e, t, n) {
		let r = (e) => {
			this.renderer.updateProps(e), typeof this.options.attrs == "function" && this.updateElementAttributes();
		};
		if (typeof this.options.update == "function") {
			let i = this.node, a = this.decorations, o = this.innerDecorations;
			return this.node = e, this.decorations = t, this.innerDecorations = n, this.options.update({
				oldNode: i,
				oldDecorations: a,
				oldInnerDecorations: o,
				newNode: e,
				newDecorations: t,
				newInnerDecorations: n,
				updateProps: () => r({
					node: e,
					decorations: t,
					innerDecorations: n
				})
			});
		}
		return e.type === this.node.type && (e === this.node && this.decorations === t && this.innerDecorations === n || (this.node = e, this.decorations = t, this.innerDecorations = n, r({
			node: e,
			decorations: t,
			innerDecorations: n
		})), !0);
	}
	selectNode() {
		this.renderer.updateProps({ selected: !0 }), this.renderer.dom.classList.add("ProseMirror-selectednode");
	}
	deselectNode() {
		this.renderer.updateProps({ selected: !1 }), this.renderer.dom.classList.remove("ProseMirror-selectednode");
	}
	destroy() {
		this.renderer.destroy(), this.editor.off("selectionUpdate", this.handleSelectionUpdate), this.contentDOMElement = null;
	}
	updateElementAttributes() {
		if (this.options.attrs) {
			let e = {};
			if (typeof this.options.attrs == "function") {
				let t = this.editor.extensionManager.attributes, n = Xf(this.node, t);
				e = this.options.attrs({
					node: this.node,
					HTMLAttributes: n
				});
			} else e = this.options.attrs;
			this.renderer.updateAttributes(e);
		}
	}
}, v_ = (e, t) => (n) => new __(e, n, t), y_ = l("<div></div> <!>", 1);
function b_(e, r) {
	t(r, !0);
	let i = ue(r, "editor", 7), a;
	ie(async () => {
		await x(), a && i()?.options.element && (i().contentElement || (a.append(...Array.from(i().options.element?.childNodes || [])), i().setOptions({ element: a }), i().contentElement = a));
	}), fe(() => {
		if (!i() || (i().contentElement = null, !i().options.element?.firstChild)) return;
		let e = document.createElement("div");
		e.append(...Array.from(i().options.element?.childNodes || [])), i().setOptions({ element: e });
	});
	var o = y_(), c = O(o);
	ee(c, (e) => a = e, () => a);
	var l = w(c, 2), d = (e) => {
		var t = le(), n = O(t);
		s(n, () => r.children), u(e, t);
	};
	v(l, (e) => {
		r.children && e(d);
	}), re(() => n(c, 1, m(r.class))), u(e, o), D();
}
var x_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"as",
	"children"
]);
function S_(e, n) {
	t(n, !0);
	let i = ue(n, "as", 3, "div"), a = te(n, x_), { onDragStart: o } = r(h_), c;
	ie(async () => {
		await x(), c && (c.style.whiteSpace = "normal");
	});
	var l = le(), d = O(l);
	p(d, i, !1, (e, t) => {
		ee(e, (e) => c = e, () => c), ge(e, () => ({
			"data-node-view-wrapper": "",
			role: "none",
			...a,
			ondragstart: o
		}));
		var r = le(), i = O(r), l = (e) => {
			var t = le(), r = O(t);
			s(r, () => n.children), u(e, t);
		};
		v(i, (e) => {
			n.children && e(l);
		}), u(t, r);
	}), u(e, l), D();
}
var C_ = l("<div class=\"copy-icon svg-icon\"></div>"), w_ = l("<div class=\"close-icon svg-icon\"></div>"), T_ = l("<!> <!>", 1), E_ = {
	hash: "svelte-7oer9x",
	code: "button.media-delete-btn.circle.close {position:absolute;inset:6px 6px auto auto;z-index:10;width:50px;height:50px;}button.media-copy-btn.circle.copy {position:absolute;inset:62px 6px auto auto;z-index:10;width:50px;height:50px;}\n\n    /* 音声ノードは高さが低いため、コピーボタンを削除ボタンの左に並べる */button.media-copy-btn.media-copy-btn--editor-audio.circle.copy {inset:6px 62px auto auto;}"
};
function D_(e, n) {
	t(n, !0), f(e, E_);
	let r = ue(n, "deleteDisabled", 3, !1), i = ue(n, "layout", 3, "editor-image");
	async function a(e) {
		return e.stopPropagation(), Ft(n.src, "URL", navigator, window);
	}
	function o(e) {
		e.stopPropagation(), !r() && n.onDelete();
	}
	var s = T_(), c = O(s);
	rt(c, {
		variant: "copy",
		shape: "circle",
		get className() {
			return `media-copy-btn media-copy-btn--${i() ?? ""}`;
		},
		get ariaLabel() {
			return n.copyAriaLabel;
		},
		onClick: a,
		get floatingMessage() {
			return n.copySuccessMessage;
		},
		children: (e, t) => {
			var n = C_();
			u(e, n);
		},
		$$slots: { default: !0 }
	});
	var l = w(c, 2);
	rt(l, {
		variant: "close",
		shape: "circle",
		get className() {
			return `media-delete-btn media-delete-btn--${i() ?? ""}`;
		},
		get ariaLabel() {
			return n.deleteAriaLabel;
		},
		get disabled() {
			return r();
		},
		onClick: o,
		children: (e, t) => {
			var n = w_();
			u(e, n);
		},
		$$slots: { default: !0 }
	}), u(e, s), D();
}
function O_() {
	let e = he(!1);
	function t() {
		j(e, !0);
	}
	function n() {
		j(e, !1);
	}
	return {
		get isLoaded() {
			return E(e);
		},
		handleLoad: t,
		handleError: n
	};
}
function k_(e, t) {
	let n = t.delay ?? 400, r = t.moveThreshold ?? 10, i = null, a = {
		x: 0,
		y: 0
	};
	function o() {
		i !== null && (clearTimeout(i), i = null);
	}
	function s(e) {
		if (e.touches.length !== 1) {
			o();
			return;
		}
		let r = e.touches[0];
		a = {
			x: r.clientX,
			y: r.clientY
		}, o(), i = setTimeout(() => {
			i = null, t.onLongPress?.(a.x, a.y, e);
		}, n);
	}
	function c(e) {
		if (e.touches.length !== 1) {
			o();
			return;
		}
		if (i === null) return;
		let t = e.touches[0];
		Ke(t.clientX, t.clientY, a.x, a.y, r) && o();
	}
	function l(e) {
		i !== null && (o(), t.onTap?.(e));
	}
	me(() => {
		let t = e();
		if (t) return t.addEventListener("touchstart", s, { passive: !0 }), t.addEventListener("touchmove", c, { passive: !0 }), t.addEventListener("touchend", l, { passive: !0 }), () => {
			o(), t.removeEventListener("touchstart", s), t.removeEventListener("touchmove", c), t.removeEventListener("touchend", l);
		};
	});
}
var A_ = l("<video controls=\"\" playsinline=\"\" autoplay=\"\" loop=\"\" preload=\"metadata\"><track kind=\"captions\"/> </video>", 2), j_ = l("<div class=\"video-node-container svelte-s4lxcs\"><div class=\"video-wrapper svelte-s4lxcs\" data-video-node=\"\" role=\"button\" tabindex=\"0\"><!></div> <!></div>"), M_ = {
	hash: "svelte-s4lxcs",
	code: ".node-video {margin:12px 0;}.node-video[data-node-view-wrapper] {display:block;margin:0;}\n\n    /* 動画ノードコンテナ */.video-node-container.svelte-s4lxcs {position:relative;display:inline-block;width:100%;max-width:100%;}.video-wrapper.svelte-s4lxcs {display:flex;justify-content:center;align-items:center;width:100%;max-width:100%;min-height:150px;max-height:380px;position:relative;border-radius:6px;overflow:hidden;aspect-ratio:16 / 9;cursor:pointer;&:active {scale:1;}}.node-video.is-node-focused .video-wrapper {outline:2px solid var(--theme);}.node-video.is-node-focused span.placeholder-text.loading-text {font-size:1.125rem;}.editor-video.svelte-s4lxcs {max-width:100%;max-height:380px;width:100%;height:100%;object-fit:contain;display:block;opacity:0;transition:opacity 0.3s ease;pointer-events:auto;cursor:pointer;}.editor-video.loaded.svelte-s4lxcs {opacity:1;}.video-wrapper.svelte-s4lxcs {background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3));}"
};
function N_(r, i) {
	t(i, !0), f(r, M_);
	let a = () => de(Se, "$_", o), [o, s] = oe(), l = he(void 0), d = he(void 0), p = O_(), m = k(() => Le(i.node.attrs)), h = k(() => i.node.attrs.id || (typeof i.getPos == "function" ? (i.getPos() ?? "unknown").toString() : "unknown")), g = k(() => a()("videoNode.select"));
	function y() {
		let e = document;
		return !!(e.fullscreenElement || e.webkitFullscreenElement || e.mozFullScreenElement || e.msFullscreenElement);
	}
	k_(() => E(l), {
		onTap: (e) => {
			if (E(m) || y()) return;
			let t = e.changedTouches[0];
			if (E(l)) {
				let e = E(l).getBoundingClientRect();
				if (t.clientY > e.bottom - 48) return;
			}
			e.stopPropagation(), ze(i.getPos);
		},
		delay: 200,
		moveThreshold: 10
	});
	function b(e) {
		E(m) || y() || e.target !== E(l) && (e.stopPropagation(), e.preventDefault(), ze(i.getPos));
	}
	function x(e) {
		if (!E(m) && !y() && e.button !== 2) {
			if (E(l)) {
				let t = E(l).getBoundingClientRect();
				if (e.clientY > t.bottom - 48) return;
			}
			e.stopPropagation(), ze(i.getPos);
		}
	}
	function S(e) {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), ze(i.getPos));
	}
	S_(r, {
		children: (t, r) => {
			var o = j_(), s = ce(o), f = ce(s), y = (e) => {
				{
					let t = k(() => a()("videoNode.uploading"));
					_t(e, {
						get text() {
							return E(t);
						},
						showLoader: !0
					});
				}
			}, T = (t) => {
				var r = A_();
				r.muted = !0;
				let o;
				var s = w(ce(r));
				c(r), ee(r, (e) => j(l, e), () => E(l)), re((e) => {
					A(r, "src", i.node.attrs.src), o = n(r, 1, "editor-video svelte-s4lxcs", null, o, { loaded: p.isLoaded }), A(r, "data-node-id", E(h)), _(s, ` ${e ?? ""}`);
				}, [() => a()("videoNode.not_supported")]), C("loadeddata", r, function(...e) {
					p.handleLoad?.apply(this, e);
				}), C("error", r, function(...e) {
					p.handleError?.apply(this, e);
				}), e("click", r, x), u(t, r);
			};
			v(f, (e) => {
				E(m) ? e(y) : e(T, -1);
			}), c(s), ee(s, (e) => j(d, e), () => E(d));
			var te = w(s, 2), D = (e) => {
				{
					let t = k(() => a()("videoContextMenu.delete")), n = k(() => a()("videoContextMenu.copyUrl")), r = k(() => a()("videoContextMenu.copySuccess"));
					D_(e, {
						get src() {
							return i.node.attrs.src;
						},
						get onDelete() {
							return i.deleteNode;
						},
						get deleteAriaLabel() {
							return E(t);
						},
						get copyAriaLabel() {
							return E(n);
						},
						get copySuccessMessage() {
							return E(r);
						},
						layout: "editor-video"
					});
				}
			};
			v(te, (e) => {
				E(m) || e(D);
			}), c(o), re(() => A(s, "aria-label", E(g))), e("click", s, b), e("keydown", s, S), u(t, o);
		},
		$$slots: { default: !0 }
	}), D(), s();
}
h(["click", "keydown"]);
var P_ = Y.create({
	name: "video",
	group: "block",
	draggable: !1,
	addAttributes() {
		return {
			src: { default: null },
			isPlaceholder: { default: !1 },
			alt: { default: null },
			blurhash: { default: null },
			dim: { default: null },
			size: { default: null },
			uploadProtocol: { default: null },
			m: { default: null },
			ox: { default: null },
			x: { default: null }
		};
	},
	parseHTML() {
		return [{ tag: "video[src]" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return ["video", q(e, { controls: !0 })];
	},
	addNodeView() {
		return v_(N_);
	}
}), F_ = l("<div class=\"audio-placeholder svelte-7f81vv\"><!></div>"), I_ = l("<div class=\"audio-header svelte-7f81vv\" data-audio-node=\"\" role=\"button\" tabindex=\"0\"><span class=\"audio-badge svelte-7f81vv\"> </span> <span class=\"audio-name svelte-7f81vv\"> </span></div> <audio controls=\"\" preload=\"metadata\" class=\"editor-audio svelte-7f81vv\"> </audio> <!>", 1), L_ = l("<div><!></div>"), R_ = {
	hash: "svelte-7f81vv",
	code: ".node-audio[data-node-view-wrapper] {display:block;margin:0;}.audio-node-container.svelte-7f81vv {position:relative;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;width:100%;max-width:100%;min-width:0;padding:8px;border-radius:6px;background-color:light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));}.audio-node-container.is-placeholder.svelte-7f81vv {padding:0;}.audio-placeholder.svelte-7f81vv {position:relative;width:100%;height:96px;border-radius:6px;overflow:hidden;}.node-audio.is-node-focused .audio-node-container {outline:2px solid var(--theme);}\n\n    /* グローバルの [role=\"button\"] スタイル（中央寄せ・背景継承）を打ち消す */.audio-header.svelte-7f81vv {display:flex;align-items:center;justify-content:flex-start;height:auto;background-color:transparent;font-weight:normal;gap:8px;min-width:0;min-height:50px;\n        /* 右上の削除・コピーボタン (50px x 2 + 間隔) と重ならないようにする */padding-right:116px;cursor:pointer;}.audio-badge.svelte-7f81vv {flex:none;padding:2px 8px;border-radius:999px;font-size:0.8125rem;line-height:1.5;color:var(--text-light, inherit);background-color:light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));}.audio-name.svelte-7f81vv {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.875rem;}.editor-audio.svelte-7f81vv {display:block;width:100%;min-width:0;}"
};
function z_(r, i) {
	t(i, !0), f(r, R_);
	let a = () => de(Se, "$_", o), [o, s] = oe(), l = k(() => Le(i.node.attrs)), d = k(() => Yt(i.node.attrs.src));
	function p(e) {
		E(l) || (e.stopPropagation(), e.preventDefault(), ze(i.getPos));
	}
	function m(e) {
		E(l) || (e.key === "Enter" || e.key === " ") && (e.preventDefault(), ze(i.getPos));
	}
	S_(r, {
		children: (t, r) => {
			var o = L_();
			let s;
			var f = ce(o), h = (e) => {
				var t = F_(), n = ce(t);
				{
					let e = k(() => a()("audioNode.uploading"));
					_t(n, {
						get text() {
							return E(e);
						},
						showLoader: !0
					});
				}
				c(t), u(e, t);
			}, g = (t) => {
				var n = I_(), r = O(n), o = ce(r), s = T(o, !0), l = w(o, 2), f = T(l, !0);
				c(r);
				var h = w(r, 2), g = T(h, !0), v = w(h, 2);
				{
					let e = k(() => a()("audioContextMenu.delete")), t = k(() => a()("audioContextMenu.copyUrl")), n = k(() => a()("audioContextMenu.copySuccess"));
					D_(v, {
						get src() {
							return i.node.attrs.src;
						},
						get onDelete() {
							return i.deleteNode;
						},
						get deleteAriaLabel() {
							return E(e);
						},
						get copyAriaLabel() {
							return E(t);
						},
						get copySuccessMessage() {
							return E(n);
						},
						layout: "editor-audio"
					});
				}
				re((e, t, n) => {
					A(r, "aria-label", e), _(s, t), A(l, "title", i.node.attrs.src), _(f, E(d)), A(h, "src", i.node.attrs.src), _(g, n);
				}, [
					() => a()("audioNode.select"),
					() => a()("audioNode.label"),
					() => a()("audioNode.not_supported")
				]), e("click", r, p), e("keydown", r, m), u(t, n);
			};
			v(f, (e) => {
				E(l) ? e(h) : e(g, -1);
			}), c(o), re(() => s = n(o, 1, "audio-node-container svelte-7f81vv", null, s, { "is-placeholder": E(l) })), u(t, o);
		},
		$$slots: { default: !0 }
	}), D(), s();
}
h(["click", "keydown"]);
var B_ = Y.create({
	name: "audio",
	group: "block",
	draggable: !1,
	addAttributes() {
		return {
			src: { default: null },
			isPlaceholder: { default: !1 },
			alt: { default: null },
			size: { default: null },
			uploadProtocol: { default: null },
			m: { default: null },
			ox: { default: null },
			x: { default: null }
		};
	},
	parseHTML() {
		return [{ tag: "audio[src]" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return ["audio", q(e, { controls: !0 })];
	},
	addNodeView() {
		return v_(z_);
	}
}), V_ = "image/avif";
function H_(e) {
	return (!e.type || e.type === "application/octet-stream") && /\.avif$/i.test(e.name);
}
function U_(e, t) {
	let n = e.getUint32(t);
	return n === 1635150182 || n === 1635150195;
}
async function W_(e, t) {
	ye(t);
	let n = new DataView(await be(e.slice(0, 24).arrayBuffer(), t));
	if (n.byteLength < 16 || n.getUint32(4) !== 1718909296) return !1;
	let r = n.getUint32(0), i = r === 1;
	if (i && n.byteLength < 24) return !1;
	let a = i ? 16 : 8, o = i ? Number(n.getBigUint64(8)) : r, s = a + 8;
	if (!Number.isSafeInteger(o) || o < s || o > e.size || o % 4 != 0) return !1;
	if (U_(n, a)) return !0;
	let c = Math.min(o, 4096);
	if (c > s) {
		ye(t);
		let n = new DataView(await be(e.slice(s, c).arrayBuffer(), t));
		for (let e = 0; e < n.byteLength; e += 4) if (U_(n, e)) return !0;
	}
	return !1;
}
async function G_(e, t) {
	return !H_(e) || !await W_(e, t) ? e : new File([e], e.name, {
		type: V_,
		lastModified: e.lastModified
	});
}
function K_(e) {
	let t = [], n = !1;
	for (let r of e) /^\s*```[^`]*$/.test(r) ? n = !n : t.push(n ? r : q_(r));
	return t;
}
function q_(e) {
	let t = e.replace(/^([ \t]*)#{1,6}[ \t]+/, "$1"), n = "", r = 0;
	for (; r < t.length;) {
		let e = J_(t, r);
		if (e < 0) {
			n += Y_(t.slice(r));
			break;
		}
		let i = J_(t, e + 1);
		if (i < 0) {
			n += Y_(t.slice(r));
			break;
		}
		n += Y_(t.slice(r, e)), n += t.slice(e + 1, i), r = i + 1;
	}
	return n;
}
function J_(e, t) {
	for (let n = t; n < e.length; n += 1) {
		if (e[n] !== "`") continue;
		let t = n + 1;
		for (; e[t] === "`";) t += 1;
		if (t - n === 1) return n;
		n = t - 1;
	}
	return -1;
}
function Y_(e) {
	let t = nt(e);
	if (t.length === 0) return X_(e);
	let n = "", r = 0;
	for (let i of t) i.start < r || (n += X_(e.slice(r, i.start)), n += e.slice(i.start, i.end), r = i.end);
	return n + X_(e.slice(r));
}
function X_(e) {
	return e.replace(/\*\*|__|~~/g, "");
}
function Z_(e, t) {
	return e.map((e) => {
		let n = e.length > 0 ? [t.text(e)] : [];
		return t.nodes.paragraph.create(null, n);
	});
}
function Q_(e) {
	let t = [];
	return e.content.forEach((e) => {
		if (e.type.name === "paragraph") {
			let n = "";
			e.content.forEach((t, r, i) => {
				if (t.isText) n += t.text || "";
				else if (t.type.name === "customEmoji") {
					let e = Gt(t.attrs?.shortcode);
					e && (n += `:${e}:`);
				} else t.type.name === "profileMention" && (n += bt(t.attrs.uri, n, e.maybeChild(i + 1)?.text ?? ""));
			}), t.push(n);
		} else if (zh(e.type.name)) {
			let n = e.attrs?.src;
			n && t.push(n);
		} else if (e.type.name === "pollQuote") {
			let n = kt(e.attrs?.uri);
			n && t.push(n);
		} else e.isTextblock && t.push(e.textContent);
	}), t;
}
function $_(e) {
	return new DOMParser().parseFromString(e, "text/html").querySelector("p.editor-paragraph[data-pm-slice]") !== null;
}
function ev(e, t) {
	try {
		let n = new URL(e, t);
		return zt(n.protocol) ? n.href : void 0;
	} catch {
		return;
	}
}
function tv(e, t, n) {
	if (!e || !t) return e;
	let r = n.createElement("template");
	r.innerHTML = t;
	let i = r.content.querySelector("base[href]")?.getAttribute("href"), a = i ? ev(i) : void 0, o = /* @__PURE__ */ new Set();
	for (let e of r.content.querySelectorAll("img[src]")) {
		let t = e.getAttribute("src")?.trim();
		if (!t) continue;
		o.add(t);
		let n = ev(t, a);
		n && o.add(n);
	}
	return o.size ? e.split(/\r\n?|\n/).flatMap((e) => {
		let t = e.replace(/\S+[ \t]*/g, (e) => {
			let t = e.trimEnd();
			if (o.has(t)) return "";
			let n = /^https?:\/\//i.test(t) ? ev(t) : void 0;
			return n && o.has(n) ? "" : e;
		});
		return t === e ? [e] : t.trim() ? [t.trimEnd()] : [];
	}).join("\n") : e;
}
function nv(e) {
	let t = [];
	return e.content.forEach((e) => {
		e.type.name !== "image" && t.push(e);
	}), t.length === e.content.childCount ? e : P.maxOpen(M.from(t), !1);
}
var rv = J.create({
	name: "clipboardExtension",
	addProseMirrorPlugins() {
		let e = !1;
		return [new z({
			key: new B("clipboardExtension"),
			props: {
				transformPastedText(t, n) {
					return e = n, t;
				},
				transformPastedHTML(t) {
					return e = !1, t;
				},
				handlePaste(t, n, r) {
					if (t.editable === !1) return n.preventDefault(), !0;
					let { state: i, dispatch: a } = t, { clipboardData: o } = n;
					if (!o) return !1;
					let s = Rt(o);
					if (s.some((e) => !e.type.startsWith("image/") && !H_(e))) return n.preventDefault(), !0;
					let c = s.length > 0, l = o.types.includes("text/html"), u = l ? o.getData("text/html") : "", d = o.getData("text/plain"), f = c ? tv(d, u, t.dom.ownerDocument) : d, p = !1, m = !1;
					if (l) {
						let e = $_(u), t = u.includes("data-block=\"true\"") && u.includes("data-editor=");
						m = e || t, p = e || t;
					}
					let h = Vt(f, {
						collapseEmptyLines: p,
						maxConsecutiveEmptyLines: 1
					}).lines;
					l && !e && !m && (h = K_(h));
					let g;
					if (c && !h.some((e) => e.trim())) {
						if (!l || e || (g = nv(r), g.size === 0)) return !0;
					} else {
						if (h.length === 0) return !1;
						g = new P(M.from(Z_(h, i.schema)), 1, 1);
					}
					return a(i.tr.replaceSelection(g).setMeta("paste", !0).setMeta("uiEvent", "paste").setMeta("addToHistory", !0)), !0;
				},
				clipboardTextSerializer(e) {
					let t = Q_(e);
					return Lt(t);
				}
			}
		})];
	}
}), iv = typeof navigator < "u" && /android/i.test(navigator.userAgent), av = 4e3, ov = J.create({
	name: "androidCompositionFix",
	addStorage() {
		return {
			keepAliveInterval: null,
			isComposing: !1,
			compositionStartHandler: null,
			compositionEndHandler: null
		};
	},
	onCreate() {
		if (!iv) return;
		let e = this.editor, t = this.storage, n = () => {
			t.isComposing = !0, t.keepAliveInterval && clearInterval(t.keepAliveInterval), t.keepAliveInterval = setInterval(() => {
				if (t.isComposing && e.view.composing) {
					let t = new CompositionEvent("compositionupdate", {
						bubbles: !0,
						cancelable: !0,
						data: ""
					});
					e.view.dom.dispatchEvent(t);
				}
			}, av);
		}, r = () => {
			t.isComposing = !1, t.keepAliveInterval &&= (clearInterval(t.keepAliveInterval), null);
		};
		e.view.dom.addEventListener("compositionstart", n), e.view.dom.addEventListener("compositionend", r), t.compositionStartHandler = n, t.compositionEndHandler = r;
	},
	onDestroy() {
		if (!iv) return;
		let e = this.storage;
		e.keepAliveInterval &&= (clearInterval(e.keepAliveInterval), null);
		let t = e.compositionStartHandler, n = e.compositionEndHandler;
		this.editor?.view?.dom && (t && this.editor.view.dom.removeEventListener("compositionstart", t), n && this.editor.view.dom.removeEventListener("compositionend", n)), e.compositionStartHandler = null, e.compositionEndHandler = null;
	}
});
function sv(e) {
	let { char: t, allowSpaces: n, allowToIncludeChar: r, allowedPrefixes: i, startOfLine: a, $position: o } = e, s = n && !r, c = Vm(t), l = RegExp(`\\s${c}$`), u = a ? "^" : "", d = r ? "" : c, f = RegExp(s ? `${u}${c}.*?(?=\\s${d}|$)` : `${u}(?:^)?${c}[^\\s${d}]*`, "gm"), p = o.nodeBefore?.isText && o.nodeBefore.text;
	if (!p) return null;
	let m = o.pos - p.length, h = Array.from(p.matchAll(f)).pop();
	if (!h || h.input === void 0 || h.index === void 0) return null;
	let g = h.input.slice(Math.max(0, h.index - 1), h.index), _ = RegExp(`^[${i?.join("")}\0]?$`).test(g);
	if (i !== null && !_) return null;
	let v = m + h.index, y = v + h[0].length;
	return s && l.test(p.slice(y - 1, y + 1)) && (h[0] += " ", y += 1), v < o.pos && y >= o.pos ? {
		range: {
			from: v,
			to: y
		},
		query: h[0].slice(t.length),
		text: h[0]
	} : null;
}
function cv(e) {
	return e.docChanged ? e.steps.some((e) => {
		let t = e.slice;
		if (!t?.content) return !1;
		let n = t.content.textBetween(0, t.content.size, "\n");
		return /\s/.test(n);
	}) : !1;
}
function lv(e) {
	return () => {
		let t = e.state.selection.$anchor.pos, { top: n, right: r, bottom: i, left: a } = e.view.coordsAtPos(t);
		try {
			return new DOMRect(a, n, r - a, i - n);
		} catch {
			return null;
		}
	};
}
function uv(e, t, n, r) {
	return n ? () => {
		let n = r.getState(e.state)?.decorationId;
		return t.dom.querySelector(`[data-decoration-id="${n}"]`)?.getBoundingClientRect() || null;
	} : lv(e);
}
function dv({ match: e, dismissedRange: t, state: n, transaction: r, editor: i, shouldResetDismissed: a, effectiveAllowSpaces: o }) {
	return a?.({
		editor: i,
		state: n,
		range: t,
		match: e,
		transaction: r,
		allowSpaces: o
	}) ? !1 : o ? e.range.from === t.from : e.range.from === t.from && !cv(r);
}
function fv({ view: e, pluginKeyRef: t }) {
	let n = e.state.tr.setMeta(t, { exit: !0 });
	e.dispatch(n);
}
function pv({ pluginKey: e, decorationTag: t, decorationClass: n, decorationContent: r, decorationEmptyClass: i, renderer: a, dispatchExit: o }) {
	return {
		handleKeyDown(t, n) {
			var r;
			let i = e.getState(t.state);
			if (!i.active) return !1;
			if (n.key === "Escape" || n.key === "Esc") {
				var s;
				return a == null || (s = a.onKeyDown) == null || s.call(a, {
					view: t,
					event: n,
					range: i.range
				}), o(t), !0;
			}
			return (a == null || (r = a.onKeyDown) == null ? void 0 : r.call(a, {
				view: t,
				event: n,
				range: i.range
			})) || !1;
		},
		decorations(a) {
			let { active: o, range: s, decorationId: c, query: l } = e.getState(a);
			if (!o) return null;
			let u = !l?.length, d = [n];
			return u && d.push(i), U.create(a.doc, [Nl.inline(s.from, s.to, {
				nodeName: t,
				class: d.join(" "),
				"data-decoration-id": c || void 0,
				"data-decoration-content": r
			})]);
		}
	};
}
function mv({ editor: e, char: t, effectiveAllowSpaces: n, allowToIncludeChar: r, allowedPrefixes: i, startOfLine: a, findSuggestionMatch: o, allow: s, shouldShow: c, shouldKeepDismissed: l, pluginKey: u }) {
	return {
		init() {
			return {
				active: !1,
				range: {
					from: 0,
					to: 0
				},
				query: null,
				text: null,
				composing: !1,
				dismissedRange: null
			};
		},
		apply(d, f, p, m) {
			let { isEditable: h } = e, { composing: g } = e.view, { selection: _ } = d, { empty: v, from: y } = _, b = { ...f }, x = d.getMeta(u);
			if (x && x.exit) return b.active = !1, b.decorationId = null, b.range = {
				from: 0,
				to: 0
			}, b.query = null, b.text = null, b.dismissedRange = f.active ? { ...f.range } : f.dismissedRange, b;
			if (b.composing = g, d.docChanged && b.dismissedRange !== null && (b.dismissedRange = {
				from: d.mapping.map(b.dismissedRange.from),
				to: d.mapping.map(b.dismissedRange.to)
			}), h && (v || e.view.composing)) {
				(y < f.range.from || y > f.range.to) && !g && !f.composing && (b.active = !1);
				let u = o({
					char: t,
					allowSpaces: n,
					allowToIncludeChar: r,
					allowedPrefixes: i,
					startOfLine: a,
					$position: _.$from
				}), p = `id_${Math.floor(Math.random() * 4294967295)}`;
				u && s({
					editor: e,
					state: m,
					range: u.range,
					isActive: f.active
				}) && (!c || c({
					editor: e,
					range: u.range,
					query: u.query,
					text: u.text,
					transaction: d
				})) ? (b.dismissedRange !== null && !l({
					match: u,
					dismissedRange: b.dismissedRange,
					state: m,
					transaction: d
				}) && (b.dismissedRange = null), b.dismissedRange === null ? (b.active = !0, b.decorationId = f.decorationId || p, b.range = u.range, b.query = u.query, b.text = u.text) : b.active = !1) : (u || (b.dismissedRange = null), b.active = !1);
			} else b.active = !1;
			return b.active || (b.decorationId = null, b.range = {
				from: 0,
				to: 0
			}, b.query = null, b.text = null), b;
		}
	};
}
function hv({ editor: e, items: t }) {
	let n = null, r = null, i = null, a = () => {
		r !== null && (clearTimeout(r), r = null), i?.(), i = null;
	}, o = (e) => new Promise((t) => {
		i = t, r = setTimeout(() => {
			r = null;
			let e = i;
			i = null, e?.();
		}, e);
	}), s = () => {
		n?.abort(), a(), n = null;
	};
	return {
		abort: s,
		fetch: async (r, i) => {
			s(), n = new AbortController();
			let a = n;
			if (i > 0 && await o(i), n !== a || a.signal.aborted) return { status: "aborted" };
			try {
				let i = await t({
					editor: e,
					query: r,
					signal: a.signal
				});
				return n !== a || a.signal.aborted ? { status: "aborted" } : {
					status: "resolved",
					items: i
				};
			} catch {
				return n !== a || a.signal.aborted ? { status: "aborted" } : { status: "error" };
			}
		}
	};
}
function gv({ placement: e, offset: t, flip: n, floatingUi: r }) {
	var i;
	let a = [ct({
		mainAxis: t.mainAxis ?? 4,
		crossAxis: t.crossAxis ?? 0
	})];
	return n && a.push(at()), r != null && (i = r.middleware) != null && i.length && a.push(...r.middleware), {
		placement: e,
		strategy: r?.strategy ?? "absolute",
		middleware: a
	};
}
function _v(e) {
	if (e instanceof HTMLElement) return e;
	if (typeof e == "string") try {
		let t = document.querySelector(e);
		if (t) return t;
	} catch {
		return document.body;
	}
	return document.body;
}
function vv({ getReferenceRect: e, contextElement: t, config: n, container: r, dismissOnOutsideClick: i, dismiss: a }) {
	return (o, s = {}) => {
		let c = {
			getBoundingClientRect: () => e() ?? new DOMRect(),
			contextElement: t
		}, l = !1, u = !o.isConnected;
		u && _v(r).appendChild(o), s.onPosition || (o.style.visibility = "hidden", o.style.width = "max-content");
		let d = ot(c, o, () => {
			st(c, o, {
				placement: n.placement,
				strategy: n.strategy,
				middleware: n.middleware
			}).then(({ x: e, y: t, placement: n, strategy: r }) => {
				s.onPosition ? s.onPosition({
					x: e,
					y: t,
					placement: n,
					strategy: r
				}) : (Object.assign(o.style, {
					position: r,
					left: `${e}px`,
					top: `${t}px`
				}), l || (l = !0, o.style.visibility = ""));
			});
		}, s.autoUpdate), f;
		return i && (f = (e) => {
			let n = e.target;
			!(n instanceof Node) || o.contains(n) || t.contains(n) || a();
		}, document.addEventListener("pointerdown", f, !0)), () => {
			d(), f && document.removeEventListener("pointerdown", f, !0), u && o.remove();
		};
	};
}
function yv({ editor: e, pluginKey: t, items: n, renderer: r, minQueryLength: i, debounce: a, initialItems: o, placement: s, offset: c, container: l, flip: u, floatingUi: d, dismissOnOutsideClick: f, command: p, clientRectFor: m, dispatchExit: h }) {
	let g, _ = hv({
		editor: e,
		items: n
	}), v = gv({
		placement: s,
		offset: c,
		flip: u,
		floatingUi: d
	});
	function y(e, t) {
		switch (e) {
			case "started":
				var n;
				r == null || (n = r.onStart) == null || n.call(r, t);
				break;
			case "updated":
				var i;
				r == null || (i = r.onUpdate) == null || i.call(r, t);
				break;
			case "stopped":
				var a;
				r == null || (a = r.onExit) == null || a.call(r, t);
		}
	}
	return {
		update: async (n, d) => {
			let b = t.getState(d), x = t.getState(n.state);
			if (!b || !x) return;
			let S = null, C = b.query !== x.query, ee = b.text !== x.text, w = b.range.from !== x.range.from || b.range.to !== x.range.to, T = C || ee || w;
			if (!b.active && x.active) S = "started";
			else if (b.active && !x.active) S = "stopped";
			else if (x.active && T) S = "updated";
			else return;
			let te = S === "stopped" ? b : x, E = n.dom.querySelector(`[data-decoration-id="${te.decorationId}"]`), D = m(n, E), ne = i === 0 || (te.query ? te.query.length >= i : !1), re = (S === "started" || S === "updated") && ne;
			if (g = {
				editor: e,
				range: te.range,
				query: te.query || "",
				text: te.text || "",
				items: o ?? [],
				command: (t) => p({
					editor: e,
					range: te.range,
					props: t
				}),
				decorationNode: E,
				clientRect: D,
				loading: re,
				placement: s,
				offset: {
					mainAxis: c.mainAxis ?? 4,
					crossAxis: c.crossAxis ?? 0
				},
				container: l,
				flip: u,
				floatingUi: v,
				mount: vv({
					getReferenceRect: D,
					contextElement: n.dom,
					config: v,
					container: l,
					dismissOnOutsideClick: f,
					dismiss: () => h(e.view)
				})
			}, S === "started") {
				var O;
				r == null || (O = r.onBeforeStart) == null || O.call(r, g);
			}
			if (S === "updated") {
				var ie;
				r == null || (ie = r.onBeforeUpdate) == null || ie.call(r, g);
			}
			if (S === "started" && y(S, g), S === "started" || S === "updated") {
				if (!re) _.abort(), g = {
					...g,
					items: o ?? [],
					loading: !1
				};
				else {
					g = {
						...g,
						items: o ?? [],
						loading: !0
					}, S = "updated", y(S, g);
					let e = await _.fetch(te.query || "", a);
					if (e.status === "aborted") return;
					if (!t.getState(n.state)?.active) {
						_.abort();
						return;
					}
					g = e.status === "resolved" ? {
						...g,
						items: e.items,
						loading: !1
					} : {
						...g,
						loading: !1
					};
				}
			}
			S === "stopped" ? (_.abort(), y(S, g), g = void 0) : S === "updated" && y(S, g);
		},
		destroy: () => {
			var e;
			_.abort(), g && (r == null || (e = r.onExit) == null || e.call(r, g));
		}
	};
}
var bv = new B("suggestion");
function xv({ pluginKey: e = bv, editor: t, char: n = "@", allowSpaces: r = !1, allowToIncludeChar: i = !1, allowedPrefixes: a = [" "], startOfLine: o = !1, decorationTag: s = "span", decorationClass: c = "suggestion", decorationContent: l = "", decorationEmptyClass: u = "is-empty", command: d = () => null, items: f = () => [], minQueryLength: p = 0, debounce: m = 0, initialItems: h, placement: g = "bottom-start", offset: _ = {}, container: v, flip: y = !0, floatingUi: b, dismissOnOutsideClick: x = !0, render: S = () => ({}), allow: C = () => !0, findSuggestionMatch: ee = sv, shouldShow: w, shouldResetDismissed: T }) {
	let te = S?.(), E = r && !i, D = (n, r) => uv(t, n, r, e);
	function ne(e) {
		return dv({
			...e,
			editor: t,
			shouldResetDismissed: T,
			effectiveAllowSpaces: E
		});
	}
	let re = (t) => fv({
		view: t,
		pluginKeyRef: e
	});
	return new z({
		key: e,
		view: () => yv({
			editor: t,
			pluginKey: e,
			items: f,
			renderer: te,
			minQueryLength: p,
			debounce: m,
			initialItems: h,
			placement: g,
			offset: _,
			container: v,
			flip: y,
			floatingUi: b,
			dismissOnOutsideClick: x,
			command: d,
			clientRectFor: D,
			dispatchExit: re
		}),
		state: mv({
			editor: t,
			char: n,
			effectiveAllowSpaces: E,
			allowToIncludeChar: i,
			allowedPrefixes: a,
			startOfLine: o,
			findSuggestionMatch: ee,
			allow: C,
			shouldShow: w,
			shouldKeepDismissed: ne,
			pluginKey: e
		}),
		props: pv({
			pluginKey: e,
			decorationTag: s,
			decorationClass: c,
			decorationContent: l,
			decorationEmptyClass: u,
			renderer: te,
			dispatchExit: re
		})
	});
}
var Sv = xv, Cv = l("<!> <!>", 1), wv = {
	hash: "svelte-1ybpe8d",
	code: ".suggestion-command {display:inline-block;width:fit-content;max-width:calc(100vw - 16px);background:var(--window);color:var(--text);overflow:hidden;}.suggestion-command-list {--suggestion-command-row-height: 40px;--suggestion-command-visible-rows: 10;max-height:calc(\n            var(--suggestion-command-row-height) *\n                var(--suggestion-command-visible-rows)\n        );width:max-content;max-width:100%;}.suggestion-command-scroll {width:max-content;max-width:100%;max-height:calc(\n            var(--suggestion-command-row-height) *\n                var(--suggestion-command-visible-rows)\n        );overflow:hidden;}.suggestion-command-viewport {max-height:calc(\n            var(--suggestion-command-row-height) *\n                var(--suggestion-command-visible-rows)\n        );width:max-content;max-width:calc(100vw - 16px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}.suggestion-command-item {display:grid;grid-template-columns:var(\n            --suggestion-command-item-columns,\n            minmax(0, 1fr)\n        );align-items:center;gap:8px;width:100%;max-width:calc(100vw - 16px);min-height:var(--suggestion-command-row-height);padding:4px 10px;cursor:pointer;color:var(--text);outline:none;user-select:none;}.suggestion-command-item.selected,\n    .suggestion-command-item[data-highlighted] {background:var(--btn-hover-bg);}\n\n    @media (hover: hover) and (pointer: fine) {.suggestion-command-item:hover {background:var(--btn-hover-bg);}\n    }.suggestion-command-scrollbar {display:flex;width:8px;padding:1px;background:transparent;}.suggestion-command-scrollbar-thumb {flex:1;border-radius:999px;background:var(--border);}"
};
function Tv(e, n) {
	t(n, !0), f(e, wv);
	let r = ue(n, "rootClass", 3, ""), i = ue(n, "itemClass", 3, ""), o = he(0), c = he(null);
	function l() {
		n.items.length > 0 && (j(o, (E(o) + 1) % n.items.length), _());
	}
	function d() {
		n.items.length > 0 && (j(o, (E(o) - 1 + n.items.length) % n.items.length), _());
	}
	function p() {
		let e = n.items[E(o)];
		return e !== void 0 && (n.onSelect(e), !0);
	}
	function m() {
		j(o, 0), _();
	}
	function h(e) {
		n.onSelect(e);
	}
	function _() {
		x().then(y);
	}
	function y() {
		if (!E(c)) return;
		let e = E(c).querySelector(".suggestion-command-item.selected");
		if (!e) return;
		let t = e.offsetTop, n = t + e.offsetHeight, r = E(c).scrollTop, i = r + E(c).clientHeight;
		t < r ? E(c).scrollTop = t : n > i && (E(c).scrollTop = n - E(c).clientHeight);
	}
	var b = {
		moveDown: l,
		moveUp: d,
		confirmSelection: p,
		resetIndex: m
	}, S = le(), C = O(S), ee = (e) => {
		var t = le(), l = O(t);
		{
			let e = k(() => `suggestion-command ${r()}`.trim());
			a(l, () => ut, (t, r) => {
				r(t, {
					get class() {
						return E(e);
					},
					shouldFilter: !1,
					disableInitialScroll: !0,
					loop: !0,
					children: (e, t) => {
						var r = le(), l = O(r);
						a(l, () => pt, (e, t) => {
							t(e, {
								class: "suggestion-command-list",
								children: (e, t) => {
									var r = le(), l = O(r);
									a(l, () => lt, (e, t) => {
										t(e, {
											type: "auto",
											class: "suggestion-command-scroll",
											children: (e, t) => {
												var r = Cv(), l = O(r);
												a(l, () => dt, (e, t) => {
													t(e, {
														class: "suggestion-command-viewport",
														get ref() {
															return E(c);
														},
														set ref(e) {
															j(c, e, !0);
														},
														children: (e, t) => {
															var r = le(), c = O(r);
															g(c, 19, () => n.items, (e) => n.getKey(e), (e, t, r) => {
																var c = le(), l = O(c);
																{
																	let e = k(() => n.getValue(E(t))), c = k(() => [n.getValue(E(t))]), d = k(() => `suggestion-command-item ${i()}${E(r) === E(o) ? " selected" : ""}`.trim());
																	a(l, () => ht, (i, a) => {
																		a(i, {
																			get value() {
																				return E(e);
																			},
																			get keywords() {
																				return E(c);
																			},
																			get class() {
																				return E(d);
																			},
																			onSelect: () => h(E(t)),
																			onmouseenter: () => {
																				j(o, E(r), !0);
																			},
																			get onmousedown() {
																				return Xt;
																			},
																			get ontouchstart() {
																				return Zt;
																			},
																			children: (e, i) => {
																				var a = le(), c = O(a);
																				s(c, () => n.children, () => E(t), () => E(r), () => E(r) === E(o)), u(e, a);
																			},
																			$$slots: { default: !0 }
																		});
																	});
																}
																u(e, c);
															}), u(e, r);
														},
														$$slots: { default: !0 }
													});
												});
												var d = w(l, 2);
												a(d, () => mt, (e, t) => {
													t(e, {
														orientation: "vertical",
														class: "suggestion-command-scrollbar",
														children: (e, t) => {
															var n = le(), r = O(n);
															a(r, () => ft, (e, t) => {
																t(e, { class: "suggestion-command-scrollbar-thumb" });
															}), u(e, n);
														},
														$$slots: { default: !0 }
													});
												}), u(e, r);
											},
											$$slots: { default: !0 }
										});
									}), u(e, r);
								},
								$$slots: { default: !0 }
							});
						}), u(e, r);
					},
					$$slots: { default: !0 }
				});
			});
		}
		u(e, t);
	};
	return v(C, (e) => {
		n.items.length > 0 && e(ee);
	}), u(e, S), D(b);
}
var Ev = l("<span class=\"hashtag-prefix svelte-1kcfexa\">#</span> <span class=\"hashtag-label svelte-1kcfexa\"> </span>", 1), Dv = {
	hash: "svelte-1kcfexa",
	code: ".hashtag-suggestion-command {--suggestion-command-item-columns: auto minmax(0, 1fr);}.hashtag-prefix.svelte-1kcfexa {opacity:0.65;}.hashtag-label.svelte-1kcfexa {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.95rem;font-weight:600;}"
};
function Ov(e, n) {
	t(n, !0), f(e, Dv);
	let r = he(null);
	function i() {
		E(r)?.moveDown?.();
	}
	function a() {
		E(r)?.moveUp?.();
	}
	function o() {
		return E(r)?.confirmSelection?.() ?? !1;
	}
	function s() {
		E(r)?.resetIndex?.();
	}
	var c = {
		moveDown: i,
		moveUp: a,
		confirmSelection: o,
		resetIndex: s
	};
	return ee(Tv(e, {
		get items() {
			return n.items;
		},
		getKey: (e) => e,
		getValue: (e) => e,
		get onSelect() {
			return n.onSelect;
		},
		rootClass: "hashtag-suggestion-command",
		itemClass: "hashtag-suggestion-item",
		children: (e, t = d) => {
			var n = Ev(), r = w(O(n), 2), i = T(r, !0);
			re(() => _(i, t())), u(e, n);
		},
		$$slots: { default: !0 }
	}), (e) => j(r, e, !0), () => E(r)), D(c);
}
var kv = 1;
function Av(e) {
	return e.toLowerCase();
}
function jv(e) {
	return typeof e?.tag == "string" && typeof e?.lastUsed == "number";
}
function Mv(e) {
	if (!e) return [];
	try {
		let t = JSON.parse(e);
		return !Array.isArray(t) || !t.every(jv) ? null : t;
	} catch {
		return null;
	}
}
function Nv(e) {
	return {
		tag: e.tag,
		lastUsed: e.lastUsed,
		useCount: e.useCount
	};
}
function Pv(e, t, n, r) {
	let i = r();
	return {
		tagLower: Av(e),
		tag: e,
		useCount: t,
		lastUsed: n,
		createdAt: i,
		updatedAt: i,
		schemaVersion: kv
	};
}
function Fv(e, t) {
	return t.useCount === e.useCount ? t.lastUsed === e.lastUsed ? e.tagLower.localeCompare(t.tagLower) : t.lastUsed - e.lastUsed : t.useCount - e.useCount;
}
function Iv(e, t) {
	return !t || e === t ? 0 : e.startsWith(t) ? 1 : e.includes(t) ? 2 : 3;
}
function Lv(e) {
	let t = Av(e);
	return (e, n) => {
		let r = Iv(e.tagLower, t) - Iv(n.tagLower, t);
		return r === 0 ? Fv(e, n) : r;
	};
}
var Rv = new class {
	db;
	now;
	getStorage;
	constructor(e = De, t = Date.now, n = () => _e()) {
		this.db = e, this.now = t, this.getStorage = n;
	}
	async getAll() {
		return await this.ensureLegacyHistoryMigrated(), (await this.db.hashtagHistory.toArray()).sort(Fv).map(Nv);
	}
	async save(e) {
		if (!e.length) return;
		await this.ensureLegacyHistoryMigrated();
		let t = this.now(), n = [...new Set(e.filter((e) => typeof e == "string" && e.length > 0 && e.length <= 100).map(Av))];
		if (n.length === 0) return;
		let r = await this.db.hashtagHistory.bulkGet(n), i = /* @__PURE__ */ new Map();
		r.forEach((e) => {
			e && i.set(e.tagLower, e);
		});
		let a = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n || n.length > 100) continue;
			let e = Av(n), r = i.get(e);
			if (r) {
				let n = {
					...r,
					useCount: r.useCount + 1,
					lastUsed: t,
					updatedAt: t,
					schemaVersion: kv
				};
				i.set(e, n), a.set(e, n);
			} else {
				let r = Pv(n, 1, t, () => t);
				i.set(e, r), a.set(e, r);
			}
		}
		let o = [...a.values()];
		o.length !== 0 && await this.db.transaction("rw", this.db.hashtagHistory, async () => {
			await this.db.hashtagHistory.bulkPut(o), await this.trimToMax();
		});
	}
	async getSuggestions(e) {
		await this.ensureLegacyHistoryMigrated();
		let t = Av(e);
		return (await this.db.hashtagHistory.toArray()).filter((e) => !t || e.tagLower.includes(t)).sort(Lv(e)).slice(0, 5).map((e) => e.tag);
	}
	async trimToMax() {
		let e = (await this.db.hashtagHistory.toArray()).sort(Fv).slice(100);
		e.length !== 0 && await this.db.hashtagHistory.bulkDelete(e.map((e) => e.tagLower));
	}
	async ensureLegacyHistoryMigrated() {
		if ((await this.db.legacyImportState.get("migrated.localStorage.hashtagHistory.v1"))?.done === !0) return;
		let e = this.getStorage(), t = Mv(e.getItem(Ce.HASHTAG_HISTORY));
		if (t === null) return;
		let n = /* @__PURE__ */ new Map();
		for (let e of t) {
			if (!e.tag || e.tag.length > 100) continue;
			let t = Av(e.tag), r = n.get(t), i = Math.max(1, e.useCount ?? 1);
			(!r || e.lastUsed > r.lastUsed) && n.set(t, Pv(e.tag, i, e.lastUsed, this.now));
		}
		let r = !1;
		if (await this.db.transaction("rw", this.db.hashtagHistory, this.db.legacyImportState, async () => {
			if ((await this.db.legacyImportState.get("migrated.localStorage.hashtagHistory.v1"))?.done === !0) {
				r = !0;
				return;
			}
			let e = [...n.values()].sort(Fv).slice(0, 100);
			e.length > 0 && await this.db.hashtagHistory.bulkPut(e), await this.db.legacyImportState.put({
				id: Oe,
				done: !0,
				updatedAt: this.now()
			}), r = !0;
		}), r) try {
			e.removeItem(Ce.HASHTAG_HISTORY);
		} catch {}
	}
}();
function zv(e) {
	return Rv.save(e);
}
function Bv(e) {
	return Rv.getSuggestions(e);
}
function Vv({ component: e, className: t, approxDropdownHeight: n = 220, zIndex: r = "9999", getProps: i }) {
	return () => {
		let a = null, s = null, c = [], l = null, u = he(null);
		function d() {
			return a ?? {};
		}
		function f() {
			let e = document.createElement("div");
			return t && (e.className = t), e.style.position = "fixed", e.style.zIndex = r, ve().overlayTarget.appendChild(e), e;
		}
		function p(e) {
			return i?.({
				items: c,
				command: e
			}) ?? {
				items: c,
				onSelect: e
			};
		}
		function m(e) {
			let t = {};
			for (let n of Object.keys(e)) Object.defineProperty(t, n, {
				enumerable: !0,
				get: () => E(u)?.[n]
			});
			return t;
		}
		function h() {
			if (!s || !l) return;
			let t = p(l);
			j(u, t), !a && c.length && (a = o(e, {
				target: s,
				props: m(t)
			}));
		}
		function g(e) {
			if (!s || !e) return;
			let t = e();
			if (!t) return;
			let r = window.innerHeight - t.bottom, i = s.offsetWidth, a = Math.max(0, window.innerWidth - i - 8);
			s.style.left = `${Math.min(Math.max(0, t.left), a)}px`, r < n && t.top > n ? s.style.top = `${t.top - n - 4}px` : s.style.top = `${t.bottom + 4}px`;
		}
		function _() {
			a &&= (y(a), null), s &&= (s.remove(), null), c = [], l = null, j(u, null);
		}
		return {
			onStart(e) {
				c = e.items ?? [], l = e.command ?? null, c.length && (s = f(), h(), requestAnimationFrame(() => g(e.clientRect)));
			},
			onUpdate(e) {
				c = e.items ?? [], l = e.command ?? null, c.length ? (s ||= f(), h(), d().resetIndex?.(), requestAnimationFrame(() => g(e.clientRect))) : h();
			},
			onKeyDown(e) {
				if (!c.length || !e.event) return !1;
				let t = d();
				switch (e.event.key) {
					case "ArrowDown": return t.moveDown?.(), !0;
					case "Tab": return t.confirmSelection?.() ?? !1;
					case "ArrowUp": return t.moveUp?.(), !0;
					case "Enter": return t.confirmSelection?.() ?? !1;
					default: return !1;
				}
			},
			onExit() {
				_();
			}
		};
	};
}
var Hv = J.create({
	name: "hashtagSuggestion",
	addProseMirrorPlugins() {
		return [Sv({
			editor: this.editor,
			pluginKey: Sg,
			char: "#",
			allowSpaces: !1,
			allowedPrefixes: [
				" ",
				"\n",
				"	",
				"　"
			],
			items: ({ query: e }) => Bv(e),
			render: Vv({ component: Ov }),
			command: ({ editor: e, range: t, props: n }) => {
				e.chain().focus().deleteRange(t).insertContent("#" + n + " ").run();
			}
		})];
	}
});
function Uv(e, t) {
	window.dispatchEvent(new CustomEvent({
		start: "touch-custom-emoji-drag-start",
		move: "touch-custom-emoji-drag-move",
		end: "touch-custom-emoji-drop"
	}[e], {
		detail: t,
		bubbles: !0,
		cancelable: !0
	}));
}
function Wv({ getElement: e, getPos: t, dragState: n, getNodeAttrs: r }) {
	let i = Me();
	function a() {
		n.longPressTimeout &&= (clearTimeout(n.longPressTimeout), null), n.startTarget = null;
	}
	function o() {
		let e = t();
		typeof e == "number" && n.startTarget && (n.isDragging = !0, n.draggedNodePos = e, Uv("start", { nodePos: e }), n.preview = Pe(n.startTarget, n.startPos.x, n.startPos.y));
	}
	function s(e) {
		if (e.touches.length !== 1) return;
		Xe();
		let t = ke(e);
		a(), n.startPos = {
			x: t.x,
			y: t.y
		}, n.startTarget = e.currentTarget, n.longPressTimeout = setTimeout(o, 400);
	}
	function c(e) {
		if (e.touches.length !== 1) {
			a();
			return;
		}
		let r = ke(e);
		!n.isDragging && n.longPressTimeout && Ke(r.x, r.y, n.startPos.x, n.startPos.y, 10) ? a() : n.isDragging && (e.preventDefault(), Ne(n.preview, r.x, r.y), Ye(r.x, r.y), Uv("move", {
			touchX: r.x,
			touchY: r.y,
			nodePos: t()
		}));
	}
	function l(e) {
		if (n.longPressTimeout && a(), !n.isDragging) return;
		e.preventDefault();
		let i = ke(e), o = document.elementFromPoint(i.x, i.y), s = (o?.closest(".drop-zone-indicator, .custom-emoji-origin-drop-zone"))?.getAttribute("data-drop-pos");
		Uv("end", {
			nodeData: {
				type: "customEmoji",
				attrs: r(),
				pos: t()
			},
			dropX: i.x,
			dropY: i.y,
			target: o,
			dropPosition: s ? Number.parseInt(s, 10) : null
		}), n.isDragging = !1, n.draggedNodePos = null, He(n.preview), n.preview = null;
	}
	function u(e) {
		e.pointerType !== "touch" && e.button === 0 && (e.preventDefault(), e.stopPropagation(), a(), n.startPos = {
			x: e.clientX,
			y: e.clientY
		}, n.startTarget = e.currentTarget, window.addEventListener("pointermove", d, { passive: !1 }), window.addEventListener("pointerup", p, { passive: !1 }), window.addEventListener("pointercancel", p, { passive: !1 }));
	}
	function d(e) {
		if (e.pointerType !== "touch") {
			if (!n.isDragging) {
				if (!Ke(e.clientX, e.clientY, n.startPos.x, n.startPos.y, 10)) return;
				o();
			}
			e.preventDefault(), Ne(n.preview, e.clientX, e.clientY), Ye(e.clientX, e.clientY), Uv("move", {
				touchX: e.clientX,
				touchY: e.clientY,
				nodePos: t()
			});
		}
	}
	function f() {
		window.removeEventListener("pointermove", d), window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p);
	}
	function p(e) {
		if (e.pointerType === "touch") return;
		if (f(), !n.isDragging) {
			n.startTarget = null;
			return;
		}
		e.preventDefault();
		let i = document.elementFromPoint(e.clientX, e.clientY), a = (i?.closest(".drop-zone-indicator, .custom-emoji-origin-drop-zone"))?.getAttribute("data-drop-pos");
		Uv("end", {
			nodeData: {
				type: "customEmoji",
				attrs: r(),
				pos: t()
			},
			dropX: e.clientX,
			dropY: e.clientY,
			target: i,
			dropPosition: a ? Number.parseInt(a, 10) : null
		}), n.isDragging = !1, n.draggedNodePos = null, n.startTarget = null, He(n.preview), n.preview = null;
	}
	me(() => {
		let t = e();
		if (t) return t.addEventListener("pointerdown", u, { passive: !1 }), i && (t.addEventListener("touchstart", s, { passive: !1 }), t.addEventListener("touchmove", c, { passive: !1 }), t.addEventListener("touchend", l, { passive: !1 }), t.addEventListener("touchcancel", l, { passive: !1 })), () => {
			t.removeEventListener("pointerdown", u), i && (t.removeEventListener("touchstart", s), t.removeEventListener("touchmove", c), t.removeEventListener("touchend", l), t.removeEventListener("touchcancel", l)), f(), a(), He(n.preview), n.draggedNodePos = null, n.preview = null;
		};
	});
	function m() {
		f(), a(), He(n.preview), n.draggedNodePos = null, n.preview = null;
	}
	return { cleanup: m };
}
var Gv = l("<span class=\"custom-emoji-drag-target svelte-2v0oq4\" data-drag-handle=\"\" draggable=\"false\"><img class=\"custom-emoji-image svelte-2v0oq4\" data-custom-emoji=\"true\" draggable=\"false\"/></span>"), Kv = {
	hash: "svelte-2v0oq4",
	code: ".custom-emoji-wrapper,\n    .custom-emoji-wrapper[data-node-view-wrapper] {display:inline-block;width:auto;height:34px;margin:0;vertical-align:bottom;border-radius:4px;line-height:0;}.custom-emoji-wrapper.is-selected {outline:2px solid var(--theme);outline-offset:1px;}.custom-emoji-wrapper.custom-emoji-origin-drop-zone {outline:2px solid dodgerblue;outline-offset:2px;background:rgba(30, 144, 255, 0.16);}\n            .custom-emoji-wrapper.custom-emoji-origin-drop-zone.drop-zone-hover\n         {outline-color:var(--yellow);outline-width:3px;background:rgba(255, 200, 0, 0.28);box-shadow:0 0 0 3px rgba(255, 200, 0, 0.22);}.custom-emoji-image.svelte-2v0oq4 {width:auto;height:100%;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none;}.custom-emoji-drag-target.svelte-2v0oq4 {display:inline-flex;align-items:center;justify-content:center;height:100%;min-width:1.2em;cursor:grab;touch-action:pan-y;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;}.custom-emoji-drag-target[data-dragging=\"true\"].svelte-2v0oq4 {opacity:0.35;}.drop-zone-indicator.custom-emoji-drop-zone {display:inline-flex;align-items:center;justify-content:center;width:12px;height:1.5lh;min-height:0;margin:0;padding:0;vertical-align:middle;background:none;border:0;box-shadow:none;position:relative;cursor:pointer;}.drop-zone-indicator.custom-emoji-drop-zone .drop-zone-bar {width:4px;height:1.4lh;min-height:0;border-radius:999px;background:dodgerblue;margin:0;padding:0;}\n            .drop-zone-indicator.custom-emoji-drop-zone.drop-zone-hover\n                .drop-zone-bar\n         {background:var(--yellow);outline:2px solid var(--yellow);}\n\n    @media (hover: none) {.custom-emoji-drag-target.svelte-2v0oq4 {cursor:default;}\n    }"
};
function qv(e, n) {
	t(n, !0), f(e, Kv);
	let r = k(() => String(n.node.attrs.shortcode ?? "")), i = k(() => String(n.node.attrs.identityKey ?? "")), a = k(() => E(r) ? `:${E(r)}:` : "Custom emoji"), o = he(void 0), s = hE, c = Me(), l = he(void 0);
	function d() {
		try {
			let e = n.getPos();
			return typeof e == "number" ? e : void 0;
		} catch {
			return;
		}
	}
	me(() => {
		let e = s.isDragging, t = s.draggedNodePos, n = d();
		j(l, e && typeof n == "number" && t === n ? n : void 0, !0);
	});
	let { cleanup: p } = Wv({
		getElement: () => E(o),
		getPos: d,
		dragState: s,
		getNodeAttrs: () => n.node.attrs
	});
	function m(e) {
		if (c) {
			e.preventDefault();
			return;
		}
		if (!e.dataTransfer) return;
		let t = d();
		typeof t == "number" && (Re(e.dataTransfer, {
			type: "customEmoji",
			attrs: n.node.attrs,
			pos: t
		}), s.isDragging = !0, s.draggedNodePos = t, window.dispatchEvent(new CustomEvent("custom-emoji-native-drag-start", { detail: { nodePos: t } })));
	}
	function h() {
		s.isDragging = !1, s.draggedNodePos = null, window.dispatchEvent(new CustomEvent("custom-emoji-native-drag-end"));
	}
	function g(e) {
		(e.type === "touchstart" || typeof PointerEvent < "u" && e instanceof PointerEvent && e.pointerType === "touch") && Xt(e);
		let t = d();
		if (typeof t != "number") return;
		let { state: r, view: i } = n.editor, a = R.create(r.doc, t);
		a.eq(r.selection) || i.dispatch(r.tr.setSelection(a));
	}
	fe(() => {
		p(), Object.assign(hE, {
			isDragging: !1,
			draggedNodePos: null,
			longPressTimeout: null,
			startTarget: null,
			preview: null
		});
	});
	{
		let t = k(() => `custom-emoji-wrapper${n.selected ? " is-selected" : ""}${typeof E(l) == "number" ? " custom-emoji-origin-drop-zone" : ""}`);
		S_(e, {
			as: "span",
			get class() {
				return E(t);
			},
			get "data-drop-pos"() {
				return E(l);
			},
			children: (e, t) => {
				var c = Gv(), l = T(c);
				ee(c, (e) => j(o, e), () => E(o)), re(() => {
					A(c, "data-dragging", s.isDragging), A(c, "title", E(a)), A(c, "aria-label", E(a)), A(l, "data-identity-key", E(i)), A(l, "data-shortcode", E(r)), A(l, "data-set-address", n.node.attrs.setAddress ?? void 0), A(l, "src", n.node.attrs.src), A(l, "alt", E(a));
				}), C("pointerdown", c, g, !0), C("touchstart", c, g, !0, !0), C("dragstart", c, m), C("dragend", c, h), u(e, c);
			},
			$$slots: { default: !0 }
		});
	}
	D();
}
function Jv(e) {
	return Gt(e);
}
function Yv(e) {
	return Jv(e.getAttribute("data-shortcode") ?? "") || Jv((e.getAttribute("alt") ?? "").match(/^:([^:]+):$/)?.[1] ?? "");
}
function Xv(e) {
	let t = e.getAttribute("data-identity-key") ?? "";
	if (t) return t;
	let n = Yv(e), r = e.getAttribute("src") ?? "", i = e.getAttribute("data-set-address") ?? null;
	return !n || !r ? "" : qt({
		shortcodeLower: Kt(n),
		src: r,
		setAddress: i
	});
}
var Zv = "[\\p{L}\\p{N}_+-]", Qv = RegExp(`:(${Zv}{1,64}):$`, "u"), $v = RegExp(`:(${Zv}{1,64}):`, "gu");
function ey(e, t) {
	return Jt(e, t[1]);
}
function ty(e, t) {
	return [...e.matchAll($v)].filter((e) => ey(t, e)).map((e) => ({
		index: e.index ?? 0,
		text: e[0],
		replaceWith: String(e[1] ?? "")
	}));
}
var ny = Y.create({
	name: "customEmoji",
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	draggable: !0,
	addOptions() {
		return { getItems: () => gt.items };
	},
	addAttributes() {
		return {
			identityKey: {
				default: "",
				parseHTML: (e) => Xv(e)
			},
			shortcode: {
				default: "",
				parseHTML: (e) => Yv(e)
			},
			src: {
				default: "",
				parseHTML: (e) => e.getAttribute("src") ?? ""
			},
			setAddress: {
				default: null,
				parseHTML: (e) => e.getAttribute("data-set-address"),
				renderHTML: (e) => e.setAddress ? { "data-set-address": e.setAddress } : {}
			}
		};
	},
	parseHTML() {
		return [{ tag: "img[data-custom-emoji]" }, { tag: "img.custom-emoji-inline[alt]" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		let t = Jv(e.shortcode ?? ""), n = typeof e.setAddress == "string" ? e.setAddress : typeof e["data-set-address"] == "string" ? e["data-set-address"] : null, r = String(e.identityKey || (t && e.src ? qt({
			shortcodeLower: Kt(t),
			src: String(e.src),
			setAddress: n
		}) : "")), { identityKey: i, shortcode: a, setAddress: o, ...s } = e;
		return ["img", q(s, {
			"data-custom-emoji": "true",
			"data-identity-key": r,
			"data-shortcode": t,
			alt: t ? `:${t}:` : "",
			class: "custom-emoji-inline"
		})];
	},
	addCommands() {
		return { insertCustomEmoji: (e) => ({ chain: t }) => {
			let n = Jv(e.shortcode);
			if (!n || !e.src) return !1;
			let r = e.setAddress ?? null, i = e.identityKey || qt({
				shortcodeLower: Kt(n),
				src: e.src,
				setAddress: r
			});
			return t().insertContent({
				type: this.name,
				attrs: {
					identityKey: i,
					shortcode: n,
					src: e.src,
					setAddress: r
				}
			}).run();
		} };
	},
	addInputRules() {
		return [new Zm({
			find: Qv,
			handler: ({ state: e, range: t, match: n }) => {
				let r = ey(this.options.getItems(), n);
				if (!r) return null;
				e.tr.replaceWith(t.from, t.to, this.type.create({
					shortcode: Jv(r.shortcode),
					identityKey: r.identityKey,
					src: r.src,
					setAddress: r.setAddress
				})).scrollIntoView();
			}
		})];
	},
	addPasteRules() {
		return [new oh({
			find: (e) => ty(e, this.options.getItems()),
			handler: ({ state: e, range: t, match: n }) => {
				let r = ey(this.options.getItems(), n);
				if (!r) return null;
				e.tr.replaceWith(t.from, t.to, this.type.create({
					shortcode: Jv(r.shortcode),
					identityKey: r.identityKey,
					src: r.src,
					setAddress: r.setAddress
				}));
			}
		})];
	},
	addNodeView() {
		return v_(qv);
	}
}), ry = "customEmojiDrag";
function iy(e) {
	let t = e.dataTransfer?.getData(Je);
	if (!t) return null;
	try {
		let e = JSON.parse(t);
		return e?.type !== "customEmoji" || typeof e.pos != "number" ? null : {
			pos: e.pos,
			attrs: e.attrs ?? {}
		};
	} catch {
		return null;
	}
}
function ay(e, t) {
	let n = t.target?.closest?.(".custom-emoji-wrapper, .custom-emoji-drag-target, [data-custom-emoji]");
	if (!n) return null;
	let r = null;
	return e.state.doc.descendants((t, i) => {
		if (r || t.type.name !== "customEmoji") return;
		let a = e.nodeDOM(i);
		if (a instanceof HTMLElement && a.contains(n)) return r = {
			pos: i,
			attrs: t.attrs
		}, !1;
	}), r;
}
function oy(e, t) {
	return iy(t) ?? ay(e, t);
}
function sy(e, t) {
	let n = (document.elementFromPoint(e, t)?.closest(".drop-zone-indicator[data-drop-pos], .custom-emoji-origin-drop-zone[data-drop-pos]"))?.getAttribute("data-drop-pos");
	if (!n) return null;
	let r = Number.parseInt(n, 10);
	return Number.isFinite(r) ? r : null;
}
function cy(e) {
	let t = document.createElement("span");
	t.className = "drop-zone-indicator custom-emoji-drop-zone", t.setAttribute("data-drop-pos", String(e));
	let n = document.createElement("span");
	return n.className = "drop-zone-bar", t.appendChild(n), t;
}
function ly(e) {
	e.dispatch(e.state.tr.setMeta(ry, {
		isDragging: !1,
		draggedNodePos: null
	}));
}
var uy = J.create({
	name: "customEmojiDragDrop",
	addProseMirrorPlugins() {
		let e = new B("custom-emoji-drag-drop"), t = new B("custom-emoji-drop-zone-indicator");
		return [new z({
			key: e,
			state: {
				init: () => ({
					isDragging: !1,
					draggedNodePos: null
				}),
				apply: (e, t) => {
					let n = e.getMeta(ry);
					return n ? {
						...t,
						...n
					} : t;
				}
			},
			props: {
				handleDrop: (e, t) => {
					if (e.editable === !1) return t.preventDefault(), !0;
					let n = iy(t);
					if (!n) return !1;
					t.preventDefault();
					let r = sy(t.clientX, t.clientY), i = e.posAtCoords({
						left: t.clientX,
						top: t.clientY
					}), a = r ?? (i ? n_(e.state.doc, i.pos, n.pos) : null);
					return ly(e), typeof a == "number" && r_(e, n, a), !0;
				},
				handleDOMEvents: {
					dragstart: (e, t) => {
						if (e.editable === !1) return t.preventDefault(), !0;
						let n = t, r = oy(e, n);
						return r && (n.dataTransfer?.setData(Je, JSON.stringify({
							type: "customEmoji",
							attrs: r.attrs,
							pos: r.pos
						})), n.dataTransfer && (n.dataTransfer.effectAllowed = "move"), e.dispatch(e.state.tr.setMeta(ry, {
							isDragging: !0,
							draggedNodePos: r.pos
						}))), !1;
					},
					dragover: (t, n) => {
						if (t.editable === !1) return n.preventDefault(), !0;
						let r = n;
						return !e.getState(t.state)?.isDragging || !r.dataTransfer?.types?.includes("application/x-tiptap-node") || (n.preventDefault(), r.dataTransfer.dropEffect = "move", Ye(r.clientX, r.clientY)), !1;
					},
					dragend: (e) => (e.editable === !1 || ly(e), !1)
				}
			},
			view: (t) => {
				let n = null, r = () => {
					n &&= (cancelAnimationFrame(n), null);
				}, i = (e, i) => {
					r();
					let a = t.dom, o = a.getBoundingClientRect(), s = e === "up" ? i - o.top : o.bottom - i, c = 1 + 9 * (1 - Math.max(0, Math.min(1, s / 100))), l = () => {
						let t = a.scrollTop, r = a.scrollHeight - a.clientHeight;
						e === "up" && t > 0 ? (a.scrollTop = Math.max(0, t - c), a.scrollTop > 0 && (n = requestAnimationFrame(l))) : e === "down" && t < r && (a.scrollTop = Math.min(r, t + c), a.scrollTop < r && (n = requestAnimationFrame(l)));
					};
					n = requestAnimationFrame(l);
				}, a = (e) => {
					if (t.editable === !1) {
						r();
						return;
					}
					r();
					let { nodeData: n, dropPosition: i, dropX: a, dropY: o } = e.detail;
					if (t.dispatch(t.state.tr.setMeta(ry, {
						isDragging: !1,
						draggedNodePos: null
					})), n?.type !== "customEmoji" || typeof n.pos != "number") return;
					let s = typeof a == "number" && typeof o == "number" ? t.posAtCoords({
						left: a,
						top: o
					}) : null, c = typeof i == "number" ? i : s ? n_(t.state.doc, s.pos, n.pos) : null;
					typeof c == "number" && r_(t, n, c);
				}, o = (e) => {
					if (t.editable === !1) return;
					let { nodePos: n } = e.detail;
					t.dispatch(t.state.tr.setMeta(ry, {
						isDragging: !0,
						draggedNodePos: typeof n == "number" ? n : null
					}));
				}, s = (n) => {
					if (t.editable === !1) {
						r();
						return;
					}
					let { touchY: a } = n.detail;
					if (typeof a != "number" || !e.getState(t.state)?.isDragging) return;
					let o = t.dom.getBoundingClientRect();
					a < o.top + 100 ? i("up", a) : a > o.bottom - 100 ? i("down", a) : r();
				}, c = (e) => {
					if (t.editable === !1) return;
					let { nodePos: n } = e.detail;
					t.dispatch(t.state.tr.setMeta(ry, {
						isDragging: !0,
						draggedNodePos: typeof n == "number" ? n : null
					}));
				}, l = () => {
					t.editable !== !1 && ly(t);
				};
				return window.addEventListener("touch-custom-emoji-drop", a), window.addEventListener("touch-custom-emoji-drag-start", o), window.addEventListener("touch-custom-emoji-drag-move", s), window.addEventListener("custom-emoji-native-drag-start", c), window.addEventListener("custom-emoji-native-drag-end", l), { destroy() {
					r(), window.removeEventListener("touch-custom-emoji-drop", a), window.removeEventListener("touch-custom-emoji-drag-start", o), window.removeEventListener("touch-custom-emoji-drag-move", s), window.removeEventListener("custom-emoji-native-drag-start", c), window.removeEventListener("custom-emoji-native-drag-end", l);
				} };
			}
		}), new z({
			key: t,
			state: {
				init: () => U.empty,
				apply(t, n, r, i) {
					let a = e.getState(i);
					if (!a?.isDragging) return U.empty;
					let o = e_(i.doc, a.draggedNodePos).map((e) => Nl.widget(e, () => cy(e), { side: -1 }));
					return U.create(i.doc, o);
				}
			},
			props: { decorations(e) {
				return this.getState(e);
			} }
		})];
	}
}), dy = l("<img class=\"custom-emoji-suggestion-image svelte-7ukt5v\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/> <span class=\"custom-emoji-suggestion-shortcode svelte-7ukt5v\"> </span>", 1), fy = {
	hash: "svelte-7ukt5v",
	code: ".custom-emoji-suggestion-command {--suggestion-command-item-columns: 34px minmax(0, 1fr);}.custom-emoji-suggestion-image.svelte-7ukt5v {width:32px;height:32px;object-fit:contain;user-select:none;-webkit-user-drag:none;}.custom-emoji-suggestion-shortcode.svelte-7ukt5v {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:0.95rem;font-weight:600;}"
};
function py(e, n) {
	t(n, !0), f(e, fy);
	let r = he(null);
	function i() {
		E(r)?.moveDown?.();
	}
	function a() {
		E(r)?.moveUp?.();
	}
	function o() {
		return E(r)?.confirmSelection?.() ?? !1;
	}
	function s() {
		E(r)?.resetIndex?.();
	}
	var c = {
		moveDown: i,
		moveUp: a,
		confirmSelection: o,
		resetIndex: s
	};
	return ee(Tv(e, {
		get items() {
			return n.items;
		},
		getKey: (e) => e.identityKey,
		getValue: (e) => e.identityKey,
		get onSelect() {
			return n.onSelect;
		},
		rootClass: "custom-emoji-suggestion-command",
		itemClass: "custom-emoji-suggestion-item",
		children: (e, t = d) => {
			var n = dy(), r = O(n), i = w(r, 2), a = T(i);
			re(() => {
				A(r, "src", t().src), A(r, "alt", `:${t().shortcode}:`), _(a, `:${t().shortcode ?? ""}:`);
			}), u(e, n);
		},
		$$slots: { default: !0 }
	}), (e) => j(r, e, !0), () => E(r)), D(c);
}
var my = new B("customEmojiSuggestion"), hy = /:([\p{L}\p{N}_+-]{1,64})$/u, gy = /^[a-z][a-z0-9+.-]*:\/\/\S*$/i;
function _y(e) {
	let t = Math.max(e.lastIndexOf(" "), e.lastIndexOf("\n"), e.lastIndexOf("	"), e.lastIndexOf("　")), n = e.slice(t + 1);
	return gy.test(n);
}
function vy(e) {
	let t = e.$position.nodeBefore?.isText ? e.$position.nodeBefore.text ?? "" : "";
	if (!t) return null;
	let n = hy.exec(t);
	if (!n || n.index === void 0) return null;
	let r = Gt(n[1]);
	if (!r) return null;
	let i = t.slice(0, n.index).at(-1);
	if (i === ":" || i === "/" || _y(t.slice(0, n.index + n[0].length))) return null;
	let a = e.$position.pos - t.length + n.index, o = a + n[0].length;
	return a < e.$position.pos && o >= e.$position.pos ? {
		range: {
			from: a,
			to: o
		},
		query: r,
		text: n[0]
	} : null;
}
var yy = J.create({
	name: "customEmojiSuggestion",
	addOptions() {
		return {
			getItems: () => gt.items,
			limit: 30,
			onSelectEmoji: void 0
		};
	},
	addProseMirrorPlugins() {
		let e = this.editor;
		return [Sv({
			editor: e,
			pluginKey: my,
			char: ":",
			allowSpaces: !1,
			allowedPrefixes: null,
			findSuggestionMatch: vy,
			items: ({ query: e }) => Wt(this.options.getItems(), e, this.options.limit),
			render: Vv({
				component: py,
				className: "custom-emoji-suggestion-popover",
				zIndex: "99",
				getProps: ({ items: e, command: t }) => ({
					items: e,
					onSelect: t
				})
			}),
			command: ({ editor: e, range: t, props: n }) => {
				let r = e.state.doc;
				e.chain().focus().deleteRange(t).insertContent({
					type: "customEmoji",
					attrs: {
						identityKey: n.identityKey,
						shortcode: Gt(n.shortcode),
						src: n.src,
						setAddress: n.setAddress
					}
				}).run() && !r.eq(e.state.doc) && this.options.onSelectEmoji?.(n);
			}
		})];
	}
}), by = new B("toolbarCaret");
function xy(e) {
	e.view.dispatch(e.state.tr.setMeta(by, !0).setMeta("addToHistory", !1));
}
function Sy(e) {
	by.getState(e.state) && e.dispatch(e.state.tr.setMeta(by, !1).setMeta("addToHistory", !1));
}
var Cy = J.create({
	name: "toolbarCaret",
	addProseMirrorPlugins() {
		return [new z({
			key: by,
			state: {
				init: () => !1,
				apply(e, t) {
					let n = e.getMeta(by);
					return typeof n == "boolean" ? n : t;
				}
			},
			props: {
				decorations(e) {
					if (!this.getState(e) || !e.selection.empty) return U.empty;
					let t = Nl.widget(e.selection.from, () => {
						let e = document.createElement("span");
						return e.className = "toolbar-caret", e.setAttribute("aria-hidden", "true"), e.contentEditable = "false", e;
					}, {
						key: "toolbar-caret",
						side: -1
					});
					return U.create(e.doc, [t]);
				},
				handleDOMEvents: { focus(e) {
					return Sy(e), !1;
				} }
			}
		})];
	}
}), wy = /* @__PURE__ */ new WeakSet(), Ty = /* @__PURE__ */ new WeakSet();
function Ey(e) {
	let t = e;
	return wy.add(t), t;
}
function Dy(e) {
	return Array.isArray(e) && wy.has(e);
}
function Oy(e) {
	return e.flatMap((e) => e == null ? [] : Array.isArray(e) && Ty.has(e) && !Dy(e) ? Oy(e) : [e]);
}
function ky(e, t) {
	if (e === "slot") return 0;
	if (e instanceof Function) {
		let n = e(t);
		return Array.isArray(n) && !Dy(n) && !Ty.has(n) ? Ey(n) : n;
	}
	let { children: n, ...r } = t ?? {};
	if (e === "svg") throw Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
	if (Array.isArray(n)) {
		if (Dy(n)) return Ey([
			e,
			r,
			n
		]);
		if (n.length === 0) return Ey([e, r]);
		let t = Oy(n);
		return t.length === 0 ? Ey([e, r]) : Ey([
			e,
			r,
			...t
		]);
	}
	return Ey(n == null ? [e, r] : [
		e,
		r,
		n
	]);
}
var Ay = (e, t) => ky(e, t), jy = (e, t) => {
	let { state: n } = e, { selection: r } = n;
	if (!r.empty) return !1;
	let { $from: i } = r;
	if (i.parentOffset !== 0) return !1;
	let a = i.depth - 1;
	if (a < 0) return !1;
	let o = i.node(a), s = i.index(a);
	if (s === 0) return !1;
	if (o.type === t) return e.commands.lift(t.name);
	let c = o.child(s - 1);
	if (c.type !== t || !c.lastChild?.isTextblock) return !1;
	let l = i.before() - 1 - 1;
	return e.commands.command(({ tr: e, dispatch: t }) => {
		if (!t) return !0;
		let n = i.parent.content, r = new P(n, 0, 0);
		return e.replace(l, i.after(), r), e.setSelection(L.create(e.doc, l + n.size)), e.scrollIntoView(), t(e), !0;
	});
}, My = /^\s*>\s$/, Ny = Y.create({
	name: "blockquote",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	content: "block+",
	group: "block",
	defining: !0,
	parseHTML() {
		return [{ tag: "blockquote" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return /* @__PURE__ */ Ay("blockquote", {
			...q(this.options.HTMLAttributes, e),
			children: /* @__PURE__ */ Ay("slot", {})
		});
	},
	parseMarkdown: (e, t) => {
		let n = t.parseBlockChildren ?? t.parseChildren;
		return t.createNode("blockquote", void 0, n(e.tokens || []));
	},
	renderMarkdown: (e, t) => {
		if (!e.content) return "";
		let n = [];
		return e.content.forEach((e, r) => {
			let i = (t.renderChild?.call(t, e, r) ?? t.renderChildren([e])).split("\n").map((e) => e.trim() === "" ? ">" : `> ${e}`);
			n.push(i.join("\n"));
		}), n.join("\n>\n");
	},
	addCommands() {
		return {
			setBlockquote: () => ({ commands: e }) => e.wrapIn(this.name),
			toggleBlockquote: () => ({ commands: e }) => e.toggleWrap(this.name),
			unsetBlockquote: () => ({ commands: e }) => e.lift(this.name)
		};
	},
	addKeyboardShortcuts() {
		return {
			"Mod-Shift-b": () => this.editor.commands.toggleBlockquote(),
			Backspace: () => jy(this.editor, this.type)
		};
	},
	addInputRules() {
		return [Mh({
			find: My,
			type: this.type
		})];
	}
}), Py = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, Fy = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, Iy = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, Ly = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, Ry = ah.create({
	name: "bold",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	parseHTML() {
		return [
			{ tag: "strong" },
			{
				tag: "b",
				getAttrs: (e) => e.style.fontWeight !== "normal" && null
			},
			{
				style: "font-weight=400",
				clearMark: (e) => e.type.name === this.name
			},
			{
				style: "font-weight",
				getAttrs: (e) => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
			}
		];
	},
	renderHTML({ HTMLAttributes: e }) {
		return /* @__PURE__ */ Ay("strong", {
			...q(this.options.HTMLAttributes, e),
			children: /* @__PURE__ */ Ay("slot", {})
		});
	},
	markdownTokenName: "strong",
	parseMarkdown: (e, t) => t.applyMark("bold", t.parseInline(e.tokens || [])),
	markdownOptions: { htmlReopen: {
		open: "<strong>",
		close: "</strong>"
	} },
	renderMarkdown: (e, t) => `**${t.renderChildren(e)}**`,
	addCommands() {
		return {
			setBold: () => ({ commands: e }) => e.setMark(this.name),
			toggleBold: () => ({ commands: e }) => e.toggleMark(this.name),
			unsetBold: () => ({ commands: e }) => e.unsetMark(this.name)
		};
	},
	addKeyboardShortcuts() {
		return {
			"Mod-b": () => this.editor.commands.toggleBold(),
			"Mod-B": () => this.editor.commands.toggleBold()
		};
	},
	addInputRules() {
		return [kh({
			find: Py,
			type: this.type
		}), kh({
			find: Iy,
			type: this.type
		})];
	},
	addPasteRules() {
		return [Ih({
			find: Fy,
			type: this.type
		}), Ih({
			find: Ly,
			type: this.type
		})];
	}
}), zy = (e) => {
	let t = /`([^`]+)`(?!`)$/.exec(e);
	return !t || t.index > 0 && e[t.index - 1] === "`" ? null : {
		index: t.index,
		text: t[0],
		replaceWith: t[1]
	};
}, By = (e) => {
	let t = /`([^`]+)`(?!`)/g, n = [], r;
	for (; (r = t.exec(e)) !== null;) r.index > 0 && e[r.index - 1] === "`" || n.push({
		index: r.index,
		text: r[0],
		replaceWith: r[1]
	});
	return n;
};
function Vy(e) {
	let t = new Set((e.match(/`+/g) || []).map((e) => e.length)), n = 1;
	for (; t.has(n);) n += 1;
	return n;
}
var Hy = ah.create({
	name: "code",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	excludes: "_",
	code: !0,
	exitable: !0,
	parseHTML() {
		return [{ tag: "code" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"code",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	markdownTokenName: "codespan",
	parseMarkdown: (e, t) => t.applyMark("code", [{
		type: "text",
		text: e.text || ""
	}]),
	renderMarkdown: (e, t, n) => {
		var r;
		if (!e.content) return "";
		let i = typeof (n == null || (r = n.meta) == null ? void 0 : r.markText) == "string" ? n.meta.markText : "", a = "`".repeat(Vy(i)), o = i.startsWith("`") || i.endsWith("`") ? " " : "";
		return `${a}${o}${t.renderChildren(e.content)}${o}${a}`;
	},
	addCommands() {
		return {
			setCode: () => ({ commands: e }) => e.setMark(this.name),
			toggleCode: () => ({ commands: e }) => e.toggleMark(this.name),
			unsetCode: () => ({ commands: e }) => e.unsetMark(this.name)
		};
	},
	addKeyboardShortcuts() {
		return { "Mod-e": () => this.editor.commands.toggleCode() };
	},
	addInputRules() {
		return [kh({
			find: zy,
			type: this.type
		})];
	},
	addPasteRules() {
		return [Ih({
			find: By,
			type: this.type
		})];
	}
}), Uy = 4, Wy = /^```([a-z]+)?[\s\n]$/, Gy = /^~~~([a-z]+)?[\s\n]$/, Ky = Y.create({
	name: "codeBlock",
	addOptions() {
		return {
			languageClassPrefix: "language-",
			exitOnTripleEnter: !0,
			exitOnArrowDown: !0,
			exitOnArrowUp: !0,
			defaultLanguage: null,
			enableTabIndentation: !1,
			tabSize: Uy,
			HTMLAttributes: {}
		};
	},
	content: "text*",
	marks: "",
	group: "block",
	code: !0,
	defining: !0,
	addAttributes() {
		return { language: {
			default: this.options.defaultLanguage,
			parseHTML: (e) => {
				let { languageClassPrefix: t } = this.options;
				return t && [...e.firstElementChild?.classList || []].filter((e) => e.startsWith(t)).map((e) => e.replace(t, ""))[0] || null;
			},
			rendered: !1
		} };
	},
	parseHTML() {
		return [{
			tag: "pre",
			preserveWhitespace: "full"
		}];
	},
	renderHTML({ node: e, HTMLAttributes: t }) {
		return [
			"pre",
			q(this.options.HTMLAttributes, t),
			[
				"code",
				{ class: e.attrs.language ? this.options.languageClassPrefix + e.attrs.language : null },
				0
			]
		];
	},
	markdownTokenName: "code",
	parseMarkdown: (e, t) => e.raw?.startsWith("```") === !1 && e.raw?.startsWith("~~~") === !1 && e.codeBlockStyle !== "indented" ? [] : t.createNode("codeBlock", { language: e.lang || null }, e.text ? [t.createTextNode(e.text)] : []),
	renderMarkdown: (e, t) => {
		let n = "", r = e.attrs?.language || "";
		return n = e.content ? [
			`\`\`\`${r}`,
			t.renderChildren(e.content),
			"```"
		].join("\n") : `\`\`\`${r}\n\n\`\`\``, n;
	},
	addCommands() {
		return {
			setCodeBlock: (e) => ({ commands: t }) => t.setNode(this.name, e),
			toggleCodeBlock: (e) => ({ commands: t }) => t.toggleNode(this.name, "paragraph", e)
		};
	},
	addKeyboardShortcuts() {
		return {
			"Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
			Backspace: () => {
				let { empty: e, $anchor: t } = this.editor.state.selection, n = t.pos === 1;
				return !e || t.parent.type.name !== this.name ? !1 : n || !t.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
			},
			Tab: ({ editor: e }) => {
				if (!this.options.enableTabIndentation) return !1;
				let t = this.options.tabSize ?? Uy, { state: n } = e, { selection: r } = n, { $from: i, empty: a } = r;
				if (i.parent.type !== this.type) return !1;
				let o = " ".repeat(t);
				return a ? e.commands.insertContent(o) : e.commands.command(({ tr: e }) => {
					let { from: t, to: i } = r, a = n.doc.textBetween(t, i, "\n", "\n").split("\n").map((e) => o + e).join("\n");
					return e.replaceWith(t, i, n.schema.text(a)), !0;
				});
			},
			"Shift-Tab": ({ editor: e }) => {
				if (!this.options.enableTabIndentation) return !1;
				let t = this.options.tabSize ?? Uy, { state: n } = e, { selection: r } = n, { $from: i, empty: a } = r;
				return i.parent.type === this.type ? a ? e.commands.command(({ tr: e }) => {
					let { pos: r } = i, a = i.start(), o = i.end(), s = n.doc.textBetween(a, o, "\n", "\n").split("\n"), c = 0, l = 0, u = r - a;
					for (let e = 0; e < s.length; e += 1) {
						if (l + s[e].length >= u) {
							c = e;
							break;
						}
						l += s[e].length + 1;
					}
					let d = s[c].match(/^ */)?.[0] || "", f = Math.min(d.length, t);
					if (f === 0) return !0;
					let p = a;
					for (let e = 0; e < c; e += 1) p += s[e].length + 1;
					return e.delete(p, p + f), r - p <= f && e.setSelection(L.create(e.doc, p)), !0;
				}) : e.commands.command(({ tr: e }) => {
					let { from: i, to: a } = r, o = n.doc.textBetween(i, a, "\n", "\n").split("\n").map((e) => {
						let n = e.match(/^ */)?.[0] || "", r = Math.min(n.length, t);
						return e.slice(r);
					}).join("\n");
					return e.replaceWith(i, a, n.schema.text(o)), !0;
				}) : !1;
			},
			Enter: ({ editor: e }) => {
				if (!this.options.exitOnTripleEnter) return !1;
				let { state: t } = e, { selection: n } = t, { $from: r, empty: i } = n;
				if (!i || r.parent.type !== this.type) return !1;
				let a = r.parentOffset === r.parent.nodeSize - 2, o = r.parent.textContent.endsWith("\n\n");
				return !a || !o ? !1 : e.chain().command(({ tr: e }) => (e.delete(r.pos - 2, r.pos), !0)).exitCode().run();
			},
			ArrowUp: ({ editor: e }) => {
				if (!this.options.exitOnArrowUp) return !1;
				let { state: t } = e, { selection: n } = t, { $from: r, empty: i } = n;
				if (!i || r.parent.type !== this.type || r.parentOffset !== 0) return !1;
				let a = r.before();
				return a > 0 ? !1 : e.commands.insertDefaultBlock({ pos: a });
			},
			ArrowDown: ({ editor: e }) => {
				if (!this.options.exitOnArrowDown) return !1;
				let { state: t } = e, { selection: n, doc: r } = t, { $from: i, empty: a } = n;
				if (!a || i.parent.type !== this.type || i.parentOffset !== i.parent.nodeSize - 2) return !1;
				let o = i.after();
				return o === void 0 ? !1 : r.nodeAt(o) ? e.commands.command(({ tr: e }) => (e.setSelection(I.near(r.resolve(o))), !0)) : e.commands.exitCode();
			}
		};
	},
	addInputRules() {
		return [jh({
			find: Wy,
			type: this.type,
			getAttributes: (e) => ({ language: e[1] })
		}), jh({
			find: Gy,
			type: this.type,
			getAttributes: (e) => ({ language: e[1] })
		})];
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("codeBlockVSCodeHandler"),
			props: { handlePaste: (e, t) => {
				if (!t.clipboardData || this.editor.isActive(this.type.name)) return !1;
				let n = t.clipboardData.getData("text/plain"), r = t.clipboardData.getData("vscode-editor-data"), i = (r ? JSON.parse(r) : void 0)?.mode;
				if (!n || !i) return !1;
				let { tr: a, schema: o } = e.state, s = o.text(n.replace(/\r\n?/g, "\n"));
				return a.replaceSelectionWith(this.type.create({ language: i }, s)), a.selection.$from.parent.type !== this.type && a.setSelection(L.near(a.doc.resolve(Math.max(0, a.selection.from - 2)))), a.setMeta("paste", !0), e.dispatch(a), !0;
			} }
		})];
	}
}), qy = Y.create({
	name: "doc",
	topNode: !0,
	content: "block+",
	renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, "\n\n") : ""
}), Jy = Y.create({
	name: "hardBreak",
	markdownTokenName: "br",
	addOptions() {
		return {
			keepMarks: !0,
			HTMLAttributes: {}
		};
	},
	inline: !0,
	group: "inline",
	selectable: !1,
	linebreakReplacement: !0,
	parseHTML() {
		return [{ tag: "br" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return ["br", q(this.options.HTMLAttributes, e)];
	},
	renderText() {
		return "\n";
	},
	renderMarkdown: () => "  \n",
	parseMarkdown: () => ({ type: "hardBreak" }),
	addCommands() {
		return { setHardBreak: () => ({ commands: e, chain: t, state: n, editor: r }) => e.first([() => e.exitCode(), () => e.command(() => {
			let { selection: e, storedMarks: i } = n;
			if (e.$from.parent.type.spec.isolating) return !1;
			let { keepMarks: a } = this.options, { splittableMarks: o } = r.extensionManager, s = i || e.$to.parentOffset && e.$from.marks();
			return t().insertContent({ type: this.name }).command(({ tr: e, dispatch: t }) => {
				if (t && s && a) {
					let t = s.filter((e) => o.includes(e.type.name));
					e.ensureMarks(t);
				}
				return !0;
			}).scrollIntoView().run();
		})]) };
	},
	addKeyboardShortcuts() {
		return {
			"Mod-Enter": () => this.editor.commands.setHardBreak(),
			"Shift-Enter": () => this.editor.commands.setHardBreak()
		};
	}
}), Yy = Y.create({
	name: "heading",
	addOptions() {
		return {
			levels: [
				1,
				2,
				3,
				4,
				5,
				6
			],
			HTMLAttributes: {}
		};
	},
	content: "inline*",
	group: "block",
	defining: !0,
	addAttributes() {
		return { level: {
			default: 1,
			rendered: !1
		} };
	},
	parseHTML() {
		return this.options.levels.map((e) => ({
			tag: `h${e}`,
			attrs: { level: e }
		}));
	},
	renderHTML({ node: e, HTMLAttributes: t }) {
		return [
			`h${this.options.levels.includes(e.attrs.level) ? e.attrs.level : this.options.levels[0]}`,
			q(this.options.HTMLAttributes, t),
			0
		];
	},
	parseMarkdown: (e, t) => t.createNode("heading", { level: e.depth || 1 }, t.parseInline(e.tokens || [])),
	renderMarkdown: (e, t) => {
		let n = e.attrs?.level ? parseInt(e.attrs.level, 10) : 1, r = "#".repeat(n);
		return e.content ? `${r} ${t.renderChildren(e.content)}` : "";
	},
	addCommands() {
		return {
			setHeading: (e) => ({ commands: t }) => this.options.levels.includes(e.level) ? t.setNode(this.name, e) : !1,
			toggleHeading: (e) => ({ commands: t }) => this.options.levels.includes(e.level) ? t.toggleNode(this.name, "paragraph", e) : !1
		};
	},
	addKeyboardShortcuts() {
		return this.options.levels.reduce((e, t) => ({
			...e,
			[`Mod-Alt-${t}`]: () => this.editor.commands.toggleHeading({ level: t })
		}), {});
	},
	addInputRules() {
		return this.options.levels.map((e) => jh({
			find: RegExp(`^(#{${Math.min(...this.options.levels)},${e}})\\s$`),
			type: this.type,
			getAttributes: { level: e }
		}));
	}
}), Xy = Y.create({
	name: "horizontalRule",
	addOptions() {
		return {
			HTMLAttributes: {},
			nextNodeType: "paragraph"
		};
	},
	group: "block",
	parseHTML() {
		return [{ tag: "hr" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return ["hr", q(this.options.HTMLAttributes, e)];
	},
	markdownTokenName: "hr",
	parseMarkdown: (e, t) => t.createNode("horizontalRule"),
	renderMarkdown: () => "---",
	addCommands() {
		return { setHorizontalRule: () => ({ chain: e, state: t }) => {
			if (!zm(t, t.schema.nodes[this.name])) return !1;
			let { selection: n } = t, { $to: r } = n, i = e();
			return Ep(n) ? i.insertContentAt(r.pos, { type: this.name }) : i.insertContent({ type: this.name }), i.command(({ state: e, tr: t, dispatch: n }) => {
				if (n) {
					let { $to: n } = t.selection, r = n.end();
					if (n.nodeAfter) n.nodeAfter.isTextblock ? t.setSelection(L.create(t.doc, n.pos + 1)) : n.nodeAfter.isBlock ? t.setSelection(R.create(t.doc, n.pos)) : t.setSelection(L.create(t.doc, n.pos));
					else {
						let i = (e.schema.nodes[this.options.nextNodeType] || n.parent.type.contentMatch.defaultType)?.create();
						i && (t.insert(r, i), t.setSelection(L.create(t.doc, r + 1)));
					}
					t.scrollIntoView();
				}
				return !0;
			}).run();
		} };
	},
	addInputRules() {
		return [Ah({
			find: /^(?:---|—-|___\s|\*\*\*\s)$/,
			type: this.type
		})];
	}
}), Zy = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, Qy = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, $y = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, eb = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, tb = ah.create({
	name: "italic",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	parseHTML() {
		return [
			{ tag: "em" },
			{
				tag: "i",
				getAttrs: (e) => e.style.fontStyle !== "normal" && null
			},
			{
				style: "font-style=normal",
				clearMark: (e) => e.type.name === this.name
			},
			{ style: "font-style=italic" }
		];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"em",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	addCommands() {
		return {
			setItalic: () => ({ commands: e }) => e.setMark(this.name),
			toggleItalic: () => ({ commands: e }) => e.toggleMark(this.name),
			unsetItalic: () => ({ commands: e }) => e.unsetMark(this.name)
		};
	},
	markdownTokenName: "em",
	parseMarkdown: (e, t) => t.applyMark("italic", t.parseInline(e.tokens || [])),
	markdownOptions: { htmlReopen: {
		open: "<em>",
		close: "</em>"
	} },
	renderMarkdown: (e, t) => `*${t.renderChildren(e)}*`,
	addKeyboardShortcuts() {
		return {
			"Mod-i": () => this.editor.commands.toggleItalic(),
			"Mod-I": () => this.editor.commands.toggleItalic()
		};
	},
	addInputRules() {
		return [kh({
			find: Zy,
			type: this.type
		}), kh({
			find: $y,
			type: this.type
		})];
	},
	addPasteRules() {
		return [Ih({
			find: Qy,
			type: this.type
		}), Ih({
			find: eb,
			type: this.type
		})];
	}
}), nb = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", rb = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", ib = "numeric", ab = "ascii", ob = "alpha", sb = "asciinumeric", cb = "alphanumeric", lb = "domain", ub = "emoji", db = "scheme", fb = "slashscheme", pb = "whitespace";
function mb(e, t) {
	return e in t || (t[e] = []), t[e];
}
function hb(e, t, n) {
	t[ib] && (t[sb] = !0, t[cb] = !0), t[ab] && (t[sb] = !0, t[ob] = !0), t[sb] && (t[cb] = !0), t[ob] && (t[cb] = !0), t[cb] && (t[lb] = !0), t[ub] && (t[lb] = !0);
	for (let r in t) {
		let t = mb(r, n);
		t.indexOf(e) < 0 && t.push(e);
	}
}
function gb(e, t) {
	let n = {};
	for (let r in t) t[r].indexOf(e) >= 0 && (n[r] = !0);
	return n;
}
function _b(e = null) {
	this.j = {}, this.jr = [], this.jd = null, this.t = e;
}
_b.groups = {}, _b.prototype = {
	accepts() {
		return !!this.t;
	},
	go(e) {
		let t = this, n = t.j[e];
		if (n) return n;
		for (let n = 0; n < t.jr.length; n++) {
			let r = t.jr[n][0], i = t.jr[n][1];
			if (i && r.test(e)) return i;
		}
		return t.jd;
	},
	has(e, t = !1) {
		return t ? e in this.j : !!this.go(e);
	},
	ta(e, t, n, r) {
		for (let i = 0; i < e.length; i++) this.tt(e[i], t, n, r);
	},
	tr(e, t, n, r) {
		r ||= _b.groups;
		let i;
		return t && t.j ? i = t : (i = new _b(t), n && r && hb(t, n, r)), this.jr.push([e, i]), i;
	},
	ts(e, t, n, r) {
		let i = this, a = e.length;
		if (!a) return i;
		for (let t = 0; t < a - 1; t++) i = i.tt(e[t]);
		return i.tt(e[a - 1], t, n, r);
	},
	tt(e, t, n, r) {
		r ||= _b.groups;
		let i = this;
		if (t && t.j) return i.j[e] = t, t;
		let a = t, o, s = i.go(e);
		return s ? (o = new _b(), Object.assign(o.j, s.j), o.jr.push.apply(o.jr, s.jr), o.jd = s.jd, o.t = s.t) : o = new _b(), a && (r && (o.t && typeof o.t == "string" ? hb(a, Object.assign(gb(o.t, r), n), r) : n && hb(a, n, r)), o.t = a), i.j[e] = o, o;
	}
};
var X = (e, t, n, r, i) => e.ta(t, n, r, i), Z = (e, t, n, r, i) => e.tr(t, n, r, i), vb = (e, t, n, r, i) => e.ts(t, n, r, i), Q = (e, t, n, r, i) => e.tt(t, n, r, i), yb = "WORD", bb = "UWORD", xb = "ASCIINUMERICAL", Sb = "ALPHANUMERICAL", Cb = "LOCALHOST", wb = "TLD", Tb = "UTLD", Eb = "SCHEME", Db = "SLASH_SCHEME", Ob = "NUM", kb = "WS", Ab = "NL", jb = "OPENBRACE", Mb = "CLOSEBRACE", Nb = "OPENBRACKET", Pb = "CLOSEBRACKET", Fb = "OPENPAREN", Ib = "CLOSEPAREN", Lb = "OPENANGLEBRACKET", Rb = "CLOSEANGLEBRACKET", zb = "FULLWIDTHLEFTPAREN", Bb = "FULLWIDTHRIGHTPAREN", Vb = "LEFTCORNERBRACKET", Hb = "RIGHTCORNERBRACKET", Ub = "LEFTWHITECORNERBRACKET", Wb = "RIGHTWHITECORNERBRACKET", Gb = "FULLWIDTHLESSTHAN", Kb = "FULLWIDTHGREATERTHAN", qb = "AMPERSAND", Jb = "APOSTROPHE", Yb = "ASTERISK", Xb = "AT", Zb = "BACKSLASH", Qb = "BACKTICK", $b = "CARET", ex = "COLON", tx = "COMMA", nx = "DOLLAR", rx = "DOT", ix = "EQUALS", ax = "EXCLAMATION", ox = "HYPHEN", sx = "PERCENT", cx = "PIPE", lx = "PLUS", ux = "POUND", dx = "QUERY", fx = "QUOTE", px = "FULLWIDTHMIDDLEDOT", mx = "SEMI", hx = "SLASH", gx = "TILDE", _x = "UNDERSCORE", vx = "EMOJI", yx = "SYM", bx = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ALPHANUMERICAL: Sb,
	AMPERSAND: qb,
	APOSTROPHE: Jb,
	ASCIINUMERICAL: xb,
	ASTERISK: Yb,
	AT: Xb,
	BACKSLASH: Zb,
	BACKTICK: Qb,
	CARET: $b,
	CLOSEANGLEBRACKET: Rb,
	CLOSEBRACE: Mb,
	CLOSEBRACKET: Pb,
	CLOSEPAREN: Ib,
	COLON: ex,
	COMMA: tx,
	DOLLAR: nx,
	DOT: rx,
	EMOJI: vx,
	EQUALS: ix,
	EXCLAMATION: ax,
	FULLWIDTHGREATERTHAN: Kb,
	FULLWIDTHLEFTPAREN: zb,
	FULLWIDTHLESSTHAN: Gb,
	FULLWIDTHMIDDLEDOT: px,
	FULLWIDTHRIGHTPAREN: Bb,
	HYPHEN: ox,
	LEFTCORNERBRACKET: Vb,
	LEFTWHITECORNERBRACKET: Ub,
	LOCALHOST: Cb,
	NL: Ab,
	NUM: Ob,
	OPENANGLEBRACKET: Lb,
	OPENBRACE: jb,
	OPENBRACKET: Nb,
	OPENPAREN: Fb,
	PERCENT: sx,
	PIPE: cx,
	PLUS: lx,
	POUND: ux,
	QUERY: dx,
	QUOTE: fx,
	RIGHTCORNERBRACKET: Hb,
	RIGHTWHITECORNERBRACKET: Wb,
	SCHEME: Eb,
	SEMI: mx,
	SLASH: hx,
	SLASH_SCHEME: Db,
	SYM: yx,
	TILDE: gx,
	TLD: wb,
	UNDERSCORE: _x,
	UTLD: Tb,
	UWORD: bb,
	WORD: yb,
	WS: kb
}), xx = /[a-z]/, Sx = /[a-z]/i, Cx = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
	Sx = /* @__PURE__ */ RegExp("\\p{L}", "u"), Cx = /* @__PURE__ */ RegExp("\\p{Emoji}", "u");
} catch {}
var wx = /\d/, Tx = /\s/, Ex = "\r", Dx = "\n", Ox = "️", kx = "‍", Ax = "￼", jx = null, Mx = null;
function Nx(e = []) {
	let t = {};
	_b.groups = t;
	let n = new _b();
	jx ??= Lx(nb), Mx ??= Lx(rb), Q(n, "'", Jb), Q(n, "{", jb), Q(n, "}", Mb), Q(n, "[", Nb), Q(n, "]", Pb), Q(n, "(", Fb), Q(n, ")", Ib), Q(n, "<", Lb), Q(n, ">", Rb), Q(n, "（", zb), Q(n, "）", Bb), Q(n, "「", Vb), Q(n, "」", Hb), Q(n, "『", Ub), Q(n, "』", Wb), Q(n, "＜", Gb), Q(n, "＞", Kb), Q(n, "&", qb), Q(n, "*", Yb), Q(n, "@", Xb), Q(n, "`", Qb), Q(n, "^", $b), Q(n, ":", ex), Q(n, ",", tx), Q(n, "$", nx), Q(n, ".", rx), Q(n, "=", ix), Q(n, "!", ax), Q(n, "-", ox), Q(n, "%", sx), Q(n, "|", cx), Q(n, "+", lx), Q(n, "#", ux), Q(n, "?", dx), Q(n, "\"", fx), Q(n, "/", hx), Q(n, ";", mx), Q(n, "~", gx), Q(n, "_", _x), Q(n, "\\", Zb), Q(n, "・", px);
	let r = Z(n, wx, Ob, { [ib]: !0 });
	Z(r, wx, r);
	let i = Z(r, xx, xb, { [sb]: !0 }), a = Z(r, Sx, Sb, { [cb]: !0 }), o = Z(n, xx, yb, { [ab]: !0 });
	Z(o, wx, i), Z(o, xx, o), Z(i, wx, i), Z(i, xx, i);
	let s = Z(n, Sx, bb, { [ob]: !0 });
	Z(s, xx), Z(s, wx, a), Z(s, Sx, s), Z(a, wx, a), Z(a, xx), Z(a, Sx, a);
	let c = Q(n, Dx, Ab, { [pb]: !0 }), l = Q(n, Ex, kb, { [pb]: !0 }), u = Z(n, Tx, kb, { [pb]: !0 });
	Q(n, Ax, u), Q(l, Dx, c), Q(l, Ax, u), Z(l, Tx, u), Q(u, Ex), Q(u, Dx), Z(u, Tx, u), Q(u, Ax, u);
	let d = Z(n, Cx, vx, { [ub]: !0 });
	Q(d, "#"), Z(d, Cx, d), Q(d, Ox, d);
	let f = Q(d, kx);
	Q(f, "#"), Z(f, Cx, d);
	let p = [[xx, o], [wx, i]], m = [
		[xx, null],
		[Sx, s],
		[wx, a]
	];
	for (let e = 0; e < jx.length; e++) Ix(n, jx[e], wb, yb, p);
	for (let e = 0; e < Mx.length; e++) Ix(n, Mx[e], Tb, bb, m);
	hb(wb, {
		tld: !0,
		ascii: !0
	}, t), hb(Tb, {
		utld: !0,
		alpha: !0
	}, t), Ix(n, "file", Eb, yb, p), Ix(n, "mailto", Eb, yb, p), Ix(n, "http", Db, yb, p), Ix(n, "https", Db, yb, p), Ix(n, "ftp", Db, yb, p), Ix(n, "ftps", Db, yb, p), hb(Eb, {
		scheme: !0,
		ascii: !0
	}, t), hb(Db, {
		slashscheme: !0,
		ascii: !0
	}, t), e = e.sort((e, t) => e[0] > t[0] ? 1 : -1);
	for (let t = 0; t < e.length; t++) {
		let r = e[t][0], i = e[t][1] ? { [db]: !0 } : { [fb]: !0 };
		r.indexOf("-") >= 0 ? i[lb] = !0 : xx.test(r) ? wx.test(r) ? i[sb] = !0 : i[ab] = !0 : i[ib] = !0, vb(n, r, r, i);
	}
	return vb(n, "localhost", Cb, { ascii: !0 }), n.jd = new _b(yx), {
		start: n,
		tokens: Object.assign({ groups: t }, bx)
	};
}
function Px(e, t) {
	let n = Fx(t.replace(/[A-Z]/g, (e) => e.toLowerCase())), r = n.length, i = [], a = 0, o = 0;
	for (; o < r;) {
		let s = e, c = null, l = 0, u = null, d = -1, f = -1;
		for (; o < r && (c = s.go(n[o]));) s = c, s.accepts() ? (d = 0, f = 0, u = s) : d >= 0 && (d += n[o].length, f++), l += n[o].length, a += n[o].length, o++;
		a -= d, o -= f, l -= d, i.push({
			t: u.t,
			v: t.slice(a - l, a),
			s: a - l,
			e: a
		});
	}
	return i;
}
function Fx(e) {
	let t = [], n = e.length, r = 0;
	for (; r < n;) {
		let i = e.charCodeAt(r), a, o = i < 55296 || i > 56319 || r + 1 === n || (a = e.charCodeAt(r + 1)) < 56320 || a > 57343 ? e[r] : e.slice(r, r + 2);
		t.push(o), r += o.length;
	}
	return t;
}
function Ix(e, t, n, r, i) {
	let a, o = t.length;
	for (let n = 0; n < o - 1; n++) {
		let o = t[n];
		e.j[o] ? a = e.j[o] : (a = new _b(r), a.jr = i.slice(), e.j[o] = a), e = a;
	}
	return a = new _b(n), a.jr = i.slice(), e.j[t[o - 1]] = a, a;
}
function Lx(e) {
	let t = [], n = [], r = 0;
	for (; r < e.length;) {
		let i = 0;
		for (; "0123456789".indexOf(e[r + i]) >= 0;) i++;
		if (i > 0) {
			t.push(n.join(""));
			for (let t = parseInt(e.substring(r, r + i), 10); t > 0; t--) n.pop();
			r += i;
		} else n.push(e[r]), r++;
	}
	return t;
}
var Rx = {
	defaultProtocol: "http",
	events: null,
	format: Bx,
	formatHref: Bx,
	nl2br: !1,
	tagName: "a",
	target: null,
	rel: null,
	validate: !0,
	truncate: Infinity,
	className: null,
	attributes: null,
	ignoreTags: [],
	ignoreClasses: [],
	render: null
};
function zx(e, t = null) {
	let n = Object.assign({}, Rx);
	e && (n = Object.assign(n, e instanceof zx ? e.o : e));
	let r = n.ignoreTags, i = [];
	for (let e = 0; e < r.length; e++) i.push(r[e].toUpperCase());
	this.o = n, t && (this.defaultRender = t), this.ignoreTags = i, this.ignoreClasses = n.ignoreClasses.slice();
}
zx.prototype = {
	o: Rx,
	ignoreTags: [],
	ignoreClasses: [],
	isIgnoredClass(e) {
		if (typeof e != "string" || this.ignoreClasses.length === 0) return !1;
		let t = e.split(/\s+/);
		for (let e = 0; e < t.length; e++) if (this.ignoreClasses.indexOf(t[e]) >= 0) return !0;
		return !1;
	},
	defaultRender(e) {
		return e;
	},
	check(e) {
		return this.get("validate", e.toString(), e);
	},
	get(e, t, n) {
		let r = t != null, i = this.o[e];
		return i && (typeof i == "object" ? (i = n.t in i ? i[n.t] : Rx[e], typeof i == "function" && r && (i = i(t, n))) : typeof i == "function" && r && (i = i(t, n.t, n)), i);
	},
	getObj(e, t, n) {
		let r = this.o[e];
		return typeof r == "function" && t != null && (r = r(t, n.t, n)), r;
	},
	render(e) {
		let t = e.render(this);
		return (this.get("render", null, e) || this.defaultRender)(t, e.t, e);
	}
};
function Bx(e) {
	return e;
}
function Vx(e, t) {
	this.t = "token", this.v = e, this.tk = t;
}
Vx.prototype = {
	isLink: !1,
	toString() {
		return this.v;
	},
	toHref(e) {
		return this.toString();
	},
	toFormattedString(e) {
		let t = this.toString(), n = e.get("truncate", t, this), r = e.get("format", t, this);
		return n && r.length > n ? r.substring(0, n) + "…" : r;
	},
	toFormattedHref(e) {
		return e.get("formatHref", this.toHref(e.get("defaultProtocol")), this);
	},
	startIndex() {
		return this.tk[0].s;
	},
	endIndex() {
		return this.tk[this.tk.length - 1].e;
	},
	toObject(e = Rx.defaultProtocol) {
		return {
			type: this.t,
			value: this.toString(),
			isLink: this.isLink,
			href: this.toHref(e),
			start: this.startIndex(),
			end: this.endIndex()
		};
	},
	toFormattedObject(e) {
		return {
			type: this.t,
			value: this.toFormattedString(e),
			isLink: this.isLink,
			href: this.toFormattedHref(e),
			start: this.startIndex(),
			end: this.endIndex()
		};
	},
	validate(e) {
		return e.get("validate", this.toString(), this);
	},
	render(e) {
		let t = this, n = this.toHref(e.get("defaultProtocol")), r = e.get("formatHref", n, this), i = e.get("tagName", n, t), a = this.toFormattedString(e), o = {}, s = e.get("className", n, t), c = e.get("target", n, t), l = e.get("rel", n, t), u = e.getObj("attributes", n, t), d = e.getObj("events", n, t);
		return o.href = r, s && (o.class = s), c && (o.target = c), l && (o.rel = l), u && Object.assign(o, u), {
			tagName: i,
			attributes: o,
			content: a,
			eventListeners: d
		};
	}
};
function Hx(e, t) {
	class n extends Vx {
		constructor(t, n) {
			super(t, n), this.t = e;
		}
	}
	for (let e in t) n.prototype[e] = t[e];
	return n.t = e, n;
}
var Ux = Hx("email", {
	isLink: !0,
	toHref() {
		return "mailto:" + this.toString();
	}
}), Wx = Hx("text"), Gx = Hx("nl"), Kx = Hx("url", {
	isLink: !0,
	toHref(e = Rx.defaultProtocol) {
		return this.hasProtocol() ? this.v : `${e}://${this.v}`;
	},
	hasProtocol() {
		let e = this.tk;
		return e.length >= 2 && e[0].t !== Cb && e[1].t === ex;
	}
}), qx = (e) => new _b(e);
function Jx({ groups: e }) {
	let t = e.domain.concat([
		qb,
		Yb,
		Xb,
		Zb,
		Qb,
		$b,
		nx,
		ix,
		ox,
		Ob,
		sx,
		cx,
		lx,
		ux,
		hx,
		yx,
		gx,
		_x
	]), n = [
		Jb,
		ex,
		tx,
		rx,
		ax,
		sx,
		dx,
		fx,
		mx,
		Lb,
		Rb,
		jb,
		Mb,
		Pb,
		Nb,
		Fb,
		Ib,
		zb,
		Bb,
		Vb,
		Hb,
		Ub,
		Wb,
		Gb,
		Kb
	], r = [
		qb,
		Jb,
		Yb,
		Zb,
		Qb,
		$b,
		nx,
		ix,
		ox,
		jb,
		Mb,
		sx,
		cx,
		lx,
		ux,
		dx,
		hx,
		yx,
		gx,
		_x
	], i = qx(), a = Q(i, gx);
	X(a, r, a), X(a, e.domain, a);
	let o = qx(), s = qx(), c = qx();
	X(i, e.domain, o), X(i, e.scheme, s), X(i, e.slashscheme, c), X(o, r, a), X(o, e.domain, o);
	let l = Q(o, Xb);
	Q(a, Xb, l), Q(s, Xb, l), Q(c, Xb, l);
	let u = Q(a, rx);
	X(u, r, a), X(u, e.domain, a);
	let d = qx();
	X(l, e.domain, d), X(d, e.domain, d);
	let f = Q(d, rx);
	X(f, e.domain, d);
	let p = qx(Ux);
	X(f, e.tld, p), X(f, e.utld, p), Q(l, Cb, p);
	let m = Q(d, ox);
	Q(m, ox, m), X(m, e.domain, d), X(p, e.domain, d), Q(p, rx, f), Q(p, ox, m);
	let h = Q(o, ox), g = Q(o, rx);
	Q(h, ox, h), X(h, e.domain, o), X(g, r, a), X(g, e.domain, o);
	let _ = qx(Kx);
	X(g, e.tld, _), X(g, e.utld, _), X(_, e.domain, o), X(_, r, a), Q(_, rx, g), Q(_, ox, h), Q(_, Xb, l);
	let v = Q(_, ex), y = qx(Kx);
	X(v, e.numeric, y);
	let b = qx(Kx), x = qx();
	X(b, t, b), X(b, n, x), X(x, t, b), X(x, n, x), Q(_, hx, b), Q(y, hx, b), Q(_, dx, x), Q(_, ux, b), Q(y, dx, x), Q(y, ux, b);
	let S = Q(s, ex), C = Q(Q(Q(c, ex), hx), hx);
	X(s, e.domain, o), Q(s, rx, g), Q(s, ox, h), X(c, e.domain, o), Q(c, rx, g), Q(c, ox, h), X(S, e.domain, b), Q(S, hx, b), Q(S, dx, b), X(C, e.domain, b), X(C, t, b), Q(C, hx, b);
	let ee = [
		[jb, Mb],
		[Nb, Pb],
		[Fb, Ib],
		[Lb, Rb],
		[zb, Bb],
		[Vb, Hb],
		[Ub, Wb],
		[Gb, Kb]
	];
	for (let e = 0; e < ee.length; e++) {
		let [r, i] = ee[e], a = Q(b, r);
		Q(x, r, a);
		let o = qx(Kx);
		X(a, t, o);
		let s = qx();
		X(a, n, s), Q(a, i, b), X(o, t, o), X(o, n, s), X(s, t, o), X(s, n, s), Q(o, i, b), Q(s, i, b);
	}
	return Q(i, Cb, _), Q(i, Ab, Gx), {
		start: i,
		tokens: bx
	};
}
function Yx(e, t, n) {
	let r = n.length, i = 0, a = [], o = [], s = [];
	for (; i < r;) {
		let c = e, l = null, u = null, d = 0, f = null, p = -1, m = [];
		for (; i < r && !(l = c.go(n[i].t));) o.push(n[i++]);
		for (; i < r && (u = l || c.go(n[i].t));) if (l = null, c = u, i++, d++, c.accepts()) p = 0, f = c, m = [];
		else if (p >= 0 && p++, m.push(c), s[i] && s[i].has(c)) break;
		for (let e = 0, t = i - m.length + 1; e < m.length; e++, t++) (s[t] || (s[t] = /* @__PURE__ */ new Set())).add(m[e]);
		if (p < 0) i -= d, i < r && (o.push(n[i]), i++);
		else {
			o.length > 0 && (a.push(Xx(Wx, t, o)), o = []), i -= p, d -= p;
			let e = f.t, r = n.slice(i - d, i);
			a.push(Xx(e, t, r));
		}
	}
	return o.length > 0 && a.push(Xx(Wx, t, o)), a;
}
function Xx(e, t, n) {
	let r = n[0].s, i = n[n.length - 1].e;
	return new e(t.slice(r, i), n);
}
var Zx = typeof console < "u" && console && console.warn || (() => {}), Qx = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", $ = {
	scanner: null,
	parser: null,
	tokenQueue: [],
	pluginQueue: [],
	customSchemes: [],
	initialized: !1
};
function $x() {
	return _b.groups = {}, $.scanner = null, $.parser = null, $.tokenQueue = [], $.pluginQueue = [], $.customSchemes = [], $.initialized = !1, $;
}
function eS(e, t = !1) {
	if ($.initialized && Zx(`linkifyjs: already initialized - will not register custom scheme "${e}" ${Qx}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e)) throw Error("linkifyjs: incorrect scheme format.\n1. Must only contain digits, lowercase ASCII letters or \"-\"\n2. Cannot start or end with \"-\"\n3. \"-\" cannot repeat");
	$.customSchemes.push([e, t]);
}
function tS() {
	$.scanner = Nx($.customSchemes);
	for (let e = 0; e < $.tokenQueue.length; e++) $.tokenQueue[e][1]({ scanner: $.scanner });
	$.parser = Jx($.scanner.tokens);
	for (let e = 0; e < $.pluginQueue.length; e++) $.pluginQueue[e][1]({
		scanner: $.scanner,
		parser: $.parser
	});
	return $.initialized = !0, $;
}
function nS(e) {
	return $.initialized || tS(), Yx($.parser.start, e, Px($.scanner.start, e));
}
nS.scan = Px;
function rS(e, t = null, n = null) {
	if (t && typeof t == "object") {
		if (n) throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);
		n = t, t = null;
	}
	let r = new zx(n), i = nS(e), a = [];
	for (let e = 0; e < i.length; e++) {
		let n = i[e];
		n.isLink && (!t || n.t === t) && r.check(n) && a.push(n.toFormattedObject(r));
	}
	return a;
}
var iS = "[\0- \xA0 ᠎ -\u2029 　]", aS = new RegExp(iS), oS = RegExp(`${iS}$`), sS = RegExp(`${iS}+$`), cS = new RegExp(iS, "g");
function lS(e, t, n) {
	let r = e.doc.resolve(t.to);
	if (!r.nodeBefore?.isText) return;
	let i = e.doc.textBetween(t.from, t.to, "￼", "￼").match(sS)?.[0];
	if (!i) return;
	let a = t.to - i.length, o = pp(a, t.to, e.doc).filter((e) => e.mark.type === n);
	if (!o.length) return;
	let { nodeAfter: s } = r;
	if (s && o.some((e) => e.mark.isInSet(s.marks))) return;
	let c = e.storedMarks;
	e.removeMark(a, t.to, n), e.setStoredMarks(c), e.selection.empty && e.selection.from === t.to && e.removeStoredMark(n);
}
function uS(e) {
	return e.length === 1 ? e[0].isLink : e.length === 3 && e[1].isLink ? ["()", "[]"].includes(e[0].value + e[2].value) : !1;
}
function dS(e) {
	return new z({
		key: new B("autolink"),
		appendTransaction: (t, n, r) => {
			let i = t.some((e) => e.docChanged) && !n.doc.eq(r.doc), a = t.some((e) => e.getMeta("preventAutolink"));
			if (!i || a) return;
			let { tr: o } = r, s = kf(n.doc, [...t]);
			if (!t.some(cd)) {
				let t = [];
				s.steps.forEach((e, n) => {
					if (!(e instanceof Kr) || !e.slice.size) return;
					let r = s.mapping.slice(n + 1), i = r.map(e.from, 1), a = r.map(e.from + e.slice.size, -1);
					i < a && t.push({
						from: i,
						to: a
					});
				}), t.sort((e, t) => t.to - e.to), t.forEach((t) => lS(o, t, e.type));
			}
			if (fp(s).forEach(({ newRange: t }) => {
				let n = jf(r.doc, t, (e) => e.isTextblock), i, a;
				if (n.length > 1) i = n[0], a = r.doc.textBetween(i.pos, i.pos + i.node.nodeSize, void 0, " ");
				else if (n.length) {
					let e = r.doc.textBetween(t.from, t.to, " ", " ");
					if (!oS.test(e)) return;
					i = n[0], a = r.doc.textBetween(i.pos, t.to, void 0, " ");
				}
				if (i && a) {
					let t = a.split(aS).filter(Boolean);
					if (t.length <= 0) return !1;
					let n = t[t.length - 1], s = i.pos + a.lastIndexOf(n);
					if (!n) return !1;
					let c = nS(n).map((t) => t.toObject(e.defaultProtocol));
					if (!uS(c)) return !1;
					c.filter((e) => e.isLink).map((e) => ({
						...e,
						from: s + e.start + 1,
						to: s + e.end + 1
					})).filter((e) => !r.schema.marks.code || !r.doc.rangeHasMark(e.from, e.to, r.schema.marks.code)).filter((t) => e.validate(t.value)).filter((t) => e.shouldAutoLink(t.value)).forEach((t) => {
						pp(t.from, t.to, r.doc).some((t) => t.mark.type === e.type) || o.addMark(t.from, t.to, e.type.create({ href: t.href }));
					});
				}
			}), o.steps.length) return o;
		}
	});
}
function fS(e) {
	return new z({
		key: new B("handleClickLink"),
		props: { handleClick: (t, n, r) => {
			if (r.button !== 0 || !t.editable) return !1;
			let i = null;
			if (r.target instanceof HTMLAnchorElement) i = r.target;
			else {
				let t = r.target;
				if (!t) return !1;
				let n = e.editor.view.dom;
				i = t.closest("a"), i && !n.contains(i) && (i = null);
			}
			if (!i) return !1;
			let a = !1;
			if (e.enableClickSelection && (a = e.editor.commands.extendMarkRange(e.type.name)), e.openOnClick) {
				let n = lp(t.state, e.type.name), r = i.href ?? n.href, o = i.target ?? n.target;
				r && (window.open(r, o), a = !0);
			}
			return a;
		} }
	});
}
var pS = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/, mS = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;
function hS(e, t) {
	let n = 0;
	for (let r = t - 1; r >= 0 && e[r] === "\\"; --r) n += 1;
	return n % 2 == 1;
}
function gS(e, t) {
	let n = 0, r = 0;
	for (; r < t;) {
		if (e[r] !== "`" || n === 0 && hS(e, r)) {
			r += 1;
			continue;
		}
		let i = 0;
		for (; r < t && e[r] === "`";) i += 1, r += 1;
		n === 0 ? n = i : i === n && (n = 0);
	}
	return n > 0;
}
function _S(e, t, n) {
	let [, r, i] = t;
	return (t.index ? e[t.index - 1] : void 0) === "!" || hS(e, t.index ?? 0) || gS(e, t.index ?? 0) ? !1 : !!r.trim() && n(i);
}
function vS(e) {
	let [t, n, r, , i, a, o] = e, s = i ?? a ?? o;
	return {
		index: e.index ?? 0,
		text: t,
		replaceWith: n,
		data: {
			href: r,
			title: s || null,
			markdown: !0
		}
	};
}
function yS(e, t) {
	return e.index < t.index + t.text.length && t.index < e.index + e.text.length;
}
function bS(e) {
	return {
		href: e.data?.href,
		title: e.data?.title ?? null
	};
}
function xS(e) {
	let t = kh({
		find: (t) => {
			let n = pS.exec(t);
			return !n || !_S(t, n, e.isAllowedHref) ? null : vS(n);
		},
		type: e.type,
		getAttributes: bS
	});
	return new Zm({
		find: t.find,
		handler: (e) => {
			let n = t.handler(e);
			return n !== null && e.state.tr.steps.length && e.state.tr.setMeta("preventAutolink", !0), n;
		}
	});
}
function SS(e) {
	let t = Ih({
		find: (t) => {
			let n = [];
			for (let r of t.matchAll(mS)) _S(t, r, e.isAllowedHref) && n.push(vS(r));
			let r = (e.findPlainUrls?.call(e, t) ?? []).filter((e) => !n.some((t) => yS(t, e)));
			return [...n, ...r];
		},
		type: e.type,
		getAttributes: bS
	});
	return new oh({
		find: t.find,
		handler: (e) => {
			let n = t.handler(e);
			return n !== null && e.state.tr.steps.length && e.match.data?.markdown && e.state.tr.setMeta("preventAutolink", !0), n;
		}
	});
}
function CS(e) {
	return new z({
		key: new B("handlePasteLink"),
		props: { handlePaste: (t, n, r) => {
			let { shouldAutoLink: i } = e, { state: a } = t, { selection: o } = a, { empty: s } = o;
			if (s) return !1;
			let c = "";
			r.content.forEach((e) => {
				c += e.textContent;
			});
			let l = rS(c, { defaultProtocol: e.defaultProtocol }).find((e) => e.isLink && e.value === c);
			return !c || !l || i !== void 0 && !i(l.value) ? !1 : e.editor.commands.setMark(e.type, { href: l.href });
		} }
	});
}
function wS(e, t) {
	let n = [
		"http",
		"https",
		"ftp",
		"ftps",
		"mailto",
		"tel",
		"callto",
		"sms",
		"cid",
		"xmpp"
	];
	return t && t.forEach((e) => {
		let t = typeof e == "string" ? e : e.scheme;
		t && n.push(t);
	}), !e || e.replace(cS, "").match(RegExp(`^(?:(?:${n.map((e) => e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`, "i"));
}
var TS = ah.create({
	name: "link",
	priority: 1e3,
	keepOnSplit: !1,
	exitable: !0,
	onCreate() {
		this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((e) => {
			typeof e == "string" ? eS(e) : eS(e.scheme, e.optionalSlashes);
		});
	},
	onDestroy() {
		$x();
	},
	inclusive() {
		return this.options.autolink;
	},
	addOptions() {
		return {
			openOnClick: !0,
			enableClickSelection: !1,
			linkOnPaste: !0,
			markdownLinks: !1,
			autolink: !0,
			protocols: [],
			defaultProtocol: "http",
			HTMLAttributes: {
				target: "_blank",
				rel: "noopener noreferrer nofollow",
				class: null
			},
			isAllowedUri: (e, t) => !!wS(e, t.protocols),
			validate: (e) => !!e,
			shouldAutoLink: (e) => {
				let t = /^[a-z][a-z0-9+.-]*:\/\//i.test(e), n = /^[a-z][a-z0-9+.-]*:/i.test(e);
				if (t || n && !e.includes("@")) return !0;
				let r = (e.includes("@") ? e.split("@").pop() : e).split(/[/?#:]/)[0];
				return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(r) || !/\./.test(r));
			}
		};
	},
	addAttributes() {
		return {
			href: {
				default: null,
				parseHTML(e) {
					return e.getAttribute("href");
				}
			},
			target: { default: this.options.HTMLAttributes.target ?? null },
			rel: { default: this.options.HTMLAttributes.rel ?? null },
			class: { default: this.options.HTMLAttributes.class ?? null },
			title: { default: null }
		};
	},
	parseHTML() {
		return [{
			tag: "a[href]",
			getAttrs: (e) => {
				let t = e.getAttribute("href");
				return !t || !this.options.isAllowedUri(t, {
					defaultValidate: (e) => !!wS(e, this.options.protocols),
					protocols: this.options.protocols,
					defaultProtocol: this.options.defaultProtocol
				}) ? !1 : null;
			}
		}];
	},
	renderHTML({ HTMLAttributes: e }) {
		return this.options.isAllowedUri(e.href, {
			defaultValidate: (e) => !!wS(e, this.options.protocols),
			protocols: this.options.protocols,
			defaultProtocol: this.options.defaultProtocol
		}) ? [
			"a",
			q(this.options.HTMLAttributes, e),
			0
		] : [
			"a",
			q(this.options.HTMLAttributes, {
				...e,
				href: ""
			}),
			0
		];
	},
	markdownTokenName: "link",
	parseMarkdown: (e, t) => t.applyMark("link", t.parseInline(e.tokens || []), {
		href: e.href,
		title: e.title || null
	}),
	renderMarkdown: (e, t) => {
		let n = e.attrs?.href ?? "", r = e.attrs?.title ?? "", i = t.renderChildren(e);
		return r ? `[${i}](${n} "${r}")` : `[${i}](${n})`;
	},
	addCommands() {
		return {
			setLink: (e) => ({ chain: t }) => {
				let { href: n } = e;
				return this.options.isAllowedUri(n, {
					defaultValidate: (e) => !!wS(e, this.options.protocols),
					protocols: this.options.protocols,
					defaultProtocol: this.options.defaultProtocol
				}) ? t().setMark(this.name, e).setMeta("preventAutolink", !0).run() : !1;
			},
			toggleLink: (e) => ({ chain: t }) => {
				let { href: n } = e || {};
				return n && !this.options.isAllowedUri(n, {
					defaultValidate: (e) => !!wS(e, this.options.protocols),
					protocols: this.options.protocols,
					defaultProtocol: this.options.defaultProtocol
				}) ? !1 : t().toggleMark(this.name, e, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run();
			},
			unsetLink: () => ({ chain: e }) => e().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
		};
	},
	addInputRules() {
		return this.options.markdownLinks ? [xS({
			type: this.type,
			isAllowedHref: (e) => this.options.isAllowedUri(e, {
				defaultValidate: (e) => !!wS(e, this.options.protocols),
				protocols: this.options.protocols,
				defaultProtocol: this.options.defaultProtocol
			})
		})] : [];
	},
	addPasteRules() {
		let e = (e) => {
			let t = [];
			if (e) {
				let { protocols: n, defaultProtocol: r } = this.options;
				rS(e).filter((e) => e.isLink && this.options.isAllowedUri(e.value, {
					defaultValidate: (e) => !!wS(e, n),
					protocols: n,
					defaultProtocol: r
				})).forEach((e) => {
					this.options.shouldAutoLink(e.value) && t.push({
						text: e.value,
						data: { href: e.href },
						index: e.start
					});
				});
			}
			return t;
		};
		return this.options.markdownLinks ? [SS({
			type: this.type,
			isAllowedHref: (e) => this.options.isAllowedUri(e, {
				defaultValidate: (e) => !!wS(e, this.options.protocols),
				protocols: this.options.protocols,
				defaultProtocol: this.options.defaultProtocol
			}),
			findPlainUrls: e
		})] : [Ih({
			find: e,
			type: this.type,
			getAttributes: (e) => ({ href: e.data?.href })
		})];
	},
	addProseMirrorPlugins() {
		let e = [], { protocols: t, defaultProtocol: n } = this.options;
		return this.options.autolink && e.push(dS({
			type: this.type,
			defaultProtocol: this.options.defaultProtocol,
			validate: (e) => this.options.isAllowedUri(e, {
				defaultValidate: (e) => !!wS(e, t),
				protocols: t,
				defaultProtocol: n
			}),
			shouldAutoLink: this.options.shouldAutoLink
		})), e.push(fS({
			type: this.type,
			editor: this.editor,
			openOnClick: this.options.openOnClick === "whenNotEditable" || this.options.openOnClick,
			enableClickSelection: this.options.enableClickSelection
		})), this.options.linkOnPaste && e.push(CS({
			editor: this.editor,
			defaultProtocol: this.options.defaultProtocol,
			type: this.type,
			shouldAutoLink: this.options.shouldAutoLink
		})), e;
	}
}), ES = TS, DS = "listItem", OS = "textStyle", kS = /^\s*([-+*])\s$/, AS = Y.create({
	name: "bulletList",
	addOptions() {
		return {
			itemTypeName: "listItem",
			HTMLAttributes: {},
			keepMarks: !1,
			keepAttributes: !1
		};
	},
	group: "block list",
	content() {
		return `${this.options.itemTypeName}+`;
	},
	parseHTML() {
		return [{ tag: "ul" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"ul",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	markdownTokenName: "list",
	parseMarkdown: (e, t) => e.type !== "list" || e.ordered ? [] : {
		type: "bulletList",
		content: e.items ? t.parseChildren(e.items) : []
	},
	renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, "\n") : "",
	markdownOptions: { indentsContent: !0 },
	addCommands() {
		return { toggleBulletList: () => ({ commands: e, chain: t }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(DS, this.editor.getAttributes(OS)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
	},
	addKeyboardShortcuts() {
		return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
	},
	addInputRules() {
		let e = Mh({
			find: kS,
			type: this.type
		});
		return (this.options.keepMarks || this.options.keepAttributes) && (e = Mh({
			find: kS,
			type: this.type,
			keepMarks: this.options.keepMarks,
			keepAttributes: this.options.keepAttributes,
			getAttributes: () => this.editor.getAttributes(OS),
			editor: this.editor
		})), [e];
	}
}), jS = (e, t, n) => {
	let { selection: r } = e;
	if (!r.empty) return null;
	let { $from: i } = r;
	if (!i.parent.isTextblock || i.parentOffset !== i.parent.content.size) return null;
	let a = -1;
	for (let e = i.depth; e > 0; --e) if (i.node(e).type.name === t) {
		a = e;
		break;
	}
	if (a < 0) return null;
	let o = i.node(a), s = i.index(a);
	if (s + 1 >= o.childCount) return null;
	let c = o.child(s + 1);
	if (!n.includes(c.type.name)) return null;
	let l = e.schema.nodes[t], u = !1;
	if (c.forEach((e) => {
		e.type === l && e.childCount > 1 && (u = !0);
	}), !u) return null;
	let d = e.doc.resolve(i.after()).nodeAfter;
	if (!d || !n.includes(d.type.name)) return null;
	let f = [];
	return d.forEach((e) => {
		f.push(e);
	}), f.length === 0 ? null : {
		listItemDepth: a,
		nestedList: d,
		nestedListPos: i.after(),
		insertPos: i.after(a),
		items: f
	};
}, MS = (e, t, n, r) => {
	let i = jS(e, n, r);
	if (!i) return !1;
	let { selection: a } = e, { nestedList: o, nestedListPos: s, insertPos: c, items: l } = i, u = e.tr;
	u.delete(s, s + o.nodeSize);
	let d = u.mapping.map(c);
	return u.insert(d, M.from(l)), u.setSelection(a.map(u.doc, u.mapping)), t && t(u), !0;
}, NS = (e, t, n) => MS(e.state, e.view.dispatch, t, n), PS = (e, t) => J.create({
	name: `${e}BranchingDeleteKeymap`,
	priority: 101,
	addKeyboardShortcuts() {
		let n = () => NS(this.editor, e, t);
		return {
			Delete: n,
			"Mod-Delete": n
		};
	}
}), FS = [
	[1e3, "m"],
	[900, "cm"],
	[500, "d"],
	[400, "cd"],
	[100, "c"],
	[90, "xc"],
	[50, "l"],
	[40, "xl"],
	[10, "x"],
	[9, "ix"],
	[5, "v"],
	[4, "iv"],
	[1, "i"]
], IS = "abcdefghijklmnopqrstuvwxyz", LS = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;
function RS(e) {
	let t = e, n = "";
	for (let [e, r] of FS) for (; t >= e;) n += r, t -= e;
	return n;
}
function zS(e) {
	return RS(e).toUpperCase();
}
function BS(e) {
	let t = e.toLowerCase(), n = 0, r = 0;
	for (; n < t.length;) {
		let e = !1;
		for (let [i, a] of FS) if (t.startsWith(a, n)) {
			r += i, n += a.length, e = !0;
			break;
		}
		if (!e) return 0;
	}
	return r;
}
function VS(e) {
	if (!/^[ivxlcdmIVXLCDM]+$/.test(e)) return !1;
	let t = BS(e);
	return t <= 0 ? !1 : (e === e.toLowerCase() ? RS(t) : zS(t)) === e;
}
function HS(e) {
	let t = e.toLowerCase();
	if (t.length === 1) return t.charCodeAt(0) - 97 + 1;
	if (t.length === 2) {
		let e = t.charCodeAt(0) - 97, n = t.charCodeAt(1) - 97;
		return (e + 1) * 26 + n + 1;
	}
	return 0;
}
function US(e) {
	if (e <= 26) return IS[e - 1];
	let t = Math.floor((e - 1) / 26) - 1, n = (e - 1) % 26;
	return t < 0 ? IS[n] : IS[t] + IS[n];
}
function WS(e) {
	if (e && !/^\d+$/.test(e)) {
		if (VS(e)) return e === e.toLowerCase() ? "i" : "I";
		if (/^[a-z]{1,2}$/.test(e)) return "a";
		if (/^[A-Z]{1,2}$/.test(e)) return "A";
	}
}
function GS(e) {
	if (/^\d+$/.test(e)) return parseInt(e, 10);
	let t = WS(e);
	if (t === "i" || t === "I") return BS(e);
	if (t === "a" || t === "A") {
		let t = HS(e);
		return t > 0 ? t : 1;
	}
	let n = parseInt(e, 10);
	return Number.isNaN(n) ? 1 : n;
}
function KS(e, t) {
	if (e === "numeric") return String(t);
	switch (e) {
		case "a": return US(t);
		case "A": return US(t).toUpperCase();
		case "i": return RS(t);
		case "I": return zS(t);
		default: return String(t);
	}
}
function qS(e) {
	if (e.length === 0) return !1;
	let t = WS(e[0]) ?? "numeric", n = GS(e[0]);
	if (n < 1) return !1;
	for (let r = 0; r < e.length; r++) {
		let i = KS(t, n + r);
		if (e[r] !== i) return !1;
	}
	return !0;
}
function JS(e) {
	return {
		type: WS(e),
		start: GS(e)
	};
}
function YS(e) {
	let { type: t, start: n } = JS(e), r = {};
	return t && (r.type = t), n !== 1 && (r.start = n), r;
}
function XS(e, t, n = ". ") {
	let r = t + 1;
	if (!e || e === "1") return `${r}${n}`;
	switch (e) {
		case "a": return `${US(r)}${n}`;
		case "A": return `${US(r).toUpperCase()}${n}`;
		case "i": return `${RS(r)}${n}`;
		case "I": return `${zS(r)}${n}`;
		default: return `${r}${n}`;
	}
}
function ZS(e) {
	let t = e.tokens?.[0];
	return !!(e.text && e.tokens?.length === 1 && t?.type === "list" && t.ordered && t.raw === e.text);
}
function QS(e, t) {
	return t.tokenizeInline ? t.parseInline(t.tokenizeInline(e)) : t.parseInline([{
		type: "text",
		raw: e,
		text: e
	}]);
}
var $S = Y.create({
	name: "listItem",
	addOptions() {
		return {
			HTMLAttributes: {},
			bulletListTypeName: "bulletList",
			orderedListTypeName: "orderedList"
		};
	},
	content: "paragraph block*",
	defining: !0,
	parseHTML() {
		return [{ tag: "li" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"li",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	markdownTokenName: "list_item",
	parseMarkdown: (e, t) => {
		if (e.type !== "list_item") return [];
		let n = t.parseBlockChildren ?? t.parseChildren, r = [];
		if (e.tokens && e.tokens.length > 0) {
			if (ZS(e)) return {
				type: "listItem",
				content: [{
					type: "paragraph",
					content: QS(e.text || "", t)
				}]
			};
			if (e.tokens.some((e) => e.type === "paragraph")) r = n(e.tokens);
			else {
				let i = e.tokens[0];
				if (i && i.type === "text" && i.tokens && i.tokens.length > 0) {
					if (r = [{
						type: "paragraph",
						content: t.parseInline(i.tokens)
					}], e.tokens.length > 1) {
						let t = n(e.tokens.slice(1));
						r.push(...t);
					}
				} else r = n(e.tokens);
			}
		}
		return r.length === 0 && (r = [{
			type: "paragraph",
			content: []
		}]), {
			type: "listItem",
			content: r
		};
	},
	renderMarkdown: (e, t, n) => Jm(e, t, (e) => {
		if (e.parentType === "bulletList") return "- ";
		if (e.parentType === "orderedList") {
			var t, n;
			let r = ((t = e.meta) == null || (t = t.parentAttrs) == null ? void 0 : t.start) || 1;
			return XS((n = e.meta) == null || (n = n.parentAttrs) == null ? void 0 : n.type, r - 1 + (e.index || 0), ". ");
		}
		return "- ";
	}, n, { alignNestedToPrefix: n?.parentType === "orderedList" }),
	addExtensions() {
		return [PS(this.name, [this.options.bulletListTypeName, this.options.orderedListTypeName])];
	},
	addKeyboardShortcuts() {
		return {
			Enter: () => this.editor.commands.splitListItem(this.name),
			Tab: () => this.editor.commands.sinkListItem(this.name),
			"Shift-Tab": () => this.editor.commands.liftListItem(this.name)
		};
	}
}), eC = (e, t) => {
	let { $from: n } = t.selection, r = W(e, t.schema), i = null, a = n.depth, o = n.pos, s = null;
	for (; a > 0 && s === null;) i = n.node(a), i.type === r ? s = a : (--a, --o);
	return s === null ? null : {
		$pos: t.doc.resolve(o),
		depth: s
	};
}, tC = (e, t) => {
	let n = eC(e, t);
	if (!n) return !1;
	let [, r] = mp(t, e, n.$pos.pos + 4);
	return r;
}, nC = (e, t, n) => {
	let { $anchor: r } = e.selection, i = Math.max(0, r.pos - 2), a = e.doc.resolve(i).node();
	return !(!a || !n.includes(a.type.name));
}, rC = (e, t, n) => {
	if (e.commands.undoInputRule()) return !0;
	if (e.state.selection.from !== e.state.selection.to) return !1;
	if (!df(e.state, t) && nC(e.state, t, n)) {
		let { $anchor: n } = e.state.selection, r = e.state.doc.resolve(n.before() - 1), i = [];
		r.node().descendants((e, n) => {
			e.type.name === t && i.push({
				node: e,
				pos: n
			});
		});
		let a = i.at(-1);
		if (!a) return !1;
		let o = e.state.doc.resolve(r.start() + a.pos + 1);
		return e.chain().cut({
			from: n.start() - 1,
			to: n.end() + 1
		}, o.end()).joinForward().run();
	}
	if (!df(e.state, t) || !Sp(e.state)) return !1;
	let { $from: r } = e.state.selection, i = r.depth - 1;
	return r.node(i).type !== e.schema.nodes[t] || r.index(i) !== 0 ? !1 : e.chain().liftListItem(t).run();
}, iC = (e, t) => {
	let n = tC(e, t), r = eC(e, t);
	return !r || !n ? !1 : n > r.depth;
}, aC = (e, t) => {
	let n = tC(e, t), r = eC(e, t);
	return !r || !n ? !1 : n < r.depth;
}, oC = (e, t) => {
	if (!df(e.state, t) || !xp(e.state, t)) return !1;
	let { selection: n } = e.state, { $from: r, $to: i } = n;
	return !n.empty && r.sameParent(i) ? !1 : iC(t, e.state) ? e.chain().focus(e.state.selection.from + 4).lift(t).joinBackward().run() : aC(t, e.state) ? e.chain().joinForward().joinBackward().run() : e.commands.joinItemForward();
}, sC = (e, t, n) => {
	let { state: r } = e, { selection: i } = r;
	if (!i.empty) return !1;
	let { $from: a } = i;
	if (a.parentOffset !== 0 || !a.parent.isTextblock || df(r, t)) return !1;
	let o = hp(a);
	if (!o || !n.includes(o.type.name)) return !1;
	let s = o.lastChild;
	if (!s || s.type.name !== t) return !1;
	let c = a.parent;
	if (!s.canReplace(s.childCount, s.childCount, M.from(c))) return !1;
	let l = a.before(), u = a.after(), d = l - 2;
	return e.commands.command(({ tr: e, dispatch: t }) => (t && (e.delete(l, u).insert(d, M.from(c)), e.setSelection(L.create(e.doc, d + 1)), e.scrollIntoView()), !0));
}, cC = J.create({
	name: "listKeymap",
	addOptions() {
		return { listTypes: [{
			itemName: "listItem",
			wrapperNames: ["bulletList", "orderedList"]
		}, {
			itemName: "taskItem",
			wrapperNames: ["taskList"]
		}] };
	},
	addKeyboardShortcuts() {
		return {
			Delete: ({ editor: e }) => {
				let t = !1;
				return this.options.listTypes.forEach(({ itemName: n }) => {
					e.state.schema.nodes[n] !== void 0 && oC(e, n) && (t = !0);
				}), t;
			},
			"Mod-Delete": ({ editor: e }) => {
				let t = !1;
				return this.options.listTypes.forEach(({ itemName: n }) => {
					e.state.schema.nodes[n] !== void 0 && oC(e, n) && (t = !0);
				}), t;
			},
			Backspace: ({ editor: e }) => {
				let t = !1;
				return this.options.listTypes.forEach(({ itemName: n, wrapperNames: r }) => {
					e.state.schema.nodes[n] !== void 0 && rC(e, n, r) && (t = !0);
				}), t;
			},
			"Mod-Backspace": ({ editor: e }) => {
				let t = !1;
				return this.options.listTypes.forEach(({ itemName: n, wrapperNames: r }) => {
					e.state.schema.nodes[n] !== void 0 && rC(e, n, r) && (t = !0);
				}), t;
			},
			Tab: ({ editor: e }) => {
				for (let { itemName: t, wrapperNames: n } of this.options.listTypes) if (e.state.schema.nodes[t] !== void 0 && sC(e, t, n)) return !0;
				return !1;
			}
		};
	}
}), lC = RegExp(`^(\\s*)(${LS})([.)])\\s+(.*)$`), uC = /^\s/, dC = {
	heading: /^#{1,6}(?:\s|$)/,
	bulletItem: /^[-+*]\s+/,
	codeFence: /^(?:```|~~~)/,
	blockMath: /^\$\$/,
	thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/
};
function fC(e) {
	return lC.test(e.trimStart());
}
function pC(e) {
	let t = e.trimStart();
	return dC.bulletItem.test(t) || fC(t) || dC.heading.test(t) || dC.thematicBreak.test(t) && !t.startsWith("-") || /^>\s?/.test(t) || dC.codeFence.test(t) || dC.blockMath.test(t);
}
function mC(e) {
	return Object.values(dC).some((t) => t.test(e));
}
function hC(e) {
	let t = [], n = [], r = !1;
	return e.forEach((e) => {
		r ? n.push(e) : e.trim() === "" || t.length > 0 && pC(e) ? (r = !0, n.push(e)) : t.push(e);
	}), {
		paragraphLines: t,
		blockLines: n
	};
}
function gC(e) {
	let t = [], n = 0, r = 0;
	for (; n < e.length;) {
		let i = e[n], a = i.match(lC);
		if (!a) break;
		let [, o, s, c, l] = a, u = o.length, d = parseInt(s, 10), f = isNaN(d) ? WS(s) : void 0, p = isNaN(d) ? GS(s) : d, m = [l], h = n + 1, g = [i], _ = !1;
		for (; h < e.length;) {
			let t = e[h];
			if (t.match(lC)) break;
			if (t.trim() === "") g.push(t), m.push(""), _ = !0, h += 1;
			else if (t.match(uC)) {
				let e = t.length - t.trimStart().length, n = u + s.length + 1;
				g.push(t), m.push(t.slice(Math.min(e, n))), h += 1;
			} else {
				if (_ || mC(t)) break;
				g.push(t), m.push(t), h += 1;
			}
		}
		t.push({
			indent: u,
			number: p,
			type: f,
			content: m.join("\n").trim(),
			contentLines: m,
			raw: g.join("\n")
		}), r = h, n = h;
	}
	return [t, r];
}
var _C = RegExp(`^(${LS})([.)])\\s+(.+)$`);
function vC(e) {
	let t = e.split("\n").filter((e) => e.trim().length > 0);
	if (t.length === 0) return null;
	let n = [];
	for (let e of t) {
		let t = e.trim().match(_C);
		if (!t) return null;
		n.push({
			marker: t[1],
			content: t[3]
		});
	}
	return qS(n.map((e) => e.marker)) ? {
		type: "orderedList",
		attrs: YS(n[0].marker),
		content: n.map((e) => ({
			type: "listItem",
			content: [{
				type: "paragraph",
				content: [{
					type: "text",
					text: e.content
				}]
			}]
		}))
	} : null;
}
function yC(e, t, n) {
	let r = [], i = 0;
	for (; i < e.length;) {
		let a = e[i];
		if (a.indent === t) {
			let { paragraphLines: o, blockLines: s } = hC(a.contentLines), c = o.join("\n").trim(), l = [];
			c && l.push({
				type: "paragraph",
				raw: c,
				tokens: n.inlineTokens(c)
			});
			let u = s.join("\n").trim();
			if (u) {
				let e = n.blockTokens(u);
				l.push(...e);
			}
			let d = i + 1, f = [];
			for (; d < e.length && e[d].indent > t;) f.push(e[d]), d += 1;
			if (f.length > 0) {
				let e = yC(f, Math.min(...f.map((e) => e.indent)), n);
				l.push({
					type: "list",
					ordered: !0,
					start: f[0].number,
					typeMarker: f[0].type,
					items: e,
					raw: f.map((e) => e.raw).join("\n")
				});
			}
			r.push({
				type: "list_item",
				raw: a.raw,
				tokens: l
			}), i = d;
		} else i += 1;
	}
	return r;
}
function bC(e, t) {
	return e.map((e) => {
		if (e.type !== "list_item") return t.parseChildren([e])[0];
		let n = [];
		return e.tokens && e.tokens.length > 0 && e.tokens.forEach((e) => {
			if (e.type === "paragraph" || e.type === "list" || e.type === "blockquote" || e.type === "code") n.push(...t.parseChildren([e]));
			else if (e.type === "text" && e.tokens) {
				let r = t.parseChildren([e]);
				n.push({
					type: "paragraph",
					content: r
				});
			} else {
				let r = t.parseChildren([e]);
				r.length > 0 && n.push(...r);
			}
		}), {
			type: "listItem",
			content: n
		};
	});
}
var xC = 64;
function SC(e, t) {
	let n = [], r = 0;
	for (; n.length < t;) {
		let t = e.indexOf("\n", r);
		if (t === -1) return n.push(e.slice(r)), n;
		n.push(e.slice(r, t)), r = t + 1;
	}
	return n;
}
function CC(e) {
	let t = e.indexOf("\n"), n = t === -1 ? e : e.slice(0, t);
	if (!lC.test(n)) return [
		[],
		0,
		[]
	];
	let r = xC, i = SC(e, r), a = gC(i);
	for (; a[1] === i.length && i.length === r;) r *= 2, i = SC(e, r), a = gC(i);
	return [
		a[0],
		a[1],
		i
	];
}
var wC = "listItem", TC = "textStyle", EC = /^(\d+)\.\s$/;
function DC(e) {
	let t = e.match(/list-style-type\s*:\s*([^;]+)/i);
	if (!t) return null;
	switch (t[1].trim().toLowerCase()) {
		case "upper-roman": return "I";
		case "lower-roman": return "i";
		case "upper-alpha":
		case "upper-latin": return "A";
		case "lower-alpha":
		case "lower-latin": return "a";
		default: return null;
	}
}
var OC = Y.create({
	name: "orderedList",
	addOptions() {
		return {
			itemTypeName: "listItem",
			HTMLAttributes: {},
			keepMarks: !1,
			keepAttributes: !1
		};
	},
	group: "block list",
	content() {
		return `${this.options.itemTypeName}+`;
	},
	addAttributes() {
		return {
			start: {
				default: 1,
				parseHTML: (e) => e.hasAttribute("start") ? parseInt(e.getAttribute("start") || "", 10) : 1
			},
			type: {
				default: null,
				parseHTML: (e) => {
					let t = e.getAttribute("type");
					if (t) return t;
					let n = e.getAttribute("style");
					if (n) {
						let e = DC(n);
						if (e) return e;
					}
					let r = e.querySelector("li");
					if (r) {
						let e = r.getAttribute("style");
						if (e) {
							let t = DC(e);
							if (t) return t;
						}
					}
					return null;
				}
			}
		};
	},
	parseHTML() {
		return [{ tag: "ol" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		let { start: t, type: n, ...r } = e, i = q(this.options.HTMLAttributes, r);
		return t !== 1 && (i.start = t), n && n !== "1" && (i.type = n), [
			"ol",
			i,
			0
		];
	},
	markdownTokenName: "list",
	parseMarkdown: (e, t) => {
		if (e.type !== "list" || !e.ordered) return [];
		let n = e.start || 1, r = e.typeMarker, i = e.items ? bC(e.items, t) : [], a = {};
		return n !== 1 && (a.start = n), r && (a.type = r), Object.keys(a).length > 0 ? {
			type: "orderedList",
			attrs: a,
			content: i
		} : {
			type: "orderedList",
			content: i
		};
	},
	renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, "\n") : "",
	markdownTokenizer: {
		name: "orderedList",
		level: "block",
		start: () => -1,
		tokenize: (e, t, n) => {
			let [r, i, a] = CC(e);
			if (r.length === 0) return;
			let o = yC(r, r[0].indent, n);
			if (o.length !== 0) return {
				type: "list",
				ordered: !0,
				start: r[0]?.number || 1,
				typeMarker: r[0]?.type,
				items: o,
				raw: a.slice(0, i).join("\n")
			};
		}
	},
	markdownOptions: { indentsContent: !0 },
	addCommands() {
		return { toggleOrderedList: () => ({ commands: e, chain: t }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(wC, this.editor.getAttributes(TC)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
	},
	addKeyboardShortcuts() {
		return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
	},
	addProseMirrorPlugins() {
		return [new z({ props: { handlePaste: (e, t) => {
			if ((t.clipboardData?.getData("text/html"))?.trim()) return !1;
			let n = t.clipboardData?.getData("text/plain");
			if (!n) return !1;
			let r = vC(n);
			if (!r) return !1;
			try {
				let t = e.state.schema.nodeFromJSON(r), n = e.state.tr.replaceSelectionWith(t);
				return e.dispatch(n), !0;
			} catch {
				return !1;
			}
		} } })];
	},
	addInputRules() {
		let e = (e, t) => (!t.attrs.type || t.attrs.type === "1") && t.childCount + t.attrs.start === +e[1], t = Mh({
			find: EC,
			type: this.type,
			getAttributes: (e) => ({ start: +e[1] }),
			joinPredicate: e
		});
		return (this.options.keepMarks || this.options.keepAttributes) && (t = Mh({
			find: EC,
			type: this.type,
			keepMarks: this.options.keepMarks,
			keepAttributes: this.options.keepAttributes,
			getAttributes: (e) => ({
				start: +e[1],
				...this.editor.getAttributes(TC)
			}),
			joinPredicate: e,
			editor: this.editor
		})), [t];
	}
}), kC = /^\s*(\[([( |x])?\])\s$/, AC = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0", jC = (e, t, n) => {
	var r;
	return (n == null || (r = n.checkboxLabel) == null ? void 0 : r.call(n, e, t)) || `Task item checkbox for ${e.textContent || "empty task item"}`;
}, MC = Y.create({
	name: "taskItem",
	addOptions() {
		return {
			nested: !1,
			HTMLAttributes: {},
			taskListTypeName: "taskList",
			a11y: void 0
		};
	},
	content() {
		return this.options.nested ? "paragraph block*" : "paragraph+";
	},
	defining: !0,
	addAttributes() {
		return { checked: {
			default: !1,
			keepOnSplit: !1,
			parseHTML: (e) => {
				let t = e.getAttribute("data-checked");
				return t === "" || t === "true";
			},
			renderHTML: (e) => ({ "data-checked": e.checked })
		} };
	},
	parseHTML() {
		return [{
			tag: `li[data-type="${this.name}"]`,
			priority: 51,
			contentElement: (e) => e.querySelector("div") ?? e
		}];
	},
	renderHTML({ node: e, HTMLAttributes: t }) {
		return [
			"li",
			q(this.options.HTMLAttributes, t, { "data-type": this.name }),
			[
				"label",
				["input", {
					type: "checkbox",
					checked: e.attrs.checked ? "checked" : null
				}],
				["span"]
			],
			["div", 0]
		];
	},
	parseMarkdown: (e, t) => {
		let n = [];
		if (e.tokens && e.tokens.length > 0 ? n.push(t.createNode("paragraph", {}, t.parseInline(e.tokens))) : e.text ? n.push(t.createNode("paragraph", {}, [t.createNode("text", { text: e.text })])) : n.push(t.createNode("paragraph", {}, [])), e.nestedTokens && e.nestedTokens.length > 0) {
			let r = t.parseChildren(e.nestedTokens);
			n.push(...r);
		}
		return t.createNode("taskItem", { checked: e.checked || !1 }, n);
	},
	renderMarkdown: (e, t) => Jm(e, t, `- [${e.attrs?.checked ? "x" : " "}] `),
	addExtensions() {
		return this.options.nested ? [PS(this.name, [this.options.taskListTypeName])] : [];
	},
	addKeyboardShortcuts() {
		let e = {
			Enter: () => this.editor.commands.splitListItem(this.name),
			"Shift-Tab": () => this.editor.commands.liftListItem(this.name)
		};
		return this.options.nested ? {
			...e,
			Tab: () => this.editor.commands.sinkListItem(this.name)
		} : e;
	},
	addNodeView() {
		return ({ node: e, HTMLAttributes: t, getPos: n, editor: r }) => {
			let i = document.createElement("li"), a = document.createElement("label"), o = document.createElement("span"), s = document.createElement("input"), c = document.createElement("div");
			o.style.cssText = AC;
			let l = (e) => {
				let t = jC(e, e.attrs.checked, this.options.a11y);
				s.setAttribute("aria-label", t), o.textContent = t;
			};
			l(e), a.contentEditable = "false", s.type = "checkbox", s.addEventListener("mousedown", (e) => e.preventDefault()), s.addEventListener("change", (t) => {
				if (!r.isEditable && !this.options.onReadOnlyChecked) {
					s.checked = !s.checked;
					return;
				}
				let { checked: i } = t.target;
				r.isEditable && typeof n == "function" && r.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: e }) => {
					let t = n();
					if (typeof t != "number") return !1;
					let r = e.doc.nodeAt(t);
					return e.setNodeMarkup(t, void 0, {
						...r?.attrs,
						checked: i
					}), !0;
				}).run(), !r.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(e, i) || (s.checked = !s.checked));
			}), Object.entries(this.options.HTMLAttributes).forEach(([e, t]) => {
				i.setAttribute(e, t);
			}), i.dataset.checked = e.attrs.checked, s.checked = e.attrs.checked, a.append(s, o), i.append(a, c), Object.entries(t).forEach(([e, t]) => {
				i.setAttribute(e, t);
			});
			let u = new Set(Object.keys(t));
			return {
				dom: i,
				contentDOM: c,
				update: (e) => {
					if (e.type !== this.type) return !1;
					i.dataset.checked = e.attrs.checked, s.checked = e.attrs.checked, l(e);
					let t = r.extensionManager.attributes, n = Xf(e, t), a = new Set(Object.keys(n)), o = this.options.HTMLAttributes;
					return u.forEach((e) => {
						a.has(e) || (e in o ? i.setAttribute(e, o[e]) : i.removeAttribute(e));
					}), Object.entries(n).forEach(([e, t]) => {
						t == null ? e in o ? i.setAttribute(e, o[e]) : i.removeAttribute(e) : i.setAttribute(e, t);
					}), u = a, !0;
				}
			};
		};
	},
	addInputRules() {
		return [Mh({
			find: kC,
			type: this.type,
			getAttributes: (e) => ({ checked: e[e.length - 1] === "x" })
		})];
	}
}), NC = Y.create({
	name: "taskList",
	addOptions() {
		return {
			itemTypeName: "taskItem",
			HTMLAttributes: {}
		};
	},
	group: "block list",
	content() {
		return `${this.options.itemTypeName}+`;
	},
	parseHTML() {
		return [{
			tag: `ul[data-type="${this.name}"]`,
			priority: 51
		}];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"ul",
			q(this.options.HTMLAttributes, e, { "data-type": this.name }),
			0
		];
	},
	parseMarkdown: (e, t) => t.createNode("taskList", {}, t.parseChildren(e.items || [])),
	renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, "\n") : "",
	markdownTokenizer: {
		name: "taskList",
		level: "block",
		start(e) {
			let t = e.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)?.index;
			return t === void 0 ? -1 : t;
		},
		tokenize(e, t, n) {
			let r = (e) => {
				let t = Gm(e, {
					itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
					extractItemData: (e) => ({
						indentLevel: e[1].length,
						mainContent: e[4],
						checked: e[3].toLowerCase() === "x"
					}),
					createToken: (e, t) => ({
						type: "taskItem",
						raw: "",
						mainContent: e.mainContent,
						indentLevel: e.indentLevel,
						checked: e.checked,
						text: e.mainContent,
						tokens: n.inlineTokens(e.mainContent),
						nestedTokens: t
					}),
					customNestedParser: r
				}, n);
				if (t) {
					let r = {
						type: "taskList",
						raw: t.raw,
						items: t.items
					}, i = e.slice(t.raw.length);
					return i.trim() ? [r, ...n.blockTokens(i)] : [r];
				}
				return n.blockTokens(e);
			}, i = Gm(e, {
				itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
				extractItemData: (e) => ({
					indentLevel: e[1].length,
					mainContent: e[4],
					checked: e[3].toLowerCase() === "x"
				}),
				createToken: (e, t) => ({
					type: "taskItem",
					raw: "",
					mainContent: e.mainContent,
					indentLevel: e.indentLevel,
					checked: e.checked,
					text: e.mainContent,
					tokens: n.inlineTokens(e.mainContent),
					nestedTokens: t
				}),
				customNestedParser: r
			}, n);
			if (i) return {
				type: "taskList",
				raw: i.raw,
				items: i.items
			};
		}
	},
	markdownOptions: { indentsContent: !0 },
	addCommands() {
		return { toggleTaskList: () => ({ commands: e }) => e.toggleList(this.name, this.options.itemTypeName) };
	},
	addKeyboardShortcuts() {
		return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() };
	}
});
J.create({
	name: "listKit",
	addExtensions() {
		let e = [];
		return this.options.bulletList !== !1 && e.push(AS.configure(this.options.bulletList)), this.options.listItem !== !1 && e.push($S.configure(this.options.listItem)), this.options.listKeymap !== !1 && e.push(cC.configure(this.options.listKeymap)), this.options.orderedList !== !1 && e.push(OC.configure(this.options.orderedList)), this.options.taskItem !== !1 && e.push(MC.configure(this.options.taskItem)), this.options.taskList !== !1 && e.push(NC.configure(this.options.taskList)), e;
	}
});
var PC = "&nbsp;", FC = "\xA0", IC = Y.create({
	name: "paragraph",
	priority: 1e3,
	addOptions() {
		return { HTMLAttributes: {} };
	},
	group: "block",
	content: "inline*",
	parseHTML() {
		return [{ tag: "p" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"p",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	parseMarkdown: (e, t) => {
		let n = e.tokens || [];
		if (n.length === 1 && n[0].type === "image") return t.parseChildren([n[0]]);
		let r = t.parseInline(n);
		return n.length === 1 && n[0].type === "text" && (n[0].raw === PC || n[0].text === PC || n[0].raw === FC || n[0].text === FC) && r.length === 1 && r[0].type === "text" && (r[0].text === PC || r[0].text === FC) ? t.createNode("paragraph", void 0, []) : t.createNode("paragraph", void 0, r);
	},
	renderMarkdown: (e, t, n) => {
		if (!e) return "";
		let r = Array.isArray(e.content) ? e.content : [];
		if (r.length === 0) {
			var i, a;
			let e = Array.isArray(n == null || (i = n.previousNode) == null ? void 0 : i.content) ? n.previousNode.content : [];
			return (n == null || (a = n.previousNode) == null ? void 0 : a.type) === "paragraph" && e.length === 0 ? PC : "";
		}
		return t.renderChildren(r);
	},
	addCommands() {
		return { setParagraph: () => ({ commands: e }) => e.setNode(this.name) };
	},
	addKeyboardShortcuts() {
		return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
	}
}), LC = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, RC = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, zC = ah.create({
	name: "strike",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	parseHTML() {
		return [
			{ tag: "s" },
			{ tag: "del" },
			{ tag: "strike" },
			{
				style: "text-decoration",
				consuming: !1,
				getAttrs: (e) => e.includes("line-through") ? {} : !1
			}
		];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"s",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	markdownTokenName: "del",
	parseMarkdown: (e, t) => t.applyMark("strike", t.parseInline(e.tokens || [])),
	renderMarkdown: (e, t) => `~~${t.renderChildren(e)}~~`,
	addCommands() {
		return {
			setStrike: () => ({ commands: e }) => e.setMark(this.name),
			toggleStrike: () => ({ commands: e }) => e.toggleMark(this.name),
			unsetStrike: () => ({ commands: e }) => e.unsetMark(this.name)
		};
	},
	addKeyboardShortcuts() {
		return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
	},
	addInputRules() {
		return [kh({
			find: LC,
			type: this.type
		})];
	},
	addPasteRules() {
		return [Ih({
			find: RC,
			type: this.type
		})];
	}
}), BC = Y.create({
	name: "text",
	group: "inline",
	parseMarkdown: (e) => ({
		type: "text",
		text: e.text || ""
	}),
	renderMarkdown: (e) => e.text || ""
}), VC = ah.create({
	name: "underline",
	addOptions() {
		return { HTMLAttributes: {} };
	},
	parseHTML() {
		return [{ tag: "u" }, {
			style: "text-decoration",
			consuming: !1,
			getAttrs: (e) => e.includes("underline") ? {} : !1
		}];
	},
	renderHTML({ HTMLAttributes: e }) {
		return [
			"u",
			q(this.options.HTMLAttributes, e),
			0
		];
	},
	parseMarkdown(e, t) {
		return t.applyMark(this.name || "underline", t.parseInline(e.tokens || []));
	},
	renderMarkdown(e, t) {
		return `++${t.renderChildren(e)}++`;
	},
	markdownTokenizer: {
		name: "underline",
		level: "inline",
		start(e) {
			return e.indexOf("++");
		},
		tokenize(e, t, n) {
			let r = /^(\+\+)([\s\S]+?)(\+\+)/.exec(e);
			if (!r) return;
			let i = r[2].trim();
			return {
				type: "underline",
				raw: r[0],
				text: i,
				tokens: n.inlineTokens(i)
			};
		}
	},
	addCommands() {
		return {
			setUnderline: () => ({ commands: e }) => e.setMark(this.name),
			toggleUnderline: () => ({ commands: e }) => e.toggleMark(this.name),
			unsetUnderline: () => ({ commands: e }) => e.unsetMark(this.name)
		};
	},
	addKeyboardShortcuts() {
		return {
			"Mod-u": () => this.editor.commands.toggleUnderline(),
			"Mod-U": () => this.editor.commands.toggleUnderline()
		};
	}
});
function HC(e = {}) {
	return new z({ view(t) {
		return new UC(t, e);
	} });
}
var UC = class {
	constructor(e, t) {
		this.editorView = e, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = t.width ?? 1, this.color = t.color === !1 ? void 0 : t.color || "black", this.class = t.class, this.handlers = [
			"dragover",
			"dragend",
			"drop",
			"dragleave"
		].map((t) => {
			let n = (e) => {
				this[t](e);
			};
			return e.dom.addEventListener(t, n), {
				name: t,
				handler: n
			};
		});
	}
	destroy() {
		this.setCursor(null), this.handlers.forEach(({ name: e, handler: t }) => this.editorView.dom.removeEventListener(e, t));
	}
	update(e, t) {
		if (this.cursorPos != null && t.doc != e.state.doc) {
			if (this.lastDragEvent) {
				let e = this.computeTarget(this.lastDragEvent);
				e == this.cursorPos ? this.updateOverlay() : this.setCursor(e);
			} else this.updateOverlay();
		}
	}
	setCursor(e) {
		e != this.cursorPos && (this.cursorPos = e, e == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
	}
	updateOverlay() {
		let e = this.editorView.state.doc.resolve(this.cursorPos), t = !e.parent.inlineContent, n, r = this.editorView.dom, i = r.getBoundingClientRect(), a = i.width / r.offsetWidth, o = i.height / r.offsetHeight;
		if (t) {
			let t = e.nodeBefore, r = e.nodeAfter;
			if (t || r) {
				let e = this.editorView.nodeDOM(this.cursorPos - (t ? t.nodeSize : 0));
				if (e) {
					let i = e.getBoundingClientRect(), a = t ? i.bottom : i.top;
					t && r && (a = (a + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
					let s = this.width / 2 * o;
					n = {
						left: i.left,
						right: i.right,
						top: a - s,
						bottom: a + s
					};
				}
			}
		}
		if (!n) {
			let e = this.editorView.coordsAtPos(this.cursorPos), t = this.width / 2 * a;
			n = {
				left: e.left - t,
				right: e.left + t,
				top: e.top,
				bottom: e.bottom
			};
		}
		let s = this.editorView.dom.offsetParent;
		this.element || (this.element = s.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", t), this.element.classList.toggle("prosemirror-dropcursor-inline", !t);
		let c, l;
		if (!s || s == document.body && getComputedStyle(s).position == "static") c = -pageXOffset, l = -pageYOffset;
		else {
			let e = s.getBoundingClientRect(), t = e.width / s.offsetWidth, n = e.height / s.offsetHeight;
			c = e.left - s.scrollLeft * t, l = e.top - s.scrollTop * n;
		}
		this.element.style.left = (n.left - c) / a + "px", this.element.style.top = (n.top - l) / o + "px", this.element.style.width = (n.right - n.left) / a + "px", this.element.style.height = (n.bottom - n.top) / o + "px";
	}
	scheduleRemoval(e) {
		clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), e);
	}
	computeTarget(e) {
		let t = this.editorView.posAtCoords({
			left: e.clientX,
			top: e.clientY
		}), n = t && t.inside >= 0 && this.editorView.state.doc.nodeAt(t.inside), r = n && n.type.spec.disableDropCursor, i = typeof r == "function" ? r(this.editorView, t, e) : r;
		if (!t || i) return null;
		let a = t.pos;
		if (this.editorView.dragging && this.editorView.dragging.slice) {
			let e = yi(this.editorView.state.doc, a, this.editorView.dragging.slice);
			e != null && (a = e);
		}
		return a;
	}
	dragover(e) {
		if (!this.editorView.editable) return;
		this.lastDragEvent = e;
		let t = this.computeTarget(e);
		t != null && (this.setCursor(t), this.scheduleRemoval(5e3));
	}
	dragend() {
		this.scheduleRemoval(20);
	}
	drop() {
		this.scheduleRemoval(20);
	}
	dragleave(e) {
		this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
	}
}, WC = class e extends I {
	constructor(e) {
		super(e, e);
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		return e.valid(r) ? new e(r) : I.near(r);
	}
	content() {
		return P.empty;
	}
	eq(t) {
		return t instanceof e && t.head == this.head;
	}
	toJSON() {
		return {
			type: "gapcursor",
			pos: this.head
		};
	}
	static fromJSON(t, n) {
		if (typeof n.pos != "number") throw RangeError("Invalid input for GapCursor.fromJSON");
		return new e(t.resolve(n.pos));
	}
	getBookmark() {
		return new GC(this.anchor);
	}
	static valid(e) {
		let t = e.parent;
		if (t.inlineContent || !qC(e) || !JC(e)) return !1;
		let n = t.type.spec.allowGapCursor;
		if (n != null) return n;
		let r = t.contentMatchAt(e.index()).defaultType;
		return r && r.isTextblock;
	}
	static findGapCursorFrom(t, n, r = !1) {
		search: for (;;) {
			if (!r && e.valid(t)) return t;
			let i = t.pos, a = null;
			for (let r = t.depth;; r--) {
				let o = t.node(r);
				if (n > 0 ? t.indexAfter(r) < o.childCount : t.index(r) > 0) {
					a = o.child(n > 0 ? t.indexAfter(r) : t.index(r) - 1);
					break;
				}
				if (r == 0) return null;
				i += n;
				let s = t.doc.resolve(i);
				if (e.valid(s)) return s;
			}
			for (;;) {
				let o = n > 0 ? a.firstChild : a.lastChild;
				if (!o) {
					if (a.isAtom && !a.isText && !R.isSelectable(a)) {
						t = t.doc.resolve(i + a.nodeSize * n), r = !1;
						continue search;
					}
					break;
				}
				a = o, i += n;
				let s = t.doc.resolve(i);
				if (e.valid(s)) return s;
			}
			return null;
		}
	}
};
WC.prototype.visible = !1, WC.findFrom = WC.findGapCursorFrom, I.jsonID("gapcursor", WC);
var GC = class e {
	constructor(e) {
		this.pos = e;
	}
	map(t) {
		return new e(t.map(this.pos));
	}
	resolve(e) {
		let t = e.resolve(this.pos);
		return WC.valid(t) ? new WC(t) : I.near(t);
	}
};
function KC(e) {
	return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function qC(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.index(t), r = e.node(t);
		if (n == 0) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n - 1);; e = e.lastChild) {
			if (e.childCount == 0 && !e.inlineContent || KC(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function JC(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.indexAfter(t), r = e.node(t);
		if (n == r.childCount) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n);; e = e.firstChild) {
			if (e.childCount == 0 && !e.inlineContent || KC(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function YC() {
	return new z({ props: {
		decorations: ew,
		createSelectionBetween(e, t, n) {
			return t.pos == n.pos && WC.valid(n) ? new WC(n) : null;
		},
		handleClick: QC,
		handleKeyDown: XC,
		handleDOMEvents: { beforeinput: $C }
	} });
}
var XC = Iu({
	ArrowLeft: ZC("horiz", -1),
	ArrowRight: ZC("horiz", 1),
	ArrowUp: ZC("vert", -1),
	ArrowDown: ZC("vert", 1)
});
function ZC(e, t) {
	let n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
	return function(e, r, i) {
		let a = e.selection, o = t > 0 ? a.$to : a.$from, s = a.empty;
		if (a instanceof L) {
			if (!i.endOfTextblock(n) || o.depth == 0) return !1;
			s = !1, o = e.doc.resolve(t > 0 ? o.after() : o.before());
		}
		let c = WC.findGapCursorFrom(o, t, s);
		return c ? (r && r(e.tr.setSelection(new WC(c))), !0) : !1;
	};
}
function QC(e, t, n) {
	if (!e || !e.editable) return !1;
	let r = e.state.doc.resolve(t);
	if (!WC.valid(r)) return !1;
	let i = e.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	return i && i.inside > -1 && R.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new WC(r))), !0);
}
function $C(e, t) {
	if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof WC)) return !1;
	let { $from: n } = e.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
	if (!r) return !1;
	let i = M.empty;
	for (let e = r.length - 1; e >= 0; e--) i = M.from(r[e].createAndFill(null, i));
	let a = e.state.tr.replace(n.pos, n.pos, new P(i, 0, 0));
	return a.setSelection(L.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1;
}
function ew(e) {
	if (!(e.selection instanceof WC)) return null;
	let t = document.createElement("div");
	return t.className = "ProseMirror-gapcursor", U.create(e.doc, [Nl.widget(e.selection.head, t, { key: "gapcursor" })]);
}
J.create({
	name: "characterCount",
	addOptions() {
		return {
			limit: null,
			autoTrim: !0,
			mode: "textSize",
			textCounter: (e) => e.length,
			wordCounter: (e) => e.split(" ").filter((e) => e !== "").length
		};
	},
	addStorage() {
		return {
			characters: () => 0,
			words: () => 0
		};
	},
	onBeforeCreate() {
		this.storage.characters = (e) => {
			let t = e?.node || this.editor.state.doc;
			if ((e?.mode || this.options.mode) === "textSize") {
				let e = t.textBetween(0, t.content.size, void 0, " ");
				return this.options.textCounter(e);
			}
			return t.nodeSize;
		}, this.storage.words = (e) => {
			let t = e?.node || this.editor.state.doc, n = t.textBetween(0, t.content.size, " ", " ");
			return this.options.wordCounter(n);
		};
	},
	addProseMirrorPlugins() {
		let e = !1;
		return [new z({
			key: new B("characterCount"),
			appendTransaction: (t, n, r) => {
				if (e) return;
				let i = this.options.limit, a = this.options.autoTrim;
				if (i == null || i === 0 || a === !1) {
					e = !0;
					return;
				}
				let o = this.storage.characters({ node: r.doc });
				if (o > i) {
					let t = o - i;
					console.warn(`[CharacterCount] Initial content exceeded limit of ${i} characters. Content was automatically trimmed.`);
					let n = r.tr.deleteRange(0, t);
					return e = !0, n;
				}
				e = !0;
			},
			filterTransaction: (e, t) => {
				let n = this.options.limit;
				if (!e.docChanged || n === 0 || n == null) return !0;
				let r = this.storage.characters({ node: t.doc }), i = this.storage.characters({ node: e.doc });
				if (i <= n || r > n && i > n && i <= r) return !0;
				if (r > n && i > n && i > r || !e.getMeta("paste")) return !1;
				let a = e.selection.$head.pos, o = a - (i - n), s = a;
				return e.deleteRange(o, s), !(this.storage.characters({ node: e.doc }) > n);
			}
		})];
	}
});
var tw = J.create({
	name: "dropCursor",
	addOptions() {
		return {
			color: "currentColor",
			width: 1,
			class: void 0
		};
	},
	addProseMirrorPlugins() {
		return [HC(this.options)];
	}
}), nw = J.create({
	name: "focus",
	addOptions() {
		return {
			className: "has-focus",
			mode: "all"
		};
	},
	addProseMirrorPlugins() {
		return [new z({
			key: new B("focus"),
			props: { decorations: ({ doc: e, selection: t }) => {
				let { isEditable: n, isFocused: r } = this.editor, { anchor: i } = t, a = [];
				if (!n || !r) return U.create(e, []);
				let o = 0;
				this.options.mode === "deepest" && e.descendants((e, t) => {
					if (!e.isText) {
						if (!(i >= t && i <= t + e.nodeSize - 1)) return !1;
						o += 1;
					}
				});
				let s = 0;
				return e.descendants((e, t) => {
					if (e.isText || !(i >= t && i <= t + e.nodeSize - 1)) return !1;
					if (s += 1, this.options.mode === "deepest" && o - s > 0 || this.options.mode === "shallowest" && s > 1) return this.options.mode === "deepest";
					a.push(Nl.node(t, t + e.nodeSize, { class: this.options.className }));
				}), U.create(e, a);
			} }
		})];
	}
}), rw = J.create({
	name: "gapCursor",
	addProseMirrorPlugins() {
		return [YC()];
	},
	extendNodeSchema(e) {
		return { allowGapCursor: K(G(e, "allowGapCursor", {
			name: e.name,
			options: e.options,
			storage: e.storage
		})) ?? null };
	}
}), iw = "placeholder", aw = new B("tiptap__placeholder");
function ow(e) {
	let { editor: t, placeholder: n, dataAttribute: r, pos: i, node: a, isEmptyDoc: o, hasAnchor: s, classes: { emptyNode: c, emptyEditor: l } } = e, u = [c];
	return o && u.push(l), Nl.node(i, i + a.nodeSize, {
		class: u.join(" "),
		[r]: typeof n == "function" ? n({
			editor: t,
			node: a,
			pos: i,
			hasAnchor: s
		}) : n
	});
}
function sw(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function cw({ editor: e, options: t, dataAttribute: n, doc: r, selection: i, from: a, to: o }) {
	let { anchor: s } = i, c = [], l = e.isEmpty;
	return r.nodesBetween(a, o, (r, i) => {
		let a = s >= i && s <= i + r.nodeSize, o = !r.isLeaf && Tp(r);
		return r.type.isTextblock && (a || !t.showOnlyCurrent) && o && c.push(ow({
			editor: e,
			isEmptyDoc: l,
			dataAttribute: n,
			hasAnchor: a,
			placeholder: t.placeholder,
			classes: {
				emptyEditor: t.emptyEditorClass,
				emptyNode: sw(t.emptyNodeClass, {
					editor: e,
					node: r,
					pos: i,
					hasAnchor: a
				})
			},
			node: r,
			pos: i
		})), t.includeChildren;
	}), c;
}
function lw({ editor: e, options: t, dataAttribute: n, doc: r, selection: i }) {
	if (!e.isEditable && t.showOnlyWhenEditable) return null;
	let { anchor: a } = i, o = [], s = e.isEmpty;
	if (t.showOnlyCurrent && !t.includeChildren) {
		let i = r.resolve(a), c = i.depth > 0 ? i.node(1) : i.nodeAfter, l = i.depth > 0 ? i.before(1) : a;
		if (c && c.type.isTextblock && Tp(c)) {
			let r = a >= l && a <= l + c.nodeSize;
			o.push(ow({
				editor: e,
				isEmptyDoc: s,
				dataAttribute: n,
				hasAnchor: r,
				placeholder: t.placeholder,
				classes: {
					emptyEditor: t.emptyEditorClass,
					emptyNode: sw(t.emptyNodeClass, {
						editor: e,
						node: c,
						pos: l,
						hasAnchor: r
					})
				},
				node: c,
				pos: l
			}));
		}
	} else o.push(...cw({
		editor: e,
		options: t,
		dataAttribute: n,
		doc: r,
		selection: i,
		from: 0,
		to: r.content.size
	}));
	return U.create(r, o);
}
function uw(e, t) {
	let n = e.resolve(t);
	if (n.depth === 0) {
		let e = n.nodeAfter ?? n.nodeBefore;
		if (!e) return {
			from: t,
			to: t
		};
		let r = n.nodeAfter ? t : t - e.nodeSize;
		return {
			from: r,
			to: r + e.nodeSize
		};
	}
	let r = n.before(1);
	return {
		from: r,
		to: r + n.node(1).nodeSize
	};
}
function dw(e, t) {
	return {
		from: Math.max(0, t.from - 1),
		to: Math.min(e.content.size, t.to - 1)
	};
}
function fw(e, t, n) {
	let r = [];
	return e.forEach((e, i) => {
		let a = i, o = a + e.nodeSize, s = a + 1, c = o + 1;
		s < n && c > t && r.push({
			from: a,
			to: o
		});
	}), r;
}
function pw(e) {
	if (e.length === 0) return [];
	let t = [...e].sort((e, t) => e.from - t.from), n = [{ ...t[0] }];
	for (let e = 1; e < t.length; e += 1) {
		let r = n[n.length - 1], i = t[e];
		i.from <= r.to ? r.to = Math.max(r.to, i.to) : n.push({ ...i });
	}
	return n;
}
function mw(e, t) {
	let n = fw(e, t.from, t.to);
	return n.push(dw(e, uw(e, t.from))), t.to > t.from ? n.push(dw(e, uw(e, Math.min(t.to, e.content.size + 1) - 1))) : t.from < e.content.size + 1 && n.push(dw(e, uw(e, Math.min(t.from + 1, e.content.size)))), n;
}
function hw(e, t, n) {
	let r = [];
	if (e.docChanged) {
		let t = fp(e);
		for (let e of t) r.push(...mw(n.doc, e.newRange));
	}
	return e.selectionSet && (r.push(dw(n.doc, uw(n.doc, e.mapping.map(t.selection.anchor)))), r.push(dw(n.doc, uw(n.doc, n.selection.anchor)))), pw(r);
}
function gw(e, t, n) {
	let r = Math.max(0, Math.min(e, n.content.size));
	return {
		from: r,
		to: Math.max(r, Math.min(t, n.content.size))
	};
}
function _w({ decorations: e, ranges: t, editor: n, options: r, dataAttribute: i, doc: a, selection: o }) {
	let s = e;
	for (let e of t) {
		let { from: t, to: c } = gw(e.from, e.to, a), l = s.find(t, c).filter((e) => e.from >= t && e.to <= c);
		l.length && (s = s.remove(l));
		let u = cw({
			editor: n,
			options: r,
			dataAttribute: i,
			doc: a,
			selection: o,
			from: t,
			to: c
		});
		u.length && (s = s.add(a, u));
	}
	return s;
}
function vw({ editor: e, options: t, dataAttribute: n }) {
	return {
		init(r, i) {
			return lw({
				editor: e,
				options: t,
				dataAttribute: n,
				doc: i.doc,
				selection: i.selection
			}) ?? U.empty;
		},
		apply(r, i, a, o) {
			return !r.docChanged && !r.selectionSet ? i : _w({
				decorations: i.map(r.mapping, r.doc),
				ranges: hw(r, a, o),
				editor: e,
				options: t,
				dataAttribute: n,
				doc: o.doc,
				selection: o.selection
			});
		}
	};
}
function yw(e) {
	return e.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").replace(/^[0-9-]+/, "").replace(/^-+/, "").toLowerCase();
}
function bw({ editor: e, options: t }) {
	let n = t.dataAttribute ? `data-${yw(t.dataAttribute)}` : `data-${iw}`, r = t.showOnlyCurrent && !t.includeChildren;
	return new z({
		key: aw,
		...r ? {} : { state: vw({
			editor: e,
			options: t,
			dataAttribute: n
		}) },
		props: { decorations: r ? ({ doc: r, selection: i }) => lw({
			editor: e,
			options: t,
			dataAttribute: n,
			doc: r,
			selection: i
		}) : (n) => t.showOnlyWhenEditable && !e.isEditable ? U.empty : aw.getState(n) ?? U.empty }
	});
}
var xw = J.create({
	name: "placeholder",
	addOptions() {
		return {
			emptyEditorClass: "is-editor-empty",
			emptyNodeClass: "is-empty",
			dataAttribute: iw,
			placeholder: "Write something …",
			showOnlyWhenEditable: !0,
			showOnlyCurrent: !0,
			includeChildren: !1
		};
	},
	addProseMirrorPlugins() {
		return [bw({
			editor: this.editor,
			options: this.options
		})];
	}
});
function Sw(e, t) {
	return !e.selection.empty && !Ep(e.selection) && t.isEditable;
}
function Cw(e, t) {
	return Sw(e, t) && !t.isFocused && !t.view.dragging;
}
function ww() {
	var e;
	(e = window.getSelection()) == null || e.removeAllRanges();
}
function Tw(e) {
	e.focus();
}
J.create({
	name: "selection",
	addOptions() {
		return { className: "selection" };
	},
	addProseMirrorPlugins() {
		let { editor: e, options: t } = this;
		return [new z({
			key: new B("selection"),
			props: {
				decorations(n) {
					return Cw(n, e) ? U.create(n.doc, [Nl.inline(n.selection.from, n.selection.to, { class: t.className })]) : null;
				},
				handleDOMEvents: {
					blur(t) {
						return Sw(t.state, e) && ww(), !1;
					},
					focus(t) {
						return Sw(t.state, e) && requestAnimationFrame(() => {
							!e.isDestroyed && t.hasFocus() && Tw(t);
						}), !1;
					}
				}
			}
		})];
	}
});
function Ew({ types: e, node: t }) {
	return t && Array.isArray(e) && e.includes(t.type) || t?.type === e;
}
var Dw = J.create({
	name: "trailingNode",
	addOptions() {
		return {
			node: void 0,
			notAfter: []
		};
	},
	addProseMirrorPlugins() {
		let e = new B(this.name), t = this.options.node || this.editor.schema.topNodeType.contentMatch.defaultType?.name || "paragraph", n = Object.entries(this.editor.schema.nodes).map(([, e]) => e).filter((e) => (this.options.notAfter || []).concat(t).includes(e.name));
		return [new z({
			key: e,
			appendTransaction: (n, r, i) => {
				let { doc: a, tr: o, schema: s } = i, c = e.getState(i), l = a.content.size, u = s.nodes[t];
				if (!n.some((e) => e.getMeta("skipTrailingNode")) && c) return o.insert(l, u.create());
			},
			state: {
				init: (e, t) => {
					let r = t.tr.doc.lastChild;
					return !Ew({
						node: r,
						types: n
					});
				},
				apply: (e, t) => {
					if (!e.docChanged || e.getMeta("__uniqueIDTransaction")) return t;
					let r = e.doc.lastChild;
					return !Ew({
						node: r,
						types: n
					});
				}
			}
		})];
	}
}), Ow = J.create({
	name: "undoRedo",
	addOptions() {
		return {
			depth: 100,
			newGroupDelay: 500
		};
	},
	addCommands() {
		return {
			undo: () => ({ state: e, dispatch: t }) => od(e, t),
			redo: () => ({ state: e, dispatch: t }) => sd(e, t)
		};
	},
	addProseMirrorPlugins() {
		return [id(this.options)];
	},
	addKeyboardShortcuts() {
		return {
			"Mod-z": () => this.editor.commands.undo(),
			"Shift-Mod-z": () => this.editor.commands.redo(),
			"Mod-y": () => this.editor.commands.redo(),
			"Mod-я": () => this.editor.commands.undo(),
			"Shift-Mod-я": () => this.editor.commands.redo()
		};
	}
}), kw = J.create({
	name: "starterKit",
	addExtensions() {
		let e = [];
		return this.options.bold !== !1 && e.push(Ry.configure(this.options.bold)), this.options.blockquote !== !1 && e.push(Ny.configure(this.options.blockquote)), this.options.bulletList !== !1 && e.push(AS.configure(this.options.bulletList)), this.options.code !== !1 && e.push(Hy.configure(this.options.code)), this.options.codeBlock !== !1 && e.push(Ky.configure(this.options.codeBlock)), this.options.document !== !1 && e.push(qy.configure(this.options.document)), this.options.dropcursor !== !1 && e.push(tw.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && e.push(rw.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && e.push(Jy.configure(this.options.hardBreak)), this.options.heading !== !1 && e.push(Yy.configure(this.options.heading)), this.options.undoRedo !== !1 && e.push(Ow.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && e.push(Xy.configure(this.options.horizontalRule)), this.options.italic !== !1 && e.push(tb.configure(this.options.italic)), this.options.listItem !== !1 && e.push($S.configure(this.options.listItem)), this.options.listKeymap !== !1 && e.push(cC.configure(this.options?.listKeymap)), this.options.link !== !1 && e.push(TS.configure(this.options?.link)), this.options.orderedList !== !1 && e.push(OC.configure(this.options.orderedList)), this.options.paragraph !== !1 && e.push(IC.configure(this.options.paragraph)), this.options.strike !== !1 && e.push(zC.configure(this.options.strike)), this.options.text !== !1 && e.push(BC.configure(this.options.text)), this.options.underline !== !1 && e.push(VC.configure(this.options?.underline)), this.options.trailingNode !== !1 && e.push(Dw.configure(this.options?.trailingNode)), e;
	}
}), Aw = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, jw = Y.create({
	name: "image",
	addOptions() {
		return {
			inline: !1,
			allowBase64: !1,
			HTMLAttributes: {},
			resize: !1
		};
	},
	inline() {
		return this.options.inline;
	},
	group() {
		return this.options.inline ? "inline" : "block";
	},
	draggable: !0,
	addAttributes() {
		return {
			src: { default: null },
			alt: { default: null },
			title: { default: null },
			width: { default: null },
			height: { default: null }
		};
	},
	parseHTML() {
		return [{ tag: this.options.allowBase64 ? "img[src]" : "img[src]:not([src^=\"data:\"])" }];
	},
	renderHTML({ HTMLAttributes: e }) {
		return ["img", q(this.options.HTMLAttributes, e)];
	},
	parseMarkdown: (e, t) => t.createNode("image", {
		src: e.href,
		title: e.title,
		alt: e.text
	}),
	renderMarkdown: (e) => {
		let t = e.attrs?.src ?? "", n = e.attrs?.alt ?? "", r = e.attrs?.title ?? "";
		return r ? `![${n}](${t} "${r}")` : `![${n}](${t})`;
	},
	addNodeView() {
		if (!this.options.resize || !this.options.resize.enabled || typeof document > "u") return null;
		let { directions: e, minWidth: t, minHeight: n, alwaysPreserveAspectRatio: r } = this.options.resize, i = /* @__PURE__ */ new Set([
			"src",
			"width",
			"height"
		]);
		return ({ node: a, getPos: o, HTMLAttributes: s, editor: c }) => {
			let l = document.createElement("img");
			l.draggable = !1;
			let u = q(this.options.HTMLAttributes, s);
			Object.entries(u).forEach(([e, t]) => {
				if (t != null) switch (e) {
					case "src":
					case "width":
					case "height": break;
					default: l.setAttribute(e, t);
				}
			}), u.src !== null && (l.src = u.src);
			let d = { ...s }, f = (e) => {
				typeof e == "string" && e !== "" ? l.getAttribute("src") !== e && (l.src = e) : (l.hasAttribute("src") && l.removeAttribute("src"), l.src !== "" && (l.src = ""));
			};
			f(s.src);
			let p = new Ph({
				element: l,
				editor: c,
				node: a,
				getPos: o,
				onResize: (e, t) => {
					l.style.width = `${e}px`, l.style.height = `${t}px`;
				},
				onCommit: (e, t) => {
					let n = o();
					n !== void 0 && this.editor.chain().setNodeSelection(n).updateAttributes(this.name, {
						width: e,
						height: t
					}).run();
				},
				onUpdate: (e) => {
					if (e.type !== a.type) return !1;
					let t = Xf(e, c.extensionManager.attributes.filter((t) => t.type === e.type.name));
					return Object.keys(d).forEach((e) => {
						!i.has(e) && !(e in t) && l.removeAttribute(e);
					}), Object.entries(t).forEach(([e, t]) => {
						i.has(e) || (t == null ? l.removeAttribute(e) : l.setAttribute(e, t));
					}), f(t.src), d = t, !0;
				},
				options: {
					directions: e,
					min: {
						width: t,
						height: n
					},
					preserveAspectRatio: r === !0
				}
			}), m = p.dom, h = () => {
				m.style.visibility = "", m.style.pointerEvents = "";
			};
			return m.style.visibility = "hidden", m.style.pointerEvents = "none", l.complete && l.naturalWidth > 0 ? h() : (l.onload = h, l.onerror = h), p;
		};
	},
	addCommands() {
		return { setImage: (e) => ({ commands: t }) => t.insertContent({
			type: this.name,
			attrs: e
		}) };
	},
	addInputRules() {
		return [Ah({
			find: Aw,
			type: this.type,
			getAttributes: (e) => {
				let [, , t, n, r] = e;
				return {
					src: n,
					alt: t,
					title: r
				};
			}
		})];
	}
});
function Mw({ getButtonElement: e, getPos: t, dragState: n, getIsPlaceholder: r, getNodeAttrs: i, handleInteraction: a, nodeType: o = "image", createPreview: s }) {
	let c = Me();
	function l() {
		return e()?.closest(".ProseMirror") ?? document;
	}
	function u() {
		n.isDragging = !0, We("start", {}, t), n.preview = s ? s(n.startTarget, n.startPos.x, n.startPos.y) : Pe(n.startTarget, n.startPos.x, n.startPos.y, r());
	}
	function d() {
		n.longPressTimeout &&= (clearTimeout(n.longPressTimeout), null), n.startTarget = null;
	}
	function f(e, t, r) {
		d(), n.startPos = {
			x: t,
			y: r
		}, n.startTarget = e, n.longPressTimeout = setTimeout(() => {
			u();
		}, 400);
	}
	function p(e) {
		if (e.touches.length !== 1) return;
		Xe();
		let t = ke(e);
		f(e.currentTarget, t.x, t.y);
	}
	function m(e) {
		if (e.touches.length !== 1) {
			d();
			return;
		}
		let r = ke(e);
		!n.isDragging && n.longPressTimeout && Ke(r.x, r.y, n.startPos.x, n.startPos.y, 10) ? d() : n.isDragging && (e.preventDefault(), Ne(n.preview, r.x, r.y), Ie(r.y, l()), We("move", {
			touchX: r.x,
			touchY: r.y,
			nodePos: t()
		}));
	}
	function h() {
		d(), n.isDragging && (We("end"), n.isDragging = !1, He(n.preview), n.preview = null);
	}
	function g(e) {
		if (n.longPressTimeout && (d(), !n.isDragging)) {
			a(e, !0);
			return;
		}
		if (!n.isDragging) return;
		e.preventDefault();
		let r = ke(e), s = document.elementFromPoint(r.x, r.y), c = Fe(qe(r.y, l()));
		c !== null || s ? We("end", {
			nodeData: {
				type: o,
				attrs: i(),
				pos: t()
			},
			dropX: r.x,
			dropY: r.y,
			target: s,
			dropPosition: c
		}) : We("end"), n.isDragging = !1, He(n.preview), n.preview = null;
	}
	me(() => {
		let t = e();
		if (c && t) return t.addEventListener("touchstart", p, { passive: !1 }), t.addEventListener("touchmove", m, { passive: !1 }), t.addEventListener("touchend", g, { passive: !1 }), t.addEventListener("touchcancel", h), () => {
			t.removeEventListener("touchstart", p), t.removeEventListener("touchmove", m), t.removeEventListener("touchend", g), t.removeEventListener("touchcancel", h), d(), He(n.preview), n.preview = null;
		};
	});
	function _() {
		d(), He(n.preview);
	}
	return { cleanup: _ };
}
function Nw({ nodeType: e, getPos: t, getNodeAttrs: n, dragState: r, canDrag: i = () => !0 }) {
	let a = Me();
	function o(o) {
		a || !o.dataTransfer || !i() ? o.preventDefault() : (Re(o.dataTransfer, {
			type: e,
			attrs: n(),
			pos: t()
		}), r.isDragging = !0, We("start", {}, t));
	}
	function s() {
		r.isDragging = !1, He(r.preview), r.preview = null, We("end");
	}
	return {
		handleDragStart: o,
		handleDragEnd: s
	};
}
var Pw = l("<img draggable=\"false\"/>"), Fw = l("<div class=\"image-node-container svelte-xptkcy\"><button type=\"button\" tabindex=\"0\"><!> <!></button> <!></div>"), Iw = {
	hash: "svelte-xptkcy",
	code: "\n    /* ProseMirrorが生成する外側のラッパーも制御 */.node-image {display:block;width:fit-content;max-width:100%;max-height:240px;line-height:0;margin:10px 0;}\n\n    /* NodeViewWrapperが生成するdata-node-view-wrapperを縦並び用に調整 */.node-image[data-node-view-wrapper] {display:block;margin:0;padding:0;}\n\n    /* 画像ノードコンテナ */.image-node-container.svelte-xptkcy {position:relative;display:inline-block;max-width:100%;max-height:240px;\n\n        /* ボタンを画像サイズに完全に合わせる */button.editor-image-button:where(.svelte-xptkcy) {background:none;border:none;padding:0;margin:0;cursor:grab;display:inline;position:relative;touch-action:pan-y; /* 垂直スクロールを許可し、水平ドラッグはJavaScriptで制御 */-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;max-width:100%;max-height:240px;line-height:0;vertical-align:top;pointer-events:auto;outline:none;-webkit-tap-highlight-color:transparent;&:focus {outline:none;}&:active {scale:1;}\n            @media (hover: hover) and (pointer: fine) {&:hover {background:none;}\n            }}}\n\n    /* Focus extensionが付与するクラスで選択状態を表現 */.node-image.is-node-focused .editor-image {outline:2px solid var(--theme, #2196f3);outline-offset:-1px;}\n\n    /* ドラッグ状態での追加スタイル */.editor-image-button[data-dragging=\"true\"].svelte-xptkcy .editor-image:where(.svelte-xptkcy) {opacity:0.3;scale:0.95;transition:all 0.2s ease;}\n\n    /* 画像要素 */img.editor-image.svelte-xptkcy {display:block;max-width:100%;max-height:240px;min-width:100px;min-height:100px;object-fit:cover;width:auto;border:1px solid var(--border);border-radius:6px;cursor:pointer;outline:none;transition:opacity 0.2s ease;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;&.image-loading {opacity:0;transition:opacity 0.3s ease;}&:not(.image-loading) {opacity:1;}}\n\n    /* プレースホルダー状態のボタン */.editor-image-button.is-placeholder.svelte-xptkcy {display:flex;align-items:center;justify-content:center;min-width:100px;min-height:100px;max-width:100%;border:1px solid var(--border);border-radius:6px;background:var(--bg-input);cursor:default;}\n\n    /* 画像読み込み中（プレースホルダー表示中）はレイアウトに影響させない */.editor-image-button.is-placeholder.svelte-xptkcy img.editor-image.image-loading:where(.svelte-xptkcy) {position:absolute;opacity:0;}\n\n    /* タッチデバイス用 */\n    @media (hover: none) {.editor-image-button.svelte-xptkcy {cursor:default;}.editor-image-button.svelte-xptkcy:active {cursor:default;}\n    }\n\n    /* 改善されたドロップゾーンスタイル（シンプルなバーのみ） */.drop-zone-indicator {min-height:0;margin:0;border-radius:3px;opacity:1;position:relative;z-index:1000;cursor:pointer;display:flex;align-items:center;justify-content:center;width:100%;height:fit-content;padding:10px 0;background:none;border:none;box-shadow:none;}.drop-zone-bar {width:90%;max-width:260px;height:6px;border-radius:9999px;background:dodgerblue;margin:0 auto;transition:opacity 80ms ease,\n            transform 80ms ease;}\n\n    /* 入る位置（強調中のバー）が分かるよう、ほかのバーは薄くする */.drop-zone-indicator:not(.custom-emoji-drop-zone):not(.drop-zone-hover) .drop-zone-bar {opacity:0.35;}.drop-zone-hover .drop-zone-bar {background:var(--yellow);outline:2px solid var(--yellow);}.drop-zone-indicator:not(.custom-emoji-drop-zone).drop-zone-hover .drop-zone-bar {max-width:none;transform:scaleY(1.3);}\n\n    /* ドラッグプレビュー用のクラス */.drag-preview {position:fixed;pointer-events:none;z-index:9999;transform-origin:center center;transition:transform 120ms ease,\n            opacity 120ms ease;border-radius:6px;box-shadow:0 4px 16px rgba(0, 0, 0, 0.12);background:white;}"
};
function Lw(r, a) {
	t(a, !0), f(r, Iw);
	let o = () => de(Se, "$_", s), [s, l] = oe(), d = pE, p = mE, m = he(void 0), h = O_(), g = Me(), _ = k(() => Le(a.node.attrs)), y = k(() => !E(_) && !!a.node.attrs.src), b = k(() => E(_) || E(y) && !h.isLoaded), x = he(null), S = k(() => a.node.attrs.alt ? a.node.attrs.alt : o()("imageNode.default_alt")), T = k(() => E(x)?.displayWidth ?? 240), te = k(() => E(x)?.displayHeight ?? 160);
	me(() => {
		let e = a.node.attrs.src;
		if (!e) return;
		let t = Ze.value[e];
		if (t) {
			j(x, t, !0);
			return;
		}
		let n = Ge(a.node.attrs.dim);
		if (n) {
			let t = Ue(n.width, n.height);
			j(x, t, !0), Ze.update((n) => ({
				...n,
				[e]: t
			}));
		}
	});
	function ne(e, t = !1) {
		Ve(e, t, d.isDragging, E(_), a.selected, p.justSelected, a.node.attrs.src, E(S), a.node.attrs.id, a.getPos) && !a.selected && (p.justSelectedTimeout && clearTimeout(p.justSelectedTimeout), p.justSelected = !0, p.justSelectedTimeout = setTimeout(() => {
			p.justSelected = !1, p.justSelectedTimeout = null;
		}, 400));
	}
	let { cleanup: O } = Mw({
		getButtonElement: () => E(m),
		getPos: () => a.getPos(),
		dragState: d,
		getIsPlaceholder: () => E(_),
		getNodeAttrs: () => a.node.attrs,
		handleInteraction: ne
	});
	function ie(e) {
		ne(e, !1);
	}
	let { handleDragStart: se, handleDragEnd: le } = Nw({
		nodeType: "image",
		getPos: () => a.getPos(),
		getNodeAttrs: () => a.node.attrs,
		dragState: d
	});
	function ue(e) {
		e.preventDefault();
	}
	fe(() => {
		O(), p.justSelectedTimeout && clearTimeout(p.justSelectedTimeout), Object.assign(pE, {
			isDragging: !1,
			longPressTimeout: null,
			startTarget: null,
			preview: null
		}), Object.assign(mE, {
			justSelected: !1,
			justSelectedTimeout: null
		});
	}), S_(r, {
		children: (t, r) => {
			var s = Fw(), l = ce(s);
			let f;
			var p = ce(l), _ = (e) => {
				{
					let t = k(() => o()("imageNode.uploading"));
					_t(e, {
						get text() {
							return E(t);
						},
						showLoader: !0
					});
				}
			};
			v(p, (e) => {
				E(b) && e(_);
			});
			var x = w(p, 2), D = (t) => {
				var r = Pw();
				let i;
				re(() => {
					A(r, "src", a.node?.attrs?.src), A(r, "alt", E(S)), i = n(r, 1, "editor-image svelte-xptkcy", null, i, { "image-loading": !h.isLoaded });
				}), C("load", r, function(...e) {
					h.handleLoad?.apply(this, e);
				}), C("error", r, function(...e) {
					h.handleError?.apply(this, e);
				}), e("contextmenu", r, ue), ae(r), u(t, r);
			};
			v(x, (e) => {
				E(y) && e(D);
			}), c(l), ee(l, (e) => j(m, e), () => E(m));
			var ne = w(l, 2), O = (e) => {
				{
					let t = k(() => o()("imageContextMenu.delete")), n = k(() => o()("imageContextMenu.copyUrl")), r = k(() => o()("imageContextMenu.copySuccess"));
					D_(e, {
						get src() {
							return a.node.attrs.src;
						},
						get onDelete() {
							return a.deleteNode;
						},
						get deleteAriaLabel() {
							return E(t);
						},
						get copyAriaLabel() {
							return E(n);
						},
						get copySuccessMessage() {
							return E(r);
						},
						layout: "editor-image"
					});
				}
			};
			v(ne, (e) => {
				E(b) || e(O);
			}), c(s), re(() => {
				f = n(l, 1, "editor-image-button svelte-xptkcy", null, f, { "is-placeholder": E(b) }), i(l, E(b) ? `width: ${E(T)}px; aspect-ratio: ${E(T)} / ${E(te)};` : void 0), A(l, "data-dragging", d.isDragging), A(l, "aria-label", E(S)), A(l, "draggable", !g);
			}), e("click", l, ie), C("dragstart", l, se), C("dragend", l, le), C("dragover", l, function(...e) {
				(g ? (e) => e.preventDefault() : void 0)?.apply(this, e);
			}), C("drop", l, function(...e) {
				(g ? (e) => e.preventDefault() : void 0)?.apply(this, e);
			}), u(t, s);
		},
		$$slots: { default: !0 }
	}), D(), l();
}
h(["click", "contextmenu"]);
function Rw() {
	if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
	if (globalThis.crypto?.getRandomValues) {
		let e = globalThis.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
		e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
		let t = [...e].map((e) => e.toString(16).padStart(2, "0"));
		return `${t.slice(0, 4).join("")}-${t.slice(4, 6).join("")}-${t.slice(6, 8).join("")}-${t.slice(8, 10).join("")}-${t.slice(10).join("")}`;
	}
	return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function zw(e, t) {
	if (e !== "all") return e;
	let { nodeExtensions: n } = Wf(t);
	return n.map((e) => e.name).filter((e) => e !== "doc" && e !== "text");
}
function Bw(e) {
	return e == null || e === "";
}
function Vw(e, t) {
	for (let n = 0; n < e.childCount; n += 1) {
		let r = e.child(n);
		if (t.has(r.type.name) || r.content.size > 0 && Vw(r.content, t)) return !0;
	}
	return !1;
}
function Hw(e, t, n) {
	for (let r of e) if (r.docChanged) {
		for (let e of r.steps) if (!(e instanceof Br || e instanceof Vr || e instanceof Wr || e instanceof Gr || e instanceof Li)) {
			if (e instanceof Kr || e instanceof qr) {
				if (e.slice.size > 0 && Vw(e.slice.content, t)) return !0;
			} else if (e instanceof Ii) {
				if (e.attr === n) return !0;
			} else return !0;
		}
	}
	return !1;
}
var Uw = J.create({
	name: "uniqueID",
	priority: 1e4,
	addOptions() {
		return {
			attributeName: "id",
			types: [],
			generateID: () => Rw(),
			filterTransaction: null,
			updateDocument: !0
		};
	},
	addGlobalAttributes() {
		return [{
			types: zw(this.options.types, this.extensions),
			attributes: { [this.options.attributeName]: {
				default: null,
				parseHTML: (e) => e.getAttribute(`data-${this.options.attributeName}`),
				renderHTML: (e) => {
					let t = e[this.options.attributeName];
					return Bw(t) ? {} : { [`data-${this.options.attributeName}`]: t };
				}
			} }
		}];
	},
	onCreate() {
		if (!this.options.updateDocument) return;
		let { state: e, view: t } = this.editor, n = new Set(zw(this.options.types, this.editor.extensionManager.extensions));
		if (n.size === 0) return;
		let { attributeName: r, generateID: i } = this.options, a = /* @__PURE__ */ new Set(), o = e.tr;
		Af(e.doc, (e) => n.has(e.type.name)).forEach(({ node: e, pos: t }) => {
			let n = e.attrs[r];
			if (Bw(n) || a.has(n)) {
				let n = i({
					node: e,
					pos: t
				});
				o.setNodeMarkup(t, void 0, {
					...e.attrs,
					[r]: n
				}), a.add(n);
			} else a.add(n);
		}), o.steps.length && (o.setMeta("addToHistory", !1), t.dispatch(o));
	},
	addProseMirrorPlugins() {
		if (!this.options.updateDocument) return [];
		let e = new Set(zw(this.options.types, this.editor.extensionManager.extensions));
		return [new z({
			key: new B("uniqueID"),
			appendTransaction: (t, n, r) => {
				let i = t.some((e) => e.docChanged), a = t.some((e) => e.getMeta("__uniqueIDTransaction")), o = this.options.filterTransaction ? t.some((e) => !this.options.filterTransaction?.(e)) : !1;
				if (!i || a || o || e.size === 0) return;
				let { attributeName: s, generateID: c } = this.options;
				if (!Hw(t, e, s) || n.doc.eq(r.doc)) return;
				let l = /* @__PURE__ */ new Set(), u = r.tr;
				if (Af(r.doc, (t) => e.has(t.type.name)).forEach(({ node: e, pos: t }) => {
					let n = u.doc.nodeAt(t)?.attrs[s];
					if (Bw(n) || l.has(n)) {
						let n = c({
							node: e,
							pos: t
						});
						u.setNodeMarkup(t, void 0, {
							...e.attrs,
							[s]: n
						}), l.add(n);
					} else l.add(n);
				}), u.steps.length) return u.setStoredMarks(r.tr.storedMarks), u.setMeta("__uniqueIDTransaction", !0), u.setMeta("addToHistory", !1), u;
			}
		})];
	}
}), Ww = new B("editorInputGuard"), Gw = J.create({
	name: "editorInputGuard",
	addOptions: () => ({
		isInputBlocked: () => !1,
		compositionController: void 0,
		isCompositionInputAllowed: () => !1
	}),
	addProseMirrorPlugins() {
		let e = this.options.compositionController;
		return [new z({
			key: Ww,
			state: {
				init: () => ({ idsByGeneration: /* @__PURE__ */ new Map() }),
				apply: (t, n) => {
					let r = t.getMeta("composition");
					return r === void 0 || !e ? n : { idsByGeneration: /* @__PURE__ */ new Map([[e.getCurrentGeneration(), r]]) };
				}
			},
			filterTransaction: (t, n) => {
				if (!t.docChanged || !this.options.isInputBlocked()) return !0;
				if (e) {
					let r = e.decideTransaction({
						transaction: t,
						observerState: Ww.getState(n) ?? { idsByGeneration: /* @__PURE__ */ new Map() }
					});
					if (r !== "default") return r === "allow";
				}
				return !!(this.options.isCompositionInputAllowed?.() && t.getMeta("composition") !== void 0);
			}
		})];
	}
});
function Kw(e, t) {
	return e.isComposing || e.keyCode === 229 || !!t?.composing;
}
var qw = new B("reactionInput");
function Jw(e) {
	return qw.getState(e.state) === !0;
}
var Yw = J.create({
	name: "reactionInput",
	addOptions: () => ({
		isActive: () => !1,
		getInputMode: () => "singleValue"
	}),
	addProseMirrorPlugins() {
		let e = null, t;
		return [new z({
			key: qw,
			state: {
				init: () => !1,
				apply: (e, t) => e.getMeta(qw)?.composing ?? t
			},
			filterTransaction: (e, t) => !e.docChanged || !this.options.isActive() || e.getMeta(qw)?.rollback || cd(e) || qw.getState(t) ? !0 : jt(t.doc, e.doc, this.options.getInputMode()),
			view: (n) => {
				let r = n.dom.ownerDocument.defaultView, i = () => {
					this.options.isActive() && (t !== void 0 && r.cancelAnimationFrame(t), e = {
						doc: n.state.doc,
						selection: n.state.selection
					}, n.dispatch(n.state.tr.setMeta(qw, { composing: !0 }).setMeta("addToHistory", !1)));
				}, a = () => {
					e && (t = r.requestAnimationFrame(() => {
						t = void 0;
						let r = e;
						e = null;
						let i = n.state.tr.setMeta(qw, {
							composing: !1,
							rollback: !0
						}).setMeta("addToHistory", !1);
						r && this.options.isActive() && !jt(r.doc, n.state.doc, this.options.getInputMode()) && (i.replaceWith(0, i.doc.content.size, r.doc.content), i.setSelection(I.fromJSON(i.doc, r.selection.toJSON()))), n.dispatch(i);
					}));
				};
				return n.dom.addEventListener("compositionstart", i, !0), n.dom.addEventListener("compositionend", a, !0), { destroy() {
					n.dom.removeEventListener("compositionstart", i, !0), n.dom.removeEventListener("compositionend", a, !0), t !== void 0 && r.cancelAnimationFrame(t), e = null;
				} };
			}
		})];
	}
}), Xw = l("<span class=\"profile-mention-avatar svelte-12mq11z\" aria-hidden=\"true\"><!></span> <span class=\"profile-mention-label svelte-12mq11z\"> </span> <small class=\"svelte-12mq11z\"> </small>", 1), Zw = {
	hash: "svelte-12mq11z",
	code: ".profile-mention-suggestion {--profile-mention-avatar-size: 32px;--suggestion-command-item-columns: var(--profile-mention-avatar-size) minmax(0, 1fr) auto;}.profile-mention-avatar.svelte-12mq11z {width:var(--profile-mention-avatar-size);height:var(--profile-mention-avatar-size);pointer-events:none;}.profile-mention-avatar.svelte-12mq11z .suggestion-mention-avatar-root {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.profile-mention-avatar.svelte-12mq11z .suggestion-mention-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.profile-mention-label.svelte-12mq11z {min-width:0;max-width:16rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}small.svelte-12mq11z {opacity:0.7;}"
};
function Qw(e, n) {
	t(n, !0), f(e, Zw);
	let r = he(void 0);
	function i() {
		E(r)?.moveDown();
	}
	function a() {
		E(r)?.moveUp();
	}
	function o() {
		return E(r)?.confirmSelection() ?? !1;
	}
	function s() {
		E(r)?.resetIndex();
	}
	var l = {
		moveDown: i,
		moveUp: a,
		confirmSelection: o,
		resetIndex: s
	};
	return ee(Tv(e, {
		get items() {
			return n.items;
		},
		getKey: (e) => e.pubkey,
		getValue: (e) => e.pubkey,
		get onSelect() {
			return n.onSelect;
		},
		rootClass: "profile-mention-suggestion",
		itemClass: "profile-mention-suggestion-item",
		children: (e, t = d) => {
			let r = k(() => n.readProfile?.(t().pubkey));
			var i = Xw(), a = O(i), o = ce(a);
			{
				let e = k(() => E(r)?.displayName), n = k(() => E(r)?.name), i = k(() => E(r)?.picture);
				it(o, {
					get pubkeyHex() {
						return t().pubkey;
					},
					get displayName() {
						return E(e);
					},
					get name() {
						return E(n);
					},
					get src() {
						return E(i);
					},
					fallbackAriaLabel: "",
					rootClassName: "suggestion-mention-avatar-root",
					imageClassName: "suggestion-mention-avatar-image"
				});
			}
			c(a);
			var s = w(a, 2), l = T(s), f = w(s, 2), p = T(f, !0);
			re((e, t) => {
				_(l, `@${e ?? ""}`), _(p, t);
			}, [() => xt(t().label), () => Ee(t().pubkey)]), u(e, i);
		},
		$$slots: { default: !0 }
	}), (e) => j(r, e, !0), () => E(r)), D(l);
}
var $w = l("<span class=\"mention-avatar svelte-17wr8uu\" aria-hidden=\"true\"><!></span>"), eT = l("<!><span> </span>", 1), tT = {
	hash: "svelte-17wr8uu",
	code: ".mention-avatar.svelte-17wr8uu {display:inline-block;width:var(--post-editor-line-height, 1.5em);height:var(--post-editor-line-height, 1.5em);margin-inline-end:0.25em;vertical-align:top;pointer-events:none;}.mention-avatar.svelte-17wr8uu .inline-mention-avatar-root {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.mention-avatar.svelte-17wr8uu .inline-mention-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}"
};
function nT(e, n) {
	t(n, !0), f(e, tT);
	let r = k(() => n.extension.options.profileSource), i = k(() => vt(n.node.attrs.uri)), a = k(() => xt(n.node.attrs.label)), o = k(() => E(i) ? E(r)?.readProfile(E(i).pubkey) : null);
	me(() => {
		if (!E(i) || !E(r)) return;
		let e = E(i), t = E(r).getInlineLoader(), n = new AbortController();
		return se(() => {
			t(e, n.signal).catch(() => void 0);
		}), () => n.abort();
	}), S_(e, {
		as: "span",
		class: "editor-profile-mention",
		get "data-nostr-mention"() {
			return n.node.attrs.uri;
		},
		contenteditable: "false",
		children: (e, t) => {
			var n = eT(), s = O(n), l = (e) => {
				var t = $w(), n = ce(t);
				{
					let e = k(() => E(o)?.displayName), t = k(() => E(o)?.name), r = k(() => E(o)?.picture);
					it(n, {
						get pubkeyHex() {
							return E(i).pubkey;
						},
						get displayName() {
							return E(e);
						},
						get name() {
							return E(t);
						},
						get src() {
							return E(r);
						},
						fallbackAriaLabel: "",
						rootClassName: "inline-mention-avatar-root",
						imageClassName: "inline-mention-avatar-image"
					});
				}
				c(t), u(e, t);
			};
			v(s, (e) => {
				E(i) && E(r) && e(l);
			});
			var d = w(s), f = T(d);
			re(() => _(f, `@${E(a) ?? ""}`)), u(e, n);
		},
		$$slots: { default: !0 }
	}), D();
}
var rT = new B("profileMentionSuggestion"), iT = /^[@＠]/u;
function aT({ $position: e }) {
	let t = e.nodeBefore?.text;
	if (!t) return null;
	let n = Math.max(0, t.length - 256);
	for (let r = t.length - 1; r >= n; r--) if (iT.test(t.charAt(r)) && (r === 0 || /[ \t\u3000]/.test(t[r - 1]))) {
		let n = t.slice(r + 1);
		return n.trim() ? {
			range: {
				from: e.pos - t.length + r,
				to: e.pos
			},
			query: n,
			text: t.slice(r)
		} : null;
	}
	return null;
}
function oT(e, t, n = e.state.selection) {
	if (!e.isEditable || !e.schema.nodes.profileMention) return !1;
	let r = e.state.doc.resolve(n.from).nodeBefore, i = e.state.doc.resolve(n.to).nodeAfter, a = r?.type.name === "profileMention" || /\S$/.test(r?.text ?? ""), o = /^\s/.test(i?.text ?? "") ? [] : [{
		type: "text",
		text: " "
	}];
	return e.commands.insertContentAt(n, [
		...a ? [{
			type: "text",
			text: " "
		}] : [],
		{
			type: St,
			attrs: {
				uri: yt(t),
				label: xt(t.label)
			}
		},
		...o
	]);
}
var sT = Y.create({
	name: St,
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !1,
	addOptions() {
		return {
			getItems: () => [],
			canSuggest: () => !0
		};
	},
	addAttributes() {
		return {
			uri: {
				default: "",
				rendered: !1
			},
			label: {
				default: "",
				rendered: !1
			}
		};
	},
	parseHTML() {
		return [{
			tag: `span[${wt}]`,
			getAttrs: (e) => {
				let t = vt(e.getAttribute(wt));
				return t ? {
					uri: yt(t),
					label: xt(e.textContent?.replace(/^@/, "") ?? "") || Ct(t.pubkey)
				} : !1;
			}
		}];
	},
	renderHTML({ node: e }) {
		return [
			"span",
			{
				[wt]: e.attrs.uri,
				class: "editor-profile-mention"
			},
			`@${xt(e.attrs.label)}`
		];
	},
	renderText({ node: e }) {
		return e.attrs.uri;
	},
	addNodeView() {
		return v_(nT);
	},
	addProseMirrorPlugins() {
		let e = Vv({
			component: Qw,
			className: "profile-mention-suggestion-popover",
			getProps: ({ items: e, command: t }) => ({
				items: e,
				onSelect: t,
				readProfile: this.options.profileSource?.readProfile
			})
		});
		return [Sv({
			editor: this.editor,
			pluginKey: rT,
			char: "@",
			findSuggestionMatch: aT,
			allow: () => this.options.canSuggest(),
			render: () => {
				let t = e(), n, r = (e) => {
					n?.();
					let r;
					n = S(() => {
						me(() => {
							let n = this.options.canSuggest() ? this.options.getItems(e.query) : [];
							r?.length === n.length && n.every((e, t) => {
								let n = r[t];
								return e.pubkey === n.pubkey && e.label === n.label && e.relayHints === n.relayHints;
							}) || (r = n, se(() => t.onUpdate({
								...e,
								items: n
							})));
						});
					});
				};
				return {
					onBeforeStart: r,
					onBeforeUpdate: r,
					onExit: () => {
						n?.(), n = void 0, t.onExit();
					},
					onKeyDown: (e) => !Kw(e.event, e.view) && t.onKeyDown(e)
				};
			},
			command: ({ editor: e, range: t, props: n }) => {
				if (!this.options.canSuggest()) return;
				let r = e.state.selection;
				if (!r.empty || r.from !== t.to) return;
				let i = e.state.doc.textBetween(t.from, t.to);
				if (!iT.test(i)) return;
				let a = this.options.getItems(i.slice(1)).find((e) => e.pubkey === n.pubkey);
				a && oT(e, a, t);
			}
		})];
	}
}), cT = l("<p class=\"poll-quote-question svelte-kjvtsg\"> </p>"), lT = l("<!> <!>", 1), uT = l("<p class=\"poll-quote-unavailable svelte-kjvtsg\"> </p>"), dT = l("<div class=\"poll-quote-container svelte-kjvtsg\"><div data-testid=\"poll-quote-card\"><div class=\"poll-quote-header svelte-kjvtsg\"><span class=\"svg-icon poll-quote-icon svelte-kjvtsg\" aria-hidden=\"true\"></span> <span class=\"poll-quote-label\"> </span></div> <!></div> <!></div>"), fT = {
	hash: "svelte-kjvtsg",
	code: ".poll-quote-node[data-node-view-wrapper] {display:block;margin:6px 0;}.poll-quote-container.svelte-kjvtsg {position:relative;}.poll-quote-card.svelte-kjvtsg {position:relative;display:flex;flex-direction:column;gap:8px;min-width:0;\n        /* 右上のコピー・削除ボタン（50px）と重ならないように右側を空ける */padding-block:12px;padding-inline:14px 62px;\n        /* ボタン 2 つ（6 + 50 + 6 + 50 + 6）が収まる高さ */min-height:118px;border:1px solid var(--border);border-inline-start:4px solid var(--theme);\n        /* 左の緑の線を真っすぐにするため、左側の角は丸めない */border-radius:0 6px 6px 0;background:var(--bg-input);box-sizing:border-box;cursor:grab;user-select:none;-webkit-touch-callout:none;-webkit-user-select:none;}\n\n    /* NodeView の外側要素（.node-pollQuote）が選択状態の class を受け取る */.node-pollQuote.ProseMirror-selectednode .poll-quote-card.svelte-kjvtsg {outline:2px solid var(--theme);outline-offset:1px;}.poll-quote-header.svelte-kjvtsg {display:flex;align-items:center;gap:6px;color:var(--theme);\n        /* エディターの文字サイズ設定に追従させる */font-size:0.7em;font-weight:600;}.poll-quote-icon.svelte-kjvtsg {--svg: var(--theme);width:1.5em;height:1.5em;mask-image:var(--ehagaki-icon-696e736572745f63686172745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.poll-quote-question.svelte-kjvtsg {margin:0;font-size:1em;font-weight:600;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;}.poll-quote-unavailable.svelte-kjvtsg {margin:0;color:var(--text-muted);font-size:0.75em;}.poll-quote-card.dragging.svelte-kjvtsg {opacity:0.5;}.drag-preview.poll-quote-drag-preview {display:flex;align-items:center;gap:6px;max-width:220px;padding:8px 12px;border:1px solid var(--border);border-inline-start:4px solid var(--theme);border-radius:0 6px 6px 0;background:var(--bg-input);color:var(--text);font-size:0.875rem;font-weight:600;opacity:0.95;box-sizing:border-box;}.poll-quote-drag-preview-icon {--svg: var(--theme);flex:0 0 auto;width:18px;height:18px;mask-image:var(--ehagaki-icon-696e736572745f63686172745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.poll-quote-drag-preview-text {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}"
};
function pT(e, r) {
	t(r, !0), f(e, fT);
	let i = () => de(Se, "$_", a), [a, o] = oe(), s = Me(), l = he(void 0), d = b({
		isDragging: !1,
		longPressTimeout: null,
		startTarget: null,
		startPos: {
			x: 0,
			y: 0
		},
		preview: null
	}), p = k(() => At(r.node.attrs)), m = k(() => E(p) ? Pt(E(p).uri) : null), h = k(() => !!E(p) && (!!E(p).question || E(p).options.length > 0));
	function g() {
		r.editor.isEditable && r.deleteNode();
	}
	function y() {
		let e = r.getPos();
		typeof e == "number" && r.editor.commands.setNodeSelection(e);
	}
	function x(e, t) {
		t && !d.isDragging && y();
	}
	function S(e, t, n) {
		let r = document.createElement("div");
		r.className = "drag-preview poll-quote-drag-preview";
		let a = document.createElement("span");
		a.className = "svg-icon poll-quote-drag-preview-icon";
		let o = document.createElement("span");
		o.className = "poll-quote-drag-preview-text", o.textContent = E(p)?.question || i()("poll.quote.label"), r.append(a, o), ve().overlayTarget.appendChild(r);
		let s = r.getBoundingClientRect();
		return r.style.left = `${t - s.width / 2}px`, r.style.top = `${n - s.height / 2}px`, r;
	}
	let { cleanup: te } = Mw({
		getButtonElement: () => r.editor.isEditable ? E(l) : void 0,
		getPos: () => r.getPos(),
		dragState: d,
		getIsPlaceholder: () => !1,
		getNodeAttrs: () => r.node.attrs,
		handleInteraction: x,
		nodeType: Mt,
		createPreview: S
	}), { handleDragStart: ne, handleDragEnd: ie } = Nw({
		nodeType: Mt,
		getPos: () => r.getPos(),
		getNodeAttrs: () => r.node.attrs,
		dragState: d,
		canDrag: () => r.editor.isEditable
	});
	fe(() => {
		te(), He(d.preview), d.preview = null;
	}), S_(e, {
		class: "poll-quote-node",
		get "data-nostr-poll"() {
			return r.node.attrs.uri;
		},
		contenteditable: "false",
		children: (e, t) => {
			var a = dT(), o = ce(a);
			let f;
			var y = ce(o), b = w(ce(y), 2), x = T(b, !0);
			c(y);
			var S = w(y, 2), te = (e) => {
				var t = lT(), n = O(t), r = (e) => {
					var t = cT(), n = T(t, !0);
					re(() => _(n, E(p).question)), u(e, t);
				};
				v(n, (e) => {
					E(p).question && e(r);
				});
				var i = w(n, 2);
				{
					let e = k(() => E(m)?.id ?? null), t = k(() => E(m)?.relays ?? []);
					Nt(i, {
						get poll() {
							return E(p);
						},
						get pollId() {
							return E(e);
						},
						get relays() {
							return E(t);
						}
					});
				}
				u(e, t);
			}, D = (e) => {
				var t = uT(), n = T(t, !0);
				re((e) => _(n, e), [() => i()("poll.quote.unavailable")]), u(e, t);
			};
			v(S, (e) => {
				E(h) && E(p) ? e(te) : e(D, -1);
			}), c(o), ee(o, (e) => j(l, e), () => E(l));
			var ae = w(o, 2);
			{
				let e = k(() => i()("poll.quote.delete")), t = k(() => !r.editor.isEditable), n = k(() => i()("poll.quote.copy")), a = k(() => i()("poll.quote.copy_success"));
				D_(ae, {
					get src() {
						return r.node.attrs.uri;
					},
					onDelete: g,
					get deleteAriaLabel() {
						return E(e);
					},
					get deleteDisabled() {
						return E(t);
					},
					get copyAriaLabel() {
						return E(n);
					},
					get copySuccessMessage() {
						return E(a);
					},
					layout: "editor-poll"
				});
			}
			c(a), re((e) => {
				f = n(o, 1, "poll-quote-card svelte-kjvtsg", null, f, { dragging: d.isDragging }), A(o, "draggable", !s && r.editor.isEditable), _(x, e);
			}, [() => i()("poll.quote.label")]), C("dragstart", o, ne), C("dragend", o, ie), u(e, a);
		},
		$$slots: { default: !0 }
	}), D(), o();
}
var mT = new B("pollQuotePaste");
function hT(e) {
	return e.getMeta("paste") === !0 || e.getMeta("uiEvent") === "paste";
}
function gT(e) {
	let t = Infinity, n = -Infinity;
	if (e.mapping.maps.forEach((r, i) => {
		let a = e.mapping.slice(i + 1);
		r.forEach((e, r, i, o) => {
			t = Math.min(t, a.map(i, -1)), n = Math.max(n, a.map(o, 1));
		});
	}), t > n) return [];
	let r = [];
	return e.doc.nodesBetween(t, Math.min(n, e.doc.content.size), (e) => {
		if (e.type.name !== "paragraph") return !1;
		let t = Pt(e.textContent);
		return t && !r.some((e) => e.uri === t.uri) && r.push(t), !1;
	}), r;
}
function _T(e, t) {
	let n = null;
	return e.forEach((e, r) => {
		n || e.type.name !== "paragraph" || Pt(e.textContent)?.uri === t && (n = {
			node: e,
			pos: r
		});
	}), n;
}
function vT(e, t) {
	let { state: n } = e, r = n.schema.nodes[Mt], i = n.schema.nodes.paragraph, a = _T(n.doc, t.uri);
	if (!r || !i || !a) return;
	let o = a.pos + a.node.nodeSize, s = n.selection.from >= a.pos && n.selection.to <= o, c = r.create(t), l = n.tr.replaceWith(a.pos, o, c);
	if (s) {
		let e = a.pos + c.nodeSize;
		l.doc.nodeAt(e)?.type !== i && l.insert(e, i.create()), l.setSelection(L.create(l.doc, e + 1));
	}
	e.dispatch(l);
}
function yT(e) {
	return new z({
		key: mT,
		state: {
			init: () => [],
			apply: (e) => hT(e) ? gT(e) : []
		},
		view: () => {
			let t = new AbortController(), n = /* @__PURE__ */ new Set(), r;
			return {
				update: (i) => {
					let a = mT.getState(i.state);
					if (a && a !== r) {
						r = a;
						for (let r of a) n.has(r.uri) || (n.add(r.uri), e(r, t.signal).catch(() => null).then((e) => {
							n.delete(r.uri), e && !t.signal.aborted && i.editable && vT(i, e);
						}));
					}
				},
				destroy: () => t.abort()
			};
		}
	});
}
var bT = Y.create({
	name: Mt,
	group: "block",
	atom: !0,
	selectable: !0,
	draggable: !1,
	addAttributes() {
		return {
			uri: {
				default: "",
				rendered: !1
			},
			question: {
				default: "",
				rendered: !1
			},
			options: {
				default: [],
				rendered: !1
			},
			pollType: {
				default: "singlechoice",
				rendered: !1
			},
			endsAt: {
				default: null,
				rendered: !1
			}
		};
	},
	parseHTML() {
		return [{
			tag: `span[${Dt}]`,
			getAttrs: (e) => Tt(e.getAttribute("data-nostr-poll"), e.getAttribute("data-poll")) ?? !1
		}];
	},
	renderHTML({ node: e }) {
		let t = e.attrs;
		return [
			"span",
			{
				[Dt]: t.uri,
				[Ot]: Et(t),
				class: "editor-poll-quote"
			},
			t.question || t.uri
		];
	},
	renderText({ node: e }) {
		return e.attrs.uri;
	},
	addOptions() {
		return { resolve: null };
	},
	addNodeView() {
		return v_(pT);
	},
	addProseMirrorPlugins() {
		return this.options.resolve ? [yT(this.options.resolve)] : [];
	}
});
function xT(e, t) {
	let n = e.schema.nodes[Mt];
	if (!n) return !1;
	let r = n.create(t);
	return e.chain().focus().command(({ tr: e }) => {
		let { selection: t } = e, { $from: n } = t, i = n.depth >= 1 ? n.after(1) : t.to;
		return e.insert(i, r), n.depth >= 1 ? e.setSelection(L.create(e.doc, t.from, t.to)) : e.setSelection(t.map(e.doc, e.mapping)), !0;
	}).scrollIntoView().run();
}
var ST = /* @__PURE__ */ new Set([
	"image",
	"video",
	"audio",
	"customEmoji"
]), CT = ".node-image.is-node-focused, .node-video.is-node-focused, .node-audio.is-node-focused, .custom-emoji-wrapper.is-node-focused", wT = ".custom-emoji-picker", TT = J.create({
	name: "shiftEnterToParagraph",
	addKeyboardShortcuts() {
		return { "Shift-Enter": () => this.editor.commands.splitBlock() };
	}
}), ET = [{ modifiers: ["ctrl"] }, { modifiers: ["meta"] }];
function DT(e, t) {
	let n = t.includes("ctrlOrMeta");
	return !((n ? e.ctrlKey === e.metaKey : e.ctrlKey !== t.includes("ctrl")) || !n && e.metaKey !== t.includes("meta") || e.altKey !== t.includes("alt") || e.shiftKey !== t.includes("shift"));
}
var OT = J.create({
	name: "gapCursorFocusReset",
	onSelectionUpdate() {
		let { state: e, view: t } = this.editor, n = e.selection, r = (e) => {
			t.dom.querySelectorAll(CT).forEach((t) => {
				e && t === e || t.classList.remove("is-node-focused");
			});
		};
		if (n instanceof R && ST.has(n.node.type.name)) {
			let e = t.nodeDOM(n.from), i = e?.matches(".node-image, .node-video, .node-audio") ? e : e?.closest(".node-image, .node-video, .node-audio");
			if (i) {
				r(i), i.classList.add("is-node-focused");
				return;
			}
		}
		n instanceof WC, r();
	},
	onCreate() {
		let e = (e) => {
			let { view: t } = this.editor, n = e.target;
			if (t.dom.contains(n) || n.closest(wT)) return;
			t.dom.querySelectorAll(CT).forEach((e) => {
				e.classList.remove("is-node-focused");
			});
			let { state: r } = t, { selection: i } = r;
			if (i instanceof R && ST.has(i.node.type.name)) {
				let e = r.doc.content.size, n = r.doc.resolve(e), i = r.tr.setSelection(L.near(n)).setMeta("addToHistory", !1);
				t.dispatch(i);
			}
		};
		document.addEventListener("mousedown", e), document.addEventListener("touchstart", e), this.editor.__outsideClickHandler = e;
	},
	onDestroy() {
		let e = this.editor, t = e.__outsideClickHandler;
		t && (document.removeEventListener("mousedown", t), document.removeEventListener("touchstart", t), delete e.__outsideClickHandler);
	}
});
function kT(e) {
	let { placeholderText: t, onSubmitPost: n, onCustomEmojiSelect: r, getCustomEmojiItems: i, enterKeyBehavior: a = "newline", hostOwnedLite: o = !1, submitShortcuts: s, onUpdate: c, onCreate: l, onDestroy: u } = e, d = { text: t }, f = () => e.getReactionInputMode?.() === "uploadedShortcode" ? [] : (i ?? ny.options.getItems)();
	return p_({
		extensions: [
			...e.isReactionMode ? [Yw.configure({
				isActive: e.isReactionMode,
				...e.getReactionInputMode ? { getInputMode: e.getReactionInputMode } : {}
			})] : [],
			...!o && e.isInputBlocked ? [Gw.configure({
				isInputBlocked: e.isInputBlocked,
				isCompositionInputAllowed: e.isCompositionInputAllowed,
				compositionController: e.compositionController
			})] : [],
			kw.configure({
				paragraph: { HTMLAttributes: { class: "editor-paragraph" } },
				undoRedo: {
					depth: 100,
					newGroupDelay: 500
				},
				dropcursor: {
					color: "dodgerblue",
					width: 5,
					class: "tiptap-dropcursor"
				},
				heading: !1,
				blockquote: !1,
				bold: !1,
				italic: !1,
				strike: !1,
				code: !1,
				codeBlock: !1,
				bulletList: !1,
				orderedList: !1,
				listItem: !1,
				horizontalRule: !1,
				hardBreak: !1,
				link: !1
			}),
			ES.extend({ renderHTML({ mark: e, HTMLAttributes: t }) {
				return [
					"a",
					{
						...t,
						href: e.attrs.href
					},
					0
				];
			} }).configure({
				HTMLAttributes: {
					class: "preview-link",
					rel: null,
					target: "_blank"
				},
				autolink: !1,
				linkOnPaste: !1,
				defaultProtocol: "https",
				isAllowedUri: (e, t) => {
					if (!t.defaultValidate(e) || e.startsWith("./") || e.startsWith("../")) return !1;
					try {
						let n = new URL(e, `${t.defaultProtocol}://`);
						return t.protocols.includes(n.protocol.replace(":", ""));
					} catch {
						return !1;
					}
				},
				shouldAutoLink: (e) => {
					if (e.length < 8) return !1;
					try {
						return new URL(e).hostname.length > 0 && /^https?:\/\/[a-zA-Z0-9]/.test(e);
					} catch {
						return !1;
					}
				},
				protocols: [{
					scheme: "http",
					optionalSlashes: !1
				}, {
					scheme: "https",
					optionalSlashes: !1
				}]
			}),
			jw.configure({
				HTMLAttributes: { class: "editor-image" },
				allowBase64: !1
			}).extend({
				parseHTML() {
					return [{ tag: "img[src]:not([src^=\"data:\"]):not([data-custom-emoji]):not(.custom-emoji-inline[alt])" }];
				},
				addAttributes() {
					return {
						src: { default: null },
						blurhash: { default: null },
						isPlaceholder: { default: null },
						dim: { default: null },
						size: { default: null },
						uploadProtocol: { default: null },
						alt: { default: null },
						m: { default: null },
						ox: { default: null },
						x: { default: null }
					};
				},
				addNodeView() {
					return v_(Lw);
				}
			}),
			Uw.configure({
				types: [
					"image",
					"video",
					"audio"
				],
				attributeName: "id"
			}),
			nw.configure({
				className: "is-node-focused",
				mode: "all"
			}),
			OT,
			TT,
			Vg.configure({ isMediaConversionDisabled: e.isReactionMode }),
			Hv,
			...e.getProfileMentionItems && !o ? [sT.configure({
				getItems: e.getProfileMentionItems,
				profileSource: e.profileMentionSource,
				canSuggest: () => !e.isReactionMode?.() && !e.isInputBlocked?.()
			})] : [],
			P_,
			B_,
			...o ? [] : [bT.configure({ resolve: e.resolvePollQuote ?? null })],
			ny.configure({ getItems: f }),
			yy.configure({
				onSelectEmoji: r,
				getItems: f
			}),
			Cy,
			rv,
			Jg.configure({
				isMediaConversionDisabled: e.isReactionMode,
				onReactionImageUrls: e.onReactionImageUrls
			}),
			u_,
			uy,
			d_,
			ov,
			xw.configure({
				placeholder: () => d.text,
				emptyEditorClass: "is-editor-empty",
				showOnlyWhenEditable: !0,
				showOnlyCurrent: !0,
				includeChildren: !1
			})
		],
		enablePasteRules: ["clipboardExtension", "customEmoji"],
		content: {
			type: "doc",
			content: [{ type: "paragraph" }]
		},
		editorProps: {
			attributes: {
				class: "tiptap-editor",
				...a === "submit" ? { enterkeyhint: "send" } : {}
			},
			handleClickOn(e, t, n, r, i, a) {
				let o = i.target;
				for (; o && o !== e.dom;) {
					if (o.tagName === "A" && o.hasAttribute("href")) return i.ctrlKey || i.metaKey ? !1 : (i.preventDefault(), !0);
					o = o.parentElement;
				}
				return !1;
			},
			handleKeyDown: (e, t) => {
				if (o) {
					if (t.key !== "Enter" && t.key !== "NumpadEnter" || Kw(t, e)) return !1;
					let r = (s === void 0 ? ET : s).find((e) => DT(t, e.modifiers));
					return r ? (t.preventDefault(), r.id === void 0 ? n() : n({ shortcutId: r.id }), !0) : t.ctrlKey || t.metaKey || t.altKey || t.shiftKey ? !1 : a === "submit" && (t.preventDefault(), n(), !0);
				}
				return (t.ctrlKey || t.metaKey) && (t.key === "Enter" || t.key === "NumpadEnter") ? !Kw(t, e) && (t.preventDefault(), n(), !0) : !1;
			}
		},
		onCreate({ editor: e }) {
			e.__placeholderState = d, window.__currentEditor = e, l?.(e);
		},
		onUpdate() {
			c?.();
		},
		onDestroy() {
			delete window.__currentEditor, u?.();
		}
	});
}
function AT(e, t) {
	if (!e) return;
	let n = e, r = Array.from(e.view.dom.querySelectorAll("[data-placeholder]")), i = r.some((e) => e.getAttribute("data-placeholder") !== t);
	if (n.__placeholderState?.text === t && !i) return;
	n.__placeholderState && (n.__placeholderState.text = t);
	let a = e.extensionManager.extensions.find((e) => e.name === "placeholder");
	a && a.options && (a.options.placeholder = n.__placeholderState ? () => n.__placeholderState?.text ?? t : t, r.forEach((e) => {
		e.setAttribute("data-placeholder", t);
	}), e.view.dispatch(e.state.tr.setMeta("addToHistory", !1)));
}
var jT = 3e3;
function MT(e, t = jT) {
	return typeof e.decode == "function" ? new Promise((n) => {
		let r = setTimeout(n, t);
		e.decode().catch(() => void 0).then(() => {
			clearTimeout(r), n();
		});
	}) : Promise.resolve();
}
async function NT(e) {
	if (!e.url) throw Error("url is required for imeta tag");
	if (!e.m) throw Error("m (MIME type) is required for imeta tag");
	let t = e.dim;
	if (!t && e.url) try {
		t = await new Promise((t) => {
			let n = new window.Image();
			n.onload = () => {
				t(`${n.naturalWidth}x${n.naturalHeight}`);
			}, n.onerror = () => t(void 0), n.src = e.url;
		});
	} catch {
		t = void 0;
	}
	let n = {
		content: e.content || "",
		url: e.url,
		m: e.m,
		x: e.x || "",
		ox: e.ox && e.uploadProtocol !== "blossom" ? e.ox : "",
		...e.size === void 0 ? {} : { size: String(e.size) },
		...t === void 0 ? {} : { dim: t },
		...e.blurhash === void 0 ? {} : { blurhash: e.blurhash },
		...e.thumb === void 0 ? {} : { thumb: e.thumb },
		...e.image === void 0 ? {} : { image: e.image },
		...e.summary === void 0 ? {} : { summary: e.summary },
		...e.alt === void 0 ? {} : { alt: e.alt },
		...e.fallback === void 0 ? {} : { fallback: e.fallback }
	};
	e.x && (n.x = e.x);
	let r = (await import("./nip94-BbPZGLby.js")).generateEventTemplate(n), i = [`url ${e.url}`];
	for (let e of r.tags) {
		let [t, ...n] = e;
		if (t === "url") continue;
		let r = n.join(" ").trim();
		r && i.push(`${t} ${r}`);
	}
	return ["imeta", ...i];
}
async function PT(e, t = Qt) {
	try {
		if (t()) return null;
		let n = await new Promise((t, n) => {
			let r = URL.createObjectURL(e), i = new window.Image();
			i.onload = () => {
				URL.revokeObjectURL(r), t(i);
			}, i.onerror = (e) => {
				URL.revokeObjectURL(r), n(e);
			}, i.src = r;
		});
		if (t() || (await MT(n), t())) return null;
		let r = document.createElement("canvas");
		r.width = Math.min(n.width, 64), r.height = Math.min(n.height, 64);
		let i = r.getContext("2d");
		if (!i) return null;
		i.drawImage(n, 0, 0, r.width, r.height);
		let a = i.getImageData(0, 0, r.width, r.height), { encode: o } = await import("./esm-CyjjVGlx.js").then((e) => e.t);
		return o(a.data, a.width, a.height, 4, 4);
	} catch {
		return null;
	}
}
async function FT(e) {
	try {
		return URL.createObjectURL(e);
	} catch {
		return null;
	}
}
async function IT(e, t) {
	return await PT(e, t);
}
function LT(e) {
	let t = {};
	return e?.state?.doc && e.state.doc.descendants((e) => {
		e.type?.name === "image" && typeof e.attrs?.src == "string" && typeof e.attrs?.blurhash == "string" && !e.attrs?.isPlaceholder && !e.attrs.src.startsWith("placeholder-") && (t[e.attrs.src] = e.attrs.blurhash);
	}), t;
}
function RT(e) {
	return zT(e) ?? "image/jpeg";
}
function zT(e) {
	let t = {
		jpg: "image/jpeg",
		jpeg: "image/jpeg",
		png: "image/png",
		gif: "image/gif",
		webp: "image/webp",
		avif: "image/avif",
		bmp: "image/bmp",
		svg: "image/svg+xml"
	}, n = e;
	try {
		n = new URL(e).pathname;
	} catch {
		n = e.split(/[?#]/)[0];
	}
	let r = n.split(".").pop()?.toLowerCase() ?? "";
	return Object.hasOwn(t, r) ? t[r] : void 0;
}
async function BT(e) {
	try {
		let t = await fetch(e);
		if (!t.ok) return null;
		let n = await t.arrayBuffer(), r = await crypto.subtle.digest("SHA-256", n);
		return Array.from(new Uint8Array(r)).map((e) => e.toString(16).padStart(2, "0")).join("");
	} catch (e) {
		return console.warn("Failed to calculate image hash:", e), null;
	}
}
function VT(e, t, n) {
	if (e.length === 0) return "";
	if (e.length === 1) {
		let r = e[0].errorCode;
		return r ? n?.(r) || e[0].error || t : e[0].error || t;
	}
	return `${e.length}個のファイルのアップロードに失敗しました`;
}
function HT(e) {
	let t = `postComponent.${e}_insert_failed`;
	try {
		return ne(Se)(t);
	} catch {
		return t;
	}
}
function UT(e, t) {
	if (t.placeholderId !== void 0) {
		let n = e.findIndex((e) => e.placeholderId === t.placeholderId);
		return {
			matched: e[n],
			matchedIndex: n
		};
	}
	let n, r = -1;
	return t.sizeInfo?.originalFilename && (r = e.findIndex((e) => e.file.name === t.sizeInfo.originalFilename), r !== -1 && (n = e[r])), !n && e.length > 0 && (n = e[0], r = 0), {
		matched: n,
		matchedIndex: r
	};
}
function WT(e) {
	return VT(e, "postComponent.upload_failed");
}
function GT(e, t, n, r) {
	e.update((e) => {
		let i = { ...e };
		return delete i[t], n && r && (i[n] = r), i;
	});
}
function KT(e, t) {
	return {
		onAborted: e,
		onFailure: e,
		onRemaining: e,
		onSuccess: t
	};
}
function qT(e, t) {
	et.removeItem(e), GT(t, e);
}
function JT(e) {
	return {
		mFromServer: typeof e.m == "string" ? e.m : void 0,
		altFromServer: typeof e.alt == "string" ? e.alt : void 0,
		serverBlurhash: typeof e.blurhash == "string" ? e.blurhash : typeof e.b == "string" ? e.b : void 0,
		oxFromServer: typeof e.ox == "string" ? e.ox : typeof e.o == "string" ? e.o : void 0,
		xFromServer: typeof e.x == "string" ? e.x : void 0,
		dimFromServer: typeof e.dim == "string" ? e.dim : void 0,
		sizeFromServer: typeof e.size == "number" || typeof e.size == "string" ? e.size : void 0
	};
}
function YT(e) {
	if (typeof e == "number" && Number.isFinite(e) && e > 0) return e;
	if (typeof e == "string") {
		let t = Number(e);
		if (Number.isFinite(t) && t > 0) return t;
	}
}
function XT(e, t, n) {
	if (e.dimensions) return e.dimensions;
	let r = Ge(t);
	return r ? Ue(r.width, r.height) : n.dimensions;
}
function ZT(e, t, n) {
	let { mFromServer: r, altFromServer: i, serverBlurhash: a, oxFromServer: o, xFromServer: s, dimFromServer: c, sizeFromServer: l } = JT(e.nip94 || {}), u = XT(e, c, t), d = e.hostOwnedMedia === !0, f;
	return d ? f = r ?? t.file.type : t.file.type === "image/avif" && (f = r?.startsWith("image/") ? r : zT(n) ?? "image/avif"), {
		mimeType: f,
		alt: d ? i : void 0,
		serverBlurhash: a,
		oxFromServer: o,
		xFromServer: s,
		blurhash: a ?? t.blurhash,
		ox: e.uploadProtocol === "blossom" ? void 0 : o ?? t.ox,
		dim: c ?? (u ? `${u.width}x${u.height}` : void 0),
		dimensions: u,
		size: YT(l) ?? e.sizeInfo?.compressedSize,
		uploadProtocol: e.uploadProtocol
	};
}
async function QT(e, t, n, r, i, a, o, s) {
	return GT(a, t.placeholderId, n.dimensions ? e : void 0, n.dimensions), $T(e, t, n.uploadProtocol, n.oxFromServer, n.xFromServer, r, i, o, s);
}
async function $T(e, t, n, r, i, a, o, s, c) {
	if (n === "blossom" ? delete a[e] : r ? a[e] = r : t.ox && (a[e] = t.ox), i) return o[e] = i, i;
	try {
		let t = await s(e);
		return t && (o[e] = t), t ?? void 0;
	} catch (t) {
		c && console.warn("[placeholderManager] failed to calculate x hash", {
			url: e,
			error: t
		});
		return;
	}
}
function eE(e, t, n, r, i) {
	let a = new r(), o = [];
	return e.forEach((e, r) => {
		let s = Vh(e), c = a.validateMediaFile(e);
		if (!c.isValid || !s) {
			n(c.errorMessage || "postComponent.upload_failed");
			return;
		}
		let l = `placeholder-${i}-${r}-${Ae()}`, u = t[r];
		o.push({
			file: e,
			placeholderId: l,
			ox: u?.ox,
			dimensions: u?.dimensions,
			mediaKind: s
		});
	}), o;
}
function tE(e) {
	return async (t, n) => {
		let r = t.url;
		if (!r) return;
		let i = Vh(n.file) ?? "image";
		e.onBeforeReplace?.({
			url: r,
			matched: n,
			mediaKind: i
		}), i === "video" || i === "audio" ? await e.onPlayableMediaSuccess({
			url: r,
			matched: n,
			result: t,
			mediaKind: i
		}) : await e.onImageSuccess({
			url: r,
			matched: n,
			imageMetadata: ZT(t, n, r)
		});
	};
}
async function nE(e, t, n) {
	let r = [], i = [...t];
	for (let t of e) {
		if (t.aborted) {
			let e = t.placeholderId === void 0 ? 0 : UT(i, t).matchedIndex, r = e < 0 ? void 0 : i.splice(e, 1)[0];
			r && await n.onAborted(r);
			continue;
		}
		if (t.success && t.url) {
			let { matched: e, matchedIndex: r } = UT(i, t);
			e && r !== -1 && (i.splice(r, 1), await n.onSuccess(t, e));
			continue;
		}
		r.push(t);
		let e = t.placeholderId === void 0 ? 0 : UT(i, t).matchedIndex, a = e < 0 ? void 0 : i.splice(e, 1)[0];
		a && await n.onFailure(a);
	}
	for (let e of i) await n.onRemaining(e);
	return {
		failedResults: r,
		errorMessage: WT(r)
	};
}
async function rE(e, t, n = !1, r = Qt) {
	if (r()) {
		n && console.log("[generateBlurhashes] Aborted before blurhash generation");
		return;
	}
	let i = new t(), a = e.map(async (e) => {
		if (r()) n && console.log("[generateBlurhashes] Aborted during blurhash generation");
		else try {
			let t = await i.generateBlurhashForFile(e.file);
			if (r()) {
				n && console.log("[generateBlurhashes] Aborted after blurhash generation");
				return;
			}
			t && (e.blurhash = t);
		} catch (t) {
			n && console.warn("[generateBlurhashes] blurhash generation failed", {
				file: e.file.name,
				error: t
			});
		}
	});
	await Promise.all(a);
}
function iE(e, t, n, r, i, a, o = !1) {
	if (!n) return [];
	let s = n.state, c = s.selection, l = c instanceof R && c.node?.type?.name === "image", u = Date.now();
	o && console.log("[dev] insertPlaceholdersIntoEditor:", {
		fileCount: e.length,
		isImageNodeSelected: l,
		selectionType: c.constructor.name,
		selectionFrom: c.from,
		selectionTo: c.to,
		docSize: s.doc.content.size
	});
	let d = s.doc.childCount === 1 && s.doc.firstChild?.type.name === "paragraph" && s.doc.firstChild.content.size === 0, f = s.tr, p = l ? c.to : c.from, m = eE(e, t, r, a, u), h = [];
	return m.forEach((e, t) => {
		let { file: n, placeholderId: a, ox: c, dimensions: l, mediaKind: u } = e;
		try {
			let e;
			if (u === "video" || u === "audio") e = s.schema.nodes[u].create({
				src: a,
				isPlaceholder: !0
			});
			else {
				let t = {
					src: a,
					isPlaceholder: !0
				};
				l && (t.dim = `${l.width}x${l.height}`, i.update((e) => ({
					...e,
					[a]: l
				}))), e = s.schema.nodes.image.create(t);
			}
			d && t === 0 ? (f = f.replaceWith(0, s.doc.content.size, e), p = e.nodeSize) : (f = f.insert(p, e), p += e.nodeSize), h.push({
				file: n,
				placeholderId: a,
				ox: c,
				dimensions: l
			});
		} catch (e) {
			o && console.error("[uploadHelper] failed to insert media node", {
				placeholderId: a,
				file: n.name,
				mediaKind: u,
				error: e,
				insertPos: p,
				docSize: s.doc.content.size
			}), r(HT(u));
		}
	}), h.length > 0 && n.view.dispatch(f), h;
}
async function aE(e, t, n, r, i, a, o, s = !1) {
	let c = {}, { failedResults: l, errorMessage: u } = await nE(e, t, KT(async (e) => {
		s_(e.placeholderId, Vh(e.file) ?? "image", n, a, s);
	}, tE({
		onBeforeReplace: ({ url: e, matched: t, mediaKind: n }) => {
			s && console.log("[uploadHelper] Replacing placeholder", {
				placeholderId: t.placeholderId,
				url: e,
				mediaKind: n
			});
		},
		onPlayableMediaSuccess: ({ url: e, matched: t, result: r, mediaKind: i }) => {
			a_(n, (e) => e.type.name === i && e.attrs.src === t.placeholderId, (t, i) => {
				let a = r.hostOwnedMedia === !0 ? JT(r.nip94 || {}) : null, o = n.state.tr.setNodeMarkup(i, void 0, {
					...t.attrs,
					src: e,
					isPlaceholder: !1,
					...a?.mFromServer ? { m: a.mFromServer } : {},
					...a?.altFromServer ? { alt: a.altFromServer } : {},
					...a?.serverBlurhash ? { blurhash: a.serverBlurhash } : {},
					...a?.dimFromServer ? { dim: a.dimFromServer } : {},
					...a?.sizeFromServer ? { size: a.sizeFromServer } : {},
					...a?.oxFromServer ? { ox: a.oxFromServer } : {},
					...a?.xFromServer ? { x: a.xFromServer } : {},
					...r.hostOwnedMedia === !0 ? { uploadProtocol: r.uploadProtocol } : {}
				});
				n.view.dispatch(o);
			});
		},
		onImageSuccess: async ({ url: e, matched: t, imageMetadata: l }) => {
			a_(n, (e) => e.type.name === "image" && e.attrs.src === t.placeholderId, (t, r) => {
				let i = {
					...t.attrs,
					src: e,
					isPlaceholder: !1,
					blurhash: l.blurhash
				};
				l.dim && (i.dim = l.dim), l.mimeType && (i.m = l.mimeType), l.alt !== void 0 && (i.alt = l.alt), l.oxFromServer && (i.ox = l.oxFromServer), l.xFromServer && (i.x = l.xFromServer), i.size = l.size ?? null, i.uploadProtocol = l.uploadProtocol ?? null;
				let a = n.state.tr.setNodeMarkup(r, void 0, i);
				n.view.dispatch(a);
			}), l.serverBlurhash && (c[e] = l.serverBlurhash), await QT(e, t, l, r, i, a, o, s);
		}
	})));
	return {
		failedResults: l,
		errorMessage: u,
		imageServerBlurhashMap: c
	};
}
function oE(e, t, n, r, i, a = !1) {
	let o = eE(e, t, n, i, Date.now()), s = [];
	for (let e of o) {
		let { file: t, placeholderId: n, ox: i, dimensions: o, mediaKind: c } = e, l = {
			id: n,
			type: c,
			src: n,
			isPlaceholder: !0,
			dimensions: o,
			dim: o ? `${o.width}x${o.height}` : void 0
		};
		et.addItem(l), c === "image" && o && r.update((e) => ({
			...e,
			[n]: o
		})), s.push({
			file: t,
			placeholderId: n,
			ox: i,
			dimensions: o
		}), a && console.log("[gallery] inserted placeholder:", n, c);
	}
	return s;
}
async function sE(e, t, n, r, i, a, o, s = !1, c) {
	return nE(e, t, KT(async (e) => {
		qT(e.placeholderId, i);
	}, tE({
		onPlayableMediaSuccess: ({ url: e, matched: t, result: n, mediaKind: r }) => {
			if (c?.isCurrent && !c.isCurrent()) return;
			let i = n.hostOwnedMedia === !0 ? JT(n.nip94 || {}) : null, a = r === "audio" && t.file.type ? t.file.type : o(e);
			et.updateItem(t.placeholderId, {
				src: e,
				isPlaceholder: !1,
				mimeType: i?.mFromServer ?? a,
				...i?.altFromServer ? { alt: i.altFromServer } : {},
				...i?.serverBlurhash ? { blurhash: i.serverBlurhash } : {},
				...i?.dimFromServer ? { dim: i.dimFromServer } : {},
				...i?.sizeFromServer ? { size: YT(i.sizeFromServer) } : {},
				...i?.oxFromServer ? { ox: i.oxFromServer } : {},
				...i?.xFromServer ? { x: i.xFromServer } : {},
				...n.hostOwnedMedia === !0 ? { uploadProtocol: n.uploadProtocol } : {}
			});
		},
		onImageSuccess: async ({ url: e, matched: t, imageMetadata: l }) => {
			if (c?.isCurrent && !c.isCurrent()) return;
			let u = l.mimeType ?? (c?.useFileMimeType ? t.file.type : o(e));
			et.updateItem(t.placeholderId, {
				src: e,
				isPlaceholder: !1,
				blurhash: l.blurhash,
				mimeType: u,
				...l.alt === void 0 ? {} : { alt: l.alt },
				ox: l.ox,
				dim: l.dim,
				dimensions: l.dimensions,
				size: l.size,
				uploadProtocol: l.uploadProtocol
			});
			let d = await QT(e, t, l, n, r, i, a, s);
			d && (!c?.isCurrent || c.isCurrent()) && et.updateItem(t.placeholderId, { x: d }), s && console.log("[gallery] replaced placeholder:", t.placeholderId, "->", e);
		}
	})));
}
function cE(e, t) {
	for (let n of e) qT(n.placeholderId, t);
}
var lE = b({ value: "" }), uE = he(null), dE = {
	get value() {
		return E(uE);
	},
	set: (e) => {
		j(uE, e, !0);
	}
}, fE = b({
	isSubmitPending: !1,
	content: "",
	canPost: !1,
	submitIcon: "plane",
	isUploading: !1,
	uploadErrorMessage: "",
	postStatus: {
		sending: !1,
		success: !1,
		error: !1,
		message: ""
	},
	hasImage: !1
}), pE = b({
	isDragging: !1,
	startPos: {
		x: 0,
		y: 0
	},
	longPressTimeout: null,
	startTarget: null,
	preview: null
}), mE = b({
	justSelected: !1,
	justSelectedTimeout: null
}), hE = b({
	isDragging: !1,
	draggedNodePos: null,
	startPos: {
		x: 0,
		y: 0
	},
	longPressTimeout: null,
	startTarget: null,
	preview: null
});
function gE(e, t = !1) {
	fE.content = e, fE.hasImage = t;
}
function _E(e, t, n, r = "plane") {
	fE.submitIcon = r, fE.canPost = n ?? hg(e, t);
}
function vE(e) {
	fE.postStatus = e;
}
function yE() {
	fE.content = "", fE.submitIcon = "plane", fE.canPost = !1, fE.uploadErrorMessage = "", fE.postStatus = {
		sending: !1,
		success: !1,
		error: !1,
		message: "",
		completed: !1
	}, fE.hasImage = !1;
}
function bE() {
	fE.postStatus = {
		sending: !1,
		success: !1,
		error: !1,
		message: "",
		completed: !1
	};
}
function xE(e) {
	lE.value = e, E(uE) && AT(E(uE), e);
}
var SE = void 0;
function CE(e) {
	SE = e;
}
function wE(e) {
	e && SE !== e || (SE = void 0);
}
async function TE(e) {
	SE && await SE(e);
}
export { R as $, Jw as A, O_ as B, LT as C, kT as D, MT as E, V_ as F, gg as G, b_ as H, W_ as I, ag as J, xg as K, H_ as L, Ww as M, xy as N, xT as O, zv as P, zh as Q, G_ as R, FT as S, RT as T, c_ as U, D_ as V, Cg as W, Rh as X, hg as Y, Vh as Z, sE as _, yE as a, BT as b, TE as c, xE as d, I as et, vE as f, cE as g, oE as h, lE as i, Kw as j, oT as k, gE as l, iE as m, dE as n, bE as o, rE as p, ig as q, fE as r, CE as s, wE as t, _E as u, aE as v, IT as w, NT as x, VT as y, k_ as z };

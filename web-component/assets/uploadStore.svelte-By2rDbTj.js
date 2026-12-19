import { Pt as e, _t as t, it as n, xt as r, yt as i } from "./index-client-BT0G1IZp.js";
var a = r(t([])), o = {
	get items() {
		return n(a);
	},
	addItem: (e) => {
		i(a, [...n(a), e], !0);
	},
	removeItem: (e) => {
		i(a, n(a).filter((t) => t.id !== e), !0);
	},
	updateItem: (e, t) => {
		i(a, n(a).map((n) => n.id === e ? {
			...n,
			...t
		} : n), !0);
	},
	reorderItems: (e, t) => {
		let r = [...n(a)], [o] = r.splice(e, 1);
		r.splice(t, 0, o), i(a, r, !0);
	},
	clearAll: () => {
		i(a, [], !0);
	},
	getItems: () => [...n(a)],
	getContentUrls: () => n(a).filter((e) => !e.isPlaceholder && e.src).map((e) => e.src),
	getImageBlurhashMap: () => {
		let e = {};
		for (let t of n(a)) !t.isPlaceholder && t.src && t.type === "image" && (e[t.src] = {
			m: t.mimeType || "image/jpeg",
			blurhash: t.blurhash,
			ox: t.ox,
			x: t.x,
			dim: t.dim,
			alt: t.alt,
			size: t.size,
			uploadProtocol: t.uploadProtocol
		});
		return e;
	},
	getMediaImetaMap: () => {
		let e = {};
		for (let t of n(a)) !t.isPlaceholder && t.src && t.mimeType && (e[t.src] = {
			m: t.mimeType,
			blurhash: t.blurhash,
			ox: t.ox,
			x: t.x,
			dim: t.dim,
			alt: t.alt,
			size: t.size,
			uploadProtocol: t.uploadProtocol
		});
		return e;
	},
	hasItems: () => n(a).length > 0,
	hasNonPlaceholderItems: () => n(a).some((e) => !e.isPlaceholder),
	removePlaceholders: () => {
		let e = n(a).filter((e) => e.isPlaceholder).map((e) => e.id);
		return e.length > 0 && i(a, n(a).filter((e) => !e.isPlaceholder), !0), e;
	}
}, s = t({
	content: "",
	hashtags: [],
	tags: []
}), ee = s;
function te() {
	return e(s);
}
var c = t({}), l = {
	get value() {
		return c;
	},
	set: (e) => {
		Object.assign(c, e);
	},
	update: (e) => {
		let t = e(c);
		Object.assign(c, t);
	}
}, u = r(t([]));
function d(e) {
	return e.replace(/^#/, "").toLowerCase();
}
var f = {
	get values() {
		return n(u);
	},
	has: (e) => n(u).includes(d(e)),
	toggle: (e) => {
		let t = d(e);
		return t ? n(u).includes(t) ? (i(u, n(u).filter((e) => e !== t), !0), !1) : (i(u, [...n(u), t], !0), !0) : !1;
	},
	replace: (e) => {
		i(u, [...new Set(e.map(d).filter(Boolean))], !0);
	},
	reset: () => {
		i(u, [], !0);
	}
};
function p(e, t = f) {
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let i of e) {
		let e = d(i);
		e && !n.has(e) && t.has(e) && (n.add(e), r.push(i));
	}
	return r;
}
var m = r(!1), h = r(""), g = {
	get value() {
		return n(m);
	},
	set: (e) => {
		i(m, e, !0);
	},
	toggle: () => {
		i(m, !n(m));
	},
	reset: () => {
		i(m, !1);
	}
}, _ = {
	get value() {
		return n(h);
	},
	set: (e) => {
		i(h, e, !0);
	},
	reset: () => {
		i(h, "");
	}
};
function v(e, t) {
	return t ? `${(e / 1048576).toFixed(2)}MB` : `${Math.round(e / 1024)}KB`;
}
function y(e, t) {
	if (e <= 0) return 100;
	let n = t / e * 100;
	return Number(n.toPrecision(2));
}
function b(e, t) {
	let n = e / 1024 >= 1e3;
	return `${v(e, n)} → ${v(t, n)}`;
}
function ne(e, t, n, r, i, a) {
	return {
		originalSize: e,
		compressedSize: t,
		wasCompressed: n,
		compressionRatio: y(e, t),
		sizeReduction: b(e, t),
		originalFilename: r,
		compressedFilename: i,
		wasSkipped: a
	};
}
function re(e) {
	return e.wasCompressed || e.originalFilename !== e.compressedFilename || e.originalSize !== e.compressedSize || !!e.wasSkipped;
}
function ie(e) {
	if (!e || !re(e)) return null;
	let t = e.originalSize / 1024 >= 1e3;
	return {
		wasCompressed: e.wasCompressed,
		originalSize: v(e.originalSize, t),
		compressedSize: v(e.compressedSize, t),
		compressionRatio: e.compressionRatio,
		originalFilename: e.originalFilename,
		compressedFilename: e.compressedFilename,
		wasSkipped: e.wasSkipped
	};
}
var x = r(t({
	info: null,
	visible: !1
})), S = {
	get value() {
		return n(x);
	},
	set: (e) => {
		i(x, e, !0);
	}
};
function C(e) {
	e === null ? T() : S.set({
		info: e,
		visible: !0
	});
}
function w(e) {
	C(ie(e));
}
function T() {
	S.set({
		info: null,
		visible: !1
	});
}
function E() {
	return {
		total: 0,
		completed: 0,
		failed: 0,
		aborted: 0,
		inProgress: !1
	};
}
var D = null;
function O() {
	D !== null && (clearTimeout(D), D = null);
}
var k = r(t(E())), A = {
	get value() {
		return n(k);
	},
	set: (e) => {
		i(k, e, !0);
	},
	reset: () => {
		O(), i(k, E(), !0), J.set(!1);
	}
};
function ae(e) {
	O(), A.set(e), J.set(e.inProgress), !e.inProgress && e.total > 0 && (D = setTimeout(() => {
		A.reset();
	}, 1e3));
}
function oe() {
	A.reset();
}
var j = r(null), M = null;
function N() {
	M !== null && (clearTimeout(M), M = null);
}
var P = {
	get value() {
		return n(j);
	},
	set: (e) => {
		i(j, e, !0);
	},
	clear: () => {
		N(), i(j, null);
	}
};
function F(e, t) {
	N(), P.set(e), e && t && t > 0 && (M = setTimeout(() => {
		P.clear();
	}, t));
}
function I() {
	P.clear();
}
function L(e) {
	e?.imageSizeInfoOnly ? T() : (oe(), X.set(0), Q.set(0), T(), I());
}
var R = r(!1), z = {
	get value() {
		return n(R);
	},
	set: (e) => {
		i(R, e, !0);
	},
	reset: () => {
		i(R, !1);
	}
}, B = null;
function V(e) {
	B = e;
}
function H() {
	z.set(!0), B && B.abort?.(), X.set(0);
}
var U = null;
function W(e) {
	U = e;
}
function G() {
	z.set(!0), U && U.abort?.(), Q.set(0);
}
function K() {
	L(), H(), G();
	let e = o.removePlaceholders();
	e.length > 0 && l.update((t) => {
		let n = { ...t };
		for (let t of e) delete n[t];
		return n;
	});
}
var q = r(!1), J = {
	get value() {
		return n(q);
	},
	set: (e) => {
		i(q, e, !0);
	}
}, Y = r(0), X = {
	get value() {
		return n(Y);
	},
	set: (e) => {
		i(Y, e, !0);
	}
}, Z = r(0), Q = {
	get value() {
		return n(Z);
	},
	set: (e) => {
		i(Z, e, !0);
	}
}, $ = r(!1), se = {
	get value() {
		return n($);
	},
	set: (e) => {
		i($, e, !0);
	}
};
export { p as C, l as S, _, se as a, ee as b, w as c, V as d, P as f, ne as g, X as h, S as i, F as l, A as m, I as n, L as o, z as p, Q as r, W as s, K as t, ae as u, g as v, o as w, f as x, te as y };

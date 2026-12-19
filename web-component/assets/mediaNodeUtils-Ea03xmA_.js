import { n as e } from "./appRuntimeEnvironment-COhOGhyf.js";
import { n as t } from "./appUtils-qT-VilDm.js";
import { i as n } from "./embedProtocol-DFyXUM7b.js";
function r(e, t, r) {
	return !t || !n(e.data) || e.source !== t.parent || r && e.origin !== r ? null : e.data;
}
var i = {
	setBodyStyle(t, n) {
		e().layoutTarget.style.setProperty(t, n);
	},
	querySelector(t) {
		return e().domRoot?.querySelector(t);
	},
	querySelectorAll(t) {
		return e().domRoot?.querySelectorAll(t);
	},
	focusElement(e) {
		e.focus();
	}
};
function a() {
	let t = e().domRoot;
	return t && "activeElement" in t ? t.activeElement : e().document?.activeElement;
}
function o(e) {
	return e.classList?.contains?.("tiptap-editor") || !!e.closest?.(".tiptap-editor");
}
function s(e) {
	return ["INPUT", "TEXTAREA"].includes(e.tagName) || e.isContentEditable;
}
function c() {
	let t = a();
	t && (o(t) || s(t)) && (t.blur?.(), e().layoutTarget.focus?.());
}
function l() {
	return typeof window < "u" && ("ontouchstart" in window || navigator && navigator.maxTouchPoints > 0 || navigator && !!navigator.userAgent.match(/Android|iPhone|iPad|iPod|Mobile/i));
}
function u() {
	try {
		if (c(), l()) {
			let t = e().domRoot?.querySelector(".tiptap-editor");
			t && t.blur?.();
		}
	} catch {}
}
function d(e, n, r = t) {
	r.setTimeout(() => {
		let t = i.querySelector(e);
		t && i.focusElement(t);
	}, n);
}
function f(e) {
	if (typeof navigator > "u" || !("vibrate" in navigator)) return;
	let t = Math.round(2 + e * 16);
	try {
		navigator.vibrate(t);
	} catch {}
}
function p() {
	if (typeof navigator < "u" && "vibrate" in navigator) try {
		navigator.vibrate(0);
	} catch {}
}
function m(e = 200) {
	if (typeof window < "u" && typeof navigator < "u" && "vibrate" in navigator) try {
		navigator.vibrate(e);
	} catch {}
}
var h = {
	maxWidth: 780,
	maxHeight: 240
};
function g(e, t, n = h.maxWidth, r = h.maxHeight) {
	if (e <= n && t <= r) return {
		width: e,
		height: t,
		displayWidth: e,
		displayHeight: t
	};
	let i = e / t, a, o;
	return e / n > t / r ? (a = n, o = Math.round(n / i)) : (o = r, a = Math.round(r * i)), {
		width: e,
		height: t,
		displayWidth: a,
		displayHeight: o
	};
}
function _(e) {
	if (!e) return null;
	let t = e.match(/^(\d+)x(\d+)$/);
	return t ? {
		width: parseInt(t[1], 10),
		height: parseInt(t[2], 10)
	} : null;
}
function v(e, t, n) {
	return {
		start: { nodePos: n?.() },
		move: t,
		end: {
			nodeData: t?.nodeData || { pos: n?.() },
			dropX: 0,
			dropY: 0,
			target: null,
			dropPosition: null,
			...t
		}
	}[e];
}
function y(e) {
	return {
		start: "touch-image-drag-start",
		move: "touch-image-drag-move",
		end: "touch-image-drop"
	}[e];
}
function b(e, t, n) {
	let r = y(e), i = v(e, t, n), a = new CustomEvent(r, {
		detail: i,
		bubbles: !0,
		cancelable: !0
	});
	window.dispatchEvent(a);
}
var x = "application/x-tiptap-node";
function S(e, t) {
	e.setData(x, JSON.stringify(t)), e.effectAllowed = "move";
}
var C = ".drop-zone-indicator, .custom-emoji-origin-drop-zone";
function w(e, t) {
	return document.elementFromPoint(e, t)?.closest(C) || null;
}
function T() {
	i.querySelectorAll(C).forEach((e) => {
		e.classList.remove("drop-zone-hover");
	});
}
function E(e) {
	e?.classList.add("drop-zone-hover");
}
function D(e, t) {
	T(), E(w(e, t));
}
var O = ".drop-zone-indicator[data-drop-pos]:not(.custom-emoji-drop-zone)";
function k(e) {
	let t = e?.getAttribute("data-drop-pos");
	if (!t) return null;
	let n = Number.parseInt(t, 10);
	return Number.isFinite(n) ? n : null;
}
function A(e, t = document) {
	let n = null, r = Infinity;
	return t.querySelectorAll(O).forEach((t) => {
		let i = t.getBoundingClientRect(), a = Math.abs(i.top + i.height / 2 - e);
		a < r && (r = a, n = t);
	}), n;
}
function j(e, t = document) {
	T(), t.querySelectorAll(".drop-zone-hover").forEach((e) => e.classList.remove("drop-zone-hover"));
	let n = A(e, t);
	return E(n), k(n);
}
function M(e, t = 140) {
	let n = Math.min(t, e.width || t);
	return {
		width: n,
		height: e.width > 0 ? Math.round(e.height / e.width * n) : n
	};
}
function N(e) {
	if (!e) return null;
	let t = document.createElement("canvas");
	return t.width = e.width, t.height = e.height, t.getContext("2d")?.drawImage(e, 0, 0), t;
}
function P(e) {
	if (!e) return null;
	let t = document.createElement("img");
	return t.src = e.src, t.alt = e.alt || "", t;
}
function F(e, t, n) {
	Object.assign(e.style, {
		width: `${t.width}px`,
		height: `${t.height}px`,
		left: `${n.x - t.width / 2}px`,
		top: `${n.y - t.height / 2}px`,
		transformOrigin: "center center",
		transition: "transform 120ms ease, opacity 120ms ease"
	});
}
function I(t, n, r, i = !1) {
	let a = M(t.getBoundingClientRect()), o = null;
	if (i) {
		let e = t.querySelector("canvas");
		e && (o = N(e));
	} else {
		let e = t.querySelector("img");
		e && (o = P(e));
	}
	return o ? (F(o, a, {
		x: n,
		y: r
	}), o.classList.add("drag-preview"), e().overlayTarget.appendChild(o), requestAnimationFrame(() => {
		o.style.transform = "scale(0.8) rotate(0deg)", o.style.opacity = "0.95";
	}), o) : null;
}
function L(e, t, n) {
	if (!e) return;
	let r = e.getBoundingClientRect(), i = r.width || 100, a = r.height || 100;
	e.style.left = `${t - i / 2}px`, e.style.top = `${n - a / 2}px`;
}
function R(e) {
	e?.parentNode?.removeChild(e);
}
function z(e, t, n, r, i) {
	let a = e - n, o = t - r;
	return a * a + o * o > i * i;
}
function B(e, t, n, r) {
	return !!(e || t || n && !r);
}
function V(e) {
	return e.isPlaceholder === !0 || e.src?.startsWith("placeholder-") === !0 || e.src?.startsWith("blob:") === !0 || !e.src;
}
function H(e) {
	let t = e();
	if (t === void 0) return;
	l() && u();
	let n = new CustomEvent("select-image-node", { detail: { pos: t } });
	window.dispatchEvent(n);
}
function U(e, t, n) {
	u();
	let r = new CustomEvent("image-fullscreen-request", { detail: {
		src: e,
		alt: t,
		mediaId: n
	} });
	window.dispatchEvent(r);
}
function W(e, t, n, r, i, a, o, s, c, l) {
	return B(n, r, a, t) ? (e.preventDefault(), !1) : i ? (e.preventDefault(), t || e.stopPropagation(), U(o, s, c), !0) : (H(l), e.preventDefault(), t || e.stopPropagation(), !0);
}
export { l as C, r as D, m as E, o as S, f as T, L as _, I as a, d as b, k as c, j as d, V as f, S as g, H as h, T as i, W as l, R as m, g as n, b as o, _ as p, z as r, A as s, x as t, D as u, u as v, p as w, a as x, i as y };

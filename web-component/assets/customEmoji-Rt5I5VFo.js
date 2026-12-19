import { n as e } from "./appRuntimeEnvironment-COhOGhyf.js";
import { i as t, n } from "./query-ek3--mC4.js";
function r({ record: e, schemaVersion: t, normalizeItem: n, mergeItems: r }) {
	return !e?.meta || e.meta.schemaVersion !== t || !Array.isArray(e.items) ? [] : r([e.items.map((e, t) => n(e, t)).filter((e) => e !== null)]);
}
function i({ items: e, normalizeItem: t, mergeItems: n }) {
	return n([e.map((e, n) => t(e, n)).filter((e) => e !== null)]);
}
function a({ listEvent: e, setEvents: t, parseEmojiTags: n, getKind10030EmojiSetAddresses: r, parseEmojiSetAddress: i, mergeCustomEmojiItems: a }) {
	let o = n(e.tags, {
		sourceType: "kind10030",
		sourceAddress: null,
		startSortIndex: 0
	}), s = r(e);
	if (s.length === 0) return a([o]);
	let c = s.map((e) => i(e)).filter((e) => !!e), l = new Set(c.map((e) => e.address)), u = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = e.tags.find((e) => e[0] === "d")?.[1];
		if (!e.pubkey || !t) continue;
		let n = `30030:${e.pubkey}:${t}`;
		if (!l.has(n)) continue;
		let r = u.get(n);
		(!r || (e.created_at ?? 0) > (r.created_at ?? 0)) && u.set(n, e);
	}
	let d = o.length, f = [o];
	for (let e of s) {
		let t = n(u.get(e)?.tags ?? [], {
			setAddress: e,
			sourceType: "kind30030",
			sourceAddress: e,
			startSortIndex: d
		});
		d += t.length, f.push(t);
	}
	return a(f);
}
function o({ value: e, minHeight: t, viewportHeight: n = typeof window < "u" ? window.visualViewport?.height ?? window.innerHeight : 800, maxHeight: r }) {
	let i = Math.floor(n * .6);
	return Math.min(Math.max(t, Number.isFinite(r) ? Math.floor(r) : i), Math.max(t, Math.round(e)));
}
function s({ storage: e, storageKey: t, defaultHeight: n, clampHeight: r }) {
	let i = e.getItem(t), a = i === null ? NaN : Number(i);
	return r(Number.isFinite(a) ? a : n);
}
function c({ storage: e, storageKey: t, value: n, clampHeight: r }) {
	let i = r(n);
	return e.setItem(t, String(i)), i;
}
var l = "customEmojiPickerHeight", u = /^:[\p{L}\p{N}_+-]{1,64}:$/u;
function d(e) {
	return String(e ?? "").replace(/^:+|:+$/g, "").trim();
}
function f(e) {
	return d(e).toLowerCase();
}
function p(e) {
	return typeof e == "string" && u.test(e.trim());
}
function m(e) {
	return typeof e == "string" && e.trim() ? e.trim() : null;
}
function h(e) {
	return encodeURIComponent(e);
}
function g(e) {
	return [
		e.shortcodeLower,
		e.src,
		e.setAddress ?? ""
	].map(h).join("|");
}
function _(e, t) {
	return `${h(e)}|${t}`;
}
function v(e) {
	let t = d(e.shortcode), n = f(t);
	if (!t || !n || !S(e.src)) return null;
	let r = m(e.setAddress), i = m(e.sourceAddress), a = e.sourceType ?? "kind10030";
	return {
		identityKey: g({
			shortcodeLower: n,
			src: e.src,
			setAddress: r
		}),
		shortcode: t,
		shortcodeLower: n,
		src: e.src,
		setAddress: r,
		sortIndex: Number.isFinite(e.sortIndex) ? Math.max(0, Math.floor(e.sortIndex)) : 0,
		sourceType: a,
		sourceAddress: i
	};
}
function y(e, t) {
	let n = f(t);
	return n ? e.filter((e) => e.shortcodeLower === n) : [];
}
function b(e, t) {
	let n = y(e, t);
	return n.length === 1 ? n[0] : null;
}
function x(e, t, n = 30) {
	let r = f(t);
	if (!r || n <= 0) return [];
	let i = [], a = [];
	for (let t of e) if (t.shortcodeLower && (t.shortcodeLower.startsWith(r) ? i.push(t) : t.shortcodeLower.includes(r) && a.push(t), i.length >= n)) return i.slice(0, n);
	return [...i, ...a].slice(0, n);
}
function S(e) {
	if (typeof e != "string" || !e) return !1;
	try {
		let t = new URL(e);
		return t.protocol === "http:" || t.protocol === "https:";
	} catch {
		return !1;
	}
}
function C(e) {
	return typeof e == "string" || e === null ? {
		setAddress: e ?? null,
		sourceType: "kind10030",
		sourceAddress: null,
		startSortIndex: 0
	} : {
		setAddress: e?.setAddress ?? null,
		sourceType: e?.sourceType ?? "kind10030",
		sourceAddress: e?.sourceAddress ?? null,
		startSortIndex: e?.startSortIndex ?? 0
	};
}
function w(e, t) {
	let n = C(t), r = [];
	for (let t of e) {
		if (t[0] !== "emoji") continue;
		let e = v({
			shortcode: t[1],
			src: t[2],
			setAddress: n.setAddress ?? t[3] ?? null,
			sortIndex: n.startSortIndex + r.length,
			sourceType: n.sourceType,
			sourceAddress: n.sourceAddress
		});
		e && r.push(e);
	}
	return r;
}
function T(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of w(e)) t.has(n.shortcodeLower) || t.set(n.shortcodeLower, {
		shortcode: n.shortcode,
		shortcodeLower: n.shortcodeLower,
		url: n.src
	});
	return t;
}
function E(e) {
	if (typeof e != "string") return null;
	let [t, n, ...r] = e.split(":"), i = Number(t), a = r.join(":");
	return i !== 30030 || !n || !a ? null : {
		kind: i,
		pubkey: n,
		identifier: a,
		address: e
	};
}
function D(e) {
	if (!e?.tags) return [];
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e.tags) {
		if (r[0] !== "a") continue;
		let e = E(r[1]);
		e && !t.has(e.address) && (t.add(e.address), n.push(e.address));
	}
	return n;
}
function O(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) for (let e of r) {
		let r = k(e, n.length);
		r && !t.has(r.identityKey) && (t.add(r.identityKey), n.push({
			...r,
			sortIndex: n.length
		}));
	}
	return n;
}
function k(e, t = 0) {
	if (!e || typeof e != "object") return null;
	let n = e;
	return v({
		shortcode: n.shortcode,
		src: n.src,
		setAddress: n.setAddress,
		sortIndex: typeof n.sortIndex == "number" ? n.sortIndex : t,
		sourceType: n.sourceType,
		sourceAddress: n.sourceAddress
	});
}
async function A() {
	let { emojisRepository: e } = await import("./emojisRepository-DP76Pva4.js");
	return e;
}
async function j(e, t) {
	if (!e) return [];
	try {
		return r({
			record: await (t ?? await A()).get(e),
			schemaVersion: 2,
			normalizeItem: k,
			mergeItems: O
		});
	} catch {
		return [];
	}
}
async function M(e, t, n) {
	if (!e) return;
	let r = i({
		items: t,
		normalizeItem: k,
		mergeItems: O
	});
	try {
		await (n ?? await A()).put(e, r);
	} catch {}
}
function N(e) {
	let { rxNostr: r, filter: i, timeoutMs: a = 4e3 } = e;
	return new Promise((o) => {
		let s = t(), c = [], l = !1, u, d = () => {
			u?.unsubscribe?.(), u = void 0;
		}, f = () => {
			l || (l = !0, d(), o(c));
		};
		try {
			u = n(r, s, void 0, {
				timeoutMs: Math.min(6e3, a),
				deadlineAt: e.deadlineAt
			}).subscribe({
				next: (e) => {
					e?.event?.tags && c.push(e.event);
				},
				complete: f,
				error: f
			}), s.emit(i), s.over();
		} catch {
			f();
		}
	});
}
function P(e) {
	return [...e].sort((e, t) => (t.created_at ?? 0) - (e.created_at ?? 0))[0] ?? null;
}
async function F(e) {
	let t = Date.now() + 6e3, n = Math.floor(Date.now() / 1e3), r = P(await N({
		rxNostr: e.rxNostr,
		deadlineAt: t,
		filter: {
			authors: [e.pubkey],
			kinds: [10030],
			limit: 1,
			until: n
		}
	}));
	if (!r) return [];
	let i = D(r);
	if (i.length === 0) return a({
		listEvent: r,
		setEvents: [],
		parseEmojiTags: w,
		getKind10030EmojiSetAddresses: D,
		parseEmojiSetAddress: E,
		mergeCustomEmojiItems: O
	});
	let o = i.map((e) => E(e)).filter((e) => !!e);
	return a({
		listEvent: r,
		setEvents: await N({
			rxNostr: e.rxNostr,
			deadlineAt: t,
			filter: {
				kinds: [30030],
				authors: [...new Set(o.map((e) => e.pubkey))],
				"#d": [...new Set(o.map((e) => e.identifier))],
				until: n
			}
		}),
		parseEmojiTags: w,
		getKind10030EmojiSetAddresses: D,
		parseEmojiSetAddress: E,
		mergeCustomEmojiItems: O
	});
}
function I(e, t, n) {
	return s({
		storage: e,
		storageKey: l,
		defaultHeight: 240,
		clampHeight: (e) => L(e, t, n)
	});
}
function L(e, t = typeof window < "u" ? window.visualViewport?.height ?? window.innerHeight : 800, n) {
	return o({
		value: e,
		minHeight: 48,
		viewportHeight: t,
		maxHeight: n
	});
}
function R(e, t, n, r) {
	return c({
		storage: e,
		storageKey: l,
		value: t,
		clampHeight: (e) => L(e, n, r)
	});
}
function z(e) {
	if (typeof window > "u") {
		setTimeout(e, 0);
		return;
	}
	let t = window.requestIdleCallback;
	typeof t == "function" ? t(e, { timeout: 2e3 }) : setTimeout(e, 0);
}
var B = 50, V = /* @__PURE__ */ new Set(), H = null, U = !1;
function W() {
	return e().serviceWorkerEnabled && typeof navigator < "u" && !!navigator.serviceWorker?.controller;
}
function G() {
	H !== null && (clearTimeout(H), H = null);
}
function K() {
	V.clear(), G(), U = !1;
}
function q() {
	let e = [];
	for (let t of V) if (e.push(t), V.delete(t), e.length >= 24) break;
	return e;
}
function J() {
	V.size === 0 || U || (G(), U = !0, z(X));
}
function Y() {
	V.size >= 24 ? J() : H !== null || U || (H = setTimeout(() => {
		H = null, J();
	}, B));
}
function X() {
	if (U = !1, !W()) {
		K();
		return;
	}
	let e = q();
	if (e.length) {
		try {
			navigator.serviceWorker?.controller?.postMessage({
				action: "cacheCustomEmojiImages",
				urls: e
			});
		} catch {}
		V.size > 0 && Y();
	}
}
function Z(e) {
	if (!W()) return;
	let t = !1;
	for (let n of e) {
		if (V.size >= 300) break;
		S(n) && !V.has(n) && (V.add(n), t = !0);
	}
	t && Y();
}
async function Q(e, t = {}) {
	if (!S(e)) return { ready: !1 };
	let n = await ee(e, t.createImage, t.signal);
	return n.ready && !t.signal?.aborted && $(e, t.cacheAfterLoad), n;
}
function $(e, t) {
	try {
		Promise.resolve((t ?? Z)([e])).catch(() => {});
	} catch {}
}
async function ee(e, t, n) {
	if (n?.aborted) return { ready: !1 };
	let r = t ?? (typeof Image < "u" ? () => new Image() : void 0);
	return r ? await new Promise((t) => {
		let i = r(), a = !1, o = (e) => {
			a || (a = !0, n?.removeEventListener("abort", s), i.onload = null, i.onerror = null, t(e));
		}, s = () => {
			o({ ready: !1 }), i.src = "";
		};
		n?.addEventListener("abort", s, { once: !0 }), i.decoding = "async", i.onload = () => {
			let e = te(i);
			o(e ? {
				ready: !0,
				...e
			} : { ready: !0 });
		}, i.onerror = () => o({ ready: !1 }), i.src = e;
	}) : { ready: !1 };
}
function te(e) {
	let t = Math.trunc(Number(e.naturalWidth)), n = Math.trunc(Number(e.naturalHeight));
	return !Number.isSafeInteger(t) || !Number.isSafeInteger(n) || t <= 0 || n <= 0 ? null : {
		width: t,
		height: n,
		aspectRatio: t / n
	};
}
export { M as _, _ as a, x as c, d, f, I as g, j as h, g as i, p as l, Q as m, Z as n, F as o, E as p, L as r, b as s, T as t, S as u, R as v };

import { $ as e, At as t, D as n, E as r, It as i, J as a, K as o, M as s, Q as c, R as l, U as u, V as d, Z as f, _t as p, gt as m, ht as h, it as g, j as ee, kt as te, lt as _, mt as ne, o as re, ot as ie, pt as v, r as ae, s as oe, ut as y, wt as b, x, xt as S, yt as C } from "./index-client-BT0G1IZp.js";
import { a as se, d as w } from "./esm-D0lnBI_d.js";
import { Y as ce, Z as le } from "./create-id-CKC7oW-9.js";
import { r as ue, s as de } from "./postHistoryExternalClient-DEdUJWmh.js";
import { t as fe } from "./ProfileAvatar-5FgAsi3L.js";
import { n as T } from "./graphemeUtils-Cl4fKvRg.js";
import { f as pe, s as me } from "./profileMention-CqIJe0O0.js";
import { d as he, p as E } from "./customEmoji-Rt5I5VFo.js";
import { i as ge } from "./customEmojiUsage-CTgHDDhS.js";
import { t as _e } from "./inViewportAction.svelte-DIDFjcOl.js";
var ve = 1068, ye = "abcdefghijklmnopqrstuvwxyz0123456789";
function D(e = (e) => crypto.getRandomValues(e)) {
	let t = e(/* @__PURE__ */ new Uint8Array(9)), n = "";
	for (let e of t) n += ye[e % 36];
	return n;
}
function O(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = r.label.trim().slice(0, 100), i = r.id;
		if (e && /^[a-z0-9]+$/i.test(i) && !t.has(i) && (t.add(i), n.push({
			id: i,
			label: e
		}), n.length >= 10)) break;
	}
	return n;
}
function be(e) {
	return O(e).length >= 2;
}
function xe(e) {
	let t = O(e.options), n = [...new Set(e.relays)].slice(0, 10);
	if (t.length < 2 || n.length === 0) return null;
	let r = t.map((e) => [
		"option",
		e.id,
		e.label
	]);
	return r.push(...n.map((e) => ["relay", e])), r.push(["polltype", e.pollType]), typeof e.endsAt == "number" && Number.isFinite(e.endsAt) && e.endsAt > 0 && r.push(["endsAt", String(Math.floor(e.endsAt))]), r;
}
function k(e) {
	return e.trim().slice(0, 200);
}
function A(e) {
	let t = k(e.draft.question);
	if (!t) return null;
	let n = xe({
		options: e.draft.options,
		pollType: e.draft.pollType,
		relays: e.relays,
		endsAt: e.draft.durationSeconds === null ? null : e.createdAt + e.draft.durationSeconds
	});
	return n ? (e.clientTag && n.push([...e.clientTag]), {
		kind: ve,
		pubkey: e.pubkey,
		content: t,
		tags: n,
		created_at: e.createdAt
	}) : null;
}
var Se = 1018;
function Ce(e) {
	let { vote: t } = e;
	if (!/^[0-9a-f]{64}$/.test(t.pollId) || t.endsAt !== null && e.createdAt > t.endsAt) return null;
	let n = new Set(t.responses), r = t.optionIds.filter((e) => n.has(e));
	if (r.length !== n.size || r.length === 0 || t.pollType === "singlechoice" && r.length !== 1) return null;
	let i = [["e", t.pollId], ...r.map((e) => ["response", e])];
	return e.clientTag && i.push([...e.clientTag]), {
		kind: Se,
		pubkey: e.pubkey,
		content: "",
		tags: i,
		created_at: e.createdAt
	};
}
var j = "pollQuote", we = "data-nostr-poll", M = "data-poll", Te = 2e3;
function Ee(e) {
	if (typeof e != "string" || e.length > Te) return null;
	let t = /^nostr:(nevent1[a-z0-9]+|note1[a-z0-9]+)$/i.exec(e.trim());
	if (!t) return null;
	let n = t[1].toLowerCase();
	try {
		let e = se.decode(n);
		if (e.type === "nevent" || e.type === "note") return `nostr:${n}`;
	} catch {}
	return null;
}
function De(e) {
	let t = e.trim(), n = Ee(/^nostr:/i.test(t) ? t : `nostr:${t}`);
	if (!n) return null;
	let r = se.decode(n.slice(6));
	if (r.type === "note") return {
		uri: n,
		id: r.data,
		relays: []
	};
	if (r.type !== "nevent") return null;
	let { id: i, relays: a, author: o, kind: s } = r.data;
	return typeof s == "number" && s !== 1068 ? null : {
		uri: n,
		id: i,
		relays: a ?? [],
		...o ? { author: o } : {},
		...typeof s == "number" ? { kind: s } : {}
	};
}
function Oe(e) {
	return e === "multiplechoice" ? "multiplechoice" : "singlechoice";
}
function N(e) {
	let t = typeof e == "string" ? Number(e) : e;
	return typeof t == "number" && Number.isFinite(t) && t > 0 ? Math.floor(t) : null;
}
function ke(e) {
	return Array.isArray(e) ? O(e.flatMap((e) => e && typeof e == "object" && typeof e.id == "string" && typeof e.label == "string" ? [{
		id: e.id,
		label: e.label
	}] : [])) : [];
}
function P(e) {
	return {
		question: typeof e.question == "string" ? k(e.question) : "",
		options: ke(e.options),
		pollType: Oe(e.pollType),
		endsAt: N(e.endsAt)
	};
}
function F(e) {
	let t = Ee(e.uri);
	return t ? {
		uri: t,
		...P(e)
	} : null;
}
function I(e) {
	if (e.kind !== 1068) return null;
	let t = (t) => e.tags.find((e) => e[0] === t)?.[1];
	return P({
		question: e.content,
		options: e.tags.filter((e) => e[0] === "option" && e.length >= 3).map((e) => ({
			id: e[1],
			label: e[2]
		})),
		pollType: t("polltype"),
		endsAt: t("endsAt")
	});
}
function L(e, t) {
	let n = I(e);
	return n ? F({
		uri: t,
		...n
	}) : null;
}
function R(e) {
	return JSON.stringify({
		question: e.question,
		options: e.options,
		pollType: e.pollType,
		endsAt: e.endsAt
	});
}
function Ae(e, t) {
	let n = null;
	if (t) try {
		n = JSON.parse(t);
	} catch {
		n = null;
	}
	return F({
		...n && typeof n == "object" ? n : {},
		uri: e
	});
}
function z(e, t, n, r) {
	for (e.delete(t), e.set(t, n); e.size > r;) {
		let t = e.keys().next();
		if (t.done) break;
		e.delete(t.value);
	}
}
function B(e, t) {
	if (!e.has(t)) return;
	let n = e.get(t);
	return e.delete(t), e.set(t, n), n;
}
var V = 6e4, H = 200, je = 200, Me = 16, Ne = /^[0-9a-f]{64}$/;
function Pe(e, t) {
	return e.kind === 1018 && Ne.test(e.pubkey) && (t.endsAt === null || e.created_at <= t.endsAt) && e.tags.some((e) => e[0] === "e" && e[1] === t.pollId);
}
function Fe(e, t, n) {
	let r = new Set(t.optionIds), i = /* @__PURE__ */ new Map(), a = [], o = (e) => {
		let t = i.get(e.pubkey);
		(!t || e.created_at > t.created_at || e.created_at === t.created_at && e.id < t.id) && i.set(e.pubkey, e);
	};
	for (let r of e) {
		let e = n?.get(r.pubkey);
		e && r.id === e.id && a.push(r.pubkey), Pe(r, t) && (e && r.id !== e.id && r.created_at > e.created_at && a.push(r.pubkey), o(r));
	}
	if (n) for (let e of n.values()) !a.includes(e.pubkey) && Pe(e, t) && o(e);
	let s = Object.fromEntries(t.optionIds.map((e) => [e, 0])), c = Object.fromEntries(t.optionIds.map((e) => [e, []])), l = 0, u = [...i.values()].sort((e, t) => t.created_at - e.created_at || (e.id < t.id ? -1 : +(e.id > t.id)));
	if (t.pollType === "singlechoice") for (let e of u) {
		let t;
		for (let n of e.tags) if (n[0] === "response" && typeof n[1] == "string") {
			t = n[1];
			break;
		}
		t !== void 0 && r.has(t) && (l += 1, s[t] += 1, c[t].push(e.pubkey));
	}
	else {
		let e = /* @__PURE__ */ new Set();
		for (let t of u) {
			e.clear();
			for (let n of t.tags) n[0] === "response" && typeof n[1] == "string" && r.has(n[1]) && e.add(n[1]);
			if (e.size !== 0) {
				l += 1;
				for (let n of e) s[n] += 1, c[n].push(t.pubkey);
			}
		}
	}
	return {
		results: {
			counts: s,
			voters: l,
			votersByOption: c
		},
		superseded: a
	};
}
var U = null, W = 0, Ie = null;
function G(e) {
	Ie = e;
}
function Le() {
	return Ie;
}
var K = /* @__PURE__ */ new Map(), q = [], J = null, Re = /* @__PURE__ */ new Set(), ze = null;
function Y(e) {
	for (let t of [...Re]) t(e);
}
function Be(e) {
	try {
		return e().catch(() => null);
	} catch {
		return Promise.resolve(null);
	}
}
function Ve() {
	J !== null && clearTimeout(J), J = null;
	let e = q;
	q = [];
	for (let t of e) t.resolve(null);
}
function He(e) {
	let t = [];
	for (let n of e) {
		let e = t.find((e) => !e.pollIds.has(n.request.pollId));
		e || (e = {
			pollIds: /* @__PURE__ */ new Set(),
			items: []
		}, t.push(e)), e.pollIds.add(n.request.pollId), e.items.push(n);
	}
	return t.map((e) => e.items);
}
function Ue(e) {
	J = null;
	let t = q;
	q = [];
	for (let n of He(t)) {
		let t = new AbortController();
		Be(() => e(n.map((e) => e.request), t.signal)).then((e) => {
			for (let t of n) t.resolve(e?.get(t.request.pollId) ?? null);
		});
	}
}
function We(e, t) {
	return new Promise((n) => {
		q.push({
			request: t,
			resolve: n
		}), J ??= setTimeout(() => Ue(e), Me);
	});
}
function Ge(e, t) {
	if (e.mode === "batch") return We(e.fetch, t);
	let n = new AbortController();
	return Be(() => e.fetch(t, n.signal));
}
function Ke(e) {
	(e?.mode !== U?.mode || e?.fetch !== U?.fetch) && (U = e, W += 1, Ve(), K.clear(), Y({ type: "fetcher" }));
}
function qe(e) {
	Ke(e ? {
		mode: "batch",
		fetch: e
	} : null);
}
function Je(e) {
	ze !== e && (ze = e, Y({ type: "voting" }));
}
function Ye() {
	return ze;
}
function Xe(e) {
	return Re.add(e), () => Re.delete(e);
}
var X = /* @__PURE__ */ new Map();
function Ze(e) {
	let t = e.tags.find((e) => e[0] === "e")?.[1];
	if (e.kind !== 1018 || !t || !Ne.test(e.pubkey)) return;
	let n = X.get(t) ?? /* @__PURE__ */ new Map(), r = n.get(e.pubkey);
	(!r || e.created_at >= r.created_at) && n.set(e.pubkey, e), z(X, t, n, je), Y({
		type: "vote",
		pollId: t
	});
}
function Qe(e) {
	for (let [t, n] of K) e - n.fetchedAt > V && K.delete(t);
}
function $e() {
	return U !== null;
}
function et(e, t) {
	return t ? new Promise((n) => {
		let r = () => n(null);
		t.addEventListener("abort", r, { once: !0 }), e.then((e) => {
			t.removeEventListener("abort", r), n(e);
		});
	}) : e;
}
async function tt(e, { signal: t, now: n = Date.now } = {}) {
	let r = U;
	if (!r || !Ne.test(e.pollId) || t?.aborted) return null;
	let i = W, a = `${e.pollId}:${e.endsAt ?? ""}`, o = K.get(a);
	if (!o || n() - o.fetchedAt > V) {
		Qe(n());
		let t = Ge(r, {
			pollId: e.pollId,
			relays: e.relays,
			until: e.endsAt
		}), i = {
			fetchedAt: n(),
			promise: t
		};
		o = i, z(K, a, i, H), t.then((e) => {
			e === null && K.get(a) === i && K.delete(a);
		});
	} else z(K, a, o, H);
	let s = await et(o.promise, t);
	if (t?.aborted || W !== i || s === null) return null;
	let c = B(X, e.pollId), { results: l, superseded: u } = Fe(s, e, c);
	if (c && u.length > 0) {
		for (let e of u) c.delete(e);
		c.size === 0 && X.delete(e.pollId);
	}
	return l;
}
function nt(e) {
	let t = e.replace(/\.[^.]*$/, "");
	return /[A-Za-z0-9_-]/.test(t) ? t.replace(/[^A-Za-z0-9_-]+/g, "_") : "emoji";
}
function rt(e) {
	let t = e.items[0];
	return e.items.length === 1 && t.type === "image" && e.ownedItemIds.has(t.id) ? "uploadedShortcode" : "singleValue";
}
function it(e) {
	let t = "", n = e.childCount === 1 && e.firstChild?.type.name === "paragraph" ? 0 : 1;
	return e.descendants((e) => {
		e.isText ? (t += e.text ?? "", (e.marks.length || /[\r\n\u2028\u2029]/u.test(e.text ?? "")) && n++) : e.type.name !== "paragraph" && n++;
	}), {
		text: t,
		forbidden: n,
		count: [...T(t)].length
	};
}
var at = /^:[\p{L}\p{N}_+-]{1,64}:?$/u;
function ot(e) {
	let t = e.childCount === 1 ? e.firstChild : null;
	if (t?.type.name !== "paragraph") return !1;
	let n = "", r = !0;
	return t.forEach((e) => {
		!e.isText || e.marks.length ? r = !1 : n += e.text ?? "";
	}), r && at.test(n);
}
function st(e) {
	let t = e.childCount === 1 ? e.firstChild : null;
	return t?.type.name === "paragraph" && t.childCount === 1 && t.firstChild?.type.name === "customEmoji";
}
function ct(e, t, n) {
	let r = n === "uploadedShortcode" ? it(e) : ut(e), i = n === "uploadedShortcode" ? it(t) : ut(t);
	return i.forbidden === 0 && (n === "uploadedShortcode" || i.count <= 1) || n === "singleValue" && ot(t) ? !0 : (r.count > 1 || r.forbidden > 0) && i.count <= r.count && i.forbidden <= r.forbidden;
}
function lt(e) {
	if (e.type === "text") {
		if (!e.text.trim() || [...T(e.text)].length !== 1 || /[\r\n]/.test(e.text)) throw Error("invalid_reaction_value");
		return { content: e.text };
	}
	let t = ge(e.emoji);
	if (!t || !/^[a-zA-Z0-9_-]+$/.test(t.shortcode)) throw Error("invalid_reaction_value");
	let n = [
		"emoji",
		t.shortcode,
		t.src
	], r = E(t.setAddress);
	return r && w(r.pubkey) && n.push(r.address), {
		content: `:${t.shortcode}:`,
		emojiTag: n
	};
}
function ut(e, t = !1) {
	if (typeof t != "boolean" && t.items.length > 0) {
		let n = it(e), r = t.items[0], i = null;
		if (rt(t) === "uploadedShortcode" && !r.isPlaceholder && !n.forbidden && !/\s/u.test(n.text)) {
			let e = n.text === "" ? nt(t.originalFileNames.get(r.id) ?? "") : he(n.text);
			if (/^[A-Za-z0-9_-]+$/.test(e)) {
				let t = {
					type: "customEmoji",
					emoji: {
						shortcode: e,
						src: r.src
					}
				};
				try {
					lt(t), i = t;
				} catch {}
			}
		}
		return {
			...n,
			value: i
		};
	}
	let n = typeof t == "boolean" && t, r = "", i = [], a = +!!n, o = 0;
	e.descendants((e) => {
		e.isText ? r += e.text ?? "" : e.type.name === "customEmoji" ? i.push(e.attrs) : e.type.name === "paragraph" ? o++ : e.type.name !== "doc" && a++;
	}), a += Math.max(0, o - 1);
	let s = [...T(r)].length + i.length, c = null;
	if (!a && s === 0) c = {
		type: "text",
		text: "+"
	};
	else if (!a && s === 1) {
		let e = i.length ? {
			type: "customEmoji",
			emoji: { ...i[0] }
		} : {
			type: "text",
			text: r
		};
		try {
			lt(e), c = e;
		} catch {}
	}
	return {
		value: c,
		count: s,
		forbidden: a
	};
}
var dt = 2147483647, Z = /* @__PURE__ */ new Set(), Q = null, $ = Infinity;
function ft() {
	Q !== null && (clearTimeout(Q), Q = null), $ = Infinity;
}
function pt() {
	let e = Infinity;
	for (let t of Z) t.deadlineMs < e && (e = t.deadlineMs);
	return e;
}
function mt(e) {
	if (Z.size === 0) {
		ft();
		return;
	}
	let t = pt(), n = Math.min(Math.max(t - e, 0), dt), r = e + n;
	Q !== null && $ <= r || (ft(), $ = r, Q = setTimeout(ht, n));
}
function ht() {
	Q = null, $ = Infinity;
	let e = Date.now(), t = [];
	for (let n of Z) n.deadlineMs <= e && t.push(n);
	for (let e of t) Z.delete(e);
	mt(e);
	for (let e of t) e.onReach();
}
function gt(e, t) {
	let n = {
		deadlineMs: e,
		onReach: t
	};
	return Z.add(n), mt(Date.now()), () => {
		Z.delete(n) && (Z.size === 0 ? ft() : pt() > $ && (ft(), mt(Date.now())));
	};
}
var _t = /* @__PURE__ */ new Map();
function vt(e, t) {
	let n = /* @__PURE__ */ new Date(e * 1e3), r = t ?? "";
	try {
		let e = _t.get(r);
		return e || (e = new Intl.DateTimeFormat(t ?? void 0, {
			dateStyle: "medium",
			timeStyle: "short"
		}), _t.set(r, e)), e.format(n);
	} catch {
		return n.toLocaleString();
	}
}
var yt = a("<span class=\"poll-summary-option-count svelte-6ksyjf\"> </span>"), bt = a("<span aria-hidden=\"true\"></span> <span class=\"poll-summary-option-label svelte-6ksyjf\"> </span> <!>", 1), xt = a("<button type=\"button\"><!></button>"), St = a("<div><!></div>"), Ct = a("<li><a class=\"poll-summary-voter svelte-6ksyjf\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"poll-summary-voter-avatar svelte-6ksyjf\" aria-hidden=\"true\"><!></span> <span class=\"poll-summary-voter-name svelte-6ksyjf\"> </span></a></li>"), wt = a("<li class=\"poll-summary-voters-more svelte-6ksyjf\"> </li>"), Tt = a("<ul class=\"poll-summary-voters svelte-6ksyjf\"><!> <!></ul>"), Et = a("<li class=\"poll-summary-item svelte-6ksyjf\"><!> <!></li>"), Dt = a("<ul class=\"poll-summary-options svelte-6ksyjf\"></ul>"), Ot = a("<div class=\"poll-summary-vote svelte-6ksyjf\"><button type=\"button\" class=\"poll-summary-vote-button svelte-6ksyjf\"> </button> <span class=\"poll-summary-vote-status svelte-6ksyjf\" role=\"status\"><!></span></div>"), kt = a("<div class=\"poll-summary-vote svelte-6ksyjf\"><span class=\"poll-summary-vote-status svelte-6ksyjf\" role=\"status\"> </span></div>"), At = a("<button type=\"button\" class=\"poll-summary-voters-toggle svelte-6ksyjf\"> </button>"), jt = a("<span class=\"poll-summary-meta-separator svelte-6ksyjf\" aria-hidden=\"true\">·</span> <span class=\"poll-summary-results-state\"> </span> <!>", 1), Mt = a("<span class=\"poll-summary-meta-separator svelte-6ksyjf\" aria-hidden=\"true\">·</span> <span> </span>", 1), Nt = a("<div class=\"poll-summary svelte-6ksyjf\"><!> <!> <p class=\"poll-summary-meta svelte-6ksyjf\"><span> </span> <span class=\"poll-summary-meta-separator svelte-6ksyjf\" aria-hidden=\"true\">·</span> <span class=\"svg-icon poll-summary-deadline-icon svelte-6ksyjf\" aria-hidden=\"true\"></span> <span> </span> <!></p></div>"), Pt = {
	hash: "svelte-6ksyjf",
	code: ".poll-summary.svelte-6ksyjf {display:flex;flex-direction:column;gap:8px;min-width:0;}.poll-summary-options.svelte-6ksyjf {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.poll-summary-item.svelte-6ksyjf {display:flex;flex-direction:column;gap:4px;min-width:0;}.poll-summary-option.svelte-6ksyjf {position:relative;display:flex;align-items:center;gap:10px;min-width:0;min-height:38px;padding:6px 12px;border:1px solid var(--border);border-radius:6px;background:var(--bg);box-sizing:border-box;font-size:max(0.85em, 0.875rem);line-height:1.35;}\n\n    /* 票の割合を選択肢の背景の帯で示す（角は選択肢と同じ 6px） */.poll-summary-option.has-results.svelte-6ksyjf {background:linear-gradient(\n                to right,\n                color-mix(in srgb, var(--theme, #2e7d32) 22%, transparent) var(--poll-result-ratio, 0%),\n                transparent var(--poll-result-ratio, 0%)\n            ),\n            var(--bg);}.poll-summary-option-count.svelte-6ksyjf {flex:0 0 auto;margin-inline-start:auto;color:var(--text-muted);font-size:1em;font-variant-numeric:tabular-nums;white-space:nowrap;}.poll-summary-marker.svelte-6ksyjf {flex:0 0 auto;width:0.9em;height:0.9em;border:2px solid var(--text-muted);border-radius:50%;box-sizing:border-box;}\n\n    /* アプリ全体のボタンの既定（中央寄せ・高さ 100%・太字）を打ち消し、表示だけのときと同じ見た目にする */.poll-summary-option.selectable.svelte-6ksyjf {justify-content:flex-start;width:100%;height:auto;color:inherit;font-family:inherit;font-weight:inherit;text-align:start;cursor:pointer;}\n\n    /* アプリ全体のボタンの hover 色（灰色）で、票の帯と文字が見えなくならないようにする */.poll-summary-option.selectable.svelte-6ksyjf:hover:not(:disabled) {border-color:var(--text-muted);background-color:var(--bg);color:var(--text);}\n\n    /* 送信中は押せないだけで、選択肢と票数は読めるままにする */.poll-summary-option.selectable.svelte-6ksyjf:disabled {opacity:1;cursor:progress;}.poll-summary-option.selectable.svelte-6ksyjf:focus-visible {outline:2px solid var(--theme);outline-offset:1px;}.poll-summary-option.chosen.svelte-6ksyjf {border-color:var(--theme);}.poll-summary-marker.chosen.svelte-6ksyjf {border-color:var(--theme);background:radial-gradient(circle, var(--theme) 0 45%, transparent 50%);}.poll-summary-marker.multiple.chosen.svelte-6ksyjf {background:var(--theme);}.poll-summary-vote.svelte-6ksyjf {display:flex;flex-wrap:wrap;align-items:center;gap:8px;}.poll-summary-vote-button.svelte-6ksyjf {height:auto;min-height:36px;padding:0 16px;border:1px solid var(--theme);border-radius:6px;background:var(--theme);color:#fff;font:inherit;font-size:max(0.85em, 0.875rem);cursor:pointer;}.poll-summary-vote-button.svelte-6ksyjf:hover:not(:disabled) {background-color:color-mix(in srgb, var(--theme) 88%, black);color:#fff;}.poll-summary-vote-button.svelte-6ksyjf:disabled {opacity:1;border-color:var(--border);background:transparent;color:var(--text-muted);cursor:default;}.poll-summary-vote-status.svelte-6ksyjf {color:var(--text-muted);font-size:max(0.75em, 0.8125rem);}.poll-summary-marker.multiple.svelte-6ksyjf {border-radius:3px;}.poll-summary-option-label.svelte-6ksyjf {min-width:0;overflow-wrap:anywhere;}.poll-summary-meta.svelte-6ksyjf {display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0;color:var(--text-muted);\n        /* 本文が小さいプレビューでも読めるよう下限を設ける */font-size:max(0.75em, 0.8125rem);}.poll-summary-voters-toggle.svelte-6ksyjf {min-height:24px;margin-inline-start:4px;padding:0 6px;border:1px solid var(--border);border-radius:6px;background:transparent;color:var(--text-muted);font:inherit;cursor:pointer;}.poll-summary-voters-toggle.svelte-6ksyjf:hover,\n    .poll-summary-voters-toggle[aria-expanded=\"true\"].svelte-6ksyjf {color:var(--text);border-color:var(--text-muted);}.poll-summary-voters.svelte-6ksyjf {display:flex;flex-wrap:wrap;gap:4px 10px;margin:0;padding:0 4px 2px 12px;list-style:none;font-size:max(0.75em, 0.8125rem);}.poll-summary-voter.svelte-6ksyjf {display:inline-flex;align-items:center;gap:4px;max-width:100%;min-width:0;color:var(--text);text-decoration:none;}.poll-summary-voter.svelte-6ksyjf:hover .poll-summary-voter-name:where(.svelte-6ksyjf) {text-decoration:underline;}.poll-summary-voter-name.svelte-6ksyjf {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.poll-summary-voter-avatar.svelte-6ksyjf {flex:0 0 auto;width:1.5em;height:1.5em;}.poll-summary-voter-avatar.svelte-6ksyjf .poll-summary-voter-avatar-root {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.poll-summary-voter-avatar.svelte-6ksyjf .poll-summary-voter-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.poll-summary-voters-more.svelte-6ksyjf {align-self:center;color:var(--text-muted);}.poll-summary-meta-separator.svelte-6ksyjf {margin-inline:2px;}.poll-summary-deadline-icon.svelte-6ksyjf {--svg: var(--text-muted);width:1.2em;height:1.2em;mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function Ft(a, c) {
	t(c, !0), s(a, Pt);
	let se = () => oe(le, "$locale", T), w = () => oe(ce, "$_", T), [T, he] = re(), E = ae(c, "pollId", 3, null), ge = ae(c, "relays", 19, () => []), ve = ae(c, "allowVote", 3, !1), ye = ae(c, "scrollRoot", 3, null), D = S(null), O = S(!1), be = S(typeof IntersectionObserver > "u"), xe = b(() => c.poll.options.map((e) => e.id).join(",")), k = b(() => ge().join(",")), A = b(() => c.poll.endsAt), Se = b(() => c.poll.pollType), Ce = S(0), j = S(p(Ye()));
	y(() => (C(j, Ye(), !0), Xe((e) => {
		e.type === "voting" ? C(j, Ye(), !0) : (e.type === "fetcher" || e.pollId === E()) && C(Ce, g(Ce) + 1);
	})));
	let we = "";
	y(() => {
		g(Ce);
		let e = E(), t = {
			pollId: e ?? "",
			relays: g(k) ? g(k).split(",") : [],
			endsAt: g(A),
			pollType: g(Se),
			optionIds: g(xe) ? g(xe).split(",") : []
		}, n = `${t.pollId}|${g(xe)}|${g(A) ?? ""}|${g(Se)}`;
		if (n !== we && C(D, null), we = n, !g(be) || !e || t.optionIds.length === 0 || !$e()) return;
		let r = new AbortController();
		return C(O, !0), tt(t, { signal: r.signal }).then((e) => {
			r.signal.aborted || (C(D, e, !0), C(O, !1));
		}), () => {
			r.abort(), C(O, !1);
		};
	});
	let M = S(!1), Te = Le(), Ee = b(() => ({
		client: de.externalNostrClient,
		customUrlTemplate: de.externalNostrClientCustomUrl
	}));
	function De(e) {
		return (g(D)?.votersByOption[e] ?? []).slice(0, 20);
	}
	let Oe = b(() => !g(M) || !g(D) ? "" : [...new Set(c.poll.options.flatMap((e) => De(e.id)))].sort().join(","));
	y(() => {
		if (!g(Oe) || !Te) return;
		let e = g(Oe).split(",");
		ie(() => Te.load(e.map((e) => ({
			pubkey: e,
			relayHints: []
		}))));
	});
	let N = S(p(Date.now()));
	y(() => {
		if (!(g(A) === null || g(A) * 1e3 <= g(N))) return gt(g(A) * 1e3, () => {
			C(N, Date.now(), !0);
		});
	});
	function ke() {
		return c.poll.endsAt !== null && c.poll.endsAt * 1e3 <= Date.now();
	}
	let P = b(() => c.poll.endsAt !== null && c.poll.endsAt * 1e3 <= g(N));
	function F(e) {
		return !g(D) || g(D).voters === 0 ? 0 : Math.round((g(D).counts[e] ?? 0) / g(D).voters * 100);
	}
	let I = b(() => c.poll.pollType === "multiplechoice"), L = b(() => ve() && !!g(j) && !!E() && !g(P) && c.poll.options.length > 0), R = b(() => {
		let e = g(j)?.pubkey;
		return !g(D) || !e ? [] : c.poll.options.flatMap((t) => g(D).votersByOption[t.id]?.includes(e) ? [t.id] : []);
	}), Ae = b(() => g(R).length > 0), z = S(p([])), B = S(!1), V = S("idle"), H = S(null), je = b(() => g(j)?.pubkey ?? null);
	y(() => {
		g(je), ie(() => {
			C(B, !1), C(V, "idle"), C(H, null);
		});
	});
	function Me(e) {
		return e === "no_write_relays" ? "poll.vote.error_no_write_relays" : e === "nostr_sign_event_not_supported" ? "poll.vote.error_sign_unsupported" : e === "poll_vote_invalid" && ke() ? "poll.vote.error_ended" : "poll.vote.failed";
	}
	y(() => {
		let e = g(R);
		ie(() => g(B)) || C(z, [...e], !0);
	});
	function Ne(e, t) {
		e.preventDefault(), e.stopPropagation(), g(L) && g(V) !== "sending" && (C(z, g(I) ? g(z).includes(t) ? g(z).filter((e) => e !== t) : [...g(z), t] : [t], !0), C(B, !0), C(V, "idle"), C(H, null));
	}
	let Pe = b(() => g(z).length === g(R).length && g(z).every((e) => g(R).includes(e))), Fe = b(() => g(L) && g(V) !== "sending" && g(z).length > 0 && !(g(Ae) && g(Pe)));
	async function U(e) {
		e.preventDefault(), e.stopPropagation();
		let t = g(j);
		if (!g(Fe) || !t || !E()) return;
		if (ke()) {
			C(N, Date.now(), !0), C(V, "error"), C(H, "poll.vote.error_ended");
			return;
		}
		C(V, "sending"), C(H, null);
		let n = () => g(j)?.pubkey === t.pubkey;
		try {
			let e = await t.submit({
				pollId: E(),
				pollType: c.poll.pollType,
				optionIds: c.poll.options.map((e) => e.id),
				responses: [...g(z)],
				endsAt: c.poll.endsAt,
				relays: [...ge()]
			});
			if (e.success && e.event && Ze(e.event), !n()) return;
			if (!e.success) {
				C(V, "error"), C(H, Me(e.error), !0), g(H) === "poll.vote.error_ended" && C(N, Date.now(), !0);
				return;
			}
			C(V, "done"), C(B, !1);
		} catch {
			if (!n()) return;
			C(V, "error"), C(H, Me(void 0), !0);
		}
	}
	let W = b(() => c.poll.endsAt ? vt(c.poll.endsAt, se()) : null), Ie = b(() => g(W) === null ? w()("poll.quote.no_deadline") : g(P) ? w()("poll.quote.ended", { values: { date: g(W) } }) : w()("poll.quote.ends_at", { values: { date: g(W) } }));
	var G = Nt(), K = v(G), q = (t) => {
		var a = Dt();
		l(a, 21, () => c.poll.options, (e) => e.id, (t, a) => {
			var s = Et();
			{
				let t = (e) => {
					var t = bt(), r = ne(t);
					let i;
					var s = m(r, 2), c = h(s, !0), l = m(s, 2), f = (e) => {
						var t = yt(), n = h(t, !0);
						_((e) => u(n, e), [() => w()("poll.results.option_count", { values: {
							count: g(D).counts[g(a).id] ?? 0,
							percent: F(g(a).id)
						} })]), o(e, t);
					};
					d(l, (e) => {
						g(D) && e(f);
					}), _((e) => {
						i = n(r, 1, "poll-summary-marker svelte-6ksyjf", null, i, {
							multiple: g(I),
							chosen: e
						}), u(c, g(a).label);
					}, [() => g(z).includes(g(a).id)]), o(e, t);
				};
				var c = v(s), f = (s) => {
					var c = xt();
					let l;
					var u = v(c);
					t(u), i(c), _((e, t, i) => {
						l = n(c, 1, "poll-summary-option selectable svelte-6ksyjf", null, l, {
							"has-results": !!g(D),
							chosen: e
						}), x(c, "aria-pressed", t), c.disabled = g(V) === "sending", r(c, i);
					}, [
						() => g(z).includes(g(a).id),
						() => g(z).includes(g(a).id),
						() => g(D) ? `--poll-result-ratio: ${F(g(a).id)}%;` : void 0
					]), e("click", c, (e) => Ne(e, g(a).id)), o(s, c);
				}, p = (e) => {
					var s = St();
					let c;
					var l = v(s);
					t(l), i(s), _((e) => {
						c = n(s, 1, "poll-summary-option svelte-6ksyjf", null, c, { "has-results": !!g(D) }), r(s, e);
					}, [() => g(D) ? `--poll-result-ratio: ${F(g(a).id)}%;` : void 0]), o(e, s);
				};
				d(c, (e) => {
					g(L) ? e(f) : e(p, -1);
				});
				var ee = m(c, 2), te = (e) => {
					let t = b(() => g(D).votersByOption[g(a).id] ?? []);
					var n = Tt(), r = v(n);
					l(r, 16, () => De(g(a).id), (e) => e, (e, t) => {
						let n = b(() => Te?.read(t)), r = b(() => me(t, g(n)));
						var a = Ct(), s = v(a), c = v(s), l = v(c);
						{
							let e = b(() => g(n)?.displayName), r = b(() => g(n)?.name), i = b(() => g(n)?.picture);
							fe(l, {
								get pubkeyHex() {
									return t;
								},
								get displayName() {
									return g(e);
								},
								get name() {
									return g(r);
								},
								get src() {
									return g(i);
								},
								fallbackAriaLabel: "",
								fallbackDelayMs: 0,
								rootClassName: "poll-summary-voter-avatar-root",
								imageClassName: "poll-summary-voter-avatar-image"
							});
						}
						i(c);
						var d = m(c, 2), f = h(d, !0);
						i(s), i(a), _((e, t) => {
							x(s, "href", e), x(s, "title", g(r)), u(f, t);
						}, [() => ue({
							pubkey: t,
							relayHints: []
						}, g(Ee)), () => pe(g(r))]), o(e, a);
					});
					var s = m(r, 2), c = (e) => {
						var n = wt(), r = h(n, !0);
						_((e) => u(r, e), [() => w()("poll.results.more_voters", { values: { count: g(t).length - 20 } })]), o(e, n);
					};
					d(s, (e) => {
						g(t).length > 20 && e(c);
					}), i(n), _((e) => x(n, "aria-label", e), [() => w()("poll.results.voters_of", { values: { option: g(a).label } })]), o(e, n);
				};
				d(ee, (e) => {
					g(M) && g(D) && (g(D).votersByOption[g(a).id]?.length ?? 0) > 0 && e(te);
				}), i(s);
			}
			o(t, s);
		}), i(a), _((e) => x(a, "aria-label", e), [() => w()("poll.options_label")]), o(t, a);
	};
	d(K, (e) => {
		c.poll.options.length > 0 && e(q);
	});
	var J = m(K, 2), Re = (t) => {
		var n = Ot(), r = v(n), a = h(r, !0), s = m(r, 2), c = v(s), l = (e) => {
			var t = f();
			_((e) => u(t, e), [() => w()("poll.vote.done")]), o(e, t);
		}, p = (e) => {
			var t = f();
			_((e) => u(t, e), [() => w()(g(H) ?? "poll.vote.failed")]), o(e, t);
		}, ee = (e) => {
			var t = f();
			_((e) => u(t, e), [() => w()("poll.vote.voted")]), o(e, t);
		};
		d(c, (e) => {
			g(V) === "done" ? e(l) : g(V) === "error" ? e(p, 1) : g(Ae) && e(ee, 2);
		}), i(s), i(n), _((e) => {
			r.disabled = !g(Fe), u(a, e);
		}, [() => w()(g(V) === "sending" ? "poll.vote.sending" : g(Ae) ? "poll.vote.change" : "poll.vote.submit")]), e("click", r, U), o(t, n);
	}, ze = (e) => {
		var t = kt(), n = v(t), r = h(n, !0);
		i(t), _((e) => u(r, e), [() => w()(g(H))]), o(e, t);
	};
	d(J, (e) => {
		g(L) ? e(Re) : ve() && g(V) === "error" && g(H) && e(ze, 1);
	});
	var Y = m(J, 2), Be = v(Y), Ve = h(Be, !0), He = m(Be, 6), Ue = h(He, !0), We = m(He, 2), Ge = (t) => {
		var n = jt(), r = m(ne(n), 2), i = h(r, !0), a = m(r, 2), s = (t) => {
			var n = At(), r = h(n, !0);
			_((e) => {
				x(n, "aria-expanded", g(M)), u(r, e);
			}, [() => w()(g(M) ? "poll.results.hide_voters" : "poll.results.show_voters")]), e("click", n, (e) => {
				e.preventDefault(), e.stopPropagation(), C(M, !g(M));
			}), o(t, n);
		};
		d(a, (e) => {
			g(D).voters > 0 && e(s);
		}), _((e) => u(i, e), [() => w()(g(P) ? "poll.results.final" : "poll.results.interim", { values: { count: g(D).voters } })]), o(t, n);
	}, Ke = (e) => {
		var t = Mt(), n = m(ne(t), 2), r = h(n, !0);
		_((e) => u(r, e), [() => w()("poll.results.loading")]), o(e, t);
	};
	d(We, (e) => {
		g(D) ? e(Ge) : g(O) && e(Ke, 1);
	}), i(Y), i(G), ee(G, (e, t) => _e?.(e, t), () => ({
		enabled: !g(be),
		once: !0,
		root: ye(),
		rootMargin: "160px",
		onEnterView: () => {
			C(be, !0);
		}
	})), _((e) => {
		u(Ve, e), u(Ue, g(Ie));
	}, [() => g(I) ? w()("poll.type_multiple") : w()("poll.type_single")]), o(a, G), te(), he();
}
c(["click"]);
export { A as C, O as D, be as E, k as O, Se as S, D as T, Ae as _, st as a, R as b, qe as c, we as d, M as f, I as g, Ee as h, ut as i, Je as l, F as m, ct as n, lt as o, j as p, rt as r, G as s, Ft as t, z as u, De as v, Ce as w, ve as x, L as y };

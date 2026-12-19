import { $ as e, A as t, At as n, D as r, E as i, I as a, It as o, J as s, K as c, M as l, O as u, Q as d, R as f, V as p, _t as m, et as h, f as ee, gt as g, i as _, it as v, kt as y, lt as te, mt as b, nt as x, o as S, pt as C, q as ne, r as w, s as re, ut as ie, v as T, wt as E, x as D, xt as O, y as k, yt as A } from "./index-client-BT0G1IZp.js";
import { d as j } from "./esm-D0lnBI_d.js";
import { n as M } from "./relayConfigUtils-DCjtcA7g.js";
import { a as N, o as P, t as F, u as I } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as L } from "./create-id-CKC7oW-9.js";
import { a as R, n as ae } from "./ehagakiDb-Db6fb6pk.js";
import { i as z, r as oe, t as B } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { Q as se, tt as V } from "./postHistoryRepository-Copm-rT-.js";
import { c as ce, t as H } from "./zapReceipt-B7TKK55k.js";
import { o as U } from "./PollSummary-gkcrAd5Z.js";
import { t as W } from "./appAssetUrl-ZSflQC3N.js";
function G(e) {
	let t = {
		status: "invalid-reference",
		reference: null
	};
	if (e.kind !== 7) return t;
	let n = e.tags.filter((e) => e[0] === "e").at(-1);
	if (!n) return e.tags.some((e) => e[0] === "a") ? {
		status: "unsupported-reference",
		reference: null
	} : t;
	if (!j(n[1])) return t;
	let r = n[3], i = r?.trim().toLowerCase(), a = j(r) ? r : (i === "root" || i === "reply" || i === "mention") && n[4] || null;
	if (r && !j(r) && ![
		"root",
		"reply",
		"mention"
	].includes(i ?? "") || a && !j(a)) return t;
	let o = e.tags.filter((e) => e[0] === "p").at(-1);
	if (o && !j(o[1])) return t;
	let s = o?.[1] ?? null;
	if (a && s && a !== s) return t;
	let c = /* @__PURE__ */ new Set();
	for (let n of e.tags.filter((e) => e[0] === "k")) {
		let e = Number(n[1]);
		if (n[1] === void 0 || !Number.isInteger(e) || e < 0 || e > 65535 || n[1] !== String(e)) return t;
		c.add(e);
	}
	return c.size > 1 ? t : {
		status: "valid",
		reference: {
			eventId: n[1],
			authorHint: s ?? a,
			targetKindHint: [...c][0] ?? null,
			relayHints: M.sanitizeExternalRelayUrls([n[2] ?? "", o?.[2] ?? ""])
		}
	};
}
function K(e, t) {
	return e.eventId === t.eventId && (!e.authorHint || t.targetAuthorPubkey == null || e.authorHint === t.targetAuthorPubkey) && (e.targetKindHint == null || t.targetKind == null || e.targetKindHint === t.targetKind);
}
function q(e) {
	return e === 7 || e === 9735;
}
function J(e) {
	return e.kind === 9735 ? ce(e) : G(e);
}
var Y = "repaired.postHistory.savedReactions.v1.rule1";
function X(e) {
	return M.sanitizeExternalRelayUrls(e ?? [], { limit: M.EXTERNAL_INPUT_RELAY_LIMIT });
}
function le(e) {
	return e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
}
function ue(e, t) {
	return e.length === t.length && e.every((e, n) => B(e, t[n]));
}
function de(e) {
	return e === 1 || e === 7 || e === 42 || e === 1111 || e === 9735;
}
function Z(e) {
	return e.kind === 1 || e.kind === 42 || e.kind === 1111 ? I(e).parentId : q(e.kind) ? J(e).reference?.eventId ?? null : null;
}
function fe(e) {
	if (e.kind === 1 || e.kind === 42 || e.kind === 1111) return I(e).rootId ?? void 0;
}
function pe(e) {
	return e.kind === 7 ? ["reaction"] : e.kind === 9735 ? ["zap"] : ["direct-reply"];
}
function me(e) {
	return e.filter((e) => e.kind === 1 || e.kind === 42 || e.kind === 1111);
}
function he(e) {
	return e.filter((e) => e.kind === 7);
}
function ge(e) {
	return e.filter((e) => e.kind === H);
}
function _e(e, t) {
	return e.parentEventId !== t.parentEventId || e.rootEventId !== t.rootEventId || e.authorPubkey !== t.authorPubkey || e.kind !== t.kind || e.content !== t.content || e.createdAt !== t.createdAt || !B(e.relayUrls, t.relayUrls) || !B(e.discoveredAs, t.discoveredAs) || !ue(e.tags, t.tags) || !P(e.rawEvent, t.rawEvent);
}
var ve = new class {
	db;
	now;
	console;
	reactionRepairPromise;
	constructor(e = ae, t = Date.now, n = globalThis.console === void 0 ? {
		log: () => void 0,
		warn: () => void 0,
		error: () => void 0
	} : globalThis.console) {
		this.db = e, this.now = t, this.console = n;
	}
	ensureSavedReactionsRepaired() {
		return this.reactionRepairPromise ||= this.repairSavedReactions().catch((e) => {
			throw this.reactionRepairPromise = void 0, e;
		}), this.reactionRepairPromise;
	}
	async isSavedReactionRepairCheckpointed() {
		return (await this.db.legacyImportState.get(Y))?.done === !0;
	}
	async repairSavedReactions() {
		await this.isSavedReactionRepairCheckpointed() || await this.db.transaction("rw", this.db.events, this.db.postHistoryChildInteractions, this.db.postHistory, this.db.legacyImportState, async () => {
			if (await this.isSavedReactionRepairCheckpointed()) return;
			let e = await this.db.postHistoryChildInteractions.where("kind").equals(7).toArray().then((e) => V(this.db, "postHistoryChildInteractions").hydrate(e)), t = [], n = [];
			for (let r of e) {
				if (r.id !== r.eventId || !N(r.rawEvent, {
					...r,
					pubkeyHex: r.authorPubkey
				})) {
					n.push(r.id);
					continue;
				}
				let e = z(r.rawEvent), i = e ? G(e.event).reference : null;
				!i || i.eventId === r.eventId ? n.push(r.id) : t.push({
					record: r,
					reference: i
				});
			}
			let r = Array.from(new Set(t.map(({ reference: e }) => e.eventId))), i = await V(this.db, "postHistory").bulkGet(r), a = new Map(i.flatMap((e) => e ? [[e.eventId, e]] : [])), o = [];
			for (let { record: e, reference: r } of t) {
				let t = a.get(r.eventId);
				t && !K(r, {
					eventId: t.eventId,
					targetAuthorPubkey: t.pubkeyHex,
					targetKind: t.kind
				}) ? n.push(e.id) : e.parentEventId !== r.eventId && o.push({
					...e,
					parentEventId: r.eventId,
					updatedAt: this.now()
				});
			}
			n.length && await this.db.postHistoryChildInteractions.bulkDelete(n), o.length && await V(this.db, "postHistoryChildInteractions").bulkPut(o), await this.db.legacyImportState.put({
				id: Y,
				done: !0,
				updatedAt: this.now()
			});
		});
	}
	async filterKnownReactionTargets(e, t) {
		let n = new Map(t.map((e) => [e.eventId, e])), r = [], i = e.filter((e) => {
			let t = n.get(e.parentEventId);
			if (!q(e.kind) || !t) return !0;
			let i = J({
				id: e.eventId,
				pubkey: e.authorPubkey,
				kind: e.kind,
				tags: e.tags,
				content: e.content,
				created_at: e.createdAt,
				sig: ""
			}).reference;
			return i && K(i, t) ? !0 : (r.push(e.id), !1);
		});
		return r.length && await this.db.postHistoryChildInteractions.bulkDelete(r), i;
	}
	async getChildInteractions(e, t) {
		if (!e) return [];
		await this.ensureSavedReactionsRepaired();
		let n = await this.db.postHistoryChildInteractions.where("[parentEventId+createdAt]").between([e, R.minKey], [e, R.maxKey]).toArray().then((e) => V(this.db, "postHistoryChildInteractions").hydrate(e));
		return le(t ? await this.filterKnownReactionTargets(n, [t]) : n);
	}
	async getChildInteractionsForParents(e, t) {
		let n = Array.from(new Set(e.filter((e) => !!e)));
		if (n.length === 0) return [];
		await this.ensureSavedReactionsRepaired();
		let r = await this.db.postHistoryChildInteractions.where("parentEventId").anyOf(n).toArray().then((e) => V(this.db, "postHistoryChildInteractions").hydrate(e));
		return t ? this.filterKnownReactionTargets(r, t) : r;
	}
	async getDirectReplyInteractions(e) {
		return me(await this.getChildInteractions(e));
	}
	async getReactionInteractions(e) {
		return he(await this.getChildInteractions(e));
	}
	async getZapInteractionsForParents(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		if (t.length === 0) return [];
		let n = await this.db.postHistoryChildInteractions.where("parentEventId").anyOf(t).filter((e) => e.kind === H).toArray();
		return ge(await V(this.db, "postHistoryChildInteractions").hydrate(n));
	}
	async upsertChildInteractions(e) {
		if (!e.parentEventId || e.events.length === 0) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			ignoredCount: e.events.length
		};
		await this.ensureSavedReactionsRepaired();
		let t = e.fetchedAt === void 0 ? this.now() : e.fetchedAt, n = 0, r = /* @__PURE__ */ new Map();
		for (let t of e.events) {
			if (!t?.event?.id || !de(t.event.kind) || Z(t.event) !== e.parentEventId || t.event.id === e.parentEventId) {
				n += 1;
				continue;
			}
			let i = r.get(t.event.id);
			i && !P(i.event, t.event) ? (this.console.warn("post_history_child_interaction_conflict", t.event.id), n += 1) : r.set(t.event.id, {
				event: t.event,
				relayUrls: X([...i?.relayUrls ?? [], ...t.relayUrls ?? []])
			});
		}
		let i = Array.from(r.values());
		if (i.length === 0) return {
			insertedCount: 0,
			updatedCount: 0,
			unchangedCount: 0,
			ignoredCount: n
		};
		let a = 0, o = 0, s = 0;
		return await this.db.transaction("rw", this.db.events, this.db.postHistoryChildInteractions, this.db.postHistory, this.db.postHistoryChildWriteGeneration, async () => {
			if (typeof e.expectedChildGeneration == "number" && await se(this.db) !== e.expectedChildGeneration) return;
			let r = i.some((e) => q(e.event.kind)) ? await V(this.db, "postHistory").get(e.parentEventId) : void 0, c = [...e.reactionTarget ? [e.reactionTarget] : [], ...r ? [{
				eventId: r.eventId,
				targetAuthorPubkey: r.pubkeyHex,
				targetKind: r.kind
			}] : []], l = i.filter((e) => {
				if (!q(e.event.kind)) return !0;
				let t = J(e.event).reference;
				return !t || c.some((e) => !K(t, e)) ? (n += 1, !1) : !0;
			});
			if (l.length === 0) return;
			let u = l.map((e) => e.event.id), d = await V(this.db, "postHistoryChildInteractions").bulkGet(u), f = /* @__PURE__ */ new Map();
			d.forEach((e) => {
				e && f.set(e.eventId, e);
			});
			let p = l.map((n) => {
				let r = f.get(n.event.id), i = X([...r?.relayUrls ?? [], ...n.relayUrls ?? []]), c = fe(n.event), l = Array.from(/* @__PURE__ */ new Set([...r?.discoveredAs ?? [], ...pe(n.event)])), u = {
					id: n.event.id,
					eventId: n.event.id,
					parentEventId: e.parentEventId,
					...c ? { rootEventId: c } : {},
					authorPubkey: n.event.pubkey,
					kind: n.event.kind,
					content: n.event.content,
					tags: n.event.tags.map((e) => [...e]),
					createdAt: n.event.created_at,
					relayUrls: i,
					discoveredAs: l,
					rawEvent: F(n.event),
					fetchedAt: t ?? r?.fetchedAt ?? 0,
					updatedAt: this.now(),
					schemaVersion: 1
				};
				return r ? _e(r, u) ? o += 1 : s += 1 : a += 1, u;
			});
			await V(this.db, "postHistoryChildInteractions").bulkPut(p);
		}), {
			insertedCount: a,
			updatedCount: o,
			unchangedCount: s,
			ignoredCount: n
		};
	}
	async deleteChildInteractionsForParent(e) {
		e && await this.db.postHistoryChildInteractions.where("parentEventId").equals(e).delete();
	}
	async deleteChildInteractionsForParents(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		t.length !== 0 && await this.db.postHistoryChildInteractions.where("parentEventId").anyOf(t).delete();
	}
	async deleteChildInteractionsForPostHistoryPubkey(e) {
		if (!e) return;
		let t = await this.db.postHistory.where("pubkeyHex").equals(e).primaryKeys();
		await this.deleteChildInteractionsForParents(t.map(String));
	}
	async deleteChildInteractionByEventId(e) {
		e && await this.db.postHistoryChildInteractions.delete(e);
	}
	async deleteChildInteractionsByEventIds(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		t.length !== 0 && await this.db.postHistoryChildInteractions.bulkDelete(t);
	}
}();
function ye(e) {
	return Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
}
function be(e, t) {
	let n = e.scrollHeight - e.clientHeight;
	if (n <= 1) return !1;
	let r = e.scrollTop <= 0, i = e.scrollTop >= n - 1;
	return t > 0 ? !i : t < 0 && !r;
}
function Q(e, t) {
	let n = e.scrollWidth - e.clientWidth;
	if (n <= 1) return !1;
	let r = e.scrollLeft <= 0, i = e.scrollLeft >= n - 1;
	return t > 0 ? !i : t < 0 && !r;
}
function xe(e, t, n = null) {
	if (n && be(n, t.deltaY)) return !1;
	let r = ye(t);
	if (!Q(e, r)) return !1;
	let i = Math.max(0, e.scrollWidth - e.clientWidth);
	return e.scrollLeft = Math.min(i, Math.max(0, e.scrollLeft + r)), !0;
}
var Se = s("<div class=\"media-gallery-cell svelte-w2vv8k\" role=\"listitem\"><!></div>"), Ce = s("<div><div role=\"list\" data-media-gallery=\"\"></div> <button type=\"button\" class=\"gallery-page-button gallery-page-left svelte-w2vv8k\"><span class=\"gallery-page-icon svelte-w2vv8k\" aria-hidden=\"true\"></span></button> <button type=\"button\" class=\"gallery-page-button gallery-page-right svelte-w2vv8k\"><span class=\"gallery-page-icon svelte-w2vv8k\" aria-hidden=\"true\"></span></button></div>"), we = {
	hash: "svelte-w2vv8k",
	code: ".media-gallery.svelte-w2vv8k {display:flex;align-items:stretch;flex-shrink:0;width:100%;min-width:0;min-height:180px;height:var(--media-gallery-height, auto);overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;gap:4px;background-color:var(--window);}.responsive-gallery .media-gallery.svelte-w2vv8k,\n    .media-gallery-preview.svelte-w2vv8k {\n        /* Scale between the 360px and 560px viewport widths. */--media-gallery-height: clamp(180px, calc(70vw - 72px), 320px);--media-gallery-max-width: clamp(160px, calc(60vw - 56px), 280px);--media-gallery-item-height: 100%;}.media-gallery-preview.svelte-w2vv8k {background-color:transparent;overscroll-behavior-x:contain;}.media-gallery-preview.svelte-w2vv8k:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}.gallery-shell.svelte-w2vv8k {position:relative;flex-shrink:0;width:100%;min-width:0;}.gallery-page-button.svelte-w2vv8k {display:none;}\n\n    @media (hover: hover) and (pointer: fine) {.gallery-page-button.svelte-w2vv8k {position:absolute;top:50%;translate:0 -50%;z-index:3;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgb(28 32 36 / 88%);color:white;cursor:pointer;opacity:0;pointer-events:none;}.gallery-shell.svelte-w2vv8k:hover .gallery-page-button[aria-disabled=\"false\"]:where(.svelte-w2vv8k),\n        .gallery-page-button.svelte-w2vv8k:focus-visible {opacity:1;pointer-events:auto;}.gallery-page-button.svelte-w2vv8k:hover {background-color:rgb(28 32 36 / 98%);color:white;}.gallery-page-button.svelte-w2vv8k:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.gallery-page-button[aria-disabled=\"true\"].svelte-w2vv8k {cursor:default;}.gallery-dragging.svelte-w2vv8k .gallery-page-button:where(.svelte-w2vv8k) {visibility:hidden;}.gallery-page-left.svelte-w2vv8k {left:8px;}.gallery-page-right.svelte-w2vv8k {right:8px;}.gallery-page-icon.svelte-w2vv8k {width:20px;height:20px;background:currentColor;mask-position:center;mask-repeat:no-repeat;mask-size:contain;}.gallery-page-right.svelte-w2vv8k .gallery-page-icon:where(.svelte-w2vv8k) {rotate:180deg;}\n    }.media-gallery-cell.svelte-w2vv8k {display:flex;flex:none;max-width:100%;}\n\n    @media (hover: none) and (pointer: coarse) {.media-gallery.svelte-w2vv8k {scrollbar-width:none;}.media-gallery.svelte-w2vv8k::-webkit-scrollbar {display:none;}\n    }"
};
function Te(t, s) {
	n(s, !0), l(t, we);
	let d = () => re(L, "$_", m), [m, _] = S(), x = w(s, "element", 15), T = w(s, "preview", 3, !1), E = w(s, "dragging", 3, !1), k = O(!1), j = O(!1), M = W("icons/arrow_back_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
	function N() {
		A(k, !!x() && Q(x(), -1), !0), A(j, !!x() && Q(x(), 1), !0);
	}
	function P(e) {
		if (!x() || !Q(x(), e)) return;
		let t = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		x().scrollBy({
			left: e * x().clientWidth,
			behavior: t ? "auto" : "smooth"
		});
	}
	ie(() => {
		if (!x()) return;
		let e = x(), t = s.items.length;
		if (N(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(N);
		n.observe(e);
		for (let r = 0; r < t; r++) {
			let t = e.children[r];
			t && n.observe(t);
		}
		return () => n.disconnect();
	});
	var F = ne(), I = b(F), R = (t) => {
		var n = Ce(), l = C(n);
		f(l, 23, () => s.items, (e) => e.id, (e, t, n) => {
			var r = Se(), i = C(r);
			a(i, () => s.renderItem, () => v(t), () => v(n)), o(r), c(e, r);
		}), o(l), ee(l, (e) => x(e), () => x());
		var p = g(l, 2), m = C(p);
		let _;
		o(p);
		var y = g(p, 2), b = C(y);
		let S;
		o(y), o(n), te((e, t, a) => {
			r(n, 1, u(["gallery-shell", { "gallery-dragging": E() }]), "svelte-w2vv8k"), r(l, 1, u([
				"media-gallery",
				s.class,
				{ "media-gallery-preview": T() }
			]), "svelte-w2vv8k"), D(l, "tabindex", T() ? 0 : void 0), D(l, "aria-label", e), D(p, "aria-label", t), D(p, "aria-disabled", !v(k)), D(p, "tabindex", v(k) ? 0 : -1), _ = i(m, "", _, { "mask-image": `url("${M}")` }), D(y, "aria-label", a), D(y, "aria-disabled", !v(j)), D(y, "tabindex", v(j) ? 0 : -1), S = i(b, "", S, { "mask-image": `url("${M}")` });
		}, [
			() => d()("mediaGallery.aria_label"),
			() => d()("mediaGallery.previous_page"),
			() => d()("mediaGallery.next_page")
		]), h("dragover", l, function(...e) {
			s.ondragover?.apply(this, e);
		}), h("drop", l, function(...e) {
			s.ondrop?.apply(this, e);
		}), h("scroll", l, N), e("click", p, () => P(-1)), e("click", y, () => P(1)), c(t, n);
	};
	p(I, (e) => {
		s.items.length > 0 && e(R);
	}), c(t, F), y(), _();
}
d(["click"]);
var Ee = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"src",
	"alt",
	"fillWidth",
	"class",
	"onload"
]), De = s("<img/>"), Oe = {
	hash: "svelte-9oxo67",
	code: "img.svelte-9oxo67 {display:block;height:100%;object-fit:contain;transform:scale(var(--media-gallery-image-zoom, 1));}.fill-width.svelte-9oxo67 {width:100%;}"
};
function ke(e, r) {
	n(r, !0), l(e, Oe);
	let i = w(r, "fillWidth", 3, !1), a = _(r, Ee), o = O(m({
		width: 0,
		height: 0
	})), s = O(void 0), u = E(() => {
		if (v(s)?.src !== r.src || !v(s).width || !v(s).height || !v(o).width || !v(o).height) return 1;
		let e = v(o).width / v(s).width, t = v(o).height / v(s).height, n = Math.min(e, t), i = v(s).width < v(s).height ? e : t;
		return Math.min(1.5, i / n);
	}), d = (e) => {
		let t = e.currentTarget;
		A(s, {
			src: r.src,
			width: t.naturalWidth,
			height: t.naturalHeight
		}, !0), typeof ResizeObserver > "u" && A(o, {
			width: t.clientWidth,
			height: t.clientHeight
		}, !0), r.onload?.(e);
	};
	function f(e) {
		if (typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(([e]) => {
			let { width: t, height: n } = e.contentRect;
			A(o, {
				width: t,
				height: n
			}, !0);
		});
		return t.observe(e), () => t.disconnect();
	}
	var p = De();
	k(p, () => ({
		...a,
		src: r.src,
		alt: r.alt,
		class: [r.class, { "fill-width": i() }],
		onload: d,
		draggable: "false",
		[T]: { "--media-gallery-image-zoom": v(u) }
	}), void 0, void 0, void 0, "svelte-9oxo67"), t(p, () => f), x(p), c(e, p), y();
}
var Ae = [
	1,
	6,
	7,
	16,
	42,
	1111,
	9735
];
function $(e) {
	return Ae.includes(e);
}
function je(e, t, n, r, i, a) {
	let o = oe(e);
	if (!o || !$(o.event.kind)) throw Error("invalid_reaction_target");
	let s = o.event, c = M.sanitizeExternalRelayUrls([...r])[0], l = U(n), u = [
		[
			"e",
			s.id,
			c ?? "",
			s.pubkey
		],
		c ? [
			"p",
			s.pubkey,
			c
		] : ["p", s.pubkey],
		["k", String(s.kind)]
	];
	l.emojiTag && u.push(l.emojiTag), a && u.push([...a]);
	let d = {
		kind: 7,
		pubkey: t,
		content: l.content,
		tags: u,
		created_at: i
	}, f = G(d).reference;
	if (!f || !K(f, {
		eventId: s.id,
		targetAuthorPubkey: s.pubkey,
		targetKind: s.kind
	})) throw Error("invalid_reaction_target");
	return d;
}
export { xe as a, J as c, Te as i, K as l, $ as n, ve as o, ke as r, q as s, je as t, G as u };

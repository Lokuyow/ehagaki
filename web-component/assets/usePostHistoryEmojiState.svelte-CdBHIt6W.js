import { $ as e, At as t, D as n, Dt as r, E as i, Ft as a, I as o, It as s, J as c, K as l, Lt as u, M as d, O as f, Q as p, R as m, St as h, U as g, V as _, X as v, Z as y, _t as b, a as x, gt as S, ht as C, i as w, it as T, j as E, jt as D, kt as O, lt as k, mt as A, o as j, ot as M, pt as N, q as P, r as F, s as ee, t as I, tt as L, ut as R, wt as z, x as B, xt as V, y as H, yt as U, z as te } from "./index-client-BT0G1IZp.js";
import { a as W, d as G } from "./esm-D0lnBI_d.js";
import { i as ne, n as K } from "./relayConfigUtils-DCjtcA7g.js";
import { a as q, c as J, n as re, o as ie, s as ae, t as oe, u as se } from "./postHistoryEventUtils-CRavKef0.js";
import { n as Y } from "./esm-CyjjVGlx.js";
import { C as X, F as ce, I as Z, N as le, P as ue, S as de, U as Q, Y as fe, i as pe, j as me, m as he, o as ge, q as _e, t as $, v as ve, w as ye } from "./create-id-CKC7oW-9.js";
import { _ as be } from "./constants-81dMk1ua.js";
import { d as xe, i as Se } from "./nostrUtils-CQaga5_m.js";
import { n as Ce } from "./ehagakiDb-Db6fb6pk.js";
import { l as we, n as Te, r as Ee, t as De } from "./arrayEqualityUtils-C5Bgpvsk.js";
import { $ as Oe, S as ke, b as Ae, et as je, g as Me, h as Ne, t as Pe, v as Fe } from "./postHistoryRepository-Copm-rT-.js";
import { a as Ie } from "./hostRelayRuntime-IBhotscs.js";
import { r as Le, s as Re, t as ze } from "./postHistoryExternalClient-DEdUJWmh.js";
import { i as Be, n as Ve } from "./query-ek3--mC4.js";
import { n as He, r as Ue, t as We, u as Ge } from "./postHistoryContextFetchService-_OPchlIq.js";
import { i as Ke, n as qe, r as Je, t as Ye } from "./postMediaCacheUtils-C1o4HXI4.js";
import { n as Xe } from "./httpUrlCandidates-Cy5u86dC.js";
import { t as Ze } from "./Button-9_UETx-2.js";
import { _ as Qe, i as $e } from "./use-id-C44D_NPk.js";
import { x as et } from "./dialogCloseFocus-DwRITIuq.js";
import { t as tt } from "./ProfileAvatar-5FgAsi3L.js";
import { a as nt, i as rt, n as it, r as at, t as ot } from "./safe-polygon.svelte-DFUeHD-4.js";
import { a as st, l as ct, o as lt, s as ut, t as dt } from "./zapReceipt-B7TKK55k.js";
import { i as ft, n as pt, t as mt } from "./zapRecipientResolver-By7FjFSL.js";
import { t as ht } from "./LoadingPlaceholder-B958_92K.js";
import { t as gt } from "./graphemeUtils-Cl4fKvRg.js";
import { f as _t, s as vt, u as yt } from "./profileMention-CqIJe0O0.js";
import { g as bt, t as xt } from "./PollSummary-gkcrAd5Z.js";
import { a as St } from "./clipboardUtils-kYAPKACk.js";
import { f as Ct, l as wt, m as Tt, t as Et, u as Dt } from "./customEmoji-Rt5I5VFo.js";
import { t as Ot } from "./inViewportAction.svelte-DIDFjcOl.js";
import { i as kt, o as At, r as jt } from "./postReactionUtils-DxrPJTZW.js";
import { t as Mt } from "./postMediaCacheService-CBHd3h9Q.js";
function Nt(e) {
	R(() => M(() => e()));
}
var Pt = class {
	#e;
	#t;
	#n = null;
	constructor(e, t) {
		this.#t = e, this.#e = t, this.stop = this.stop.bind(this), this.start = this.start.bind(this), Qe(this.stop);
	}
	#r() {
		this.#n !== null && (window.clearTimeout(this.#n), this.#n = null);
	}
	stop() {
		this.#r();
	}
	start(...e) {
		this.#r(), this.#n = window.setTimeout(() => {
			this.#n = null, this.#t(...e);
		}, this.#e);
	}
}, Ft = ve({
	component: "tooltip",
	parts: ["content", "trigger"]
}), It = new le("Tooltip.Provider"), Lt = new le("Tooltip.Root"), Rt = class {
	#e = V(b(/* @__PURE__ */ new Map()));
	get triggers() {
		return T(this.#e);
	}
	set triggers(e) {
		U(this.#e, e, !0);
	}
	#t = V(null);
	get activeTriggerId() {
		return T(this.#t);
	}
	set activeTriggerId(e) {
		U(this.#t, e, !0);
	}
	#n = z(() => {
		let e = this.activeTriggerId;
		return e === null ? null : this.triggers.get(e)?.node ?? null;
	});
	get activeTriggerNode() {
		return T(this.#n);
	}
	set activeTriggerNode(e) {
		U(this.#n, e);
	}
	#r = z(() => {
		let e = this.activeTriggerId;
		return e === null ? null : this.triggers.get(e)?.payload ?? null;
	});
	get activePayload() {
		return T(this.#r);
	}
	set activePayload(e) {
		U(this.#r, e);
	}
	register = (e) => {
		let t = new Map(this.triggers);
		t.set(e.id, e), this.triggers = t, this.#i();
	};
	update = (e) => {
		let t = new Map(this.triggers);
		t.set(e.id, e), this.triggers = t, this.#i();
	};
	unregister = (e) => {
		if (!this.triggers.has(e)) return;
		let t = new Map(this.triggers);
		t.delete(e), this.triggers = t, this.activeTriggerId === e && (this.activeTriggerId = null);
	};
	setActiveTrigger = (e) => {
		this.activeTriggerId = e === null ? null : this.triggers.has(e) ? e : null;
	};
	get = (e) => this.triggers.get(e);
	has = (e) => this.triggers.has(e);
	getFirstTriggerId = () => {
		let e = this.triggers.entries().next();
		return e.done ? null : e.value[0];
	};
	#i = () => {
		let e = this.activeTriggerId;
		e !== null && (this.triggers.has(e) || (this.activeTriggerId = null));
	};
}, zt = class e {
	static create(t) {
		return It.set(new e(t));
	}
	opts;
	#e = V(!0);
	get isOpenDelayed() {
		return T(this.#e);
	}
	set isOpenDelayed(e) {
		U(this.#e, e, !0);
	}
	isPointerInTransit = _e(!1);
	#t;
	#n = V(null);
	constructor(e) {
		this.opts = e, this.#t = new Pt(() => {
			this.isOpenDelayed = !0;
		}, this.opts.skipDelayDuration.current), Nt(() => L(window, "scroll", (e) => {
			let t = T(this.#n);
			if (!t) return;
			let n = t.triggerNode;
			if (!n) return;
			let r = e.target;
			(r instanceof Element || r instanceof Document) && r.contains(n) && t.handleClose();
		}, {
			capture: !0,
			passive: !0
		}));
	}
	#r = () => {
		this.opts.skipDelayDuration.current === 0 ? this.isOpenDelayed = !0 : this.#t.start();
	};
	#i = () => {
		this.#t.stop();
	};
	onOpen = (e) => {
		T(this.#n) && T(this.#n) !== e && T(this.#n).handleClose(), this.#i(), this.isOpenDelayed = !1, U(this.#n, e, !0);
	};
	onClose = (e) => {
		T(this.#n) === e && (U(this.#n, null), this.#r());
	};
	isTooltipOpen = (e) => T(this.#n) === e;
}, Bt = class e {
	static create(t) {
		return Lt.set(new e(t, It.get()));
	}
	opts;
	provider;
	#e = z(() => this.opts.delayDuration.current ?? this.provider.opts.delayDuration.current);
	get delayDuration() {
		return T(this.#e);
	}
	set delayDuration(e) {
		U(this.#e, e);
	}
	#t = z(() => this.opts.disableHoverableContent.current ?? this.provider.opts.disableHoverableContent.current);
	get disableHoverableContent() {
		return T(this.#t);
	}
	set disableHoverableContent(e) {
		U(this.#t, e);
	}
	#n = z(() => this.opts.disableCloseOnTriggerClick.current ?? this.provider.opts.disableCloseOnTriggerClick.current);
	get disableCloseOnTriggerClick() {
		return T(this.#n);
	}
	set disableCloseOnTriggerClick(e) {
		U(this.#n, e);
	}
	#r = z(() => this.opts.disabled.current ?? this.provider.opts.disabled.current);
	get disabled() {
		return T(this.#r);
	}
	set disabled(e) {
		U(this.#r, e);
	}
	#i = z(() => this.opts.ignoreNonKeyboardFocus.current ?? this.provider.opts.ignoreNonKeyboardFocus.current);
	get ignoreNonKeyboardFocus() {
		return T(this.#i);
	}
	set ignoreNonKeyboardFocus(e) {
		U(this.#i, e);
	}
	registry;
	tether;
	#a = V(null);
	get contentNode() {
		return T(this.#a);
	}
	set contentNode(e) {
		U(this.#a, e, !0);
	}
	contentPresence;
	#o = V(!1);
	#s;
	#c = z(() => this.opts.open.current ? T(this.#o) ? "delayed-open" : "instant-open" : "closed");
	get stateAttr() {
		return T(this.#c);
	}
	set stateAttr(e) {
		U(this.#c, e);
	}
	constructor(e, t) {
		this.opts = e, this.provider = t, this.tether = e.tether.current?.state ?? null, this.registry = this.tether?.registry ?? new Rt(), this.#s = new Pt(() => {
			U(this.#o, !0), this.opts.open.current = !0;
		}, this.delayDuration ?? 0), this.tether && (this.tether.root = this, Nt(() => () => {
			this.tether?.root === this && (this.tether.root = null);
		})), this.contentPresence = new et({
			open: this.opts.open,
			ref: Q(() => this.contentNode),
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), me(() => this.delayDuration, () => {
			this.delayDuration !== void 0 && (this.#s = new Pt(() => {
				U(this.#o, !0), this.opts.open.current = !0;
			}, this.delayDuration));
		}), me(() => this.opts.open.current, (e) => {
			e ? (this.ensureActiveTrigger(), this.provider.onOpen(this)) : this.provider.onClose(this);
		}, { lazy: !0 }), me(() => this.opts.triggerId.current, (e) => {
			e !== this.registry.activeTriggerId && this.registry.setActiveTrigger(e);
		}), me(() => this.registry.activeTriggerId, (e) => {
			this.opts.triggerId.current !== e && (this.opts.triggerId.current = e);
		});
	}
	handleOpen = () => {
		this.#s.stop(), U(this.#o, !1), this.ensureActiveTrigger(), this.opts.open.current = !0;
	};
	handleClose = () => {
		this.#s.stop(), this.opts.open.current = !1;
	};
	cancelPendingOpen = () => {
		this.#s.stop();
	};
	#l = () => {
		this.#s.stop();
		let e = !this.provider.isOpenDelayed, t = this.delayDuration ?? 0;
		e || t === 0 ? (U(this.#o, !1), this.opts.open.current = !0) : this.#s.start();
	};
	onTriggerEnter = (e) => {
		this.setActiveTrigger(e), this.#l();
	};
	onTriggerLeave = () => {
		this.disableHoverableContent ? this.handleClose() : this.#s.stop();
	};
	ensureActiveTrigger = () => {
		if (this.registry.activeTriggerId !== null && this.registry.has(this.registry.activeTriggerId)) return;
		if (this.opts.triggerId.current !== null && this.registry.has(this.opts.triggerId.current)) {
			this.registry.setActiveTrigger(this.opts.triggerId.current);
			return;
		}
		let e = this.registry.getFirstTriggerId();
		this.registry.setActiveTrigger(e);
	};
	setActiveTrigger = (e) => {
		this.registry.setActiveTrigger(e);
	};
	registerTrigger = (e) => {
		this.registry.register(e), e.disabled && this.registry.activeTriggerId === e.id && this.opts.open.current && this.handleClose();
	};
	updateTrigger = (e) => {
		this.registry.update(e), e.disabled && this.registry.activeTriggerId === e.id && this.opts.open.current && this.handleClose();
	};
	unregisterTrigger = (e) => {
		let t = this.registry.activeTriggerId === e;
		this.registry.unregister(e), t && this.opts.open.current && this.handleClose();
	};
	isActiveTrigger = (e) => this.registry.activeTriggerId === e;
	get triggerNode() {
		return this.registry.activeTriggerNode;
	}
	get activePayload() {
		return this.registry.activePayload;
	}
	get activeTriggerId() {
		return this.registry.activeTriggerId;
	}
}, Vt = class e {
	static create(t) {
		return t.tether.current ? new e(t, null, t.tether.current.state) : new e(t, Lt.get(), null);
	}
	opts;
	root;
	tether;
	attachment;
	#e = _e(!1);
	#t = V(!1);
	domContext;
	#n = null;
	#r = !1;
	#i = null;
	constructor(e, t, n) {
		this.opts = e, this.root = t, this.tether = n, this.domContext = new ye(e.ref), this.attachment = X(this.opts.ref, (e) => this.#s(e)), me(() => this.opts.id.current, () => {
			this.#s(this.opts.ref.current);
		}), me(() => this.opts.payload.current, () => {
			this.#s(this.opts.ref.current);
		}), me(() => this.opts.disabled.current, () => {
			this.#s(this.opts.ref.current);
		}), Nt(() => (this.#r = !0, this.#s(this.opts.ref.current), () => {
			let e = this.#a(), t = this.#i;
			t && (this.tether ? this.tether.registry.unregister(t) : e?.unregisterTrigger(t)), this.#i = null, this.#r = !1;
		}));
	}
	#a = () => this.tether?.root ?? this.root;
	#o = () => {
		let e = this.#a();
		return this.opts.disabled.current || !!e?.disabled;
	};
	#s = (e) => {
		if (!this.#r) return;
		let t = this.opts.id.current, n = this.opts.payload.current, r = this.opts.disabled.current;
		if (this.#i && this.#i !== t) {
			let e = this.#a();
			this.tether ? this.tether.registry.unregister(this.#i) : e?.unregisterTrigger(this.#i);
		}
		let i = {
			id: t,
			node: e,
			payload: n,
			disabled: r
		}, a = this.#a();
		this.tether ? (this.tether.registry.has(t) ? this.tether.registry.update(i) : this.tether.registry.register(i), r && this.tether.registry.activeTriggerId === t && a?.opts.open.current && a.handleClose()) : a?.registry.has(t) ? a.updateTrigger(i) : a?.registerTrigger(i), this.#i = t;
	};
	#c = () => {
		this.#n !== null && (clearTimeout(this.#n), this.#n = null);
	};
	handlePointerUp = () => {
		this.#e.current = !1;
	};
	#l = () => {
		this.#o() || (this.#e.current = !1);
	};
	#u = () => {
		if (this.#o()) return;
		let e = this.#a();
		e && !e.disableCloseOnTriggerClick && (e.opts.open.current ? e.handleClose() : e.cancelPendingOpen()), this.#e.current = !0, this.domContext.getDocument().addEventListener("pointerup", () => {
			this.handlePointerUp();
		}, { once: !0 });
	};
	#d = (e) => {
		let t = this.#a();
		t && (this.#o() ? t.opts.open.current && t.handleClose() : e.pointerType !== "touch" && (t.provider.isPointerInTransit.current ? (this.#c(), this.#n = window.setTimeout(() => {
			t.provider.isPointerInTransit.current && (t.provider.isPointerInTransit.current = !1, t.onTriggerEnter(this.opts.id.current), U(this.#t, !0));
		}, 250)) : (t.onTriggerEnter(this.opts.id.current), U(this.#t, !0))));
	};
	#f = (e) => {
		let t = this.#a();
		t && (this.#o() ? t.opts.open.current && t.handleClose() : e.pointerType !== "touch" && (T(this.#t) || (this.#c(), t.provider.isPointerInTransit.current = !1, t.onTriggerEnter(this.opts.id.current), U(this.#t, !0))));
	};
	#p = (e) => {
		let t = this.#a();
		if (!t || this.#o()) return;
		if (this.#c(), !t.isActiveTrigger(this.opts.id.current)) {
			U(this.#t, !1);
			return;
		}
		let n = e.relatedTarget;
		if (pe(n)) {
			for (let e of t.registry.triggers.values()) if (e.node === n) {
				if (t.provider.opts.skipDelayDuration.current > 0) {
					U(this.#t, !1);
					return;
				}
				t.handleClose(), U(this.#t, !1);
				return;
			}
		}
		t.onTriggerLeave(), U(this.#t, !1);
	};
	#m = (e) => {
		let t = this.#a();
		t && (this.#e.current || (this.#o() ? t.opts.open.current && t.handleClose() : (!t.ignoreNonKeyboardFocus || ge(e.currentTarget)) && (t.setActiveTrigger(this.opts.id.current), t.handleOpen())));
	};
	#h = () => {
		let e = this.#a();
		e && !this.#o() && e.handleClose();
	};
	#g = () => {
		let e = this.#a();
		!e || e.disableCloseOnTriggerClick || this.#o() || e.handleClose();
	};
	#_ = z(() => {
		let e = this.#a(), t = !!(e?.opts.open.current && e.isActiveTrigger(this.opts.id.current)), n = this.#o();
		return {
			id: this.opts.id.current,
			"aria-describedby": t ? e?.contentNode?.id : void 0,
			"data-state": t ? e?.stateAttr : "closed",
			"data-disabled": he(n),
			"data-delay-duration": `${e?.delayDuration ?? 0}`,
			[Ft.trigger]: "",
			tabindex: n ? void 0 : this.opts.tabindex.current,
			disabled: this.opts.disabled.current,
			onpointerup: this.#l,
			onpointerdown: this.#u,
			onpointerenter: this.#d,
			onpointermove: this.#f,
			onpointerleave: this.#p,
			onfocus: this.#m,
			onblur: this.#h,
			onclick: this.#g,
			...this.attachment
		};
	});
	get props() {
		return T(this.#_);
	}
	set props(e) {
		U(this.#_, e);
	}
}, Ht = class e {
	static create(t) {
		return new e(t, Lt.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = X(this.opts.ref, (e) => this.root.contentNode = e), new ot({
			triggerNode: () => this.root.triggerNode,
			contentNode: () => this.root.contentNode,
			enabled: () => this.root.opts.open.current && !this.root.disableHoverableContent,
			transitIntentTimeout: 180,
			ignoredTargets: () => {
				if (this.root.provider.opts.skipDelayDuration.current === 0) return [];
				let e = [], t = this.root.triggerNode;
				for (let n of this.root.registry.triggers.values()) n.node && n.node !== t && e.push(n.node);
				return e;
			},
			onPointerExit: () => {
				this.root.provider.isTooltipOpen(this.root) && this.root.handleClose();
			}
		});
	}
	onInteractOutside = (e) => {
		pe(e.target) && this.root.triggerNode?.contains(e.target) && this.root.disableCloseOnTriggerClick ? e.preventDefault() : (this.opts.onInteractOutside.current(e), !e.defaultPrevented && this.root.handleClose());
	};
	onEscapeKeydown = (e) => {
		this.opts.onEscapeKeydown.current?.(e), !e.defaultPrevented && this.root.handleClose();
	};
	onOpenAutoFocus = (e) => {
		e.preventDefault();
	};
	onCloseAutoFocus = (e) => {
		e.preventDefault();
	};
	get shouldRender() {
		return this.root.contentPresence.shouldRender;
	}
	#e = z(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return T(this.#e);
	}
	set snippetProps(e) {
		U(this.#e, e);
	}
	#t = z(() => ({
		id: this.opts.id.current,
		"data-state": this.root.stateAttr,
		"data-disabled": he(this.root.disabled),
		...de(this.root.contentPresence.transitionStatus),
		style: { outline: "none" },
		[Ft.content]: "",
		...this.attachment
	}));
	get props() {
		return T(this.#t);
	}
	set props(e) {
		U(this.#t, e);
	}
	popperProps = {
		onInteractOutside: this.onInteractOutside,
		onEscapeKeydown: this.onEscapeKeydown,
		onOpenAutoFocus: this.onOpenAutoFocus,
		onCloseAutoFocus: this.onCloseAutoFocus
	};
};
function Ut(e, n) {
	t(n, !0);
	let r = F(n, "open", 15, !1), i = F(n, "triggerId", 15, null), a = F(n, "onOpenChange", 3, $e), s = F(n, "onOpenChangeComplete", 3, $e), c = Bt.create({
		open: Q(() => r(), (e) => {
			r(e), a()(e);
		}),
		triggerId: Q(() => i(), (e) => {
			i(e);
		}),
		delayDuration: Q(() => n.delayDuration),
		disableCloseOnTriggerClick: Q(() => n.disableCloseOnTriggerClick),
		disableHoverableContent: Q(() => n.disableHoverableContent),
		ignoreNonKeyboardFocus: Q(() => n.ignoreNonKeyboardFocus),
		disabled: Q(() => n.disabled),
		onOpenChangeComplete: Q(() => s()),
		tether: Q(() => n.tether)
	});
	nt(e, {
		tooltip: !0,
		children: (e, t) => {
			var r = P(), i = A(r);
			o(i, () => n.children ?? u, () => ({
				open: c.opts.open.current,
				triggerId: c.activeTriggerId,
				payload: c.activePayload
			})), l(e, r);
		},
		$$slots: { default: !0 }
	}), O();
}
var Wt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"side",
	"sideOffset",
	"align",
	"avoidCollisions",
	"arrowPadding",
	"sticky",
	"strategy",
	"hideWhenDetached",
	"customAnchor",
	"collisionPadding",
	"onInteractOutside",
	"onEscapeKeydown",
	"forceMount",
	"style"
]), Gt = c("<div><div><!></div></div>");
function Kt(e, n) {
	let r = v();
	t(n, !0);
	let i = F(n, "id", 19, () => $(r)), a = F(n, "ref", 15, null), c = F(n, "side", 3, "top"), d = F(n, "sideOffset", 3, 0), f = F(n, "align", 3, "center"), p = F(n, "avoidCollisions", 3, !0), m = F(n, "arrowPadding", 3, 0), h = F(n, "sticky", 3, "partial"), g = F(n, "hideWhenDetached", 3, !1), y = F(n, "collisionPadding", 3, 0), b = F(n, "onInteractOutside", 3, $e), S = F(n, "onEscapeKeydown", 3, $e), C = F(n, "forceMount", 3, !1), E = w(n, Wt), D = Ht.create({
		id: Q(() => i()),
		ref: Q(() => a(), (e) => a(e)),
		onInteractOutside: Q(() => b()),
		onEscapeKeydown: Q(() => S())
	}), k = z(() => ({
		side: c(),
		sideOffset: d(),
		align: f(),
		avoidCollisions: p(),
		arrowPadding: m(),
		sticky: h(),
		hideWhenDetached: g(),
		collisionPadding: y(),
		strategy: n.strategy,
		customAnchor: n.customAnchor ?? D.root.triggerNode
	})), j = z(() => Z(E, T(k), D.props));
	var M = P(), ee = A(M), I = (e) => {
		{
			let t = (e, t) => {
				let r = () => (t?.()).props, i = () => (t?.()).wrapperProps, a = z(() => Z(i(), { style: { pointerEvents: D.root.disableHoverableContent ? "none" : void 0 } })), c = z(() => Z(r(), { style: rt("tooltip") }, { style: n.style }));
				var d = P(), f = A(d), p = (e) => {
					var t = P(), r = A(t);
					{
						let e = z(() => ({
							props: T(c),
							wrapperProps: T(a),
							...D.snippetProps
						}));
						o(r, () => n.child, () => T(e));
					}
					l(e, t);
				}, m = (e) => {
					var t = Gt();
					H(t, () => ({ ...T(a) }));
					var r = N(t);
					H(r, () => ({ ...T(c) }));
					var i = N(r);
					o(i, () => n.children ?? u), s(r), s(t), l(e, t);
				};
				_(f, (e) => {
					n.child ? e(p) : e(m, -1);
				}), l(e, d);
			}, r = z(() => D.root.disableHoverableContent ? "none" : "auto");
			it(e, x(() => T(j), () => D.popperProps, {
				get enabled() {
					return D.root.opts.open.current;
				},
				get id() {
					return i();
				},
				trapFocus: !1,
				loop: !1,
				preventScroll: !1,
				forceMount: !0,
				get ref() {
					return D.opts.ref;
				},
				tooltip: !0,
				get shouldRender() {
					return D.shouldRender;
				},
				get contentPointerEvents() {
					return T(r);
				},
				popper: t,
				$$slots: { popper: !0 }
			}));
		}
	}, L = (e) => {
		{
			let t = (e, t) => {
				let r = () => (t?.()).props, i = () => (t?.()).wrapperProps, a = z(() => Z(i(), { style: { pointerEvents: D.root.disableHoverableContent ? "none" : void 0 } })), c = z(() => Z(r(), { style: rt("tooltip") }, { style: n.style }));
				var d = P(), f = A(d), p = (e) => {
					var t = P(), r = A(t);
					{
						let e = z(() => ({
							props: T(c),
							wrapperProps: T(a),
							...D.snippetProps
						}));
						o(r, () => n.child, () => T(e));
					}
					l(e, t);
				}, m = (e) => {
					var t = Gt();
					H(t, () => ({ ...T(a) }));
					var r = N(t);
					H(r, () => ({ ...T(c) }));
					var i = N(r);
					o(i, () => n.children ?? u), s(r), s(t), l(e, t);
				};
				_(f, (e) => {
					n.child ? e(p) : e(m, -1);
				}), l(e, d);
			}, r = z(() => D.root.disableHoverableContent ? "none" : "auto");
			at(e, x(() => T(j), () => D.popperProps, {
				get open() {
					return D.root.opts.open.current;
				},
				get id() {
					return i();
				},
				trapFocus: !1,
				loop: !1,
				preventScroll: !1,
				forceMount: !1,
				get ref() {
					return D.opts.ref;
				},
				tooltip: !0,
				get shouldRender() {
					return D.shouldRender;
				},
				get contentPointerEvents() {
					return T(r);
				},
				popper: t,
				$$slots: { popper: !0 }
			}));
		}
	};
	_(ee, (e) => {
		C() ? e(I) : C() || e(L, 1);
	}), l(e, M), O();
}
var qt = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"disabled",
	"payload",
	"tether",
	"type",
	"tabindex",
	"ref"
]), Jt = c("<button><!></button>");
function Yt(e, n) {
	let r = v();
	t(n, !0);
	let i = F(n, "id", 19, () => $(r)), a = F(n, "disabled", 3, !1), c = F(n, "type", 3, "button"), d = F(n, "tabindex", 3, 0), f = F(n, "ref", 15, null), p = w(n, qt), m = Vt.create({
		id: Q(() => i()),
		disabled: Q(() => a() ?? !1),
		tabindex: Q(() => d() ?? 0),
		payload: Q(() => n.payload),
		tether: Q(() => n.tether),
		ref: Q(() => f(), (e) => f(e))
	}), h = z(() => Z(p, m.props, { type: c() }));
	var g = P(), y = A(g), b = (e) => {
		var t = P(), r = A(t);
		o(r, () => n.child, () => ({ props: T(h) })), l(e, t);
	}, x = (e) => {
		var t = Jt();
		H(t, () => ({ ...T(h) }));
		var r = N(t);
		o(r, () => n.children ?? u), s(t), l(e, t);
	};
	_(y, (e) => {
		n.child ? e(b) : e(x, -1);
	}), l(e, g), O();
}
function Xt(e, n) {
	t(n, !0);
	let r = F(n, "delayDuration", 3, 700), i = F(n, "disableCloseOnTriggerClick", 3, !1), a = F(n, "disableHoverableContent", 3, !1), s = F(n, "disabled", 3, !1), c = F(n, "ignoreNonKeyboardFocus", 3, !1), d = F(n, "skipDelayDuration", 3, 300);
	zt.create({
		delayDuration: Q(() => r()),
		disableCloseOnTriggerClick: Q(() => i()),
		disableHoverableContent: Q(() => a()),
		disabled: Q(() => s()),
		ignoreNonKeyboardFocus: Q(() => c()),
		skipDelayDuration: Q(() => d())
	});
	var f = P(), p = A(f);
	o(p, () => n.children ?? u), l(e, f), O();
}
var Zt = Symbol("profileMentionPreview");
function Qt(e) {
	D(Zt, e);
}
function $t() {
	return r(Zt);
}
function en(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function tn({ getShow: e, getRxNostr: t, profileCache: n = ft, logger: r = console }) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = !1, s = (t, n) => {
		if (!o && !t.disposed && i.get(t.pubkey) === t && e() && n && t.lastProfile !== n) {
			t.lastProfile = n;
			for (let e of a) e(t.pubkey, n);
		}
	}, c = (a, l) => {
		if (!e() || a.pending || a.disposed || o) return;
		let u = a.relayHints;
		a.pending = n.getProfile(a.pubkey, {
			rxNostr: t(),
			additionalRelays: u,
			forceRefresh: l,
			allowBackgroundRefresh: !0,
			signal: a.abort.signal
		}).then((e) => {
			s(a, e);
		}).catch((e) => {
			a.abort.signal.aborted || r.error("投稿履歴プロフィールの取得に失敗:", e);
		}).finally(() => {
			i.get(a.pubkey) === a && (a.pending = null, a.refreshQueued && (a.refreshQueued = !1, c(a, !0)));
		});
	}, l = (t, r = []) => {
		if (!e() || !t || o) return null;
		let a = K.sanitizeExternalRelayUrls(r), l = i.get(t);
		if (l) {
			let e = K.mergeRelayConfigs(l.relayHints, a);
			return en(l.relayHints, e) || (l.relayHints = e, l.pending ? l.refreshQueued = !0 : c(l, !0)), l.lastProfile;
		}
		let u = {
			pubkey: t,
			relayHints: a,
			lastProfile: null,
			unsubscribe: () => void 0,
			pending: null,
			refreshQueued: !1,
			disposed: !1,
			abort: new AbortController()
		};
		return i.set(t, u), u.unsubscribe = n.subscribe(t, (e) => {
			s(u, e);
		}), c(u, !1), null;
	}, u = (e) => {
		if (o) return () => void 0;
		a.add(e);
		for (let t of i.values()) t.lastProfile && e(t.pubkey, t.lastProfile);
		return () => a.delete(e);
	}, d = () => {
		for (let e of i.values()) e.disposed = !0, e.abort.abort(), e.unsubscribe();
		i.clear();
	};
	return {
		ensureProfile: l,
		subscribe: u,
		reset: d,
		dispose: () => {
			o ||= (d(), a.clear(), !0);
		}
	};
}
var nn = /:([^\s:]+):/g;
function rn(e) {
	return e.nextUntil === null ? !1 : e.status === "success" ? e.hasMore : e.events.length > 0;
}
function an(e, t) {
	return e ? {
		status: e.name ? "resolved" : "failed",
		name: e.name
	} : {
		status: t ? "loading" : "failed",
		name: null
	};
}
function on(e, t) {
	return K.sanitizeExternalRelayUrls([
		...e?.channelRelayHints ?? [],
		...e?.fetchedRelays ?? [],
		...e?.relayHints ?? [],
		...e?.acceptedRelays ?? [],
		...t?.relayHints ?? [],
		...t?.relays ?? []
	], { limit: 8 });
}
function sn(e, t, n) {
	let r = Math.max(1, Math.ceil(t / n));
	return t === 0 ? 1 : Math.min(e, r);
}
var cn = {
	hour: "numeric",
	minute: "2-digit"
}, ln = {
	month: "numeric",
	day: "numeric",
	...cn
}, un = {
	year: "numeric",
	month: "numeric",
	day: "numeric"
}, dn = {
	month: "numeric",
	day: "numeric"
}, fn = { year: "numeric" }, pn = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
}, mn = {
	month: "numeric",
	day: "numeric",
	weekday: "short"
}, hn = {
	year: "numeric",
	month: "numeric"
}, gn = /* @__PURE__ */ new Map();
function _n(e, t) {
	let n = gn.get(t);
	n || (n = /* @__PURE__ */ new Map(), gn.set(t, n));
	let r = e ?? "", i = n.get(r);
	return i || (i = new Intl.DateTimeFormat(e ?? void 0, t), n.set(r, i)), i;
}
function vn(e, t = Date.now()) {
	let n = new Date(e), r = new Date(t);
	return Sn(n, r) ? _n(void 0, cn).format(n) : n.getFullYear() === r.getFullYear() ? _n(void 0, ln).format(n) : _n(void 0, un).format(n);
}
function yn(e, t = Date.now()) {
	let n = new Date(e), r = new Date(t);
	return Sn(n, r) ? _n(void 0, cn).format(n) : n.getFullYear() === r.getFullYear() ? _n(void 0, dn).format(n) : _n(void 0, fn).format(n);
}
function bn(e, t) {
	return _n(t, pn).format(new Date(e));
}
function xn(e, t, n = Date.now()) {
	let r = new Date(e), i = new Date(n);
	return Sn(r, i) ? Tn(0, t) : Cn(r, i) ? Tn(-1, t) : r.getFullYear() === i.getFullYear() ? _n(t, mn).format(r) : _n(t, hn).format(r);
}
function Sn(e, t) {
	return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function Cn(e, t) {
	let n = new Date(t);
	return n.setHours(0, 0, 0, 0), n.setDate(n.getDate() - 1), Sn(e, n);
}
var wn = /* @__PURE__ */ new Map();
function Tn(e, t) {
	let n = t ?? "", r = wn.get(n);
	return r || (r = new Intl.RelativeTimeFormat(t ?? void 0, { numeric: "auto" }), wn.set(n, r)), r.format(e, "day");
}
function En(e) {
	return e.trim() || " ";
}
function Dn(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = Ke(r.url);
		if (!e || n.has(e)) continue;
		n.add(e);
		let i = Ye({
			url: r.url,
			mimeType: r.mimeType
		});
		t.push({
			...r,
			url: e,
			id: e,
			normalizedUrl: e,
			kind: i === "unknown" ? "other" : i
		});
	}
	return t;
}
function On(e) {
	return e.map((e) => ({
		id: e.id,
		src: e.url,
		alt: e.alt,
		type: "image",
		dim: e.dim
	}));
}
function kn(e) {
	let t = e.fallback ?? (e.kind === "video" ? "16 / 9" : "1 / 1"), n = Nn(e.dim);
	return n ? {
		width: n.width,
		height: n.height,
		aspectRatio: `${n.width} / ${n.height}`,
		hasExactDimensions: !0
	} : {
		aspectRatio: t,
		hasExactDimensions: !1
	};
}
function An(e) {
	return e.hasFetchFailed ? "error" : e.previewObjectUrl ? "ready" : e.cached || e.isLoadingPreview ? "cache-materializing" : e.isCaching ? "loading" : (e.hasResolvedCache, e.hasMetadataHint ? "placeholder" : "unknown");
}
function jn(e) {
	let t = Dn(e), n = t.filter((e) => e.kind === "image");
	return {
		items: t,
		images: n,
		videos: t.filter((e) => e.kind === "video"),
		audios: t.filter((e) => e.kind === "audio"),
		others: t.filter((e) => e.kind === "other"),
		fullscreenMediaItems: On(n)
	};
}
function Mn(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) for (let e of r.media) {
		let r = Je(e.url);
		r && !n.has(r) && (n.add(r), t.push(e.url));
	}
	return t;
}
function Nn(e) {
	let t = e?.trim();
	if (!t) return null;
	let n = t.match(/^(\d+)\s*x\s*(\d+)$/i);
	if (!n) return null;
	let r = Number(n[1]), i = Number(n[2]);
	return !Number.isSafeInteger(r) || !Number.isSafeInteger(i) || r <= 0 || i <= 0 ? null : {
		width: r,
		height: i
	};
}
function Pn(e) {
	let t = En(e.content), n = Et(e.tags), r = Kn(e.media ?? []), i = [], a = /* @__PURE__ */ new Set(), o = Wn(t, Bn(e.tags), n), s = zn(yt(t), o), c = [...o.map((e) => ({
		...e,
		segment: {
			type: "hashtag",
			hashtag: e.hashtag
		}
	})), ...s.map(({ start: e, end: t, pubkey: n, relayHints: r }) => ({
		start: e,
		end: t,
		segment: {
			type: "mention",
			profile: {
				pubkey: n,
				relayHints: r
			}
		}
	}))].sort((e, t) => e.start - t.start), l = 0;
	for (let { start: e, end: o, segment: s } of c) Gn(t.slice(l, e), i, n, r, a), i.push(s), l = o;
	return Gn(t.slice(l), i, n, r, a), i.length === 0 && i.push({
		type: "text",
		text: t
	}), {
		segments: i,
		emojiUrls: [...a]
	};
}
var Fn = new Set(Array.from("。、．，,.!?！？…:;：；\"'”’」』）)]】〕〉》")), In = /https?:\/\//i, Ln = /^[A-Za-z0-9_]$/, Rn = /^(?:nostr:|https?:\/\/)/i;
function zn(e, t) {
	let n = 0;
	return e.filter((e) => {
		for (; t[n] && t[n].end <= e.start;) n++;
		let r = t[n];
		return !r || e.end <= r.start;
	});
}
function Bn(e) {
	return new Set(e.flatMap((e) => e[0] === "t" && typeof e[1] == "string" && e[1] ? [e[1].toLowerCase()] : []));
}
function Vn(e, t) {
	let n = null;
	for (let r of t) {
		if (r.length > e.length || n && r.length <= n.length) continue;
		let t = e.slice(0, r.length);
		if (t.toLowerCase() !== r) continue;
		let i = t.at(-1) ?? "", a = e.charAt(r.length);
		a && Ln.test(i) && Ln.test(a) && !Rn.test(e.slice(r.length, r.length + 8)) || (n = t);
	}
	return n;
}
function Hn(e) {
	let t = e.length;
	for (; t > 0 && Fn.has(e.charAt(t - 1));) t--;
	return e.slice(0, t);
}
function Un(e, t, n) {
	let r = Vn(e, t);
	if (r) return r;
	let i = e;
	for (let t of e.matchAll(nn)) {
		let r = Ct(t[1] ?? "");
		if (r && n.has(r)) {
			i = e.slice(0, t.index);
			break;
		}
	}
	let a = i.search(In);
	if (a >= 0 && (i = i.slice(0, a)), i.endsWith(":")) {
		let e = i.lastIndexOf(":", i.length - 2);
		e >= 0 && e < i.length - 2 && (i = i.slice(0, e));
	}
	return Hn(i);
}
function Wn(e, t, n) {
	let r = [];
	for (let i of e.matchAll(new RegExp(be.source, "g"))) {
		let e = Un(i[1] ?? "", t, n);
		if (!e) continue;
		let a = (i.index ?? 0) + i[0].indexOf("#");
		r.push({
			start: a,
			end: a + 1 + e.length,
			hashtag: e
		});
	}
	return r;
}
function Gn(e, t, n, r, i) {
	let a = 0;
	for (let o of e.matchAll(nn)) {
		let s = o.index ?? -1, c = o[1] ?? "", l = o[0] ?? "";
		if (s < 0 || !l) continue;
		let u = Ct(c), d = u ? n.get(u) : void 0;
		d && (s > a && qn(t, e.slice(a, s), r), t.push({
			type: "emoji",
			shortcode: d.shortcode,
			shortcodeLower: u,
			rawShortcodeText: l,
			url: d.url
		}), i.add(d.url), a = s + l.length);
	}
	qn(t, e.slice(a), r);
}
function Kn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = Je(n.url);
		e && !t.has(e) && t.set(e, n);
	}
	return t;
}
function qn(e, t, n) {
	if (!t) return;
	let r = 0;
	for (let i of Xe(t)) {
		if (!i.isValidHttpUrl || !i.href) continue;
		let a = Je(i.displayText), o = n.get(a);
		Jn(e, t.slice(r, i.candidateStart)), o ? e.push({
			type: "media",
			url: i.displayText,
			normalizedUrl: a,
			media: o
		}) : e.push({
			type: "link",
			text: i.displayText,
			href: i.href
		}), Jn(e, i.trailingText), r = i.candidateEnd;
	}
	r < t.length && Jn(e, t.slice(r));
}
function Jn(e, t) {
	if (!t) return;
	let n = e[e.length - 1];
	n?.type === "text" ? n.text += t : e.push({
		type: "text",
		text: t
	});
}
function Yn(e, t) {
	let n = t.find((e) => e[0] === "content-warning");
	return n && n.length > 2 ? n[2] : e;
}
function Xn(e) {
	let t = e.tags.find((e) => e[0] === "content-warning"), n = t !== void 0 && t.length > 2, r = e.resolvedBody ? e.sourceContent : Yn(e.sourceContent, e.tags), i = e.displayContent ?? r, a = ke({
		content: r,
		tags: e.tags
	}), o = e.media === void 0 ? a : n ? [...e.media, ...a.filter((t) => !e.media.some((e) => e.url === t.url))] : e.media, s = Pn({
		content: i,
		tags: e.tags,
		media: o
	}), c = jn([...(i === r ? s.segments : Pn({
		content: r,
		tags: e.tags,
		media: o
	}).segments).flatMap((e) => e.type === "media" ? [e.media] : []), ...o]);
	return {
		previewContent: s,
		media: o,
		mediaLayout: c,
		hasRenderableText: s.segments.some((e) => e.type === "emoji" || e.type === "link" || e.type === "mention" || e.type === "hashtag" || e.type === "text" && e.text.trim().length > 0),
		hasRenderableMedia: c.items.length > 0,
		contentWarning: t ? { reason: t?.[1] ?? "" } : null,
		sourceTags: e.tags.map((e) => [...e]),
		kind: e.kind,
		poll: Zn(e, r)
	};
}
function Zn(e, t) {
	let n = bt({
		kind: e.kind,
		content: t,
		tags: e.tags
	});
	return !n || n.options.length === 0 ? null : {
		...n,
		eventId: e.eventId ?? null,
		relays: e.tags.flatMap((e) => e[0] === "relay" && typeof e[1] == "string" ? [e[1]] : [])
	};
}
function Qn(e, t, n = t) {
	return Xn({
		kind: e.kind,
		sourceContent: t,
		displayContent: n,
		tags: e.sourceTags,
		resolvedBody: !0,
		eventId: e.poll?.eventId ?? void 0
	});
}
var $n = /nostr:[^\s<>"']+/gi, er = /[),.!?:;\]\u3001\u3002\uff01\uff08\uff09\uff0c\uff0e\uff1a\uff1b\u300d\u300f\u3011]+$/u, tr = /^[\s),.!?:;\]\u3001\u3002\uff01\uff08\uff09\uff0c\uff0e\uff1a\uff1b\u300d\u300f\u3011]+$/u;
function nr(e) {
	return K.sanitizeExternalRelayUrls(typeof e == "string" && e.length > 0 ? [e] : [], { limit: 1 })[0] ?? null;
}
function rr(e) {
	let t = e.match(er);
	if (!t) return {
		uri: e,
		trailingText: ""
	};
	let n = t[0];
	return {
		uri: e.slice(0, -n.length),
		trailingText: n
	};
}
function ir(e) {
	if (!e.toLowerCase().startsWith("nostr:")) return null;
	try {
		let t = W.decode(e.slice(6));
		return t.type === "note" ? t.data : t.type === "nevent" ? t.data.id : null;
	} catch {
		return null;
	}
}
function ar(e) {
	let t = e.replace(/[ \t]{2,}/g, " ").trim();
	return t.length === 0 || tr.test(t) ? null : t;
}
function or(e) {
	if (!e) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e.tags) {
		if (!Array.isArray(n) || n[0] !== "q") continue;
		let e = n[1];
		if (!G(e)) continue;
		let r = nr(n[2]), i = G(n[3]) ? n[3] : null, a = t.get(e);
		a ? (!a.relayHint && r && (a.relayHint = r), !a.authorHint && i && (a.authorHint = i)) : t.set(e, {
			eventId: e,
			relayHint: r,
			authorHint: i
		});
	}
	return Array.from(t.values());
}
function sr(e) {
	if (!e || typeof e.content != "string" || e.content.length === 0) return e?.content ?? "";
	let t = or(e);
	if (t.length === 0) return e.content;
	let n = new Set(t.map((e) => e.eventId)), r = !1, i = e.content.split(/\r?\n/).map((e) => {
		if (!e) return e;
		let t = "", i = 0, a = !1;
		for (let o of e.matchAll($n)) {
			let s = o.index ?? -1, c = o[0] ?? "";
			if (s < 0 || !c) continue;
			let { uri: l, trailingText: u } = rr(c), d = ir(l);
			d && n.has(d) && (a = !0, r = !0, t += e.slice(i, s), t += u, i = s + c.length);
		}
		return a ? (t += e.slice(i), ar(t)) : e;
	});
	return r ? i.filter((e) => e !== null).join("\n") : e.content;
}
function cr(e) {
	let t = Yn(e.content, e.tags);
	return Xn({
		kind: e.kind,
		eventId: e.id,
		sourceContent: t,
		displayContent: sr({
			content: t,
			tags: e.tags
		}),
		tags: e.tags,
		resolvedBody: !0
	});
}
function lr(e) {
	return e === 1 || e === 42 || e === 1111;
}
function ur(e) {
	if (!lr(e.event.kind) || !e.event.id) return null;
	let t = se(e.event);
	if (e.event.kind === 42 && !t.channelEventId || e.event.kind === 1111 && (!t.rootReferenceTags?.length || t.rootKind == null || !t.rootPubkey && t.rootReferenceTags[0]?.[0] !== "I" || !t.parentId && t.parentReferenceTags?.[0]?.[0] !== "i" || t.parentKind == null || !t.parentPubkey && t.parentReferenceTags?.[0]?.[0] !== "i" || t.issues.length > 0)) return null;
	let n = e.event.kind === 1111, r = n || e.event.kind === 1 ? t.rootId ?? e.event.id : e.event.id, i = n ? t.rootKind : e.event.kind === 1 ? 1 : e.event.kind, a = n ? t.rootPubkey : e.event.kind === 1 && r !== e.event.id ? t.rootAuthorHint : e.event.pubkey ?? null, o = n ? t.rootReferenceTags ?? [] : e.event.kind === 1 && r !== e.event.id ? [[
		"E",
		r,
		t.rootRelayHint ?? "",
		a ?? ""
	]] : [[
		"E",
		r,
		"",
		a ?? ""
	]];
	return {
		eventId: e.event.id,
		eventKind: e.event.kind,
		channelEventId: e.event.kind === 42 ? t.channelEventId : null,
		rootEventId: r,
		rootKind: i,
		rootPubkey: a,
		eventPubkey: e.event.pubkey ?? null,
		rootReferenceTags: o,
		createdAt: e.event.created_at,
		relayHints: [...e.relayHints ?? []]
	};
}
function dr(e) {
	if (!lr(e.child.kind)) return {
		valid: !1,
		reason: "unsupported-child-kind"
	};
	if (e.child.id === e.parent.eventId) return {
		valid: !1,
		reason: "self-reference"
	};
	let t = se(e.child);
	if (!J(t)) return {
		valid: !1,
		reason: "parent-reference-missing-or-ambiguous"
	};
	if (t.parentId !== e.parent.eventId) return {
		valid: !1,
		reason: "parent-id-mismatch"
	};
	let n = e.child.kind === 1111;
	if (!n && e.child.kind !== e.parent.eventKind || n && (e.parent.eventKind === 42 || t.parentKind !== String(e.parent.eventKind) || t.rootKind !== String(e.parent.rootKind ?? e.parent.eventKind) || !((e, t) => {
		let n = e[0], r = t[0];
		return !!n && !!r && n[0] === r[0] && n[1] === r[1];
	})(t.rootReferenceTags ?? [], e.parent.rootReferenceTags ?? [["E", e.parent.rootEventId ?? e.parent.eventId]]) || e.parent.eventPubkey && t.parentPubkey !== e.parent.eventPubkey || e.parent.rootPubkey && t.rootPubkey !== e.parent.rootPubkey)) return {
		valid: !1,
		reason: "kind-mismatch"
	};
	if (e.child.kind === 42) {
		if (!t.channelEventId || !e.parent.channelEventId) return {
			valid: !1,
			reason: "channel-missing"
		};
		if (t.channelEventId !== e.parent.channelEventId) return {
			valid: !1,
			reason: "channel-mismatch"
		};
	}
	return {
		valid: !0,
		parentEventId: e.parent.eventId
	};
}
var fr = 32, pr = /* @__PURE__ */ new Map(), mr = [], hr = !1, gr = null, _r = null, vr = null;
function yr(e, t) {
	pr.delete(e), pr.set(e, t);
}
function br(e, t) {
	for (yr(e, t); pr.size > 256;) {
		let e = pr.keys().next().value;
		if (e === void 0) break;
		pr.delete(e);
	}
}
function xr(e) {
	if (!e) return;
	let t = pr.get(e);
	return t instanceof Promise ? void 0 : t;
}
function Sr() {
	return typeof document > "u" ? null : (gr && gr.ownerDocument === document || (gr = document.createElement("canvas"), gr.width = fr, gr.height = fr, _r = null, vr = null), gr);
}
function Cr(e) {
	return _r && vr === e || (_r = e.createImageData(fr, fr), vr = e), _r;
}
function wr(e) {
	try {
		let t = Sr(), n = t?.getContext("2d");
		if (!t || !n) return null;
		let r = Cr(n);
		return r.data.set(Y(e, fr, fr)), n.putImageData(r, 0, 0), t.toDataURL("image/png");
	} catch {
		return null;
	}
}
function Tr(e) {
	hr = !0, e ? typeof requestAnimationFrame == "function" ? requestAnimationFrame(Er) : setTimeout(Er, 0) : queueMicrotask(Er);
}
function Er() {
	hr = !1;
	for (let e of mr.splice(0, 4)) {
		let t = wr(e.hash);
		pr.get(e.hash) === e.pending && pr.set(e.hash, t), e.resolve(t);
	}
	mr.length > 0 && Tr(!0);
}
function Dr(e) {
	if (!e || typeof document > "u") return Promise.resolve(null);
	let t = pr.get(e);
	if (t !== void 0) return yr(e, t), Promise.resolve(t);
	let n, r = new Promise((e) => {
		n = e;
	});
	return br(e, r), mr.push({
		hash: e,
		pending: r,
		resolve: n
	}), hr || Tr(!1), r;
}
var Or = c("<div aria-hidden=\"true\"></div>"), kr = {
	hash: "svelte-ohoxs0",
	code: ".blurhash-placeholder.svelte-ohoxs0 {position:absolute;inset:0;z-index:0;border-radius:inherit;overflow:hidden;background:radial-gradient(\n                circle at top left,\n                rgba(255, 255, 255, 0.2),\n                transparent 48%\n            ),\n            linear-gradient(\n                135deg,\n                color-mix(in srgb, var(--background-color, #fff) 24%, #000 76%),\n                color-mix(in srgb, var(--background-color, #fff) 8%, #000 92%)\n            );background-position:center;background-repeat:no-repeat;background-size:cover;}.blurhash-placeholder-ready.svelte-ohoxs0 {background-image:var(--blurhash-placeholder-image);}.blurhash-placeholder.svelte-ohoxs0::after {content:\"\";position:absolute;inset:0;background:linear-gradient(\n            180deg,\n            rgba(0, 0, 0, 0.08),\n            rgba(0, 0, 0, 0.28)\n        );}:root.dark .ehagaki-app-root .blurhash-placeholder.svelte-ohoxs0::after,\n    :host(.dark) .ehagaki-app-root .blurhash-placeholder.svelte-ohoxs0::after {background:linear-gradient(\n            180deg,\n            rgba(0, 0, 0, 0.14),\n            rgba(0, 0, 0, 0.38)\n        );}"
};
function Ar(e, r) {
	t(r, !0), d(e, kr);
	let a = F(r, "blurhash", 3, void 0), o = F(r, "className", 3, ""), s = z(() => a()?.trim() ?? ""), c = z(() => xr(T(s))), u = V(null), p = z(() => T(s) ? T(c) === void 0 ? T(u)?.hash === T(s) ? T(u).dataUrl : null : T(c) : null), m = z(() => T(p) ? `--blurhash-placeholder-image: url("${T(p)}");` : "");
	R(() => {
		let e = T(s);
		if (!e) {
			U(u, null);
			return;
		}
		let t = xr(e);
		if (t !== void 0) {
			yr(e, t), U(u, null);
			return;
		}
		if (typeof document > "u") return;
		let n = !0;
		return Dr(e).then((t) => {
			n && U(u, {
				hash: e,
				dataUrl: t
			}, !0);
		}), () => {
			n = !1;
		};
	});
	var h = Or();
	let g;
	k((e, t) => {
		g = n(h, 1, e, "svelte-ohoxs0", g, { "blurhash-placeholder-ready": t }), i(h, T(m));
	}, [() => f(`blurhash-placeholder ${o()}`.trim()), () => !!T(p)]), l(e, h), O();
}
function jr(e) {
	return {
		url: e.url,
		alt: e.alt,
		mimeType: e.mimeType,
		blurhash: e.blurhash,
		dim: e.dim,
		kind: Ye({
			url: e.url,
			mimeType: e.mimeType
		}),
		hasResolvedCache: !1,
		cached: !1,
		previewObjectUrl: void 0,
		size: e.size,
		uploadProtocol: e.uploadProtocol,
		source: void 0,
		isLoadingPreview: !1,
		isCaching: !1,
		hasFetchFailed: !1
	};
}
function Mr(e, t) {
	return [t ? "1" : "0", ...e.map((e) => [
		e.url,
		e.mimeType ?? "",
		e.alt ?? "",
		e.blurhash ?? "",
		e.dim ?? "",
		e.size ?? "",
		e.uploadProtocol ?? ""
	].join(""))].join("");
}
function Nr(e) {
	let t = b({ items: [] }), n = /* @__PURE__ */ new Map(), r = 0, i = "", a = !1;
	function o(e) {
		let t = jr(e), r = Mt.getCachedMediaDescriptorSnapshot(e.url);
		if (r === void 0) return t;
		if (r === null) return {
			...t,
			hasResolvedCache: !0
		};
		if (!qe(r.kind)) return {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			mimeType: r.mimeType,
			kind: r.kind,
			size: r.size,
			source: r.source
		};
		let i = Mt.getCachedMediaObjectUrlSnapshot(e.url);
		return i ? (n.set(e.url, i.objectUrl), {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			previewObjectUrl: i.objectUrl,
			mimeType: i.mimeType,
			kind: i.kind,
			size: i.size,
			source: i.source
		}) : {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			previewObjectUrl: void 0,
			mimeType: r.mimeType,
			kind: r.kind,
			size: r.size,
			source: r.source,
			isLoadingPreview: !0
		};
	}
	function s(e) {
		let t = jr(e);
		return qe(t.kind) ? {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			previewObjectUrl: e.url
		} : {
			...t,
			hasResolvedCache: !0
		};
	}
	function c(e) {
		let t = n.get(e);
		t && (Mt.revokeObjectUrl(t), n.delete(e));
	}
	function l() {
		for (let e of n.values()) Mt.revokeObjectUrl(e);
		n.clear();
	}
	function u(e, n) {
		t.items = t.items.map((t) => t.url === e ? n(t) : t);
	}
	async function d(e) {
		let { url: t, descriptor: i, loadPreview: o, expectedResolutionVersion: s } = e;
		if (o && qe(i.kind)) {
			u(t, (e) => ({
				...e,
				hasResolvedCache: !0,
				cached: !0,
				previewObjectUrl: void 0,
				mimeType: i.mimeType,
				kind: i.kind,
				size: i.size,
				source: i.source,
				isLoadingPreview: !0,
				isCaching: !1,
				hasFetchFailed: !1
			}));
			let e = await Mt.createCachedMediaObjectUrl(t);
			if (a || s !== void 0 && s !== r) {
				e && Mt.revokeObjectUrl(e.objectUrl);
				return;
			}
			if (e) {
				c(t), n.set(t, e.objectUrl), u(t, (t) => ({
					...t,
					hasResolvedCache: !0,
					cached: !0,
					previewObjectUrl: e.objectUrl,
					mimeType: e.mimeType,
					kind: e.kind,
					size: e.size,
					source: e.source,
					isLoadingPreview: !1,
					isCaching: !1,
					hasFetchFailed: !1
				}));
				return;
			}
		}
		a || (c(t), u(t, (e) => ({
			...e,
			hasResolvedCache: !0,
			cached: !0,
			previewObjectUrl: void 0,
			mimeType: i.mimeType,
			kind: i.kind,
			size: i.size,
			source: i.source,
			isLoadingPreview: !1,
			isCaching: !1,
			hasFetchFailed: !1
		})));
	}
	async function f(e) {
		let n = t.items.find((t) => t.url === e);
		if (!n || n.cached || n.isCaching) return;
		let i = r;
		u(e, (e) => ({
			...e,
			isCaching: !0,
			hasFetchFailed: !1
		}));
		try {
			let t = await Mt.fetchAndCacheMedia({
				url: e,
				mimeType: n.mimeType
			});
			if (!t) {
				u(e, (e) => ({
					...e,
					isCaching: !1,
					hasFetchFailed: !0
				}));
				return;
			}
			await d({
				url: e,
				descriptor: t,
				loadPreview: qe(t.kind),
				expectedResolutionVersion: i
			});
		} catch {
			if (qe(n.kind)) {
				c(e), u(e, () => s(n));
				return;
			}
			u(e, (e) => ({
				...e,
				isCaching: !1,
				hasFetchFailed: !0
			}));
		}
	}
	return I(() => {
		a = !0, r += 1, l();
	}), R(() => {
		let f = e.getMedia(), p = Mr(f, Mt.canUsePersistentCache());
		if (p === i) return;
		i = p;
		let m = ++r;
		if (!Mt.canUsePersistentCache()) {
			t.items = f.map(s);
			return;
		}
		l(), t.items = f.map(o);
		let h = new Map(t.items.map((e) => [e.url, e]));
		(async () => {
			await Promise.all(f.map(async (e) => {
				let t = h.get(e.url);
				if (!t) return;
				if (t.hasResolvedCache) {
					if (!t.cached || t.previewObjectUrl || !t.isLoadingPreview) return;
					let n = await Mt.getCachedMediaDescriptor(e.url);
					if (a || m !== r) return;
					if (!n) {
						c(e.url), u(e.url, (e) => ({
							...e,
							cached: !1,
							previewObjectUrl: void 0,
							isLoadingPreview: !1
						}));
						return;
					}
					await d({
						url: e.url,
						descriptor: n,
						loadPreview: qe(n.kind),
						expectedResolutionVersion: m
					});
					return;
				}
				let i = await Mt.getCachedMediaDescriptor(e.url);
				if (a || m !== r) return;
				if (!i) {
					u(e.url, (e) => ({
						...e,
						hasResolvedCache: !0
					}));
					return;
				}
				if (!qe(i.kind)) {
					u(e.url, (e) => ({
						...e,
						hasResolvedCache: !0,
						cached: !0,
						kind: i.kind,
						mimeType: i.mimeType,
						size: i.size,
						source: i.source
					}));
					return;
				}
				u(e.url, (e) => ({
					...e,
					hasResolvedCache: !0,
					cached: !0,
					previewObjectUrl: void 0,
					kind: i.kind,
					mimeType: i.mimeType,
					size: i.size,
					source: i.source,
					isLoadingPreview: !0,
					isCaching: !1,
					hasFetchFailed: !1
				}));
				let o = await Mt.createCachedMediaObjectUrl(e.url);
				a || m !== r ? o && Mt.revokeObjectUrl(o.objectUrl) : o ? (c(e.url), n.set(e.url, o.objectUrl), u(e.url, (e) => ({
					...e,
					hasResolvedCache: !0,
					cached: !0,
					previewObjectUrl: o.objectUrl,
					kind: o.kind,
					mimeType: o.mimeType,
					size: o.size,
					source: o.source,
					isLoadingPreview: !1,
					isCaching: !1,
					hasFetchFailed: !1
				}))) : (c(e.url), u(e.url, (e) => ({
					...e,
					hasResolvedCache: !0,
					cached: !0,
					kind: i.kind,
					mimeType: i.mimeType,
					size: i.size,
					source: i.source,
					previewObjectUrl: void 0,
					isLoadingPreview: !1
				})));
			}));
		})();
	}), {
		state: t,
		fetchAndCacheMedia: f
	};
}
var Pr = c("<div class=\"copy-icon svg-icon\"></div>"), Fr = c("<button type=\"button\" class=\"post-history-media-surface svelte-8yjcw8\"><!></button>"), Ir = c("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-8yjcw8\"><track kind=\"captions\"/></video>", 2), Lr = c("<button type=\"button\" class=\"post-history-media-retry-button svelte-8yjcw8\"> </button>"), Rr = c("<div class=\"post-history-media-placeholder-loader svelte-8yjcw8\"><!></div>"), zr = c("<div><!> <!></div>"), Br = c("<audio class=\"post-history-audio-player svelte-8yjcw8\" controls=\"\" preload=\"metadata\"> </audio>"), Vr = c("<div><!></div>"), Hr = c("<div class=\"post-history-other-media-card post-history-audio-media-card svelte-8yjcw8\"><div class=\"post-history-other-media-header svelte-8yjcw8\"><span class=\"post-history-other-media-label svelte-8yjcw8\"> </span> <!></div> <!></div>"), Ur = c("<div class=\"post-history-audio-media-list svelte-8yjcw8\"></div>"), Wr = c("<div class=\"post-history-other-media-card svelte-8yjcw8\"><div class=\"post-history-other-media-header svelte-8yjcw8\"><span class=\"post-history-other-media-label svelte-8yjcw8\"> </span> <!></div> <div><div class=\"post-history-media-placeholder-content svelte-8yjcw8\"><!></div> <!></div></div>"), Gr = c("<div class=\"post-history-other-media-list svelte-8yjcw8\"></div>"), Kr = c("<div class=\"post-history-media-section svelte-8yjcw8\"><!> <!> <!></div>"), qr = {
	hash: "svelte-8yjcw8",
	code: ".post-history-media-section.svelte-8yjcw8 {display:flex;flex-direction:column;min-width:0;gap:10px;}.post-preview-gallery-card.svelte-8yjcw8 {position:relative;width:clamp(\n            100px,\n            calc(var(--media-gallery-height) * var(--post-preview-gallery-aspect-ratio, 1)),\n            var(--media-gallery-max-width)\n        );max-width:100%;height:100%;overflow:hidden;border-radius:6px;}.post-preview-gallery-card.svelte-8yjcw8 :is(video:where(.svelte-8yjcw8), .post-history-media-surface:where(.svelte-8yjcw8)) {display:block;width:100%;height:100%;object-fit:contain;}.post-history-media-surface.svelte-8yjcw8 {padding:0;border:0;border-radius:inherit;background:transparent;cursor:zoom-in;}.post-history-media-surface.svelte-8yjcw8:focus-visible,\n    .post-history-media-retry-button.svelte-8yjcw8:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}.post-preview-gallery-card.svelte-8yjcw8 .post-history-media-placeholder:where(.svelte-8yjcw8) {display:grid;height:100%;place-items:center;padding:6px;}button.post-preview-gallery-copy {position:absolute;top:4px;right:4px;z-index:2;}.post-history-media-placeholder.svelte-8yjcw8 {display:flex;flex-direction:column;gap:8px;align-items:flex-start;justify-content:center;padding:12px;text-align:start;position:relative;isolation:isolate;height:auto;aspect-ratio:var(--post-history-media-aspect-ratio, 1 / 1);overflow-wrap:anywhere;margin-inline:auto;}.post-history-media-placeholder-content.svelte-8yjcw8 {position:relative;z-index:1;display:flex;flex-direction:column;gap:8px;width:100%;}.post-history-media-placeholder-loader.svelte-8yjcw8 {position:absolute;inset:auto 8px 8px auto;z-index:2;pointer-events:none;}.post-history-media-placeholder-uncached.svelte-8yjcw8 {--post-history-placeholder-stripe-soft: light-dark(\n            color-mix(in srgb, var(--background-color, #fff) 94%, #000 6%),\n            color-mix(in srgb, var(--background-color, #111) 94%, #fff 6%)\n        );--post-history-placeholder-stripe-strong: light-dark(\n            color-mix(in srgb, var(--background-color, #fff) 88%, #000 12%),\n            color-mix(in srgb, var(--background-color, #111) 88%, #fff 12%)\n        );background:repeating-linear-gradient(\n            -45deg,\n            var(--post-history-placeholder-stripe-soft),\n            var(--post-history-placeholder-stripe-soft) 10px,\n            var(--post-history-placeholder-stripe-strong) 10px,\n            var(--post-history-placeholder-stripe-strong) 20px\n        );}.post-history-media-placeholder-blurhash.svelte-8yjcw8 {background:color-mix(\n            in srgb,\n            var(--background-color, #fff) 18%,\n            #000 82%\n        );}.post-history-media-retry-button.svelte-8yjcw8 {width:100%;height:100%;padding:6px 12px;border:1px solid var(--border, #ccc);border-radius:6px;color:var(--text, #111);font:inherit;cursor:pointer;}.post-history-other-media-list.svelte-8yjcw8 {display:flex;flex-direction:column;gap:10px;}.post-history-audio-media-list.svelte-8yjcw8 {display:flex;flex-direction:column;gap:10px;}.post-history-audio-player.svelte-8yjcw8 {display:block;box-sizing:border-box;width:100%;min-width:0;padding:0 8px 8px;}.post-history-audio-placeholder.svelte-8yjcw8 {min-height:54px;}.post-history-other-media-card.svelte-8yjcw8 {display:flex;flex-direction:column;width:100%;border-radius:6px;border:1px solid var(--border-hr);background:var(--bg-input);overflow:hidden;}.post-history-other-media-header.svelte-8yjcw8 {display:flex;align-items:center;justify-content:space-between;}.post-history-other-media-label.svelte-8yjcw8 {min-width:0;padding:4px 8px;overflow-wrap:anywhere;color:var(--text-muted);font-size:0.875rem;line-height:1.2;}button.post-history-media-copy-button.circle.copy {min-width:36px;width:36px;height:36px;min-height:36px;z-index:2;}"
};
function Jr(r, a) {
	t(a, !0), d(r, qr);
	let o = () => ee(fe, "$_", c), [c, p] = j(), h = (e, t = u, n = u) => {
		{
			let r = z(() => `post-history-media-copy-button ${n()}`), i = z(() => ie(t().kind, t().url)), a = z(() => ie(t().kind, t().url)), o = z(() => ae(t().kind));
			Ze(e, {
				variant: "copy",
				shape: "circle",
				get className() {
					return T(r);
				},
				get ariaLabel() {
					return T(i);
				},
				get title() {
					return T(a);
				},
				onClick: (e) => Z(t(), e),
				get floatingMessage() {
					return T(o);
				},
				children: (e, t) => {
					var n = Pr();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, v = "160px 0px", y = F(a, "scrollRoot", 3, null), x = F(a, "onImageOpen", 3, void 0), w = F(a, "mediaLayout", 3, void 0), D = V(b({})), M = /* @__PURE__ */ new Set(), I = new ce(), L = /* @__PURE__ */ new Map(), R = z(() => w() ?? jn(a.media)), H = Nr({ getMedia: () => T(R).items }), te = z(() => new Map(H.state.items.map((e) => [e.url, e]))), W = z(() => T(R).items.filter((e) => e.kind === "image" || e.kind === "video").map((e) => ({
		...J(e),
		aspectRatio: e.kind === "image" ? G(e) : void 0
	})));
	function G(e) {
		let t = L.get(e.id);
		if (t !== void 0) return t;
		let { width: n, height: r } = kn(e), i = n && r ? n / r : 1;
		return L.set(e.id, i), i;
	}
	let ne = z(() => T(R).audios.map((e) => J(e))), K = z(() => T(R).others.map((e) => J(e)));
	function q(e) {
		let t = e.alt?.trim();
		if (t) return t;
		try {
			return new URL(e.url).pathname.split("/").filter(Boolean).at(-1) || e.url;
		} catch {
			return e.url;
		}
	}
	function J(e) {
		let t = T(te).get(e.url);
		return {
			...e,
			alt: t?.alt ?? e.alt,
			mimeType: t?.mimeType ?? e.mimeType,
			blurhash: t?.blurhash ?? e.blurhash,
			dim: t?.dim ?? e.dim,
			size: t?.size ?? e.size,
			uploadProtocol: t?.uploadProtocol ?? e.uploadProtocol,
			hasResolvedCache: t?.hasResolvedCache ?? !1,
			cached: t?.cached ?? !1,
			previewObjectUrl: t?.previewObjectUrl,
			isLoadingPreview: t?.isLoadingPreview ?? !1,
			isCaching: t?.isCaching ?? !1,
			hasFetchFailed: t?.hasFetchFailed ?? !1
		};
	}
	function re(e) {
		return e === "video" ? "videoContextMenu" : e === "audio" ? "audioContextMenu" : "imageContextMenu";
	}
	function ie(e, t) {
		let n = re(e), r = T(D)[t];
		return r === "copied" ? o()(`${n}.copySuccess`) : r === "failed" ? o()(`${n}.copyFailed`) : o()(`${n}.copyUrl`);
	}
	function ae(e) {
		return o()(`${re(e)}.copySuccess`);
	}
	function oe(e) {
		return `${o()("postHistory.mediaOpen")} ${q(e)}`;
	}
	function se(e) {
		return !!(e.blurhash?.trim() || e.dim?.trim());
	}
	function Y(e) {
		return An({
			hasResolvedCache: e.hasResolvedCache,
			cached: e.cached,
			previewObjectUrl: e.previewObjectUrl,
			isLoadingPreview: e.isLoadingPreview,
			isCaching: e.isCaching,
			hasFetchFailed: e.hasFetchFailed,
			hasMetadataHint: se(e)
		});
	}
	function X(e) {
		M.has(e) || (M.add(e), H.fetchAndCacheMedia(e));
	}
	async function Z(e, t) {
		t.stopPropagation(), t.preventDefault();
		let n = await St(e.url, "URL", navigator, window);
		return U(D, {
			...T(D),
			[e.url]: n ? "copied" : "failed"
		}, !0), setTimeout(() => {
			U(D, {
				...T(D),
				[e.url]: void 0
			}, !0);
		}, 1800), n;
	}
	function le(e) {
		H.fetchAndCacheMedia(e.url);
	}
	function ue(e, t) {
		if (!e.cached) return;
		let n = T(R).fullscreenMediaItems.findIndex((t) => t.id === e.id);
		n < 0 || x()?.({
			index: n,
			mediaList: T(R).fullscreenMediaItems,
			focusOrigin: t
		});
	}
	function de(e) {
		return e.previewObjectUrl === e.url;
	}
	function Q(e) {
		return e.hasResolvedCache && !e.cached && !e.isCaching && !e.hasFetchFailed;
	}
	function pe(e, t) {
		return t !== "ready" && t !== "cache-materializing" && (!e.hasResolvedCache || t === "loading");
	}
	function me(e, t) {
		return !!e.blurhash && t !== "ready" && t !== "cache-materializing" && (e.kind === "image" || e.kind === "video");
	}
	function he(e) {
		return `${ge(e)} ${q(e)}`;
	}
	function ge(e) {
		return !e.hasResolvedCache || e.isLoadingPreview ? o()("postHistory.mediaLoading") : e.cached ? o()("postHistory.mediaCached") : e.hasFetchFailed ? o()("postHistory.mediaLoadFailed") : e.isCaching ? o()("postHistory.mediaLoading") : o()("postHistory.mediaNotCached");
	}
	var _e = P(), $ = A(_e), ve = (t) => {
		var r = Kr(), a = N(r);
		kt(a, {
			get items() {
				return T(W);
			},
			preview: !0,
			renderItem: (t, r = u) => {
				let a = z(() => Y(r())), c = z(() => de(r()) && !I.has(r().url) ? void 0 : r().previewObjectUrl), d = z(() => me(r(), T(a)));
				var p = zr();
				let m;
				var b = N(p), w = (t) => {
					var n = P(), i = A(n), a = (t) => {
						var n = Fr(), i = N(n);
						{
							let e = z(() => r().alt || q(r()));
							jt(i, {
								get src() {
									return T(c);
								},
								get alt() {
									return T(e);
								},
								fillWidth: !0
							});
						}
						s(n), k((e, t) => {
							B(n, "aria-label", e), B(n, "title", t);
						}, [() => oe(r()), () => q(r())]), e("click", n, (e) => ue(r(), e.currentTarget)), l(t, n);
					}, o = (e) => {
						{
							let t = z(() => r().alt || q(r()));
							jt(e, {
								get src() {
									return T(c);
								},
								get alt() {
									return T(t);
								},
								fillWidth: !0
							});
						}
					};
					_(i, (e) => {
						x() ? e(a) : e(o, -1);
					}), l(t, n);
				}, D = (e) => {
					var t = Ir();
					k((e) => {
						B(t, "src", T(c)), B(t, "aria-label", e);
					}, [() => q(r())]), l(e, t);
				}, O = (t) => {
					var i = zr(), c = N(i), u = (e) => {
						Ar(e, { get blurhash() {
							return r().blurhash;
						} });
					};
					_(c, (e) => {
						T(d) && e(u);
					});
					var p = S(c, 2), m = (t) => {
						var n = Lr(), i = C(n, !0);
						k((e) => g(i, e), [() => o()("postHistory.mediaFetchAndCache")]), e("click", n, () => le(r())), l(t, n);
					}, h = (e) => {
						var t = Rr(), n = N(t);
						ht(n, {
							showLoader: !0,
							text: !1,
							loaderSize: 34
						}), s(t), l(e, t);
					}, v = z(() => pe(r(), T(a)));
					_(p, (e) => {
						r().hasFetchFailed ? e(m) : T(v) && e(h, 1);
					}), s(i), k((e, t) => {
						n(i, 1, f(["post-history-media-placeholder", {
							"post-history-media-placeholder-failed": r().hasFetchFailed,
							"post-history-media-placeholder-blurhash": T(d)
						}]), "svelte-8yjcw8"), B(i, "aria-label", e), B(i, "title", t);
					}, [() => he(r()), () => q(r())]), l(t, i);
				};
				_(b, (e) => {
					T(c) && r().kind === "image" ? e(w) : T(c) && r().kind === "video" ? e(D, 1) : T(a) !== "cache-materializing" && e(O, 2);
				});
				var j = S(b, 2);
				h(j, r, () => "post-preview-gallery-copy"), s(p), E(p, (e, t) => Ot?.(e, t), () => ({
					enabled: Q(r()) || de(r()) && !I.has(r().url),
					once: !0,
					root: y(),
					rootMargin: v,
					onEnterView: () => {
						I.add(r().url), Q(r()) && X(r().url);
					}
				})), k(() => {
					n(p, 1, f(["post-preview-gallery-card", r().kind === "image" ? "post-history-image-cell" : "post-history-video-media-frame"]), "svelte-8yjcw8"), m = i(p, "", m, { "--post-preview-gallery-aspect-ratio": r().aspectRatio });
				}), l(t, p);
			},
			$$slots: { renderItem: !0 }
		});
		var c = S(a, 2), d = (t) => {
			var r = Ur();
			m(r, 21, () => T(ne), (e) => e.id, (t, r) => {
				let i = z(() => Y(T(r)));
				var a = Hr(), c = N(a), u = N(c), d = C(u, !0), f = S(u, 2);
				h(f, () => T(r), () => ""), s(c);
				var p = S(c, 2), m = (e) => {
					var t = Br(), n = C(t, !0);
					k((e, i) => {
						B(t, "src", T(r).previewObjectUrl), B(t, "aria-label", e), g(n, i);
					}, [() => q(T(r)), () => o()("audioNode.not_supported")]), l(e, t);
				}, b = (t) => {
					var a = Vr();
					let c;
					var u = N(a), d = (t) => {
						var n = Lr(), i = C(n, !0);
						k((e) => g(i, e), [() => o()("postHistory.mediaFetchAndCache")]), e("click", n, () => le(T(r))), l(t, n);
					}, f = (e) => {
						var t = Rr(), n = N(t);
						ht(n, {
							showLoader: !0,
							text: !1,
							loaderSize: 28
						}), s(t), l(e, t);
					}, p = z(() => pe(T(r), T(i)));
					_(u, (e) => {
						T(r).hasFetchFailed ? e(d) : T(p) && e(f, 1);
					}), s(a), k((e, t) => {
						c = n(a, 1, "post-history-media-placeholder post-history-audio-placeholder svelte-8yjcw8", null, c, { "post-history-media-placeholder-failed": T(r).hasFetchFailed }), B(a, "aria-label", e), B(a, "title", t);
					}, [() => he(T(r)), () => q(T(r))]), l(t, a);
				};
				_(p, (e) => {
					T(r).previewObjectUrl ? e(m) : T(i) !== "cache-materializing" && e(b, 1);
				}), s(a), E(a, (e, t) => Ot?.(e, t), () => ({
					enabled: Q(T(r)),
					once: !0,
					root: y(),
					rootMargin: v,
					onEnterView: () => X(T(r).url)
				})), k((e) => g(d, e), [() => q(T(r))]), l(t, a);
			}), s(r), l(t, r);
		};
		_(c, (e) => {
			T(ne).length > 0 && e(d);
		});
		var p = S(c, 2), b = (t) => {
			var r = Gr();
			m(r, 21, () => T(K), (e) => e.id, (t, r) => {
				let i = z(() => Y(T(r)));
				var a = Wr(), c = N(a), u = N(c), d = C(u, !0), f = S(u, 2);
				h(f, () => T(r), () => ""), s(c);
				var p = S(c, 2);
				let m;
				var b = N(p), x = N(b), w = (t) => {
					var n = Lr(), i = C(n, !0);
					k((e) => g(i, e), [() => o()("postHistory.mediaFetchAndCache")]), e("click", n, () => le(T(r))), l(t, n);
				};
				_(x, (e) => {
					T(r).hasFetchFailed && e(w);
				}), s(b);
				var D = S(b, 2), O = (e) => {
					var t = Rr(), n = N(t);
					ht(n, {
						showLoader: !0,
						text: !1,
						loaderSize: 34
					}), s(t), l(e, t);
				}, A = z(() => pe(T(r), T(i)));
				_(D, (e) => {
					T(A) && e(O);
				}), s(p), s(a), E(a, (e, t) => Ot?.(e, t), () => ({
					enabled: Q(T(r)),
					once: !0,
					root: y(),
					rootMargin: v,
					onEnterView: () => X(T(r).url)
				})), k((e, t, i) => {
					g(d, e), m = n(p, 1, "post-history-media-placeholder svelte-8yjcw8", null, m, {
						"post-history-media-placeholder-cached": T(r).cached,
						"post-history-media-placeholder-uncached": !T(r).cached && !T(r).hasFetchFailed,
						"post-history-media-placeholder-failed": T(r).hasFetchFailed
					}), B(p, "aria-label", t), B(p, "title", i);
				}, [
					() => q(T(r)),
					() => he(T(r)),
					() => q(T(r))
				]), l(t, a);
			}), s(r), l(t, r);
		};
		_(p, (e) => {
			T(K).length > 0 && e(b);
		}), s(r), l(t, r);
	};
	_($, (e) => {
		T(R).items.length > 0 && e(ve);
	}), l(r, _e), O(), p();
}
p(["click"]);
var Yr = c("<a class=\"reference-content-link svelte-1dq7r7\" target=\"_blank\" rel=\"noopener noreferrer\"> </a>"), Xr = c("<span> </span>"), Zr = {
	hash: "svelte-1dq7r7",
	code: ".reference-content-link.svelte-1dq7r7 {overflow-wrap:anywhere;word-break:break-word;}.reference-content-link.svelte-1dq7r7:visited {color:var(--link-visited);}"
};
function Qr(e, t) {
	d(e, Zr);
	var n = P(), r = A(n);
	m(r, 17, () => t.segments, te, (e, t) => {
		var n = P(), r = A(n), i = (e) => {
			var n = Yr(), r = C(n, !0);
			k(() => {
				B(n, "href", T(t).href), g(r, T(t).text);
			}), l(e, n);
		}, a = (e) => {
			var n = Xr(), r = C(n, !0);
			k(() => g(r, T(t).text)), l(e, n);
		};
		_(r, (e) => {
			T(t).type === "link" ? e(i) : e(a, -1);
		}), l(e, n);
	}), l(e, n);
}
var $r = c("<a class=\"profile-mention svelte-yrehuj\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"profile-mention-prefix svelte-yrehuj\"><span class=\"profile-mention-avatar svelte-yrehuj\" aria-hidden=\"true\"><!></span>@</span> </a>"), ei = c("<a class=\"hashtag-link svelte-yrehuj\" target=\"_blank\" rel=\"noopener noreferrer\"> </a>"), ti = c("<span> </span>"), ni = c("<span class=\"post-history-custom-emoji-slot post-history-custom-emoji-failed svelte-yrehuj\" role=\"img\" tabindex=\"0\"> </span>"), ri = c("<img class=\"post-history-custom-emoji svelte-yrehuj\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), ii = c("<span class=\"post-history-custom-emoji-placeholder svelte-yrehuj\" aria-hidden=\"true\"></span>"), ai = c("<span class=\"post-history-custom-emoji-slot svelte-yrehuj\"><!></span>"), oi = c("<div></div> <!>", 1), si = c("<div class=\"post-history-preview-content svelte-yrehuj\"><!></div>"), ci = {
	hash: "svelte-yrehuj",
	code: ".profile-mention.svelte-yrehuj,\n    .hashtag-link.svelte-yrehuj {overflow-wrap:anywhere;}\n    /* Keeps the icon beside \"@\" and stops the body's pre-wrap from adding a line inside the avatar. */.profile-mention-prefix.svelte-yrehuj {white-space:nowrap;}.profile-mention-avatar.svelte-yrehuj {display:inline-block;width:1.25em;height:1.25em;margin-inline-end:0.2em;vertical-align:-0.25em;}.profile-mention-avatar.svelte-yrehuj .profile-mention-avatar-root {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.profile-mention-avatar.svelte-yrehuj .profile-mention-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.post-history-preview-content.svelte-yrehuj {position:relative;display:flex;flex-direction:column;gap:6px;}.post-history-preview-text.svelte-yrehuj {overflow-wrap:anywhere;white-space:pre-wrap;font-size:var(--post-content-font-size, 1rem);line-height:var(--post-content-line-height, 1.5);}.post-history-preview-text-collapsed.svelte-yrehuj {max-height:calc(5 * var(--post-content-line-height, 1.5) * 1em);overflow:hidden;}.post-history-custom-emoji-slot.svelte-yrehuj {display:inline-grid;margin:0;padding:0;}.post-history-custom-emoji.svelte-yrehuj,\n    .post-history-custom-emoji-placeholder.svelte-yrehuj {width:100%;height:100%;}.post-history-custom-emoji.svelte-yrehuj {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-history-custom-emoji-failed.svelte-yrehuj {display:inline-grid;place-items:center;overflow:hidden;border-radius:4px;background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;vertical-align:bottom;white-space:nowrap;cursor:help;}.post-history-custom-emoji-placeholder.svelte-yrehuj {display:block;border-radius:4px;background:rgba(127, 127, 127, 0.18);}"
};
function li(e, r) {
	t(r, !0), d(e, ci);
	let c = F(r, "textOverlay", 3, void 0), p = F(r, "emojiLoadStateByUrl", 19, () => ({})), h = F(r, "emojiImageMetaByUrl", 19, () => ({})), v = F(r, "previewCollapseAction", 3, () => ({})), y = F(r, "previewCollapseEventId", 3, ""), b = F(r, "previewContentId", 3, void 0), x = F(r, "isCollapsed", 3, !1), w = F(r, "emojiSize", 3, 30), D = F(r, "fontSize", 3, "1rem"), j = F(r, "lineHeight", 3, 1.5), ee = F(r, "contentClass", 3, ""), I = F(r, "collapsedContentClass", 3, ""), L = F(r, "kind", 3, void 0), V = $t(), H = z(() => ({
		client: Re.externalNostrClient,
		customUrlTemplate: Re.externalNostrClientCustomUrl
	}));
	function U(e) {
		return e.type !== "media";
	}
	let W = z(() => r.previewContent.segments.filter(U));
	R(() => {
		let e = T(W).flatMap((e) => e.type === "mention" ? [e.profile] : []);
		e.length && M(() => V?.load(e));
	});
	let G = z(() => T(W).some((e) => e.type === "emoji" || e.type === "link" || e.type === "mention" || e.type === "hashtag" || e.type === "text" && e.text.trim().length > 0));
	function ne(e) {
		return p()[e] === "ready";
	}
	function K(e) {
		return p()[e] === "failed";
	}
	function q(e) {
		return Number.isInteger(e) ? `${e}` : e.toFixed(6).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
	}
	function J(e) {
		let t = h()[e]?.aspectRatio;
		return [
			`width: ${q(typeof t == "number" && Number.isFinite(t) && t > 0 ? w() * t : w())}px;`,
			`height: ${w()}px;`,
			"vertical-align: bottom;"
		].join(" ");
	}
	var re = si(), ie = N(re), ae = (e) => {
		var t = oi(), r = A(t);
		m(r, 21, () => T(W), te, (e, t) => {
			var n = P(), r = A(n), o = (e) => {
				{
					let n = z(() => [T(t)]);
					Qr(e, { get segments() {
						return T(n);
					} });
				}
			}, c = (e) => {
				let n = z(() => T(t).profile.pubkey), r = z(() => V?.read(T(n))), i = z(() => vt(T(n), T(r))), o = z(() => _t(T(i)));
				var c = $r(), u = N(c), d = N(u), f = N(d);
				{
					let e = z(() => T(r)?.displayName), t = z(() => T(r)?.name), i = z(() => T(r)?.picture);
					tt(f, {
						get pubkeyHex() {
							return T(n);
						},
						get displayName() {
							return T(e);
						},
						get name() {
							return T(t);
						},
						get src() {
							return T(i);
						},
						fallbackAriaLabel: "",
						fallbackDelayMs: 0,
						rootClassName: "profile-mention-avatar-root",
						imageClassName: "profile-mention-avatar-image"
					});
				}
				s(d), a(), s(u);
				var p = S(u, 1, !0);
				s(c), k((e) => {
					B(c, "href", e), B(c, "title", T(i) === T(o) ? void 0 : `@${T(i)}`), g(p, T(o));
				}, [() => Le(T(t).profile, T(H))]), l(e, c);
			}, u = (e) => {
				let n = z(() => ze(T(t).hashtag, T(H), L()));
				var r = P(), i = A(r), a = (e) => {
					var r = ei(), i = C(r);
					k(() => {
						B(r, "href", T(n)), g(i, `#${T(t).hashtag ?? ""}`);
					}), l(e, r);
				}, o = (e) => {
					var n = ti(), r = C(n);
					k(() => g(r, `#${T(t).hashtag ?? ""}`)), l(e, n);
				};
				_(i, (e) => {
					T(n) ? e(a) : e(o, -1);
				}), l(e, r);
			}, d = (e) => {
				var n = ni(), r = C(n, !0);
				k((e) => {
					i(n, e), B(n, "aria-label", T(t).rawShortcodeText), B(n, "title", T(t).rawShortcodeText), g(r, T(t).rawShortcodeText);
				}, [() => J(T(t).url)]), l(e, n);
			}, f = z(() => K(T(t).url)), p = (e) => {
				var n = ai(), r = N(n), a = (e) => {
					var n = ri();
					k(() => {
						B(n, "src", T(t).url), B(n, "alt", T(t).rawShortcodeText), B(n, "title", T(t).rawShortcodeText);
					}), l(e, n);
				}, o = z(() => ne(T(t).url)), c = (e) => {
					var t = ii();
					l(e, t);
				};
				_(r, (e) => {
					T(o) ? e(a) : e(c, -1);
				}), s(n), k((e) => i(n, e), [() => J(T(t).url)]), l(e, n);
			};
			_(r, (e) => {
				T(t).type === "text" || T(t).type === "link" ? e(o) : T(t).type === "mention" ? e(c, 1) : T(t).type === "hashtag" ? e(u, 2) : T(f) ? e(d, 3) : e(p, -1);
			}), l(e, n);
		}), s(r), E(r, (e, t) => v()?.(e, t), y);
		var d = S(r, 2);
		o(d, () => c() ?? u), k((e) => {
			B(r, "id", b()), n(r, 1, e, "svelte-yrehuj");
		}, [() => f([
			"post-history-preview-text",
			ee(),
			x() ? "post-history-preview-text-collapsed" : "",
			x() ? I() : ""
		].filter(Boolean).join(" "))]), l(e, t);
	};
	_(ie, (e) => {
		T(G) && e(ae);
	}), s(re), k(() => i(re, `--post-content-font-size: ${D()}; --post-content-line-height: ${j()};`)), l(e, re), O();
}
var ui = c("<span class=\"svelte-13idcaf\"> </span>"), di = c("<span role=\"status\" class=\"svelte-13idcaf\"> </span>"), fi = c("<div class=\"content-warning-prompt svelte-13idcaf\" role=\"group\"><div class=\"content-warning-copy svelte-13idcaf\"><strong> </strong> <!></div> <!> <button type=\"button\" class=\"content-warning-reveal-button svelte-13idcaf\"> </button></div>"), pi = c("<div class=\"post-preview-content\"><!></div>"), mi = c("<div class=\"post-preview-poll\"><!></div>"), hi = c("<div class=\"post-preview-media\"><!></div>"), gi = c("<!> <!> <!> <!> <!>", 1), _i = c("<div><!></div>"), vi = {
	hash: "svelte-13idcaf",
	code: ".post-content-preview.svelte-13idcaf {display:flex;flex-direction:column;gap:var(--post-content-block-gap, 6px);width:100%;max-width:100%;min-width:0;}.content-warning-prompt.svelte-13idcaf {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;width:100%;max-width:100%;min-width:0;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:6px;background:color-mix(in srgb, var(--dialog-bg), var(--border-hr) 16%);color:var(--text);}.content-warning-copy.svelte-13idcaf {display:flex;flex:1 1 0;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere;}.content-warning-copy.svelte-13idcaf span:where(.svelte-13idcaf) {color:var(--text-muted);font-size:0.9em;}.content-warning-reveal-button.svelte-13idcaf {flex:0 1 auto;height:auto;max-width:100%;min-width:0;min-height:40px;box-sizing:border-box;padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;cursor:pointer;white-space:normal;overflow-wrap:anywhere;}.content-warning-reveal-button.svelte-13idcaf:hover {border-color:var(--theme);}"
};
function yi(r, a) {
	t(a, !0), d(r, vi);
	let c = () => ee(fe, "$_", f), [f, p] = j(), m = F(a, "loadSensitiveBody", 3, void 0), h = F(a, "resolveSensitiveDisplayContent", 3, void 0), v = F(a, "contentWarningEventId", 3, void 0), y = F(a, "density", 3, "standard"), x = F(a, "emojiLoadStateByUrl", 19, () => ({})), w = F(a, "emojiImageMetaByUrl", 19, () => ({})), E = F(a, "scrollRoot", 3, null), D = F(a, "previewContentId", 3, void 0), L = F(a, "isTextCollapsed", 3, !1), H = F(a, "previewCollapseAction", 3, () => ({})), te = F(a, "previewCollapseEventId", 3, ""), W = F(a, "contentClass", 3, ""), G = F(a, "collapsedContentClass", 3, ""), ne = F(a, "renderWhenEmpty", 3, !1), K = F(a, "onImageOpen", 3, void 0), q = F(a, "betweenContentAndMedia", 3, void 0), J = F(a, "afterContentAndMedia", 3, void 0), re = F(a, "textOverlay", 3, void 0), ie = {}, ae = {}, oe = V(null), se = V(!1), Y = V(void 0), X = V(!1), ce = V(!1), Z = 0, le, ue = V(b({})), de = V(b({})), Q = z(() => v() === void 0 ? T(se) : T(oe) === v());
	function pe() {
		le?.abort(), le = void 0, Z += 1, U(oe, null), U(se, !1), U(Y, void 0), U(X, !1), U(ce, !1), U(ue, {}, !0), U(de, {}, !0);
	}
	let me, he, ge = z(v), _e = z(m);
	R(() => {
		let e = T(ge), t = T(_e), n = t === he || !!t?.scope && !!he?.scope && t.scope.runtime === he.scope.runtime && t.scope.ownerPubkey === he.scope.ownerPubkey;
		e === me && n || M(pe), me = e, he = t;
		let r = !0, i = t?.observe?.((e) => {
			r && (e === "deleted" || e === "invalid" || e === "missing" && T(Y) !== void 0) && (pe(), U(ce, !0));
		});
		return () => {
			r = !1, i?.();
		};
	}), I(pe);
	let $ = z(() => T(Y) === void 0 ? a.model : Qn(a.model, T(Y), h()?.(T(Y)) ?? T(Y)));
	R(() => {
		if (!T(Q) || T(Y) === void 0 || !m()?.loadEmoji) return;
		let e = T($).previewContent.emojiUrls, t = m().loadEmoji, n = Z;
		for (let r of e) M(() => T(ue)[r]) || x()[r] === "ready" || (U(ue, {
			...M(() => T(ue)),
			[r]: "loading"
		}, !0), t(r).then((e) => {
			n === Z && (U(ue, {
				...T(ue),
				[r]: e.ready ? "ready" : "failed"
			}, !0), e.ready && e.aspectRatio && U(de, {
				...T(de),
				[r]: { aspectRatio: e.aspectRatio }
			}, !0));
		}).catch(() => {
			n === Z && U(ue, {
				...T(ue),
				[r]: "failed"
			}, !0);
		}));
	});
	async function ve() {
		if (m()) {
			let e = Z;
			le?.abort(), le = new AbortController(), U(X, !0), U(ce, !1);
			try {
				let t = await m()(le.signal);
				if (e !== Z) return;
				if (t === null) {
					U(ce, !0);
					return;
				}
				U(Y, t, !0);
			} catch {
				if (e !== Z) return;
				U(ce, !0);
				return;
			} finally {
				e === Z && U(X, !1);
			}
		}
		v() === void 0 ? U(se, !0) : U(oe, v());
	}
	function ye(e, t, n) {
		return T($).previewContent.emojiUrls.length === 0 ? n : Object.keys(t).length > 0 ? {
			...e,
			...t
		} : e;
	}
	let be = z(() => ye(x(), T(ue), ie)), xe = z(() => ye(w(), T(de), ae)), Se = z(() => {
		switch (y()) {
			case "compact": return {
				emojiSize: 24,
				fontSize: "inherit",
				lineHeight: 1.45,
				gap: 4
			};
			case "reply": return {
				emojiSize: 30,
				fontSize: "inherit",
				lineHeight: 1.4,
				gap: 6
			};
			case "dialog": return {
				emojiSize: 30,
				fontSize: "inherit",
				lineHeight: 1.45,
				gap: 6
			};
			default: return {
				emojiSize: 30,
				fontSize: "1rem",
				lineHeight: 1.5,
				gap: 6
			};
		}
	});
	var Ce = P(), we = A(Ce), Te = (t) => {
		var r = _i(), a = N(r), d = (t) => {
			var n = fi(), r = N(n), i = N(r), a = C(i, !0), o = S(i, 2), u = (e) => {
				var t = ui(), n = C(t, !0);
				k(() => g(n, T($).contentWarning.reason)), l(e, t);
			};
			_(o, (e) => {
				T($).contentWarning.reason && e(u);
			}), s(r);
			var d = S(r, 2), f = (e) => {
				var t = di(), n = C(t, !0);
				k((e) => g(n, e), [() => c()("postContent.sensitivePayloadLoading")]), l(e, t);
			}, p = (e) => {
				var t = di(), n = C(t, !0);
				k((e) => g(n, e), [() => c()("postContent.sensitivePayloadUnavailable")]), l(e, t);
			};
			_(d, (e) => {
				T(X) ? e(f) : T(ce) && e(p, 1);
			});
			var m = S(d, 2), h = C(m, !0);
			s(n), k((e, t, r) => {
				B(n, "aria-label", e), g(a, t), m.disabled = T(X), g(h, r);
			}, [
				() => c()("postContent.contentWarningTitle"),
				() => c()("postContent.contentWarningTitle"),
				() => c()(T(ce) ? "postContent.retrySensitivePayload" : "postContent.showContentWarningBody")
			]), e("click", m, () => void ve()), l(t, n);
		}, f = (e) => {
			var t = gi(), n = A(t), r = (e) => {
				var t = pi();
				li(N(t), {
					get previewContent() {
						return T($).previewContent;
					},
					get emojiLoadStateByUrl() {
						return T(be);
					},
					get emojiImageMetaByUrl() {
						return T(xe);
					},
					get previewCollapseAction() {
						return H();
					},
					get previewCollapseEventId() {
						return te();
					},
					get previewContentId() {
						return D();
					},
					get textOverlay() {
						return re();
					},
					get contentClass() {
						return W();
					},
					get collapsedContentClass() {
						return G();
					},
					get isCollapsed() {
						return L();
					},
					get emojiSize() {
						return T(Se).emojiSize;
					},
					get fontSize() {
						return T(Se).fontSize;
					},
					get lineHeight() {
						return T(Se).lineHeight;
					},
					get kind() {
						return T($).kind;
					}
				}), s(t), l(e, t);
			};
			_(n, (e) => {
				T($).hasRenderableText && e(r);
			});
			var i = S(n, 2), a = (e) => {
				var t = mi(), n = N(t);
				xt(n, {
					get poll() {
						return T($).poll;
					},
					get pollId() {
						return T($).poll.eventId;
					},
					get relays() {
						return T($).poll.relays;
					},
					get scrollRoot() {
						return E();
					},
					allowVote: !0
				}), s(t), l(e, t);
			};
			_(i, (e) => {
				T($).poll && e(a);
			});
			var c = S(i, 2);
			o(c, () => q() ?? u);
			var d = S(c, 2), f = (e) => {
				var t = hi();
				Jr(N(t), {
					get media() {
						return T($).media;
					},
					get mediaLayout() {
						return T($).mediaLayout;
					},
					get scrollRoot() {
						return E();
					},
					get onImageOpen() {
						return K();
					}
				}), s(t), l(e, t);
			};
			_(d, (e) => {
				T($).hasRenderableMedia && e(f);
			});
			var p = S(d, 2);
			o(p, () => J() ?? u), l(e, t);
		};
		_(a, (e) => {
			T($).contentWarning && !T(Q) ? e(d) : e(f, -1);
		}), s(r), k(() => {
			n(r, 1, `post-content-preview post-content-preview-${y()}`, "svelte-13idcaf"), i(r, `--post-content-block-gap: ${T(Se).gap}px;`);
		}), l(t, r);
	};
	_(we, (e) => {
		(T($).hasRenderableText || T($).hasRenderableMedia || T($).poll || T($).contentWarning || ne() || J()) && e(Te);
	}), l(r, Ce), O(), p();
}
p(["click"]);
var bi = c("<span class=\"zap-receipt-to svelte-1avp5li\"> </span>"), xi = c("<span class=\"zap-receipt-unverified svelte-1avp5li\"> </span>"), Si = c("<span class=\"zap-receipt-amount svelte-1avp5li\"><span class=\"zap-receipt-icon svg-icon svelte-1avp5li\" aria-hidden=\"true\"></span> <span> </span></span> <!> <!>", 1), Ci = {
	hash: "svelte-1avp5li",
	code: ".zap-receipt-amount.svelte-1avp5li {display:inline-flex;flex:none;align-items:center;gap:2px;color:var(--text);font-weight:600;white-space:nowrap;}.zap-receipt-icon.svelte-1avp5li {--icon-size: var(--zap-receipt-icon-size, 18px);--svg: currentColor;mask-image:var(--ehagaki-icon-626f6c745f323464705f4533453345335f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.zap-receipt-to.svelte-1avp5li {flex:0 1 auto;max-width:100%;min-width:0;overflow:hidden;color:var(--text-muted);text-overflow:ellipsis;white-space:nowrap;}.zap-receipt-unverified.svelte-1avp5li {flex:none;padding:0 6px;border:1px solid currentColor;border-radius:4px;color:var(--text-muted);font-size:0.75rem;}"
};
function wi(e, n) {
	t(n, !0), d(e, Ci);
	let r = () => ee(fe, "$_", i), [i, a] = j(), o = F(n, "recipientName", 3, null), c = F(n, "signerStatus", 3, "unknown");
	var u = Si(), f = A(u), p = S(N(f), 2), m = C(p, !0);
	s(f);
	var h = S(f, 2), v = (e) => {
		var t = bi(), n = C(t, !0);
		k((e) => {
			B(t, "title", o()), g(n, e);
		}, [() => r()("zap.receipt.to", { values: { name: o() } })]), l(e, t);
	};
	_(h, (e) => {
		o() != null && e(v);
	});
	var y = S(h, 2), b = (e) => {
		var t = xi(), n = C(t, !0);
		k((e, r) => {
			B(t, "title", e), g(n, r);
		}, [() => r()("zap.receipt.unverifiedTitle"), () => r()("zap.receipt.unverified")]), l(e, t);
	};
	_(y, (e) => {
		c() === "mismatch" && e(b);
	}), k((e) => g(m, e), [() => r()("zap.receipt.amount", { values: { amount: lt(n.amountMsat).toLocaleString() } })]), l(e, u), O(), a();
}
var Ti = c("<p class=\"zap-receipt-invalid svelte-nfrmf7\" role=\"status\"> </p>"), Ei = c("<p class=\"zap-receipt-profile-zap svelte-nfrmf7\"> </p>"), Di = {
	hash: "svelte-nfrmf7",
	code: "p.svelte-nfrmf7 {margin:0;color:var(--text-muted);font-size:0.875rem;}"
};
function Oi(e, n) {
	t(n, !0), d(e, Di);
	let r = () => ee(fe, "$_", i), [i, a] = j();
	var o = P(), s = A(o), c = (e) => {
		var t = Ti(), n = C(t, !0);
		k((e) => g(n, e), [() => r()("zap.receipt.invalid")]), l(e, t);
	}, u = (e) => {
		var t = Ei(), n = C(t, !0);
		k((e) => g(n, e), [() => r()("zap.receipt.profileZap")]), l(e, t);
	};
	_(s, (e) => {
		n.kind === "invalid" ? e(c) : e(u, -1);
	}), l(e, o), O(), a();
}
function ki(e) {
	return e.isSearchMode ? e.totalCountKnown === !1 ? { key: e.totalCountStatus === "failed" ? "postHistory.countUnavailable" : "postHistory.countLoading" } : e.totalCount <= 0 ? null : {
		key: "postHistory.searchCountSummary",
		values: { total: e.totalCount }
	} : e.totalCountKnown ? {
		key: "postHistory.visibleCountSummary",
		values: { total: e.totalCount }
	} : e.totalCountStatus === "failed" ? { key: "postHistory.countUnavailable" } : { key: "postHistory.countLoading" };
}
function Ai(e) {
	return e.direction === "older" ? e.isSearchMode ? "postHistory.loadOlderSearchResults" : "postHistory.loadOlder" : e.isSearchMode ? "postHistory.loadNewerSearchResults" : "postHistory.loadNewer";
}
function ji(e) {
	return e.status === "loading" ? { key: "postHistory.checkingReplies" } : e.status === "failed" ? { key: "postHistory.recheckReplies" } : e.status === "loaded" ? e.replyCount === 0 ? { key: "postHistory.recheckReplies" } : e.visible ? { key: "postHistory.hideReplies" } : {
		key: "postHistory.showRepliesWithCount",
		values: { count: e.replyCount }
	} : { key: "postHistory.checkReplies" };
}
function Mi(e) {
	return e.visible ? { key: "postHistory.hideReactions" } : {
		key: "postHistory.showReactionsWithCount",
		values: { count: e.reactionCount }
	};
}
function Ni(e) {
	return e === "+";
}
function Pi(e) {
	let t = e.trim();
	return t ? wt(t) ? t : gt(t) : "+";
}
var Fi = [
	1,
	6,
	7,
	16,
	42,
	1111
], Ii = [
	6,
	7,
	16,
	dt
];
function Li(e) {
	return Ii.includes(e);
}
function Ri(e) {
	if (e.kind === 9735) {
		let t = ut(e);
		return Xn({
			kind: e.kind,
			sourceContent: t?.comment ?? "",
			tags: t?.zapRequest.tags.filter((e) => e[0] === "emoji") ?? [],
			media: []
		});
	}
	if (Ne(e.kind)) return Xn({
		kind: e.kind,
		sourceContent: "",
		tags: [],
		media: []
	});
	let t = Pi(e.content);
	return Xn({
		kind: e.kind,
		eventId: e.id,
		sourceContent: e.content,
		displayContent: t === "+" ? "❤️" : t,
		tags: e.tags,
		media: []
	});
}
var zi = c("<div class=\"post-preview-footer-container svelte-r1d5vb\"><div><div class=\"post-preview-footer-left svelte-r1d5vb\"><span class=\"post-preview-date svelte-r1d5vb\"> </span> <!></div> <div class=\"post-preview-footer-actions svelte-r1d5vb\"><!></div> <div class=\"post-preview-footer-right svelte-r1d5vb\"><!></div></div></div>"), Bi = {
	hash: "svelte-r1d5vb",
	code: ".post-preview-footer.svelte-r1d5vb {display:grid;\n        /* The actions keep their intrinsic width (reply+count, quote, react+count, Zap); the short date shrinks first. */grid-template-columns:minmax(0, 80px) minmax(min-content, 1fr) 36px;align-items:stretch;height:36px;--post-history-preview-action-icon-size: 20px;color:var(--btn-post-preview-action);--post-history-preview-footer-surface: var(--dialog-bg);}.post-preview-footer-container.svelte-r1d5vb {container:post-footer / inline-size;width:100%;min-width:0;}\n    /* Without action buttons only the date and menu remain, so they stay on one row at any width. */.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):empty) {grid-template-columns:minmax(0, 1fr) 0 36px;}\n    /* One row fits the 4-column actions (216px) plus the menu and a short date such as \"2025年\" down to 316px; below that the date takes its own row. */\n    @container post-footer (width < 316px) {.post-preview-footer.svelte-r1d5vb:is(.post-preview-footer-compact:where(.svelte-r1d5vb), .post-preview-footer-regular:where(.svelte-r1d5vb)):has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) {height:72px;padding-inline-start:0;grid-template-columns:minmax(0, 1fr) 36px;grid-template-rows:36px 36px;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-left:where(.svelte-r1d5vb) {grid-column:1 / -1;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-actions:where(.svelte-r1d5vb) {grid-column:1;min-width:0;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-right:where(.svelte-r1d5vb) {grid-column:2;}.post-preview-footer.svelte-r1d5vb .post-preview-action-buttons-group {grid-template-columns:minmax(0, 1fr) 36px minmax(0, 1fr);}.post-preview-footer.svelte-r1d5vb .post-preview-reply-action-cell, .post-preview-footer.svelte-r1d5vb .post-preview-reaction-action-cell:has(.reaction-compose-button) {grid-template-columns:36px minmax(0, 36px);}.post-preview-footer.svelte-r1d5vb .post-preview-action-buttons-group:has(> .post-preview-zap-action-cell) {grid-template-columns:minmax(0, 1fr) 36px minmax(0, 1fr) 36px;}\n    }.post-preview-footer-regular.svelte-r1d5vb {padding-inline-start:1rem;}.post-preview-action-buttons-group:has(.reaction-compose-button) {grid-template-columns:minmax(72px, 1fr) minmax(36px, 1fr) minmax(72px, 1fr);}\n\n    /* The Zap cell is a fourth column. It is rendered, possibly empty, on every card of a signed-in view so columns line up. */.post-preview-action-buttons-group:has(> .post-preview-zap-action-cell) {grid-template-columns:minmax(72px, 1fr) repeat(3, minmax(36px, 1fr));}.post-preview-action-buttons-group:has(.reaction-compose-button):has(> .post-preview-zap-action-cell) {grid-template-columns:minmax(72px, 1fr) minmax(36px, 1fr) minmax(72px, 1fr) minmax(36px, 1fr);}.post-preview-footer-compact.svelte-r1d5vb {padding-inline-start:1rem;--post-history-preview-footer-surface: var(\n            --post-history-related-card-bg,\n            var(--dialog-bg)\n        );}.post-preview-footer.is-dimmed.svelte-r1d5vb {opacity:0.65;}.post-preview-footer-left.svelte-r1d5vb,\n    .post-preview-footer-actions.svelte-r1d5vb,\n    .post-preview-footer-right.svelte-r1d5vb {display:flex;align-items:stretch;}.post-preview-footer-left.svelte-r1d5vb {align-items:center;justify-content:flex-start;min-width:0;}.post-preview-footer-actions.svelte-r1d5vb {justify-content:stretch;min-width:0;}.post-preview-footer-right.svelte-r1d5vb {align-items:center;justify-content:flex-end;min-width:0;}.post-preview-date.svelte-r1d5vb {overflow:hidden;color:var(--text-muted);font-size:0.875rem;text-overflow:ellipsis;white-space:nowrap;}.post-preview-footer-regular.svelte-r1d5vb .post-preview-date:where(.svelte-r1d5vb) {font-size:0.9375rem;}.post-preview-footer-replies-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;}.post-preview-reply-button-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;}.post-preview-footer-reaction-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;max-width:100%;}.post-history-action-button,\n    .post-preview-reactions-button {min-height:auto;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface);background-color:var(--post-history-preview-footer-surface);}.post-preview-action-buttons-group {display:grid;grid-template-columns:minmax(72px, 1fr) repeat(2, minmax(36px, 1fr));align-items:stretch;width:100%;min-width:0;}.post-preview-action-cell {display:flex;align-items:stretch;justify-content:center;min-width:0;}.post-preview-reply-action-cell {display:grid;grid-template-columns:36px 36px;justify-content:center;}.post-preview-reaction-action-cell:has(.reaction-compose-button) {display:grid;grid-template-columns:36px 36px;justify-content:center;}.post-preview-quote-action-cell,\n    .post-preview-reaction-action-cell,\n    .post-preview-zap-action-cell {justify-content:center;}.post-preview-reaction-action-cell .post-preview-footer-reaction-slot {max-width:100%;}.post-preview-action-button {position:relative;}.post-history-action-button {width:36px;min-width:36px;color:var(--btn-post-preview-action);}.post-history-action-button .svg-icon {--svg: currentColor;}.post-preview-footer :is(.reply-icon, .quote-icon, .reaction-compose-icon, .zap-action-icon).svg-icon {width:var(--post-history-preview-action-icon-size);height:var(--post-history-preview-action-icon-size);}.post-preview-footer .reply-icon.svg-icon {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-preview-footer .quote-icon.svg-icon {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function Vi(e, r) {
	t(r, !0), d(e, Bi);
	let i = F(r, "density", 3, "regular"), a = F(r, "dimmed", 3, !1), c = F(r, "leftExtras", 3, void 0), p = F(r, "actions", 3, void 0), m = F(r, "trailing", 3, void 0);
	var h = zi(), _ = N(h), v = N(_), y = N(v), b = C(y, !0), x = S(y, 2);
	o(x, () => c() ?? u), s(v);
	var w = S(v, 2), T = N(w);
	o(T, () => p() ?? u), s(w);
	var E = S(w, 2), D = N(E);
	o(D, () => m() ?? u), s(E), s(_), s(h), k((e) => {
		n(_, 1, e, "svelte-r1d5vb"), g(b, r.formattedDate);
	}, [() => f(`post-preview-footer post-preview-footer-${i()} ${a() ? "is-dimmed" : ""}`.trim())]), l(e, h), O();
}
var Hi = 6e5;
function Ui(e = {}) {
	let t = new ue(), n = /* @__PURE__ */ new Set(), r = e.now ?? Date.now, i = pt(e), a = 0;
	async function o(e, o, s) {
		try {
			let n = await i.resolve(e, {
				rxNostr: o.rxNostr,
				relayHints: o.relayHints ?? []
			});
			if (a !== s) return;
			t.set(e, {
				status: "resolved",
				nostrPubkey: n.lnurlPay.nostrPubkey,
				expiresAt: r() + mt
			});
		} catch {
			if (a !== s) return;
			t.set(e, {
				status: "unavailable",
				retryAt: r() + Hi
			});
		} finally {
			a === s && n.delete(e);
		}
	}
	return {
		ensure(e, i = {}) {
			if (n.has(e)) return;
			let s = t.get(e);
			s?.status === "resolved" && r() < s.expiresAt || s?.status === "unavailable" && r() < s.retryAt || (n.add(e), o(e, i, a));
		},
		status(e) {
			let n = ut(e);
			if (!n) return "mismatch";
			let r = t.get(n.recipientPubkey);
			return r?.status === "resolved" ? r.nostrPubkey === e.pubkey ? "verified" : "mismatch" : "unknown";
		},
		clear() {
			a += 1, n.clear(), t.clear(), i.clear();
		}
	};
}
var Wi = Ui();
function Gi(e, t = Wi) {
	return t.status(e) !== "mismatch";
}
var Ki = c("<!> <span class=\"post-history-related-author-name svelte-1g9bqtt\"> </span>", 1), qi = c("<div class=\"post-history-related-author post-history-related-zap-header svelte-1g9bqtt\"><span class=\"post-history-related-zap-sender svelte-1g9bqtt\"><!></span> <!></div>"), Ji = c("<div class=\"post-history-related-author svelte-1g9bqtt\"><!></div>"), Yi = c("<!> <!> <!>", 1), Xi = c("<article class=\"post-history-related-card svelte-1g9bqtt\"><!> <div class=\"post-history-related-card-body svelte-1g9bqtt\"><!> <!> <!></div></article>"), Zi = {
	hash: "svelte-1g9bqtt",
	code: ".post-history-related-card.svelte-1g9bqtt {display:grid;margin-inline-start:-2px;--post-history-related-card-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--border-hr) 24%\n        );border-inline-start:2px solid\n            color-mix(in srgb, var(--theme), transparent 45%);background:var(--post-history-related-card-bg);color:var(--text);font-size:0.9rem;}.post-history-related-card-body.svelte-1g9bqtt {display:grid;grid-template-columns:minmax(0, 1fr);min-width:0;gap:2px;padding:2px 10px 0 8px;}.post-history-related-card .post-preview-footer {margin-inline:-8px -10px;}.post-history-related-author.svelte-1g9bqtt {display:flex;align-items:center;min-width:0;gap:8px;}.post-history-related-zap-header.svelte-1g9bqtt {flex-wrap:wrap;gap:4px 8px;color:var(--btn-post-preview-action);}.post-history-related-zap-sender.svelte-1g9bqtt {display:inline-flex;flex:0 1 auto;align-items:center;gap:8px;max-width:100%;min-width:0;color:var(--text);}.post-history-related-avatar {display:block;width:24px;height:24px;flex:0 0 auto;border-radius:50%;overflow:hidden;}.post-history-related-avatar-image {width:100%;height:100%;object-fit:cover;}.post-history-related-author-name.svelte-1g9bqtt {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.post-history-related-card .post-history-related-content {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}"
};
function Qi(e, n) {
	t(n, !0), d(e, Zi);
	let r = F(n, "profile", 3, null), i = F(n, "media", 3, void 0), a = F(n, "model", 3, void 0), c = F(n, "loadSensitiveBody", 3, void 0), f = F(n, "emojiLoadStateByUrl", 19, () => ({})), p = F(n, "emojiImageMetaByUrl", 19, () => ({})), m = F(n, "scrollRoot", 3, null), h = F(n, "isTextCollapsed", 3, !1), v = F(n, "previewCollapseAction", 3, void 0), y = F(n, "previewCollapseEventId", 3, void 0), b = F(n, "previewContentId", 3, void 0), x = F(n, "textOverlay", 3, void 0), w = F(n, "afterContent", 3, void 0), E = F(n, "onImageOpen", 3, void 0), D = F(n, "topActions", 3, void 0), j = F(n, "footerLeftExtras", 3, void 0), M = F(n, "footerActions", 3, void 0), P = F(n, "footerDetails", 3, void 0), ee = F(n, "footerMenu", 3, void 0), I = z(() => st(n.event.kind)), L = z(() => T(I) ? ut(n.event) : null), R = z(() => T(L) && T(L).senderPubkey !== n.event.pubkey ? xe(n.event.pubkey) : null), V = z(() => !T(L) || r() && (!T(R) || r().npub !== T(R)) ? r() : ft.getReactiveEntry(T(L).senderPubkey)?.profile ?? null), H = z(() => T(L) ? ft.getReactiveEntry(T(L).recipientPubkey)?.profile ?? null : null), U = z(() => T(L) ? Se(T(H), T(L).recipientPubkey) : ""), te = z(() => T(L) ? Wi.status(n.event) : "unknown"), W = z(() => T(L) ? T(L).senderPubkey : n.event.pubkey), G = z(() => Se(T(V), T(W))), ne = z(() => a() ?? (T(I) ? Ri(n.event) : Xn({
		kind: n.event.kind,
		eventId: n.event.id,
		sourceContent: n.event.content,
		tags: n.event.tags,
		media: i()
	}))), K = z(() => yn(n.event.created_at * 1e3));
	var q = Xi(), J = N(q);
	o(J, () => D() ?? u);
	var re = S(J, 2);
	{
		let e = (e) => {
			var t = Ki(), n = A(t);
			{
				let e = z(() => T(V)?.displayName), t = z(() => T(V)?.name), r = z(() => T(V)?.picture);
				tt(n, {
					get pubkeyHex() {
						return T(W);
					},
					get displayName() {
						return T(e);
					},
					get name() {
						return T(t);
					},
					get src() {
						return T(r);
					},
					get alt() {
						return T(G);
					},
					get fallbackAriaLabel() {
						return T(G);
					},
					rootClassName: "post-history-related-avatar",
					imageClassName: "post-history-related-avatar-image"
				});
			}
			var r = S(n, 2), i = C(r, !0);
			k(() => {
				B(r, "title", T(L) ? T(G) : void 0), g(i, T(G));
			}), l(e, t);
		};
		var ie = N(re), ae = (e) => {
			Oi(e, { kind: "invalid" });
		}, oe = (t) => {
			var r = Yi(), i = A(r), a = (t) => {
				var r = qi(), i = N(r), a = N(i);
				e(a), s(i), wi(S(i, 2), {
					get amountMsat() {
						return T(L).amountMsat;
					},
					get recipientName() {
						return T(U);
					},
					get signerStatus() {
						return T(te);
					}
				}), s(r), k(() => {
					B(r, "data-zap-receipt-id", n.event.id), B(r, "data-zap-signer", T(te));
				}), l(t, r);
			}, o = (t) => {
				var n = Ji(), r = N(n);
				e(r), s(n), l(t, n);
			};
			_(i, (e) => {
				T(L) ? e(a) : e(o, -1);
			});
			var u = S(i, 2);
			yi(u, {
				get model() {
					return T(ne);
				},
				get loadSensitiveBody() {
					return c();
				},
				get contentWarningEventId() {
					return n.event.id;
				},
				density: "compact",
				contentClass: "post-history-related-content",
				get emojiLoadStateByUrl() {
					return f();
				},
				get emojiImageMetaByUrl() {
					return p();
				},
				get scrollRoot() {
					return m();
				},
				get onImageOpen() {
					return E();
				},
				get isTextCollapsed() {
					return h();
				},
				get previewCollapseAction() {
					return v();
				},
				get previewCollapseEventId() {
					return y();
				},
				get previewContentId() {
					return b();
				},
				get textOverlay() {
					return x();
				},
				get afterContentAndMedia() {
					return w();
				}
			});
			var d = S(u, 2), g = (e) => {
				Oi(e, { kind: "profileZap" });
			};
			_(d, (e) => {
				T(L) && !T(L).targetEventId && e(g);
			}), l(t, r);
		};
		_(ie, (e) => {
			T(I) && !T(L) ? e(ae) : e(oe, -1);
		});
		var se = S(ie, 2);
		Vi(se, {
			get formattedDate() {
				return T(K);
			},
			density: "compact",
			get leftExtras() {
				return j();
			},
			get actions() {
				return M();
			},
			get trailing() {
				return ee();
			}
		});
		var Y = S(se, 2);
		o(Y, () => P() ?? u), s(re);
	}
	s(q), l(e, q), O();
}
var $i = c("<article class=\"post-history-quote-status-card svelte-1rnem6w\"><div class=\"post-history-quote-status-body svelte-1rnem6w\"><p> </p> <!></div></article>"), ea = {
	hash: "svelte-1rnem6w",
	code: ".post-history-quote-status-card.svelte-1rnem6w {display:grid;border-inline-start:2px solid\n            color-mix(in srgb, var(--theme), transparent 45%);background:color-mix(in srgb, var(--dialog-bg), var(--border-hr) 24%);color:var(--text);font-size:0.9rem;}.post-history-quote-status-body.svelte-1rnem6w {display:grid;gap:8px;padding:2px 10px 10px;}.post-history-quote-status-message.svelte-1rnem6w {margin:0;color:var(--text-muted);line-height:1.45;}.post-history-quote-status-error.svelte-1rnem6w {color:var(--danger);}.post-history-quote-retry-button {justify-self:start;}"
};
function ta(e, r) {
	t(r, !0), d(e, ea);
	let i = () => ee(fe, "$_", o), [o, c] = j(), u = F(r, "model", 3, void 0), f = F(r, "loadSensitiveBody", 3, void 0), p = F(r, "emojiLoadStateByUrl", 19, () => ({})), m = F(r, "emojiImageMetaByUrl", 19, () => ({})), h = F(r, "scrollRoot", 3, null), v = F(r, "onImageOpen", 3, void 0), b = F(r, "onRetry", 3, void 0), x = F(r, "footerActions", 3, void 0), w = F(r, "footerDetails", 3, void 0), T = F(r, "footerMenu", 3, void 0), E = F(r, "afterContent", 3, void 0);
	function D() {
		switch (r.preview.status) {
			case "deleted": return i()("postHistory.quoteDeleted");
			case "not-found": return i()("postHistory.quoteNotFound");
			case "error": return i()("postHistory.quoteFetchFailed");
			default: return i()("postHistory.quoteLoading");
		}
	}
	var M = P(), I = A(M), L = (e) => {
		Qi(e, {
			get event() {
				return r.preview.event;
			},
			get profile() {
				return r.preview.profile;
			},
			get model() {
				return u();
			},
			get loadSensitiveBody() {
				return f();
			},
			get emojiLoadStateByUrl() {
				return p();
			},
			get emojiImageMetaByUrl() {
				return m();
			},
			get scrollRoot() {
				return h();
			},
			get onImageOpen() {
				return v();
			},
			get footerActions() {
				return x();
			},
			get footerDetails() {
				return w();
			},
			get footerMenu() {
				return T();
			},
			get afterContent() {
				return E();
			}
		});
	}, R = (e) => {
		var t = $i(), o = N(t), c = N(o);
		let u;
		var d = C(c, !0), f = S(c, 2), p = (e) => {
			Ze(e, {
				type: "button",
				className: "post-history-quote-retry-button",
				onClick: () => b()?.(r.preview.eventId),
				children: (e, t) => {
					a();
					var n = y();
					k((e) => g(n, e), [() => i()("postHistory.contextRetry")]), l(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		_(f, (e) => {
			r.preview.status === "error" && e(p);
		}), s(o), s(t), k((e) => {
			u = n(c, 1, "post-history-quote-status-message svelte-1rnem6w", null, u, { "post-history-quote-status-error": r.preview.status === "error" }), g(d, e);
		}, [() => D()]), l(e, t);
	};
	_(I, (e) => {
		r.preview.status === "resolved" ? e(L) : e(R, -1);
	}), l(e, M), O(), c();
}
var na = 4e3, ra = 8;
function ia(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!n.event?.id || !n.event.pubkey) continue;
		let e = t.get(n.event.pubkey) ?? /* @__PURE__ */ new Set();
		e.add(n.event.id), t.set(n.event.pubkey, e);
	}
	return new Map(Array.from(t.entries()).map(([e, t]) => [e, Array.from(t)]));
}
function aa(e) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : e.event.created_at - t.event.created_at);
}
var oa = new class {
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.console = e.console ?? (typeof console < "u" ? console : {
			log: () => void 0,
			warn: () => void 0,
			error: () => void 0
		}), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now;
	}
	fetchDeletionRequests(e, t) {
		let n = ia(t.targets), r = this.resolveRelayUrls(t), i = /* @__PURE__ */ new Map(), a = t.requireRelayEose ? `related-deletion-${Date.now()}-${Math.random().toString(36).slice(2)}` : void 0, o, s = !1, c, l, u = () => {
			c?.unsubscribe?.(), c = void 0;
		}, d = (e) => ({
			status: e,
			events: aa(i),
			fetchedAt: this.now(),
			relayUrls: r
		}), f = (e) => (t) => {
			s || (s = !0, u(), e(d(t)));
		};
		return {
			promise: new Promise((u) => {
				let d = f(u);
				if (l = d, n.size === 0) d("success");
				else try {
					let l = Be(a);
					if (c = Ve(e, l, { on: r.length > 0 ? { relays: r } : { defaultReadRelays: !0 } }, {
						operation: t.operation,
						deadlineAt: t.deadlineAt,
						quorum: !1,
						timeoutMs: t.timeoutMs ?? na,
						source: (t, n) => we(e, t, n),
						setTimeoutFn: this.setTimeoutFn,
						clearTimeoutFn: this.clearTimeoutFn,
						onEnd: (e) => {
							o = e;
						}
					}).subscribe({
						next: (e) => {
							this.handlePacket(i, e);
						},
						complete: () => d(o?.complete ? "success" : "timeout"),
						error: (e) => {
							this.console.error("post_history_deletion_fetch_error", e), d("error");
						}
					}), s) {
						c?.unsubscribe?.();
						return;
					}
					for (let [e, t] of n.entries()) l.emit({
						kinds: [5],
						authors: [e],
						"#e": t
					});
					if (l.over(), s) return;
				} catch (e) {
					this.console.error("post_history_deletion_fetch_request_error", e), d("error");
				}
			}),
			cancel: () => {
				l?.("cancelled");
			}
		};
	}
	handlePacket(e, t) {
		let n = t.event;
		if (!n?.id || n.kind !== 5) return;
		let r = K.sanitizeExternalRelayUrls(typeof t.from == "string" ? [t.from] : [], { limit: 1 })[0], i = e.get(n.id);
		i ? ie(i.event, n) ? r && i.relayUrls.add(r) : this.console.warn("post_history_deletion_fetch_packet_conflict", n.id) : e.set(n.id, {
			event: n,
			relayUrls: new Set(r ? [r] : [])
		});
	}
	resolveRelayUrls(e) {
		let t = e.targets.flatMap((e) => e.relayUrls ?? []), n = Ie([...t, ...e.relayHints ?? []], ra);
		if (n) return n;
		let r = e.relayConfig ? [...K.extractReadRelays(e.relayConfig), ...K.extractWriteRelays(e.relayConfig)] : [], i = K.sanitizeExternalRelayUrls([
			...t,
			...e.relayHints ?? [],
			...r
		], { limit: ra });
		return i.length > 0 ? i : K.sanitizeExternalRelayUrls(ne, { limit: ra });
	}
}(), sa = 5, ca = .5, la = 2.5;
function ua(e, t) {
	return `${e}:${t}`;
}
function da(e) {
	return e < 0 ? Math.max(0, sa + e) : e;
}
function fa(e) {
	return Math.min(da(e) * ca, la);
}
function pa() {
	return {
		loadedParent: !1,
		visibleParent: !1,
		loadingParent: !1,
		parentError: null,
		parentMissing: !1,
		parentDeleted: !1,
		showParentLoadingIndicator: !1,
		revalidatingParent: !1,
		loadedChildren: !1,
		visibleChildren: !1,
		loadingChildren: !1,
		revalidatingChildren: !1,
		childrenError: null,
		lastFetchedParentAt: null,
		lastFetchedChildrenAt: null
	};
}
function ma(e) {
	return q(e.rawEvent, e) ? oe(e.rawEvent) : {
		id: e.eventId,
		pubkey: e.pubkeyHex,
		kind: e.kind,
		content: e.content,
		tags: e.tags.map((e) => [...e]),
		created_at: e.createdAt,
		sig: ""
	};
}
function ha(e) {
	let t = {
		id: e.eventId,
		pubkey: e.authorPubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags.map((e) => [...e]),
		created_at: e.createdAt,
		sig: ""
	};
	return ae(e.rawEvent) && e.rawEvent.id === t.id && e.rawEvent.pubkey === t.pubkey && e.rawEvent.kind === t.kind && e.rawEvent.content === t.content && e.rawEvent.created_at === t.created_at && JSON.stringify(e.rawEvent.tags) === JSON.stringify(t.tags) ? oe(e.rawEvent) : t;
}
function ga(e) {
	let t = se(e.event);
	return {
		eventId: e.event.id,
		event: oe(e.event),
		authorPubkey: e.event.pubkey,
		rootEventId: t.rootId,
		parentEventId: t.parentId,
		profile: e.profile ?? null,
		relayUrls: [...e.relayUrls ?? []],
		sources: [...e.sources]
	};
}
function _a(e, t) {
	if (!e) return t;
	let n = Array.from(/* @__PURE__ */ new Set([...e.relayUrls, ...t.relayUrls])).sort((e, t) => e.localeCompare(t)), r = Array.from(/* @__PURE__ */ new Set([...e.sources, ...t.sources]));
	return {
		...e,
		event: t.event,
		authorPubkey: t.authorPubkey,
		rootEventId: t.rootEventId,
		parentEventId: t.parentEventId,
		profile: t.profile ?? e.profile,
		relayUrls: n,
		sources: r
	};
}
function va(e, t) {
	return [...e].sort((e, n) => {
		let r = t[e]?.event, i = t[n]?.event;
		return !r || !i ? e.localeCompare(n) : r.created_at === i.created_at ? r.id.localeCompare(i.id) : r.created_at - i.created_at;
	});
}
function ya(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), a = 0;
	async function o(e, i) {
		r.add(e);
		let o = a;
		for (; o === a && t() && i.length;) {
			let e = i.shift();
			try {
				let n = await e.run();
				e.finish(o === a && t() ? n : null);
			} catch (t) {
				e.fail(t);
			}
		}
		if (o === a) {
			for (let e of i) e.finish(null);
			n.delete(e), r.delete(e);
		}
	}
	function s(e, a, s = "") {
		if (!t()) return Promise.resolve(null);
		let c = JSON.stringify([e, s]), l = i.get(c);
		if (l) return l.task;
		let u = new Promise((t, i) => {
			let s = n.get(e.targetEventId) ?? [];
			s.push({
				scope: e.scopeKey,
				run: a,
				finish: t,
				fail: i
			}), n.set(e.targetEventId, s), r.has(e.targetEventId) || o(e.targetEventId, s);
		});
		i.set(c, {
			scope: e.scopeKey,
			task: u
		});
		let d = () => {
			i.get(c)?.task === u && i.delete(c);
		};
		return u.then(d, d), u;
	}
	let c = (t, n) => s(t, () => e.ensureTarget(t, n), JSON.stringify(n));
	return {
		...e,
		ensureTarget: c,
		ensureTargets: (e, t) => Promise.all(e.map((e) => c(e, t))),
		retryTarget: (t, n) => s(t, () => e.retryTarget(t, n), `retry:${JSON.stringify(n)}`),
		prepareRepostTarget: (t, n) => s(t, () => e.prepareRepostTarget(t, n), "prepare"),
		invalidateScope(t) {
			for (let [e, n] of i) n.scope === t && i.delete(e);
			for (let e of n.values()) for (let n = e.length - 1; n >= 0; n--) {
				let r = e[n];
				r.scope === t && (e.splice(n, 1), r.finish(null));
			}
			e.invalidateScope(t);
		},
		reset() {
			a++;
			for (let e of n.values()) for (let t of e) t.finish(null);
			n.clear(), r.clear(), i.clear(), e.reset();
		}
	};
}
function ba() {
	let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
	function n() {
		for (let r of e) {
			if (t.size >= 4) break;
			e.delete(r), t.add(r), r.start().finally(() => {
				t.delete(r) && n();
			});
		}
	}
	return {
		run(t, r) {
			return new Promise((i, a) => {
				e.add({
					id: t,
					async start() {
						try {
							i(await r());
						} catch (e) {
							a(e);
						}
					},
					cancel: () => i(null)
				}), n();
			});
		},
		cancel(t) {
			for (let n of e) n.id === t && (e.delete(n), n.cancel());
		},
		reset() {
			for (let t of e) t.cancel();
			e.clear(), t.clear();
		}
	};
}
var xa = 8;
function Sa(e) {
	return K.sanitizeExternalRelayUrls(e, { limit: xa });
}
function Ca(e, t) {
	return {
		id: e,
		pubkey: t,
		kind: 1,
		content: "",
		tags: [],
		created_at: 0,
		sig: ""
	};
}
function wa(e) {
	return {
		targetEventId: e.targetEventId,
		status: "loading",
		event: null,
		profile: null,
		authorPubkey: e.authorHint ?? null,
		relayHints: Sa(e.relayHints ?? []),
		errorCode: null,
		updatedAt: null
	};
}
function Ta({ getShow: e, getRxNostr: t, getRelayConfig: n, postHistoryRepositoryImpl: r = Pe, contextFetchService: i = We, deletionRequestsRepositoryImpl: a = Ue, deletionFetchService: o = oa, profileSyncCoordinator: s = void 0, loadRepostTarget: c = void 0, requireFullVerification: l = !1, notificationPreviews: u = !1, getOwner: d = () => void 0, eventRepositoryImpl: f = r === Pe ? new je(Ce) : void 0 }) {
	let p = l || u, m = s ?? tn({
		getShow: e,
		getRxNostr: t
	}), h = !s, g = new ue(), _ = new ue(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new WeakSet(), O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = u ? {
		local: ba(),
		fetch: ba(),
		deletion: ba()
	} : null, j = /* @__PURE__ */ new Map(), M = 0;
	function N(e) {
		_.set(e, (_.get(e) ?? 0) + 1);
	}
	function P(e) {
		let t = b.get(e);
		if (t) for (let e of t) N(e);
	}
	function F(e, t) {
		return e ? ct(e) : t;
	}
	function ee(e, t, n) {
		if (t === n) return;
		let r = t ? x.get(t) : void 0;
		if (r?.delete(e), t && r?.size === 0 && x.delete(t), !n) return;
		let i = x.get(n);
		i ? i.add(e) : x.set(n, /* @__PURE__ */ new Set([e]));
	}
	function I(e, t) {
		let n = g.get(e), r = t(n);
		return n && n.status === r.status && n.event === r.event && n.profile === r.profile && n.authorPubkey === r.authorPubkey && n.errorCode === r.errorCode && n.updatedAt === r.updatedAt && De(n.relayHints, r.relayHints) ? n : (ee(e, n ? F(n.event, n.authorPubkey) : null, F(r.event, r.authorPubkey)), g.set(e, r), P(e), r);
	}
	function L(e, t) {
		return I(e, (n) => {
			let r = n ?? wa({
				targetEventId: e,
				relationKind: "related-target",
				scopeKey: ""
			}), i = t.authorPubkey === void 0 ? r.authorPubkey : t.authorPubkey, a = t.event === void 0 ? r.event : t.event, o = F(r.event, r.authorPubkey), s = F(a, i), c = s !== null && s === o ? r.profile : null;
			return {
				targetEventId: e,
				status: t.status ?? r.status,
				event: a,
				profile: t.profile === void 0 ? c : t.profile,
				authorPubkey: i,
				relayHints: t.relayHints ? Sa(t.relayHints) : r.relayHints,
				errorCode: t.errorCode === void 0 ? r.errorCode : t.errorCode,
				updatedAt: t.updatedAt === void 0 ? r.updatedAt : t.updatedAt
			};
		});
	}
	function R(e) {
		let t = g.get(e.targetEventId), n = Sa([...t?.relayHints ?? [], ...e.relayHints ?? []]), r = t?.authorPubkey ?? e.authorHint ?? null, i = !t || t.authorPubkey !== r || !De(t.relayHints, n);
		return L(e.targetEventId, {
			authorPubkey: r,
			relayHints: n
		}), i;
	}
	function z(e) {
		let t = y.get(e.scopeKey) ?? /* @__PURE__ */ new Set();
		t.add(e.targetEventId), y.set(e.scopeKey, t);
		let n = b.get(e.targetEventId) ?? /* @__PURE__ */ new Set();
		n.add(e.scopeKey), b.set(e.targetEventId, n), v.has(e.scopeKey) || v.set(e.scopeKey, 0), _.has(e.scopeKey) || _.set(e.scopeKey, 0);
	}
	async function B(e, t) {
		return (await a.getDeletedTargets([{
			targetAuthorPubkey: e,
			targetEventId: t
		}])).get(e)?.has(t) ?? !1;
	}
	function V(e, t) {
		let n = Ee(e, {
			eventId: t.targetEventId,
			authorHint: p ? null : t.authorHint ?? null,
			authorHints: p ? void 0 : t.authorHints,
			targetKindHint: p ? void 0 : t.targetKindHint,
			relayHints: []
		});
		return !n || !p && t.excludedKinds?.includes(e.kind) ? !1 : (X(e, n.event), !0);
	}
	async function H(e, t) {
		if (!f?.getMany || !e.length || !t()) return;
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = t.targetEventId;
			if (g.get(e)?.status === "deleted") continue;
			let r = n.get(e);
			r ? r.push(t) : n.set(e, [t]);
		}
		if (!n.size) return;
		let r = new Map([...n.keys()].map((e) => [e, g.get(e)])), i = (await f.getMany([...n.keys()])).filter((e) => n.get(e.id)?.some((t) => V(e.rawEvent, t)));
		if (!i.length || !t()) return;
		let o = await a.getDeletedTargets(i.map((e) => ({
			targetAuthorPubkey: e.rawEvent.pubkey,
			targetEventId: e.id
		})));
		if (t()) return () => {
			if (t()) for (let e of i) {
				if (g.get(e.id) !== r.get(e.id)) continue;
				let t = e.rawEvent, n = e.deletedAt !== void 0 || o.get(t.pubkey)?.has(e.id);
				(n || r.get(e.id)?.status !== "resolved") && (n || D.add(t), L(e.id, {
					status: n ? "deleted" : "resolved",
					event: n ? null : t,
					authorPubkey: t.pubkey,
					relayHints: Sa([...e.relayUrls, ...r.get(e.id)?.relayHints ?? []]),
					errorCode: null,
					updatedAt: Date.now()
				}));
			}
		};
	}
	function U(e, t) {
		if (e && t) for (let n of x.get(e) ?? []) L(n, { profile: t });
	}
	function te(e, t) {
		U(e, m.ensureProfile(e, t));
	}
	function W(e, t) {
		if (st(e.kind)) {
			let n = ut(e);
			if (!n) return;
			let r = Sa([...t, ...n.relayHints]);
			te(n.senderPubkey, r), m.ensureProfile(n.recipientPubkey, r);
		} else te(e.pubkey, t);
	}
	m.subscribe((t, n) => {
		e() && U(t, n);
	});
	async function G(r, i, s = {}) {
		if (!r.pubkey || !r.id) return !1;
		let c = b.get(r.id), l = t(), u = d(), f = Ge(n()), p = () => e() && t() === l && d() === u && Ge(n()) === f && c === b.get(r.id) && !!c?.size, m = await B(r.pubkey, r.id);
		if (!p()) return !1;
		if (m) return L(r.id, {
			status: "deleted",
			event: null,
			authorPubkey: r.pubkey,
			relayHints: i,
			errorCode: null,
			updatedAt: Date.now()
		}), !0;
		let h = t();
		if (!h) return !1;
		let g = `${r.pubkey}:${r.id}`, _ = w.get(g) ?? Promise.resolve().then(async () => {
			try {
				if (!p()) return !1;
				let e = Oe(Ce, r.pubkey), t = o.fetchDeletionRequests(h, {
					targets: [{
						event: r,
						relayUrls: i
					}],
					relayHints: i,
					relayConfig: n()
				});
				T.set(g, t);
				let s = await t.promise;
				if (!p()) return !1;
				if (s.events.length > 0) {
					if (await a.upsertValidDeletionRequests({
						targetEvents: [r],
						deletionEvents: s.events,
						fetchedAt: s.fetchedAt
					}), !p()) return !1;
					He.archiveAdoptedAuthored([{ event: r }], {
						ownerPubkeyHex: r.pubkey,
						expectedRevision: await e,
						isActive: p
					});
				}
				let c = await B(r.pubkey, r.id);
				return p() ? (c && L(r.id, {
					status: "deleted",
					event: null,
					authorPubkey: r.pubkey,
					relayHints: i,
					errorCode: null,
					updatedAt: Date.now()
				}), c) : !1;
			} catch {
				return !1;
			} finally {
				w.get(g) === _ && (T.delete(g), w.delete(g));
			}
		});
		return w.set(g, _), !s.background && await _;
	}
	function ne(e, n) {
		let r = b.get(e.id);
		if (!A || !r?.size || !t() || j.has(e.id)) return;
		let i = { completed: !1 };
		j.set(e.id, i), A.deletion.run(e.id, () => G(e, n)).then(() => {
			i.completed = !0;
		}, () => {
			j.get(e.id) === i && j.delete(e.id);
		});
	}
	async function K(e, t, n, r) {
		if (!n()) return null;
		let i = await B(e.pubkey, e.id);
		if (!n() || !i && r && (await r(), !n() || (i = await B(e.pubkey, e.id), !n()))) return null;
		let a = L(e.id, {
			status: i ? "deleted" : "resolved",
			event: i ? null : e,
			authorPubkey: e.pubkey,
			relayHints: t,
			errorCode: null,
			updatedAt: Date.now()
		});
		return i || (W(e, t), ne(e, t)), a;
	}
	function q(e, t) {
		return E.get(e) === t;
	}
	async function J(a, o = {}, s) {
		z(a);
		let l = g.get(a.targetEventId), u = R(a), m = g.get(a.targetEventId) ?? wa(a), h = s ? null : A, _ = !!o.background && l?.status === "resolved";
		if (p && l?.status === "resolved") {
			if (!l.event || !ce(l.event, a.targetEventId)) o = {
				...o,
				force: !0
			};
			else if (de(l, a)?.status === "error") return l;
		}
		if ((a.relationKind === "repost" || p) && l?.status === "resolved") {
			let t = l.event ? ce(l.event, a.targetEventId) : null;
			if (t?.id === a.targetEventId && (p || !a.excludedKinds?.includes(t.kind))) {
				let n = v.get(a.scopeKey), r = b.get(t.id), i = () => e() && n === v.get(a.scopeKey) && r === b.get(t.id) && r?.has(a.scopeKey), o = () => i() ? B(t.pubkey, t.id) : Promise.resolve(!1), s = await (h ? h.local.run(t.id, o) : o());
				if (!i()) return null;
				if (s) return L(t.id, {
					status: "deleted",
					event: null,
					authorPubkey: t.pubkey,
					errorCode: null,
					updatedAt: Date.now()
				});
			}
		}
		if (!o.force && l && (!o.requireRelayHint || l.relayHints.length > 0)) {
			if (l.status === "resolved" || l.status === "deleted") {
				if (a.relationKind === "repost" && l.status === "resolved" && !Ae(l.event, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				})) return await J(a, {
					...o,
					force: !0
				}, s);
				if (l.status === "resolved") {
					let n = g.get(a.targetEventId)?.relayHints ?? l.relayHints;
					l.event ? W(l.event, n) : l.authorPubkey && te(l.authorPubkey, n);
					let r = l.event, i = !!r && D.has(r);
					if (r && !s) {
						let e = g.get(a.targetEventId)?.relayHints ?? l.relayHints;
						h ? ne(r, e) : (a.relationKind === "repost" || i) && G(r, e, { background: !0 });
					}
					if (i && a.sourceEventId && f) {
						let n = v.get(a.scopeKey), i = d(), o = t();
						f.link(a.sourceEventId, r.id, () => e() && i === d() && o === t() && n === v.get(a.scopeKey)).catch(() => void 0);
					}
				}
				return g.get(a.targetEventId) ?? l;
			}
			if (l.status === "loading" && !s && S.has(a.targetEventId)) return await S.get(a.targetEventId) ?? g.get(a.targetEventId) ?? l;
			if (!u && !s && (l.status === "not-found" || l.status === "error")) return g.get(a.targetEventId) ?? l;
		}
		if (!o.force && !s && S.has(a.targetEventId)) return await S.get(a.targetEventId) ?? g.get(a.targetEventId) ?? m;
		o.force && (h && j.get(a.targetEventId)?.completed && j.delete(a.targetEventId), C.get(a.targetEventId)?.cancel(), C.delete(a.targetEventId), S.delete(a.targetEventId));
		let y = ++M;
		E.set(a.targetEventId, y);
		let x = d(), w = t(), T = Ge(n()), O = () => e() && q(a.targetEventId, y) && d() === x && t() === w && Ge(n()) === T;
		async function k() {
			if (!O()) return null;
			let e = await f?.get(a.targetEventId);
			if (!O()) return null;
			if (e && (!o.requireRelayHint || e.relayUrls.length) && V(e.rawEvent, a)) {
				let t = Sa([...e.relayUrls, ...m.relayHints]);
				if (e.deletedAt !== void 0) return L(a.targetEventId, {
					status: "deleted",
					event: null,
					relayHints: t,
					updatedAt: Date.now()
				});
				if (a.sourceEventId && await f.link(a.sourceEventId, e.id, O), !O()) return null;
				if (h) return K(e.rawEvent, t, O);
				let n = L(a.targetEventId, {
					status: "resolved",
					event: e.rawEvent,
					authorPubkey: e.rawEvent.pubkey,
					relayHints: t,
					errorCode: null,
					updatedAt: Date.now()
				});
				return W(e.rawEvent, t), s || G(e.rawEvent, t, { background: !0 }), n;
			}
			let t = s ? {
				event: s.target,
				relayHints: m.relayHints
			} : a.relationKind === "repost" ? await c?.(a) : null;
			if (!O()) return null;
			let n = t && Ae(t.event, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: a.relayHints ?? []
			});
			if (n && (!o.requireRelayHint || t.relayHints.length > 0)) {
				let e = Sa([...t.relayHints, ...m.relayHints]);
				if (h) return K(n.event, e, O);
				let r = L(a.targetEventId, {
					status: "resolved",
					event: n.event,
					authorPubkey: n.event.pubkey,
					relayHints: e,
					errorCode: null,
					updatedAt: Date.now()
				});
				return W(n.event, e), s || G(n.event, e, { background: !0 }), r;
			}
			let i = await r.getByEventId(a.targetEventId);
			if (!O()) return g.get(a.targetEventId) ?? null;
			let l = p && i ? Ee(i.rawEvent, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: []
			}) : null;
			if (i && (!p || l) && (!o.requireRelayHint || [
				...i.relayHints,
				...i.acceptedRelays,
				...i.fetchedRelays ?? []
			].length > 0) && (a.relationKind !== "repost" || Ae(i.rawEvent, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: []
			}))) {
				let e = Sa([
					...m.relayHints,
					...i.relayHints,
					...i.acceptedRelays,
					...i.fetchedRelays ?? []
				]);
				if (typeof i.deletedAt == "number") return L(a.targetEventId, {
					status: "deleted",
					event: null,
					authorPubkey: l?.event.pubkey ?? i.pubkeyHex,
					relayHints: e,
					errorCode: null,
					updatedAt: Date.now()
				});
				let t = l?.event ?? (a.relationKind === "repost" ? Ae(i.rawEvent).event : ma(i));
				l && X(t, l.event);
				let n = t, r = e;
				if (h) return K(n, r, O);
				let o = L(a.targetEventId, {
					status: "resolved",
					event: n,
					authorPubkey: n.pubkey,
					relayHints: r,
					errorCode: null,
					updatedAt: Date.now()
				});
				return W(n, r), s || G(n, r, { background: !0 }), g.get(a.targetEventId) ?? o;
			}
			return null;
		}
		let N = (async () => {
			try {
				_ || L(a.targetEventId, {
					status: "loading",
					errorCode: null
				});
				let r = await (h ? h.local.run(a.targetEventId, k) : k());
				if (r || !O()) return r;
				if (!p && a.authorHint && a.relationKind !== "repost") {
					let e = await G(Ca(a.targetEventId, a.authorHint), m.relayHints);
					if (!O() || e) return g.get(a.targetEventId) ?? null;
				}
				let o = t();
				if (!o || !e()) return _ ? g.get(a.targetEventId) ?? m : L(a.targetEventId, {
					status: "error",
					event: null,
					authorPubkey: m.authorPubkey,
					relayHints: m.relayHints,
					errorCode: "nostr_not_ready",
					updatedAt: Date.now()
				});
				let c = async () => {
					if (!O()) return null;
					let e = (s ? C.get(a.targetEventId) : void 0) ?? i.fetchEventById(o, {
						eventId: a.targetEventId,
						authorHint: a.authorHint,
						relayHints: m.relayHints,
						relayConfig: n()
					});
					return C.set(a.targetEventId, e), e.promise;
				}, l = await (h ? h.fetch.run(a.targetEventId, c) : c());
				if (!O() || !l) return g.get(a.targetEventId) ?? null;
				if (C.delete(a.targetEventId), !l.event) {
					if (!p && a.authorHint && a.relationKind !== "repost") {
						let e = await G(Ca(a.targetEventId, a.authorHint), m.relayHints);
						if (!O() || e) return g.get(a.targetEventId) ?? null;
					}
					return _ ? g.get(a.targetEventId) ?? m : L(a.targetEventId, {
						status: "not-found",
						event: null,
						authorPubkey: m.authorPubkey,
						relayHints: m.relayHints,
						errorCode: null,
						updatedAt: Date.now()
					});
				}
				let u = Sa([...l.relayUrl ? [l.relayUrl] : [], ...m.relayHints]), d = p ? Ee(l.event, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				}) : null;
				if (p && !d) return L(a.targetEventId, {
					status: "error",
					event: null,
					errorCode: "invalid_event",
					updatedAt: Date.now()
				});
				let v = d?.event ?? l.event;
				if (d && X(v, d.event), !p && a.excludedKinds?.includes(v.kind)) return L(a.targetEventId, {
					status: "error",
					event: null,
					errorCode: "invalid_event",
					updatedAt: Date.now()
				});
				if (a.relationKind === "repost" && !Ae(v, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				})) throw Error("invalid_repost_target");
				let y = u;
				if (h) {
					let e = f ? () => f.save(v, y, O, a.sourceEventId) : void 0;
					return await h.local.run(a.targetEventId, () => K(v, y, O, e));
				}
				let b = !s && await G(v, y, { background: a.relationKind === "repost" });
				if (!O()) return g.get(a.targetEventId) ?? null;
				if (b) return v.id !== a.targetEventId && L(a.targetEventId, {
					status: "deleted",
					event: null,
					authorPubkey: v.pubkey,
					relayHints: y,
					errorCode: null,
					updatedAt: Date.now()
				}), g.get(a.targetEventId) ?? null;
				if (f) {
					let e = d ?? Ee(v, {
						eventId: a.targetEventId,
						authorHint: p ? null : a.authorHint ?? null,
						authorHints: p ? void 0 : a.authorHints,
						targetKindHint: p ? void 0 : a.targetKindHint,
						relayHints: []
					});
					if (!e && p) throw Error("invalid_related_event");
					if (e && await f.save(e.event, y, O, a.sourceEventId), !O()) return null;
				}
				let x = L(a.targetEventId, {
					status: "resolved",
					event: v,
					authorPubkey: v.pubkey,
					relayHints: y,
					errorCode: null,
					updatedAt: Date.now()
				});
				return W(v, y), g.get(a.targetEventId) ?? x;
			} catch {
				return O() ? _ ? g.get(a.targetEventId) ?? m : L(a.targetEventId, {
					status: "error",
					event: null,
					authorPubkey: m.authorPubkey,
					relayHints: m.relayHints,
					errorCode: "fetch_failed",
					updatedAt: Date.now()
				}) : g.get(a.targetEventId) ?? null;
			} finally {
				q(a.targetEventId, y) && (C.delete(a.targetEventId), S.delete(a.targetEventId));
			}
		})();
		return S.set(a.targetEventId, N), await N;
	}
	async function ae(e, t = {}) {
		return de(await J(e, t), e);
	}
	async function oe(n, r) {
		let i = Ae(r, {
			eventId: n.targetEventId,
			authorHint: n.authorHint ?? null,
			relayHints: n.relayHints ?? []
		});
		if (n.relationKind !== "repost" || !i || !Me(i.event.kind) || !e() || !t()) return null;
		z(n);
		let a = b.get(n.targetEventId), o = v.get(n.scopeKey), s = t(), c = () => e() && t() === s && a === b.get(n.targetEventId) && a?.has(n.scopeKey) && o === v.get(n.scopeKey), l = await J(n, { requireRelayHint: !0 }, { target: i.event });
		if (!c() || l?.status !== "resolved" || !Ae(l.event, {
			eventId: i.event.id,
			authorHint: i.event.pubkey,
			relayHints: []
		})) return null;
		let u = await B(i.event.pubkey, i.event.id);
		return c() ? u ? L(i.event.id, {
			status: "deleted",
			event: null,
			authorPubkey: i.event.pubkey,
			errorCode: null,
			updatedAt: Date.now()
		}) : l : null;
	}
	async function se(e, t = {}) {
		return await Promise.all(e.map((e) => ae(e, t)));
	}
	async function Y(e, t = {}) {
		return await ae(e, {
			...t,
			force: !0
		});
	}
	function X(e, t) {
		O.set(e, t === e ? re(t) : t);
	}
	function ce(e, t) {
		let n = O.get(e);
		if (n?.id === t && ie(e, n)) return n;
		O.delete(e);
		let r = Ee(e, {
			eventId: t,
			authorHint: null,
			relayHints: []
		});
		return r ? (X(e, r.event), r.event) : null;
	}
	function Z(e, t) {
		return Te(e, t) && !t.excludedKinds?.includes(e.kind);
	}
	function le(e) {
		let t = k.get(e);
		return t || (t = {
			...e,
			status: "error",
			event: null,
			errorCode: "invalid_event"
		}, k.set(e, t)), t;
	}
	function de(e, t) {
		if (!t || !e?.event || !p && !D.has(e.event)) return e;
		let n = ce(e.event, e.targetEventId);
		return !n || !Z(n, t) ? le(e) : e;
	}
	function Q(e, t) {
		return de(g.get(e) ?? null, t);
	}
	function fe(e) {
		return _.get(e) ?? 0;
	}
	function pe(e) {
		let t = y.get(e);
		if (t) for (let n of t) {
			let t = b.get(n);
			if (t && (t.delete(e), !(t.size > 0))) {
				b.delete(n), j.delete(n), A?.local.cancel(n), A?.fetch.cancel(n), A?.deletion.cancel(n), E.delete(n), C.get(n)?.cancel(), C.delete(n);
				for (let e of w.keys()) e.endsWith(`:${n}`) && (T.get(e)?.cancel(), T.delete(e), w.delete(e));
				S.delete(n);
			}
		}
		y.delete(e), v.set(e, (v.get(e) ?? 0) + 1), N(e);
	}
	function me() {
		A?.local.reset(), A?.fetch.reset(), A?.deletion.reset(), j.clear(), C.forEach((e) => e.cancel()), T.forEach((e) => e.cancel()), C.clear(), T.clear(), S.clear(), w.clear(), y.clear(), b.clear(), x.clear(), h && m.reset(), E.clear(), g.clear(), _.clear(), v.clear();
	}
	return {
		ensureTarget: ae,
		prepareLocalTargets: H,
		prepareRepostTarget: oe,
		ensureTargets: se,
		retryTarget: Y,
		getTargetSnapshot: Q,
		getScopeRevision: fe,
		invalidateScope: pe,
		reset: me
	};
}
var Ea = 8, Da = {
	byPostId: {},
	contextsByEventId: {}
};
function Oa(e) {
	return K.sanitizeExternalRelayUrls(e, { limit: Ea });
}
function ka(e) {
	return {
		sourceEventId: e.sourceEventId,
		targetEventId: e.targetEventId,
		relationKind: e.relationKind,
		relayHints: Oa(e.relayHints),
		authorHint: e.authorHint,
		scopeKey: e.scopeKey
	};
}
var Aa = {
	buildIndex(e) {
		let t = {}, n = {};
		for (let r of e) {
			let e = or(r);
			if (e.length !== 0) {
				t[r.eventId] = e;
				for (let t of e) {
					let e = n[t.eventId];
					n[t.eventId] = {
						eventId: t.eventId,
						sourceEventId: e?.sourceEventId ?? r.eventId,
						authorHint: e?.authorHint ?? t.authorHint,
						relayHints: Oa([
							...e?.relayHints ?? [],
							...t.relayHint ? [t.relayHint] : [],
							...r.relayHints,
							...r.acceptedRelays,
							...r.fetchedRelays ?? []
						])
					};
				}
			}
		}
		return {
			byPostId: t,
			contextsByEventId: n
		};
	},
	toDescriptor(e, t) {
		return ka({
			sourceEventId: e.sourceEventId,
			targetEventId: e.eventId,
			relationKind: "quote",
			relayHints: e.relayHints,
			authorHint: e.authorHint,
			scopeKey: t
		});
	}
}, ja = {
	getRelayHints(e, t) {
		let n = se(t.event);
		return Oa([
			...n.replyRelayHint ? [n.replyRelayHint] : [],
			...n.rootRelayHint ? [n.rootRelayHint] : [],
			...t.relayUrls,
			...n.relayHints,
			...e.relayHints,
			...e.acceptedRelays,
			...e.fetchedRelays ?? []
		]);
	},
	getAuthorHint(e) {
		let t = se(e.event);
		return t.parentId ? t.parentId === t.replyId ? t.replyAuthorHint : t.parentId === t.rootId ? t.rootAuthorHint : t.replyAuthorHint ?? t.rootAuthorHint : null;
	},
	buildContext(e, t, n) {
		return n.parentEventId ? {
			sourceEventId: t,
			targetEventId: n.parentEventId,
			authorHint: this.getAuthorHint(n),
			relayHints: this.getRelayHints(e, n)
		} : null;
	},
	toDescriptor(e, t) {
		return ka({
			sourceEventId: e.sourceEventId,
			targetEventId: e.targetEventId,
			relationKind: "reply-parent",
			relayHints: e.relayHints,
			authorHint: e.authorHint,
			scopeKey: t
		});
	}
}, Ma = 0, Na = [];
function Pa(e, t) {
	for (let n of e.keys()) t.some((e) => e.byPostId[n]) || e.delete(n);
}
function Fa(e) {
	switch (e) {
		case void 0: return "idle";
		case "resolved":
		case "not-found":
		case "deleted":
		case "error": return e;
		default: return "loading";
	}
}
function Ia(e, t) {
	let n = Fa(t?.status);
	switch (n) {
		case "idle": return {
			eventId: e,
			status: n
		};
		case "loading": return {
			eventId: e,
			status: n
		};
		case "resolved": return t?.event ? {
			eventId: e,
			status: n,
			event: t.event,
			profile: t.profile ?? null,
			relayHints: t.relayHints
		} : {
			eventId: e,
			status: "error",
			errorCode: t?.errorCode ?? "fetch_failed"
		};
		case "not-found": return {
			eventId: e,
			status: n
		};
		case "deleted": return {
			eventId: e,
			status: n
		};
		case "error": return {
			eventId: e,
			status: n,
			errorCode: t?.errorCode ?? null
		};
	}
}
function La({ getShow: e, getPosts: t, getSourceEvents: n = void 0, getRxNostr: r, getRelayConfig: i, postHistoryRepositoryImpl: a = Pe, contextFetchService: o = We, deletionRequestsRepositoryImpl: s = Ue, deletionFetchService: c = oa, profileSyncCoordinator: l = void 0, relatedTargetResolver: u = void 0 }) {
	let d = u ?? Ta({
		getShow: e,
		getRxNostr: r,
		getRelayConfig: i,
		postHistoryRepositoryImpl: a,
		contextFetchService: o,
		deletionRequestsRepositoryImpl: s,
		deletionFetchService: c,
		profileSyncCoordinator: l
	}), f = !u, p = `post-history-quote-preview:${++Ma}`, m = `${p}:nested`, g = `${p}:sources`, _ = null, v = [], y = Da, b = Da, x = "", S = Da, C = 0, w = { value: 0 }, E = { value: 0 }, D = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map();
	function A(e, t) {
		let n = D.get(e);
		return n || (n = Fe(e, t), D.set(e, n)), n;
	}
	function j() {
		let n = t();
		return n !== _ && (_ = n, y = Aa.buildIndex(n), Pa(O, [y, b])), e() ? y : Da;
	}
	function N() {
		let r = new Set(t().map((e) => e.eventId)), i = [];
		for (let e of n?.() ?? []) r.has(e.event.id) || (r.add(e.event.id), i.push(A(e.event, e.relayHints)));
		return (i.length !== v.length || i.some((e, t) => e !== v[t])) && (v = i, b = i.length > 0 ? Aa.buildIndex(i) : Da, Pa(O, [y, b])), e() ? b : Da;
	}
	function P(e) {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) for (let [e, i] of Object.entries(r.contextsByEventId)) {
			if (n.has(e)) continue;
			let r = d.getTargetSnapshot(e, i);
			r?.status === "resolved" && r.event && (n.add(e), t.push(A(r.event, r.relayHints)));
		}
		let r = t.map((e) => e.eventId).join(",");
		return r !== x && (x = r, S = t.length > 0 ? Aa.buildIndex(t) : Da, Pa(k, [S])), S;
	}
	let F = z(j), ee = z(N), L = z(() => P([T(F), T(ee)]));
	function B() {
		O.clear(), k.clear(), f && d.reset();
	}
	function H(e, t, n) {
		if (!e || e.length === 0) return t.delete(n), Na;
		let r = t.get(n), i = r?.entries.length === e.length, a = e.map((e, t) => {
			let n = d.getTargetSnapshot(e.eventId, e), a = r?.entries[t];
			return a?.eventId === e.eventId && a.snapshot === n ? a : (i = !1, {
				eventId: e.eventId,
				snapshot: n,
				state: Ia(e.eventId, n)
			});
		});
		if (i && r) return r.states;
		let o = a.map((e) => e.state);
		return t.set(n, {
			entries: a,
			states: o
		}), o;
	}
	function U(e) {
		return H(T(F).byPostId[e] ?? T(ee).byPostId[e], O, e);
	}
	function te(e) {
		return U(e.eventId);
	}
	function W(e) {
		return H(T(L).byPostId[e], k, e);
	}
	function G(t) {
		if (!e()) return;
		let n = T(F);
		n.contextsByEventId[t] && K(n, p, () => C, !0, t);
		let r = T(ee);
		r.contextsByEventId[t] && K(r, g, () => E.value, !0, t);
		let i = T(L);
		i.contextsByEventId[t] && K(i, m, () => w.value, !0, t);
	}
	function ne(e, t, n) {
		let r = /* @__PURE__ */ new Map();
		for (let [i, a] of Object.entries(e.byPostId)) for (let o of a) {
			if (n && o.eventId !== n) continue;
			let a = e.contextsByEventId[o.eventId], s = Aa.toDescriptor({
				...a,
				sourceEventId: i,
				authorHint: o.authorHint
			}, t), c = r.get(o.eventId);
			c ? c.push(s) : r.set(o.eventId, [s]);
		}
		return r;
	}
	async function K(t, n, r, i = !1, a) {
		let o = r();
		await Promise.all([...ne(t, n, a).values()].map(async (t) => {
			for (let n = 0; n < t.length; n++) {
				if (!e() || o !== r()) return;
				let a = t[n], s = d.getTargetSnapshot(a.targetEventId), c = await d.ensureTarget(a, { force: n === 0 ? i : s?.status !== "resolved" });
				if (c?.status === "resolved" || c?.status === "deleted" || c?.status !== "not-found" && c?.errorCode !== "invalid_event") return;
			}
		}));
	}
	async function q(t) {
		e() && await K(Aa.buildIndex(t), p, () => C, !0);
	}
	R(() => {
		if (!e()) return;
		r(), i();
		let t = T(F);
		return C++, M(() => {
			K(t, p, () => C);
		}), () => {
			C++, d.invalidateScope(p);
		};
	});
	function J(t, n, a) {
		let o = V(0);
		R(() => {
			if (e()) return r(), i(), M(() => {
				h(o);
			}), () => {
				a.value++, d.invalidateScope(n);
			};
		}), R(() => {
			if (!e()) return;
			T(o);
			let r = t();
			M(() => {
				K(r, n, () => a.value);
			});
		});
	}
	J(() => T(ee), g, E), J(() => T(L), m, w);
	function re() {
		C++, w.value++, E.value++, O.clear(), k.clear(), d.invalidateScope(p), d.invalidateScope(g), d.invalidateScope(m);
	}
	return I(() => {
		re(), B();
	}), {
		getQuotePreviews: te,
		getQuotePreviewsByEventId: U,
		getNestedQuotePreviews: W,
		collectLocalDescriptors: (e) => [...ne(Aa.buildIndex(e), p).values()].flat(),
		retryQuotePreview: G,
		refreshQuotePreviews: q,
		suspend: re
	};
}
function Ra(e) {
	return e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
}
function za(e, t, n) {
	let r = Array.from(new Set(t.filter((e) => !!e))), i = new Map(r.map((e) => [e, []]));
	for (let t of e) n(t) && i.get(t.parentEventId)?.push(t);
	return r.flatMap((e) => Ra(i.get(e) ?? []));
}
var Ba = class {
	repository;
	constructor(e = At) {
		this.repository = e;
	}
	async getReactionRecords(e, t) {
		return (await (t ? this.repository.getChildInteractions(e, t) : this.repository.getChildInteractions(e))).filter((e) => e.kind === 7);
	}
	async getReactionRecordsForParents(e, t) {
		let n = Array.from(new Set(e.filter((e) => !!e)));
		return za(this.repository.getChildInteractionsForParents ? await (t ? this.repository.getChildInteractionsForParents(n, t) : this.repository.getChildInteractionsForParents(n)) : (await Promise.all(n.map((e) => this.getReactionRecords(e, t?.find((t) => t.eventId === e))))).flat(), n, (e) => e.kind === 7);
	}
}, Va = class {
	repository;
	constructor(e = At) {
		this.repository = e;
	}
	async getDirectReplyRecords(e) {
		return this.repository.getDirectReplyInteractions(e);
	}
	async getDirectReplyRecordsForParents(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return za(this.repository.getChildInteractionsForParents ? await this.repository.getChildInteractionsForParents(t) : (await Promise.all(t.map((e) => this.getDirectReplyRecords(e)))).flat(), t, (e) => e.kind === 1 || e.kind === 42 || e.kind === 1111);
	}
}, Ha = class {
	repository;
	constructor(e = At) {
		this.repository = e;
	}
	async getRelatedEventRecords(e) {
		return this.repository.getChildInteractions(e);
	}
	async getDirectReplyRecords(e) {
		return this.repository.getDirectReplyInteractions(e);
	}
}, Ua = new Ba(), Wa = new Va();
new Ha();
var Ga = 1e3, Ka = 7776e6;
function qa(e) {
	return Number.isSafeInteger(e) && e > 0;
}
function Ja(e) {
	return { ...e };
}
function Ya(e) {
	return Array.from(new Set(e.filter(Dt)));
}
var Xa = new class {
	db;
	now;
	maxRecords;
	ttlMs;
	constructor(e = Ce, t = Date.now, n = Ga, r = Ka) {
		this.db = e, this.now = t, this.maxRecords = n, this.ttlMs = r;
	}
	async get(e) {
		if (!Dt(e)) return null;
		let t = await this.db.customEmojiImageMeta.get(e);
		return t ? Ja(t) : null;
	}
	async getMany(e) {
		let t = Ya(e);
		if (t.length === 0) return {};
		let n = await this.db.customEmojiImageMeta.bulkGet(t), r = {};
		return n.forEach((e) => {
			e && (r[e.url] = Ja(e));
		}), r;
	}
	async upsert(e) {
		if (!Dt(e.url) || !qa(e.width) || !qa(e.height)) return null;
		let t = this.now(), n = await this.db.customEmojiImageMeta.get(e.url), r = {
			url: e.url,
			width: e.width,
			height: e.height,
			aspectRatio: e.width / e.height,
			fetchedAt: e.fetchedAt ?? n?.fetchedAt ?? t,
			lastAccessedAt: e.lastAccessedAt ?? t,
			updatedAt: t,
			schemaVersion: 1
		};
		return await this.db.transaction("rw", this.db.customEmojiImageMeta, async () => {
			await this.db.customEmojiImageMeta.put(r), await this.pruneInTransaction(t);
		}), Ja(r);
	}
	async touchMany(e, t = this.now()) {
		let n = Ya(e);
		n.length !== 0 && await this.db.transaction("rw", this.db.customEmojiImageMeta, async () => {
			let e = await this.db.customEmojiImageMeta.bulkGet(n);
			await Promise.all(e.map(async (e) => {
				e && await this.db.customEmojiImageMeta.put({
					...e,
					lastAccessedAt: t,
					updatedAt: t
				});
			})), await this.pruneInTransaction(t);
		});
	}
	async prune(e = this.now()) {
		await this.db.transaction("rw", this.db.customEmojiImageMeta, async () => {
			await this.pruneInTransaction(e);
		});
	}
	async pruneInTransaction(e) {
		let t = e - this.ttlMs;
		if (this.ttlMs > 0) {
			let e = await this.db.customEmojiImageMeta.where("lastAccessedAt").below(t).primaryKeys();
			e.length > 0 && await this.db.customEmojiImageMeta.bulkDelete(e);
		}
		if (this.maxRecords <= 0) {
			await this.db.customEmojiImageMeta.clear();
			return;
		}
		let n = await this.db.customEmojiImageMeta.orderBy("lastAccessedAt").toArray(), r = n.length - this.maxRecords;
		r <= 0 || await this.db.customEmojiImageMeta.bulkDelete(n.slice(0, r).map((e) => e.url));
	}
}();
function Za({ getShow: e, getSessionOpen: t = e, getEmojiUrls: n, onStateChanged: r = () => void 0 }) {
	let i = b({}), a = b({}), o = V(0), s = 0, c = new AbortController(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), f = {}, p = null, m = z(() => n().join("\n")), g = z(() => T(m) ? T(m).split("\n") : []);
	function _(t) {
		t.length !== 0 && e() && M(() => {
			r(t);
		});
	}
	function v(e) {
		let t = new Set(e), n = [];
		for (let e of Object.keys(i)) t.has(e) || (delete i[e], n.push(e));
		let r = [];
		for (let t of e) {
			if (l.has(t)) {
				i[t] !== "loading" && (i[t] = "loading", n.push(t));
				continue;
			}
			let e = i[t];
			e !== "ready" && e !== "failed" && (l.add(t), i[t] = "loading", r.push(t), n.push(t));
		}
		return {
			pendingUrls: r,
			changedUrls: n
		};
	}
	function y(e) {
		return {
			url: e.url,
			width: e.width,
			height: e.height,
			aspectRatio: e.aspectRatio
		};
	}
	function x(e) {
		return Number.isSafeInteger(e.width) && Number.isSafeInteger(e.height) && (e.width ?? 0) > 0 && (e.height ?? 0) > 0 && Number.isFinite(e.aspectRatio) && (e.aspectRatio ?? 0) > 0;
	}
	function S(e) {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			let e = a[n];
			(e?.width !== r.width || e?.height !== r.height || e?.aspectRatio !== r.aspectRatio) && (a[n] = r, t.push(n));
		}
		return t;
	}
	async function C(t) {
		if (t.length === 0) return;
		let n = s, r = () => {
			if (n === s) for (let e of t) u.delete(e);
		};
		try {
			let i = await Xa.getMany(t);
			if (n !== s) return;
			if (!e()) {
				r();
				return;
			}
			let a = Object.keys(i);
			if (a.length === 0) return;
			let o = S(Object.fromEntries(a.map((e) => [e, y(i[e])])));
			Xa.touchMany(a), _(o);
		} catch {
			r();
		}
	}
	async function w(e) {
		try {
			await Xa.upsert(e);
		} catch {}
	}
	async function E(t) {
		let n = s, r = await Tt(t, { signal: c.signal });
		e() && n === s && (T(g).includes(t) ? (r.ready && x(r) && (f[t] = y({
			url: t,
			width: r.width,
			height: r.height,
			aspectRatio: r.aspectRatio
		}), w({
			url: t,
			width: r.width,
			height: r.height
		})), d.set(t, r.ready ? "ready" : "failed"), O()) : l.delete(t));
	}
	function D() {
		p = null;
		let e = /* @__PURE__ */ new Set(), t = f;
		if (f = {}, Object.keys(t).length > 0) for (let n of S(t)) e.add(n);
		for (let [t, n] of d) l.delete(t), i[t] !== n && (i[t] = n, e.add(t));
		d.clear(), e.size > 0 && _([...e]);
	}
	function O() {
		p === null && (p = setTimeout(D, 0));
	}
	function k() {
		p !== null && clearTimeout(p), p = null, d.clear(), f = {};
	}
	function A() {
		M(() => {
			h(o);
		});
	}
	function j() {
		s++, c.abort(), c = new AbortController(), k(), l.clear(), u.clear(), M(() => {
			for (let e of Object.keys(i)) i[e] === "loading" && delete i[e];
		}), A();
	}
	function N() {
		s++, c.abort(), c = new AbortController(), k(), M(() => {
			for (let e of Object.keys(i)) delete i[e];
		}), l.clear(), u.clear(), A();
	}
	return R(() => {
		if (!e()) return;
		let t = T(g).filter((e) => !u.has(e));
		for (let e of t) u.add(e);
		C(t);
	}), R(() => {
		if (!e()) return;
		T(o);
		let t = T(g), { pendingUrls: n, changedUrls: r } = M(() => v(t));
		for (let e of n) E(e);
		_(r);
	}), R(() => {
		t() || M(N);
	}), I(() => {
		s++, c.abort(), k();
	}), {
		suspend: j,
		get emojiLoadStateByUrl() {
			return i;
		},
		get emojiImageMetaByUrl() {
			return a;
		},
		resetState: N
	};
}
export { Yt as $, ji as A, Yn as B, Fi as C, ki as D, Ni as E, dr as F, vn as G, rn as H, cr as I, sn as J, yn as K, or as L, wi as M, yi as N, Ai as O, ur as P, Xt as Q, sr as R, Vi as S, Li as T, Mn as U, on as V, xn as W, tn as X, an as Y, Qt as Z, oa as _, Aa as a, Gi as b, ya as c, ga as d, Kt as et, _a as f, ha as g, ma as h, La as i, Oi as j, Mi as k, ua as l, va as m, Wa as n, ja as o, fa as p, bn as q, Ua as r, Ta as s, Za as t, Ut as tt, pa as u, ta as v, Ri as w, Wi as x, Qi as y, Xn as z };

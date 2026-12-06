import { $ as e, Ct as t, D as n, Dt as r, E as i, Ft as a, I as o, J as s, K as c, M as l, Nt as u, O as d, Ot as f, Pt as p, Q as m, R as h, Tt as g, U as _, V as v, X as y, Z as b, a as x, bt as S, ft as C, gt as w, ht as T, i as E, it as D, j as O, kt as k, lt as A, mt as j, o as ee, ot as M, pt as N, q as P, r as F, s as te, t as ne, tt as I, ut as L, vt as R, x as z, xt as B, y as V, z as H } from "./index-client-CqCiFHFs.js";
import { a as re } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as U, d as ie, f as W } from "./esm-D0lnBI_d.js";
import { i as ae, n as G, r as oe } from "./relayConfigUtils-DCjtcA7g.js";
import { a as se, c as ce, o as K, s as le, t as q, u as J } from "./postHistoryEventUtils-CRavKef0.js";
import { n as ue } from "./profilePictureUrlUtils-BfvLmPOl.js";
import { n as de } from "./esm-CyjjVGlx.js";
import { C as fe, F as pe, I as me, N as he, S as ge, U as Y, Y as _e, i as ve, j as X, m as ye, o as be, q as xe, t as Se, v as Ce, w as we } from "./create-id-Cd4xXLEB.js";
import { S as Te, g as Ee } from "./constants-BVQOlqEc.js";
import { i as De, l as Oe, u as ke } from "./nostrUtils-DRxQpqWo.js";
import { n as Ae, r as je } from "./ehagakiDb-DHlqLBrT.js";
import { C as Me, S as Ne, b as Pe, dt as Fe, et as Ie, g as Le, h as Re, it as ze, s as Be, t as Ve, tt as He, ut as Ue, v as We } from "./postHistoryRepository-D93c3Ew3.js";
import { s as Ge } from "./ehagakiDbUpgradeState-BS1f7AWL.js";
import { a as Ke, i as qe } from "./hostRelayRuntime-IBhotscs.js";
import { n as Je } from "./settingsStore.svelte-C_-fGjOv.js";
import { i as Ye, n as Xe } from "./query-ek3--mC4.js";
import { n as Ze, r as Qe, t as $e, u as et } from "./postHistoryContextFetchService-BKdKpORB.js";
import { n as tt, r as nt, t as rt } from "./postMediaCacheUtils-B2xXQb46.js";
import { n as it } from "./httpUrlCandidates-Cy5u86dC.js";
import { t as at } from "./Button-CTMIHhRx.js";
import { _ as ot, i as st } from "./use-id-COFcH4_4.js";
import { x as ct } from "./dialogCloseFocus-zD2uC3ta.js";
import { t as lt } from "./ProfileAvatar-Bjv1B87D.js";
import { a as ut, n as dt, o as ft, r as pt, t as mt } from "./safe-polygon.svelte-ta4GgiFb.js";
import { t as ht } from "./LoadingPlaceholder-DxIhzhWq.js";
import { t as gt } from "./graphemeUtils-Cl4fKvRg.js";
import { f as _t, l as vt, s as yt, u as bt } from "./profileMention-BSAHx_Ki.js";
import { a as xt } from "./clipboardUtils-CSBfZyZo.js";
import { c as St, d as Ct, l as wt, p as Tt, t as Et } from "./customEmoji-DKExTlDD.js";
import { i as Dt, o as Ot, r as kt } from "./postReactionUtils-DKBpASf4.js";
import { t as At } from "./inViewportAction.svelte-CeV_wHpD.js";
import { t as Z } from "./postMediaCacheService-fuY61B6z.js";
import { r as jt, t as Mt } from "./postHistoryExternalClient-COrKgQQJ.js";
function Nt(e) {
	L(() => M(() => e()));
}
var Pt = class {
	#e;
	#t;
	#n = null;
	constructor(e, t) {
		this.#t = e, this.#e = t, this.stop = this.stop.bind(this), this.start = this.start.bind(this), ot(this.stop);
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
}, Ft = Ce({
	component: "tooltip",
	parts: ["content", "trigger"]
}), It = new he("Tooltip.Provider"), Lt = new he("Tooltip.Root"), Rt = class {
	#e = S(w(/* @__PURE__ */ new Map()));
	get triggers() {
		return D(this.#e);
	}
	set triggers(e) {
		R(this.#e, e, !0);
	}
	#t = S(null);
	get activeTriggerId() {
		return D(this.#t);
	}
	set activeTriggerId(e) {
		R(this.#t, e, !0);
	}
	#n = t(() => {
		let e = this.activeTriggerId;
		return e === null ? null : this.triggers.get(e)?.node ?? null;
	});
	get activeTriggerNode() {
		return D(this.#n);
	}
	set activeTriggerNode(e) {
		R(this.#n, e);
	}
	#r = t(() => {
		let e = this.activeTriggerId;
		return e === null ? null : this.triggers.get(e)?.payload ?? null;
	});
	get activePayload() {
		return D(this.#r);
	}
	set activePayload(e) {
		R(this.#r, e);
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
	#e = S(!0);
	get isOpenDelayed() {
		return D(this.#e);
	}
	set isOpenDelayed(e) {
		R(this.#e, e, !0);
	}
	isPointerInTransit = xe(!1);
	#t;
	#n = S(null);
	constructor(e) {
		this.opts = e, this.#t = new Pt(() => {
			this.isOpenDelayed = !0;
		}, this.opts.skipDelayDuration.current), Nt(() => I(window, "scroll", (e) => {
			let t = D(this.#n);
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
		D(this.#n) && D(this.#n) !== e && D(this.#n).handleClose(), this.#i(), this.isOpenDelayed = !1, R(this.#n, e, !0);
	};
	onClose = (e) => {
		D(this.#n) === e && (R(this.#n, null), this.#r());
	};
	isTooltipOpen = (e) => D(this.#n) === e;
}, Bt = class e {
	static create(t) {
		return Lt.set(new e(t, It.get()));
	}
	opts;
	provider;
	#e = t(() => this.opts.delayDuration.current ?? this.provider.opts.delayDuration.current);
	get delayDuration() {
		return D(this.#e);
	}
	set delayDuration(e) {
		R(this.#e, e);
	}
	#t = t(() => this.opts.disableHoverableContent.current ?? this.provider.opts.disableHoverableContent.current);
	get disableHoverableContent() {
		return D(this.#t);
	}
	set disableHoverableContent(e) {
		R(this.#t, e);
	}
	#n = t(() => this.opts.disableCloseOnTriggerClick.current ?? this.provider.opts.disableCloseOnTriggerClick.current);
	get disableCloseOnTriggerClick() {
		return D(this.#n);
	}
	set disableCloseOnTriggerClick(e) {
		R(this.#n, e);
	}
	#r = t(() => this.opts.disabled.current ?? this.provider.opts.disabled.current);
	get disabled() {
		return D(this.#r);
	}
	set disabled(e) {
		R(this.#r, e);
	}
	#i = t(() => this.opts.ignoreNonKeyboardFocus.current ?? this.provider.opts.ignoreNonKeyboardFocus.current);
	get ignoreNonKeyboardFocus() {
		return D(this.#i);
	}
	set ignoreNonKeyboardFocus(e) {
		R(this.#i, e);
	}
	registry;
	tether;
	#a = S(null);
	get contentNode() {
		return D(this.#a);
	}
	set contentNode(e) {
		R(this.#a, e, !0);
	}
	contentPresence;
	#o = S(!1);
	#s;
	#c = t(() => this.opts.open.current ? D(this.#o) ? "delayed-open" : "instant-open" : "closed");
	get stateAttr() {
		return D(this.#c);
	}
	set stateAttr(e) {
		R(this.#c, e);
	}
	constructor(e, t) {
		this.opts = e, this.provider = t, this.tether = e.tether.current?.state ?? null, this.registry = this.tether?.registry ?? new Rt(), this.#s = new Pt(() => {
			R(this.#o, !0), this.opts.open.current = !0;
		}, this.delayDuration ?? 0), this.tether && (this.tether.root = this, Nt(() => () => {
			this.tether?.root === this && (this.tether.root = null);
		})), this.contentPresence = new ct({
			open: this.opts.open,
			ref: Y(() => this.contentNode),
			onComplete: () => {
				this.opts.onOpenChangeComplete.current(this.opts.open.current);
			}
		}), X(() => this.delayDuration, () => {
			this.delayDuration !== void 0 && (this.#s = new Pt(() => {
				R(this.#o, !0), this.opts.open.current = !0;
			}, this.delayDuration));
		}), X(() => this.opts.open.current, (e) => {
			e ? (this.ensureActiveTrigger(), this.provider.onOpen(this)) : this.provider.onClose(this);
		}, { lazy: !0 }), X(() => this.opts.triggerId.current, (e) => {
			e !== this.registry.activeTriggerId && this.registry.setActiveTrigger(e);
		}), X(() => this.registry.activeTriggerId, (e) => {
			this.opts.triggerId.current !== e && (this.opts.triggerId.current = e);
		});
	}
	handleOpen = () => {
		this.#s.stop(), R(this.#o, !1), this.ensureActiveTrigger(), this.opts.open.current = !0;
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
		e || t === 0 ? (R(this.#o, !1), this.opts.open.current = !0) : this.#s.start();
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
	#e = xe(!1);
	#t = S(!1);
	domContext;
	#n = null;
	#r = !1;
	#i = null;
	constructor(e, t, n) {
		this.opts = e, this.root = t, this.tether = n, this.domContext = new we(e.ref), this.attachment = fe(this.opts.ref, (e) => this.#s(e)), X(() => this.opts.id.current, () => {
			this.#s(this.opts.ref.current);
		}), X(() => this.opts.payload.current, () => {
			this.#s(this.opts.ref.current);
		}), X(() => this.opts.disabled.current, () => {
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
			t.provider.isPointerInTransit.current && (t.provider.isPointerInTransit.current = !1, t.onTriggerEnter(this.opts.id.current), R(this.#t, !0));
		}, 250)) : (t.onTriggerEnter(this.opts.id.current), R(this.#t, !0))));
	};
	#f = (e) => {
		let t = this.#a();
		t && (this.#o() ? t.opts.open.current && t.handleClose() : e.pointerType !== "touch" && (D(this.#t) || (this.#c(), t.provider.isPointerInTransit.current = !1, t.onTriggerEnter(this.opts.id.current), R(this.#t, !0))));
	};
	#p = (e) => {
		let t = this.#a();
		if (!t || this.#o()) return;
		if (this.#c(), !t.isActiveTrigger(this.opts.id.current)) {
			R(this.#t, !1);
			return;
		}
		let n = e.relatedTarget;
		if (ve(n)) {
			for (let e of t.registry.triggers.values()) if (e.node === n) {
				if (t.provider.opts.skipDelayDuration.current > 0) {
					R(this.#t, !1);
					return;
				}
				t.handleClose(), R(this.#t, !1);
				return;
			}
		}
		t.onTriggerLeave(), R(this.#t, !1);
	};
	#m = (e) => {
		let t = this.#a();
		t && (this.#e.current || (this.#o() ? t.opts.open.current && t.handleClose() : (!t.ignoreNonKeyboardFocus || be(e.currentTarget)) && (t.setActiveTrigger(this.opts.id.current), t.handleOpen())));
	};
	#h = () => {
		let e = this.#a();
		e && !this.#o() && e.handleClose();
	};
	#g = () => {
		let e = this.#a();
		!e || e.disableCloseOnTriggerClick || this.#o() || e.handleClose();
	};
	#_ = t(() => {
		let e = this.#a(), t = !!(e?.opts.open.current && e.isActiveTrigger(this.opts.id.current)), n = this.#o();
		return {
			id: this.opts.id.current,
			"aria-describedby": t ? e?.contentNode?.id : void 0,
			"data-state": t ? e?.stateAttr : "closed",
			"data-disabled": ye(n),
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
		return D(this.#_);
	}
	set props(e) {
		R(this.#_, e);
	}
}, Ht = class e {
	static create(t) {
		return new e(t, Lt.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = fe(this.opts.ref, (e) => this.root.contentNode = e), new mt({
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
		ve(e.target) && this.root.triggerNode?.contains(e.target) && this.root.disableCloseOnTriggerClick ? e.preventDefault() : (this.opts.onInteractOutside.current(e), !e.defaultPrevented && this.root.handleClose());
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
	#e = t(() => ({ open: this.root.opts.open.current }));
	get snippetProps() {
		return D(this.#e);
	}
	set snippetProps(e) {
		R(this.#e, e);
	}
	#t = t(() => ({
		id: this.opts.id.current,
		"data-state": this.root.stateAttr,
		"data-disabled": ye(this.root.disabled),
		...ge(this.root.contentPresence.transitionStatus),
		style: { outline: "none" },
		[Ft.content]: "",
		...this.attachment
	}));
	get props() {
		return D(this.#t);
	}
	set props(e) {
		R(this.#t, e);
	}
	popperProps = {
		onInteractOutside: this.onInteractOutside,
		onEscapeKeydown: this.onEscapeKeydown,
		onOpenAutoFocus: this.onOpenAutoFocus,
		onCloseAutoFocus: this.onCloseAutoFocus
	};
};
function Ut(e, t) {
	f(t, !0);
	let n = F(t, "open", 15, !1), i = F(t, "triggerId", 15, null), s = F(t, "onOpenChange", 3, st), l = F(t, "onOpenChangeComplete", 3, st), u = Bt.create({
		open: Y(() => n(), (e) => {
			n(e), s()(e);
		}),
		triggerId: Y(() => i(), (e) => {
			i(e);
		}),
		delayDuration: Y(() => t.delayDuration),
		disableCloseOnTriggerClick: Y(() => t.disableCloseOnTriggerClick),
		disableHoverableContent: Y(() => t.disableHoverableContent),
		ignoreNonKeyboardFocus: Y(() => t.ignoreNonKeyboardFocus),
		disabled: Y(() => t.disabled),
		onOpenChangeComplete: Y(() => l()),
		tether: Y(() => t.tether)
	});
	ft(e, {
		tooltip: !0,
		children: (e, n) => {
			var r = P(), i = N(r);
			o(i, () => t.children ?? a, () => ({
				open: u.opts.open.current,
				triggerId: u.activeTriggerId,
				payload: u.activePayload
			})), c(e, r);
		},
		$$slots: { default: !0 }
	}), r();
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
]), Gt = s("<div><div><!></div></div>");
function Kt(e, n) {
	let i = y();
	f(n, !0);
	let s = F(n, "id", 19, () => Se(i)), l = F(n, "ref", 15, null), u = F(n, "side", 3, "top"), d = F(n, "sideOffset", 3, 0), m = F(n, "align", 3, "center"), h = F(n, "avoidCollisions", 3, !0), g = F(n, "arrowPadding", 3, 0), _ = F(n, "sticky", 3, "partial"), b = F(n, "hideWhenDetached", 3, !1), S = F(n, "collisionPadding", 3, 0), w = F(n, "onInteractOutside", 3, st), T = F(n, "onEscapeKeydown", 3, st), O = F(n, "forceMount", 3, !1), k = E(n, Wt), A = Ht.create({
		id: Y(() => s()),
		ref: Y(() => l(), (e) => l(e)),
		onInteractOutside: Y(() => w()),
		onEscapeKeydown: Y(() => T())
	}), j = t(() => ({
		side: u(),
		sideOffset: d(),
		align: m(),
		avoidCollisions: h(),
		arrowPadding: g(),
		sticky: _(),
		hideWhenDetached: b(),
		collisionPadding: S(),
		strategy: n.strategy,
		customAnchor: n.customAnchor ?? A.root.triggerNode
	})), ee = t(() => me(k, D(j), A.props));
	var M = P(), te = N(M), ne = (e) => {
		{
			let r = (e, r) => {
				let i = () => (r?.()).props, s = () => (r?.()).wrapperProps, l = t(() => me(s(), { style: { pointerEvents: A.root.disableHoverableContent ? "none" : void 0 } })), u = t(() => me(i(), { style: ut("tooltip") }, { style: n.style }));
				var d = P(), f = N(d), m = (e) => {
					var r = P(), i = N(r);
					{
						let e = t(() => ({
							props: D(u),
							wrapperProps: D(l),
							...A.snippetProps
						}));
						o(i, () => n.child, () => D(e));
					}
					c(e, r);
				}, h = (e) => {
					var t = Gt();
					V(t, () => ({ ...D(l) }));
					var r = C(t);
					V(r, () => ({ ...D(u) }));
					var i = C(r);
					o(i, () => n.children ?? a), p(r), p(t), c(e, t);
				};
				v(f, (e) => {
					n.child ? e(m) : e(h, -1);
				}), c(e, d);
			}, i = t(() => A.root.disableHoverableContent ? "none" : "auto");
			dt(e, x(() => D(ee), () => A.popperProps, {
				get enabled() {
					return A.root.opts.open.current;
				},
				get id() {
					return s();
				},
				trapFocus: !1,
				loop: !1,
				preventScroll: !1,
				forceMount: !0,
				get ref() {
					return A.opts.ref;
				},
				tooltip: !0,
				get shouldRender() {
					return A.shouldRender;
				},
				get contentPointerEvents() {
					return D(i);
				},
				popper: r,
				$$slots: { popper: !0 }
			}));
		}
	}, I = (e) => {
		{
			let r = (e, r) => {
				let i = () => (r?.()).props, s = () => (r?.()).wrapperProps, l = t(() => me(s(), { style: { pointerEvents: A.root.disableHoverableContent ? "none" : void 0 } })), u = t(() => me(i(), { style: ut("tooltip") }, { style: n.style }));
				var d = P(), f = N(d), m = (e) => {
					var r = P(), i = N(r);
					{
						let e = t(() => ({
							props: D(u),
							wrapperProps: D(l),
							...A.snippetProps
						}));
						o(i, () => n.child, () => D(e));
					}
					c(e, r);
				}, h = (e) => {
					var t = Gt();
					V(t, () => ({ ...D(l) }));
					var r = C(t);
					V(r, () => ({ ...D(u) }));
					var i = C(r);
					o(i, () => n.children ?? a), p(r), p(t), c(e, t);
				};
				v(f, (e) => {
					n.child ? e(m) : e(h, -1);
				}), c(e, d);
			}, i = t(() => A.root.disableHoverableContent ? "none" : "auto");
			pt(e, x(() => D(ee), () => A.popperProps, {
				get open() {
					return A.root.opts.open.current;
				},
				get id() {
					return s();
				},
				trapFocus: !1,
				loop: !1,
				preventScroll: !1,
				forceMount: !1,
				get ref() {
					return A.opts.ref;
				},
				tooltip: !0,
				get shouldRender() {
					return A.shouldRender;
				},
				get contentPointerEvents() {
					return D(i);
				},
				popper: r,
				$$slots: { popper: !0 }
			}));
		}
	};
	v(te, (e) => {
		O() ? e(ne) : O() || e(I, 1);
	}), c(e, M), r();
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
]), Jt = s("<button><!></button>");
function Yt(e, n) {
	let i = y();
	f(n, !0);
	let s = F(n, "id", 19, () => Se(i)), l = F(n, "disabled", 3, !1), u = F(n, "type", 3, "button"), d = F(n, "tabindex", 3, 0), m = F(n, "ref", 15, null), h = E(n, qt), g = Vt.create({
		id: Y(() => s()),
		disabled: Y(() => l() ?? !1),
		tabindex: Y(() => d() ?? 0),
		payload: Y(() => n.payload),
		tether: Y(() => n.tether),
		ref: Y(() => m(), (e) => m(e))
	}), _ = t(() => me(h, g.props, { type: u() }));
	var b = P(), x = N(b), S = (e) => {
		var t = P(), r = N(t);
		o(r, () => n.child, () => ({ props: D(_) })), c(e, t);
	}, w = (e) => {
		var t = Jt();
		V(t, () => ({ ...D(_) }));
		var r = C(t);
		o(r, () => n.children ?? a), p(t), c(e, t);
	};
	v(x, (e) => {
		n.child ? e(S) : e(w, -1);
	}), c(e, b), r();
}
function Xt(e, t) {
	f(t, !0);
	let n = F(t, "delayDuration", 3, 700), i = F(t, "disableCloseOnTriggerClick", 3, !1), s = F(t, "disableHoverableContent", 3, !1), l = F(t, "disabled", 3, !1), u = F(t, "ignoreNonKeyboardFocus", 3, !1), d = F(t, "skipDelayDuration", 3, 300);
	zt.create({
		delayDuration: Y(() => n()),
		disableCloseOnTriggerClick: Y(() => i()),
		disableHoverableContent: Y(() => s()),
		disabled: Y(() => l()),
		ignoreNonKeyboardFocus: Y(() => u()),
		skipDelayDuration: Y(() => d())
	});
	var p = P(), m = N(p);
	o(m, () => t.children ?? a), c(e, p), r();
}
function Zt(e) {
	return W(e.sourceEventId) && Number.isSafeInteger(e.updatedAtFromEvent) && e.updatedAtFromEvent >= 0;
}
function Qt(e, t) {
	return t.sourceEventId === e.sourceEventId ? "same-event" : t.updatedAtFromEvent > e.updatedAtFromEvent ? "candidate-newer" : t.updatedAtFromEvent < e.updatedAtFromEvent ? "candidate-older" : t.sourceEventId < e.sourceEventId ? "candidate-wins-tie-break" : "candidate-loses-tie-break";
}
var $t = 2;
function en(e) {
	return {
		name: e.name,
		displayName: e.displayName,
		...e.nip05 !== void 0 && { nip05: e.nip05 },
		picture: e.pictureUrl,
		npub: e.npub,
		nprofile: e.nprofile,
		profileRelays: e.profileRelays?.length ? e.profileRelays : void 0,
		fetchedAt: e.fetchedAt,
		updatedAtFromEvent: e.updatedAtFromEvent
	};
}
function tn(e, t, n) {
	let r = n();
	return {
		pubkeyHex: e,
		name: t.name || "",
		displayName: t.displayName || "",
		...t.nip05 !== void 0 && { nip05: t.nip05 },
		pictureUrl: t.picture || "",
		npub: t.npub || "",
		nprofile: t.nprofile || "",
		profileRelays: t.profileRelays?.length ? t.profileRelays : void 0,
		fetchedAt: t.fetchedAt || r,
		updatedAtFromEvent: t.updatedAtFromEvent,
		updatedAt: r,
		schemaVersion: $t
	};
}
function nn(...e) {
	let t = G.sanitizeExternalRelayUrls(e.flatMap((e) => e ?? []));
	return t.length > 0 ? t : void 0;
}
function rn(e) {
	return e.sourceEventId !== void 0 && e.updatedAtFromEvent !== void 0 && Zt({
		sourceEventId: e.sourceEventId,
		updatedAtFromEvent: e.updatedAtFromEvent
	});
}
function an(e, t) {
	return e.length > 0 && t.pubkeyHex === e && Zt(t) && Number.isFinite(t.fetchedAt) && t.fetchedAt >= 0;
}
function on(e, t, n) {
	let r = nn(t.profile.profileRelays, t.observedRelays);
	return {
		pubkeyHex: e,
		name: t.profile.name || "",
		displayName: t.profile.displayName || "",
		...t.profile.nip05 !== void 0 && { nip05: t.profile.nip05 },
		pictureUrl: t.profile.picture || "",
		npub: t.profile.npub || "",
		nprofile: t.profile.nprofile || "",
		profileRelays: r,
		fetchedAt: t.fetchedAt,
		updatedAtFromEvent: t.updatedAtFromEvent,
		sourceEventId: t.sourceEventId,
		updatedAt: n,
		schemaVersion: $t
	};
}
function sn(e, t) {
	return {
		decision: e,
		acceptedRecord: t,
		acceptedProfile: t ? en(t) : null,
		currentEventConfirmed: e === "inserted" || e === "replaced" || e === "kept-existing" || e === "merged-same-event"
	};
}
function cn(e, t) {
	let n = t.getItem(Te.NOSTR_PROFILE + e);
	if (!n) return null;
	try {
		let e = JSON.parse(n);
		return !e || typeof e != "object" ? null : {
			name: typeof e.name == "string" ? e.name : "",
			displayName: typeof e.displayName == "string" ? e.displayName : "",
			picture: typeof e.picture == "string" ? e.picture : "",
			npub: typeof e.npub == "string" ? e.npub : "",
			nprofile: typeof e.nprofile == "string" ? e.nprofile : "",
			profileRelays: Array.isArray(e.profileRelays) ? e.profileRelays.filter((e) => typeof e == "string") : void 0,
			fetchedAt: typeof e.fetchedAt == "number" ? e.fetchedAt : void 0,
			updatedAtFromEvent: typeof e.updatedAtFromEvent == "number" ? e.updatedAtFromEvent : void 0
		};
	} catch {
		return null;
	}
}
var ln = new class {
	db;
	now;
	getStorage;
	constructor(e = je, t = Date.now, n = () => re()) {
		this.db = e, this.now = t, this.getStorage = n;
	}
	async get(e) {
		if (!e) return null;
		let t = Ge(e);
		try {
			let n = await this.db.profiles.get(e);
			if (n) return await this.markLegacyProfileImported(t), en(n);
		} catch {
			return cn(e, this.getStorage());
		}
		if ((await this.db.legacyImportState.get(t))?.done === !0) return null;
		let n = this.getStorage();
		if (n.getItem(Te.NOSTR_PROFILE + e) === null) return await this.markLegacyProfileImported(t), null;
		let r = cn(e, n);
		if (!r) return null;
		try {
			await this.db.transaction("rw", this.db.profiles, this.db.legacyImportState, async () => {
				(await this.db.legacyImportState.get(t))?.done !== !0 && (await this.db.profiles.get(e) || await this.db.profiles.put(tn(e, r, this.now)), await this.db.legacyImportState.put({
					id: t,
					done: !0,
					updatedAt: this.now()
				}));
			});
			try {
				n.removeItem(Te.NOSTR_PROFILE + e);
			} catch {}
		} catch {
			return r;
		}
		return r;
	}
	async markLegacyProfileImported(e) {
		(await this.db.legacyImportState.get(e))?.done !== !0 && await this.db.legacyImportState.put({
			id: e,
			done: !0,
			updatedAt: this.now()
		});
	}
	async getRecord(e) {
		return await this.db.profiles.get(e) ?? null;
	}
	async bulkGetRecords(e) {
		return e.length === 0 ? [] : (await this.db.profiles.bulkGet(e)).map((e) => e ?? null);
	}
	async put(e, t) {
		e && await this.db.profiles.put(tn(e, t, this.now));
	}
	async upsertCandidate(e, t) {
		return this.db.transaction("rw", this.db.profiles, async () => {
			let n = await this.db.profiles.get(e) ?? null;
			if (!an(e, t)) return sn("rejected-invalid", n);
			if (!n || !rn(n)) {
				let r = on(e, t, this.now());
				return await this.db.profiles.put(r), sn(n ? "replaced" : "inserted", r);
			}
			let r = Qt(n, t);
			if (r === "candidate-older") return sn("rejected-older", n);
			if (r === "candidate-loses-tie-break") return sn("rejected-tie-break", n);
			if (r === "candidate-newer" || r === "candidate-wins-tie-break") {
				let n = on(e, t, this.now());
				return await this.db.profiles.put(n), sn("replaced", n);
			}
			let i = nn(n.profileRelays, t.profile.profileRelays, t.observedRelays), a = Math.max(n.fetchedAt, t.fetchedAt), o = n.nip05 === void 0 ? t.profile.nip05 : n.nip05;
			if (a === n.fetchedAt && o === n.nip05 && Be(n.profileRelays, i)) return sn("kept-existing", n);
			let s = {
				...n,
				...o !== void 0 && { nip05: o },
				profileRelays: i,
				fetchedAt: a,
				updatedAt: this.now(),
				schemaVersion: $t
			};
			return await this.db.profiles.put(s), sn("merged-same-event", s);
		});
	}
	async delete(e) {
		if (e) {
			await this.db.profiles.delete(e);
			try {
				this.getStorage().removeItem(Te.NOSTR_PROFILE + e);
			} catch {}
		}
	}
}();
function un(e) {
	let t = qe(), n = t ? [] : G.sanitizeExternalRelayUrls(oe), r = new Set(n), i = G.sanitizeExternalRelayUrls(e.contextualRelays).filter((e) => !r.has(e)).slice(0, t ? void 0 : e.contextualRelayLimit), a = new Set(i);
	return {
		bootstrap: n,
		contextual: i,
		fallback: t ? [] : G.sanitizeExternalRelayUrls([...ae, ...e.fallbackRelays ?? []]).filter((e) => !r.has(e) && !a.has(e))
	};
}
function dn(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = G.sanitizeExternalRelayUrls(t[r]);
		if (e.length === 0) continue;
		let i = JSON.stringify([...e].sort((e, t) => e.localeCompare(t))), a = n.get(i);
		a ? a.pubkeys.push(r) : n.set(i, {
			relays: e,
			pubkeys: [r]
		});
	}
	return Array.from(n.values());
}
var fn = 3e5, pn = 18e5, mn = 6e4, hn = 30, gn = 4e3, _n = 12, vn = 50, yn = 2, bn = 600, Q = S({}), xn = /* @__PURE__ */ new Map(), Sn = /* @__PURE__ */ new Map(), Cn = /* @__PURE__ */ new Map(), wn = /* @__PURE__ */ new Map(), Tn = [], En = null, Dn = /* @__PURE__ */ new Map();
function On(e) {
	return !e.signal?.aborted;
}
async function kn(e, t, n) {
	if (t.signal?.aborted) return null;
	let r = Dn.get(e);
	(!r || r.abort.signal.aborted) && (r = {
		abort: new AbortController(),
		consumers: /* @__PURE__ */ new Set()
	}, Dn.set(e, r));
	let i = {}, a = r;
	r.consumers.add(i);
	let o = () => {
		a.consumers.delete(i), a.consumers.size || a.abort.abort();
	};
	t.signal?.addEventListener("abort", o, { once: !0 });
	try {
		let i = nr(e, {
			...t,
			signal: r.abort.signal
		}, n);
		return t.signal ? await new Promise((e, n) => {
			let r = () => e(null);
			t.signal.addEventListener("abort", r, { once: !0 }), i.then((n) => {
				t.signal.removeEventListener("abort", r), e(t.signal?.aborted ? null : n);
			}, (e) => {
				t.signal.removeEventListener("abort", r), n(e);
			});
		}) : await i;
	} finally {
		let n = () => {
			t.signal?.removeEventListener("abort", o), o(), !a.consumers.size && Dn.get(e) === a && Dn.delete(e);
		};
		a.followup ? a.followup.then(n, n) : n();
	}
}
function $() {
	return Date.now();
}
function An() {
	return Math.floor($() / 1e3);
}
function jn(e) {
	return e ? {
		name: e.name,
		displayName: e.displayName,
		picture: e.picture
	} : null;
}
function Mn(e = []) {
	return G.sanitizeExternalRelayUrls(e);
}
function Nn(e = []) {
	return Mn(e).slice(0, _n);
}
function Pn(e) {
	return e.flatMap((e) => {
		let t = [];
		for (let n = 0; n < e.pubkeys.length; n += vn) t.push({
			relays: e.relays,
			pubkeys: e.pubkeys.slice(n, n + vn)
		});
		return t;
	});
}
async function Fn(e, t, n) {
	let r = Array(e.length), i = 0, a = Array.from({ length: Math.min(t, e.length) }, async () => {
		for (; i < e.length;) {
			let t = i;
			i += 1, r[t] = await n(e[t]);
		}
	});
	return await Promise.all(a), r;
}
function In(e, t) {
	return e.expireAtMs <= t;
}
function Ln(e, t) {
	return e.staleAtMs <= t;
}
function Rn(e, t) {
	return e.status === "negative" && !!e.negativeUntilMs && e.negativeUntilMs > t;
}
function zn(e, t) {
	return typeof e.fetchedAt == "number" && Number.isFinite(e.fetchedAt) ? e.fetchedAt : t;
}
function Bn(e, t, n = !0) {
	if (R(Q, {
		...D(Q),
		[e]: t
	}), !n) return;
	let r = wn.get(e);
	if (r && r.size !== 0) for (let e of r) e(t.profile);
}
function Vn(e) {
	let t = $();
	Bn(e, {
		pubkey: e,
		status: "negative",
		profile: null,
		profileSummary: null,
		metadataRaw: null,
		fetchedAtMs: t,
		sourceEventCreatedAtSec: null,
		sourceEventId: null,
		staleAtMs: t + mn,
		expireAtMs: t + mn,
		negativeUntilMs: t + mn,
		sourceRelay: null,
		lastValidatedAtMs: t,
		persistence: "persisted"
	});
}
function Hn(e) {
	let t = $(), n = e.fetchedAtMs ?? t, r = {
		...e.profile,
		fetchedAt: e.profile.fetchedAt ?? n,
		updatedAtFromEvent: e.sourceEventCreatedAtSec ?? e.profile.updatedAtFromEvent
	};
	Bn(e.pubkey, {
		pubkey: e.pubkey,
		status: "hit",
		profile: r,
		profileSummary: jn(r),
		metadataRaw: e.metadataRaw,
		fetchedAtMs: n,
		sourceEventCreatedAtSec: e.sourceEventCreatedAtSec,
		sourceEventId: e.sourceEventId ?? null,
		staleAtMs: e.persistence === "temporary" ? t : n + fn,
		expireAtMs: Math.max(n, t) + pn,
		negativeUntilMs: null,
		sourceRelay: e.sourceRelay,
		lastValidatedAtMs: n,
		persistence: e.persistence ?? "persisted"
	}, e.notifySubscribers ?? !0);
}
function Un(e, t) {
	if (!e) return !1;
	let n = e.profileRelays ?? [], r = t.profileRelays ?? [];
	return e.name === t.name && e.displayName === t.displayName && e.nip05 === t.nip05 && e.picture === t.picture && e.npub === t.npub && e.nprofile === t.nprofile && n.length === r.length && n.every((e, t) => e === r[t]);
}
function Wn(e, t) {
	return D(Q)[e]?.profile ?? t.find((e) => e.existingSnapshot)?.existingSnapshot ?? null;
}
function Gn(e, t) {
	let n = D(Q)[e];
	if (n?.profile) return n.profile;
	let r = zn(t, $());
	return Hn({
		pubkey: e,
		profile: t,
		metadataRaw: null,
		sourceEventCreatedAtSec: t.updatedAtFromEvent ?? null,
		sourceEventId: null,
		sourceRelay: null,
		fetchedAtMs: r
	}), D(Q)[e]?.profile ?? t;
}
function Kn(e, t, n) {
	let r = t.acceptedProfile;
	if (!r) return null;
	let i = D(Q)[e], a = t.acceptedRecord, o = !!n.sourceEventId && n.sourceEventId === a?.sourceEventId, s = t.currentEventConfirmed || o, c = a?.fetchedAt ?? zn(r, $()), l = {
		...r,
		fetchedAt: r.fetchedAt ?? c,
		updatedAtFromEvent: a?.updatedAtFromEvent ?? r.updatedAtFromEvent
	};
	return Hn({
		pubkey: e,
		profile: l,
		metadataRaw: s ? n.metadataRaw : null,
		sourceEventCreatedAtSec: a?.updatedAtFromEvent ?? r.updatedAtFromEvent ?? null,
		sourceEventId: a?.sourceEventId ?? (s ? n.sourceEventId : null),
		sourceRelay: s ? n.sourceRelay : null,
		fetchedAtMs: c,
		persistence: "persisted",
		notifySubscribers: !Un(i?.profile ?? null, l)
	}), D(Q)[e]?.profile ?? r;
}
async function qn(e) {
	let t = D(Q)[e];
	if (t?.persistence !== "temporary" || !t.profile || !t.sourceEventId || t.sourceEventCreatedAtSec === null) return {
		profile: t?.profile ?? null,
		acceptedRecord: null,
		persistence: t?.persistence ?? null,
		dbError: !1
	};
	try {
		let n = Nn([...t.profile.profileRelays ?? [], ...t.sourceRelay ? [t.sourceRelay] : []]), r = await ln.upsertCandidate(e, {
			pubkeyHex: e,
			profile: t.profile,
			sourceEventId: t.sourceEventId,
			updatedAtFromEvent: t.sourceEventCreatedAtSec,
			observedRelays: n,
			fetchedAt: t.fetchedAtMs
		});
		return r.acceptedProfile && r.acceptedRecord ? {
			profile: Kn(e, r, t),
			acceptedRecord: r.acceptedRecord,
			persistence: "persisted",
			dbError: !1
		} : {
			profile: t.profile,
			acceptedRecord: null,
			persistence: "temporary",
			dbError: !1
		};
	} catch {
		return {
			profile: t.profile,
			acceptedRecord: null,
			persistence: "temporary",
			dbError: !0
		};
	}
}
function Jn(e, t) {
	let n = G.sanitizeExternalRelayUrls([...t.profile?.profileRelays ?? [], ...t.observedRelays]), r = {
		...t.profile,
		profileRelays: n.length > 0 ? n : void 0
	};
	return Hn({
		pubkey: e,
		profile: r,
		metadataRaw: t.metadataRaw,
		sourceEventCreatedAtSec: t.sourceEventCreatedAtSec,
		sourceEventId: t.sourceEventId,
		sourceRelay: t.sourceRelay,
		persistence: "temporary"
	}), D(Q)[e]?.profile ?? r;
}
function Yn(e, t, n = !0) {
	let r = D(Q)[e];
	if (!r) return;
	let i = $();
	Bn(e, {
		...r,
		status: t,
		lastValidatedAtMs: i
	}, n);
}
function Xn() {
	let e = $(), t = Object.entries(D(Q)).filter(([, t]) => !In(t, e));
	t.length !== Object.keys(D(Q)).length && R(Q, Object.fromEntries(t));
}
function Zn(e) {
	try {
		let t = JSON.parse(e.content), n = e.relay ? [e.relay.endsWith("/") ? e.relay : `${e.relay}/`] : [], r = typeof t.picture == "string" ? t.picture : "", i = r ? ue(r, {
			forceRemote: !1,
			navigatorOnline: !0
		}) : "", a = {
			name: typeof t.name == "string" ? t.name : "",
			displayName: typeof t.display_name == "string" ? t.display_name : "",
			nip05: vt(t.nip05),
			picture: i,
			npub: ke(e.pubkey),
			nprofile: Oe(e.pubkey, n, e.writeRelays),
			profileRelays: n.length > 0 ? n : void 0
		};
		return a.fetchedAt = $(), a.updatedAtFromEvent = e.createdAtSec, a;
	} catch {
		return null;
	}
}
async function Qn(e, t, n, r, i, a, o = [], s) {
	let c = Array.from(new Set(t.filter((e) => !!e))), l = {};
	for (let e of c) l[e] = {
		profile: null,
		metadataRaw: null,
		sourceEventCreatedAtSec: null,
		sourceEventId: null,
		sourceRelay: null,
		observedRelays: [],
		rejectedFutureTimestamp: !1,
		parseError: !1,
		networkError: !1,
		timedOut: !1
	};
	return c.length === 0 || o.length > 0 && o.every((e) => e.aborted) || await new Promise((t) => {
		let u = Ye(), d = !1, f = null, p = null, m = () => {
			d || (d = !0, o.forEach((e) => e.removeEventListener("abort", h)), f?.unsubscribe(), p?.unsubscribe(), t());
		}, h = () => {
			o.every((e) => e.aborted) && m();
		};
		o.forEach((e) => e.addEventListener("abort", h));
		let g = () => {
			for (let e of c) l[e] = {
				...l[e],
				networkError: !0
			};
		}, _ = new Set(n), v = (e) => {
			_.has(e.from) && (e.state === "error" || e.state === "rejected" || e.state === "terminated") && g();
		};
		for (let t of _) {
			let n = e.getRelayStatus?.(t);
			(n?.connection === "error" || n?.connection === "rejected" || n?.connection === "terminated") && g();
		}
		let y = (e) => {
			let t = e.event?.created_at;
			if (typeof t != "number") return !1;
			let n = t <= An() + bn;
			if (!n) {
				let t = e.event?.pubkey;
				t && l[t] && (l[t] = {
					...l[t],
					rejectedFutureTimestamp: !0
				});
			}
			return n;
		};
		try {
			p = e.createConnectionStateObservable?.().subscribe({ next: v }) ?? null;
			let t = Xe(e, u, { on: { relays: n } }, {
				timeoutMs: i,
				deadlineAt: s,
				onEnd: (e) => {
					if (!e.complete) for (let e of c) l[e] = {
						...l[e],
						timedOut: !0
					};
				}
			});
			f = (typeof t.pipe == "function" ? t.pipe(Fe(y)) : t).subscribe({
				next: (e) => {
					if (!y(e)) return;
					let t = e.event;
					if (!t || t.kind !== 0 || !t.pubkey || !c.includes(t.pubkey)) return;
					let n = l[t.pubkey];
					if (typeof t.created_at != "number" || typeof t.id != "string") return;
					let i = typeof e.from == "string" ? e.from : null;
					if (n.sourceEventCreatedAtSec === t.created_at && n.sourceEventId === t.id) {
						l[t.pubkey] = {
							...n,
							observedRelays: i ? [...n.observedRelays, i] : n.observedRelays
						};
						return;
					}
					if (n.sourceEventCreatedAtSec !== null && (t.created_at < n.sourceEventCreatedAtSec || t.created_at === n.sourceEventCreatedAtSec && n.sourceEventId !== null && t.id > n.sourceEventId)) return;
					let a = Zn({
						pubkey: t.pubkey,
						content: t.content ?? "",
						createdAtSec: t.created_at,
						relay: i,
						writeRelays: r[t.pubkey] ?? []
					});
					a ? l[t.pubkey] = {
						profile: a,
						metadataRaw: t.content ?? null,
						sourceEventCreatedAtSec: t.created_at,
						sourceEventId: t.id,
						sourceRelay: i,
						observedRelays: i ? [i] : [],
						rejectedFutureTimestamp: !1,
						parseError: !1,
						networkError: !1,
						timedOut: n.timedOut
					} : l[t.pubkey] = {
						...n,
						parseError: !0
					};
				},
				complete: () => {
					m();
				},
				error: () => {
					g(), m();
				}
			}), u.emit({
				kinds: [0],
				authors: c,
				until: An() + bn,
				limit: Math.max(24, c.length * 4)
			}), u.over(), a?.(c);
		} catch {
			g(), m();
		}
	}), l;
}
async function $n(e, t, n) {
	if (t.profile && t.sourceEventId !== null && t.sourceEventCreatedAtSec !== null) try {
		let r = await ln.upsertCandidate(e, {
			pubkeyHex: e,
			profile: t.profile,
			sourceEventId: t.sourceEventId,
			updatedAtFromEvent: t.sourceEventCreatedAtSec,
			observedRelays: t.observedRelays,
			fetchedAt: zn(t.profile, $())
		});
		if (!n.some(On)) return {
			profile: null,
			stopReason: "persistence-unavailable",
			parseError: !1,
			rejectedFutureTimestamp: !1,
			networkError: !1,
			transientFailure: !0
		};
		let i = Kn(e, r, t);
		return {
			profile: i,
			stopReason: r.currentEventConfirmed && i !== null ? "current-event-confirmed" : null,
			parseError: !1,
			rejectedFutureTimestamp: !1,
			networkError: !1,
			transientFailure: t.networkError || t.timedOut
		};
	} catch {
		let r = Wn(e, n);
		return {
			profile: r ? Gn(e, r) : Jn(e, t),
			stopReason: "persistence-unavailable",
			parseError: !1,
			rejectedFutureTimestamp: !1,
			networkError: !1,
			transientFailure: t.networkError || t.timedOut
		};
	}
	return {
		profile: Wn(e, n),
		stopReason: null,
		parseError: t.parseError,
		rejectedFutureTimestamp: t.rejectedFutureTimestamp,
		networkError: t.networkError,
		transientFailure: t.networkError || t.timedOut
	};
}
async function er() {
	let e = Tn.filter((e) => On(e) ? !0 : (e.resolve(null), !1));
	if (Tn = [], En = null, e.length === 0) return;
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.rxNostr) ?? [];
		e.push(n), t.set(n.rxNostr, e);
	}
	for (let e of t.values()) {
		let t = /* @__PURE__ */ new Map(), n = {}, r = {}, i = {};
		for (let a of e) {
			let e = t.get(a.pubkey) ?? [];
			e.push(a), t.set(a.pubkey, e), r[a.pubkey] = Mn([...r[a.pubkey] ?? [], ...a.relays]), i[a.pubkey] = Nn([...i[a.pubkey] ?? [], ...a.fallbackRelays]);
			let o = /* @__PURE__ */ new Set([...n[a.pubkey] ?? [], ...a.writeRelays]);
			n[a.pubkey] = Array.from(o);
		}
		let a = (e) => (t.get(e) ?? []).some(On), o = Array.from(t.keys()), s = Object.fromEntries(o.map((e) => {
			let t = un({
				contextualRelays: r[e] ?? [],
				fallbackRelays: i[e] ?? [],
				contextualRelayLimit: _n
			}), a = /* @__PURE__ */ new Set([...t.bootstrap, ...n[e] ?? []]);
			return t.contextual = t.contextual.filter((e) => !a.has(e)), t.fallback = t.fallback.filter((e) => !a.has(e)), [e, t];
		})), c = un({
			contextualRelays: [],
			contextualRelayLimit: _n
		}), l = new Set(o), u = {}, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [
			"bootstrap",
			"contextual",
			"fallback"
		], g = $() + 6e3, _ = (e, t) => e === "bootstrap" ? dn(t, Object.fromEntries(t.map((e) => [e, G.sanitizeExternalRelayUrls([...c.bootstrap, ...n[e] ?? []])]))) : dn(t, Object.fromEntries(t.map((t) => [t, s[t][e]])));
		try {
			for (let r of h) {
				if ($() >= g) {
					for (let e of l) p.add(e);
					break;
				}
				let i = await Fn(Pn(_(r, Array.from(l).filter(a))), yn, async (r) => {
					let i = r.pubkeys.filter((e) => a(e) && l.has(e));
					return i.length === 0 ? null : {
						activeTargets: i,
						results: await Qn(e[0].rxNostr, i, r.relays, n, gn, (e) => {
							for (let t of e) m.add(t);
						}, i.flatMap((e) => (t.get(e) ?? []).flatMap((e) => e.signal ? [e.signal] : [])), g)
					};
				});
				for (let e of i) if (e) for (let n of e.activeTargets) {
					if (!a(n)) {
						l.delete(n);
						continue;
					}
					let r = t.get(n) ?? [], i = await $n(n, e.results[n], r);
					u[n] = i.profile, i.parseError && d.add(n), i.rejectedFutureTimestamp && f.add(n), i.transientFailure && p.add(n), i.stopReason !== null && l.delete(n);
				}
			}
			for (let e of l) {
				if (!a(e)) continue;
				let n = Wn(e, t.get(e) ?? []);
				d.has(e) ? Yn(e, "parse-error") : f.has(e) ? Yn(e, "invalid-future-ts") : !n && m.has(e) && !p.has(e) && Vn(e), u[e] = n ? Gn(e, n) : null;
			}
			for (let [e, n] of t.entries()) for (let t of n) t.resolve(On(t) ? u[e] ?? null : null);
		} catch {
			for (let [e, n] of t.entries()) {
				let t = Wn(e, n);
				for (let r of n) r.resolve(On(r) && t ? Gn(e, t) : null);
			}
		}
	}
}
function tr(e, t, n, r, i, a, o) {
	return o?.aborted ? Promise.resolve(null) : new Promise((s, c) => {
		let l = () => {
			Tn = Tn.filter((e) => e.signal !== o), !Tn.length && En && (clearTimeout(En), En = null), s(null);
		};
		o?.addEventListener("abort", l, { once: !0 }), Tn.push({
			signal: o,
			rxNostr: t,
			pubkey: e,
			relays: [...n],
			fallbackRelays: [...r],
			writeRelays: [...i],
			existingSnapshot: a,
			resolve: (e) => {
				o?.removeEventListener("abort", l), s(e);
			},
			reject: c
		}), !En && (En = setTimeout(() => {
			er();
		}, hn));
	});
}
async function nr(e, t, n = void 0) {
	if (t.signal?.aborted || !e || !t.rxNostr) return null;
	let r = Sn.get(e)?.signal?.aborted;
	r && Cn.delete(e);
	let i = r ? void 0 : xn.get(e);
	if (i) {
		let n = Sn.get(e);
		if (n && t.rxNostr === n.rxNostr) {
			let r = new Set(Nn(n.writeRelays ?? []));
			if (Nn(t.writeRelays ?? []).filter((e) => !r.has(e)).length > 0) {
				let n = Cn.get(e) ?? {};
				Cn.set(e, {
					rxNostr: t.rxNostr,
					forceRefresh: !0,
					allowBackgroundRefresh: t.allowBackgroundRefresh,
					writeRelays: Mn([...n.writeRelays ?? [], ...t.writeRelays ?? []]),
					additionalRelays: Mn([...n.additionalRelays ?? [], ...t.additionalRelays ?? []]),
					fallbackRelays: Mn([...n.fallbackRelays ?? [], ...t.fallbackRelays ?? []])
				});
			}
		}
		return i;
	}
	let a = (async () => {
		let r = n;
		if (r === void 0) try {
			r = await ln.get(e);
		} catch {
			r = null;
		}
		if (t.signal?.aborted) return null;
		let i = await qn(e);
		if (t.signal?.aborted) return null;
		let a = i.profile ?? D(Q)[e]?.profile ?? r, o = Mn([...t.additionalRelays ?? [], ...a?.profileRelays ?? []]);
		return tr(e, t.rxNostr, o, Nn(t.fallbackRelays ?? []), Nn(t.writeRelays ?? []), a, t.signal);
	})().finally(() => {
		if (xn.get(e) !== a) return;
		xn.delete(e), Sn.delete(e);
		let n = Cn.get(e);
		if (Cn.delete(e), Xn(), !t.signal?.aborted && n?.rxNostr && (n.writeRelays?.length ?? 0) > 0) {
			let r = nr(e, {
				...n,
				signal: t.signal
			}), i = Dn.get(e);
			i && i.abort.signal === t.signal && (i.followup = r);
		}
	});
	return Sn.set(e, t), xn.set(e, a), a;
}
async function rr(e, t, n) {
	if (t.signal?.aborted) return null;
	let r = $(), i = D(Q)[e];
	if (!t.forceRefresh && i && !In(i, r)) {
		if (Rn(i, r)) return null;
		if (i.profile && i.persistence === "temporary") return t.allowBackgroundRefresh !== !1 && t.rxNostr && (kn(e, t, n ? i.profile : void 0), Yn(e, "stale", !1)), i.profile;
		if (i.profile && !Ln(i, r)) return i.profile;
		if (i.profile) return t.allowBackgroundRefresh !== !1 && t.rxNostr && (kn(e, t, n ? i.profile : void 0), Yn(e, "stale")), i.profile;
	}
	if (!t.forceRefresh && !n) {
		let n = await ln.get(e);
		if (t.signal?.aborted) return null;
		if (n) {
			let i = zn(n, r);
			Hn({
				pubkey: e,
				profile: n,
				metadataRaw: null,
				sourceEventCreatedAtSec: n.updatedAtFromEvent ?? null,
				sourceRelay: null,
				fetchedAtMs: i
			});
			let a = D(Q)[e];
			return a && Ln(a, r) && t.allowBackgroundRefresh !== !1 && t.rxNostr && (kn(e, t, n), Yn(e, "stale")), n;
		}
	}
	return t.rxNostr ? await kn(e, t, n ? D(Q)[e]?.profile ?? null : void 0) : null;
}
async function ir(e, t = {}) {
	return rr(e, t, !1);
}
async function ar(e) {
	return e ? rr(e, { allowBackgroundRefresh: !1 }, !1) : null;
}
async function or(e, t = {}) {
	if (t.signal?.aborted) return {};
	let n = Array.from(new Set(e.filter((e) => !!e)));
	if (n.length === 0) return {};
	if (!t.forceRefresh) {
		let e = $(), r = n.filter((t) => {
			let n = D(Q)[t];
			return !n || In(n, e);
		});
		if (r.length > 0) try {
			let n = await ln.bulkGetRecords(r);
			if (t.signal?.aborted) return {};
			n.forEach((t, n) => {
				if (!t) return;
				let i = en(t);
				Hn({
					pubkey: r[n],
					profile: i,
					metadataRaw: null,
					sourceEventCreatedAtSec: i.updatedAtFromEvent ?? null,
					sourceEventId: t.sourceEventId ?? null,
					sourceRelay: null,
					fetchedAtMs: zn(i, e)
				});
			});
		} catch {}
	}
	let r = await Promise.all(n.map(async (e) => {
		let n = t.relayOptionsByPubkey?.[e];
		return [e, await rr(e, {
			rxNostr: t.rxNostr,
			signal: t.signal,
			additionalRelays: Mn([...n?.additionalRelays ?? [], ...t.additionalRelays ?? []]),
			fallbackRelays: Mn([...n?.fallbackRelays ?? [], ...t.fallbackRelays ?? []]),
			writeRelays: Mn([...n?.writeRelays ?? [], ...t.writeRelays ?? []]),
			forceRefresh: t.forceRefresh,
			allowBackgroundRefresh: t.allowBackgroundRefresh
		}, !t.forceRefresh)];
	}));
	return Object.fromEntries(r);
}
async function sr(e) {
	return or(e, { allowBackgroundRefresh: !1 });
}
function cr(e, t) {
	let n = wn.get(e) ?? /* @__PURE__ */ new Set();
	n.add(t), wn.set(e, n);
	let r = D(Q)[e];
	return r && t(r.profile), () => {
		let n = wn.get(e);
		n && (n.delete(t), n.size === 0 && wn.delete(e));
	};
}
function lr(e) {
	return D(Q)[e] ?? null;
}
function ur(e, t) {
	let n = Array.from(new Set(e.filter((e) => !!e))).map((e) => cr(e, (n) => t(e, n)));
	return () => {
		for (let e of n) e();
	};
}
var dr = {
	getProfile: ir,
	getProfiles: or,
	getCachedProfile: ar,
	getCachedProfiles: sr,
	getReactiveEntry: lr,
	subscribe: cr,
	subscribeProfiles: ur
}, fr = Symbol("profileMentionPreview");
function pr(e) {
	k(fr, e);
}
function mr() {
	return g(fr);
}
function hr(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function gr({ getShow: e, getRxNostr: t, profileCache: n = dr, logger: r = console }) {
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
		let a = G.sanitizeExternalRelayUrls(r), l = i.get(t);
		if (l) {
			let e = G.mergeRelayConfigs(l.relayHints, a);
			return hr(l.relayHints, e) || (l.relayHints = e, l.pending ? l.refreshQueued = !0 : c(l, !0)), l.lastProfile;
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
var _r = /:([^\s:]+):/g;
function vr(e) {
	return e.nextUntil === null ? !1 : e.status === "success" ? e.hasMore : e.events.length > 0;
}
function yr(e, t) {
	return e ? {
		status: e.name ? "resolved" : "failed",
		name: e.name
	} : {
		status: t ? "loading" : "failed",
		name: null
	};
}
function br(e, t) {
	return G.sanitizeExternalRelayUrls([
		...e?.channelRelayHints ?? [],
		...e?.fetchedRelays ?? [],
		...e?.relayHints ?? [],
		...e?.acceptedRelays ?? [],
		...t?.relayHints ?? [],
		...t?.relays ?? []
	], { limit: 8 });
}
function xr(e, t, n) {
	let r = Math.max(1, Math.ceil(t / n));
	return t === 0 ? 1 : Math.min(e, r);
}
var Sr = {
	hour: "numeric",
	minute: "2-digit"
}, Cr = {
	month: "numeric",
	day: "numeric",
	...Sr
}, wr = {
	year: "numeric",
	month: "numeric",
	day: "numeric"
}, Tr = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
}, Er = {
	month: "numeric",
	day: "numeric",
	weekday: "short"
}, Dr = {
	year: "numeric",
	month: "numeric"
}, Or = /* @__PURE__ */ new Map();
function kr(e, t) {
	let n = Or.get(t);
	n || (n = /* @__PURE__ */ new Map(), Or.set(t, n));
	let r = e ?? "", i = n.get(r);
	return i || (i = new Intl.DateTimeFormat(e ?? void 0, t), n.set(r, i)), i;
}
function Ar(e, t = Date.now()) {
	let n = new Date(e), r = new Date(t);
	return Nr(n, r) ? kr(void 0, Sr).format(n) : n.getFullYear() === r.getFullYear() ? kr(void 0, Cr).format(n) : kr(void 0, wr).format(n);
}
function jr(e, t) {
	return kr(t, Tr).format(new Date(e));
}
function Mr(e, t, n = Date.now()) {
	let r = new Date(e), i = new Date(n);
	return Nr(r, i) ? Ir(0, t) : Pr(r, i) ? Ir(-1, t) : r.getFullYear() === i.getFullYear() ? kr(t, Er).format(r) : kr(t, Dr).format(r);
}
function Nr(e, t) {
	return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function Pr(e, t) {
	let n = new Date(t);
	return n.setHours(0, 0, 0, 0), n.setDate(n.getDate() - 1), Nr(e, n);
}
var Fr = /* @__PURE__ */ new Map();
function Ir(e, t) {
	let n = t ?? "", r = Fr.get(n);
	return r || (r = new Intl.RelativeTimeFormat(t ?? void 0, { numeric: "auto" }), Fr.set(n, r)), r.format(e, "day");
}
function Lr(e) {
	return e.trim() || " ";
}
function Rr(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = nt(r.url);
		if (!e || n.has(e)) continue;
		n.add(e);
		let i = rt({
			url: r.url,
			mimeType: r.mimeType
		});
		t.push({
			...r,
			url: e,
			id: e,
			normalizedUrl: e,
			kind: i === "image" || i === "video" ? i : "other"
		});
	}
	return t;
}
function zr(e) {
	return e.map((e) => ({
		id: e.id,
		src: e.url,
		alt: e.alt,
		type: "image",
		dim: e.dim
	}));
}
function Br(e) {
	let t = e.fallback ?? (e.kind === "video" ? "16 / 9" : "1 / 1"), n = Wr(e.dim);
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
function Vr(e) {
	return e.hasFetchFailed ? "error" : e.previewObjectUrl ? "ready" : e.cached || e.isLoadingPreview ? "cache-materializing" : e.isCaching ? "loading" : (e.hasResolvedCache, e.hasMetadataHint ? "placeholder" : "unknown");
}
function Hr(e) {
	let t = Rr(e), n = t.filter((e) => e.kind === "image");
	return {
		items: t,
		images: n,
		videos: t.filter((e) => e.kind === "video"),
		others: t.filter((e) => e.kind === "other"),
		fullscreenMediaItems: zr(n)
	};
}
function Ur(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e) for (let e of r.media) {
		let r = tt(e.url);
		r && !n.has(r) && (n.add(r), t.push(e.url));
	}
	return t;
}
function Wr(e) {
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
function Gr(e) {
	let t = Lr(e.content), n = Et(e.tags), r = ri(e.media ?? []), i = [], a = /* @__PURE__ */ new Set(), o = ti(t, Zr(e.tags), n), s = Xr(bt(t), o), c = [...o.map((e) => ({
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
	for (let { start: e, end: o, segment: s } of c) ni(t.slice(l, e), i, n, r, a), i.push(s), l = o;
	return ni(t.slice(l), i, n, r, a), i.length === 0 && i.push({
		type: "text",
		text: t
	}), {
		segments: i,
		emojiUrls: [...a]
	};
}
var Kr = new Set(Array.from("。、．，,.!?！？…:;：；\"'”’」』）)]】〕〉》")), qr = /https?:\/\//i, Jr = /^[A-Za-z0-9_]$/, Yr = /^(?:nostr:|https?:\/\/)/i;
function Xr(e, t) {
	let n = 0;
	return e.filter((e) => {
		for (; t[n] && t[n].end <= e.start;) n++;
		let r = t[n];
		return !r || e.end <= r.start;
	});
}
function Zr(e) {
	return new Set(e.flatMap((e) => e[0] === "t" && typeof e[1] == "string" && e[1] ? [e[1].toLowerCase()] : []));
}
function Qr(e, t) {
	let n = null;
	for (let r of t) {
		if (r.length > e.length || n && r.length <= n.length) continue;
		let t = e.slice(0, r.length);
		if (t.toLowerCase() !== r) continue;
		let i = t.at(-1) ?? "", a = e.charAt(r.length);
		a && Jr.test(i) && Jr.test(a) && !Yr.test(e.slice(r.length, r.length + 8)) || (n = t);
	}
	return n;
}
function $r(e) {
	let t = e.length;
	for (; t > 0 && Kr.has(e.charAt(t - 1));) t--;
	return e.slice(0, t);
}
function ei(e, t, n) {
	let r = Qr(e, t);
	if (r) return r;
	let i = e;
	for (let t of e.matchAll(_r)) {
		let r = Ct(t[1] ?? "");
		if (r && n.has(r)) {
			i = e.slice(0, t.index);
			break;
		}
	}
	let a = i.search(qr);
	if (a >= 0 && (i = i.slice(0, a)), i.endsWith(":")) {
		let e = i.lastIndexOf(":", i.length - 2);
		e >= 0 && e < i.length - 2 && (i = i.slice(0, e));
	}
	return $r(i);
}
function ti(e, t, n) {
	let r = [];
	for (let i of e.matchAll(new RegExp(Ee.source, "g"))) {
		let e = ei(i[1] ?? "", t, n);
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
function ni(e, t, n, r, i) {
	let a = 0;
	for (let o of e.matchAll(_r)) {
		let s = o.index ?? -1, c = o[1] ?? "", l = o[0] ?? "";
		if (s < 0 || !l) continue;
		let u = Ct(c), d = u ? n.get(u) : void 0;
		d && (s > a && ii(t, e.slice(a, s), r), t.push({
			type: "emoji",
			shortcode: d.shortcode,
			shortcodeLower: u,
			rawShortcodeText: l,
			url: d.url
		}), i.add(d.url), a = s + l.length);
	}
	ii(t, e.slice(a), r);
}
function ri(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = tt(n.url);
		e && !t.has(e) && t.set(e, n);
	}
	return t;
}
function ii(e, t, n) {
	if (!t) return;
	let r = 0;
	for (let i of it(t)) {
		if (!i.isValidHttpUrl || !i.href) continue;
		let a = tt(i.displayText), o = n.get(a);
		ai(e, t.slice(r, i.candidateStart)), o ? e.push({
			type: "media",
			url: i.displayText,
			normalizedUrl: a,
			media: o
		}) : e.push({
			type: "link",
			text: i.displayText,
			href: i.href
		}), ai(e, i.trailingText), r = i.candidateEnd;
	}
	r < t.length && ai(e, t.slice(r));
}
function ai(e, t) {
	if (!t) return;
	let n = e[e.length - 1];
	n?.type === "text" ? n.text += t : e.push({
		type: "text",
		text: t
	});
}
function oi(e, t) {
	let n = t.find((e) => e[0] === "content-warning");
	return n && n.length > 2 ? n[2] : e;
}
function si(e) {
	let t = e.tags.find((e) => e[0] === "content-warning"), n = t !== void 0 && t.length > 2, r = e.resolvedBody ? e.sourceContent : oi(e.sourceContent, e.tags), i = e.displayContent ?? r, a = Me({
		content: r,
		tags: e.tags
	}), o = e.media === void 0 ? a : n ? [...e.media, ...a.filter((t) => !e.media.some((e) => e.url === t.url))] : e.media, s = Gr({
		content: i,
		tags: e.tags,
		media: o
	}), c = Hr([...(i === r ? s.segments : Gr({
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
		kind: e.kind
	};
}
function ci(e, t, n = t) {
	return si({
		kind: e.kind,
		sourceContent: t,
		displayContent: n,
		tags: e.sourceTags,
		resolvedBody: !0
	});
}
var li = /nostr:[^\s<>"']+/gi, ui = /[),.!?:;\]\u3001\u3002\uff01\uff08\uff09\uff0c\uff0e\uff1a\uff1b\u300d\u300f\u3011]+$/u, di = /^[\s),.!?:;\]\u3001\u3002\uff01\uff08\uff09\uff0c\uff0e\uff1a\uff1b\u300d\u300f\u3011]+$/u;
function fi(e) {
	return G.sanitizeExternalRelayUrls(typeof e == "string" && e.length > 0 ? [e] : [], { limit: 1 })[0] ?? null;
}
function pi(e) {
	let t = e.match(ui);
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
function mi(e) {
	if (!e.toLowerCase().startsWith("nostr:")) return null;
	try {
		let t = U.decode(e.slice(6));
		return t.type === "note" ? t.data : t.type === "nevent" ? t.data.id : null;
	} catch {
		return null;
	}
}
function hi(e) {
	let t = e.replace(/[ \t]{2,}/g, " ").trim();
	return t.length === 0 || di.test(t) ? null : t;
}
function gi(e) {
	if (!e) return [];
	let t = /* @__PURE__ */ new Map();
	for (let n of e.tags) {
		if (!Array.isArray(n) || n[0] !== "q") continue;
		let e = n[1];
		if (!ie(e)) continue;
		let r = fi(n[2]), i = ie(n[3]) ? n[3] : null, a = t.get(e);
		a ? (!a.relayHint && r && (a.relayHint = r), !a.authorHint && i && (a.authorHint = i)) : t.set(e, {
			eventId: e,
			relayHint: r,
			authorHint: i
		});
	}
	return Array.from(t.values());
}
function _i(e) {
	if (!e || typeof e.content != "string" || e.content.length === 0) return e?.content ?? "";
	let t = gi(e);
	if (t.length === 0) return e.content;
	let n = new Set(t.map((e) => e.eventId)), r = !1, i = e.content.split(/\r?\n/).map((e) => {
		if (!e) return e;
		let t = "", i = 0, a = !1;
		for (let o of e.matchAll(li)) {
			let s = o.index ?? -1, c = o[0] ?? "";
			if (s < 0 || !c) continue;
			let { uri: l, trailingText: u } = pi(c), d = mi(l);
			d && n.has(d) && (a = !0, r = !0, t += e.slice(i, s), t += u, i = s + c.length);
		}
		return a ? (t += e.slice(i), hi(t)) : e;
	});
	return r ? i.filter((e) => e !== null).join("\n") : e.content;
}
function vi(e) {
	let t = oi(e.content, e.tags);
	return si({
		kind: e.kind,
		sourceContent: t,
		displayContent: _i({
			content: t,
			tags: e.tags
		}),
		tags: e.tags,
		resolvedBody: !0
	});
}
function yi(e) {
	return e === 1 || e === 42 || e === 1111;
}
function bi(e) {
	if (!yi(e.event.kind) || !e.event.id) return null;
	let t = J(e.event);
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
function xi(e) {
	if (!yi(e.child.kind)) return {
		valid: !1,
		reason: "unsupported-child-kind"
	};
	if (e.child.id === e.parent.eventId) return {
		valid: !1,
		reason: "self-reference"
	};
	let t = J(e.child);
	if (!ce(t)) return {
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
var Si = s("<div aria-hidden=\"true\"></div>"), Ci = {
	hash: "svelte-ohoxs0",
	code: ".blurhash-placeholder.svelte-ohoxs0 {position:absolute;inset:0;z-index:0;border-radius:inherit;overflow:hidden;background:radial-gradient(\n                circle at top left,\n                rgba(255, 255, 255, 0.2),\n                transparent 48%\n            ),\n            linear-gradient(\n                135deg,\n                color-mix(in srgb, var(--background-color, #fff) 24%, #000 76%),\n                color-mix(in srgb, var(--background-color, #fff) 8%, #000 92%)\n            );background-position:center;background-repeat:no-repeat;background-size:cover;}.blurhash-placeholder-ready.svelte-ohoxs0 {background-image:var(--blurhash-placeholder-image);}.blurhash-placeholder.svelte-ohoxs0::after {content:\"\";position:absolute;inset:0;background:linear-gradient(\n            180deg,\n            rgba(0, 0, 0, 0.08),\n            rgba(0, 0, 0, 0.28)\n        );}:root.dark .ehagaki-app-root .blurhash-placeholder.svelte-ohoxs0::after,\n    :host(.dark) .ehagaki-app-root .blurhash-placeholder.svelte-ohoxs0::after {background:linear-gradient(\n            180deg,\n            rgba(0, 0, 0, 0.14),\n            rgba(0, 0, 0, 0.38)\n        );}"
};
function wi(e, a) {
	f(a, !0), l(e, Ci);
	let o = /* @__PURE__ */ new Map(), s = F(a, "blurhash", 3, void 0), u = F(a, "className", 3, ""), p = S(null), m = t(() => D(p) ? `--blurhash-placeholder-image: url("${D(p)}");` : "");
	async function h(e) {
		let t = e.trim();
		if (!t || typeof document > "u") return null;
		let n = o.get(t);
		if (n instanceof Promise || typeof n == "string" || n === null) return n;
		let r = Promise.resolve().then(() => {
			let e = document.createElement("canvas");
			e.width = 32, e.height = 32;
			let n = e.getContext("2d");
			if (!n) return null;
			let r = n.createImageData(32, 32);
			return r.data.set(de(t, 32, 32)), n.putImageData(r, 0, 0), e.toDataURL("image/png");
		}).catch(() => null).then((e) => (o.set(t, e), e));
		return o.set(t, r), r;
	}
	L(() => {
		let e = !0, t = s()?.trim();
		if (R(p, null), t) return h(t).then((t) => {
			e && R(p, t, !0);
		}), () => {
			e = !1;
		};
	});
	var g = Si();
	let _;
	A((e, t) => {
		_ = n(g, 1, e, "svelte-ohoxs0", _, { "blurhash-placeholder-ready": t }), i(g, D(m));
	}, [() => d(`blurhash-placeholder ${u()}`.trim()), () => !!D(p)]), c(e, g), r();
}
function Ti(e) {
	return {
		url: e.url,
		alt: e.alt,
		mimeType: e.mimeType,
		blurhash: e.blurhash,
		dim: e.dim,
		kind: rt({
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
function Ei(e, t) {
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
function Di(e) {
	let t = w({ items: [] }), n = /* @__PURE__ */ new Map(), r = 0, i = "", a = !1;
	function o(e) {
		let t = Ti(e), r = Z.getCachedMediaDescriptorSnapshot(e.url);
		if (r === void 0) return t;
		if (r === null) return {
			...t,
			hasResolvedCache: !0
		};
		if (r.kind !== "image" && r.kind !== "video") return {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			mimeType: r.mimeType,
			kind: r.kind,
			size: r.size,
			source: r.source
		};
		let i = Z.getCachedMediaObjectUrlSnapshot(e.url);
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
		let t = Ti(e);
		return t.kind !== "image" && t.kind !== "video" ? {
			...t,
			hasResolvedCache: !0
		} : {
			...t,
			hasResolvedCache: !0,
			cached: !0,
			previewObjectUrl: e.url
		};
	}
	function c(e) {
		let t = n.get(e);
		t && (Z.revokeObjectUrl(t), n.delete(e));
	}
	function l() {
		for (let e of n.values()) Z.revokeObjectUrl(e);
		n.clear();
	}
	function u(e, n) {
		t.items = t.items.map((t) => t.url === e ? n(t) : t);
	}
	async function d(e) {
		let { url: t, descriptor: i, loadPreview: o, expectedResolutionVersion: s } = e;
		if (o && (i.kind === "image" || i.kind === "video")) {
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
			let e = await Z.createCachedMediaObjectUrl(t);
			if (a || s !== void 0 && s !== r) {
				e && Z.revokeObjectUrl(e.objectUrl);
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
			let t = await Z.fetchAndCacheMedia({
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
				loadPreview: t.kind === "image" || t.kind === "video",
				expectedResolutionVersion: i
			});
		} catch {
			if (n.kind === "image" || n.kind === "video") {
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
	return ne(() => {
		a = !0, r += 1, l();
	}), L(() => {
		let f = e.getMedia(), p = Ei(f, Z.canUsePersistentCache());
		if (p === i) return;
		i = p;
		let m = ++r;
		if (!Z.canUsePersistentCache()) {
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
					let n = await Z.getCachedMediaDescriptor(e.url);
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
						loadPreview: n.kind === "image" || n.kind === "video",
						expectedResolutionVersion: m
					});
					return;
				}
				let i = await Z.getCachedMediaDescriptor(e.url);
				if (a || m !== r) return;
				if (!i) {
					u(e.url, (e) => ({
						...e,
						hasResolvedCache: !0
					}));
					return;
				}
				if (i.kind !== "image" && i.kind !== "video") {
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
				let o = await Z.createCachedMediaObjectUrl(e.url);
				a || m !== r ? o && Z.revokeObjectUrl(o.objectUrl) : o ? (c(e.url), n.set(e.url, o.objectUrl), u(e.url, (e) => ({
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
var Oi = s("<div class=\"copy-icon svg-icon\"></div>"), ki = s("<button type=\"button\" class=\"post-history-media-surface svelte-8yjcw8\"><!></button>"), Ai = s("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-8yjcw8\"><track kind=\"captions\"/></video>", 2), ji = s("<button type=\"button\" class=\"post-history-media-retry-button svelte-8yjcw8\"> </button>"), Mi = s("<div class=\"post-history-media-placeholder-loader svelte-8yjcw8\"><!></div>"), Ni = s("<div><!> <!></div>"), Pi = s("<div class=\"post-history-other-media-card svelte-8yjcw8\"><div class=\"post-history-other-media-header svelte-8yjcw8\"><span class=\"post-history-other-media-label svelte-8yjcw8\"> </span> <!></div> <div><div class=\"post-history-media-placeholder-content svelte-8yjcw8\"><!></div> <!></div></div>"), Fi = s("<div class=\"post-history-other-media-list svelte-8yjcw8\"></div>"), Ii = s("<div class=\"post-history-media-section svelte-8yjcw8\"><!> <!></div>"), Li = {
	hash: "svelte-8yjcw8",
	code: ".post-history-media-section.svelte-8yjcw8 {display:flex;flex-direction:column;min-width:0;gap:10px;}.post-preview-gallery-card.svelte-8yjcw8 {position:relative;width:clamp(\n            100px,\n            calc(var(--media-gallery-height) * var(--post-preview-gallery-aspect-ratio, 1)),\n            var(--media-gallery-max-width)\n        );max-width:100%;height:100%;overflow:hidden;border-radius:6px;}.post-preview-gallery-card.svelte-8yjcw8 :is(video:where(.svelte-8yjcw8), .post-history-media-surface:where(.svelte-8yjcw8)) {display:block;width:100%;height:100%;object-fit:contain;}.post-history-media-surface.svelte-8yjcw8 {padding:0;border:0;border-radius:inherit;background:transparent;cursor:zoom-in;}.post-history-media-surface.svelte-8yjcw8:focus-visible,\n    .post-history-media-retry-button.svelte-8yjcw8:focus-visible {outline:2px solid var(--theme);outline-offset:-2px;}.post-preview-gallery-card.svelte-8yjcw8 .post-history-media-placeholder:where(.svelte-8yjcw8) {display:grid;height:100%;place-items:center;padding:6px;}button.post-preview-gallery-copy {position:absolute;top:4px;right:4px;z-index:2;}.post-history-media-placeholder.svelte-8yjcw8 {display:flex;flex-direction:column;gap:8px;align-items:flex-start;justify-content:center;padding:12px;text-align:start;position:relative;isolation:isolate;height:auto;aspect-ratio:var(--post-history-media-aspect-ratio, 1 / 1);overflow-wrap:anywhere;margin-inline:auto;}.post-history-media-placeholder-content.svelte-8yjcw8 {position:relative;z-index:1;display:flex;flex-direction:column;gap:8px;width:100%;}.post-history-media-placeholder-loader.svelte-8yjcw8 {position:absolute;inset:auto 8px 8px auto;z-index:2;pointer-events:none;}.post-history-media-placeholder-uncached.svelte-8yjcw8 {--post-history-placeholder-stripe-soft: light-dark(\n            color-mix(in srgb, var(--background-color, #fff) 94%, #000 6%),\n            color-mix(in srgb, var(--background-color, #111) 94%, #fff 6%)\n        );--post-history-placeholder-stripe-strong: light-dark(\n            color-mix(in srgb, var(--background-color, #fff) 88%, #000 12%),\n            color-mix(in srgb, var(--background-color, #111) 88%, #fff 12%)\n        );background:repeating-linear-gradient(\n            -45deg,\n            var(--post-history-placeholder-stripe-soft),\n            var(--post-history-placeholder-stripe-soft) 10px,\n            var(--post-history-placeholder-stripe-strong) 10px,\n            var(--post-history-placeholder-stripe-strong) 20px\n        );}.post-history-media-placeholder-blurhash.svelte-8yjcw8 {background:color-mix(\n            in srgb,\n            var(--background-color, #fff) 18%,\n            #000 82%\n        );}.post-history-media-retry-button.svelte-8yjcw8 {width:100%;height:100%;padding:6px 12px;border:1px solid var(--border, #ccc);border-radius:10px;color:var(--text, #111);font:inherit;cursor:pointer;}.post-history-other-media-list.svelte-8yjcw8 {display:flex;flex-direction:column;gap:10px;}.post-history-other-media-card.svelte-8yjcw8 {display:flex;flex-direction:column;width:100%;border-radius:12px;border:1px solid var(--border-hr);background:var(--bg-input);overflow:hidden;}.post-history-other-media-header.svelte-8yjcw8 {display:flex;align-items:center;justify-content:space-between;}.post-history-other-media-label.svelte-8yjcw8 {min-width:0;padding:4px 8px;overflow-wrap:anywhere;color:var(--text-muted);font-size:0.875rem;line-height:1.2;}button.post-history-media-copy-button.circle.copy {min-width:36px;width:36px;height:36px;min-height:36px;z-index:2;}"
};
function Ri(o, s) {
	f(s, !0), l(o, Li);
	let u = () => te(_e, "$_", m), [m, g] = ee(), y = (e, n = a, r = a) => {
		{
			let i = t(() => `post-history-media-copy-button ${r()}`), a = t(() => oe(n().kind, n().url)), o = t(() => oe(n().kind, n().url)), s = t(() => se(n().kind));
			at(e, {
				variant: "copy",
				shape: "circle",
				get className() {
					return D(i);
				},
				get ariaLabel() {
					return D(a);
				},
				get title() {
					return D(o);
				},
				onClick: (e) => J(n(), e),
				get floatingMessage() {
					return D(s);
				},
				children: (e, t) => {
					var n = Oi();
					c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
	}, b = "160px 0px", x = F(s, "scrollRoot", 3, null), E = F(s, "onImageOpen", 3, void 0), k = F(s, "mediaLayout", 3, void 0), M = S(w({})), ne = /* @__PURE__ */ new Set(), I = new pe(), L = /* @__PURE__ */ new Map(), B = t(() => k() ?? Hr(s.media)), V = Di({ getMedia: () => D(B).items }), H = t(() => new Map(V.state.items.map((e) => [e.url, e]))), re = t(() => D(B).items.filter((e) => e.kind === "image" || e.kind === "video").map((e) => ({
		...ae(e),
		aspectRatio: e.kind === "image" ? U(e) : void 0
	})));
	function U(e) {
		let t = L.get(e.id);
		if (t !== void 0) return t;
		let { width: n, height: r } = Br(e), i = n && r ? n / r : 1;
		return L.set(e.id, i), i;
	}
	let ie = t(() => D(B).others.map((e) => ae(e)));
	function W(e) {
		let t = e.alt?.trim();
		if (t) return t;
		try {
			return new URL(e.url).pathname.split("/").filter(Boolean).at(-1) || e.url;
		} catch {
			return e.url;
		}
	}
	function ae(e) {
		let t = D(H).get(e.url);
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
	function G(e) {
		return e === "video" ? "videoContextMenu" : "imageContextMenu";
	}
	function oe(e, t) {
		let n = G(e), r = D(M)[t];
		return r === "copied" ? u()(`${n}.copySuccess`) : r === "failed" ? u()(`${n}.copyFailed`) : u()(`${n}.copyUrl`);
	}
	function se(e) {
		return u()(`${G(e)}.copySuccess`);
	}
	function ce(e) {
		return `${u()("postHistory.mediaOpen")} ${W(e)}`;
	}
	function K(e) {
		return !!(e.blurhash?.trim() || e.dim?.trim());
	}
	function le(e) {
		return Vr({
			hasResolvedCache: e.hasResolvedCache,
			cached: e.cached,
			previewObjectUrl: e.previewObjectUrl,
			isLoadingPreview: e.isLoadingPreview,
			isCaching: e.isCaching,
			hasFetchFailed: e.hasFetchFailed,
			hasMetadataHint: K(e)
		});
	}
	function q(e) {
		ne.has(e) || (ne.add(e), V.fetchAndCacheMedia(e));
	}
	async function J(e, t) {
		t.stopPropagation(), t.preventDefault();
		let n = await xt(e.url, "URL", navigator, window);
		return R(M, {
			...D(M),
			[e.url]: n ? "copied" : "failed"
		}, !0), setTimeout(() => {
			R(M, {
				...D(M),
				[e.url]: void 0
			}, !0);
		}, 1800), n;
	}
	function ue(e) {
		V.fetchAndCacheMedia(e.url);
	}
	function de(e, t) {
		if (!e.cached) return;
		let n = D(B).fullscreenMediaItems.findIndex((t) => t.id === e.id);
		n < 0 || E()?.({
			index: n,
			mediaList: D(B).fullscreenMediaItems,
			focusOrigin: t
		});
	}
	function fe(e) {
		return e.previewObjectUrl === e.url;
	}
	function me(e) {
		return e.hasResolvedCache && !e.cached && !e.isCaching && !e.hasFetchFailed;
	}
	function he(e, t) {
		return t !== "ready" && t !== "cache-materializing" && (!e.hasResolvedCache || t === "loading");
	}
	function ge(e, t) {
		return !!e.blurhash && t !== "ready" && t !== "cache-materializing" && (e.kind === "image" || e.kind === "video");
	}
	function Y(e) {
		return `${ve(e)} ${W(e)}`;
	}
	function ve(e) {
		return !e.hasResolvedCache || e.isLoadingPreview ? u()("postHistory.mediaLoading") : e.cached ? u()("postHistory.mediaCached") : e.hasFetchFailed ? u()("postHistory.mediaLoadFailed") : e.isCaching ? u()("postHistory.mediaLoading") : u()("postHistory.mediaNotCached");
	}
	var X = P(), ye = N(X), be = (r) => {
		var o = Ii(), s = C(o);
		Dt(s, {
			get items() {
				return D(re);
			},
			preview: !0,
			renderItem: (r, o = a) => {
				let s = t(() => le(o())), l = t(() => fe(o()) && !I.has(o().url) ? void 0 : o().previewObjectUrl), f = t(() => ge(o(), D(s)));
				var m = Ni();
				let h;
				var g = C(m), S = (n) => {
					var r = P(), i = N(r), a = (n) => {
						var r = ki(), i = C(r);
						{
							let e = t(() => o().alt || W(o()));
							kt(i, {
								get src() {
									return D(l);
								},
								get alt() {
									return D(e);
								},
								fillWidth: !0
							});
						}
						p(r), A((e, t) => {
							z(r, "aria-label", e), z(r, "title", t);
						}, [() => ce(o()), () => W(o())]), e("click", r, (e) => de(o(), e.currentTarget)), c(n, r);
					}, s = (e) => {
						{
							let n = t(() => o().alt || W(o()));
							kt(e, {
								get src() {
									return D(l);
								},
								get alt() {
									return D(n);
								},
								fillWidth: !0
							});
						}
					};
					v(i, (e) => {
						E() ? e(a) : e(s, -1);
					}), c(n, r);
				}, w = (e) => {
					var t = Ai();
					A((e) => {
						z(t, "src", D(l)), z(t, "aria-label", e);
					}, [() => W(o())]), c(e, t);
				}, k = (r) => {
					var i = Ni(), a = C(i), l = (e) => {
						wi(e, { get blurhash() {
							return o().blurhash;
						} });
					};
					v(a, (e) => {
						D(f) && e(l);
					});
					var m = T(a, 2), h = (t) => {
						var n = ji(), r = j(n, !0);
						A((e) => _(r, e), [() => u()("postHistory.mediaFetchAndCache")]), e("click", n, () => ue(o())), c(t, n);
					}, g = (e) => {
						var t = Mi(), n = C(t);
						ht(n, {
							showLoader: !0,
							text: !1,
							loaderSize: 34
						}), p(t), c(e, t);
					}, y = t(() => he(o(), D(s)));
					v(m, (e) => {
						o().hasFetchFailed ? e(h) : D(y) && e(g, 1);
					}), p(i), A((e, t) => {
						n(i, 1, d(["post-history-media-placeholder", {
							"post-history-media-placeholder-failed": o().hasFetchFailed,
							"post-history-media-placeholder-blurhash": D(f)
						}]), "svelte-8yjcw8"), z(i, "aria-label", e), z(i, "title", t);
					}, [() => Y(o()), () => W(o())]), c(r, i);
				};
				v(g, (e) => {
					D(l) && o().kind === "image" ? e(S) : D(l) && o().kind === "video" ? e(w, 1) : D(s) !== "cache-materializing" && e(k, 2);
				});
				var ee = T(g, 2);
				y(ee, o, () => "post-preview-gallery-copy"), p(m), O(m, (e, t) => At?.(e, t), () => ({
					enabled: me(o()) || fe(o()) && !I.has(o().url),
					once: !0,
					root: x(),
					rootMargin: b,
					onEnterView: () => {
						I.add(o().url), me(o()) && q(o().url);
					}
				})), A(() => {
					n(m, 1, d(["post-preview-gallery-card", o().kind === "image" ? "post-history-image-cell" : "post-history-video-media-frame"]), "svelte-8yjcw8"), h = i(m, "", h, { "--post-preview-gallery-aspect-ratio": o().aspectRatio });
				}), c(r, m);
			},
			$$slots: { renderItem: !0 }
		});
		var l = T(s, 2), f = (r) => {
			var i = Fi();
			h(i, 21, () => D(ie), (e) => e.id, (r, i) => {
				let a = t(() => le(D(i)));
				var o = Pi(), s = C(o), l = C(s), d = j(l, !0), f = T(l, 2);
				y(f, () => D(i), () => ""), p(s);
				var m = T(s, 2);
				let h;
				var g = C(m), S = C(g), w = (t) => {
					var n = ji(), r = j(n, !0);
					A((e) => _(r, e), [() => u()("postHistory.mediaFetchAndCache")]), e("click", n, () => ue(D(i))), c(t, n);
				};
				v(S, (e) => {
					D(i).hasFetchFailed && e(w);
				}), p(g);
				var E = T(g, 2), k = (e) => {
					var t = Mi(), n = C(t);
					ht(n, {
						showLoader: !0,
						text: !1,
						loaderSize: 34
					}), p(t), c(e, t);
				}, ee = t(() => he(D(i), D(a)));
				v(E, (e) => {
					D(ee) && e(k);
				}), p(m), p(o), O(o, (e, t) => At?.(e, t), () => ({
					enabled: me(D(i)),
					once: !0,
					root: x(),
					rootMargin: b,
					onEnterView: () => q(D(i).url)
				})), A((e, t, r) => {
					_(d, e), h = n(m, 1, "post-history-media-placeholder svelte-8yjcw8", null, h, {
						"post-history-media-placeholder-cached": D(i).cached,
						"post-history-media-placeholder-uncached": !D(i).cached && !D(i).hasFetchFailed,
						"post-history-media-placeholder-failed": D(i).hasFetchFailed
					}), z(m, "aria-label", t), z(m, "title", r);
				}, [
					() => W(D(i)),
					() => Y(D(i)),
					() => W(D(i))
				]), c(r, o);
			}), p(i), c(r, i);
		};
		v(l, (e) => {
			D(ie).length > 0 && e(f);
		}), p(o), c(r, o);
	};
	v(ye, (e) => {
		D(B).items.length > 0 && e(be);
	}), c(o, X), r(), g();
}
m(["click"]);
var zi = s("<a class=\"reference-content-link svelte-1dq7r7\" target=\"_blank\" rel=\"noopener noreferrer\"> </a>"), Bi = s("<span> </span>"), Vi = {
	hash: "svelte-1dq7r7",
	code: ".reference-content-link.svelte-1dq7r7 {overflow-wrap:anywhere;word-break:break-word;}.reference-content-link.svelte-1dq7r7:visited {color:var(--link-visited);}"
};
function Hi(e, t) {
	l(e, Vi);
	var n = P(), r = N(n);
	h(r, 17, () => t.segments, H, (e, t) => {
		var n = P(), r = N(n), i = (e) => {
			var n = zi(), r = j(n, !0);
			A(() => {
				z(n, "href", D(t).href), _(r, D(t).text);
			}), c(e, n);
		}, a = (e) => {
			var n = Bi(), r = j(n, !0);
			A(() => _(r, D(t).text)), c(e, n);
		};
		v(r, (e) => {
			D(t).type === "link" ? e(i) : e(a, -1);
		}), c(e, n);
	}), c(e, n);
}
var Ui = s("<a class=\"profile-mention svelte-yrehuj\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"profile-mention-prefix svelte-yrehuj\"><span class=\"profile-mention-avatar svelte-yrehuj\" aria-hidden=\"true\"><!></span>@</span> </a>"), Wi = s("<a class=\"hashtag-link svelte-yrehuj\" target=\"_blank\" rel=\"noopener noreferrer\"> </a>"), Gi = s("<span> </span>"), Ki = s("<span class=\"post-history-custom-emoji-slot post-history-custom-emoji-failed svelte-yrehuj\" role=\"img\" tabindex=\"0\"> </span>"), qi = s("<img class=\"post-history-custom-emoji svelte-yrehuj\" draggable=\"false\" loading=\"lazy\" decoding=\"async\"/>"), Ji = s("<span class=\"post-history-custom-emoji-placeholder svelte-yrehuj\" aria-hidden=\"true\"></span>"), Yi = s("<span class=\"post-history-custom-emoji-slot svelte-yrehuj\"><!></span>"), Xi = s("<div></div> <!>", 1), Zi = s("<div class=\"post-history-preview-content svelte-yrehuj\"><!></div>"), Qi = {
	hash: "svelte-yrehuj",
	code: ".profile-mention.svelte-yrehuj,\n    .hashtag-link.svelte-yrehuj {overflow-wrap:anywhere;}\n    /* Keeps the icon beside \"@\" and stops the body's pre-wrap from adding a line inside the avatar. */.profile-mention-prefix.svelte-yrehuj {white-space:nowrap;}.profile-mention-avatar.svelte-yrehuj {display:inline-block;width:1.25em;height:1.25em;margin-inline-end:0.2em;vertical-align:-0.25em;}.profile-mention-avatar.svelte-yrehuj .profile-mention-avatar-root {display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;}.profile-mention-avatar.svelte-yrehuj .profile-mention-avatar-image {display:block;width:100%;height:100%;object-fit:cover;}.post-history-preview-content.svelte-yrehuj {position:relative;display:flex;flex-direction:column;gap:6px;}.post-history-preview-text.svelte-yrehuj {overflow-wrap:anywhere;white-space:pre-wrap;font-size:var(--post-content-font-size, 1rem);line-height:var(--post-content-line-height, 1.5);}.post-history-preview-text-collapsed.svelte-yrehuj {max-height:calc(5 * var(--post-content-line-height, 1.5) * 1em);overflow:hidden;}.post-history-custom-emoji-slot.svelte-yrehuj {display:inline-grid;margin:0;padding:0;}.post-history-custom-emoji.svelte-yrehuj,\n    .post-history-custom-emoji-placeholder.svelte-yrehuj {width:100%;height:100%;}.post-history-custom-emoji.svelte-yrehuj {display:block;margin:0;padding:0;object-fit:contain;user-select:none;-webkit-user-drag:none;}.post-history-custom-emoji-failed.svelte-yrehuj {display:inline-grid;place-items:center;overflow:hidden;border-radius:4px;background:rgba(127, 127, 127, 0.18);font-size:0.45em;line-height:1;vertical-align:bottom;white-space:nowrap;cursor:help;}.post-history-custom-emoji-placeholder.svelte-yrehuj {display:block;border-radius:4px;background:rgba(127, 127, 127, 0.18);}"
};
function $i(e, s) {
	f(s, !0), l(e, Qi);
	let m = F(s, "textOverlay", 3, void 0), g = F(s, "emojiLoadStateByUrl", 19, () => ({})), y = F(s, "emojiImageMetaByUrl", 19, () => ({})), b = F(s, "previewCollapseAction", 3, () => ({})), x = F(s, "previewCollapseEventId", 3, ""), S = F(s, "previewContentId", 3, void 0), w = F(s, "isCollapsed", 3, !1), E = F(s, "emojiSize", 3, 30), k = F(s, "fontSize", 3, "1rem"), ee = F(s, "lineHeight", 3, 1.5), te = F(s, "contentClass", 3, ""), ne = F(s, "collapsedContentClass", 3, ""), I = F(s, "kind", 3, void 0), R = /* @__PURE__ */ new Map(), B = mr(), V = t(() => ({
		client: Je.externalNostrClient,
		customUrlTemplate: Je.externalNostrClientCustomUrl
	}));
	function re(e) {
		return e.type !== "media";
	}
	let U = t(() => s.previewContent.segments.filter(re));
	L(() => {
		let e = D(U).flatMap((e) => e.type === "mention" ? [e.profile] : []);
		e.length && M(() => B?.load(e));
	});
	let ie = t(() => D(U).some((e) => e.type === "emoji" || e.type === "link" || e.type === "mention" || e.type === "hashtag" || e.type === "text" && e.text.trim().length > 0));
	function W(e) {
		return g()[e] === "ready";
	}
	function ae(e) {
		return g()[e] === "failed";
	}
	function G(e) {
		return Number.isInteger(e) ? `${e}` : e.toFixed(6).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
	}
	function oe(e) {
		let t = R.get(e);
		if (t === void 0) {
			let n = y()[e]?.aspectRatio;
			t = typeof n == "number" && Number.isFinite(n) && n > 0 ? E() * n : E(), R.set(e, t);
		}
		return [
			`width: ${G(t)}px;`,
			`height: ${E()}px;`,
			"vertical-align: bottom;"
		].join(" ");
	}
	var se = Zi(), ce = C(se), K = (e) => {
		var r = Xi(), s = N(r);
		h(s, 21, () => D(U), H, (e, n) => {
			var r = P(), a = N(r), o = (e) => {
				{
					let r = t(() => [D(n)]);
					Hi(e, { get segments() {
						return D(r);
					} });
				}
			}, s = (e) => {
				let r = t(() => D(n).profile.pubkey), i = t(() => B?.read(D(r))), a = t(() => yt(D(r), D(i))), o = t(() => _t(D(a)));
				var s = Ui(), l = C(s), d = C(l), f = C(d);
				{
					let e = t(() => D(i)?.displayName), n = t(() => D(i)?.name), a = t(() => D(i)?.picture);
					lt(f, {
						get pubkeyHex() {
							return D(r);
						},
						get displayName() {
							return D(e);
						},
						get name() {
							return D(n);
						},
						get src() {
							return D(a);
						},
						fallbackAriaLabel: "",
						fallbackDelayMs: 0,
						rootClassName: "profile-mention-avatar-root",
						imageClassName: "profile-mention-avatar-image"
					});
				}
				p(d), u(), p(l);
				var m = T(l, 1, !0);
				p(s), A((e) => {
					z(s, "href", e), z(s, "title", D(a) === D(o) ? void 0 : `@${D(a)}`), _(m, D(o));
				}, [() => jt(D(n).profile, D(V))]), c(e, s);
			}, l = (e) => {
				let r = t(() => Mt(D(n).hashtag, D(V), I()));
				var i = P(), a = N(i), o = (e) => {
					var t = Wi(), i = j(t);
					A(() => {
						z(t, "href", D(r)), _(i, `#${D(n).hashtag ?? ""}`);
					}), c(e, t);
				}, s = (e) => {
					var t = Gi(), r = j(t);
					A(() => _(r, `#${D(n).hashtag ?? ""}`)), c(e, t);
				};
				v(a, (e) => {
					D(r) ? e(o) : e(s, -1);
				}), c(e, i);
			}, d = (e) => {
				var t = Ki(), r = j(t, !0);
				A((e) => {
					i(t, e), z(t, "aria-label", D(n).rawShortcodeText), z(t, "title", D(n).rawShortcodeText), _(r, D(n).rawShortcodeText);
				}, [() => oe(D(n).url)]), c(e, t);
			}, f = t(() => ae(D(n).url)), m = (e) => {
				var r = Yi(), a = C(r), o = (e) => {
					var t = qi();
					A(() => {
						z(t, "src", D(n).url), z(t, "alt", D(n).rawShortcodeText), z(t, "title", D(n).rawShortcodeText);
					}), c(e, t);
				}, s = t(() => W(D(n).url)), l = (e) => {
					var t = Ji();
					c(e, t);
				};
				v(a, (e) => {
					D(s) ? e(o) : e(l, -1);
				}), p(r), A((e) => i(r, e), [() => oe(D(n).url)]), c(e, r);
			};
			v(a, (e) => {
				D(n).type === "text" || D(n).type === "link" ? e(o) : D(n).type === "mention" ? e(s, 1) : D(n).type === "hashtag" ? e(l, 2) : D(f) ? e(d, 3) : e(m, -1);
			}), c(e, r);
		}), p(s), O(s, (e, t) => b()?.(e, t), x);
		var l = T(s, 2);
		o(l, () => m() ?? a), A((e) => {
			z(s, "id", S()), n(s, 1, e, "svelte-yrehuj");
		}, [() => d([
			"post-history-preview-text",
			te(),
			w() ? "post-history-preview-text-collapsed" : "",
			w() ? ne() : ""
		].filter(Boolean).join(" "))]), c(e, r);
	};
	v(ce, (e) => {
		D(ie) && e(K);
	}), p(se), A(() => i(se, `--post-content-font-size: ${k()}; --post-content-line-height: ${ee()};`)), c(e, se), r();
}
var ea = s("<span class=\"svelte-13idcaf\"> </span>"), ta = s("<span role=\"status\" class=\"svelte-13idcaf\"> </span>"), na = s("<div class=\"content-warning-prompt svelte-13idcaf\" role=\"group\"><div class=\"content-warning-copy svelte-13idcaf\"><strong> </strong> <!></div> <!> <button type=\"button\" class=\"content-warning-reveal-button svelte-13idcaf\"> </button></div>"), ra = s("<div class=\"post-preview-content\"><!></div>"), ia = s("<div class=\"post-preview-media\"><!></div>"), aa = s("<!> <!> <!> <!>", 1), oa = s("<div><!></div>"), sa = {
	hash: "svelte-13idcaf",
	code: ".post-content-preview.svelte-13idcaf {display:flex;flex-direction:column;gap:var(--post-content-block-gap, 6px);width:100%;max-width:100%;min-width:0;}.content-warning-prompt.svelte-13idcaf {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;width:100%;max-width:100%;min-width:0;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:color-mix(in srgb, var(--dialog-bg), var(--border-hr) 16%);color:var(--text);}.content-warning-copy.svelte-13idcaf {display:flex;flex:1 1 0;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere;}.content-warning-copy.svelte-13idcaf span:where(.svelte-13idcaf) {color:var(--text-muted);font-size:0.9em;}.content-warning-reveal-button.svelte-13idcaf {flex:0 1 auto;height:auto;max-width:100%;min-width:0;min-height:40px;box-sizing:border-box;padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;cursor:pointer;white-space:normal;overflow-wrap:anywhere;}.content-warning-reveal-button.svelte-13idcaf:hover {border-color:var(--theme);}"
};
function ca(s, u) {
	f(u, !0), l(s, sa);
	let d = () => te(_e, "$_", m), [m, h] = ee(), g = F(u, "loadSensitiveBody", 3, void 0), y = F(u, "resolveSensitiveDisplayContent", 3, void 0), b = F(u, "contentWarningEventId", 3, void 0), x = F(u, "density", 3, "standard"), E = F(u, "emojiLoadStateByUrl", 19, () => ({})), O = F(u, "emojiImageMetaByUrl", 19, () => ({})), k = F(u, "scrollRoot", 3, null), I = F(u, "previewContentId", 3, void 0), B = F(u, "isTextCollapsed", 3, !1), V = F(u, "previewCollapseAction", 3, () => ({})), H = F(u, "previewCollapseEventId", 3, ""), re = F(u, "contentClass", 3, ""), U = F(u, "collapsedContentClass", 3, ""), ie = F(u, "renderWhenEmpty", 3, !1), W = F(u, "onImageOpen", 3, void 0), ae = F(u, "betweenContentAndMedia", 3, void 0), G = F(u, "afterContentAndMedia", 3, void 0), oe = F(u, "textOverlay", 3, void 0), se = S(null), ce = S(!1), K = S(void 0), le = S(!1), q = S(!1), J = 0, ue, de = S(w({})), fe = S(w({})), pe = t(() => b() === void 0 ? D(ce) : D(se) === b());
	function me() {
		ue?.abort(), ue = void 0, J += 1, R(se, null), R(ce, !1), R(K, void 0), R(le, !1), R(q, !1), R(de, {}, !0), R(fe, {}, !0);
	}
	let he, ge, Y = t(b), ve = t(g);
	L(() => {
		let e = D(Y), t = D(ve), n = t === ge || !!t?.scope && !!ge?.scope && t.scope.runtime === ge.scope.runtime && t.scope.ownerPubkey === ge.scope.ownerPubkey;
		e === he && n || M(me), he = e, ge = t;
		let r = !0, i = t?.observe?.((e) => {
			r && (e === "deleted" || e === "invalid" || e === "missing" && D(K) !== void 0) && (me(), R(q, !0));
		});
		return () => {
			r = !1, i?.();
		};
	}), ne(me);
	let X = t(() => D(K) === void 0 ? u.model : ci(u.model, D(K), y()?.(D(K)) ?? D(K)));
	L(() => {
		if (!D(pe) || D(K) === void 0 || !g()?.loadEmoji) return;
		let e = D(X).previewContent.emojiUrls, t = g().loadEmoji, n = J;
		for (let r of e) M(() => D(de)[r]) || E()[r] === "ready" || (R(de, {
			...M(() => D(de)),
			[r]: "loading"
		}, !0), t(r).then((e) => {
			n === J && (R(de, {
				...D(de),
				[r]: e.ready ? "ready" : "failed"
			}, !0), e.ready && e.aspectRatio && R(fe, {
				...D(fe),
				[r]: { aspectRatio: e.aspectRatio }
			}, !0));
		}).catch(() => {
			n === J && R(de, {
				...D(de),
				[r]: "failed"
			}, !0);
		}));
	});
	async function ye() {
		if (g()) {
			let e = J;
			ue?.abort(), ue = new AbortController(), R(le, !0), R(q, !1);
			try {
				let t = await g()(ue.signal);
				if (e !== J) return;
				if (t === null) {
					R(q, !0);
					return;
				}
				R(K, t, !0);
			} catch {
				if (e !== J) return;
				R(q, !0);
				return;
			} finally {
				e === J && R(le, !1);
			}
		}
		b() === void 0 ? R(ce, !0) : R(se, b());
	}
	let be = t(() => {
		switch (x()) {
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
	var xe = P(), Se = N(xe), Ce = (r) => {
		var s = oa(), l = C(s), u = (t) => {
			var n = na(), r = C(n), i = C(r), a = j(i, !0), o = T(i, 2), s = (e) => {
				var t = ea(), n = j(t, !0);
				A(() => _(n, D(X).contentWarning.reason)), c(e, t);
			};
			v(o, (e) => {
				D(X).contentWarning.reason && e(s);
			}), p(r);
			var l = T(r, 2), u = (e) => {
				var t = ta(), n = j(t, !0);
				A((e) => _(n, e), [() => d()("postContent.sensitivePayloadLoading")]), c(e, t);
			}, f = (e) => {
				var t = ta(), n = j(t, !0);
				A((e) => _(n, e), [() => d()("postContent.sensitivePayloadUnavailable")]), c(e, t);
			};
			v(l, (e) => {
				D(le) ? e(u) : D(q) && e(f, 1);
			});
			var m = T(l, 2), h = j(m, !0);
			p(n), A((e, t, r) => {
				z(n, "aria-label", e), _(a, t), m.disabled = D(le), _(h, r);
			}, [
				() => d()("postContent.contentWarningTitle"),
				() => d()("postContent.contentWarningTitle"),
				() => d()(D(q) ? "postContent.retrySensitivePayload" : "postContent.showContentWarningBody")
			]), e("click", m, () => void ye()), c(t, n);
		}, f = (e) => {
			var n = aa(), r = N(n), i = (e) => {
				var n = ra(), r = C(n);
				{
					let e = t(() => ({
						...E(),
						...D(de)
					})), n = t(() => ({
						...O(),
						...D(fe)
					}));
					$i(r, {
						get previewContent() {
							return D(X).previewContent;
						},
						get emojiLoadStateByUrl() {
							return D(e);
						},
						get emojiImageMetaByUrl() {
							return D(n);
						},
						get previewCollapseAction() {
							return V();
						},
						get previewCollapseEventId() {
							return H();
						},
						get previewContentId() {
							return I();
						},
						get textOverlay() {
							return oe();
						},
						get contentClass() {
							return re();
						},
						get collapsedContentClass() {
							return U();
						},
						get isCollapsed() {
							return B();
						},
						get emojiSize() {
							return D(be).emojiSize;
						},
						get fontSize() {
							return D(be).fontSize;
						},
						get lineHeight() {
							return D(be).lineHeight;
						},
						get kind() {
							return D(X).kind;
						}
					});
				}
				p(n), c(e, n);
			};
			v(r, (e) => {
				D(X).hasRenderableText && e(i);
			});
			var s = T(r, 2);
			o(s, () => ae() ?? a);
			var l = T(s, 2), u = (e) => {
				var t = ia();
				Ri(C(t), {
					get media() {
						return D(X).media;
					},
					get mediaLayout() {
						return D(X).mediaLayout;
					},
					get scrollRoot() {
						return k();
					},
					get onImageOpen() {
						return W();
					}
				}), p(t), c(e, t);
			};
			v(l, (e) => {
				D(X).hasRenderableMedia && e(u);
			});
			var d = T(l, 2);
			o(d, () => G() ?? a), c(e, n);
		};
		v(l, (e) => {
			D(X).contentWarning && !D(pe) ? e(u) : e(f, -1);
		}), p(s), A(() => {
			n(s, 1, `post-content-preview post-content-preview-${x()}`, "svelte-13idcaf"), i(s, `--post-content-block-gap: ${D(be).gap}px;`);
		}), c(r, s);
	};
	v(Se, (e) => {
		(D(X).hasRenderableText || D(X).hasRenderableMedia || D(X).contentWarning || ie() || G()) && e(Ce);
	}), c(s, xe), r(), h();
}
m(["click"]);
var la = s("<div class=\"post-preview-footer-container svelte-r1d5vb\"><div><div class=\"post-preview-footer-left svelte-r1d5vb\"><span class=\"post-preview-date svelte-r1d5vb\"> </span> <!></div> <div class=\"post-preview-footer-actions svelte-r1d5vb\"><!></div> <div class=\"post-preview-footer-right svelte-r1d5vb\"><!></div></div></div>"), ua = {
	hash: "svelte-r1d5vb",
	code: ".post-preview-footer.svelte-r1d5vb {display:grid;grid-template-columns:minmax(0, 120px) minmax(144px, 1fr) 36px;align-items:stretch;height:36px;--post-history-preview-action-icon-size: 20px;color:var(--btn-post-preview-action);--post-history-preview-footer-surface: var(--dialog-bg);}.post-preview-footer-container.svelte-r1d5vb {container:post-footer / inline-size;width:100%;min-width:0;}\n    /* Without action buttons only the date and menu remain, so they stay on one row at any width. */.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):empty) {grid-template-columns:minmax(0, 1fr) 0 36px;}\n    @container post-footer (width < 320px) {.post-preview-footer.svelte-r1d5vb:is(.post-preview-footer-compact:where(.svelte-r1d5vb), .post-preview-footer-regular:where(.svelte-r1d5vb)):has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) {height:72px;padding-inline-start:0;grid-template-columns:minmax(0, 1fr) 36px;grid-template-rows:36px 36px;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-left:where(.svelte-r1d5vb) {grid-column:1 / -1;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-actions:where(.svelte-r1d5vb) {grid-column:1;min-width:0;}.post-preview-footer.svelte-r1d5vb:has(> .post-preview-footer-actions:where(.svelte-r1d5vb):not(:empty)) .post-preview-footer-right:where(.svelte-r1d5vb) {grid-column:2;}.post-preview-footer.svelte-r1d5vb .post-preview-action-buttons-group {grid-template-columns:minmax(0, 1fr) 36px minmax(0, 1fr);}.post-preview-footer.svelte-r1d5vb .post-preview-reply-action-cell, .post-preview-footer.svelte-r1d5vb .post-preview-reaction-action-cell:has(.reaction-compose-button) {grid-template-columns:36px minmax(0, 36px);}\n    }.post-preview-footer-regular.svelte-r1d5vb {padding-inline-start:1rem;}\n\n    /* React and the count share one cell. Reserve their intrinsic width before shrinking the date. */.post-preview-footer:has(.reaction-compose-button) {grid-template-columns:minmax(0, 120px) minmax(min-content, 1fr) 36px;}.post-preview-action-buttons-group:has(.reaction-compose-button) {grid-template-columns:minmax(72px, 1fr) minmax(36px, 1fr) minmax(72px, 1fr);}.post-preview-footer-compact.svelte-r1d5vb {padding-inline-start:1rem;--post-history-preview-footer-surface: var(\n            --post-history-related-card-bg,\n            var(--dialog-bg)\n        );}.post-preview-footer.is-dimmed.svelte-r1d5vb {opacity:0.65;}.post-preview-footer-left.svelte-r1d5vb,\n    .post-preview-footer-actions.svelte-r1d5vb,\n    .post-preview-footer-right.svelte-r1d5vb {display:flex;align-items:stretch;}.post-preview-footer-left.svelte-r1d5vb {align-items:center;justify-content:flex-start;min-width:0;}.post-preview-footer-actions.svelte-r1d5vb {justify-content:stretch;min-width:0;}.post-preview-footer-right.svelte-r1d5vb {align-items:center;justify-content:flex-end;min-width:0;}.post-preview-date.svelte-r1d5vb {overflow:hidden;color:var(--text-muted);font-size:0.875rem;text-overflow:ellipsis;white-space:nowrap;}.post-preview-footer-regular.svelte-r1d5vb .post-preview-date:where(.svelte-r1d5vb) {font-size:0.9375rem;}.post-preview-footer-replies-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;}.post-preview-reply-button-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;}.post-preview-footer-reaction-slot {display:flex;align-items:stretch;justify-content:center;flex:0 0 36px;min-width:36px;max-width:100%;}.post-history-action-button,\n    .post-preview-reactions-button {min-height:auto;color:var(--btn-post-preview-action);--btn-bg: var(--post-history-preview-footer-surface);background-color:var(--post-history-preview-footer-surface);}.post-preview-action-buttons-group {display:grid;grid-template-columns:minmax(72px, 1fr) repeat(2, minmax(36px, 1fr));align-items:stretch;width:100%;min-width:0;}.post-preview-action-cell {display:flex;align-items:stretch;justify-content:center;min-width:0;}.post-preview-reply-action-cell {display:grid;grid-template-columns:36px 36px;justify-content:center;}.post-preview-reaction-action-cell:has(.reaction-compose-button) {display:grid;grid-template-columns:36px 36px;justify-content:center;}.post-preview-quote-action-cell,\n    .post-preview-reaction-action-cell {justify-content:center;}.post-preview-reaction-action-cell .post-preview-footer-reaction-slot {max-width:100%;}.post-preview-action-button {position:relative;}.post-history-action-button {width:36px;min-width:36px;color:var(--btn-post-preview-action);}.post-history-action-button .svg-icon {--svg: currentColor;}.post-preview-footer :is(.reply-icon, .quote-icon, .reaction-compose-icon).svg-icon {width:var(--post-history-preview-action-icon-size);height:var(--post-history-preview-action-icon-size);}.post-preview-footer .reply-icon.svg-icon {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-preview-footer .quote-icon.svg-icon {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function da(e, t) {
	f(t, !0), l(e, ua);
	let i = F(t, "density", 3, "regular"), s = F(t, "dimmed", 3, !1), u = F(t, "leftExtras", 3, void 0), m = F(t, "actions", 3, void 0), h = F(t, "trailing", 3, void 0);
	var g = la(), v = C(g), y = C(v), b = C(y), x = j(b, !0), S = T(b, 2);
	o(S, () => u() ?? a), p(y);
	var w = T(y, 2), E = C(w);
	o(E, () => m() ?? a), p(w);
	var D = T(w, 2), O = C(D);
	o(O, () => h() ?? a), p(D), p(v), p(g), A((e) => {
		n(v, 1, e, "svelte-r1d5vb"), _(x, t.formattedDate);
	}, [() => d(`post-preview-footer post-preview-footer-${i()} ${s() ? "is-dimmed" : ""}`.trim())]), c(e, g), r();
}
var fa = s("<article class=\"post-history-related-card svelte-1g9bqtt\"><!> <div class=\"post-history-related-card-body svelte-1g9bqtt\"><div class=\"post-history-related-author svelte-1g9bqtt\"><!> <span class=\"post-history-related-author-name svelte-1g9bqtt\"> </span></div> <!> <!> <!></div></article>"), pa = {
	hash: "svelte-1g9bqtt",
	code: ".post-history-related-card.svelte-1g9bqtt {display:grid;margin-inline-start:-2px;--post-history-related-card-bg: color-mix(\n            in srgb,\n            var(--dialog-bg),\n            var(--border-hr) 24%\n        );border-inline-start:2px solid\n            color-mix(in srgb, var(--theme), transparent 45%);background:var(--post-history-related-card-bg);color:var(--text);font-size:0.9rem;}.post-history-related-card-body.svelte-1g9bqtt {display:grid;grid-template-columns:minmax(0, 1fr);min-width:0;gap:2px;padding:2px 10px 0 8px;}.post-history-related-card .post-preview-footer {margin-inline:-8px -10px;}.post-history-related-author.svelte-1g9bqtt {display:flex;align-items:center;min-width:0;gap:8px;}.post-history-related-avatar {display:block;width:24px;height:24px;flex:0 0 auto;border-radius:50%;overflow:hidden;}.post-history-related-avatar-image {width:100%;height:100%;object-fit:cover;}.post-history-related-author-name.svelte-1g9bqtt {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;}.post-history-related-card .post-history-related-content {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;}"
};
function ma(e, n) {
	f(n, !0), l(e, pa);
	let i = F(n, "profile", 3, null), s = F(n, "media", 3, void 0), u = F(n, "model", 3, void 0), d = F(n, "loadSensitiveBody", 3, void 0), m = F(n, "emojiLoadStateByUrl", 19, () => ({})), h = F(n, "emojiImageMetaByUrl", 19, () => ({})), g = F(n, "scrollRoot", 3, null), v = F(n, "isTextCollapsed", 3, !1), y = F(n, "previewCollapseAction", 3, void 0), b = F(n, "previewCollapseEventId", 3, void 0), x = F(n, "previewContentId", 3, void 0), S = F(n, "textOverlay", 3, void 0), w = F(n, "afterContent", 3, void 0), E = F(n, "onImageOpen", 3, void 0), O = F(n, "topActions", 3, void 0), k = F(n, "footerLeftExtras", 3, void 0), ee = F(n, "footerActions", 3, void 0), M = F(n, "footerDetails", 3, void 0), N = F(n, "footerMenu", 3, void 0), P = t(() => i()?.displayName?.trim() || i()?.name?.trim() || De(n.event.pubkey)), te = t(() => u() ?? si({
		kind: n.event.kind,
		sourceContent: n.event.content,
		tags: n.event.tags,
		media: s()
	})), ne = t(() => Ar(n.event.created_at * 1e3));
	var I = fa(), L = C(I);
	o(L, () => O() ?? a);
	var R = T(L, 2), z = C(R), B = C(z);
	{
		let e = t(() => i()?.displayName), r = t(() => i()?.name), a = t(() => i()?.picture);
		lt(B, {
			get pubkeyHex() {
				return n.event.pubkey;
			},
			get displayName() {
				return D(e);
			},
			get name() {
				return D(r);
			},
			get src() {
				return D(a);
			},
			get alt() {
				return D(P);
			},
			get fallbackAriaLabel() {
				return D(P);
			},
			rootClassName: "post-history-related-avatar",
			imageClassName: "post-history-related-avatar-image"
		});
	}
	var V = T(B, 2), H = j(V, !0);
	p(z);
	var re = T(z, 2);
	ca(re, {
		get model() {
			return D(te);
		},
		get loadSensitiveBody() {
			return d();
		},
		get contentWarningEventId() {
			return n.event.id;
		},
		density: "compact",
		contentClass: "post-history-related-content",
		get emojiLoadStateByUrl() {
			return m();
		},
		get emojiImageMetaByUrl() {
			return h();
		},
		get scrollRoot() {
			return g();
		},
		get onImageOpen() {
			return E();
		},
		get isTextCollapsed() {
			return v();
		},
		get previewCollapseAction() {
			return y();
		},
		get previewCollapseEventId() {
			return b();
		},
		get previewContentId() {
			return x();
		},
		get textOverlay() {
			return S();
		},
		get afterContentAndMedia() {
			return w();
		}
	});
	var U = T(re, 2);
	da(U, {
		get formattedDate() {
			return D(ne);
		},
		density: "compact",
		get leftExtras() {
			return k();
		},
		get actions() {
			return ee();
		},
		get trailing() {
			return N();
		}
	});
	var ie = T(U, 2);
	o(ie, () => M() ?? a), p(R), p(I), A(() => _(H, D(P))), c(e, I), r();
}
var ha = s("<article class=\"post-history-quote-status-card svelte-1rnem6w\"><div class=\"post-history-quote-status-body svelte-1rnem6w\"><p> </p> <!></div></article>"), ga = {
	hash: "svelte-1rnem6w",
	code: ".post-history-quote-status-card.svelte-1rnem6w {display:grid;border-inline-start:2px solid\n            color-mix(in srgb, var(--theme), transparent 45%);background:color-mix(in srgb, var(--dialog-bg), var(--border-hr) 24%);color:var(--text);font-size:0.9rem;}.post-history-quote-status-body.svelte-1rnem6w {display:grid;gap:8px;padding:2px 10px 10px;}.post-history-quote-status-message.svelte-1rnem6w {margin:0;color:var(--text-muted);line-height:1.45;}.post-history-quote-status-error.svelte-1rnem6w {color:var(--danger);}.post-history-quote-retry-button {justify-self:start;}"
};
function _a(e, t) {
	f(t, !0), l(e, ga);
	let i = () => te(_e, "$_", a), [a, o] = ee(), s = F(t, "model", 3, void 0), d = F(t, "loadSensitiveBody", 3, void 0), m = F(t, "emojiLoadStateByUrl", 19, () => ({})), h = F(t, "emojiImageMetaByUrl", 19, () => ({})), g = F(t, "scrollRoot", 3, null), y = F(t, "onImageOpen", 3, void 0), x = F(t, "onRetry", 3, void 0), S = F(t, "footerActions", 3, void 0), w = F(t, "footerDetails", 3, void 0), E = F(t, "footerMenu", 3, void 0), D = F(t, "afterContent", 3, void 0);
	function O() {
		switch (t.preview.status) {
			case "deleted": return i()("postHistory.quoteDeleted");
			case "not-found": return i()("postHistory.quoteNotFound");
			case "error": return i()("postHistory.quoteFetchFailed");
			default: return i()("postHistory.quoteLoading");
		}
	}
	var k = P(), M = N(k), ne = (e) => {
		ma(e, {
			get event() {
				return t.preview.event;
			},
			get profile() {
				return t.preview.profile;
			},
			get model() {
				return s();
			},
			get loadSensitiveBody() {
				return d();
			},
			get emojiLoadStateByUrl() {
				return m();
			},
			get emojiImageMetaByUrl() {
				return h();
			},
			get scrollRoot() {
				return g();
			},
			get onImageOpen() {
				return y();
			},
			get footerActions() {
				return S();
			},
			get footerDetails() {
				return w();
			},
			get footerMenu() {
				return E();
			},
			get afterContent() {
				return D();
			}
		});
	}, I = (e) => {
		var r = ha(), a = C(r), o = C(a);
		let s;
		var l = j(o, !0), d = T(o, 2), f = (e) => {
			at(e, {
				type: "button",
				className: "post-history-quote-retry-button",
				onClick: () => x()?.(t.preview.eventId),
				children: (e, t) => {
					u();
					var n = b();
					A((e) => _(n, e), [() => i()("postHistory.contextRetry")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		};
		v(d, (e) => {
			t.preview.status === "error" && e(f);
		}), p(a), p(r), A((e) => {
			s = n(o, 1, "post-history-quote-status-message svelte-1rnem6w", null, s, { "post-history-quote-status-error": t.preview.status === "error" }), _(l, e);
		}, [() => O()]), c(e, r);
	};
	v(M, (e) => {
		t.preview.status === "resolved" ? e(ne) : e(I, -1);
	}), c(e, k), r(), o();
}
var va = 4e3, ya = 8;
function ba(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!n.event?.id || !n.event.pubkey) continue;
		let e = t.get(n.event.pubkey) ?? /* @__PURE__ */ new Set();
		e.add(n.event.id), t.set(n.event.pubkey, e);
	}
	return new Map(Array.from(t.entries()).map(([e, t]) => [e, Array.from(t)]));
}
function xa(e) {
	return Array.from(e.values()).map((e) => ({
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : e.event.created_at - t.event.created_at);
}
var Sa = new class {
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
		let n = ba(t.targets), r = this.resolveRelayUrls(t), i = /* @__PURE__ */ new Map(), a = t.requireRelayEose ? `related-deletion-${Date.now()}-${Math.random().toString(36).slice(2)}` : void 0, o, s = !1, c, l, u = () => {
			c?.unsubscribe?.(), c = void 0;
		}, d = (e) => ({
			status: e,
			events: xa(i),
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
					let l = Ye(a);
					if (c = Xe(e, l, { on: r.length > 0 ? { relays: r } : { defaultReadRelays: !0 } }, {
						operation: t.operation,
						deadlineAt: t.deadlineAt,
						quorum: !1,
						timeoutMs: t.timeoutMs ?? va,
						source: (t, n) => Ue(e, t, n),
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
		let r = G.sanitizeExternalRelayUrls(typeof t.from == "string" ? [t.from] : [], { limit: 1 })[0], i = e.get(n.id);
		i ? K(i.event, n) ? r && i.relayUrls.add(r) : this.console.warn("post_history_deletion_fetch_packet_conflict", n.id) : e.set(n.id, {
			event: n,
			relayUrls: new Set(r ? [r] : [])
		});
	}
	resolveRelayUrls(e) {
		let t = e.targets.flatMap((e) => e.relayUrls ?? []), n = Ke([...t, ...e.relayHints ?? []], ya);
		if (n) return n;
		let r = e.relayConfig ? [...G.extractReadRelays(e.relayConfig), ...G.extractWriteRelays(e.relayConfig)] : [], i = G.sanitizeExternalRelayUrls([
			...t,
			...e.relayHints ?? [],
			...r
		], { limit: ya });
		return i.length > 0 ? i : G.sanitizeExternalRelayUrls(ae, { limit: ya });
	}
}(), Ca = 5, wa = .5, Ta = 2.5;
function Ea(e, t) {
	return `${e}:${t}`;
}
function Da(e) {
	return e < 0 ? Math.max(0, Ca + e) : e;
}
function Oa(e) {
	return Math.min(Da(e) * wa, Ta);
}
function ka() {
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
function Aa(e) {
	return se(e.rawEvent, e) ? q(e.rawEvent) : {
		id: e.eventId,
		pubkey: e.pubkeyHex,
		kind: e.kind,
		content: e.content,
		tags: e.tags.map((e) => [...e]),
		created_at: e.createdAt,
		sig: ""
	};
}
function ja(e) {
	let t = {
		id: e.eventId,
		pubkey: e.authorPubkey,
		kind: e.kind,
		content: e.content,
		tags: e.tags.map((e) => [...e]),
		created_at: e.createdAt,
		sig: ""
	};
	return le(e.rawEvent) && e.rawEvent.id === t.id && e.rawEvent.pubkey === t.pubkey && e.rawEvent.kind === t.kind && e.rawEvent.content === t.content && e.rawEvent.created_at === t.created_at && JSON.stringify(e.rawEvent.tags) === JSON.stringify(t.tags) ? q(e.rawEvent) : t;
}
function Ma(e) {
	let t = J(e.event);
	return {
		eventId: e.event.id,
		event: q(e.event),
		authorPubkey: e.event.pubkey,
		rootEventId: t.rootId,
		parentEventId: t.parentId,
		profile: e.profile ?? null,
		relayUrls: [...e.relayUrls ?? []],
		sources: [...e.sources]
	};
}
function Na(e, t) {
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
function Pa(e, t) {
	return [...e].sort((e, n) => {
		let r = t[e]?.event, i = t[n]?.event;
		return !r || !i ? e.localeCompare(n) : r.created_at === i.created_at ? r.id.localeCompare(i.id) : r.created_at - i.created_at;
	});
}
function Fa(e, t) {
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
function Ia() {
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
var La = 8;
function Ra(e) {
	return G.sanitizeExternalRelayUrls(e, { limit: La });
}
function za(e, t) {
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
function Ba(e) {
	return {
		targetEventId: e.targetEventId,
		status: "loading",
		event: null,
		profile: null,
		authorPubkey: e.authorHint ?? null,
		relayHints: Ra(e.relayHints ?? []),
		errorCode: null,
		updatedAt: null
	};
}
function Va({ getShow: e, getRxNostr: t, getRelayConfig: n, postHistoryRepositoryImpl: r = Ve, contextFetchService: i = $e, deletionRequestsRepositoryImpl: a = Qe, deletionFetchService: o = Sa, profileSyncCoordinator: s = void 0, loadRepostTarget: c = void 0, requireFullVerification: l = !1, notificationPreviews: u = !1, getOwner: d = () => void 0, eventRepositoryImpl: f = r === Ve ? new He(Ae) : void 0 }) {
	let p = l || u, m = s ?? gr({
		getShow: e,
		getRxNostr: t
	}), h = !s, g = S({}), _ = S(w({})), v = S(w({})), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new WeakSet(), A = u ? {
		local: Ia(),
		fetch: Ia(),
		deletion: Ia()
	} : null, j = /* @__PURE__ */ new Map(), ee = 0;
	function M(e) {
		R(_, {
			...D(_),
			[e]: (D(_)[e] ?? 0) + 1
		}, !0);
	}
	function N(e) {
		let t = b.get(e);
		if (t) for (let e of t) M(e);
	}
	function P(e, t) {
		let n = D(g)[e], r = t(n);
		return n && n.status === r.status && n.event === r.event && n.profile === r.profile && n.authorPubkey === r.authorPubkey && n.errorCode === r.errorCode && n.updatedAt === r.updatedAt && Be(n.relayHints, r.relayHints) ? n : (R(g, {
			...D(g),
			[e]: r
		}), N(e), r);
	}
	function F(e, t) {
		return P(e, (n) => {
			let r = n ?? Ba({
				targetEventId: e,
				relationKind: "related-target",
				scopeKey: ""
			});
			return {
				targetEventId: e,
				status: t.status ?? r.status,
				event: t.event === void 0 ? r.event : t.event,
				profile: t.profile === void 0 ? r.profile : t.profile,
				authorPubkey: t.authorPubkey === void 0 ? r.authorPubkey : t.authorPubkey,
				relayHints: t.relayHints ? Ra(t.relayHints) : r.relayHints,
				errorCode: t.errorCode === void 0 ? r.errorCode : t.errorCode,
				updatedAt: t.updatedAt === void 0 ? r.updatedAt : t.updatedAt
			};
		});
	}
	function te(e) {
		let t = D(g)[e.targetEventId], n = Ra([...t?.relayHints ?? [], ...e.relayHints ?? []]), r = t?.authorPubkey ?? e.authorHint ?? null, i = !t || t.authorPubkey !== r || !Be(t.relayHints, n);
		return F(e.targetEventId, {
			authorPubkey: r,
			relayHints: n
		}), i;
	}
	function ne(e) {
		let t = y.get(e.scopeKey) ?? /* @__PURE__ */ new Set();
		t.add(e.targetEventId), y.set(e.scopeKey, t);
		let n = b.get(e.targetEventId) ?? /* @__PURE__ */ new Set();
		n.add(e.scopeKey), b.set(e.targetEventId, n), e.scopeKey in D(v) || R(v, {
			...D(v),
			[e.scopeKey]: 0
		}, !0), e.scopeKey in D(_) || R(_, {
			...D(_),
			[e.scopeKey]: 0
		}, !0);
	}
	async function I(e, t) {
		return (await a.getDeletedTargets([{
			targetAuthorPubkey: e,
			targetEventId: t
		}])).get(e)?.has(t) ?? !1;
	}
	function L(e, t) {
		return !!Ne(e, {
			eventId: t.targetEventId,
			authorHint: p ? null : t.authorHint ?? null,
			authorHints: p ? void 0 : t.authorHints,
			targetKindHint: p ? void 0 : t.targetKindHint,
			relayHints: []
		}) && (p || !t.excludedKinds?.includes(e.kind));
	}
	async function z(e, t) {
		if (!f?.getMany || !e.length || !t()) return;
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = t.targetEventId;
			if (D(g)[e]?.status === "deleted") continue;
			let r = n.get(e);
			r ? r.push(t) : n.set(e, [t]);
		}
		if (!n.size) return;
		let r = new Map([...n.keys()].map((e) => [e, D(g)[e]])), i = (await f.getMany([...n.keys()])).filter((e) => n.get(e.id)?.some((t) => L(e.rawEvent, t)));
		if (!i.length || !t()) return;
		let o = await a.getDeletedTargets(i.map((e) => ({
			targetAuthorPubkey: e.rawEvent.pubkey,
			targetEventId: e.id
		})));
		if (t()) return () => {
			if (t()) for (let e of i) {
				if (D(g)[e.id] !== r.get(e.id)) continue;
				let t = e.rawEvent, n = e.deletedAt !== void 0 || o.get(t.pubkey)?.has(e.id);
				(n || r.get(e.id)?.status !== "resolved") && (n || k.add(t), F(e.id, {
					status: n ? "deleted" : "resolved",
					event: n ? null : t,
					authorPubkey: t.pubkey,
					relayHints: Ra([...e.relayUrls, ...r.get(e.id)?.relayHints ?? []]),
					errorCode: null,
					updatedAt: Date.now()
				}));
			}
		};
	}
	function B(e, t) {
		if (e && t) for (let [n, r] of Object.entries(D(g))) r.authorPubkey === e && F(n, { profile: t });
	}
	function V(e, t) {
		B(e, m.ensureProfile(e, t));
	}
	m.subscribe((t, n) => {
		e() && B(t, n);
	});
	async function H(r, i, s = {}) {
		if (!r.pubkey || !r.id) return !1;
		let c = b.get(r.id), l = t(), u = d(), f = et(n()), p = () => e() && t() === l && d() === u && et(n()) === f && c === b.get(r.id) && !!c?.size, m = await I(r.pubkey, r.id);
		if (!p()) return !1;
		if (m) return F(r.id, {
			status: "deleted",
			event: null,
			authorPubkey: r.pubkey,
			relayHints: i,
			errorCode: null,
			updatedAt: Date.now()
		}), !0;
		let h = t();
		if (!h) return !1;
		let g = `${r.pubkey}:${r.id}`, _ = T.get(g) ?? Promise.resolve().then(async () => {
			try {
				if (!p()) return !1;
				let e = Ie(Ae, r.pubkey), t = o.fetchDeletionRequests(h, {
					targets: [{
						event: r,
						relayUrls: i
					}],
					relayHints: i,
					relayConfig: n()
				});
				E.set(g, t);
				let s = await t.promise;
				if (!p()) return !1;
				if (s.events.length > 0) {
					if (await a.upsertValidDeletionRequests({
						targetEvents: [r],
						deletionEvents: s.events,
						fetchedAt: s.fetchedAt
					}), !p()) return !1;
					Ze.archiveAdoptedAuthored([{ event: r }], {
						ownerPubkeyHex: r.pubkey,
						expectedRevision: await e,
						isActive: p
					});
				}
				let c = await I(r.pubkey, r.id);
				return p() ? (c && F(r.id, {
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
				T.get(g) === _ && (E.delete(g), T.delete(g));
			}
		});
		return T.set(g, _), !s.background && await _;
	}
	function re(e, n) {
		let r = b.get(e.id);
		if (!A || !r?.size || !t() || j.has(e.id)) return;
		let i = { completed: !1 };
		j.set(e.id, i), A.deletion.run(e.id, () => H(e, n)).then(() => {
			i.completed = !0;
		}, () => {
			j.get(e.id) === i && j.delete(e.id);
		});
	}
	async function U(e, t, n, r) {
		if (!n()) return null;
		let i = await I(e.pubkey, e.id);
		if (!n() || !i && r && (await r(), !n() || (i = await I(e.pubkey, e.id), !n()))) return null;
		let a = F(e.id, {
			status: i ? "deleted" : "resolved",
			event: i ? null : e,
			authorPubkey: e.pubkey,
			relayHints: t,
			errorCode: null,
			updatedAt: Date.now()
		});
		return i || (V(e.pubkey, t), re(e, t)), a;
	}
	function ie(e, t) {
		return O.get(e) === t;
	}
	async function W(a, o = {}, s) {
		ne(a);
		let l = D(g)[a.targetEventId], u = te(a), m = D(g)[a.targetEventId] ?? Ba(a), h = s ? null : A, _ = !!o.background && l?.status === "resolved";
		if (p && l?.status === "resolved") {
			if (!Ne(l.event, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: []
			})) o = {
				...o,
				force: !0
			};
			else if (ce(l, a)?.status === "error") return l;
		}
		if ((a.relationKind === "repost" || p) && l?.status === "resolved") {
			let t = ze(l.event)?.event;
			if (t?.id === a.targetEventId && (p || !a.excludedKinds?.includes(t.kind))) {
				let n = D(v)[a.scopeKey], r = b.get(t.id), i = () => e() && n === D(v)[a.scopeKey] && r === b.get(t.id) && r?.has(a.scopeKey), o = () => i() ? I(t.pubkey, t.id) : Promise.resolve(!1), s = await (h ? h.local.run(t.id, o) : o());
				if (!i()) return null;
				if (s) return F(t.id, {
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
				if (a.relationKind === "repost" && l.status === "resolved" && !Pe(l.event, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				})) return await W(a, {
					...o,
					force: !0
				}, s);
				if (l.status === "resolved" && l.authorPubkey) {
					V(l.authorPubkey, D(g)[a.targetEventId]?.relayHints ?? l.relayHints);
					let n = l.event, r = !!n && k.has(n);
					if (n && !s) {
						let e = D(g)[a.targetEventId]?.relayHints ?? l.relayHints;
						h ? re(n, e) : (a.relationKind === "repost" || r) && H(n, e, { background: !0 });
					}
					if (r && a.sourceEventId && f) {
						let r = D(v)[a.scopeKey], i = d(), o = t();
						f.link(a.sourceEventId, n.id, () => e() && i === d() && o === t() && r === D(v)[a.scopeKey]).catch(() => void 0);
					}
				}
				return D(g)[a.targetEventId] ?? l;
			}
			if (l.status === "loading" && !s && x.has(a.targetEventId)) return await x.get(a.targetEventId) ?? D(g)[a.targetEventId] ?? l;
			if (!u && !s && (l.status === "not-found" || l.status === "error")) return D(g)[a.targetEventId] ?? l;
		}
		if (!o.force && !s && x.has(a.targetEventId)) return await x.get(a.targetEventId) ?? D(g)[a.targetEventId] ?? m;
		o.force && (h && j.get(a.targetEventId)?.completed && j.delete(a.targetEventId), C.get(a.targetEventId)?.cancel(), C.delete(a.targetEventId), x.delete(a.targetEventId));
		let y = ++ee;
		O.set(a.targetEventId, y);
		let S = d(), w = t(), T = et(n()), E = () => e() && ie(a.targetEventId, y) && d() === S && t() === w && et(n()) === T;
		async function M() {
			if (!E()) return null;
			let e = await f?.get(a.targetEventId);
			if (!E()) return null;
			if (e && (!o.requireRelayHint || e.relayUrls.length) && L(e.rawEvent, a)) {
				let t = Ra([...e.relayUrls, ...m.relayHints]);
				if (e.deletedAt !== void 0) return F(a.targetEventId, {
					status: "deleted",
					event: null,
					relayHints: t,
					updatedAt: Date.now()
				});
				if (a.sourceEventId && await f.link(a.sourceEventId, e.id, E), !E()) return null;
				if (h) return U(e.rawEvent, t, E);
				let n = F(a.targetEventId, {
					status: "resolved",
					event: e.rawEvent,
					authorPubkey: e.rawEvent.pubkey,
					relayHints: t,
					errorCode: null,
					updatedAt: Date.now()
				});
				return V(e.rawEvent.pubkey, t), s || H(e.rawEvent, t, { background: !0 }), n;
			}
			let t = s ? {
				event: s.target,
				relayHints: m.relayHints
			} : a.relationKind === "repost" ? await c?.(a) : null;
			if (!E()) return null;
			let n = t && Pe(t.event, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: a.relayHints ?? []
			});
			if (n && (!o.requireRelayHint || t.relayHints.length > 0)) {
				let e = Ra([...t.relayHints, ...m.relayHints]);
				if (h) return U(n.event, e, E);
				let r = F(a.targetEventId, {
					status: "resolved",
					event: n.event,
					authorPubkey: n.event.pubkey,
					relayHints: e,
					errorCode: null,
					updatedAt: Date.now()
				});
				return V(n.event.pubkey, e), s || H(n.event, e, { background: !0 }), r;
			}
			let i = await r.getByEventId(a.targetEventId);
			if (!E()) return D(g)[a.targetEventId] ?? null;
			let l = p && i ? Ne(i.rawEvent, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: []
			}) : null;
			if (i && (!p || l) && (!o.requireRelayHint || [
				...i.relayHints,
				...i.acceptedRelays,
				...i.fetchedRelays ?? []
			].length > 0) && (a.relationKind !== "repost" || Pe(i.rawEvent, {
				eventId: a.targetEventId,
				authorHint: null,
				relayHints: []
			}))) {
				let e = Ra([
					...m.relayHints,
					...i.relayHints,
					...i.acceptedRelays,
					...i.fetchedRelays ?? []
				]);
				if (typeof i.deletedAt == "number") return F(a.targetEventId, {
					status: "deleted",
					event: null,
					authorPubkey: l?.event.pubkey ?? i.pubkeyHex,
					relayHints: e,
					errorCode: null,
					updatedAt: Date.now()
				});
				let t = l?.event ?? (a.relationKind === "repost" ? Pe(i.rawEvent).event : Aa(i)), n = e;
				if (h) return U(t, n, E);
				let r = F(a.targetEventId, {
					status: "resolved",
					event: t,
					authorPubkey: t.pubkey,
					relayHints: n,
					errorCode: null,
					updatedAt: Date.now()
				});
				return V(t.pubkey, n), s || H(t, n, { background: !0 }), D(g)[a.targetEventId] ?? r;
			}
			return null;
		}
		let N = (async () => {
			try {
				_ || F(a.targetEventId, {
					status: "loading",
					errorCode: null
				});
				let r = await (h ? h.local.run(a.targetEventId, M) : M());
				if (r || !E()) return r;
				if (!p && a.authorHint && a.relationKind !== "repost") {
					let e = await H(za(a.targetEventId, a.authorHint), m.relayHints);
					if (!E() || e) return D(g)[a.targetEventId] ?? null;
				}
				let o = t();
				if (!o || !e()) return _ ? D(g)[a.targetEventId] ?? m : F(a.targetEventId, {
					status: "error",
					event: null,
					authorPubkey: m.authorPubkey,
					relayHints: m.relayHints,
					errorCode: "nostr_not_ready",
					updatedAt: Date.now()
				});
				let c = async () => {
					if (!E()) return null;
					let e = (s ? C.get(a.targetEventId) : void 0) ?? i.fetchEventById(o, {
						eventId: a.targetEventId,
						authorHint: a.authorHint,
						relayHints: m.relayHints,
						relayConfig: n()
					});
					return C.set(a.targetEventId, e), e.promise;
				}, l = await (h ? h.fetch.run(a.targetEventId, c) : c());
				if (!E() || !l) return D(g)[a.targetEventId] ?? null;
				if (C.delete(a.targetEventId), !l.event) {
					if (!p && a.authorHint && a.relationKind !== "repost") {
						let e = await H(za(a.targetEventId, a.authorHint), m.relayHints);
						if (!E() || e) return D(g)[a.targetEventId] ?? null;
					}
					return _ ? D(g)[a.targetEventId] ?? m : F(a.targetEventId, {
						status: "not-found",
						event: null,
						authorPubkey: m.authorPubkey,
						relayHints: m.relayHints,
						errorCode: null,
						updatedAt: Date.now()
					});
				}
				let u = Ra([...l.relayUrl ? [l.relayUrl] : [], ...m.relayHints]), d = p ? Ne(l.event, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				}) : null;
				if (p && !d) return F(a.targetEventId, {
					status: "error",
					event: null,
					errorCode: "invalid_event",
					updatedAt: Date.now()
				});
				let v = d?.event ?? l.event;
				if (!p && a.excludedKinds?.includes(v.kind)) return F(a.targetEventId, {
					status: "error",
					event: null,
					errorCode: "invalid_event",
					updatedAt: Date.now()
				});
				if (a.relationKind === "repost" && !Pe(v, {
					eventId: a.targetEventId,
					authorHint: null,
					relayHints: []
				})) throw Error("invalid_repost_target");
				let y = u;
				if (h) {
					let e = f ? () => f.save(v, y, E, a.sourceEventId) : void 0;
					return await h.local.run(a.targetEventId, () => U(v, y, E, e));
				}
				let b = !s && await H(v, y, { background: a.relationKind === "repost" });
				if (!E()) return D(g)[a.targetEventId] ?? null;
				if (b) return v.id !== a.targetEventId && F(a.targetEventId, {
					status: "deleted",
					event: null,
					authorPubkey: v.pubkey,
					relayHints: y,
					errorCode: null,
					updatedAt: Date.now()
				}), D(g)[a.targetEventId] ?? null;
				if (f) {
					let e = Ne(v, {
						eventId: a.targetEventId,
						authorHint: p ? null : a.authorHint ?? null,
						authorHints: p ? void 0 : a.authorHints,
						targetKindHint: p ? void 0 : a.targetKindHint,
						relayHints: []
					});
					if (!e && p) throw Error("invalid_related_event");
					if (e && await f.save(e.event, y, E, a.sourceEventId), !E()) return null;
				}
				let x = F(a.targetEventId, {
					status: "resolved",
					event: v,
					authorPubkey: v.pubkey,
					relayHints: y,
					errorCode: null,
					updatedAt: Date.now()
				});
				return V(v.pubkey, y), D(g)[a.targetEventId] ?? x;
			} catch {
				return E() ? _ ? D(g)[a.targetEventId] ?? m : F(a.targetEventId, {
					status: "error",
					event: null,
					authorPubkey: m.authorPubkey,
					relayHints: m.relayHints,
					errorCode: "fetch_failed",
					updatedAt: Date.now()
				}) : D(g)[a.targetEventId] ?? null;
			} finally {
				ie(a.targetEventId, y) && (C.delete(a.targetEventId), x.delete(a.targetEventId));
			}
		})();
		return x.set(a.targetEventId, N), await N;
	}
	async function ae(e, t = {}) {
		return ce(await W(e, t), e);
	}
	async function G(n, r) {
		let i = Pe(r, {
			eventId: n.targetEventId,
			authorHint: n.authorHint ?? null,
			relayHints: n.relayHints ?? []
		});
		if (n.relationKind !== "repost" || !i || !Le(i.event.kind) || !e() || !t()) return null;
		ne(n);
		let a = b.get(n.targetEventId), o = D(v)[n.scopeKey], s = t(), c = () => e() && t() === s && a === b.get(n.targetEventId) && a?.has(n.scopeKey) && o === D(v)[n.scopeKey], l = await W(n, { requireRelayHint: !0 }, { target: i.event });
		if (!c() || l?.status !== "resolved" || !Pe(l.event, {
			eventId: i.event.id,
			authorHint: i.event.pubkey,
			relayHints: []
		})) return null;
		let u = await I(i.event.pubkey, i.event.id);
		return c() ? u ? F(i.event.id, {
			status: "deleted",
			event: null,
			authorPubkey: i.event.pubkey,
			errorCode: null,
			updatedAt: Date.now()
		}) : l : null;
	}
	async function oe(e, t = {}) {
		return await Promise.all(e.map((e) => ae(e, t)));
	}
	async function se(e, t = {}) {
		return await ae(e, {
			...t,
			force: !0
		});
	}
	function ce(e, t) {
		return !t || !e?.event || !p && !k.has(e.event) ? e : !Ne(e.event, {
			eventId: e.targetEventId,
			authorHint: t.authorHint ?? null,
			authorHints: t.authorHints,
			targetKindHint: t.targetKindHint,
			relayHints: []
		}) || t.excludedKinds?.includes(e.event.kind) ? {
			...e,
			status: "error",
			event: null,
			errorCode: "invalid_event"
		} : e;
	}
	function K(e, t) {
		return ce(D(g)[e] ?? null, t);
	}
	function le(e) {
		return D(_)[e] ?? 0;
	}
	function q(e) {
		let t = y.get(e);
		if (t) for (let n of t) {
			let t = b.get(n);
			if (t && (t.delete(e), !(t.size > 0))) {
				b.delete(n), j.delete(n), A?.local.cancel(n), A?.fetch.cancel(n), A?.deletion.cancel(n), O.delete(n), C.get(n)?.cancel(), C.delete(n);
				for (let e of T.keys()) e.endsWith(`:${n}`) && (E.get(e)?.cancel(), E.delete(e), T.delete(e));
				x.delete(n);
			}
		}
		y.delete(e), R(v, {
			...D(v),
			[e]: (D(v)[e] ?? 0) + 1
		}, !0), M(e);
	}
	function J() {
		A?.local.reset(), A?.fetch.reset(), A?.deletion.reset(), j.clear(), C.forEach((e) => e.cancel()), E.forEach((e) => e.cancel()), C.clear(), E.clear(), x.clear(), T.clear(), y.clear(), b.clear(), h && m.reset(), O.clear(), R(g, {}), R(_, {}, !0), R(v, {}, !0);
	}
	return {
		ensureTarget: ae,
		prepareLocalTargets: z,
		prepareRepostTarget: G,
		ensureTargets: oe,
		retryTarget: se,
		getTargetSnapshot: K,
		getScopeRevision: le,
		invalidateScope: q,
		reset: J
	};
}
var Ha = 8, Ua = {
	byPostId: {},
	contextsByEventId: {}
};
function Wa(e) {
	return G.sanitizeExternalRelayUrls(e, { limit: Ha });
}
function Ga(e) {
	return {
		sourceEventId: e.sourceEventId,
		targetEventId: e.targetEventId,
		relationKind: e.relationKind,
		relayHints: Wa(e.relayHints),
		authorHint: e.authorHint,
		scopeKey: e.scopeKey
	};
}
var Ka = {
	buildIndex(e) {
		let t = {}, n = {};
		for (let r of e) {
			let e = gi(r);
			if (e.length !== 0) {
				t[r.eventId] = e;
				for (let t of e) {
					let e = n[t.eventId];
					n[t.eventId] = {
						eventId: t.eventId,
						sourceEventId: e?.sourceEventId ?? r.eventId,
						authorHint: e?.authorHint ?? t.authorHint,
						relayHints: Wa([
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
		return Ga({
			sourceEventId: e.sourceEventId,
			targetEventId: e.eventId,
			relationKind: "quote",
			relayHints: e.relayHints,
			authorHint: e.authorHint,
			scopeKey: t
		});
	}
}, qa = {
	getRelayHints(e, t) {
		let n = J(t.event);
		return Wa([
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
		let t = J(e.event);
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
		return Ga({
			sourceEventId: e.sourceEventId,
			targetEventId: e.targetEventId,
			relationKind: "reply-parent",
			relayHints: e.relayHints,
			authorHint: e.authorHint,
			scopeKey: t
		});
	}
}, Ja = 0;
function Ya(e) {
	switch (e) {
		case void 0: return "idle";
		case "resolved":
		case "not-found":
		case "deleted":
		case "error": return e;
		default: return "loading";
	}
}
function Xa(e, t) {
	let n = Ya(t?.status);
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
function Za({ getShow: e, getPosts: n, getSourceEvents: r = void 0, getRxNostr: i, getRelayConfig: a, postHistoryRepositoryImpl: o = Ve, contextFetchService: s = $e, deletionRequestsRepositoryImpl: c = Qe, deletionFetchService: l = Sa, profileSyncCoordinator: u = void 0, relatedTargetResolver: d = void 0 }) {
	let f = d ?? Va({
		getShow: e,
		getRxNostr: i,
		getRelayConfig: a,
		postHistoryRepositoryImpl: o,
		contextFetchService: s,
		deletionRequestsRepositoryImpl: c,
		deletionFetchService: l,
		profileSyncCoordinator: u
	}), p = !d, m = `post-history-quote-preview:${++Ja}`, h = `${m}:nested`, g = `${m}:sources`, _ = S(0), v = null, y = [], b = Ua, x = Ua, C = "", w = Ua, T = 0, E = { value: 0 }, O = { value: 0 }, k = /* @__PURE__ */ new WeakMap();
	function A(e, t) {
		let n = k.get(e);
		return n || (n = We(e, t), k.set(e, n)), n;
	}
	function j() {
		let t = n();
		return t !== v && (v = t, b = Ka.buildIndex(t)), e() ? b : Ua;
	}
	function ee() {
		let t = new Set(n().map((e) => e.eventId)), i = [];
		for (let e of r?.() ?? []) t.has(e.event.id) || (t.add(e.event.id), i.push(A(e.event, e.relayHints)));
		return (i.length !== y.length || i.some((e, t) => e !== y[t])) && (y = i, x = i.length > 0 ? Ka.buildIndex(i) : Ua), e() ? x : Ua;
	}
	function N(e) {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) for (let [e, i] of Object.entries(r.contextsByEventId)) {
			if (n.has(e)) continue;
			let r = f.getTargetSnapshot(e, i);
			r?.status === "resolved" && r.event && (n.add(e), t.push(A(r.event, r.relayHints)));
		}
		let r = t.map((e) => e.eventId).join(",");
		return r !== C && (C = r, w = t.length > 0 ? Ka.buildIndex(t) : Ua), w;
	}
	let P = t(j), F = t(ee), te = t(() => N([D(P), D(F)]));
	function I() {
		p && f.reset();
	}
	function z(e) {
		return D(_), (e ?? []).map((e) => Xa(e.eventId, f.getTargetSnapshot(e.eventId, e)));
	}
	function V(e) {
		return z(D(P).byPostId[e] ?? D(F).byPostId[e]);
	}
	function H(e) {
		return V(e.eventId);
	}
	function re(e) {
		return z(D(te).byPostId[e]);
	}
	function U(t) {
		if (!e()) return;
		let n = D(P);
		n.contextsByEventId[t] && W(n, m, () => T, !0, t);
		let r = D(F);
		r.contextsByEventId[t] && W(r, g, () => O.value, !0, t);
		let i = D(te);
		i.contextsByEventId[t] && W(i, h, () => E.value, !0, t);
	}
	function ie(e, t, n) {
		let r = /* @__PURE__ */ new Map();
		for (let [i, a] of Object.entries(e.byPostId)) for (let o of a) {
			if (n && o.eventId !== n) continue;
			let a = e.contextsByEventId[o.eventId], s = Ka.toDescriptor({
				...a,
				sourceEventId: i,
				authorHint: o.authorHint
			}, t), c = r.get(o.eventId);
			c ? c.push(s) : r.set(o.eventId, [s]);
		}
		return r;
	}
	async function W(t, n, r, i = !1, a) {
		let o = r();
		await Promise.all([...ie(t, n, a).values()].map(async (t) => {
			for (let n = 0; n < t.length; n++) {
				if (!e() || o !== r()) return;
				let a = t[n], s = f.getTargetSnapshot(a.targetEventId), c = await f.ensureTarget(a, { force: n === 0 ? i : s?.status !== "resolved" });
				if (c?.status === "resolved" || c?.status === "deleted" || c?.status !== "not-found" && c?.errorCode !== "invalid_event") return;
			}
		}));
	}
	async function ae(t) {
		e() && await W(Ka.buildIndex(t), m, () => T, !0);
	}
	L(() => {
		e() && R(_, f.getScopeRevision(m) + f.getScopeRevision(g) + f.getScopeRevision(h));
	}), L(() => {
		if (!e()) return;
		i(), a();
		let t = D(P);
		return T++, M(() => {
			W(t, m, () => T);
		}), () => {
			T++, f.invalidateScope(m);
		};
	});
	function G(t, n, r) {
		let o = S(0);
		L(() => {
			if (e()) return i(), a(), M(() => {
				B(o);
			}), () => {
				r.value++, f.invalidateScope(n);
			};
		}), L(() => {
			if (!e()) return;
			D(o);
			let i = t();
			M(() => {
				W(i, n, () => r.value);
			});
		});
	}
	G(() => D(F), g, O), G(() => D(te), h, E);
	function oe() {
		T++, E.value++, O.value++, f.invalidateScope(m), f.invalidateScope(g), f.invalidateScope(h);
	}
	return ne(() => {
		oe(), I();
	}), {
		getQuotePreviews: H,
		getQuotePreviewsByEventId: V,
		getNestedQuotePreviews: re,
		collectLocalDescriptors: (e) => [...ie(Ka.buildIndex(e), m).values()].flat(),
		retryQuotePreview: U,
		refreshQuotePreviews: ae,
		suspend: oe
	};
}
function Qa(e) {
	return e.isSearchMode ? e.totalCountKnown === !1 ? { key: e.totalCountStatus === "failed" ? "postHistory.countUnavailable" : "postHistory.countLoading" } : e.totalCount <= 0 ? null : {
		key: "postHistory.searchCountSummary",
		values: { total: e.totalCount }
	} : e.totalCountKnown ? {
		key: "postHistory.visibleCountSummary",
		values: { total: e.totalCount }
	} : e.totalCountStatus === "failed" ? { key: "postHistory.countUnavailable" } : { key: "postHistory.countLoading" };
}
function $a(e) {
	return e.direction === "older" ? e.isSearchMode ? "postHistory.loadOlderSearchResults" : "postHistory.loadOlder" : e.isSearchMode ? "postHistory.loadNewerSearchResults" : "postHistory.loadNewer";
}
function eo(e) {
	return e.status === "loading" ? { key: "postHistory.checkingReplies" } : e.status === "failed" ? { key: "postHistory.recheckReplies" } : e.status === "loaded" ? e.replyCount === 0 ? { key: "postHistory.recheckReplies" } : e.visible ? { key: "postHistory.hideReplies" } : {
		key: "postHistory.showRepliesWithCount",
		values: { count: e.replyCount }
	} : { key: "postHistory.checkReplies" };
}
function to(e) {
	return e.visible ? { key: "postHistory.hideReactions" } : {
		key: "postHistory.showReactionsWithCount",
		values: { count: e.reactionCount }
	};
}
function no(e) {
	return e === "+";
}
function ro(e) {
	let t = e.trim();
	return t ? St(t) ? t : gt(t) : "+";
}
var io = [
	1,
	6,
	7,
	16,
	42,
	1111
];
function ao(e) {
	if (Re(e.kind)) return si({
		kind: e.kind,
		sourceContent: "",
		tags: [],
		media: []
	});
	let t = ro(e.content);
	return si({
		kind: e.kind,
		sourceContent: e.content,
		displayContent: t === "+" ? "❤️" : t,
		tags: e.tags,
		media: []
	});
}
function oo(e) {
	return e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
}
function so(e, t, n) {
	let r = Array.from(new Set(t.filter((e) => !!e))), i = new Map(r.map((e) => [e, []]));
	for (let t of e) n(t) && i.get(t.parentEventId)?.push(t);
	return r.flatMap((e) => oo(i.get(e) ?? []));
}
var co = class {
	repository;
	constructor(e = Ot) {
		this.repository = e;
	}
	async getReactionRecords(e, t) {
		return (await (t ? this.repository.getChildInteractions(e, t) : this.repository.getChildInteractions(e))).filter((e) => e.kind === 7);
	}
	async getReactionRecordsForParents(e, t) {
		let n = Array.from(new Set(e.filter((e) => !!e)));
		return so(this.repository.getChildInteractionsForParents ? await (t ? this.repository.getChildInteractionsForParents(n, t) : this.repository.getChildInteractionsForParents(n)) : (await Promise.all(n.map((e) => this.getReactionRecords(e, t?.find((t) => t.eventId === e))))).flat(), n, (e) => e.kind === 7);
	}
}, lo = class {
	repository;
	constructor(e = Ot) {
		this.repository = e;
	}
	async getDirectReplyRecords(e) {
		return this.repository.getDirectReplyInteractions(e);
	}
	async getDirectReplyRecordsForParents(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return so(this.repository.getChildInteractionsForParents ? await this.repository.getChildInteractionsForParents(t) : (await Promise.all(t.map((e) => this.getDirectReplyRecords(e)))).flat(), t, (e) => e.kind === 1 || e.kind === 42 || e.kind === 1111);
	}
}, uo = class {
	repository;
	constructor(e = Ot) {
		this.repository = e;
	}
	async getRelatedEventRecords(e) {
		return this.repository.getChildInteractions(e);
	}
	async getDirectReplyRecords(e) {
		return this.repository.getDirectReplyInteractions(e);
	}
}, fo = new co(), po = new lo();
new uo();
var mo = 1e3, ho = 7776e6;
function go(e) {
	return Number.isSafeInteger(e) && e > 0;
}
function _o(e) {
	return { ...e };
}
function vo(e) {
	return Array.from(new Set(e.filter(wt)));
}
var yo = new class {
	db;
	now;
	maxRecords;
	ttlMs;
	constructor(e = Ae, t = Date.now, n = mo, r = ho) {
		this.db = e, this.now = t, this.maxRecords = n, this.ttlMs = r;
	}
	async get(e) {
		if (!wt(e)) return null;
		let t = await this.db.customEmojiImageMeta.get(e);
		return t ? _o(t) : null;
	}
	async getMany(e) {
		let t = vo(e);
		if (t.length === 0) return {};
		let n = await this.db.customEmojiImageMeta.bulkGet(t), r = {};
		return n.forEach((e) => {
			e && (r[e.url] = _o(e));
		}), r;
	}
	async upsert(e) {
		if (!wt(e.url) || !go(e.width) || !go(e.height)) return null;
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
		}), _o(r);
	}
	async touchMany(e, t = this.now()) {
		let n = vo(e);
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
function bo({ getShow: e, getSessionOpen: n = e, getEmojiUrls: r, onStateChanged: i = () => void 0 }) {
	let a = S(w({})), o = S(w({})), s = 0, c = new AbortController(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), f = {}, p = null, m = t(() => r().join("\n")), h = t(() => D(m) ? D(m).split("\n") : []);
	function g(e) {
		let t = {};
		for (let n of e) {
			if (l.has(n)) {
				t[n] = "loading";
				continue;
			}
			let e = D(a)[n];
			(e === "ready" || e === "failed") && (t[n] = e);
		}
		let n = e.filter((e) => !t[e]);
		for (let e of n) l.add(e), t[e] = "loading";
		return k(D(a), t) || R(a, t, !0), n;
	}
	function _(e) {
		return {
			url: e.url,
			width: e.width,
			height: e.height,
			aspectRatio: e.aspectRatio
		};
	}
	function v(e) {
		return Number.isSafeInteger(e.width) && Number.isSafeInteger(e.height) && (e.width ?? 0) > 0 && (e.height ?? 0) > 0 && Number.isFinite(e.aspectRatio) && (e.aspectRatio ?? 0) > 0;
	}
	function y(e) {
		let t = !1, n = { ...D(o) };
		for (let [r, i] of Object.entries(e)) {
			let e = n[r];
			(e?.width !== i.width || e?.height !== i.height || e?.aspectRatio !== i.aspectRatio) && (n[r] = i, t = !0);
		}
		t && R(o, n, !0);
	}
	async function b(t) {
		if (t.length === 0) return;
		let n = s, r = () => {
			if (n === s) for (let e of t) u.delete(e);
		};
		try {
			let i = await yo.getMany(t);
			if (n !== s) return;
			if (!e()) {
				r();
				return;
			}
			let a = Object.keys(i);
			if (a.length === 0) return;
			y(Object.fromEntries(a.map((e) => [e, _(i[e])]))), yo.touchMany(a);
		} catch {
			r();
		}
	}
	async function x(e) {
		try {
			await yo.upsert(e);
		} catch {}
	}
	async function C(t) {
		let n = s, r = await Tt(t, { signal: c.signal });
		e() && n === s && (D(h).includes(t) ? (r.ready && v(r) && (f[t] = _({
			url: t,
			width: r.width,
			height: r.height,
			aspectRatio: r.aspectRatio
		}), x({
			url: t,
			width: r.width,
			height: r.height
		})), d.set(t, r.ready ? "ready" : "failed"), E()) : l.delete(t));
	}
	function T() {
		p = null;
		let e = f;
		f = {}, Object.keys(e).length > 0 && y(e);
		let t = null;
		for (let [e, n] of d) l.delete(e), D(a)[e] !== n && (t ??= { ...D(a) }, t[e] = n);
		d.clear(), t && R(a, t, !0);
	}
	function E() {
		p === null && (p = setTimeout(T, 0));
	}
	function O() {
		p !== null && clearTimeout(p), p = null, d.clear(), f = {};
	}
	function k(e, t) {
		let n = Object.keys(e), r = Object.keys(t);
		return n.length === r.length && n.every((n) => e[n] === t[n]);
	}
	function A() {
		s++, c.abort(), c = new AbortController(), O(), l.clear(), u.clear(), R(a, Object.fromEntries(Object.entries(D(a)).filter(([, e]) => e !== "loading")), !0);
	}
	function j() {
		s++, c.abort(), c = new AbortController(), O(), R(a, {}, !0), l.clear(), u.clear();
	}
	return L(() => {
		if (!e()) return;
		let t = D(h).filter((e) => !u.has(e));
		for (let e of t) u.add(e);
		b(t);
	}), L(() => {
		if (!e()) return;
		let t = g(D(h));
		for (let e of t) C(e);
	}), L(() => {
		e() && (D(a), D(o), i());
	}), L(() => {
		n() || M(j);
	}), ne(() => {
		s++, c.abort(), O();
	}), {
		suspend: A,
		get emojiLoadStateByUrl() {
			return D(a);
		},
		get emojiImageMetaByUrl() {
			return D(o);
		},
		resetState: j
	};
}
export { xi as A, Ar as B, ja as C, da as D, ma as E, oi as F, pr as G, xr as H, br as I, Xt as J, dr as K, vr as L, gi as M, _i as N, ca as O, si as P, Ur as R, Aa as S, _a as T, yr as U, jr as V, gr as W, Kt as X, Yt as Y, Ut as Z, ka as _, ao as a, Oa as b, $a as c, Za as d, Ka as f, Ea as g, Fa as h, io as i, vi as j, bi as k, to as l, Va as m, po as n, no as o, qa as p, ln as q, fo as r, Qa as s, bo as t, eo as u, Ma as v, Sa as w, Pa as x, Na as y, Mr as z };

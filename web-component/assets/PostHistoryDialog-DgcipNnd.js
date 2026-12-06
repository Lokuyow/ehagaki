import { A as e, B as t, Ct as n, D as r, Dt as i, E as a, F as o, J as s, K as c, M as l, Nt as u, O as d, Ot as f, Pt as p, R as m, U as h, V as g, Z as _, a as ee, at as v, bt as y, dt as te, f as ne, ft as b, gt as re, ht as x, i as S, it as C, lt as w, o as T, ot as E, pt as D, q as O, r as k, s as ie, t as ae, ut as oe, vt as A, x as j, xt as se } from "./index-client-CqCiFHFs.js";
import { Y as ce } from "./create-id-Cd4xXLEB.js";
import { t as le } from "./Button-CTMIHhRx.js";
import { i as ue, n as de, r as fe, t as pe } from "./tabs-trigger-DJteq3JU.js";
import { t as me } from "./appAssetUrl-ZSflQC3N.js";
import { _ as he, g as ge, h as _e, lt as ve, m as ye } from "./App-DLNzR2tf.js";
import { t as be } from "./DialogWrapper-BkM7GJRd.js";
var M = .22, N = .33, xe = "input, textarea, select, option, video, audio, [contenteditable]:not([contenteditable='false']), [role='menu'], [role='listbox'], .ehagaki-pswp";
function Se(e, t) {
	return !Number.isFinite(e) || !(t > 48) ? !1 : e < 24 || e > t - 24;
}
function P(e) {
	if (!(e instanceof Element)) return !1;
	if (e.closest(xe)) return !0;
	let t = e.closest("[data-media-gallery]");
	return t !== null && t.scrollWidth > t.clientWidth + 1;
}
function Ce(e) {
	return !!e?.querySelector("[role='menu'], [role='listbox']");
}
function we(e, t) {
	let n = Math.abs(e), r = Math.abs(t);
	return n < 10 && r < 10 ? "undecided" : n > r && n >= 10 ? "horizontal" : r >= 10 ? "vertical" : "undecided";
}
function F(e, t) {
	return t < 0 && e === "posts" ? "media" : t > 0 && e === "media" ? "posts" : null;
}
function Te(e) {
	if (e === 0) return 0;
	let t = Math.abs(e) * N;
	return Math.sign(e) * Math.min(t, 72);
}
function I(e, t, n) {
	if (!F(e, t)) return Te(t);
	let r = Math.max(n, 0);
	return r === 0 ? 0 : Math.max(-r, Math.min(r, t));
}
function Ee(e) {
	let t = F(e.tab, e.dx), n = Math.abs(e.dx), r = Math.max(e.width, 0) * M, i = e.dx !== 0 && Math.sign(e.velocityX) === Math.sign(e.dx), a = t !== null && i && Math.abs(e.velocityX) > .45 && n > 24, o = !e.reducedMotion;
	return t && (n >= r || a) ? {
		type: "commit",
		tab: t,
		animate: o
	} : {
		type: "cancel",
		animate: o
	};
}
function L(e, t, n) {
	let r = +(e === "media");
	return n > 0 ? r + -t / n : r;
}
function De(e, t) {
	let n = e[e.length - 1]?.x;
	return n === void 0 ? Number.isFinite(t) ? t : 0 : !Number.isFinite(t) || t === 0 && n !== 0 ? n : t;
}
function R(e) {
	if (e.length < 2) return 0;
	let t = e[e.length - 1], n = e[0];
	for (let r = e.length - 2; r >= 0 && (n = e[r], !(t.t - e[r].t >= 32)); --r);
	let r = t.t - n.t;
	return r <= 0 ? 0 : (t.x - n.x) / r;
}
var z = "(hover: none) and (pointer: coarse)", B = "(prefers-reduced-motion: reduce)", V = 400;
function H(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return !1;
	try {
		return window.matchMedia(e).matches;
	} catch {
		return !1;
	}
}
function U(e, t) {
	e.push(t);
	let n = t.t;
	for (; e.length > 1 && n - e[0].t > 120;) e.shift();
}
function W(e) {
	let t = (e) => {
		e.preventDefault(), e.stopPropagation();
	};
	e.addEventListener("click", t, !0), window.setTimeout(() => e.removeEventListener("click", t, !0), V);
}
function Oe(e) {
	let t = y(0), r = y(!1), i = y(0), a = y(null);
	oe(() => {
		let n = C(a), o = e.getOpen();
		if (!n || !o) {
			A(t, 0), A(r, !1);
			return;
		}
		let s = null, c = 0, l = 0, u = () => {
			l += 1, c && cancelAnimationFrame(c), c = 0;
		}, d = (e, n, r, i) => {
			let a = ++l;
			if (!r) {
				A(t, n, !0), a === l && i();
				return;
			}
			let o = performance.now(), s = (r) => {
				if (a !== l) return;
				let u = Math.min(1, (r - o) / 200), d = 1 - (1 - u) ** 3;
				A(t, e + (n - e) * d), u < 1 ? c = requestAnimationFrame(s) : i();
			};
			c = requestAnimationFrame(s);
		}, f = (a, o, c) => {
			let l = s;
			if (!l) return;
			if (l.touchTarget?.removeEventListener("touchmove", g), s = null, A(r, !1), l.axis !== "horizontal") {
				A(t, 0);
				return;
			}
			W(n), A(i, l.width, !0);
			let u = De(l.samples, a), f = u - l.startX;
			U(l.samples, {
				x: u,
				t: o
			});
			let p = I(l.tab, f, l.width);
			if (A(t, p, !0), !c || e.getGestureBlocked()) {
				d(p, 0, !H(B), () => {
					A(t, 0);
				});
				return;
			}
			let m = Ee({
				tab: l.tab,
				dx: f,
				width: l.width,
				velocityX: R(l.samples),
				reducedMotion: H(B)
			});
			if (m.type === "cancel") {
				d(p, 0, m.animate, () => {
					A(t, 0);
				});
				return;
			}
			let h = Math.sign(f) * l.width;
			d(p, h, m.animate, () => {
				A(t, 0), e.onCommit(m.tab);
			});
		}, p = (e, n, i) => {
			if (!s || s.axis === "vertical") return;
			let a = e - s.startX, o = n - s.startY;
			if (s.axis === "pending") {
				let e = we(a, o);
				if (e === "undecided" || (s.axis = e, e === "vertical")) return;
			}
			A(r, !0), U(s.samples, {
				x: e,
				t: i
			}), A(t, I(s.tab, a, s.width), !0);
		}, m = (t) => {
			if (s && t.pointerId !== s.pointerId) {
				if (t.pointerType === "touch") {
					let e = s.samples.at(-1)?.x ?? s.startX;
					f(e, t.timeStamp, !1);
				}
				return;
			}
			if (!t.isPrimary || t.button !== 0 || t.pointerType === "mouse" || s || !H(z) || e.getGestureBlocked() || Ce(n.ownerDocument) || Se(t.clientX, window.innerWidth) || P(t.target)) return;
			let r = n.clientWidth;
			r > 0 && (s = {
				touchTarget: t.target,
				pointerId: t.pointerId,
				startX: t.clientX,
				startY: t.clientY,
				tab: e.getTab(),
				axis: "pending",
				samples: [{
					x: t.clientX,
					t: t.timeStamp
				}],
				width: r
			}, s.touchTarget?.addEventListener("touchmove", g, { passive: !1 }), A(i, r, !0));
		}, h = (e) => {
			s && e.pointerId === s.pointerId && p(e.clientX, e.clientY, e.timeStamp);
		}, g = (e) => {
			s?.axis === "horizontal" && e.touches.length === 1 && e.cancelable && e.preventDefault();
		}, _ = (e) => {
			s && e.pointerId === s.pointerId && f(e.clientX, e.timeStamp, !0);
		}, ee = (e) => {
			s && e.pointerId === s.pointerId && f(e.clientX, e.timeStamp, !0);
		};
		return n.addEventListener("pointerdown", m), n.addEventListener("pointermove", h), n.addEventListener("touchmove", g, { passive: !1 }), n.addEventListener("pointerup", _), n.addEventListener("pointercancel", ee), () => {
			u(), s?.touchTarget?.removeEventListener("touchmove", g), s = null, n.removeEventListener("pointerdown", m), n.removeEventListener("pointermove", h), n.removeEventListener("touchmove", g), n.removeEventListener("pointerup", _), n.removeEventListener("pointercancel", ee);
		};
	});
	let o = n(() => L(e.getTab(), C(t), C(i)));
	return {
		attachment: (e) => (A(a, e, !0), () => {
			C(a) === e && A(a, null);
		}),
		get dragPx() {
			return C(t);
		},
		get dragging() {
			return C(r);
		},
		get indicatorProgress() {
			return C(o);
		}
	};
}
var ke = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure",
	"readOnly"
]), Ae = s("<span class=\"xmark-icon svg-icon\" aria-hidden=\"true\"></span>"), je = s("<!> <!>", 1), Me = s("<span class=\"history-tab-indicator svelte-uxr0i8\" aria-hidden=\"true\"></span>"), Ne = s("<span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span>"), Pe = s("<span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span>"), Fe = s("<div class=\"history-opening-post svelte-uxr0i8\"><div class=\"history-opening-post-body svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <!></div> <div class=\"history-opening-post-footer svelte-uxr0i8\"><span class=\"history-opening-block history-opening-date svelte-uxr0i8\"></span> <div class=\"history-opening-post-actions svelte-uxr0i8\"></div> <span class=\"history-opening-block history-opening-menu svelte-uxr0i8\"></span></div></div>"), Ie = s("<div class=\"history-opening-post-heading svelte-uxr0i8\"><div class=\"history-opening-heading-main svelte-uxr0i8\"><span class=\"history-opening-block history-opening-month svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-heading-actions svelte-uxr0i8\"></div></div> <div class=\"history-opening-post-list\"></div>", 1), Le = s("<div class=\"history-opening-media-tile svelte-uxr0i8\"><div class=\"history-opening-media-meta svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-media-action svelte-uxr0i8\"></span></div>"), Re = s("<div class=\"history-opening-media-toolbar svelte-uxr0i8\"><div class=\"history-opening-media-server svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-chevron svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-media-grid svelte-uxr0i8\"></div>", 1), ze = s("<div class=\"history-opening-placeholder svelte-uxr0i8\" aria-hidden=\"true\"><!></div>"), Be = s("<div><div><!> <!></div> <div class=\"history-tab-viewport svelte-uxr0i8\"><div class=\"history-tab-panels svelte-uxr0i8\"><!> <!></div> <!></div></div>"), Ve = {
	hash: "svelte-uxr0i8",
	code: ".post-history-dialog.dialog {top:0;translate:-50% 0;height:100svh;max-height:100svh;--btn-post-preview-action-hover: var(--svg);}.post-history-dialog.dialog[data-state=\"open\"] { animation: svelte-uxr0i8-history-open 250ms ease-out;}.post-history-dialog.dialog.dialog-container-layout {height:100%;max-height:100%;}.post-history-dialog .dialog-content {position:relative;display:flex;flex:1;min-height:0;max-height:none;overflow:hidden;padding:0;}.post-history-dialog .dialog-footer {flex:none;}.single-tab.svelte-uxr0i8 .history-tab-list {grid-template-columns:1fr;}.history-tabs {display:flex;flex-direction:column;width:100%;min-width:0;min-height:0;flex:1;}.history-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));flex:none;}.history-tab-list button {position:relative;min-height:44px;width:100%;margin:0;border-radius:0;background-color:var(--dialog-bg2);--btn-bg: var(--dialog-bg2);}.history-tab-list button[data-state=\"active\"] {background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.history-tab-gesture.svelte-uxr0i8 {display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;background:var(--dialog-bg);touch-action:pan-y;}.history-tab-gesture.is-swiping.svelte-uxr0i8 {user-select:none;-webkit-user-select:none;}.history-tab-gesture.svelte-uxr0i8 .post-history-container,\n    .history-tab-gesture.svelte-uxr0i8 .uploaded-media-content {touch-action:pan-y;overscroll-behavior:none;}.history-tab-switcher.svelte-uxr0i8 {position:relative;flex:none;}.history-tab-indicator.svelte-uxr0i8 {position:absolute;left:0;bottom:0;width:50%;height:4px;display:flex;justify-content:center;pointer-events:none;transition:transform 200ms cubic-bezier(0.2, 0, 0, 1);}.history-tab-gesture.is-swiping.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8),\n    .history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8) {transition:none;}.history-tab-indicator.svelte-uxr0i8::before {content:\"\";width:min(4.5rem, 55%);height:4px;border-radius:999px;background-color:var(--theme);}.history-tab-viewport.svelte-uxr0i8 {position:relative;flex:1;min-width:0;min-height:0;overflow:hidden;background:var(--dialog-bg);}.history-tab-panels.svelte-uxr0i8 {display:flex;flex-direction:column;height:100%;min-width:0;min-height:0;}.history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {transform:translate3d(var(--history-tab-drag), 0, 0);}.history-tab-viewport[data-opening-pending=\"true\"].svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {visibility:hidden;}.history-opening-placeholder.svelte-uxr0i8 {position:absolute;inset:0;overflow:hidden;pointer-events:none;}.history-opening-block.svelte-uxr0i8 {display:block;background:var(--text);opacity:0.07;border-radius:4px;}.history-opening-line.svelte-uxr0i8 {height:12px;}.history-opening-line.short.svelte-uxr0i8 {width:30%;}.history-opening-line.medium.svelte-uxr0i8 {width:70%;}.history-opening-icon.svelte-uxr0i8 {width:20px;height:20px;flex:none;border-radius:6px;}.history-opening-post-heading.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:48px;padding-inline:12px 15px;border-bottom:1px solid var(--border-hr);}.history-opening-heading-main.svelte-uxr0i8 {display:flex;align-items:center;gap:20px;min-width:0;}.history-opening-month.svelte-uxr0i8 {width:64px;height:24px;}.history-opening-heading-actions.svelte-uxr0i8 {display:flex;gap:30px;}.history-opening-post.svelte-uxr0i8 {padding:6px;border-bottom:1px solid var(--border-hr-light);}.history-opening-post.svelte-uxr0i8:last-child {border-bottom:none;}.history-opening-post-body.svelte-uxr0i8 {display:grid;gap:12px;padding:6px 16px 6px;}.history-opening-post-footer.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 120px) minmax(0, 1fr) 36px;align-items:center;height:36px;padding-inline-start:16px;}.history-opening-date.svelte-uxr0i8 {width:min(48px, 100%);height:10px;}.history-opening-post-actions.svelte-uxr0i8 {display:flex;justify-content:space-around;min-width:0;}.history-opening-menu.svelte-uxr0i8 {width:4px;height:14px;justify-self:center;}.history-opening-media-toolbar.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;align-items:center;}.history-opening-media-server.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:44px;padding-inline:10px 14px;border:1px solid var(--border);border-radius:6px;}.history-opening-chevron.svelte-uxr0i8 {width:10px;height:6px;}.history-opening-media-toolbar.svelte-uxr0i8 > .history-opening-icon:where(.svelte-uxr0i8) {justify-self:center;}.history-opening-media-grid.svelte-uxr0i8 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:2px;}.history-opening-media-tile.svelte-uxr0i8 {position:relative;min-width:0;aspect-ratio:1;}.history-opening-media-tile.svelte-uxr0i8::before {content:\"\";position:absolute;inset:0;background:var(--text);opacity:0.05;}.history-opening-media-meta.svelte-uxr0i8 {position:absolute;bottom:14px;left:8px;right:52px;display:grid;gap:6px;}.history-opening-media-meta.svelte-uxr0i8 .history-opening-line:where(.svelte-uxr0i8) {height:8px;}.history-opening-media-action.svelte-uxr0i8 {position:absolute;right:14px;bottom:16px;width:20px;height:20px;}\n    @keyframes svelte-uxr0i8-history-open { from { opacity: 0; } to { opacity: 1; } }\n    @media (prefers-reduced-motion: reduce) {.history-tab-indicator.svelte-uxr0i8 {transition:none;}.post-history-dialog.dialog[data-state=\"open\"] { animation: none;}\n    }.history-tab-panel:not([hidden]) {display:flex;flex:1;min-height:0;overflow:hidden;}"
};
function G(s, M) {
	f(M, !0), l(s, Ve);
	let N = () => ie(ce, "$_", xe), [xe, Se] = T(), P = k(M, "show", 15, !1), Ce = k(M, "returnFocus", 3, null), we = k(M, "isStaleAssetReloadRequired", 3, () => !1), F = k(M, "readOnly", 3, !1), Te = S(M, ke), I = y(!0), Ee = y(re(E(() => ye.restore()))), L = n(() => F() ? "posts" : C(Ee)), De = me("icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), R = y(null), z = y(null), B = y(null), V = y(null), H = y(!1), U = y(!1), W = y(!1), G = y(0), K = y(!1), He = !1, q = 0, J = !1, Y = y(!1), Ue = y(!1), We = y(!1), X = n(() => C(Y) || (C(L) === "posts" ? C(Ue) : C(We)));
	function Ge(e, t) {
		return () => {
			J || !P() || C(K) || t !== C(G) || e !== C(L) || A(e === "posts" ? Ue : We, !0);
		};
	}
	let Ke = n(() => Ge("posts", C(G))), qe = n(() => Ge("media", C(G))), Je = { isStale: () => J || we()() }, Ye = he("post-history-posts", ge, Je), Xe = he("post-history-media", _e, Je), Z = () => C(V)?.isBusy() ?? C(W);
	function Ze() {
		A(K, !0), q++, C(B)?.invalidateSession(), C(V)?.invalidateSession(), A(W, !1), A(H, !1), A(U, !1), A(Ue, !1), A(We, !1), A(Y, !1), se(G);
	}
	function Qe(e) {
		F() || C(K) || e !== "posts" && e !== "media" || e === C(L) || Z() || (C(L) === "posts" ? C(B)?.suspend() : C(V)?.suspend(), q++, A(Ee, e, !0), ye.select(e), e === "posts" ? C(B)?.activate() : C(V)?.activate());
	}
	function Q(e = !0) {
		return !Z() && (P() && A(I, e, !0), He = !0, C(B)?.prepareClose(), C(B)?.suspend(), C(V)?.suspend(), q++, P(!1), M.onClose(), !0);
	}
	ve(() => P(), () => Q());
	let $e = E(() => M.pubkeyHex), et = E(() => M.rxNostr);
	te(() => {
		let e = M.pubkeyHex, t = M.rxNostr;
		e === $e ? t !== et && (et = t, E(() => {
			C(B)?.suspend();
			let e = C(G), n = C(L);
			v().then(() => {
				J || !P() || C(K) || e !== C(G) || C(L) !== n || M.rxNostr !== t || n === "posts" && C(B)?.activate();
			});
		})) : ($e = e, et = t, E(() => {
			Ze(), A(K, !1);
		}));
	}), te(() => {
		let e = P();
		E(() => {
			e ? He = !1 : (He || (C(B)?.prepareClose(), C(B)?.suspend(), C(V)?.suspend()), A(H, !1), A(U, !1), A(Ue, !1), A(We, !1));
		});
	}), oe(() => {
		let e = C(L), t = P(), n = C(G);
		if (!t || C(K)) return;
		let r = ++q;
		return A(Y, !1), (async () => {
			let t = e === "posts" ? await Ye() : await Xe();
			!J && P() && C(L) === e && r === q && n === C(G) && (t.status === "failed" ? (A(Y, !0), M.onLoadFailure?.(t)) : e === "posts" ? (A(R, t.component, !0), A(H, !0)) : (A(z, t.component, !0), A(U, !0)));
		})(), () => {
			q++;
		};
	}), ae(() => {
		J = !0, q++;
	});
	let $ = Oe({
		getOpen: () => P(),
		getTab: () => C(L),
		getGestureBlocked: () => F() || C(K) || Z() || !!C(B)?.isFullscreen() || !!C(V)?.isFullscreen(),
		onCommit: (e) => Qe(e)
	});
	function tt(e) {
		(Z() || C(B)?.isFullscreen() || C(V)?.isFullscreen()) && e.preventDefault();
	}
	function nt(e) {
		(Z() || e.target instanceof Element && e.target.closest(".ehagaki-pswp")) && e.preventDefault();
	}
	var rt = { invalidateSession: Ze };
	{
		let i = (e) => {
			{
				let t = n(() => N()("global.close"));
				le(e, {
					className: "modal-close",
					shape: "square",
					get ariaLabel() {
						return C(t);
					},
					get disabled() {
						return C(W);
					},
					onClick: () => Q(),
					children: (e, t) => {
						var n = Ae();
						let r;
						w(() => r = a(n, "", r, { "mask-image": `url("${De}")` })), c(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		}, l = n(() => N()("postHistory.title")), f = n(() => N()("postHistory.description"));
		be(s, {
			onOpenChange: (e) => {
				!e && !Q() && P(!0);
			},
			get title() {
				return C(l);
			},
			get description() {
				return C(f);
			},
			contentClass: "post-history-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: tt,
			onInteractOutside: nt,
			get returnFocus() {
				return Ce();
			},
			get open() {
				return P();
			},
			set open(e) {
				P(e);
			},
			get restoreFocusOnClose() {
				return C(I);
			},
			set restoreFocusOnClose(e) {
				A(I, e, !0);
			},
			footer: i,
			children: (i, s) => {
				var l = O(), f = D(l);
				o(f, () => ue, (i, s) => {
					s(i, {
						get value() {
							return C(L);
						},
						onValueChange: Qe,
						activationMode: "manual",
						class: "history-tabs",
						children: (i, s) => {
							var l = Be();
							let f;
							var v = b(l), y = b(v);
							{
								let e = n(() => N()("postHistory.title"));
								o(y, () => de, (t, n) => {
									n(t, {
										class: "history-tab-list",
										get "aria-label"() {
											return C(e);
										},
										children: (e, t) => {
											var n = je(), r = D(n);
											o(r, () => pe, (e, t) => {
												t(e, {
													value: "posts",
													get disabled() {
														return C(W);
													},
													children: (e, t) => {
														u();
														var n = _();
														w((e) => h(n, e), [() => N()("postHistory.postsTab")]), c(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = x(r, 2), a = (e) => {
												var t = O(), n = D(t);
												o(n, () => pe, (e, t) => {
													t(e, {
														value: "media",
														get disabled() {
															return C(W);
														},
														children: (e, t) => {
															u();
															var n = _();
															w((e) => h(n, e), [() => N()("postHistory.mediaTab")]), c(e, n);
														},
														$$slots: { default: !0 }
													});
												}), c(e, t);
											};
											g(i, (e) => {
												F() || e(a);
											}), c(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var te = x(y, 2), re = (e) => {
								var t = Me();
								let n;
								w(() => n = a(t, "", n, { transform: `translateX(${$.indicatorProgress * 100}%)` })), c(e, t);
							};
							g(te, (e) => {
								F() || e(re);
							}), p(v);
							var S = x(v, 2), T = b(S), E = b(T);
							t(E, () => C(G), (e) => {
								var t = je(), r = D(t);
								o(r, () => fe, (e, t) => {
									t(e, {
										value: "posts",
										class: "history-tab-panel",
										children: (e, t) => {
											var r = O(), i = D(r), a = (e) => {
												var t = O(), r = D(t);
												{
													let e = n(() => P() && !C(K) && C(L) === "posts");
													o(r, () => C(R), (t, n) => {
														ne(n(t, ee(() => Te, {
															get readOnly() {
																return F();
															},
															get show() {
																return C(e);
															},
															get sessionOpen() {
																return P();
															},
															onClose: () => Q(!1),
															get onInitialReady() {
																return C(Ke);
															}
														})), (e) => A(B, e, !0), () => C(B));
													});
												}
												c(e, t);
											};
											g(i, (e) => {
												C(R) && C(H) && e(a);
											}), c(e, r);
										},
										$$slots: { default: !0 }
									});
								});
								var i = x(r, 2), a = (e) => {
									var t = O(), r = D(t);
									o(r, () => fe, (e, t) => {
										t(e, {
											value: "media",
											class: "history-tab-panel",
											children: (e, t) => {
												var r = O(), i = D(r), a = (e) => {
													var t = O(), r = D(t);
													{
														let e = n(() => P() && !C(K) && C(L) === "media");
														o(r, () => C(z), (t, n) => {
															ne(n(t, {
																get show() {
																	return C(e);
																},
																onBusyChange: (e) => A(W, e, !0),
																get onInitialReady() {
																	return C(qe);
																}
															}), (e) => A(V, e, !0), () => C(V));
														});
													}
													c(e, t);
												};
												g(i, (e) => {
													C(z) && C(U) && e(a);
												}), c(e, r);
											},
											$$slots: { default: !0 }
										});
									}), c(e, t);
								};
								g(i, (e) => {
									F() || e(a);
								}), c(e, t);
							});
							var k = x(E, 2), ie = (e) => {
								le(e, {
									onClick: () => {
										Ze(), A(K, !1);
									},
									children: (e, t) => {
										u();
										var n = _();
										w((e) => h(n, e), [() => N()("uploadedMedia.refresh")]), c(e, n);
									},
									$$slots: { default: !0 }
								});
							};
							g(k, (e) => {
								C(Y) && e(ie);
							}), p(T);
							var ae = x(T, 2), oe = (e) => {
								var t = ze(), n = b(t), r = (e) => {
									var t = Ie(), n = D(t), r = x(b(n), 2);
									m(r, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = Ne();
										c(e, n);
									}), p(r), p(n);
									var i = x(n, 2);
									m(i, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = Fe(), r = b(n), i = x(b(r), 4), a = (e) => {
											var t = Pe();
											c(e, t);
										};
										g(i, (e) => {
											t === 1 && e(a);
										}), p(r);
										var o = x(r, 2), s = x(b(o), 2);
										m(s, 20, () => [
											0,
											1,
											2
										], (e) => e, (e, t) => {
											var n = Ne();
											c(e, n);
										}), p(s), u(2), p(o), p(n), c(e, n);
									}), p(i), c(e, t);
								}, i = (e) => {
									var t = Re(), n = x(D(t), 2);
									m(n, 20, () => [
										0,
										1,
										2,
										3,
										4,
										5
									], (e) => e, (e, t) => {
										var n = Le();
										c(e, n);
									}), p(n), c(e, t);
								};
								g(n, (e) => {
									C(L) === "posts" ? e(r) : e(i, -1);
								}), p(t), w(() => j(t, "data-history-tab", C(L))), c(e, t);
							};
							g(ae, (e) => {
								C(X) || e(oe);
							}), p(S), p(l), e(l, () => $.attachment), w(() => {
								r(l, 1, d(["history-tab-gesture", {
									"is-swiping": $.dragging,
									"is-offset": $.dragPx !== 0
								}]), "svelte-uxr0i8"), f = a(l, "", f, { "--history-tab-drag": `${$.dragPx ?? ""}px` }), r(v, 1, d(["history-tab-switcher", { "single-tab": F() }]), "svelte-uxr0i8"), j(S, "aria-busy", !C(X)), j(S, "data-opening-pending", !C(X)), T.inert = !C(X), j(T, "aria-hidden", C(X) ? void 0 : "true");
							}), c(i, l);
						},
						$$slots: { default: !0 }
					});
				}), c(i, l);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var it = i(rt);
	return Se(), it;
}
export { G as default };

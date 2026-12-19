import { A as e, At as t, B as n, D as r, E as i, F as a, Ft as o, It as s, J as c, K as l, M as u, O as d, R as f, St as p, U as m, V as h, Z as g, _t as _, a as ee, at as te, dt as ne, f as re, gt as v, i as ie, it as y, kt as b, lt as x, mt as S, o as C, ot as w, pt as T, q as E, r as D, s as ae, t as oe, ut as se, wt as O, x as k, xt as A, yt as j } from "./index-client-BT0G1IZp.js";
import { Y as ce } from "./create-id-CKC7oW-9.js";
import { t as le } from "./Button-9_UETx-2.js";
import { i as ue, n as de, r as fe, t as pe } from "./tabs-trigger-vmyTei4D.js";
import { X as me, _ as he, _t as ge, g as _e, h as ve, m as ye } from "./App-CJLvP9Ut.js";
var M = .22, N = .33, be = "input, textarea, select, option, video, audio, [contenteditable]:not([contenteditable='false']), [role='menu'], [role='listbox'], .ehagaki-pswp";
function xe(e, t) {
	return !Number.isFinite(e) || !(t > 48) ? !1 : e < 24 || e > t - 24;
}
function P(e) {
	if (!(e instanceof Element)) return !1;
	if (e.closest(be)) return !0;
	let t = e.closest("[data-media-gallery]");
	return t !== null && t.scrollWidth > t.clientWidth + 1;
}
function Se(e) {
	return !!e?.querySelector("[role='menu'], [role='listbox']");
}
function Ce(e, t) {
	let n = Math.abs(e), r = Math.abs(t);
	return n < 10 && r < 10 ? "undecided" : n > r && n >= 10 ? "horizontal" : r >= 10 ? "vertical" : "undecided";
}
function F(e, t) {
	return t < 0 && e === "posts" ? "media" : t > 0 && e === "media" ? "posts" : null;
}
function we(e) {
	if (e === 0) return 0;
	let t = Math.abs(e) * N;
	return Math.sign(e) * Math.min(t, 72);
}
function I(e, t, n) {
	if (!F(e, t)) return we(t);
	let r = Math.max(n, 0);
	return r === 0 ? 0 : Math.max(-r, Math.min(r, t));
}
function Te(e) {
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
function R(e, t) {
	let n = e[e.length - 1]?.x;
	return n === void 0 ? Number.isFinite(t) ? t : 0 : !Number.isFinite(t) || t === 0 && n !== 0 ? n : t;
}
function z(e) {
	if (e.length < 2) return 0;
	let t = e[e.length - 1], n = e[0];
	for (let r = e.length - 2; r >= 0 && (n = e[r], !(t.t - e[r].t >= 32)); --r);
	let r = t.t - n.t;
	return r <= 0 ? 0 : (t.x - n.x) / r;
}
var B = "(hover: none) and (pointer: coarse)", V = "(prefers-reduced-motion: reduce)", H = 400;
function U(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return !1;
	try {
		return window.matchMedia(e).matches;
	} catch {
		return !1;
	}
}
function W(e, t) {
	e.push(t);
	let n = t.t;
	for (; e.length > 1 && n - e[0].t > 120;) e.shift();
}
function G(e) {
	let t = (e) => {
		e.preventDefault(), e.stopPropagation();
	};
	e.addEventListener("click", t, !0), window.setTimeout(() => e.removeEventListener("click", t, !0), H);
}
function Ee(e) {
	let t = A(0), n = A(!1), r = A(0), i = A(null);
	se(() => {
		let a = y(i), o = e.getOpen();
		if (!a || !o) {
			j(t, 0), j(n, !1);
			return;
		}
		let s = null, c = 0, l = 0, u = () => {
			l += 1, c && cancelAnimationFrame(c), c = 0;
		}, d = (e, n, r, i) => {
			let a = ++l;
			if (!r) {
				j(t, n, !0), a === l && i();
				return;
			}
			let o = performance.now(), s = (r) => {
				if (a !== l) return;
				let u = Math.min(1, (r - o) / 200), d = 1 - (1 - u) ** 3;
				j(t, e + (n - e) * d), u < 1 ? c = requestAnimationFrame(s) : i();
			};
			c = requestAnimationFrame(s);
		}, f = (i, o, c) => {
			let l = s;
			if (!l) return;
			if (l.touchTarget?.removeEventListener("touchmove", g), s = null, j(n, !1), l.axis !== "horizontal") {
				j(t, 0);
				return;
			}
			G(a), j(r, l.width, !0);
			let u = R(l.samples, i), f = u - l.startX;
			W(l.samples, {
				x: u,
				t: o
			});
			let p = I(l.tab, f, l.width);
			if (j(t, p, !0), !c || e.getGestureBlocked()) {
				d(p, 0, !U(V), () => {
					j(t, 0);
				});
				return;
			}
			let m = Te({
				tab: l.tab,
				dx: f,
				width: l.width,
				velocityX: z(l.samples),
				reducedMotion: U(V)
			});
			if (m.type === "cancel") {
				d(p, 0, m.animate, () => {
					j(t, 0);
				});
				return;
			}
			let h = Math.sign(f) * l.width;
			d(p, h, m.animate, () => {
				j(t, 0), e.onCommit(m.tab);
			});
		}, p = (e, r, i) => {
			if (!s || s.axis === "vertical") return;
			let a = e - s.startX, o = r - s.startY;
			if (s.axis === "pending") {
				let e = Ce(a, o);
				if (e === "undecided" || (s.axis = e, e === "vertical")) return;
			}
			j(n, !0), W(s.samples, {
				x: e,
				t: i
			}), j(t, I(s.tab, a, s.width), !0);
		}, m = (t) => {
			if (s && t.pointerId !== s.pointerId) {
				if (t.pointerType === "touch") {
					let e = s.samples.at(-1)?.x ?? s.startX;
					f(e, t.timeStamp, !1);
				}
				return;
			}
			if (!t.isPrimary || t.button !== 0 || t.pointerType === "mouse" || s || !U(B) || e.getGestureBlocked() || Se(a.ownerDocument) || xe(t.clientX, window.innerWidth) || P(t.target)) return;
			let n = a.clientWidth;
			n > 0 && (s = {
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
				width: n
			}, s.touchTarget?.addEventListener("touchmove", g, { passive: !1 }), j(r, n, !0));
		}, h = (e) => {
			s && e.pointerId === s.pointerId && p(e.clientX, e.clientY, e.timeStamp);
		}, g = (e) => {
			s?.axis === "horizontal" && e.touches.length === 1 && e.cancelable && e.preventDefault();
		}, _ = (e) => {
			s && e.pointerId === s.pointerId && f(e.clientX, e.timeStamp, !0);
		}, ee = (e) => {
			s && e.pointerId === s.pointerId && f(e.clientX, e.timeStamp, !0);
		};
		return a.addEventListener("pointerdown", m), a.addEventListener("pointermove", h), a.addEventListener("touchmove", g, { passive: !1 }), a.addEventListener("pointerup", _), a.addEventListener("pointercancel", ee), () => {
			u(), s?.touchTarget?.removeEventListener("touchmove", g), s = null, a.removeEventListener("pointerdown", m), a.removeEventListener("pointermove", h), a.removeEventListener("touchmove", g), a.removeEventListener("pointerup", _), a.removeEventListener("pointercancel", ee);
		};
	});
	let a = O(() => L(e.getTab(), y(t), y(r)));
	return {
		attachment: (e) => (j(i, e, !0), () => {
			y(i) === e && j(i, null);
		}),
		get dragPx() {
			return y(t);
		},
		get dragging() {
			return y(n);
		},
		get indicatorProgress() {
			return y(a);
		}
	};
}
var De = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure",
	"readOnly"
]), Oe = c("<!> <!>", 1), ke = c("<span class=\"history-tab-indicator svelte-uxr0i8\" aria-hidden=\"true\"></span>"), Ae = c("<span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span>"), je = c("<span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span>"), Me = c("<div class=\"history-opening-post svelte-uxr0i8\"><div class=\"history-opening-post-body svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <!></div> <div class=\"history-opening-post-footer svelte-uxr0i8\"><span class=\"history-opening-block history-opening-date svelte-uxr0i8\"></span> <div class=\"history-opening-post-actions svelte-uxr0i8\"></div> <span class=\"history-opening-block history-opening-menu svelte-uxr0i8\"></span></div></div>"), Ne = c("<div class=\"history-opening-post-heading svelte-uxr0i8\"><div class=\"history-opening-heading-main svelte-uxr0i8\"><span class=\"history-opening-block history-opening-month svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-heading-actions svelte-uxr0i8\"></div></div> <div class=\"history-opening-post-list\"></div>", 1), Pe = c("<div class=\"history-opening-media-tile svelte-uxr0i8\"><div class=\"history-opening-media-meta svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-media-action svelte-uxr0i8\"></span></div>"), Fe = c("<div class=\"history-opening-media-toolbar svelte-uxr0i8\"><div class=\"history-opening-media-server svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-chevron svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-media-grid svelte-uxr0i8\"></div>", 1), Ie = c("<div class=\"history-opening-placeholder svelte-uxr0i8\" aria-hidden=\"true\"><!></div>"), Le = c("<div><div><!> <!></div> <div class=\"history-tab-viewport svelte-uxr0i8\"><div class=\"history-tab-panels svelte-uxr0i8\"><!> <!></div> <!></div></div>"), Re = {
	hash: "svelte-uxr0i8",
	code: ".post-history-dialog.dialog {--btn-post-preview-action-hover: var(--svg);}.post-history-dialog.dialog[data-state=\"open\"] { animation: svelte-uxr0i8-history-open 250ms ease-out;}.post-history-dialog .dialog-content {position:relative;display:flex;flex:1;min-height:0;max-height:none;overflow:hidden;padding:0;}.single-tab.svelte-uxr0i8 .history-tab-list {grid-template-columns:1fr;}.history-tabs {display:flex;flex-direction:column;width:100%;min-width:0;min-height:0;flex:1;}.history-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));flex:none;}.history-tab-list button {position:relative;min-height:44px;width:100%;margin:0;border-radius:0;background-color:var(--dialog-bg2);--btn-bg: var(--dialog-bg2);}.history-tab-list button[data-state=\"active\"] {background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.history-tab-gesture.svelte-uxr0i8 {display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;background:var(--dialog-bg);touch-action:pan-y;}.history-tab-gesture.is-swiping.svelte-uxr0i8 {user-select:none;-webkit-user-select:none;}.history-tab-gesture.svelte-uxr0i8 .post-history-container,\n    .history-tab-gesture.svelte-uxr0i8 .uploaded-media-content {touch-action:pan-y;overscroll-behavior:none;}.history-tab-switcher.svelte-uxr0i8 {position:relative;flex:none;}.history-tab-indicator.svelte-uxr0i8 {position:absolute;left:0;bottom:0;width:50%;height:4px;display:flex;justify-content:center;pointer-events:none;transition:transform 200ms cubic-bezier(0.2, 0, 0, 1);}.history-tab-gesture.is-swiping.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8),\n    .history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8) {transition:none;}.history-tab-indicator.svelte-uxr0i8::before {content:\"\";width:min(4.5rem, 55%);height:4px;border-radius:999px;background-color:var(--theme);}.history-tab-viewport.svelte-uxr0i8 {position:relative;flex:1;min-width:0;min-height:0;overflow:hidden;background:var(--dialog-bg);}.history-tab-panels.svelte-uxr0i8 {display:flex;flex-direction:column;height:100%;min-width:0;min-height:0;}.history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {transform:translate3d(var(--history-tab-drag), 0, 0);}.history-tab-viewport[data-opening-pending=\"true\"].svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {visibility:hidden;}.history-opening-placeholder.svelte-uxr0i8 {position:absolute;inset:0;overflow:hidden;pointer-events:none;}.history-opening-block.svelte-uxr0i8 {display:block;background:var(--text);opacity:0.07;border-radius:4px;}.history-opening-line.svelte-uxr0i8 {height:12px;}.history-opening-line.short.svelte-uxr0i8 {width:30%;}.history-opening-line.medium.svelte-uxr0i8 {width:70%;}.history-opening-icon.svelte-uxr0i8 {width:20px;height:20px;flex:none;border-radius:6px;}.history-opening-post-heading.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:48px;padding-inline:12px 15px;border-bottom:1px solid var(--border-hr);}.history-opening-heading-main.svelte-uxr0i8 {display:flex;align-items:center;gap:20px;min-width:0;}.history-opening-month.svelte-uxr0i8 {width:64px;height:24px;}.history-opening-heading-actions.svelte-uxr0i8 {display:flex;gap:30px;}.history-opening-post.svelte-uxr0i8 {padding:6px;border-bottom:1px solid var(--border-hr-light);}.history-opening-post.svelte-uxr0i8:last-child {border-bottom:none;}.history-opening-post-body.svelte-uxr0i8 {display:grid;gap:12px;padding:6px 16px 6px;}.history-opening-post-footer.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 80px) minmax(0, 1fr) 36px;align-items:center;height:36px;padding-inline-start:16px;}.history-opening-date.svelte-uxr0i8 {width:min(48px, 100%);height:10px;}.history-opening-post-actions.svelte-uxr0i8 {display:flex;justify-content:space-around;min-width:0;}.history-opening-menu.svelte-uxr0i8 {width:4px;height:14px;justify-self:center;}.history-opening-media-toolbar.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;align-items:center;}.history-opening-media-server.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:44px;padding-inline:10px 14px;border:1px solid var(--border);border-radius:6px;}.history-opening-chevron.svelte-uxr0i8 {width:10px;height:6px;}.history-opening-media-toolbar.svelte-uxr0i8 > .history-opening-icon:where(.svelte-uxr0i8) {justify-self:center;}.history-opening-media-grid.svelte-uxr0i8 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:2px;}.history-opening-media-tile.svelte-uxr0i8 {position:relative;min-width:0;aspect-ratio:1;}.history-opening-media-tile.svelte-uxr0i8::before {content:\"\";position:absolute;inset:0;background:var(--text);opacity:0.05;}.history-opening-media-meta.svelte-uxr0i8 {position:absolute;bottom:14px;left:8px;right:52px;display:grid;gap:6px;}.history-opening-media-meta.svelte-uxr0i8 .history-opening-line:where(.svelte-uxr0i8) {height:8px;}.history-opening-media-action.svelte-uxr0i8 {position:absolute;right:14px;bottom:16px;width:20px;height:20px;}\n    @keyframes svelte-uxr0i8-history-open { from { opacity: 0; } to { opacity: 1; } }\n    @media (prefers-reduced-motion: reduce) {.history-tab-indicator.svelte-uxr0i8 {transition:none;}.post-history-dialog.dialog[data-state=\"open\"] { animation: none;}\n    }.history-tab-panel:not([hidden]) {display:flex;flex:1;min-height:0;overflow:hidden;}"
};
function K(c, M) {
	t(M, !0), u(c, Re);
	let N = () => ae(ce, "$_", be), [be, xe] = C(), P = D(M, "show", 15, !1), Se = D(M, "returnFocus", 3, null), Ce = D(M, "isStaleAssetReloadRequired", 3, () => !1), F = D(M, "readOnly", 3, !1), we = ie(M, De), I = A(!0), Te = A(_(w(() => ye.restore()))), L = O(() => F() ? "posts" : y(Te)), R = A(null), z = A(null), B = A(null), V = A(null), H = A(!1), U = A(!1), W = A(!1), G = A(0), K = A(!1), ze = !1, q = 0, J = !1, Y = A(!1), X = A(!1), Be = A(!1), Z = O(() => y(Y) || (y(L) === "posts" ? y(X) : y(Be)));
	function Ve(e, t) {
		return () => {
			J || !P() || y(K) || t !== y(G) || e !== y(L) || j(e === "posts" ? X : Be, !0);
		};
	}
	let He = O(() => Ve("posts", y(G))), Ue = O(() => Ve("media", y(G))), We = { isStale: () => J || Ce()() }, Ge = he("post-history-posts", _e, We), Ke = he("post-history-media", ve, We), Q = () => y(V)?.isBusy() ?? y(W);
	function qe() {
		j(K, !0), q++, y(B)?.invalidateSession(), y(V)?.invalidateSession(), j(W, !1), j(H, !1), j(U, !1), j(X, !1), j(Be, !1), j(Y, !1), p(G);
	}
	function Je(e) {
		F() || y(K) || e !== "posts" && e !== "media" || e === y(L) || Q() || (y(L) === "posts" ? y(B)?.suspend() : y(V)?.suspend(), q++, j(Te, e, !0), ye.select(e), e === "posts" ? y(B)?.activate() : y(V)?.activate());
	}
	function Ye(e = !0) {
		return Xe(e);
	}
	function Xe(e = !0) {
		return !Q() && (P() && j(I, e, !0), ze = !0, y(B)?.prepareClose(), y(B)?.suspend(), y(V)?.suspend(), q++, P(!1), M.onClose(), !0);
	}
	ge(() => P(), () => Xe());
	let Ze = w(() => M.pubkeyHex), Qe = w(() => M.rxNostr);
	ne(() => {
		let e = M.pubkeyHex, t = M.rxNostr;
		e === Ze ? t !== Qe && (Qe = t, w(() => {
			y(B)?.suspend();
			let e = y(G), n = y(L);
			te().then(() => {
				J || !P() || y(K) || e !== y(G) || y(L) !== n || M.rxNostr !== t || n === "posts" && y(B)?.activate();
			});
		})) : (Ze = e, Qe = t, w(() => {
			qe(), j(K, !1);
		}));
	}), ne(() => {
		let e = P();
		w(() => {
			e ? ze = !1 : (ze || (y(B)?.prepareClose(), y(B)?.suspend(), y(V)?.suspend()), j(H, !1), j(U, !1), j(X, !1), j(Be, !1));
		});
	}), se(() => {
		let e = y(L), t = P(), n = y(G);
		if (!t || y(K)) return;
		let r = ++q;
		return j(Y, !1), (async () => {
			let t = e === "posts" ? await Ge() : await Ke();
			!J && P() && y(L) === e && r === q && n === y(G) && (t.status === "failed" ? (j(Y, !0), M.onLoadFailure?.(t)) : e === "posts" ? (j(R, t.component, !0), j(H, !0)) : (j(z, t.component, !0), j(U, !0)));
		})(), () => {
			q++;
		};
	}), oe(() => {
		J = !0, q++;
	});
	let $ = Ee({
		getOpen: () => P(),
		getTab: () => y(L),
		getGestureBlocked: () => F() || y(K) || Q() || !!y(B)?.isFullscreen() || !!y(V)?.isFullscreen(),
		onCommit: (e) => Je(e)
	});
	function $e(e) {
		(Q() || y(B)?.isFullscreen() || y(V)?.isFullscreen()) && e.preventDefault();
	}
	function et(e) {
		(Q() || e.target instanceof Element && e.target.closest(".ehagaki-pswp")) && e.preventDefault();
	}
	var tt = {
		invalidateSession: qe,
		requestClose: Ye
	};
	{
		let t = O(() => N()("postHistory.title")), u = O(() => N()("postHistory.description"));
		me(c, {
			onOpenChange: (e) => {
				!e && !Xe() && P(!0);
			},
			get title() {
				return y(t);
			},
			get description() {
				return y(u);
			},
			contentClass: "post-history-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: $e,
			onInteractOutside: et,
			get returnFocus() {
				return Se();
			},
			get open() {
				return P();
			},
			set open(e) {
				P(e);
			},
			get restoreFocusOnClose() {
				return y(I);
			},
			set restoreFocusOnClose(e) {
				j(I, e, !0);
			},
			children: (t, c) => {
				var u = E(), p = S(u);
				a(p, () => ue, (t, c) => {
					c(t, {
						get value() {
							return y(L);
						},
						onValueChange: Je,
						activationMode: "manual",
						class: "history-tabs",
						children: (t, c) => {
							var u = Le();
							let p;
							var _ = T(u), te = T(_);
							{
								let e = O(() => N()("postHistory.title"));
								a(te, () => de, (t, n) => {
									n(t, {
										class: "history-tab-list",
										get "aria-label"() {
											return y(e);
										},
										children: (e, t) => {
											var n = Oe(), r = S(n);
											a(r, () => pe, (e, t) => {
												t(e, {
													value: "posts",
													get disabled() {
														return y(W);
													},
													children: (e, t) => {
														o();
														var n = g();
														x((e) => m(n, e), [() => N()("postHistory.postsTab")]), l(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = v(r, 2), s = (e) => {
												var t = E(), n = S(t);
												a(n, () => pe, (e, t) => {
													t(e, {
														value: "media",
														get disabled() {
															return y(W);
														},
														children: (e, t) => {
															o();
															var n = g();
															x((e) => m(n, e), [() => N()("postHistory.mediaTab")]), l(e, n);
														},
														$$slots: { default: !0 }
													});
												}), l(e, t);
											};
											h(i, (e) => {
												F() || e(s);
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var ne = v(te, 2), ie = (e) => {
								var t = ke();
								let n;
								x(() => n = i(t, "", n, { transform: `translateX(${$.indicatorProgress * 100}%)` })), l(e, t);
							};
							h(ne, (e) => {
								F() || e(ie);
							}), s(_);
							var b = v(_, 2), C = T(b), w = T(C);
							n(w, () => y(G), (e) => {
								var t = Oe(), n = S(t);
								a(n, () => fe, (e, t) => {
									t(e, {
										value: "posts",
										class: "history-tab-panel",
										children: (e, t) => {
											var n = E(), r = S(n), i = (e) => {
												var t = E(), n = S(t);
												{
													let e = O(() => P() && !y(K) && y(L) === "posts");
													a(n, () => y(R), (t, n) => {
														re(n(t, ee(() => we, {
															get readOnly() {
																return F();
															},
															get show() {
																return y(e);
															},
															get sessionOpen() {
																return P();
															},
															onClose: () => Xe(!1),
															get onInitialReady() {
																return y(He);
															}
														})), (e) => j(B, e, !0), () => y(B));
													});
												}
												l(e, t);
											};
											h(r, (e) => {
												y(R) && y(H) && e(i);
											}), l(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var r = v(n, 2), i = (e) => {
									var t = E(), n = S(t);
									a(n, () => fe, (e, t) => {
										t(e, {
											value: "media",
											class: "history-tab-panel",
											children: (e, t) => {
												var n = E(), r = S(n), i = (e) => {
													var t = E(), n = S(t);
													{
														let e = O(() => P() && !y(K) && y(L) === "media");
														a(n, () => y(z), (t, n) => {
															re(n(t, {
																get show() {
																	return y(e);
																},
																onBusyChange: (e) => j(W, e, !0),
																get onInitialReady() {
																	return y(Ue);
																}
															}), (e) => j(V, e, !0), () => y(V));
														});
													}
													l(e, t);
												};
												h(r, (e) => {
													y(z) && y(U) && e(i);
												}), l(e, n);
											},
											$$slots: { default: !0 }
										});
									}), l(e, t);
								};
								h(r, (e) => {
									F() || e(i);
								}), l(e, t);
							});
							var D = v(w, 2), ae = (e) => {
								le(e, {
									onClick: () => {
										qe(), j(K, !1);
									},
									children: (e, t) => {
										o();
										var n = g();
										x((e) => m(n, e), [() => N()("uploadedMedia.refresh")]), l(e, n);
									},
									$$slots: { default: !0 }
								});
							};
							h(D, (e) => {
								y(Y) && e(ae);
							}), s(C);
							var oe = v(C, 2), se = (e) => {
								var t = Ie(), n = T(t), r = (e) => {
									var t = Ne(), n = S(t), r = v(T(n), 2);
									f(r, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = Ae();
										l(e, n);
									}), s(r), s(n);
									var i = v(n, 2);
									f(i, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = Me(), r = T(n), i = v(T(r), 4), a = (e) => {
											var t = je();
											l(e, t);
										};
										h(i, (e) => {
											t === 1 && e(a);
										}), s(r);
										var c = v(r, 2), u = v(T(c), 2);
										f(u, 20, () => [
											0,
											1,
											2
										], (e) => e, (e, t) => {
											var n = Ae();
											l(e, n);
										}), s(u), o(2), s(c), s(n), l(e, n);
									}), s(i), l(e, t);
								}, i = (e) => {
									var t = Fe(), n = v(S(t), 2);
									f(n, 20, () => [
										0,
										1,
										2,
										3,
										4,
										5
									], (e) => e, (e, t) => {
										var n = Pe();
										l(e, n);
									}), s(n), l(e, t);
								};
								h(n, (e) => {
									y(L) === "posts" ? e(r) : e(i, -1);
								}), s(t), x(() => k(t, "data-history-tab", y(L))), l(e, t);
							};
							h(oe, (e) => {
								y(Z) || e(se);
							}), s(b), s(u), e(u, () => $.attachment), x(() => {
								r(u, 1, d(["history-tab-gesture", {
									"is-swiping": $.dragging,
									"is-offset": $.dragPx !== 0
								}]), "svelte-uxr0i8"), p = i(u, "", p, { "--history-tab-drag": `${$.dragPx ?? ""}px` }), r(_, 1, d(["history-tab-switcher", { "single-tab": F() }]), "svelte-uxr0i8"), k(b, "aria-busy", !y(Z)), k(b, "data-opening-pending", !y(Z)), C.inert = !y(Z), k(C, "aria-hidden", y(Z) ? void 0 : "true");
							}), l(t, u);
						},
						$$slots: { default: !0 }
					});
				}), l(t, u);
			},
			$$slots: { default: !0 }
		});
	}
	var nt = b(tt);
	return xe(), nt;
}
export { K as default };

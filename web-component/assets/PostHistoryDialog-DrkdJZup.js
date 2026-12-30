import { C as ie, Ja as or, S as n, T as r, Ut as i, _a as a, tl as o, w as s } from "./App-BWe8HNPG.js";
import { A, B, C, Et as d, F, H, Ht as m, J, M, O, Ot as v, Pt as y, Q, R, Rt as ee, St as te, V as ne, Vt as S, W as re, Y as e, _t as u, a as ae, at as w, f as oe, ht as T, i as se, jt as ce, k as le, mt as ue, o as de, ot, pt as E, q, r as _, s as tt, st as k, t as nt, vt as c, x, xt as g, zt as rt } from "./index-client-w1jwvPgF.js";
import { i as it, n as at, r as et, t as st } from "./tabs-trigger-R-NxcYqj.js";
var ct = .22, N = .33, lt = "input, textarea, select, option, video, audio, [contenteditable]:not([contenteditable='false']), [role='menu'], [role='listbox'], .ehagaki-pswp";
function ut(e, t) {
	return t < 0 && e === "posts" ? "media" : t > 0 && e === "media" ? "posts" : null;
}
function dt(e, t, n) {
	if (!ut(e, t)) return function(e) {
		if (e === 0) return 0;
		let t = Math.abs(e) * N;
		return Math.sign(e) * Math.min(t, 72);
	}(t);
	let r = Math.max(n, 0);
	return r === 0 ? 0 : Math.max(-r, Math.min(r, t));
}
var en = "(hover: none) and (pointer: coarse)", tn = "(prefers-reduced-motion: reduce)", nn = 400;
function rn(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return !1;
	try {
		return window.matchMedia(e).matches;
	} catch {
		return !1;
	}
}
function an(e, t) {
	e.push(t);
	let n = t.t;
	for (; e.length > 1 && n - e[0].t > 120;) e.shift();
}
var on = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure",
	"readOnly"
]), sn = e("<!> <!>", 1), cn = e("<span class=\"history-tab-indicator svelte-uxr0i8\" aria-hidden=\"true\"></span>"), ln = e("<span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span>"), un = e("<span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span>"), dn = e("<div class=\"history-opening-post svelte-uxr0i8\"><div class=\"history-opening-post-body svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <!></div> <div class=\"history-opening-post-footer svelte-uxr0i8\"><span class=\"history-opening-block history-opening-date svelte-uxr0i8\"></span> <div class=\"history-opening-post-actions svelte-uxr0i8\"></div> <span class=\"history-opening-block history-opening-menu svelte-uxr0i8\"></span></div></div>"), er = e("<div class=\"history-opening-post-heading svelte-uxr0i8\"><div class=\"history-opening-heading-main svelte-uxr0i8\"><span class=\"history-opening-block history-opening-month svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-heading-actions svelte-uxr0i8\"></div></div> <div class=\"history-opening-post-list\"></div>", 1), tr = e("<div class=\"history-opening-media-tile svelte-uxr0i8\"><div class=\"history-opening-media-meta svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-media-action svelte-uxr0i8\"></span></div>"), nr = e("<div class=\"history-opening-media-toolbar svelte-uxr0i8\"><div class=\"history-opening-media-server svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-chevron svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-media-grid svelte-uxr0i8\"></div>", 1), rr = e("<div class=\"history-opening-placeholder svelte-uxr0i8\" aria-hidden=\"true\"><!></div>"), ir = e("<div><div><!> <!></div> <div class=\"history-tab-viewport svelte-uxr0i8\"><div class=\"history-tab-panels svelte-uxr0i8\"><!> <!></div> <!></div></div>"), ar = {
	hash: "svelte-uxr0i8",
	code: ".post-history-dialog.dialog {--btn-post-preview-action-hover: var(--svg);}.post-history-dialog .dialog-content {position:relative;display:flex;flex:1;min-height:0;max-height:none;overflow:hidden;padding:0;}.single-tab.svelte-uxr0i8 .history-tab-list {grid-template-columns:1fr;}.history-tabs {display:flex;flex-direction:column;width:100%;min-width:0;min-height:0;flex:1;}.history-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));flex:none;}.history-tab-list button {position:relative;min-height:44px;width:100%;margin:0;border-radius:0;background-color:var(--dialog-bg2);--btn-bg: var(--dialog-bg2);}.history-tab-list button[data-state=\"active\"] {background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.history-tab-gesture.svelte-uxr0i8 {display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;background:var(--dialog-bg);touch-action:pan-y;}.history-tab-gesture.is-swiping.svelte-uxr0i8 {user-select:none;-webkit-user-select:none;}.history-tab-gesture.svelte-uxr0i8 .post-history-container,\n    .history-tab-gesture.svelte-uxr0i8 .uploaded-media-content {touch-action:pan-y;overscroll-behavior:none;}.history-tab-switcher.svelte-uxr0i8 {position:relative;flex:none;}.history-tab-indicator.svelte-uxr0i8 {position:absolute;left:0;bottom:0;width:50%;height:4px;display:flex;justify-content:center;pointer-events:none;transition:transform 200ms cubic-bezier(0.2, 0, 0, 1);}.history-tab-gesture.is-swiping.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8),\n    .history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8) {transition:none;}.history-tab-indicator.svelte-uxr0i8::before {content:\"\";width:min(4.5rem, 55%);height:4px;background-color:var(--theme);}.history-tab-viewport.svelte-uxr0i8 {position:relative;flex:1;min-width:0;min-height:0;overflow:hidden;background:var(--dialog-bg);}.history-tab-panels.svelte-uxr0i8 {display:flex;flex-direction:column;height:100%;min-width:0;min-height:0;}.history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {transform:translate3d(var(--history-tab-drag), 0, 0);}.history-tab-viewport[data-opening-pending=\"true\"].svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {visibility:hidden;}.history-opening-placeholder.svelte-uxr0i8 {position:absolute;inset:0;overflow:hidden;pointer-events:none;}.history-opening-block.svelte-uxr0i8 {display:block;background:var(--text);opacity:0.07;border-radius:var(--radius);}.history-opening-line.svelte-uxr0i8 {height:12px;}.history-opening-line.short.svelte-uxr0i8 {width:30%;}.history-opening-line.medium.svelte-uxr0i8 {width:70%;}.history-opening-icon.svelte-uxr0i8 {width:20px;height:20px;flex:none;border-radius:var(--radius);}.history-opening-post-heading.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:48px;padding-inline:12px 15px;border-bottom:1px solid var(--border-hr);}.history-opening-heading-main.svelte-uxr0i8 {display:flex;align-items:center;gap:20px;min-width:0;}.history-opening-month.svelte-uxr0i8 {width:64px;height:24px;}.history-opening-heading-actions.svelte-uxr0i8 {display:flex;gap:30px;}.history-opening-post.svelte-uxr0i8 {padding:6px;border-bottom:1px solid var(--border-hr-light);}.history-opening-post.svelte-uxr0i8:last-child {border-bottom:none;}.history-opening-post-body.svelte-uxr0i8 {display:grid;gap:12px;padding:6px 16px 6px;}.history-opening-post-footer.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 80px) minmax(0, 1fr) 36px;align-items:center;height:36px;padding-inline-start:16px;}.history-opening-date.svelte-uxr0i8 {width:min(48px, 100%);height:10px;}.history-opening-post-actions.svelte-uxr0i8 {display:flex;justify-content:space-around;min-width:0;}.history-opening-menu.svelte-uxr0i8 {width:4px;height:14px;justify-self:center;}.history-opening-media-toolbar.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;align-items:center;}.history-opening-media-server.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:44px;padding-inline:10px 14px;border:1px solid var(--border);border-radius:var(--radius);}.history-opening-chevron.svelte-uxr0i8 {width:10px;height:6px;}.history-opening-media-toolbar.svelte-uxr0i8 > .history-opening-icon:where(.svelte-uxr0i8) {justify-self:center;}.history-opening-media-grid.svelte-uxr0i8 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:2px;}.history-opening-media-tile.svelte-uxr0i8 {position:relative;min-width:0;aspect-ratio:1;}.history-opening-media-tile.svelte-uxr0i8::before {content:\"\";position:absolute;inset:0;background:var(--text);opacity:0.05;}.history-opening-media-meta.svelte-uxr0i8 {position:absolute;bottom:14px;left:8px;right:52px;display:grid;gap:6px;}.history-opening-media-meta.svelte-uxr0i8 .history-opening-line:where(.svelte-uxr0i8) {height:8px;}.history-opening-media-action.svelte-uxr0i8 {position:absolute;right:14px;bottom:16px;width:20px;height:20px;}\n    @media (prefers-reduced-motion: reduce) {.history-tab-indicator.svelte-uxr0i8 {transition:none;}\n    }.history-tab-panel:not([hidden]) {display:flex;flex:1;min-height:0;overflow:hidden;}"
};
function t(e, t) {
	rt(t, !0), M(e, ar);
	let N = () => tt(o, "$_", sr), [sr, cr] = de(), P = _(t, "show", 15, !1), lr = _(t, "returnFocus", 3, null), ur = _(t, "isStaleAssetReloadRequired", 3, () => !1), f = _(t, "readOnly", 3, !1), dr = se(t, on), ei = v(!0), ti = v(te(k(() => n.restore()))), I = y(() => f() ? "posts" : w(ti)), ni = v(null), ri = v(null), L = v(null), j = v(null), z = v(!1), l = v(!1), V = v(!1), p = v(0), U = v(!1), W = !1, G = 0, K = !1, D = v(!1), h = v(!1), Y = v(!1), X = y(() => w(D) || (w(I) === "posts" ? w(h) : w(Y)));
	function ii(e, t) {
		return () => {
			K || !P() || w(U) || t !== w(p) || e !== w(I) || d(e === "posts" ? h : Y, !0);
		};
	}
	let ai = y(() => ii("posts", w(p))), oi = y(() => ii("media", w(p))), si = { isStale: () => K || ur()() }, ci = r("post-history-posts", s, si), li = r("post-history-media", ie, si), Z = () => w(j)?.isBusy() ?? w(V);
	function ui() {
		d(U, !0), G++, w(L)?.invalidateSession(), w(j)?.invalidateSession(), d(V, !1), d(z, !1), d(l, !1), d(h, !1), d(Y, !1), d(D, !1), ce(p);
	}
	function di(e) {
		f() || w(U) || e !== "posts" && e !== "media" || e === w(I) || Z() || (w(I) === "posts" ? w(L)?.suspend() : w(j)?.suspend(), G++, d(ti, e, !0), n.select(e), e === "posts" ? w(L)?.activate() : w(j)?.activate());
	}
	function b(e = !0) {
		return !Z() && (P() && d(ei, e, !0), W = !0, w(L)?.prepareClose(), w(L)?.suspend(), w(j)?.suspend(), G++, P(!1), t.onClose(), !0);
	}
	a(() => P(), () => b());
	let ea = k(() => t.pubkeyHex), ta = k(() => t.rxNostr);
	T(() => {
		let e = t.pubkeyHex, n = t.rxNostr;
		e === ea ? n !== ta && (ta = n, k(() => {
			w(L)?.suspend();
			let e = w(p), r = w(I);
			ot().then(() => {
				K || !P() || w(U) || e !== w(p) || w(I) !== r || t.rxNostr !== n || r === "posts" && w(L)?.activate();
			});
		})) : (ea = e, ta = n, k(() => {
			ui(), d(U, !1);
		}));
	}), T(() => {
		let e = P();
		k(() => {
			e ? W = !1 : (W || (w(L)?.prepareClose(), w(L)?.suspend(), w(j)?.suspend()), d(z, !1), d(l, !1), d(h, !1), d(Y, !1));
		});
	}), ue(() => {
		let e = w(I), n = P(), r = w(p);
		if (!n || w(U)) return;
		let i = ++G;
		return d(D, !1), (async () => {
			let n = e === "posts" ? await ci() : await li();
			!K && P() && w(I) === e && i === G && r === w(p) && (n.status === "failed" ? (d(D, !0), t.onLoadFailure?.(n)) : e === "posts" ? (d(ni, n.component, !0), d(z, !0)) : (d(ri, n.component, !0), d(l, !0)));
		})(), () => {
			G++;
		};
	}), nt(() => {
		K = !0, G++;
	});
	let $ = function(e) {
		let t = v(0), n = v(!1), r = v(0), i = v(null);
		ue(() => {
			let a = w(i), o = e.getOpen();
			if (!a || !o) {
				d(t, 0), d(n, !1);
				return;
			}
			let s = null, A = 0, B = 0, C = () => {
				B += 1, A && cancelAnimationFrame(A), A = 0;
			}, F = (e, n, r, i) => {
				let a = ++B;
				if (!r) {
					d(t, n, !0), a === B && i();
					return;
				}
				let o = performance.now(), s = (r) => {
					if (a !== B) return;
					let C = Math.min(1, (r - o) / 200), F = 1 - (1 - C) ** 3;
					d(t, e + (n - e) * F), C < 1 ? A = requestAnimationFrame(s) : i();
				};
				A = requestAnimationFrame(s);
			}, H = (i, o, A) => {
				let B = s;
				if (!B) return;
				if (B.touchTarget?.removeEventListener("touchmove", O), s = null, d(n, !1), B.axis !== "horizontal") {
					d(t, 0);
					return;
				}
				(function(e) {
					let t = (e) => {
						e.preventDefault(), e.stopPropagation();
					};
					e.addEventListener("click", t, !0), window.setTimeout(() => e.removeEventListener("click", t, !0), nn);
				})(a), d(r, B.width, !0);
				let C = function(e, t) {
					let n = e[e.length - 1]?.x;
					return n === void 0 ? Number.isFinite(t) ? t : 0 : !Number.isFinite(t) || t === 0 && n !== 0 ? n : t;
				}(B.samples, i), H = C - B.startX;
				an(B.samples, {
					x: C,
					t: o
				});
				let m = dt(B.tab, H, B.width);
				if (d(t, m, !0), !A || e.getGestureBlocked()) {
					F(m, 0, !rn(tn), () => {
						d(t, 0);
					});
					return;
				}
				let J = function(e) {
					let t = ut(e.tab, e.dx), n = Math.abs(e.dx), r = Math.max(e.width, 0) * ct, i = e.dx !== 0 && Math.sign(e.velocityX) === Math.sign(e.dx), a = t !== null && i && Math.abs(e.velocityX) > .45 && n > 24, o = !e.reducedMotion;
					return t && (n >= r || a) ? {
						type: "commit",
						tab: t,
						animate: o
					} : {
						type: "cancel",
						animate: o
					};
				}({
					tab: B.tab,
					dx: H,
					width: B.width,
					velocityX: function(e) {
						if (e.length < 2) return 0;
						let t = e[e.length - 1], n = e[0];
						for (let r = e.length - 2; r >= 0 && (n = e[r], !(t.t - e[r].t >= 32)); --r);
						let r = t.t - n.t;
						return r <= 0 ? 0 : (t.x - n.x) / r;
					}(B.samples),
					reducedMotion: rn(tn)
				});
				if (J.type === "cancel") {
					F(m, 0, J.animate, () => {
						d(t, 0);
					});
					return;
				}
				let M = Math.sign(H) * B.width;
				F(m, M, J.animate, () => {
					d(t, 0), e.onCommit(J.tab);
				});
			}, m = (e, r, i) => {
				if (!s || s.axis === "vertical") return;
				let a = e - s.startX, o = r - s.startY;
				if (s.axis === "pending") {
					let e = function(e, t) {
						let n = Math.abs(e), r = Math.abs(t);
						return n < 10 && r < 10 ? "undecided" : n > r && n >= 10 ? "horizontal" : r >= 10 ? "vertical" : "undecided";
					}(a, o);
					if (e === "undecided" || (s.axis = e, e === "vertical")) return;
				}
				d(n, !0), an(s.samples, {
					x: e,
					t: i
				}), d(t, dt(s.tab, a, s.width), !0);
			}, J = (t) => {
				if (s && t.pointerId !== s.pointerId) {
					if (t.pointerType === "touch") {
						let e = s.samples.at(-1)?.x ?? s.startX;
						H(e, t.timeStamp, !1);
					}
					return;
				}
				if (!t.isPrimary || t.button !== 0 || t.pointerType === "mouse" || s || !rn(en) || e.getGestureBlocked() || function(e) {
					return !!e?.querySelector("[role='menu'], [role='listbox']");
				}(a.ownerDocument) || function(e, t) {
					return !Number.isFinite(e) || !(t > 48) ? !1 : e < 24 || e > t - 24;
				}(t.clientX, window.innerWidth) || function(e) {
					if (!(e instanceof Element)) return !1;
					if (e.closest(lt)) return !0;
					let t = e.closest("[data-media-gallery]");
					return t !== null && t.scrollWidth > t.clientWidth + 1;
				}(t.target)) return;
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
				}, s.touchTarget?.addEventListener("touchmove", O, { passive: !1 }), d(r, n, !0));
			}, M = (e) => {
				s && e.pointerId === s.pointerId && m(e.clientX, e.clientY, e.timeStamp);
			}, O = (e) => {
				s?.axis === "horizontal" && e.touches.length === 1 && e.cancelable && e.preventDefault();
			}, v = (e) => {
				s && e.pointerId === s.pointerId && H(e.clientX, e.timeStamp, !0);
			}, y = (e) => {
				s && e.pointerId === s.pointerId && H(e.clientX, e.timeStamp, !0);
			};
			return a.addEventListener("pointerdown", J), a.addEventListener("pointermove", M), a.addEventListener("touchmove", O, { passive: !1 }), a.addEventListener("pointerup", v), a.addEventListener("pointercancel", y), () => {
				C(), s?.touchTarget?.removeEventListener("touchmove", O), s = null, a.removeEventListener("pointerdown", J), a.removeEventListener("pointermove", M), a.removeEventListener("touchmove", O), a.removeEventListener("pointerup", v), a.removeEventListener("pointercancel", y);
			};
		});
		let a = y(() => function(e, t, n) {
			let r = +(e === "media");
			return n > 0 ? r + -t / n : r;
		}(e.getTab(), w(t), w(r)));
		return {
			attachment: (e) => (d(i, e, !0), () => {
				w(i) === e && d(i, null);
			}),
			get dragPx() {
				return w(t);
			},
			get dragging() {
				return w(n);
			},
			get indicatorProgress() {
				return w(a);
			}
		};
	}({
		getOpen: () => P(),
		getTab: () => w(I),
		getGestureBlocked: () => f() || w(U) || Z() || !!w(L)?.isFullscreen() || !!w(j)?.isFullscreen(),
		onCommit: (e) => di(e)
	});
	var na = {
		invalidateSession: ui,
		requestClose: function(e = !0) {
			return b(e);
		}
	};
	{
		let t = y(() => N()("postHistory.title")), n = y(() => N()("postHistory.description"));
		i(e, {
			onOpenChange: (e) => {
				!e && !b() && P(!0);
			},
			get title() {
				return w(t);
			},
			get description() {
				return w(n);
			},
			contentClass: "post-history-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: function(e) {
				(Z() || w(L)?.isFullscreen() || w(j)?.isFullscreen()) && e.preventDefault();
			},
			onInteractOutside: function(e, t) {
				(Z() || t instanceof Element && t.closest(".ehagaki-pswp")) && e.preventDefault();
			},
			get returnFocus() {
				return lr();
			},
			get open() {
				return P();
			},
			set open(e) {
				P(e);
			},
			get restoreFocusOnClose() {
				return w(ei);
			},
			set restoreFocusOnClose(e) {
				d(ei, e, !0);
			},
			children: (e, t) => {
				var n = J(), r = c(n);
				F(r, () => it, (e, t) => {
					t(e, {
						get value() {
							return w(I);
						},
						onValueChange: di,
						activationMode: "manual",
						class: "history-tabs",
						children: (e, t) => {
							var n = ir();
							let r;
							var i = u(n), a = u(i);
							{
								let e = y(() => N()("postHistory.title"));
								F(a, () => at, (t, n) => {
									n(t, {
										class: "history-tab-list",
										get "aria-label"() {
											return w(e);
										},
										children: (e, t) => {
											var n = sn(), r = c(n);
											F(r, () => st, (e, t) => {
												t(e, {
													value: "posts",
													get disabled() {
														return w(V);
													},
													children: (e, t) => {
														S();
														var n = Q();
														E((e) => re(n, e), [() => N()("postHistory.postsTab")]), q(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = g(r, 2), a = (e) => {
												var t = J(), n = c(t);
												F(n, () => st, (e, t) => {
													t(e, {
														value: "media",
														get disabled() {
															return w(V);
														},
														children: (e, t) => {
															S();
															var n = Q();
															E((e) => re(n, e), [() => N()("postHistory.mediaTab")]), q(e, n);
														},
														$$slots: { default: !0 }
													});
												}), q(e, t);
											};
											H(i, (e) => {
												f() || e(a);
											}), q(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var o = g(a, 2), s = (e) => {
								var t = cn();
								let n;
								E(() => n = O(t, "", n, { transform: `translateX(${$.indicatorProgress * 100}%)` })), q(e, t);
							};
							H(o, (e) => {
								f() || e(s);
							}), m(i);
							var M = g(i, 2), v = u(M), ee = u(v);
							ne(ee, () => w(p), (e) => {
								var t = sn(), n = c(t);
								F(n, () => et, (e, t) => {
									t(e, {
										value: "posts",
										class: "history-tab-panel",
										children: (e, t) => {
											var n = J(), r = c(n), i = (e) => {
												var t = J(), n = c(t);
												{
													let e = y(() => P() && !w(U) && w(I) === "posts");
													F(n, () => w(ni), (t, n) => {
														oe(n(t, ae(() => dr, {
															get readOnly() {
																return f();
															},
															get show() {
																return w(e);
															},
															get sessionOpen() {
																return P();
															},
															onClose: () => b(!1),
															get onInitialReady() {
																return w(ai);
															}
														})), (e) => d(L, e, !0), () => w(L));
													});
												}
												q(e, t);
											};
											H(r, (e) => {
												w(ni) && w(z) && e(i);
											}), q(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var r = g(n, 2), i = (e) => {
									var t = J(), n = c(t);
									F(n, () => et, (e, t) => {
										t(e, {
											value: "media",
											class: "history-tab-panel",
											children: (e, t) => {
												var n = J(), r = c(n), i = (e) => {
													var t = J(), n = c(t);
													{
														let e = y(() => P() && !w(U) && w(I) === "media");
														F(n, () => w(ri), (t, n) => {
															oe(n(t, {
																get show() {
																	return w(e);
																},
																onBusyChange: (e) => d(V, e, !0),
																get onInitialReady() {
																	return w(oi);
																}
															}), (e) => d(j, e, !0), () => w(j));
														});
													}
													q(e, t);
												};
												H(r, (e) => {
													w(ri) && w(l) && e(i);
												}), q(e, n);
											},
											$$slots: { default: !0 }
										});
									}), q(e, t);
								};
								H(r, (e) => {
									f() || e(i);
								}), q(e, t);
							});
							var te = g(ee, 2), ie = (e) => {
								or(e, {
									onClick: () => {
										ui(), d(U, !1);
									},
									children: (e, t) => {
										S();
										var n = Q();
										E((e) => re(n, e), [() => N()("uploadedMedia.refresh")]), q(e, n);
									},
									$$slots: { default: !0 }
								});
							};
							H(te, (e) => {
								w(D) && e(ie);
							}), m(v);
							var T = g(v, 2), se = (e) => {
								var t = rr(), n = u(t), r = (e) => {
									var t = er(), n = c(t), r = g(u(n), 2);
									R(r, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = ln();
										q(e, n);
									}), m(r), m(n);
									var i = g(n, 2);
									R(i, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = dn(), r = u(n), i = g(u(r), 4), a = (e) => {
											var t = un();
											q(e, t);
										};
										H(i, (e) => {
											t === 1 && e(a);
										}), m(r);
										var o = g(r, 2), s = g(u(o), 2);
										R(s, 20, () => [
											0,
											1,
											2
										], (e) => e, (e, t) => {
											var n = ln();
											q(e, n);
										}), m(s), S(2), m(o), m(n), q(e, n);
									}), m(i), q(e, t);
								}, i = (e) => {
									var t = nr(), n = g(c(t), 2);
									R(n, 20, () => [
										0,
										1,
										2,
										3,
										4,
										5
									], (e) => e, (e, t) => {
										var n = tr();
										q(e, n);
									}), m(n), q(e, t);
								};
								H(n, (e) => {
									w(I) === "posts" ? e(r) : e(i, -1);
								}), m(t), E(() => x(t, "data-history-tab", w(I))), q(e, t);
							};
							H(T, (e) => {
								w(X) || e(se);
							}), m(M), m(n), A(n, () => $.attachment), E(() => {
								le(n, 1, B(["history-tab-gesture", {
									"is-swiping": $.dragging,
									"is-offset": $.dragPx !== 0
								}]), "svelte-uxr0i8"), r = O(n, "", r, { "--history-tab-drag": `${$.dragPx ?? ""}px` }), le(i, 1, B(["history-tab-switcher", { "single-tab": f() }]), "svelte-uxr0i8"), x(M, "aria-busy", !w(X)), x(M, "data-opening-pending", !w(X)), C(v, "inert", !w(X)), x(v, "aria-hidden", w(X) ? void 0 : "true");
							}), q(e, n);
						},
						$$slots: { default: !0 }
					});
				}), q(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var ra = ee(na);
	return cr(), ra;
}
export { t as default };

import { C as e, Gc as t, La as n, S as r, T as i, ca as a, w as o, zt as s } from "./App-UDTR5mux.js";
import { A as c, At as l, B as u, D as d, E as f, F as p, J as m, K as h, M as g, Mt as _, Nt as v, O as ee, R as y, St as te, U as ne, V as b, Z as re, _t as ie, a as ae, at as oe, dt as se, f as ce, gt as x, i as le, it as S, kt as ue, lt as C, mt as w, o as de, ot as T, pt as E, q as D, r as et, s as tt, t as nt, ut as rt, wt as O, x as k, xt as A, yt as j } from "./index-client-B10c4WQM.js";
import { i as it, n as at, r as ot, t as st } from "./tabs-trigger-DRGuNfGd.js";
var M = .22, N = .33, ct = "input, textarea, select, option, video, audio, [contenteditable]:not([contenteditable='false']), [role='menu'], [role='listbox'], .ehagaki-pswp";
function lt(e) {
	if (!(e instanceof Element)) return !1;
	if (e.closest(ct)) return !0;
	let t = e.closest("[data-media-gallery]");
	return t !== null && t.scrollWidth > t.clientWidth + 1;
}
function P(e, t) {
	return t < 0 && e === "posts" ? "media" : t > 0 && e === "media" ? "posts" : null;
}
function ut(e) {
	if (e === 0) return 0;
	let t = Math.abs(e) * N;
	return Math.sign(e) * Math.min(t, 72);
}
function dt(e, t, n) {
	if (!P(e, t)) return ut(t);
	let r = Math.max(n, 0);
	return r === 0 ? 0 : Math.max(-r, Math.min(r, t));
}
function F(e) {
	let t = P(e.tab, e.dx), n = Math.abs(e.dx), r = Math.max(e.width, 0) * M, i = e.dx !== 0 && Math.sign(e.velocityX) === Math.sign(e.dx), a = t !== null && i && Math.abs(e.velocityX) > .45 && n > 24, o = !e.reducedMotion;
	return t && (n >= r || a) ? {
		type: "commit",
		tab: t,
		animate: o
	} : {
		type: "cancel",
		animate: o
	};
}
function en(e) {
	if (e.length < 2) return 0;
	let t = e[e.length - 1], n = e[0];
	for (let r = e.length - 2; r >= 0 && (n = e[r], !(t.t - e[r].t >= 32)); --r);
	let r = t.t - n.t;
	return r <= 0 ? 0 : (t.x - n.x) / r;
}
var tn = "(hover: none) and (pointer: coarse)", nn = "(prefers-reduced-motion: reduce)", I = 400;
function L(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return !1;
	try {
		return window.matchMedia(e).matches;
	} catch {
		return !1;
	}
}
function R(e, t) {
	e.push(t);
	let n = t.t;
	for (; e.length > 1 && n - e[0].t > 120;) e.shift();
}
function rn(e) {
	let t = A(0), n = A(!1), r = A(0), i = A(null);
	rt(() => {
		let a = S(i), o = e.getOpen();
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
			(function(e) {
				let t = (e) => {
					e.preventDefault(), e.stopPropagation();
				};
				e.addEventListener("click", t, !0), window.setTimeout(() => e.removeEventListener("click", t, !0), I);
			})(a), j(r, l.width, !0);
			let u = function(e, t) {
				let n = e[e.length - 1]?.x;
				return n === void 0 ? Number.isFinite(t) ? t : 0 : !Number.isFinite(t) || t === 0 && n !== 0 ? n : t;
			}(l.samples, i), f = u - l.startX;
			R(l.samples, {
				x: u,
				t: o
			});
			let p = dt(l.tab, f, l.width);
			if (j(t, p, !0), !c || e.getGestureBlocked()) {
				d(p, 0, !L(nn), () => {
					j(t, 0);
				});
				return;
			}
			let m = F({
				tab: l.tab,
				dx: f,
				width: l.width,
				velocityX: en(l.samples),
				reducedMotion: L(nn)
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
				let e = function(e, t) {
					let n = Math.abs(e), r = Math.abs(t);
					return n < 10 && r < 10 ? "undecided" : n > r && n >= 10 ? "horizontal" : r >= 10 ? "vertical" : "undecided";
				}(a, o);
				if (e === "undecided" || (s.axis = e, e === "vertical")) return;
			}
			j(n, !0), R(s.samples, {
				x: e,
				t: i
			}), j(t, dt(s.tab, a, s.width), !0);
		}, m = (t) => {
			if (s && t.pointerId !== s.pointerId) {
				if (t.pointerType === "touch") {
					let e = s.samples.at(-1)?.x ?? s.startX;
					f(e, t.timeStamp, !1);
				}
				return;
			}
			if (!t.isPrimary || t.button !== 0 || t.pointerType === "mouse" || s || !L(tn) || e.getGestureBlocked() || function(e) {
				return !!e?.querySelector("[role='menu'], [role='listbox']");
			}(a.ownerDocument) || function(e, t) {
				return !Number.isFinite(e) || !(t > 48) ? !1 : e < 24 || e > t - 24;
			}(t.clientX, window.innerWidth) || lt(t.target)) return;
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
		}, v = (e) => {
			s && e.pointerId === s.pointerId && f(e.clientX, e.timeStamp, !0);
		};
		return a.addEventListener("pointerdown", m), a.addEventListener("pointermove", h), a.addEventListener("touchmove", g, { passive: !1 }), a.addEventListener("pointerup", _), a.addEventListener("pointercancel", v), () => {
			u(), s?.touchTarget?.removeEventListener("touchmove", g), s = null, a.removeEventListener("pointerdown", m), a.removeEventListener("pointermove", h), a.removeEventListener("touchmove", g), a.removeEventListener("pointerup", _), a.removeEventListener("pointercancel", v);
		};
	});
	let a = O(() => function(e, t, n) {
		let r = +(e === "media");
		return n > 0 ? r + -t / n : r;
	}(e.getTab(), S(t), S(r)));
	return {
		attachment: (e) => (j(i, e, !0), () => {
			S(i) === e && j(i, null);
		}),
		get dragPx() {
			return S(t);
		},
		get dragging() {
			return S(n);
		},
		get indicatorProgress() {
			return S(a);
		}
	};
}
var an = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure",
	"readOnly"
]), on = m("<!> <!>", 1), sn = m("<span class=\"history-tab-indicator svelte-uxr0i8\" aria-hidden=\"true\"></span>"), cn = m("<span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span>"), ln = m("<span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span>"), un = m("<div class=\"history-opening-post svelte-uxr0i8\"><div class=\"history-opening-post-body svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <!></div> <div class=\"history-opening-post-footer svelte-uxr0i8\"><span class=\"history-opening-block history-opening-date svelte-uxr0i8\"></span> <div class=\"history-opening-post-actions svelte-uxr0i8\"></div> <span class=\"history-opening-block history-opening-menu svelte-uxr0i8\"></span></div></div>"), dn = m("<div class=\"history-opening-post-heading svelte-uxr0i8\"><div class=\"history-opening-heading-main svelte-uxr0i8\"><span class=\"history-opening-block history-opening-month svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-heading-actions svelte-uxr0i8\"></div></div> <div class=\"history-opening-post-list\"></div>", 1), er = m("<div class=\"history-opening-media-tile svelte-uxr0i8\"><div class=\"history-opening-media-meta svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line short svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-media-action svelte-uxr0i8\"></span></div>"), tr = m("<div class=\"history-opening-media-toolbar svelte-uxr0i8\"><div class=\"history-opening-media-server svelte-uxr0i8\"><span class=\"history-opening-block history-opening-line medium svelte-uxr0i8\"></span> <span class=\"history-opening-block history-opening-chevron svelte-uxr0i8\"></span></div> <span class=\"history-opening-block history-opening-icon svelte-uxr0i8\"></span></div> <div class=\"history-opening-media-grid svelte-uxr0i8\"></div>", 1), nr = m("<div class=\"history-opening-placeholder svelte-uxr0i8\" aria-hidden=\"true\"><!></div>"), rr = m("<div><div><!> <!></div> <div class=\"history-tab-viewport svelte-uxr0i8\"><div class=\"history-tab-panels svelte-uxr0i8\"><!> <!></div> <!></div></div>"), ir = {
	hash: "svelte-uxr0i8",
	code: ".post-history-dialog.dialog {--btn-post-preview-action-hover: var(--svg);}.post-history-dialog .dialog-content {position:relative;display:flex;flex:1;min-height:0;max-height:none;overflow:hidden;padding:0;}.single-tab.svelte-uxr0i8 .history-tab-list {grid-template-columns:1fr;}.history-tabs {display:flex;flex-direction:column;width:100%;min-width:0;min-height:0;flex:1;}.history-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));flex:none;}.history-tab-list button {position:relative;min-height:44px;width:100%;margin:0;border-radius:0;background-color:var(--dialog-bg2);--btn-bg: var(--dialog-bg2);}.history-tab-list button[data-state=\"active\"] {background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.history-tab-gesture.svelte-uxr0i8 {display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;background:var(--dialog-bg);touch-action:pan-y;}.history-tab-gesture.is-swiping.svelte-uxr0i8 {user-select:none;-webkit-user-select:none;}.history-tab-gesture.svelte-uxr0i8 .post-history-container,\n    .history-tab-gesture.svelte-uxr0i8 .uploaded-media-content {touch-action:pan-y;overscroll-behavior:none;}.history-tab-switcher.svelte-uxr0i8 {position:relative;flex:none;}.history-tab-indicator.svelte-uxr0i8 {position:absolute;left:0;bottom:0;width:50%;height:4px;display:flex;justify-content:center;pointer-events:none;transition:transform 200ms cubic-bezier(0.2, 0, 0, 1);}.history-tab-gesture.is-swiping.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8),\n    .history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-indicator:where(.svelte-uxr0i8) {transition:none;}.history-tab-indicator.svelte-uxr0i8::before {content:\"\";width:min(4.5rem, 55%);height:4px;background-color:var(--theme);}.history-tab-viewport.svelte-uxr0i8 {position:relative;flex:1;min-width:0;min-height:0;overflow:hidden;background:var(--dialog-bg);}.history-tab-panels.svelte-uxr0i8 {display:flex;flex-direction:column;height:100%;min-width:0;min-height:0;}.history-tab-gesture.is-offset.svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {transform:translate3d(var(--history-tab-drag), 0, 0);}.history-tab-viewport[data-opening-pending=\"true\"].svelte-uxr0i8 .history-tab-panels:where(.svelte-uxr0i8) {visibility:hidden;}.history-opening-placeholder.svelte-uxr0i8 {position:absolute;inset:0;overflow:hidden;pointer-events:none;}.history-opening-block.svelte-uxr0i8 {display:block;background:var(--text);opacity:0.07;border-radius:var(--radius);}.history-opening-line.svelte-uxr0i8 {height:12px;}.history-opening-line.short.svelte-uxr0i8 {width:30%;}.history-opening-line.medium.svelte-uxr0i8 {width:70%;}.history-opening-icon.svelte-uxr0i8 {width:20px;height:20px;flex:none;border-radius:var(--radius);}.history-opening-post-heading.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:48px;padding-inline:12px 15px;border-bottom:1px solid var(--border-hr);}.history-opening-heading-main.svelte-uxr0i8 {display:flex;align-items:center;gap:20px;min-width:0;}.history-opening-month.svelte-uxr0i8 {width:64px;height:24px;}.history-opening-heading-actions.svelte-uxr0i8 {display:flex;gap:30px;}.history-opening-post.svelte-uxr0i8 {padding:6px;border-bottom:1px solid var(--border-hr-light);}.history-opening-post.svelte-uxr0i8:last-child {border-bottom:none;}.history-opening-post-body.svelte-uxr0i8 {display:grid;gap:12px;padding:6px 16px 6px;}.history-opening-post-footer.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 80px) minmax(0, 1fr) 36px;align-items:center;height:36px;padding-inline-start:16px;}.history-opening-date.svelte-uxr0i8 {width:min(48px, 100%);height:10px;}.history-opening-post-actions.svelte-uxr0i8 {display:flex;justify-content:space-around;min-width:0;}.history-opening-menu.svelte-uxr0i8 {width:4px;height:14px;justify-self:center;}.history-opening-media-toolbar.svelte-uxr0i8 {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;align-items:center;}.history-opening-media-server.svelte-uxr0i8 {display:flex;align-items:center;justify-content:space-between;height:44px;padding-inline:10px 14px;border:1px solid var(--border);border-radius:var(--radius);}.history-opening-chevron.svelte-uxr0i8 {width:10px;height:6px;}.history-opening-media-toolbar.svelte-uxr0i8 > .history-opening-icon:where(.svelte-uxr0i8) {justify-self:center;}.history-opening-media-grid.svelte-uxr0i8 {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:2px;}.history-opening-media-tile.svelte-uxr0i8 {position:relative;min-width:0;aspect-ratio:1;}.history-opening-media-tile.svelte-uxr0i8::before {content:\"\";position:absolute;inset:0;background:var(--text);opacity:0.05;}.history-opening-media-meta.svelte-uxr0i8 {position:absolute;bottom:14px;left:8px;right:52px;display:grid;gap:6px;}.history-opening-media-meta.svelte-uxr0i8 .history-opening-line:where(.svelte-uxr0i8) {height:8px;}.history-opening-media-action.svelte-uxr0i8 {position:absolute;right:14px;bottom:16px;width:20px;height:20px;}\n    @media (prefers-reduced-motion: reduce) {.history-tab-indicator.svelte-uxr0i8 {transition:none;}.post-history-dialog.dialog[data-state=\"open\"] { animation: none;}\n    }.history-tab-panel:not([hidden]) {display:flex;flex:1;min-height:0;overflow:hidden;}"
};
function z(m, M) {
	l(M, !0), g(m, ir);
	let N = () => tt(t, "$_", ct), [ct, lt] = de(), P = et(M, "show", 15, !1), ut = et(M, "returnFocus", 3, null), dt = et(M, "isStaleAssetReloadRequired", 3, () => !1), F = et(M, "readOnly", 3, !1), en = le(M, an), tn = A(!0), nn = A(ie(T(() => r.restore()))), I = O(() => F() ? "posts" : S(nn)), L = A(null), R = A(null), z = A(null), B = A(null), V = A(!1), H = A(!1), U = A(!1), W = A(0), G = A(!1), ar = !1, K = 0, q = !1, J = A(!1), Y = A(!1), X = A(!1), Z = O(() => S(J) || (S(I) === "posts" ? S(Y) : S(X)));
	function or(e, t) {
		return () => {
			q || !P() || S(G) || t !== S(W) || e !== S(I) || j(e === "posts" ? Y : X, !0);
		};
	}
	let sr = O(() => or("posts", S(W))), cr = O(() => or("media", S(W))), lr = { isStale: () => q || dt()() }, ur = i("post-history-posts", o, lr), dr = i("post-history-media", e, lr), Q = () => S(B)?.isBusy() ?? S(U);
	function ei() {
		j(G, !0), K++, S(z)?.invalidateSession(), S(B)?.invalidateSession(), j(U, !1), j(V, !1), j(H, !1), j(Y, !1), j(X, !1), j(J, !1), te(W);
	}
	function ti(e) {
		F() || S(G) || e !== "posts" && e !== "media" || e === S(I) || Q() || (S(I) === "posts" ? S(z)?.suspend() : S(B)?.suspend(), K++, j(nn, e, !0), r.select(e), e === "posts" ? S(z)?.activate() : S(B)?.activate());
	}
	function ni(e = !0) {
		return !Q() && (P() && j(tn, e, !0), ar = !0, S(z)?.prepareClose(), S(z)?.suspend(), S(B)?.suspend(), K++, P(!1), M.onClose(), !0);
	}
	a(() => P(), () => ni());
	let ri = T(() => M.pubkeyHex), ii = T(() => M.rxNostr);
	se(() => {
		let e = M.pubkeyHex, t = M.rxNostr;
		e === ri ? t !== ii && (ii = t, T(() => {
			S(z)?.suspend();
			let e = S(W), n = S(I);
			oe().then(() => {
				q || !P() || S(G) || e !== S(W) || S(I) !== n || M.rxNostr !== t || n === "posts" && S(z)?.activate();
			});
		})) : (ri = e, ii = t, T(() => {
			ei(), j(G, !1);
		}));
	}), se(() => {
		let e = P();
		T(() => {
			e ? ar = !1 : (ar || (S(z)?.prepareClose(), S(z)?.suspend(), S(B)?.suspend()), j(V, !1), j(H, !1), j(Y, !1), j(X, !1));
		});
	}), rt(() => {
		let e = S(I), t = P(), n = S(W);
		if (!t || S(G)) return;
		let r = ++K;
		return j(J, !1), (async () => {
			let t = e === "posts" ? await ur() : await dr();
			!q && P() && S(I) === e && r === K && n === S(W) && (t.status === "failed" ? (j(J, !0), M.onLoadFailure?.(t)) : e === "posts" ? (j(L, t.component, !0), j(V, !0)) : (j(R, t.component, !0), j(H, !0)));
		})(), () => {
			K++;
		};
	}), nt(() => {
		q = !0, K++;
	});
	let $ = rn({
		getOpen: () => P(),
		getTab: () => S(I),
		getGestureBlocked: () => F() || S(G) || Q() || !!S(z)?.isFullscreen() || !!S(B)?.isFullscreen(),
		onCommit: (e) => ti(e)
	});
	var ai = {
		invalidateSession: ei,
		requestClose: function(e = !0) {
			return ni(e);
		}
	};
	{
		let e = O(() => N()("postHistory.title")), t = O(() => N()("postHistory.description"));
		s(m, {
			onOpenChange: (e) => {
				!e && !ni() && P(!0);
			},
			get title() {
				return S(e);
			},
			get description() {
				return S(t);
			},
			contentClass: "post-history-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: function(e) {
				(Q() || S(z)?.isFullscreen() || S(B)?.isFullscreen()) && e.preventDefault();
			},
			onInteractOutside: function(e, t) {
				(Q() || t instanceof Element && t.closest(".ehagaki-pswp")) && e.preventDefault();
			},
			get returnFocus() {
				return ut();
			},
			get open() {
				return P();
			},
			set open(e) {
				P(e);
			},
			get restoreFocusOnClose() {
				return S(tn);
			},
			set restoreFocusOnClose(e) {
				j(tn, e, !0);
			},
			children: (e, t) => {
				var r = D(), i = w(r);
				p(i, () => it, (e, t) => {
					t(e, {
						get value() {
							return S(I);
						},
						onValueChange: ti,
						activationMode: "manual",
						class: "history-tabs",
						children: (e, t) => {
							var r = rr();
							let i;
							var a = E(r), o = E(a);
							{
								let e = O(() => N()("postHistory.title"));
								p(o, () => at, (t, n) => {
									n(t, {
										class: "history-tab-list",
										get "aria-label"() {
											return S(e);
										},
										children: (e, t) => {
											var n = on(), r = w(n);
											p(r, () => st, (e, t) => {
												t(e, {
													value: "posts",
													get disabled() {
														return S(U);
													},
													children: (e, t) => {
														_();
														var n = re();
														C((e) => ne(n, e), [() => N()("postHistory.postsTab")]), h(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var i = x(r, 2), a = (e) => {
												var t = D(), n = w(t);
												p(n, () => st, (e, t) => {
													t(e, {
														value: "media",
														get disabled() {
															return S(U);
														},
														children: (e, t) => {
															_();
															var n = re();
															C((e) => ne(n, e), [() => N()("postHistory.mediaTab")]), h(e, n);
														},
														$$slots: { default: !0 }
													});
												}), h(e, t);
											};
											b(i, (e) => {
												F() || e(a);
											}), h(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							var s = x(o, 2), l = (e) => {
								var t = sn();
								let n;
								C(() => n = f(t, "", n, { transform: `translateX(${$.indicatorProgress * 100}%)` })), h(e, t);
							};
							b(s, (e) => {
								F() || e(l);
							}), v(a);
							var m = x(a, 2), g = E(m), te = E(g);
							u(te, () => S(W), (e) => {
								var t = on(), n = w(t);
								p(n, () => ot, (e, t) => {
									t(e, {
										value: "posts",
										class: "history-tab-panel",
										children: (e, t) => {
											var n = D(), r = w(n), i = (e) => {
												var t = D(), n = w(t);
												{
													let e = O(() => P() && !S(G) && S(I) === "posts");
													p(n, () => S(L), (t, n) => {
														ce(n(t, ae(() => en, {
															get readOnly() {
																return F();
															},
															get show() {
																return S(e);
															},
															get sessionOpen() {
																return P();
															},
															onClose: () => ni(!1),
															get onInitialReady() {
																return S(sr);
															}
														})), (e) => j(z, e, !0), () => S(z));
													});
												}
												h(e, t);
											};
											b(r, (e) => {
												S(L) && S(V) && e(i);
											}), h(e, n);
										},
										$$slots: { default: !0 }
									});
								});
								var r = x(n, 2), i = (e) => {
									var t = D(), n = w(t);
									p(n, () => ot, (e, t) => {
										t(e, {
											value: "media",
											class: "history-tab-panel",
											children: (e, t) => {
												var n = D(), r = w(n), i = (e) => {
													var t = D(), n = w(t);
													{
														let e = O(() => P() && !S(G) && S(I) === "media");
														p(n, () => S(R), (t, n) => {
															ce(n(t, {
																get show() {
																	return S(e);
																},
																onBusyChange: (e) => j(U, e, !0),
																get onInitialReady() {
																	return S(cr);
																}
															}), (e) => j(B, e, !0), () => S(B));
														});
													}
													h(e, t);
												};
												b(r, (e) => {
													S(R) && S(H) && e(i);
												}), h(e, n);
											},
											$$slots: { default: !0 }
										});
									}), h(e, t);
								};
								b(r, (e) => {
									F() || e(i);
								}), h(e, t);
							});
							var ie = x(te, 2), oe = (e) => {
								n(e, {
									onClick: () => {
										ei(), j(G, !1);
									},
									children: (e, t) => {
										_();
										var n = re();
										C((e) => ne(n, e), [() => N()("uploadedMedia.refresh")]), h(e, n);
									},
									$$slots: { default: !0 }
								});
							};
							b(ie, (e) => {
								S(J) && e(oe);
							}), v(g);
							var se = x(g, 2), le = (e) => {
								var t = nr(), n = E(t), r = (e) => {
									var t = dn(), n = w(t), r = x(E(n), 2);
									y(r, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = cn();
										h(e, n);
									}), v(r), v(n);
									var i = x(n, 2);
									y(i, 20, () => [
										0,
										1,
										2
									], (e) => e, (e, t) => {
										var n = un(), r = E(n), i = x(E(r), 4), a = (e) => {
											var t = ln();
											h(e, t);
										};
										b(i, (e) => {
											t === 1 && e(a);
										}), v(r);
										var o = x(r, 2), s = x(E(o), 2);
										y(s, 20, () => [
											0,
											1,
											2
										], (e) => e, (e, t) => {
											var n = cn();
											h(e, n);
										}), v(s), _(2), v(o), v(n), h(e, n);
									}), v(i), h(e, t);
								}, i = (e) => {
									var t = tr(), n = x(w(t), 2);
									y(n, 20, () => [
										0,
										1,
										2,
										3,
										4,
										5
									], (e) => e, (e, t) => {
										var n = er();
										h(e, n);
									}), v(n), h(e, t);
								};
								b(n, (e) => {
									S(I) === "posts" ? e(r) : e(i, -1);
								}), v(t), C(() => k(t, "data-history-tab", S(I))), h(e, t);
							};
							b(se, (e) => {
								S(Z) || e(le);
							}), v(m), v(r), c(r, () => $.attachment), C(() => {
								d(r, 1, ee(["history-tab-gesture", {
									"is-swiping": $.dragging,
									"is-offset": $.dragPx !== 0
								}]), "svelte-uxr0i8"), i = f(r, "", i, { "--history-tab-drag": `${$.dragPx ?? ""}px` }), d(a, 1, ee(["history-tab-switcher", { "single-tab": F() }]), "svelte-uxr0i8"), k(m, "aria-busy", !S(Z)), k(m, "data-opening-pending", !S(Z)), g.inert = !S(Z), k(g, "aria-hidden", S(Z) ? void 0 : "true");
							}), h(e, r);
						},
						$$slots: { default: !0 }
					});
				}), h(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var oi = ue(ai);
	return lt(), oi;
}
export { z as default };

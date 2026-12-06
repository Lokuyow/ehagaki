import { Ct as e, D as t, Dt as n, F as r, Ft as i, I as a, J as o, K as s, M as c, Nt as l, Ot as u, Pt as d, U as f, V as p, Z as m, bt as h, ft as g, ht as _, it as v, lt as y, mt as ee, pt as b, q as x, r as S, vt as C, x as te } from "./index-client-CqCiFHFs.js";
import { n as w } from "./appRuntimeEnvironment-COhOGhyf.js";
import "./create-id-Cd4xXLEB.js";
import { t as T } from "./Button-CTMIHhRx.js";
import { n as E, p as D, r as ne, t as re } from "./dialogCloseFocus-zD2uC3ta.js";
import { t as O } from "./portal-DeRSweR5.js";
import { n as k, t as ie } from "./dialog-content-B0P-7w24.js";
import { t as ae } from "./LoadingPlaceholder-DxIhzhWq.js";
import { ut as A, vt as oe, yt as se } from "./App-DLNzR2tf.js";
var j = o("<span class=\"svg-icon\"></span>"), ce = o("<div class=\"dialog-pagination svelte-1jiham3\"><div class=\"dialog-page-button-group svelte-1jiham3\"><!> <!></div> <div class=\"dialog-page-center svelte-1jiham3\"><div class=\"dialog-page-indicator svelte-1jiham3\"> </div> <!></div> <div class=\"dialog-page-button-group svelte-1jiham3\"><!> <!></div></div>"), le = o("<div><!></div>"), ue = o("<!> <!> <div class=\"dialog-content svelte-1jiham3\"><!></div> <!>", 1), de = o("<!> <!>", 1), fe = {
	hash: "svelte-1jiham3",
	code: "\n    /* ダイアログ共通スタイル */.dialog-overlay {position:fixed;inset:0;background-color:var(--dialog-bg-overlay);z-index:calc(100 + var(--bits-dialog-depth, 0) * 2);}.dialog {position:fixed;top:50%;left:50%;translate:-50% -50%;background:var(--dialog-bg);color:var(--text);width:100%;max-width:600px;display:flex;flex-direction:column;align-items:center;z-index:calc(101 + var(--bits-dialog-depth, 0) * 2);}.dialog-overlay.dialog-container-layout {position:absolute;}.dialog.dialog-container-layout {position:absolute;max-height:100%;}.dialog:focus {outline:none;}.dialog-content.svelte-1jiham3 {display:flex;flex-direction:column;align-items:center;width:100%;max-height:85svh;padding:16px;overflow-y:auto;}.dialog.dialog-container-layout .dialog-content.svelte-1jiham3 {max-height:calc(100% - 50px);}.dialog-footer.svelte-1jiham3 {width:100%;box-sizing:content-box;display:flex;flex-direction:column;justify-content:center;align-items:center;}.dialog-pagination.svelte-1jiham3 {display:flex;align-items:stretch;justify-content:space-between;gap:8px;width:100%;padding:6px;border-top:1px solid var(--border-hr);}.dialog-page-button-group.svelte-1jiham3 {display:flex;align-items:stretch;gap:4px;flex:1 0 auto;.dialog-page-icon-button {width:44px;}.dialog-page-button {--icon-size: 32px;min-width:44px;height:auto;min-height:44px;flex:1 0 auto;}}.dialog-page-center.svelte-1jiham3 {display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;flex:1 0 auto;}.dialog-page-indicator.svelte-1jiham3 {min-width:0;color:var(--text-muted);font-size:0.82rem;text-align:center;white-space:nowrap;}.dialog-page-first-button .svg-icon {mask-image:var(--ehagaki-icon-66697273745f706167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.dialog-page-previous-button .svg-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.dialog-page-next-button .svg-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.dialog-page-last-button .svg-icon {mask-image:var(--ehagaki-icon-6c6173745f706167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.dialog-page-loading-placeholder {color:var(--text);column-gap:2px;}.dialog-page-loading-placeholder .placeholder-text {color:inherit;font-size:1rem;}.dialog-page-loading-placeholder .loader-container .square {background-color:currentColor;}\n\n    /* 閉じるボタン付きフッター用スタイル */.dialog-footer.close-button-footer.svelte-1jiham3 {border-top:1px solid var(--border-hr);.modal-close {--btn-bg: var(--dialog-bg);border:none;border-radius:0;width:100%;height:50px;}}.dialog-footer.close-button-footer.has-pagination.svelte-1jiham3 {border-top:none;.modal-close {--icon-size: 20px;border:1px solid var(--btn-border);border-radius:50px;width:100%;min-width:72px;min-height:44px;}}.modal-close:active:not(:disabled) {scale:1;}.visually-hidden {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;}"
};
function M(o, M) {
	u(M, !0), c(o, fe);
	let N = S(M, "open", 15, !1), pe = S(M, "onInteractOutside", 3, void 0), P = S(M, "onEscapeKeydown", 3, void 0), F = S(M, "trapFocus", 3, !0), I = S(M, "contentClass", 3, ""), L = S(M, "footerVariant", 3, "default"), R = S(M, "showPagination", 3, !1), z = S(M, "paginationLabel", 3, ""), B = S(M, "firstPageLabel", 3, ""), V = S(M, "previousPageLabel", 3, ""), H = S(M, "nextPageLabel", 3, ""), U = S(M, "lastPageLabel", 3, ""), me = S(M, "canGoFirst", 3, !1), he = S(M, "canGoPrevious", 3, !1), ge = S(M, "canGoNext", 3, !1), _e = S(M, "canGoLast", 3, !1), W = S(M, "nextPageLoading", 3, !1), ve = S(M, "initialFocus", 3, "default"), G = S(M, "onOpenAutoFocus", 3, void 0), K = S(M, "restoreFocusOnClose", 15, !0), ye = S(M, "returnFocus", 3, null), q = h(null), J = null, Y = w(), X = Y.overlayTarget, Z = Y.layoutMode === "container", Q = e(() => ve() === "content");
	function be(e) {
		e || M.onOpenChange?.(!1);
	}
	function xe(e) {
		K(!0), J = ne(J, E(w().document), v(q)), G() ? G()(e) : v(Q) && (e.preventDefault(), v(q)?.focus({ preventScroll: !0 }));
	}
	function Se(e) {
		re(e, {
			restore: K(),
			explicit: ye(),
			opener: J,
			container: v(q)
		});
	}
	var $ = x(), Ce = b($);
	r(Ce, () => k, (n, o) => {
		o(n, {
			onOpenChange: be,
			get open() {
				return N();
			},
			set open(e) {
				N(e);
			},
			children: (n, o) => {
				var c = x(), u = b(c);
				r(u, () => O, (n, o) => {
					o(n, {
						get to() {
							return X;
						},
						children: (n, o) => {
							var c = de(), u = b(c);
							{
								let t = e(() => `dialog-overlay ${Z ? "dialog-container-layout" : ""}`);
								r(u, () => se, (e, n) => {
									n(e, { get class() {
										return v(t);
									} });
								});
							}
							var h = _(u, 2);
							{
								let n = e(() => `dialog ${I()} ${Z ? "dialog-container-layout" : ""}`), o = e(() => v(Q) ? -1 : void 0);
								r(h, () => ie, (c, u) => {
									u(c, {
										get class() {
											return v(n);
										},
										get tabindex() {
											return v(o);
										},
										get trapFocus() {
											return F();
										},
										preventScroll: !1,
										onInteractOutside: (e) => {
											A.active ? e.preventDefault() : pe()?.(e);
										},
										onEscapeKeydown: (e) => {
											A.active ? e.preventDefault() : P()?.(e);
										},
										onOpenAutoFocus: xe,
										onCloseAutoFocus: Se,
										get ref() {
											return v(q);
										},
										set ref(e) {
											C(q, e, !0);
										},
										children: (n, o) => {
											var c = ue(), u = b(c);
											r(u, () => D, (e, t) => {
												t(e, {
													class: "visually-hidden",
													children: (e, t) => {
														l();
														var n = m();
														y(() => f(n, M.title)), s(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var h = _(u, 2);
											r(h, () => oe, (e, t) => {
												t(e, {
													class: "visually-hidden",
													children: (e, t) => {
														l();
														var n = m();
														y(() => f(n, M.description)), s(e, n);
													},
													$$slots: { default: !0 }
												});
											});
											var S = _(h, 2), C = g(S);
											a(C, () => M.children ?? i), d(S);
											var w = _(S, 2), E = (n) => {
												var r = le();
												let o;
												var c = g(r), l = (t) => {
													var n = ce(), r = g(n), o = g(r), c = (t) => {
														{
															let n = e(() => !me());
															T(t, {
																className: "dialog-page-button dialog-page-icon-button dialog-page-first-button",
																variant: "default",
																shape: "pill",
																contentLayout: "icon",
																get disabled() {
																	return v(n);
																},
																get ariaLabel() {
																	return B();
																},
																get title() {
																	return B();
																},
																get onClick() {
																	return M.onFirstPage;
																},
																children: (e, t) => {
																	var n = j();
																	s(e, n);
																},
																$$slots: { default: !0 }
															});
														}
													};
													p(o, (e) => {
														(B() || M.onFirstPage) && e(c);
													});
													var l = _(o, 2);
													{
														let t = e(() => !he());
														T(l, {
															className: "dialog-page-button dialog-page-icon-button dialog-page-previous-button",
															variant: "default",
															shape: "pill",
															contentLayout: "icon",
															get disabled() {
																return v(t);
															},
															get ariaLabel() {
																return V();
															},
															get title() {
																return V();
															},
															get onClick() {
																return M.onPreviousPage;
															},
															children: (e, t) => {
																var n = j();
																s(e, n);
															},
															$$slots: { default: !0 }
														});
													}
													d(r);
													var u = _(r, 2), m = g(u), h = ee(m, !0), S = _(m, 2);
													a(S, () => M.footer ?? i), d(u);
													var C = _(u, 2), w = g(C);
													{
														let t = e(() => `dialog-page-button dialog-page-icon-button dialog-page-next-button ${W() ? "loading" : ""}`), n = e(() => !ge() || W());
														T(w, {
															get className() {
																return v(t);
															},
															variant: "default",
															shape: "pill",
															contentLayout: "icon",
															get disabled() {
																return v(n);
															},
															get ariaLabel() {
																return H();
															},
															get title() {
																return H();
															},
															get onClick() {
																return M.onNextPage;
															},
															children: (e, t) => {
																var n = x(), r = b(n), i = (e) => {
																	ae(e, {
																		showLoader: !0,
																		loaderSize: 30,
																		state: "loading",
																		customClass: "dialog-page-loading-placeholder"
																	});
																}, a = (e) => {
																	var t = j();
																	s(e, t);
																};
																p(r, (e) => {
																	W() ? e(i) : e(a, -1);
																}), s(e, n);
															},
															$$slots: { default: !0 }
														});
													}
													var E = _(w, 2), D = (t) => {
														{
															let n = e(() => !_e() || W());
															T(t, {
																className: "dialog-page-button dialog-page-icon-button dialog-page-last-button",
																variant: "default",
																shape: "pill",
																contentLayout: "icon",
																get disabled() {
																	return v(n);
																},
																get ariaLabel() {
																	return U();
																},
																get title() {
																	return U();
																},
																get onClick() {
																	return M.onLastPage;
																},
																children: (e, t) => {
																	var n = j();
																	s(e, n);
																},
																$$slots: { default: !0 }
															});
														}
													};
													p(E, (e) => {
														(U() || M.onLastPage) && e(D);
													}), d(C), d(n), y(() => {
														te(n, "aria-label", z()), f(h, z());
													}), s(t, n);
												}, u = (e) => {
													var t = x(), n = b(t);
													a(n, () => M.footer ?? i), s(e, t);
												};
												p(c, (e) => {
													R() ? e(l) : e(u, -1);
												}), d(r), y(() => o = t(r, 1, "dialog-footer svelte-1jiham3", null, o, {
													"close-button-footer": L() === "close-button",
													"has-pagination": R()
												})), s(n, r);
											};
											p(w, (e) => {
												(M.footer || R()) && e(E);
											}), s(n, c);
										},
										$$slots: { default: !0 }
									});
								});
							}
							s(n, c);
						},
						$$slots: { default: !0 }
					});
				}), s(n, c);
			},
			$$slots: { default: !0 }
		});
	}), s(o, $), n();
}
export { M as t };

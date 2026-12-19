import { $ as e, At as t, D as n, F as r, Ft as i, It as a, J as o, K as s, M as c, O as l, Q as u, R as d, S as f, U as p, V as m, Z as h, _t as g, b as _, et as v, f as y, g as b, gt as x, h as S, ht as C, it as w, kt as ee, lt as T, m as te, mt as E, o as ne, pt as D, q as re, r as O, s as ie, ut as k, wt as A, x as j, xt as M, yt as N, z as P } from "./index-client-BT0G1IZp.js";
import { Y as F } from "./create-id-CKC7oW-9.js";
import { o as ae } from "./nostrUtils-CQaga5_m.js";
import { c as oe, d as I, i as L, t as se, u as ce } from "./nip46Service-BSl6W-pE.js";
import { n as R, t as z } from "./Button-9_UETx-2.js";
import { i as B, n as V, r as H, t as U } from "./tabs-trigger-vmyTei4D.js";
import { t as W } from "./LoadingPlaceholder-B958_92K.js";
import { a as G } from "./clipboardUtils-kYAPKACk.js";
import { i as le } from "./keyboardFocusUtils-sbEpyz33.js";
import { X as K, _t as q, lt as J, ut as ue, vt as Y } from "./App-CJLvP9Ut.js";
import { t as X } from "./InfoPopoverButton-De2MX-1V.js";
import { t as Z } from "./PanelPageHeader-DZIlnymQ.js";
import { n as Q, t as de } from "./useOnDialogOpen.svelte-HN_7VBoU.js";
import { c as fe, i as pe, n as me, o as he, s as ge, t as _e } from "./nip46ConnectUiUtils-BuGW6pXc.js";
import { t as ve } from "./QrCodeDisplay-Djs-Dyl9.js";
var ye = o("<span></span>"), be = o("<span class=\"method-description svelte-17x9ce7\"> </span>"), xe = o("<span class=\"method-arrow svg-icon svelte-17x9ce7\" aria-hidden=\"true\"></span>"), Se = o("<!> <span class=\"method-text svelte-17x9ce7\"><span class=\"btn-text svelte-17x9ce7\"> </span> <!></span> <!>", 1), Ce = {
	hash: "svelte-17x9ce7",
	code: ".method-icon.extension.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-657874656e73696f6e5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.passkey.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.remote-signer.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-736869656c645f6c6f636b65645f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.parent-client.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.method-text.svelte-17x9ce7 {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.method-text.svelte-17x9ce7 .btn-text:where(.svelte-17x9ce7) {color:var(--text);font-size:1.05rem;font-weight:600;line-height:1.3;overflow-wrap:anywhere;}.method-description.svelte-17x9ce7 {color:var(--text-light);font-size:0.85rem;font-weight:400;line-height:1.35;overflow-wrap:anywhere;}.method-arrow.svelte-17x9ce7 {flex:0 0 auto;--svg: var(--text-light);--icon-size: 24px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function we(e, t) {
	c(e, Ce);
	let r = O(t, "showArrow", 3, !0);
	var i = Se(), o = E(i);
	Q(o, {
		children: (e, r) => {
			var i = ye();
			T(() => n(i, 1, `method-icon svg-icon ${t.icon ?? ""}`, "svelte-17x9ce7")), s(e, i);
		},
		$$slots: { default: !0 }
	});
	var l = x(o, 2), u = D(l), d = C(u, !0), f = x(u, 2), h = (e) => {
		var n = be(), r = C(n, !0);
		T(() => p(r, t.description)), s(e, n);
	};
	m(f, (e) => {
		t.description && e(h);
	}), a(l);
	var g = x(l, 2), _ = (e) => {
		var t = xe();
		s(e, t);
	};
	m(g, (e) => {
		r() && e(_);
	}), T(() => p(d, t.title)), s(e, i);
}
var Te = o("<div class=\"parent-client-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Ee = o("<div class=\"parent-client-section svelte-1tq6qf5\"><!> <!></div>"), De = {
	hash: "svelte-1tq6qf5",
	code: ".parent-client-section.svelte-1tq6qf5 {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.parent-client-login-button.loading {cursor:not-allowed;}"
};
function Oe(e, n) {
	t(n, !0), c(e, De);
	let r = () => ie(F, "$_", i), [i, o] = ne(), l = O(n, "isLoadingParentClient", 3, !1), u = M("");
	de(() => n.open, () => {
		N(u, "");
	});
	function d(e) {
		switch (e) {
			case "parent_client_not_available": return r()("loginDialog.parent_client_not_available");
			case "parent_client_timeout": return r()("loginDialog.parent_client_timeout");
			case "parent_client_auth_rejected": return r()("loginDialog.parent_client_auth_rejected");
			case "parent_client_not_logged_in": return r()("loginDialog.parent_client_not_logged_in");
			case "parent_client_disconnected": return r()("loginDialog.parent_client_disconnected");
			case "parent_client_invalid_response": return r()("loginDialog.parent_client_invalid_response");
			case "parent_client_auth_error": return r()("loginDialog.parent_client_auth_error");
			default: return e.startsWith("parent_client_") ? r()("loginDialog.parent_client_auth_error") : e;
		}
	}
	async function f() {
		n.onBeforeLogin?.(), N(u, "");
		let e = await n.onParentClientLogin?.();
		e && N(u, d(e), !0);
	}
	var h = Ee(), g = D(h);
	{
		let e = A(() => l() ? "loading" : "");
		z(g, {
			shape: "square",
			get className() {
				return `parent-client-login-button login-method-card u-control ${w(e) ?? ""}`;
			},
			onClick: f,
			get disabled() {
				return l();
			},
			children: (e, t) => {
				var n = re(), i = E(n), a = (e) => {
					W(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = A(() => r()("loginDialog.login_with_parent_client")), n = A(() => r()("loginDialog.parent_client_hint"));
						we(e, {
							icon: "parent-client",
							get title() {
								return w(t);
							},
							get description() {
								return w(n);
							}
						});
					}
				};
				m(i, (e) => {
					l() ? e(a) : e(o, -1);
				}), s(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var _ = x(g, 2), v = (e) => {
		var t = Te(), n = C(t, !0);
		T(() => p(n, w(u))), s(e, t);
	};
	m(_, (e) => {
		w(u) && e(v);
	}), a(h), s(e, h), ee(), o();
}
var ke = o("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Ae = o("<div class=\"nip07-login-section svelte-7xpvyo\"><!> <!></div>"), je = {
	hash: "svelte-7xpvyo",
	code: ".nip07-login-section.svelte-7xpvyo {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.nip07-login-button.loading {cursor:not-allowed;}"
};
function Me(e, n) {
	t(n, !0), c(e, je);
	let r = () => ie(F, "$_", i), [i, o] = ne(), l = O(n, "isNip07Available", 3, !1), u = O(n, "isLoadingNip07", 3, !1), d = M("");
	de(() => n.open, () => {
		N(d, "");
	});
	function f(e) {
		switch (e) {
			case "nip07_not_available": return r()("loginDialog.extension_not_found");
			case "nip07_auth_error": return r()("loginDialog.extension_login_failed");
			default: return e.startsWith("nip07_") ? r()("loginDialog.extension_login_failed") : e;
		}
	}
	async function h() {
		n.onBeforeLogin?.(), N(d, "");
		let e = await n.onNip07Login?.();
		e && N(d, f(e), !0);
	}
	var g = Ae(), _ = D(g);
	{
		let e = A(() => u() ? "loading" : ""), t = A(() => !l() && !u() ? "unavailable" : ""), n = A(() => u() || !l());
		z(_, {
			shape: "square",
			get className() {
				return `nip07-login-button login-method-card u-control ${w(e) ?? ""} ${w(t) ?? ""}`;
			},
			onClick: h,
			get disabled() {
				return w(n);
			},
			children: (e, t) => {
				var n = re(), i = E(n), a = (e) => {
					W(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = A(() => r()("loginDialog.login_with_extension")), n = A(() => l() ? r()("loginDialog.extension_description") : r()("loginDialog.extension_not_found"));
						we(e, {
							icon: "extension",
							get title() {
								return w(t);
							},
							get description() {
								return w(n);
							},
							get showArrow() {
								return l();
							}
						});
					}
				};
				m(i, (e) => {
					u() ? e(a) : e(o, -1);
				}), s(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var v = x(_, 2), y = (e) => {
		var t = ke(), n = C(t, !0);
		T(() => p(n, w(d))), s(e, t);
	};
	m(v, (e) => {
		w(d) && e(y);
	}), a(g), s(e, g), ee(), o();
}
var Ne = o("<div class=\"nosskey-limits-popover svelte-18w448y\"><div> </div> <div> </div> <a class=\"nosskey-site-link svelte-18w448y\" href=\"https://nosskey.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><span> </span> <span class=\"open-icon svg-icon svelte-18w448y\" aria-hidden=\"true\"></span></a></div>"), Pe = o("<span class=\"nosskey-info svelte-18w448y\"><!></span>"), Fe = o("<section class=\"nosskey-login-section svelte-18w448y\"><div class=\"nosskey-card-row svelte-18w448y\"><!> <!></div> <!> <!></section>"), $ = {
	hash: "svelte-18w448y",
	code: ".nosskey-login-section.svelte-18w448y {display:flex;flex-direction:column;align-items:stretch;width:100%;gap:6px;}\n\n    /* The info button sits over the card's right edge, outside the button. */.nosskey-card-row.svelte-18w448y {position:relative;display:flex;}.nosskey-info.svelte-18w448y {position:absolute;inset-block:0;inset-inline-end:6px;display:flex;align-items:center;}\n\n    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button {padding-inline-end:52px;}.nosskey-login-section .nosskey-cancel-button {align-self:center;min-width:120px;}.nosskey-limits-popover.svelte-18w448y {display:flex;flex-direction:column;gap:6px;max-width:min(320px, calc(100vw - 48px));}.nosskey-site-link.svelte-18w448y {display:inline-flex;align-items:center;align-self:flex-start;gap:4px;min-height:40px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px;}.open-icon.svelte-18w448y {--icon-size: 18px;background-color:currentColor;mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nosskey-login-button.loading {cursor:not-allowed;}"
};
function Ie(e, n) {
	t(n, !0), c(e, $);
	let r = () => ie(F, "$_", o), [o, l] = ne(), u = O(n, "nosskeyBusy", 3, !1), d = O(n, "disabled", 3, !1);
	var f = Fe(), g = D(f), _ = D(g);
	{
		let e = A(() => u() ? "loading" : "");
		z(_, {
			shape: "square",
			get className() {
				return `nosskey-login-button login-method-card u-control ${w(e) ?? ""}`;
			},
			onClick: () => void n.onNosskeyLogin?.(),
			get disabled() {
				return d();
			},
			children: (e, t) => {
				var n = re(), i = E(n), a = (e) => {
					{
						let t = A(() => r()("nosskey.preparing"));
						W(e, {
							get text() {
								return w(t);
							},
							showLoader: !0
						});
					}
				}, o = (e) => {
					{
						let t = A(() => r()("nosskey.login")), n = A(() => r()("nosskey.login_hint"));
						we(e, {
							icon: "passkey",
							get title() {
								return w(t);
							},
							get description() {
								return w(n);
							},
							showArrow: !1
						});
					}
				};
				m(i, (e) => {
					u() ? e(a) : e(o, -1);
				}), s(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var v = x(_, 2), y = (e) => {
		var t = Pe(), n = D(t);
		{
			let e = A(() => r()("nosskey.limits_title"));
			X(n, {
				side: "top",
				sideOffset: 8,
				get ariaLabel() {
					return w(e);
				},
				children: (e, t) => {
					var n = Ne(), o = D(n), c = C(o, !0), l = x(o, 2), u = C(l, !0), d = x(l, 2), f = D(d), m = C(f, !0);
					i(2), a(d), a(n), T((e, t, n) => {
						p(c, e), p(u, t), p(m, n);
					}, [
						() => r()("nosskey.limit_relay_auth"),
						() => r()("nosskey.limit_approvals"),
						() => r()("nosskey.open_site")
					]), s(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		a(t), s(e, t);
	};
	m(v, (e) => {
		u() || e(y);
	}), a(g);
	var b = x(g, 2), S = (e) => {
		z(e, {
			variant: "secondary",
			shape: "square",
			className: "nosskey-cancel-button",
			get onClick() {
				return n.onCancelNosskeyLogin;
			},
			children: (e, t) => {
				i();
				var n = h();
				T((e) => p(n, e), [() => r()("nosskey.cancel")]), s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	m(b, (e) => {
		u() && n.onCancelNosskeyLogin && e(S);
	});
	var te = x(b, 2);
	Y(te, {}), a(f), T((e) => j(f, "aria-label", e), [() => r()("nosskey.badge")]), s(e, f), ee(), l();
}
var Le = o("<!> <!>", 1), Re = o("<div class=\"nostrconnect-qr-shell svelte-7ekbr8\" data-testid=\"nostrconnect-qr-code\"><!></div>"), ze = o("<div class=\"nostrconnect-qr-loading svelte-7ekbr8\"><!></div>"), Be = o("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div>"), Ve = o("<div class=\"nostrconnect-relay-popover svelte-7ekbr8\"><div> </div> <div> </div> <div> </div></div>"), He = o("<div class=\"close-icon svg-icon\" aria-hidden=\"true\"></div>"), Ue = o("<div class=\"nostrconnect-relay-row svelte-7ekbr8\"><input type=\"url\" class=\"nostrconnect-relay-field svelte-7ekbr8\"/> <!></div>"), We = o("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Ge = o("<!> <div class=\"nostrconnect-uri-card svelte-7ekbr8\"><div class=\"nostrconnect-uri svelte-7ekbr8\" data-testid=\"nostrconnect-uri\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" class=\"svelte-7ekbr8\"/> <!></div></div> <div class=\"section-feedback info nostrconnect-status\" role=\"status\"><!></div> <div class=\"nostrconnect-relay-settings svelte-7ekbr8\"><div class=\"nostrconnect-relay-settings-header\"><div class=\"nostrconnect-relay-settings-title-row svelte-7ekbr8\"><span class=\"nostrconnect-relay-settings-title svelte-7ekbr8\"> </span> <!></div></div> <div class=\"nostrconnect-relay-editor-list svelte-7ekbr8\"></div> <div class=\"nostrconnect-relay-editor-actions svelte-7ekbr8\"><!> <!> <!></div></div> <!>", 1), Ke = o("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), qe = o("<form novalidate=\"\"><div class=\"bunker-input-row\"><div class=\"input-shell\"><input type=\"password\" placeholder=\"bunker://...\" class=\"bunker-input u-control\" required=\"\" autocomplete=\"off\"/> <!></div> <!></div> <!></form>"), Je = o("<div> </div>"), Ye = o("<div class=\"remote-signer-section svelte-7ekbr8\"><!> <details class=\"remote-signer-details svelte-7ekbr8\"><summary class=\"svelte-7ekbr8\"> </summary> <!></details></div> <!>", 1), Xe = {
	hash: "svelte-7ekbr8",
	code: ".remote-signer-section.svelte-7ekbr8 {display:flex;flex-direction:column;width:100%;gap:6px;}.remote-signer-panel {display:flex;flex-direction:column;gap:8px;}\n\n    /* Matches the login method cards: same surface and border. */.remote-signer-details.svelte-7ekbr8 {width:100%;box-sizing:border-box;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.remote-signer-details.svelte-7ekbr8 summary:where(.svelte-7ekbr8) {padding:12px 14px;cursor:pointer;font-size:0.95rem;font-weight:600;}.nostrconnect-open-btn.loading {cursor:not-allowed;}.remote-signer-tabs {display:flex;flex-direction:column;padding:0 12px 12px;gap:10px;}.remote-signer-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));}\n\n    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */.ehagaki-app-root .remote-signer-tab {--btn-bg: var(--dialog-bg);background:var(--btn-bg);color:var(--text-light);padding:12px 16px;border:1px solid var(--border-hr);border-bottom:2px solid var(--border-hr);font-size:0.95rem;font-weight:600;cursor:pointer;}.ehagaki-app-root .remote-signer-tab[data-state=\"active\"] {--btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);background:var(--btn-bg);color:var(--text);border-bottom-color:var(--theme);}.nostrconnect-qr-shell.svelte-7ekbr8,\n    .nostrconnect-qr-loading.svelte-7ekbr8 {width:100%;}.nostrconnect-qr-loading.svelte-7ekbr8 {min-height:320px;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-uri-card.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-uri.svelte-7ekbr8 {display:flex;align-items:center;position:relative;height:44px;padding:0 48px 0 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);font-family:monospace;font-size:0.9rem;}.nostrconnect-uri.svelte-7ekbr8 input:where(.svelte-7ekbr8) {width:100%;border:none;background:transparent;font-family:inherit;font-size:inherit;outline:none;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}button.nostrconnect-copy-btn.copy {position:absolute;inset:0 0 0 auto;width:44px;min-width:44px;height:100%;flex:0 0 44px;--btn-bg: transparent;border-inline-start:1px solid var(--border-hr);z-index:1;}button.nostrconnect-copy-btn .copy-icon {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostrconnect-relay-editor-actions.svelte-7ekbr8 {display:flex;flex-wrap:wrap;gap:6px;}.nostrconnect-relay-settings.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;padding:4px 12px 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-relay-editor-actions button.nostrconnect-relay-action {min-height:40px;}.nostrconnect-relay-settings-title-row.svelte-7ekbr8 {display:flex;align-items:center;}.nostrconnect-relay-settings-title.svelte-7ekbr8 {font-weight:600;}.nostrconnect-relay-popover.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-relay-editor-list.svelte-7ekbr8 {display:flex;flex-direction:column;gap:6px;}.nostrconnect-relay-row.svelte-7ekbr8 {display:flex;align-items:stretch;height:40px;.nostrconnect-remove-relay-btn {width:auto;height:auto;--btn-bg: var(--dialog-bg2);border:1px solid var(--border-hr);border-inline-start:none;opacity:1;aspect-ratio:1;.close-icon {--svg: currentColor;width:24px;height:24px;}}}.nostrconnect-relay-field.svelte-7ekbr8 {flex:1;width:auto;height:auto;min-width:0;padding:0 0.75rem;background:var(--dialog-bg2);border:1px solid var(--border-hr);font-family:monospace;font-size:0.95rem;}"
};
function Ze(n, o) {
	t(o, !0), c(n, Xe);
	let l = () => ie(F, "$_", u), [u, b] = ne(), S = O(o, "isLoadingNip46", 3, !1), te = O(o, "isPreparingNip46NostrConnect", 3, !1), ae = O(o, "isWaitingNip46NostrConnect", 3, !1), oe = O(o, "isHandshakeStartedNip46NostrConnect", 3, !1), I = O(o, "nip46NostrConnectUri", 3, null), L = O(o, "nip46NostrConnectErrorMessage", 3, ""), ce = O(o, "initialNostrConnectRelayCandidates", 19, () => []), K = A(() => l()("clearInput") === "clearInput" ? "入力内容を消去" : l()("clearInput")), q = M(""), J = M("qr"), ue = M(null), Y = M(g([""])), Z = M(null), Q = M(""), ye = M(!1), be = M(!1), xe = M(!1), Se, Ce = M(null);
	function Te() {
		Se &&= (clearTimeout(Se), void 0), N(Ce, null), N(be, !1);
	}
	function Ee() {
		Te(), N(xe, !1);
	}
	function De() {
		return ce().length > 0 ? [...ce()] : pe();
	}
	function Oe() {
		Ee(), N(Y, _e(De()), !0), N(J, "qr"), N(ue, null);
	}
	de(() => o.open, () => {
		N(q, ""), N(Q, ""), N(ye, !1), Oe(), queueMicrotask(() => {
			o.open && w(J) === "qr" && at();
		});
	}), k(() => {
		I(), N(ye, !1), Ee();
	}), k(() => {
		if (typeof document > "u") return;
		function e() {
			document.visibilityState !== "visible" && Te();
		}
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e), Ee();
		};
	});
	let ke = A(() => fe(w(Y))), Ae = A(() => w(ke).errorKey === null ? w(ke).relays.join("\n") : null), je = A(() => w(J) === "qr" && w(ke).errorKey ? l()(w(ke).errorKey) : ""), Me = A(te), Ne = A(oe), Pe = A(() => w(Me) || ae()), Fe = A(() => w(Me) || w(ke).errorKey !== null || !w(Ae) || !!I() && w(Ae) === w(ue));
	k(() => {
		w(Ne) && (N(xe, !1), Te());
	}), k(() => {
		o.open, w(J), I(), w(Pe), o.open && w(J) === "qr" && I() && w(Pe) || Ee();
	});
	function $(e) {
		N(q, e.currentTarget.value, !0), N(Q, ""), w(Z) && w(Z).setCustomValidity("");
	}
	function Ie() {
		w(q) && (N(q, ""), N(Q, ""), w(Z)?.setCustomValidity(""), w(Z)?.focus({ preventScroll: !0 }));
	}
	function Ze(e) {
		switch (e) {
			case "Invalid bunker URL": return l()("loginDialog.bunker_invalid");
			case "nip46_connection_failed": return l()("loginDialog.bunker_connection_failed");
			default: return e;
		}
	}
	function Qe(e) {
		let t = ge(e);
		return t.kind === "key" ? l()(t.key) : t.kind === "hidden" ? "" : t.message;
	}
	async function $e() {
		if (Ee(), N(Q, ""), w(Z)) {
			let e = w(Z).value.trim();
			if (N(q, e, !0), w(Z).validity.valueMissing) {
				N(Q, l()("loginDialog.bunker_url_required"), !0), w(Z).setCustomValidity(w(Q)), w(Z).reportValidity();
				return;
			}
			if (!se.test(e)) {
				N(Q, l()("loginDialog.bunker_invalid"), !0), w(Z).setCustomValidity(w(Q)), w(Z).reportValidity();
				return;
			}
			w(Z).setCustomValidity("");
		}
		let e = w(q).trim(), t = await o.onNip46Login?.(e);
		if (t && w(Z)) {
			let e = Ze(t);
			N(Q, e, !0), w(Z).setCustomValidity(e), w(Z).reportValidity();
		} else N(Q, "");
	}
	function et(e) {
		w(J) !== e && (N(J, e, !0), Ee(), N(ue, null));
	}
	function tt(e, t) {
		let n = [...w(Y)];
		n[e] = t, N(Y, me(n), !0);
	}
	function nt() {
		N(Y, [...w(Y), ""], !0);
	}
	function rt(e) {
		N(Y, me(w(Y).filter((t, n) => n !== e)), !0);
	}
	function it() {
		N(Y, _e(pe()), !0);
	}
	async function at() {
		w(J) === "qr" && w(ke).errorKey === null && w(Ae) && (w(Pe) && o.onNostrConnectCancel?.(), N(ue, w(Ae), !0), await o.onNostrConnectStart?.(w(ke).relays));
	}
	function ot() {
		if (!I()) return;
		let e = I();
		Te(), N(Ce, e, !0), N(xe, !0), he(e), Se = setTimeout(() => {
			Se = void 0, typeof document < "u" && document.visibilityState !== "visible" ? Te() : o.open && w(J) === "qr" && (te() || ae()) && !w(Ne) && I() === e && w(Ce) === e ? (N(be, !0), Se = setTimeout(() => {
				N(be, !1), Se = void 0;
			}, 6e3)) : Te();
		}, 1200);
	}
	async function st() {
		if (!I()) return !1;
		let e = await G(I(), "nostrconnect");
		return N(ye, e, !0), e;
	}
	let ct = A(() => L() ? Qe(L()) : ""), lt = A(() => w(J) === "qr" ? w(ct) || w(je) : "");
	var ut = { cleanupNostrConnectDirectOpenState: Ee }, dt = Ye(), ft = E(dt), pt = D(ft);
	{
		let e = A(() => w(Ne) ? l()("loginDialog.nostrconnect_handshake_started") : w(xe) ? l()("loginDialog.nostrconnect_opening_signer") : l()("loginDialog.nostrconnect_open")), t = A(() => w(Me) || !I() || w(xe) || w(Ne)), n = A(() => w(Me) && !I() || w(xe) || w(Ne) ? "loading" : "");
		z(pt, {
			type: "button",
			shape: "square",
			get ariaLabel() {
				return w(e);
			},
			onClick: ot,
			get disabled() {
				return w(t);
			},
			get className() {
				return `nostrconnect-open-btn login-method-card u-control ${w(n) ?? ""}`;
			},
			"data-testid": "nostrconnect-open-button",
			children: (e, t) => {
				var n = re(), r = E(n), i = (e) => {
					{
						let t = A(() => l()("loginDialog.nostrconnect_preparing"));
						W(e, {
							get text() {
								return w(t);
							},
							showLoader: !0
						});
					}
				}, a = (e) => {
					{
						let t = A(() => l()("loginDialog.nostrconnect_handshake_started"));
						W(e, {
							get text() {
								return w(t);
							},
							showLoader: !0
						});
					}
				}, o = (e) => {
					{
						let t = A(() => l()("loginDialog.nostrconnect_opening_signer"));
						W(e, {
							get text() {
								return w(t);
							},
							showLoader: !0
						});
					}
				}, c = (e) => {
					{
						let t = A(() => l()("loginDialog.remote_signer_title")), n = A(() => l()("loginDialog.remote_signer_description"));
						we(e, {
							icon: "remote-signer",
							get title() {
								return w(t);
							},
							get description() {
								return w(n);
							}
						});
					}
				};
				m(r, (e) => {
					w(Me) && !I() ? e(i) : w(Ne) ? e(a, 1) : w(xe) ? e(o, 2) : e(c, -1);
				}), s(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var mt = x(pt, 2), ht = D(mt), gt = C(ht, !0), _t = x(ht, 2);
	r(_t, () => B, (t, n) => {
		n(t, {
			get value() {
				return w(J);
			},
			onValueChange: (e) => et(e),
			class: "remote-signer-tabs",
			children: (t, n) => {
				var o = Le(), c = E(o);
				r(c, () => V, (e, t) => {
					t(e, {
						class: "remote-signer-tab-list",
						children: (e, t) => {
							var n = Le(), a = E(n);
							r(a, () => U, (e, t) => {
								t(e, {
									value: "qr",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-qr-tab",
									children: (e, t) => {
										i();
										var n = h();
										T((e) => p(n, e), [() => l()("loginDialog.nostrconnect_qr_tab")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var o = x(a, 2);
							r(o, () => U, (e, t) => {
								t(e, {
									value: "bunker",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-bunker-tab",
									children: (e, t) => {
										i();
										var n = h();
										T((e) => p(n, e), [() => l()("loginDialog.nostrconnect_bunker_tab")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
							}), s(e, n);
						},
						$$slots: { default: !0 }
					});
				});
				var u = x(c, 2), g = (t) => {
					var n = re(), o = E(n);
					r(o, () => H, (t, n) => {
						n(t, {
							value: "qr",
							class: "remote-signer-panel nostrconnect-panel",
							children: (t, n) => {
								var r = Ge(), o = E(r), c = (e) => {
									var t = Re(), n = D(t);
									{
										let e = A(() => l()("loginDialog.nostrconnect_qr_alt"));
										ve(n, {
											get value() {
												return I();
											},
											get label() {
												return w(e);
											}
										});
									}
									a(t), s(e, t);
								}, u = (e) => {
									var t = ze(), n = D(t);
									W(n, {
										text: !0,
										showLoader: !0
									}), a(t), s(e, t);
								};
								m(o, (e) => {
									I() ? e(c) : w(Me) && e(u, 1);
								});
								var g = x(o, 2), v = D(g), y = D(v);
								_(y);
								var b = x(y, 2);
								{
									let e = A(() => l()("common.copySuccess")), t = A(() => w(Me) || !I()), n = A(() => w(ye) ? l()("loginDialog.nostrconnect_copied") : l()("loginDialog.nostrconnect_copy"));
									z(b, {
										type: "button",
										variant: "copy",
										shape: "square",
										contentLayout: "icon",
										onClick: st,
										get floatingMessage() {
											return w(e);
										},
										get disabled() {
											return w(t);
										},
										className: "nostrconnect-copy-btn",
										get ariaLabel() {
											return w(n);
										},
										"data-testid": "nostrconnect-copy-button",
										children: (e, t) => {
											var n = Be();
											s(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								a(v), a(g);
								var S = x(g, 2), ee = D(S), te = (e) => {
									var t = h();
									T((e) => p(t, e), [() => l()("loginDialog.nostrconnect_preparing")]), s(e, t);
								}, ne = (e) => {
									{
										let t = A(() => l()("loginDialog.nostrconnect_opening_signer"));
										W(e, {
											get text() {
												return w(t);
											},
											showLoader: !0
										});
									}
								}, re = (e) => {
									{
										let t = A(() => l()("loginDialog.nostrconnect_handshake_started"));
										W(e, {
											get text() {
												return w(t);
											},
											showLoader: !0
										});
									}
								}, O = (e) => {
									var t = h();
									T((e) => p(t, e), [() => l()("loginDialog.nostrconnect_waiting")]), s(e, t);
								}, ie = (e) => {
									var t = h();
									T((e) => p(t, e), [() => l()("loginDialog.nostrconnect_idle")]), s(e, t);
								};
								m(ee, (e) => {
									w(Me) ? e(te) : w(xe) ? e(ne, 1) : w(Ne) ? e(re, 2) : ae() ? e(O, 3) : e(ie, -1);
								}), a(S);
								var k = x(S, 2), M = D(k), N = D(M), F = D(N), oe = C(F, !0), L = x(F, 2);
								{
									let e = A(() => l()("loginDialog.nostrconnect_relay_settings_description"));
									X(L, {
										side: "top",
										sideOffset: 8,
										get ariaLabel() {
											return w(e);
										},
										children: (e, t) => {
											var n = Ve(), r = D(n), i = C(r, !0), o = x(r, 2), c = C(o, !0), u = x(o, 2), d = C(u, !0);
											a(n), T((e, t, n) => {
												p(i, e), p(c, t), p(d, n);
											}, [
												() => l()("loginDialog.nostrconnect_relay_hint"),
												() => l()("loginDialog.nostrconnect_relay_update_hint"),
												() => l()("loginDialog.nostrconnect_relay_switch_hint")
											]), s(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								a(N), a(M);
								var se = x(M, 2);
								d(se, 21, () => w(Y), P, (t, n, r) => {
									var i = Ue(), o = D(i);
									_(o);
									var c = x(o, 2);
									{
										let e = A(() => l()("loginDialog.nostrconnect_remove_relay")), t = A(() => w(Y).length === 1 && !w(n).trim());
										z(c, {
											type: "button",
											variant: "close",
											shape: "square",
											className: "nostrconnect-remove-relay-btn",
											get ariaLabel() {
												return w(e);
											},
											onClick: () => rt(r),
											get disabled() {
												return w(t);
											},
											children: (e, t) => {
												var n = He();
												s(e, n);
											},
											$$slots: { default: !0 }
										});
									}
									a(i), T((e) => {
										f(o, w(n)), j(o, "placeholder", e);
									}, [() => l()("loginDialog.nostrconnect_relay_placeholder")]), e("input", o, (e) => tt(r, e.currentTarget.value)), s(t, i);
								}), a(se);
								var ce = x(se, 2), R = D(ce);
								z(R, {
									type: "button",
									variant: "primary",
									className: "nostrconnect-relay-action",
									onClick: at,
									get disabled() {
										return w(Fe);
									},
									"data-testid": "nostrconnect-regenerate",
									children: (e, t) => {
										i();
										var n = h();
										T((e) => p(n, e), [() => l()("loginDialog.nostrconnect_generate")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
								var B = x(R, 2);
								z(B, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: nt,
									children: (e, t) => {
										i();
										var n = h();
										T((e) => p(n, e), [() => l()("loginDialog.nostrconnect_add_relay")]), s(e, n);
									},
									$$slots: { default: !0 }
								});
								var V = x(B, 2);
								z(V, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: it,
									"data-testid": "nostrconnect-reset-relays",
									children: (e, t) => {
										i();
										var n = h();
										T((e) => p(n, e), [() => l()("loginDialog.nostrconnect_reset_relays")]), s(e, n);
									},
									$$slots: { default: !0 }
								}), a(ce), a(k);
								var H = x(k, 2), U = (e) => {
									var t = We(), n = C(t, !0);
									T(() => p(n, w(lt))), s(e, t);
								};
								m(H, (e) => {
									w(lt) && e(U);
								}), T((e) => {
									f(y, I() || ""), j(y, "title", I() || ""), p(oe, e);
								}, [() => l()("loginDialog.nostrconnect_edit_relays")]), s(t, r);
							},
							$$slots: { default: !0 }
						});
					}), s(t, n);
				}, b = (t) => {
					var n = re(), i = E(n);
					r(i, () => H, (t, n) => {
						n(t, {
							value: "bunker",
							class: "remote-signer-panel bunker-panel",
							children: (t, n) => {
								var r = qe(), i = D(r), o = D(i), c = D(o);
								_(c), y(c, (e) => N(Z, e), () => w(Z));
								var u = x(c, 2), d = (e) => {
									z(e, {
										variant: "secondary",
										type: "button",
										className: "clear-input-btn",
										get ariaLabel() {
											return w(K);
										},
										onClick: Ie,
										get onmousedown() {
											return le;
										},
										get ontouchstart() {
											return le;
										},
										get disabled() {
											return S();
										},
										children: (e, t) => {
											var n = Ke();
											s(e, n);
										},
										$$slots: { default: !0 }
									});
								};
								m(u, (e) => {
									w(q).length > 0 && e(d);
								}), a(o);
								var g = x(o, 2);
								{
									let e = A(() => S() ? "loading" : "");
									z(g, {
										variant: "primary",
										shape: "square",
										type: "submit",
										get disabled() {
											return S();
										},
										get className() {
											return `bunker-connect-btn u-control ${w(e) ?? ""}`;
										},
										children: (e, t) => {
											var n = re(), r = E(n), i = (e) => {
												W(e, { showLoader: !0 });
											}, a = (e) => {
												var t = h();
												T((e) => p(t, e), [() => l()("loginDialog.bunker_connect")]), s(e, t);
											};
											m(r, (e) => {
												S() ? e(i) : e(a, -1);
											}), s(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								a(i);
								var b = x(i, 2), ee = (e) => {
									var t = We(), n = C(t, !0);
									T(() => p(n, w(Q))), s(e, t);
								};
								m(b, (e) => {
									w(Q) && e(ee);
								}), a(r), T(() => {
									f(c, w(q)), c.disabled = S();
								}), v("submit", r, (e) => {
									e.preventDefault(), $e();
								}), e("input", c, $), s(t, r);
							},
							$$slots: { default: !0 }
						});
					}), s(t, n);
				};
				m(u, (e) => {
					w(J) === "qr" ? e(g) : e(b, -1);
				}), s(t, o);
			},
			$$slots: { default: !0 }
		});
	}), a(mt), a(ft);
	var vt = x(ft, 2);
	R(vt, {
		get show() {
			return w(be);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = Je(), r = C(n, !0);
			T((e) => p(r, e), [() => l()("loginDialog.nostrconnect_direct_open_hint")]), s(e, n);
		},
		$$slots: { default: !0 }
	}), T((e) => p(gt, e), [() => l()("loginDialog.nostrconnect_input_title")]), s(n, dt);
	var yt = ee(ut);
	return b(), yt;
}
u(["input"]);
var Qe = /^\s*(nsec1|ncryptsec1)/i, $e = o("<span></span>"), et = o("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), tt = o("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>"), nt = o("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <!> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), rt = o("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), it = o("<p class=\"storage-hint svelte-avbusb\"> </p>"), at = o("<fieldset class=\"key-storage svelte-avbusb\"><legend class=\"svelte-avbusb\"> </legend> <!> <!></fieldset>"), ot = o("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPasswordConfirm\" name=\"secretKeyPasswordConfirm\" autocomplete=\"new-password\" required=\"\"/>"), st = o("<div class=\"password-fields svelte-avbusb\"><input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPassword\" name=\"secretKeyPassword\" required=\"\"/> <!> <label class=\"show-password svelte-avbusb\"><input type=\"checkbox\" class=\"svelte-avbusb\"/> </label></div>"), ct = o("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), lt = o("<div><div class=\"secret-heading-row svelte-avbusb\"><!> <div class=\"secret-heading-text svelte-avbusb\"><h3 class=\"svelte-avbusb\"> </h3> <p class=\"secret-heading-hint svelte-avbusb\"> </p></div></div> <form novalidate=\"\"><div class=\"secret-input-row\"><div class=\"input-shell\"><input class=\"secret-input u-control\" required=\"\" minlength=\"63\"/> <!></div></div> <!> <!> <!> <!></form></div>"), ut = {
	hash: "svelte-avbusb",
	code: "\n    /* A panel that matches the login method cards above it. */.secret-key-section.svelte-avbusb,\n    .public-key-section.svelte-avbusb {display:flex;flex-direction:column;width:100%;box-sizing:border-box;gap:12px;padding:12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);text-align:start;}.secret-heading-row.svelte-avbusb {display:flex;gap:12px;align-items:center;width:100%;}.secret-heading-text.svelte-avbusb {display:flex;flex-direction:column;gap:2px;min-width:0;}.secret-heading-row.svelte-avbusb h3:where(.svelte-avbusb) {margin:0;font-size:1.05rem;font-weight:600;line-height:1.3;}.secret-heading-hint.svelte-avbusb {margin:0;color:var(--text-light);font-size:0.85rem;line-height:1.35;overflow-wrap:anywhere;}.public-key-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.key-storage.svelte-avbusb {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 0;padding:0;border:none;text-align:start;}.key-storage.svelte-avbusb legend:where(.svelte-avbusb) {padding:0;margin-bottom:6px;color:var(--text-light);font-size:0.85rem;font-weight:600;}\n\n    /* Each storage choice is a selectable row; the chosen one is highlighted. */.storage-option.svelte-avbusb {display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;box-sizing:border-box;background:var(--dialog-bg);border:1px solid var(--border-hr);cursor:pointer;overflow-wrap:anywhere;transition:border-color 0.15s,\n            background-color 0.15s;&:has(input:where(.svelte-avbusb):checked) {border-color:var(--theme);background:color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);}input:where(.svelte-avbusb) {flex:none;margin:0;accent-color:var(--theme);}}.key-storage.svelte-avbusb:disabled .storage-option:where(.svelte-avbusb) {cursor:default;opacity:0.6;}.show-password.svelte-avbusb {display:flex;align-items:center;gap:6px;overflow-wrap:anywhere;input:where(.svelte-avbusb) {accent-color:var(--theme);}}.storage-hint.svelte-avbusb {margin:2px 0 0;color:var(--text-light);font-size:0.85rem;}.password-fields.svelte-avbusb {display:flex;flex-direction:column;gap:8px;width:100%;}.password-input.svelte-avbusb {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.secret-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function dt(r, i) {
	t(i, !0), c(r, ut);
	let o = () => ie(F, "$_", u), [u, d] = ne(), f = [], g = [], P = O(i, "secretKey", 15), L = O(i, "isSavingSecretKey", 15, !1), se = O(i, "passkeyStorageAvailable", 3, !1), R = M(null), B = M(null), V = M(null), H = M(""), U = M("plain"), G = M("encrypted"), K = M(""), q = M(""), Y = M(!1), X = A(() => i.publicKeyOnly ? null : oe(P()) ? "ncryptsec" : /^\s*nsec1/i.test(P()) ? "nsec" : null), Z = A(() => w(X) === "ncryptsec" || w(X) === "nsec" && w(U) === "encrypted"), fe = A(() => w(X) === "nsec" && w(U) === "encrypted"), pe = A(() => w(X) === "nsec" && w(U) === "passkey" ? o()("loginDialog.storage_passkey_hint") : w(X) === "nsec" && w(U) === "encrypted" || w(X) === "ncryptsec" && w(G) === "encrypted" ? o()("loginDialog.storage_encrypted_hint") : w(X) === "nsec" && w(U) === "none" || w(X) === "ncryptsec" && w(G) === "none" ? o()("loginDialog.storage_none_hint") : ""), me = A(() => o()("clearInput") === "clearInput" ? "入力内容を消去" : o()("clearInput"));
	de(() => i.open, () => {
		N(H, ""), he(), N(U, "plain"), N(G, "encrypted"), N(Y, !1);
	});
	function he() {
		N(K, ""), N(q, "");
	}
	function ge() {
		return w(B)?.setCustomValidity(""), w(V)?.setCustomValidity(""), !w(Z) || !w(B) ? !0 : w(K) ? w(fe) ? ce(w(K)) ? w(V) && w(K) !== w(q) ? (w(V).setCustomValidity(o()("loginDialog.password_mismatch")), w(V).reportValidity(), !1) : !0 : (w(B).setCustomValidity(o()("loginDialog.password_too_short", { values: { min: 8 } })), w(B).reportValidity(), !1) : !0 : (w(B).setCustomValidity(o()("loginDialog.password_required")), w(B).reportValidity(), !1);
	}
	k(() => {
		P() !== void 0 && w(R) && !P() && w(R).setCustomValidity("");
	});
	function _e() {
		P() && (P(""), he(), N(H, ""), w(R)?.setCustomValidity(""), w(R)?.focus({ preventScroll: !0 }));
	}
	let ve = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed",
		"passkey_unsupported"
	]), ye = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]);
	function be(e) {
		let { code: t, detail: n } = ue(e);
		return J(xe(t), n);
	}
	function xe(e) {
		return e === "invalid_public_key" || e === "public_key_account_already_registered" || ye.has(e) ? o()(`loginDialog.${e}`) : ve.has(e) ? o()(`passkeyCreate.${e}`) : e === "password_too_short" ? o()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "invalid_secret" ? o()("loginDialog.invalid_secret") : o()("loginDialog.secret_login_failed");
	}
	async function Se() {
		if (!L()) {
			if (i.onBeforeSubmit?.(), N(H, ""), i.publicKeyOnly) {
				if (!w(R) || !ae(w(R).value)) {
					Qe.test(w(R)?.value ?? "") && P(""), N(H, o()("loginDialog.public_key_only"), !0);
					return;
				}
			} else if (w(R) && !ae(w(R).value)) {
				let e = w(R).validity, t = w(R).value ?? "";
				if (e.valueMissing) {
					w(R).setCustomValidity(o()("loginDialog.secret_key_required")), w(R).reportValidity();
					return;
				}
				if (oe(t)) {
					if (!I(t)) {
						w(R).setCustomValidity(o()("loginDialog.invalid_ncryptsec")), w(R).reportValidity();
						return;
					}
					if (w(R).setCustomValidity(""), !ge()) return;
					await Ce({
						storage: w(G),
						password: w(K)
					});
					return;
				}
				if (!t.startsWith("nsec1")) {
					w(R).setCustomValidity(o()("loginDialog.secret_must_start_nsec1")), w(R).reportValidity();
					return;
				}
				if (t.length !== 63) {
					t.length < 63 ? w(R).setCustomValidity(o()("loginDialog.secret_too_short")) : w(R).setCustomValidity(o()("loginDialog.secret_too_long")), w(R).reportValidity();
					return;
				}
				if (!i.isValid) {
					w(R).setCustomValidity(o()("loginDialog.invalid_secret")), w(R).reportValidity();
					return;
				}
				if (w(R).setCustomValidity(""), !ge()) return;
				await Ce({
					storage: w(U),
					password: w(U) === "encrypted" ? w(K) : void 0
				});
				return;
			}
			await Ce({});
		}
	}
	async function Ce(e) {
		L(!0);
		try {
			let t = await i.onSave?.(e);
			t ? N(H, be(t), !0) : he();
		} catch {
			N(H, o()("loginDialog.secret_login_failed"), !0);
		} finally {
			L(!1);
		}
	}
	function we(e) {
		i.onBeforeSubmit?.(), e.preventDefault(), Se();
	}
	var Te = lt(), Ee = D(Te), De = D(Ee);
	Q(De, {
		children: (e, t) => {
			var r = $e();
			T(() => n(r, 1, l(i.publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"), "svelte-avbusb")), s(e, r);
		},
		$$slots: { default: !0 }
	});
	var Oe = x(De, 2), ke = D(Oe), Ae = C(ke, !0), je = x(ke, 2), Me = C(je, !0);
	a(Oe), a(Ee);
	var Ne = x(Ee, 2), Pe = D(Ne), Fe = D(Pe), $ = D(Fe);
	_($), y($, (e) => N(R, e), () => w(R));
	var Ie = x($, 2), Le = (e) => {
		z(e, {
			variant: "secondary",
			type: "button",
			className: "clear-input-btn",
			get ariaLabel() {
				return w(me);
			},
			onClick: _e,
			get onmousedown() {
				return le;
			},
			get ontouchstart() {
				return le;
			},
			children: (e, t) => {
				var n = et();
				s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	m(Ie, (e) => {
		P().length > 0 && e(Le);
	}), a(Fe), a(Pe);
	var Re = x(Pe, 2), ze = (e) => {
		var t = at(), n = D(t), r = C(n, !0), i = x(n, 2), c = (e) => {
			var t = nt(), n = E(t), r = D(n);
			_(r), r.value = r.__value = "plain";
			var i = x(r);
			a(n);
			var c = x(n, 2), l = D(c);
			_(l), l.value = l.__value = "encrypted";
			var u = x(l);
			a(c);
			var d = x(c, 2), h = (e) => {
				var t = tt(), n = D(t);
				_(n), n.value = n.__value = "passkey";
				var r = x(n);
				a(t), T((e) => p(r, ` ${e ?? ""}`), [() => o()("loginDialog.storage_passkey")]), S(f, [], n, () => w(U), (e) => N(U, e)), s(e, t);
			};
			m(d, (e) => {
				se() && e(h);
			});
			var g = x(d, 2), v = D(g);
			_(v), v.value = v.__value = "none";
			var y = x(v);
			a(g), T((e, t, n) => {
				p(i, ` ${e ?? ""}`), p(u, ` ${t ?? ""}`), p(y, ` ${n ?? ""}`);
			}, [
				() => o()("loginDialog.storage_plain"),
				() => o()("loginDialog.storage_encrypted"),
				() => o()("loginDialog.storage_none")
			]), S(f, [], r, () => w(U), (e) => N(U, e)), S(f, [], l, () => w(U), (e) => N(U, e)), S(f, [], v, () => w(U), (e) => N(U, e)), s(e, t);
		}, l = (e) => {
			var t = rt(), n = E(t), r = D(n);
			_(r), r.value = r.__value = "encrypted";
			var i = x(r);
			a(n);
			var c = x(n, 2), l = D(c);
			_(l), l.value = l.__value = "none";
			var u = x(l);
			a(c), T((e, t) => {
				p(i, ` ${e ?? ""}`), p(u, ` ${t ?? ""}`);
			}, [() => o()("loginDialog.storage_keep_encrypted"), () => o()("loginDialog.storage_none")]), S(g, [], r, () => w(G), (e) => N(G, e)), S(g, [], l, () => w(G), (e) => N(G, e)), s(e, t);
		};
		m(i, (e) => {
			w(X) === "nsec" ? e(c) : e(l, -1);
		});
		var u = x(i, 2), d = (e) => {
			var t = it(), n = C(t, !0);
			T(() => p(n, w(pe))), s(e, t);
		};
		m(u, (e) => {
			w(pe) && e(d);
		}), a(t), T((e) => {
			t.disabled = L(), p(r, e);
		}, [() => o()("loginDialog.storage_label")]), s(e, t);
	};
	m(Re, (e) => {
		w(X) && e(ze);
	});
	var Be = x(Re, 2), Ve = (t) => {
		var n = st(), r = D(n);
		_(r), y(r, (e) => N(B, e), () => w(B));
		var i = x(r, 2), c = (t) => {
			var n = ot();
			_(n), y(n, (e) => N(V, e), () => w(V)), T((e, t) => {
				j(n, "type", w(Y) ? "text" : "password"), j(n, "placeholder", e), j(n, "aria-label", t), n.disabled = L();
			}, [() => o()("loginDialog.password_confirm"), () => o()("loginDialog.password_confirm")]), e("input", n, () => w(V)?.setCustomValidity("")), b(n, () => w(q), (e) => N(q, e)), s(t, n);
		};
		m(i, (e) => {
			w(fe) && e(c);
		});
		var l = x(i, 2), u = D(l);
		_(u);
		var d = x(u);
		a(l), a(n), T((e, t, n) => {
			j(r, "type", w(Y) ? "text" : "password"), j(r, "autocomplete", w(fe) ? "new-password" : "current-password"), j(r, "placeholder", e), j(r, "aria-label", t), r.disabled = L(), p(d, ` ${n ?? ""}`);
		}, [
			() => o()("loginDialog.password"),
			() => o()("loginDialog.password"),
			() => o()("loginDialog.show_password")
		]), e("input", r, () => w(B)?.setCustomValidity("")), b(r, () => w(K), (e) => N(K, e)), te(u, () => w(Y), (e) => N(Y, e)), s(t, n);
	};
	m(Be, (e) => {
		w(Z) && e(Ve);
	});
	var He = x(Be, 2), Ue = (e) => {
		var t = ct(), n = C(t, !0);
		T(() => p(n, w(H))), s(e, t);
	};
	m(He, (e) => {
		w(H) && e(Ue);
	});
	var We = x(He, 2);
	{
		let e = A(() => L() ? "loading" : "");
		z(We, {
			variant: "primary",
			shape: "square",
			type: "submit",
			get disabled() {
				return L();
			},
			get className() {
				return `save-btn u-control ${w(e) ?? ""}`;
			},
			children: (e, t) => {
				var n = re(), r = E(n), i = (e) => {
					W(e, { showLoader: !0 });
				}, a = (e) => {
					var t = h();
					T((e) => p(t, e), [() => o()("loginDialog.submit_login")]), s(e, t);
				};
				m(r, (e) => {
					L() ? e(i) : e(a, -1);
				}), s(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	a(Ne), a(Te), T((e, t, r) => {
		n(Te, 1, l(i.publicKeyOnly ? "public-key-section" : "secret-key-section"), "svelte-avbusb"), p(Ae, e), p(Me, t), j($, "type", i.publicKeyOnly ? "text" : "password"), j($, "placeholder", i.publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."), j($, "id", i.publicKeyOnly ? "publicKeyLogin" : "secretKey"), j($, "name", i.publicKeyOnly ? "publicKeyLogin" : "secretKey"), j($, "autocomplete", i.publicKeyOnly ? "off" : "current-password"), j($, "spellcheck", !i.publicKeyOnly && void 0), j($, "title", r);
	}, [
		() => i.publicKeyOnly ? o()("loginDialog.input_public_key") : o()("loginDialog.login_with_secret"),
		() => i.publicKeyOnly ? o()("loginDialog.hint_input_public_key") : o()("loginDialog.hint_input_secret"),
		() => i.publicKeyOnly ? o()("loginDialog.hint_input_public_key") : o()("loginDialog.hint_input_secret")
	]), v("submit", Ne, we), e("input", $, () => {
		N(H, ""), w(R)?.setCustomValidity(""), i.publicKeyOnly && Qe.test(w(R)?.value ?? "") && (P(""), w(R) && (w(R).value = ""), N(H, o()("loginDialog.public_key_only"), !0));
	}), b($, P), s(r, Te), ee(), d();
}
u(["input"]);
var ft = o("<div><span style=\"word-break:break-all\"> </span></div>"), pt = o("<div class=\"toast npub-toast svelte-1vy8d2x\"><!> <!></div>"), mt = o("<div class=\"divider svelte-1vy8d2x\"><span class=\"svelte-1vy8d2x\"> </span></div> <!>", 1), ht = o("<!> <div class=\"login-body login-page svelte-1vy8d2x\"><p class=\"login-page-hint svelte-1vy8d2x\"> </p> <div><div class=\"login-method-list svelte-1vy8d2x\"><fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!> <!></fieldset> <!> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div></div>", 1), gt = o("<!> <!>", 1), _t = {
	hash: "svelte-1vy8d2x",
	code: ".existing-login-methods.svelte-1vy8d2x {display:contents;}.login-method-list.svelte-1vy8d2x {display:flex;flex-direction:column;gap:10px;width:100%;}\n\n    /* Each login method is a card: icon tile, name and description, arrow. */.ehagaki-app-root .login-dialog button.login-method-card {--btn-bg: var(--dialog-bg2);justify-content:flex-start;gap:12px;min-height:68px;padding:10px 12px;border:1px solid var(--border-hr);color:var(--text);text-align:start;transition:border-color 0.15s,\n            background-color 0.15s;}\n\n    @media (hover: hover) and (pointer: fine) {.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n    }.ehagaki-app-root .login-dialog button.login-method-card:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}\n\n    /* A method that cannot be used here is shown small and gray. */.ehagaki-app-root .login-dialog button.login-method-card.unavailable {--btn-bg: transparent;min-height:56px;border-style:dashed;opacity:1;}.login-dialog button.login-method-card.unavailable .icon-tile {background:var(--dialog-bg2);}.login-dialog button.login-method-card.unavailable .method-icon {--svg: var(--text-light);}.login-dialog button.login-method-card.unavailable .btn-text {color:var(--text-light);font-size:0.95rem;}.login-dialog form {width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;}\n\n    /* トースト用スタイル */.toast.svelte-1vy8d2x {position:fixed;top:0px;left:50%;translate:-50% 0;display:flex;width:100%;max-width:500px;background:var(--dialog-bg);color:var(--text);border-radius:0 0 6px 6px;z-index:101;font-family:monospace;font-size:1rem;line-height:1.2;word-break:break-all;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 14px 14px;margin-bottom:8px;}\n    @keyframes svelte-1vy8d2x-toast-fadein {\n        from {\n            opacity: 0;\n            translate: -50% -10px;\n        }\n        to {\n            opacity: 0.98;\n            translate: -50% 0;\n        }\n    }\n\n    /* Shared by the login method sections in ./login/. */.login-dialog .parent-client-feedback,\n    .login-dialog .section-feedback {font-size:0.95rem;text-align:center;}.login-dialog .parent-client-feedback.info,\n    .login-dialog .section-feedback.info {color:var(--text-light);}.login-dialog .parent-client-feedback.error,\n    .login-dialog .section-feedback.error {background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));}.login-dialog .secret-input-row,\n    .login-dialog .bunker-input-row {display:flex;gap:6px;width:100%;flex:none;}.login-dialog .input-shell {position:relative;display:flex;align-items:center;flex:1;min-width:0;}.login-dialog .secret-input,\n    .login-dialog .bunker-input {font-family:monospace;font-size:1rem;padding:0.6rem 3.25rem 0.6rem 0.6rem;background-color:var(--btn-bg);border:none;flex:1;min-width:0;}.ehagaki-app-root button.clear-input-btn {position:absolute;inset:50% auto 50% auto;right:2px;transform:translateY(-50%);width:46px;min-width:46px;height:46px;min-height:46px;padding:0;display:inline-flex;align-items:center;justify-content:center;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);flex:0 0 auto;z-index:1;}.ehagaki-app-root button.clear-input-btn:hover:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:active:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:focus-visible,\n    .ehagaki-app-root button.clear-input-btn:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.clear-input-btn:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.login-dialog .clear-input-icon {width:24px;height:24px;mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 600px) {.login-dialog .bunker-input-row,\n        .login-dialog .secret-input-row {flex-direction:column;}\n    }.login-body.svelte-1vy8d2x {display:flex;flex-direction:column;width:100%;}\n\n    /* ログインのページ: 余白は自分で持ち、見出し行をパネルの端まで広げる */.login-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.login-page.svelte-1vy8d2x {container-type:inline-size;padding:16px;}.login-page-hint.svelte-1vy8d2x {margin:0 0 16px;color:var(--text-light);font-size:0.9rem;}\n\n    /*\n     * パネルが広いときは、署名アプリなどの方法と鍵の入力を左右に並べ、\n     * 「または」は縦の区切りにする\n     */\n    @container (min-width: 640px) {.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:start;column-gap:20px;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) {flex-direction:column;align-self:stretch;width:auto;margin:0;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::before,\n        .login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::after {width:1px;height:auto;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) span:where(.svelte-1vy8d2x) {padding:10px 0;}\n    }.divider.svelte-1vy8d2x {display:flex;align-items:center;text-align:center;margin:18px 0 14px;width:100%;}.divider.svelte-1vy8d2x::before,\n    .divider.svelte-1vy8d2x::after {content:\"\";flex:1;height:1px;background:var(--border-hr);}.divider.svelte-1vy8d2x span:where(.svelte-1vy8d2x) {color:var(--text-light);padding:0 12px;font-size:0.85rem;}input.u-control, button.u-control {min-height:50px;min-width:60px;width:100%;display:inline-flex;align-items:center;}\n\n    @media (min-width: 601px) {.bunker-connect-btn.u-control {width:120px;}\n    }"
};
function vt(e, r) {
	t(r, !0), c(e, _t);
	let i = () => ie(F, "$_", o), [o, l] = ne(), u = O(r, "show", 15, !1), d = O(r, "secretKey", 15), f = O(r, "nosskeyBusy", 3, !1), h = O(r, "isParentClientAvailable", 3, !1), g = O(r, "isLoadingParentClient", 3, !1), _ = O(r, "isNip07ExtensionAvailable", 3, !1), v = O(r, "isLoadingNip07", 3, !1), b = O(r, "isLoadingNip46", 3, !1), S = O(r, "isPreparingNip46NostrConnect", 3, !1), te = O(r, "isWaitingNip46NostrConnect", 3, !1), re = O(r, "isHandshakeStartedNip46NostrConnect", 3, !1), j = O(r, "nip46NostrConnectUri", 3, null), P = O(r, "nip46NostrConnectErrorMessage", 3, ""), ae = O(r, "initialNostrConnectRelayCandidates", 19, () => []), oe = O(r, "isAddAccountMode", 3, !1), I = O(r, "onBack", 3, void 0), se = O(r, "localNsecAuthEnabled", 3, !0), ce = O(r, "publicKeyAuthEnabled", 3, !0), R = O(r, "passkeyStorageAvailable", 3, !1), z = A(() => !se() && ce());
	function B() {
		return !f() && (u(!1), r.onClose?.(), !0);
	}
	function V() {
		return !u() || B();
	}
	q(() => u(), B, !0);
	let H = new L(), U = A(() => H.isValid), W = A(() => H.npub), G = A(() => H.nprofile), le = M(!1), J = M(void 0);
	function ue() {
		w(J)?.cleanupNostrConnectDirectOpenState();
	}
	de(() => u(), () => {
		d("");
	}), k(() => {
		d() !== void 0 && H.setNsec(w(z) && Qe.test(d()) ? "" : d());
	});
	var Y = { requestClose: V }, X = gt(), Q = E(X), fe = (e) => {
		var t = pt(), n = D(t), r = (e) => {
			var t = ft(), n = D(t), r = C(n, !0);
			a(t), T(() => p(r, w(W))), s(e, t);
		};
		m(n, (e) => {
			w(W) && e(r);
		});
		var i = x(n, 2), o = (e) => {
			var t = ft(), n = D(t), r = C(n, !0);
			a(t), T(() => p(r, w(G))), s(e, t);
		};
		m(i, (e) => {
			w(G) && e(o);
		}), a(t), s(e, t);
	};
	m(Q, (e) => {
		(w(W) || w(G)) && e(fe);
	});
	var pe = x(Q, 2);
	{
		let e = A(() => oe() ? i()("loginDialog.add_account_title") : se() ? i()("loginDialog.input_secret") : i()("app.login")), t = A(() => oe() ? i()("loginDialog.add_account_hint") : se() ? i()("loginDialog.hint_input_secret") : i()("loginDialog.login_methods_hint"));
		K(pe, {
			onOpenChange: (e) => !e && B(),
			onInteractOutside: (e) => {
				f() && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				f() && e.preventDefault();
			},
			get title() {
				return w(e);
			},
			get description() {
				return w(t);
			},
			contentClass: "login-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return u();
			},
			set open(e) {
				u(e);
			},
			children: (e, t) => {
				var o = ht(), c = E(o), l = (e) => {
					{
						let t = A(() => i()("loginDialog.add_account_title")), n = A(() => i()("loginDialog.back_to_profile"));
						Z(e, {
							get title() {
								return w(t);
							},
							get onBack() {
								return I();
							},
							get backLabel() {
								return w(n);
							}
						});
					}
				}, ee = (e) => {
					{
						let t = A(() => i()("app.login"));
						Z(e, { get title() {
							return w(t);
						} });
					}
				};
				m(c, (e) => {
					oe() ? e(l) : e(ee, -1);
				});
				var ne = x(c, 2), O = D(ne), ie = C(O, !0), k = x(O, 2);
				let M;
				var F = D(k), L = D(F), B = D(L), V = (e) => {
					Oe(e, {
						get open() {
							return u();
						},
						get isLoadingParentClient() {
							return g();
						},
						get onParentClientLogin() {
							return r.onParentClientLogin;
						},
						onBeforeLogin: ue
					});
				};
				m(B, (e) => {
					h() && e(V);
				}), Me(x(B, 2), {
					get open() {
						return u();
					},
					get isNip07Available() {
						return _();
					},
					get isLoadingNip07() {
						return v();
					},
					get onNip07Login() {
						return r.onNip07Login;
					},
					onBeforeLogin: ue
				}), a(L);
				var H = x(L, 2), W = (e) => {
					{
						let t = A(() => f() || v() || b() || w(le));
						Ie(e, {
							get nosskeyBusy() {
								return f();
							},
							get disabled() {
								return w(t);
							},
							get onNosskeyLogin() {
								return r.onNosskeyLogin;
							},
							get onCancelNosskeyLogin() {
								return r.onCancelNosskeyLogin;
							}
						});
					}
				};
				m(H, (e) => {
					r.onNosskeyLogin && e(W);
				});
				var G = x(H, 2), K = D(G);
				y(Ze(K, {
					get open() {
						return u();
					},
					get onNip46Login() {
						return r.onNip46Login;
					},
					get onNostrConnectStart() {
						return r.onNostrConnectStart;
					},
					get onNostrConnectCancel() {
						return r.onNostrConnectCancel;
					},
					get isLoadingNip46() {
						return b();
					},
					get isPreparingNip46NostrConnect() {
						return S();
					},
					get isWaitingNip46NostrConnect() {
						return te();
					},
					get isHandshakeStartedNip46NostrConnect() {
						return re();
					},
					get nip46NostrConnectUri() {
						return j();
					},
					get nip46NostrConnectErrorMessage() {
						return P();
					},
					get initialNostrConnectRelayCandidates() {
						return ae();
					}
				}), (e) => N(J, e, !0), () => w(J)), a(G), a(F);
				var q = x(F, 2), Y = D(q), X = (e) => {
					var t = mt(), n = E(t), o = D(n), c = C(o, !0);
					a(n), dt(x(n, 2), {
						get open() {
							return u();
						},
						get isValid() {
							return w(U);
						},
						get publicKeyOnly() {
							return w(z);
						},
						get onSave() {
							return r.onSave;
						},
						onBeforeSubmit: ue,
						get passkeyStorageAvailable() {
							return R();
						},
						get secretKey() {
							return d();
						},
						set secretKey(e) {
							d(e);
						},
						get isSavingSecretKey() {
							return w(le);
						},
						set isSavingSecretKey(e) {
							N(le, e, !0);
						}
					}), T((e) => p(c, e), [() => i()("common.or")]), s(e, t);
				};
				m(Y, (e) => {
					(se() || ce()) && e(X);
				}), a(q), a(k), a(ne), T((e) => {
					p(ie, e), M = n(k, 1, "login-columns svelte-1vy8d2x", null, M, { "has-key-section": se() || ce() }), L.disabled = f(), G.disabled = f(), q.disabled = f();
				}, [() => oe() ? i()("loginDialog.add_account_hint") : i()("loginDialog.login_methods_hint")]), s(e, o);
			},
			$$slots: { default: !0 }
		});
	}
	s(e, X);
	var me = ee(Y);
	return l(), me;
}
export { vt as default };

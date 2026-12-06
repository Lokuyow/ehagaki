import { $ as e, Ct as t, D as n, Dt as r, F as i, J as a, K as o, L as s, M as c, Nt as l, O as u, Ot as d, Pt as f, Q as p, R as m, S as h, U as g, V as _, Z as v, a as y, b, bt as x, et as ee, f as te, ft as S, g as ne, gt as C, h as w, ht as T, it as E, lt as D, m as re, mt as O, o as k, pt as A, q as j, r as M, s as N, ut as ie, vt as P, x as F, z as ae } from "./index-client-CqCiFHFs.js";
import { Y as I } from "./create-id-Cd4xXLEB.js";
import { a as L } from "./nostrUtils-DRxQpqWo.js";
import { c as oe, d as R, i as z, t as B, u as V } from "./nip46Service-Yj2i6Tfj.js";
import { n as H, t as U } from "./Button-CTMIHhRx.js";
import { t as W } from "./dialog-close-BcYDUwIe.js";
import { i as G, n as K, r as q, t as se } from "./tabs-trigger-DJteq3JU.js";
import { t as J } from "./LoadingPlaceholder-DxIhzhWq.js";
import { a as ce } from "./clipboardUtils-CSBfZyZo.js";
import { i as le } from "./keyboardFocusUtils-sbEpyz33.js";
import { dt as Y, it as X, lt as Z, rt as Q } from "./App-DLNzR2tf.js";
import { t as ue } from "./DialogWrapper-BkM7GJRd.js";
import { t as de } from "./InfoPopoverButton-ABQlT_jE.js";
import { n as fe, t as pe } from "./useOnDialogOpen.svelte-Dp5dLzn_.js";
import { c as me, i as he, n as ge, o as _e, r as ve, s as ye, t as be } from "./nip46ConnectUiUtils-BZj-6JoX.js";
var xe = a("<span></span>"), Se = a("<span class=\"method-description svelte-17x9ce7\"> </span>"), Ce = a("<span class=\"method-arrow svg-icon svelte-17x9ce7\" aria-hidden=\"true\"></span>"), we = a("<!> <span class=\"method-text svelte-17x9ce7\"><span class=\"btn-text svelte-17x9ce7\"> </span> <!></span> <!>", 1), Te = {
	hash: "svelte-17x9ce7",
	code: ".method-icon.extension.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-657874656e73696f6e5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.passkey.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.remote-signer.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-736869656c645f6c6f636b65645f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.parent-client.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.method-text.svelte-17x9ce7 {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.method-text.svelte-17x9ce7 .btn-text:where(.svelte-17x9ce7) {color:var(--text);font-size:1.05rem;font-weight:600;line-height:1.3;overflow-wrap:anywhere;}.method-description.svelte-17x9ce7 {color:var(--text-light);font-size:0.85rem;font-weight:400;line-height:1.35;overflow-wrap:anywhere;}.method-arrow.svelte-17x9ce7 {flex:0 0 auto;--svg: var(--text-light);--icon-size: 24px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function Ee(e, t) {
	c(e, Te);
	let r = M(t, "showArrow", 3, !0);
	var i = we(), a = A(i);
	fe(a, {
		children: (e, r) => {
			var i = xe();
			D(() => n(i, 1, `method-icon svg-icon ${t.icon ?? ""}`, "svelte-17x9ce7")), o(e, i);
		},
		$$slots: { default: !0 }
	});
	var s = T(a, 2), l = S(s), u = O(l, !0), d = T(l, 2), p = (e) => {
		var n = Se(), r = O(n, !0);
		D(() => g(r, t.description)), o(e, n);
	};
	_(d, (e) => {
		t.description && e(p);
	}), f(s);
	var m = T(s, 2), h = (e) => {
		var t = Ce();
		o(e, t);
	};
	_(m, (e) => {
		r() && e(h);
	}), D(() => g(u, t.title)), o(e, i);
}
var De = a("<div class=\"parent-client-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Oe = a("<div class=\"parent-client-section svelte-1tq6qf5\"><!> <!></div>"), ke = {
	hash: "svelte-1tq6qf5",
	code: ".parent-client-section.svelte-1tq6qf5 {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.parent-client-login-button.loading {cursor:not-allowed;}"
};
function Ae(e, n) {
	d(n, !0), c(e, ke);
	let i = () => N(I, "$_", a), [a, s] = k(), l = M(n, "isLoadingParentClient", 3, !1), u = x("");
	pe(() => n.open, () => {
		P(u, "");
	});
	function p(e) {
		switch (e) {
			case "parent_client_not_available": return i()("loginDialog.parent_client_not_available");
			case "parent_client_timeout": return i()("loginDialog.parent_client_timeout");
			case "parent_client_auth_rejected": return i()("loginDialog.parent_client_auth_rejected");
			case "parent_client_not_logged_in": return i()("loginDialog.parent_client_not_logged_in");
			case "parent_client_disconnected": return i()("loginDialog.parent_client_disconnected");
			case "parent_client_invalid_response": return i()("loginDialog.parent_client_invalid_response");
			case "parent_client_auth_error": return i()("loginDialog.parent_client_auth_error");
			default: return e.startsWith("parent_client_") ? i()("loginDialog.parent_client_auth_error") : e;
		}
	}
	async function m() {
		n.onBeforeLogin?.(), P(u, "");
		let e = await n.onParentClientLogin?.();
		e && P(u, p(e), !0);
	}
	var h = Oe(), v = S(h);
	{
		let e = t(() => l() ? "loading" : "");
		U(v, {
			shape: "square",
			get className() {
				return `parent-client-login-button login-method-card u-control ${E(e) ?? ""}`;
			},
			onClick: m,
			get disabled() {
				return l();
			},
			children: (e, n) => {
				var r = j(), a = A(r), s = (e) => {
					J(e, {
						text: !0,
						showLoader: !0
					});
				}, c = (e) => {
					{
						let n = t(() => i()("loginDialog.login_with_parent_client")), r = t(() => i()("loginDialog.parent_client_hint"));
						Ee(e, {
							icon: "parent-client",
							get title() {
								return E(n);
							},
							get description() {
								return E(r);
							}
						});
					}
				};
				_(a, (e) => {
					l() ? e(s) : e(c, -1);
				}), o(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var y = T(v, 2), b = (e) => {
		var t = De(), n = O(t, !0);
		D(() => g(n, E(u))), o(e, t);
	};
	_(y, (e) => {
		E(u) && e(b);
	}), f(h), o(e, h), r(), s();
}
var je = a("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Me = a("<div class=\"nip07-login-section svelte-7xpvyo\"><!> <!></div>"), Ne = {
	hash: "svelte-7xpvyo",
	code: ".nip07-login-section.svelte-7xpvyo {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.nip07-login-button.loading {cursor:not-allowed;}"
};
function Pe(e, n) {
	d(n, !0), c(e, Ne);
	let i = () => N(I, "$_", a), [a, s] = k(), l = M(n, "isNip07Available", 3, !1), u = M(n, "isLoadingNip07", 3, !1), p = x("");
	pe(() => n.open, () => {
		P(p, "");
	});
	function m(e) {
		switch (e) {
			case "nip07_not_available": return i()("loginDialog.extension_not_found");
			case "nip07_auth_error": return i()("loginDialog.extension_login_failed");
			default: return e.startsWith("nip07_") ? i()("loginDialog.extension_login_failed") : e;
		}
	}
	async function h() {
		n.onBeforeLogin?.(), P(p, "");
		let e = await n.onNip07Login?.();
		e && P(p, m(e), !0);
	}
	var v = Me(), y = S(v);
	{
		let e = t(() => u() ? "loading" : ""), n = t(() => !l() && !u() ? "unavailable" : ""), r = t(() => u() || !l());
		U(y, {
			shape: "square",
			get className() {
				return `nip07-login-button login-method-card u-control ${E(e) ?? ""} ${E(n) ?? ""}`;
			},
			onClick: h,
			get disabled() {
				return E(r);
			},
			children: (e, n) => {
				var r = j(), a = A(r), s = (e) => {
					J(e, {
						text: !0,
						showLoader: !0
					});
				}, c = (e) => {
					{
						let n = t(() => i()("loginDialog.login_with_extension")), r = t(() => l() ? i()("loginDialog.extension_description") : i()("loginDialog.extension_not_found"));
						Ee(e, {
							icon: "extension",
							get title() {
								return E(n);
							},
							get description() {
								return E(r);
							},
							get showArrow() {
								return l();
							}
						});
					}
				};
				_(a, (e) => {
					u() ? e(s) : e(c, -1);
				}), o(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var b = T(y, 2), ee = (e) => {
		var t = je(), n = O(t, !0);
		D(() => g(n, E(p))), o(e, t);
	};
	_(b, (e) => {
		E(p) && e(ee);
	}), f(v), o(e, v), r(), s();
}
var Fe = a("<div class=\"nosskey-limits-popover svelte-18w448y\"><div> </div> <div> </div> <a class=\"nosskey-site-link svelte-18w448y\" href=\"https://nosskey.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><span> </span> <span class=\"open-icon svg-icon svelte-18w448y\" aria-hidden=\"true\"></span></a></div>"), $ = a("<span class=\"nosskey-info svelte-18w448y\"><!></span>"), Ie = a("<section class=\"nosskey-login-section svelte-18w448y\"><div class=\"nosskey-card-row svelte-18w448y\"><!> <!></div> <!> <!></section>"), Le = {
	hash: "svelte-18w448y",
	code: ".nosskey-login-section.svelte-18w448y {display:flex;flex-direction:column;align-items:stretch;width:100%;gap:6px;}\n\n    /* The info button sits over the card's right edge, outside the button. */.nosskey-card-row.svelte-18w448y {position:relative;display:flex;}.nosskey-info.svelte-18w448y {position:absolute;inset-block:0;inset-inline-end:6px;display:flex;align-items:center;}\n\n    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button {padding-inline-end:52px;}.nosskey-login-section .nosskey-cancel-button {align-self:center;min-width:120px;}.nosskey-limits-popover.svelte-18w448y {display:flex;flex-direction:column;gap:6px;max-width:min(320px, calc(100vw - 48px));}.nosskey-site-link.svelte-18w448y {display:inline-flex;align-items:center;align-self:flex-start;gap:4px;min-height:40px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px;}.open-icon.svelte-18w448y {--icon-size: 18px;background-color:currentColor;mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nosskey-login-button.loading {cursor:not-allowed;}"
};
function Re(e, n) {
	d(n, !0), c(e, Le);
	let i = () => N(I, "$_", a), [a, s] = k(), u = M(n, "nosskeyBusy", 3, !1), p = M(n, "disabled", 3, !1);
	var m = Ie(), h = S(m), y = S(h);
	{
		let e = t(() => u() ? "loading" : "");
		U(y, {
			shape: "square",
			get className() {
				return `nosskey-login-button login-method-card u-control ${E(e) ?? ""}`;
			},
			onClick: () => void n.onNosskeyLogin?.(),
			get disabled() {
				return p();
			},
			children: (e, n) => {
				var r = j(), a = A(r), s = (e) => {
					{
						let n = t(() => i()("nosskey.preparing"));
						J(e, {
							get text() {
								return E(n);
							},
							showLoader: !0
						});
					}
				}, c = (e) => {
					{
						let n = t(() => i()("nosskey.login")), r = t(() => i()("nosskey.login_hint"));
						Ee(e, {
							icon: "passkey",
							get title() {
								return E(n);
							},
							get description() {
								return E(r);
							},
							showArrow: !1
						});
					}
				};
				_(a, (e) => {
					u() ? e(s) : e(c, -1);
				}), o(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var b = T(y, 2), x = (e) => {
		var n = $(), r = S(n);
		{
			let e = t(() => i()("nosskey.limits_title"));
			de(r, {
				side: "top",
				sideOffset: 8,
				get ariaLabel() {
					return E(e);
				},
				children: (e, t) => {
					var n = Fe(), r = S(n), a = O(r, !0), s = T(r, 2), c = O(s, !0), u = T(s, 2), d = S(u), p = O(d, !0);
					l(2), f(u), f(n), D((e, t, n) => {
						g(a, e), g(c, t), g(p, n);
					}, [
						() => i()("nosskey.limit_relay_auth"),
						() => i()("nosskey.limit_approvals"),
						() => i()("nosskey.open_site")
					]), o(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		f(n), o(e, n);
	};
	_(b, (e) => {
		u() || e(x);
	}), f(h);
	var ee = T(h, 2), te = (e) => {
		U(e, {
			variant: "secondary",
			shape: "square",
			className: "nosskey-cancel-button",
			get onClick() {
				return n.onCancelNosskeyLogin;
			},
			children: (e, t) => {
				l();
				var n = v();
				D((e) => g(n, e), [() => i()("nosskey.cancel")]), o(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	_(ee, (e) => {
		u() && n.onCancelNosskeyLogin && e(te);
	});
	var ne = T(ee, 2);
	Y(ne, {}), f(m), D((e) => F(m, "aria-label", e), [() => i()("nosskey.badge")]), o(e, m), r(), s();
}
var ze = a("<div class=\"qr-code-svg svelte-1pb586e\" role=\"img\"></div>"), Be = a("<div class=\"qr-code-placeholder svelte-1pb586e\" aria-hidden=\"true\"></div>"), Ve = a("<div class=\"qr-code-frame\"><!></div>"), He = {
	hash: "svelte-1pb586e",
	code: ".qr-code-svg.svelte-1pb586e {display:flex;justify-content:center;align-items:center;width:100%;}.qr-code-svg.svelte-1pb586e svg {display:block;width:min(100%, 288px);height:auto;background:#ffffff;}.qr-code-placeholder.svelte-1pb586e {width:min(100%, 288px);aspect-ratio:1;border-radius:12px;background:color-mix(in srgb, var(--text) 6%, #ffffff);}"
};
function Ue(e, t) {
	d(t, !0), c(e, He);
	let n = x(""), i = 0;
	ie(() => {
		let e = t.value, r = ++i;
		P(n, ""), e && ve(e).then((a) => {
			r === i && t.value === e && P(n, a, !0);
		}).catch(() => {
			r === i && P(n, "");
		});
	});
	var a = Ve(), l = S(a), u = (e) => {
		var r = ze();
		s(r, () => E(n), !0), f(r), D(() => F(r, "aria-label", t.label)), o(e, r);
	}, p = (e) => {
		var t = Be();
		o(e, t);
	};
	_(l, (e) => {
		E(n) ? e(u) : e(p, -1);
	}), f(a), D(() => F(a, "data-qr-value", t.value)), o(e, a), r();
}
var We = a("<!> <!>", 1), Ge = a("<div class=\"nostrconnect-qr-shell svelte-7ekbr8\" data-testid=\"nostrconnect-qr-code\"><!></div>"), Ke = a("<div class=\"nostrconnect-qr-loading svelte-7ekbr8\"><!></div>"), qe = a("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div>"), Je = a("<div class=\"nostrconnect-relay-popover svelte-7ekbr8\"><div> </div> <div> </div> <div> </div></div>"), Ye = a("<div class=\"close-icon svg-icon\" aria-hidden=\"true\"></div>"), Xe = a("<div class=\"nostrconnect-relay-row svelte-7ekbr8\"><input type=\"url\" class=\"nostrconnect-relay-field svelte-7ekbr8\"/> <!></div>"), Ze = a("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Qe = a("<!> <div class=\"nostrconnect-uri-card svelte-7ekbr8\"><div class=\"nostrconnect-uri svelte-7ekbr8\" data-testid=\"nostrconnect-uri\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" class=\"svelte-7ekbr8\"/> <!></div></div> <div class=\"section-feedback info nostrconnect-status\" role=\"status\"><!></div> <div class=\"nostrconnect-relay-settings svelte-7ekbr8\"><div class=\"nostrconnect-relay-settings-header\"><div class=\"nostrconnect-relay-settings-title-row svelte-7ekbr8\"><span class=\"nostrconnect-relay-settings-title svelte-7ekbr8\"> </span> <!></div></div> <div class=\"nostrconnect-relay-editor-list svelte-7ekbr8\"></div> <div class=\"nostrconnect-relay-editor-actions svelte-7ekbr8\"><!> <!> <!></div></div> <!>", 1), $e = a("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), et = a("<form novalidate=\"\"><div class=\"bunker-input-row\"><div class=\"input-shell\"><input type=\"password\" placeholder=\"bunker://...\" class=\"bunker-input u-control\" required=\"\" autocomplete=\"off\"/> <!></div> <!></div> <!></form>"), tt = a("<div> </div>"), nt = a("<div class=\"remote-signer-section svelte-7ekbr8\"><!> <details class=\"remote-signer-details svelte-7ekbr8\"><summary class=\"svelte-7ekbr8\"> </summary> <!></details></div> <!>", 1), rt = {
	hash: "svelte-7ekbr8",
	code: ".remote-signer-section.svelte-7ekbr8 {display:flex;flex-direction:column;width:100%;gap:6px;}.remote-signer-panel {display:flex;flex-direction:column;gap:8px;}\n\n    /* Matches the login method cards: same surface and border. */.remote-signer-details.svelte-7ekbr8 {width:100%;box-sizing:border-box;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.remote-signer-details.svelte-7ekbr8 summary:where(.svelte-7ekbr8) {padding:12px 14px;cursor:pointer;font-size:0.95rem;font-weight:600;}.nostrconnect-open-btn.loading {cursor:not-allowed;}.remote-signer-tabs {display:flex;flex-direction:column;padding:0 12px 12px;gap:10px;}.remote-signer-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));}\n\n    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */.ehagaki-app-root .remote-signer-tab {--btn-bg: var(--dialog-bg);background:var(--btn-bg);color:var(--text-light);padding:12px 16px;border:1px solid var(--border-hr);border-bottom:2px solid var(--border-hr);font-size:0.95rem;font-weight:600;cursor:pointer;}.ehagaki-app-root .remote-signer-tab[data-state=\"active\"] {--btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);background:var(--btn-bg);color:var(--text);border-bottom-color:var(--theme);}.nostrconnect-qr-shell.svelte-7ekbr8,\n    .nostrconnect-qr-loading.svelte-7ekbr8 {width:100%;}.nostrconnect-qr-loading.svelte-7ekbr8 {min-height:320px;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-uri-card.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-uri.svelte-7ekbr8 {display:flex;align-items:center;position:relative;height:44px;padding:0 48px 0 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);font-family:monospace;font-size:0.9rem;}.nostrconnect-uri.svelte-7ekbr8 input:where(.svelte-7ekbr8) {width:100%;border:none;background:transparent;font-family:inherit;font-size:inherit;outline:none;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}button.nostrconnect-copy-btn.copy {position:absolute;inset:0 0 0 auto;width:44px;min-width:44px;height:100%;flex:0 0 44px;--btn-bg: transparent;border-inline-start:1px solid var(--border-hr);z-index:1;}button.nostrconnect-copy-btn .copy-icon {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostrconnect-relay-editor-actions.svelte-7ekbr8 {display:flex;flex-wrap:wrap;gap:6px;}.nostrconnect-relay-settings.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;padding:4px 12px 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-relay-editor-actions button.nostrconnect-relay-action {min-height:40px;}.nostrconnect-relay-settings-title-row.svelte-7ekbr8 {display:flex;align-items:center;}.nostrconnect-relay-settings-title.svelte-7ekbr8 {font-weight:600;}.nostrconnect-relay-popover.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-relay-editor-list.svelte-7ekbr8 {display:flex;flex-direction:column;gap:6px;}.nostrconnect-relay-row.svelte-7ekbr8 {display:flex;align-items:stretch;height:40px;.nostrconnect-remove-relay-btn {width:auto;height:auto;--btn-bg: var(--dialog-bg2);border:1px solid var(--border-hr);border-inline-start:none;opacity:1;aspect-ratio:1;.close-icon {--svg: currentColor;width:24px;height:24px;}}}.nostrconnect-relay-field.svelte-7ekbr8 {flex:1;width:auto;height:auto;min-width:0;padding:0 0.75rem;background:var(--dialog-bg2);border:1px solid var(--border-hr);font-family:monospace;font-size:0.95rem;}"
};
function it(n, a) {
	d(a, !0), c(n, rt);
	let s = () => N(I, "$_", u), [u, p] = k(), y = M(a, "isLoadingNip46", 3, !1), ne = M(a, "isPreparingNip46NostrConnect", 3, !1), w = M(a, "isWaitingNip46NostrConnect", 3, !1), re = M(a, "isHandshakeStartedNip46NostrConnect", 3, !1), L = M(a, "nip46NostrConnectUri", 3, null), oe = M(a, "nip46NostrConnectErrorMessage", 3, ""), R = M(a, "initialNostrConnectRelayCandidates", 19, () => []), z = t(() => s()("clearInput") === "clearInput" ? "入力内容を消去" : s()("clearInput")), V = x(""), W = x("qr"), Y = x(null), X = x(C([""])), Z = x(null), Q = x(""), ue = x(!1), fe = x(!1), ve = x(!1), xe, Se = x(null);
	function Ce() {
		xe &&= (clearTimeout(xe), void 0), P(Se, null), P(fe, !1);
	}
	function we() {
		Ce(), P(ve, !1);
	}
	function Te() {
		return R().length > 0 ? [...R()] : he();
	}
	function De() {
		we(), P(X, be(Te()), !0), P(W, "qr"), P(Y, null);
	}
	pe(() => a.open, () => {
		P(V, ""), P(Q, ""), P(ue, !1), De(), queueMicrotask(() => {
			a.open && E(W) === "qr" && at();
		});
	}), ie(() => {
		L(), P(ue, !1), we();
	}), ie(() => {
		if (typeof document > "u") return;
		function e() {
			document.visibilityState !== "visible" && Ce();
		}
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e), we();
		};
	});
	let Oe = t(() => me(E(X))), ke = t(() => E(Oe).errorKey === null ? E(Oe).relays.join("\n") : null), Ae = t(() => E(W) === "qr" && E(Oe).errorKey ? s()(E(Oe).errorKey) : ""), je = t(ne), Me = t(re), Ne = t(() => E(je) || w()), Pe = t(() => E(je) || E(Oe).errorKey !== null || !E(ke) || !!L() && E(ke) === E(Y));
	ie(() => {
		E(Me) && (P(ve, !1), Ce());
	}), ie(() => {
		a.open, E(W), L(), E(Ne), a.open && E(W) === "qr" && L() && E(Ne) || we();
	});
	function Fe(e) {
		P(V, e.currentTarget.value, !0), P(Q, ""), E(Z) && E(Z).setCustomValidity("");
	}
	function $() {
		E(V) && (P(V, ""), P(Q, ""), E(Z)?.setCustomValidity(""), E(Z)?.focus({ preventScroll: !0 }));
	}
	function Ie(e) {
		switch (e) {
			case "Invalid bunker URL": return s()("loginDialog.bunker_invalid");
			case "nip46_connection_failed": return s()("loginDialog.bunker_connection_failed");
			default: return e;
		}
	}
	function Le(e) {
		let t = ye(e);
		return t.kind === "key" ? s()(t.key) : t.kind === "hidden" ? "" : t.message;
	}
	async function Re() {
		if (we(), P(Q, ""), E(Z)) {
			let e = E(Z).value.trim();
			if (P(V, e, !0), E(Z).validity.valueMissing) {
				P(Q, s()("loginDialog.bunker_url_required"), !0), E(Z).setCustomValidity(E(Q)), E(Z).reportValidity();
				return;
			}
			if (!B.test(e)) {
				P(Q, s()("loginDialog.bunker_invalid"), !0), E(Z).setCustomValidity(E(Q)), E(Z).reportValidity();
				return;
			}
			E(Z).setCustomValidity("");
		}
		let e = E(V).trim(), t = await a.onNip46Login?.(e);
		if (t && E(Z)) {
			let e = Ie(t);
			P(Q, e, !0), E(Z).setCustomValidity(e), E(Z).reportValidity();
		} else P(Q, "");
	}
	function ze(e) {
		E(W) !== e && (P(W, e, !0), we(), P(Y, null));
	}
	function Be(e, t) {
		let n = [...E(X)];
		n[e] = t, P(X, ge(n), !0);
	}
	function Ve() {
		P(X, [...E(X), ""], !0);
	}
	function He(e) {
		P(X, ge(E(X).filter((t, n) => n !== e)), !0);
	}
	function it() {
		P(X, be(he()), !0);
	}
	async function at() {
		E(W) === "qr" && E(Oe).errorKey === null && E(ke) && (E(Ne) && a.onNostrConnectCancel?.(), P(Y, E(ke), !0), await a.onNostrConnectStart?.(E(Oe).relays));
	}
	function ot() {
		if (!L()) return;
		let e = L();
		Ce(), P(Se, e, !0), P(ve, !0), _e(e), xe = setTimeout(() => {
			xe = void 0, typeof document < "u" && document.visibilityState !== "visible" ? Ce() : a.open && E(W) === "qr" && (ne() || w()) && !E(Me) && L() === e && E(Se) === e ? (P(fe, !0), xe = setTimeout(() => {
				P(fe, !1), xe = void 0;
			}, 6e3)) : Ce();
		}, 1200);
	}
	async function st() {
		if (!L()) return !1;
		let e = await ce(L(), "nostrconnect");
		return P(ue, e, !0), e;
	}
	let ct = t(() => oe() ? Le(oe()) : ""), lt = t(() => E(W) === "qr" ? E(ct) || E(Ae) : "");
	var ut = { cleanupNostrConnectDirectOpenState: we }, dt = nt(), ft = A(dt), pt = S(ft);
	{
		let e = t(() => E(Me) ? s()("loginDialog.nostrconnect_handshake_started") : E(ve) ? s()("loginDialog.nostrconnect_opening_signer") : s()("loginDialog.nostrconnect_open")), n = t(() => E(je) || !L() || E(ve) || E(Me)), r = t(() => E(je) && !L() || E(ve) || E(Me) ? "loading" : "");
		U(pt, {
			type: "button",
			shape: "square",
			get ariaLabel() {
				return E(e);
			},
			onClick: ot,
			get disabled() {
				return E(n);
			},
			get className() {
				return `nostrconnect-open-btn login-method-card u-control ${E(r) ?? ""}`;
			},
			"data-testid": "nostrconnect-open-button",
			children: (e, n) => {
				var r = j(), i = A(r), a = (e) => {
					{
						let n = t(() => s()("loginDialog.nostrconnect_preparing"));
						J(e, {
							get text() {
								return E(n);
							},
							showLoader: !0
						});
					}
				}, c = (e) => {
					{
						let n = t(() => s()("loginDialog.nostrconnect_handshake_started"));
						J(e, {
							get text() {
								return E(n);
							},
							showLoader: !0
						});
					}
				}, l = (e) => {
					{
						let n = t(() => s()("loginDialog.nostrconnect_opening_signer"));
						J(e, {
							get text() {
								return E(n);
							},
							showLoader: !0
						});
					}
				}, u = (e) => {
					{
						let n = t(() => s()("loginDialog.remote_signer_title")), r = t(() => s()("loginDialog.remote_signer_description"));
						Ee(e, {
							icon: "remote-signer",
							get title() {
								return E(n);
							},
							get description() {
								return E(r);
							}
						});
					}
				};
				_(i, (e) => {
					E(je) && !L() ? e(a) : E(Me) ? e(c, 1) : E(ve) ? e(l, 2) : e(u, -1);
				}), o(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var mt = T(pt, 2), ht = S(mt), gt = O(ht, !0), _t = T(ht, 2);
	i(_t, () => G, (n, r) => {
		r(n, {
			get value() {
				return E(W);
			},
			onValueChange: (e) => ze(e),
			class: "remote-signer-tabs",
			children: (n, r) => {
				var a = We(), c = A(a);
				i(c, () => K, (e, t) => {
					t(e, {
						class: "remote-signer-tab-list",
						children: (e, t) => {
							var n = We(), r = A(n);
							i(r, () => se, (e, t) => {
								t(e, {
									value: "qr",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-qr-tab",
									children: (e, t) => {
										l();
										var n = v();
										D((e) => g(n, e), [() => s()("loginDialog.nostrconnect_qr_tab")]), o(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var a = T(r, 2);
							i(a, () => se, (e, t) => {
								t(e, {
									value: "bunker",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-bunker-tab",
									children: (e, t) => {
										l();
										var n = v();
										D((e) => g(n, e), [() => s()("loginDialog.nostrconnect_bunker_tab")]), o(e, n);
									},
									$$slots: { default: !0 }
								});
							}), o(e, n);
						},
						$$slots: { default: !0 }
					});
				});
				var u = T(c, 2), d = (n) => {
					var r = j(), a = A(r);
					i(a, () => q, (n, r) => {
						r(n, {
							value: "qr",
							class: "remote-signer-panel nostrconnect-panel",
							children: (n, r) => {
								var i = Qe(), a = A(i), c = (e) => {
									var n = Ge(), r = S(n);
									{
										let e = t(() => s()("loginDialog.nostrconnect_qr_alt"));
										Ue(r, {
											get value() {
												return L();
											},
											get label() {
												return E(e);
											}
										});
									}
									f(n), o(e, n);
								}, u = (e) => {
									var t = Ke(), n = S(t);
									J(n, {
										text: !0,
										showLoader: !0
									}), f(t), o(e, t);
								};
								_(a, (e) => {
									L() ? e(c) : E(je) && e(u, 1);
								});
								var d = T(a, 2), p = S(d), y = S(p);
								b(y);
								var x = T(y, 2);
								{
									let e = t(() => s()("common.copySuccess")), n = t(() => E(je) || !L()), r = t(() => E(ue) ? s()("loginDialog.nostrconnect_copied") : s()("loginDialog.nostrconnect_copy"));
									U(x, {
										type: "button",
										variant: "copy",
										shape: "square",
										contentLayout: "icon",
										onClick: st,
										get floatingMessage() {
											return E(e);
										},
										get disabled() {
											return E(n);
										},
										className: "nostrconnect-copy-btn",
										get ariaLabel() {
											return E(r);
										},
										"data-testid": "nostrconnect-copy-button",
										children: (e, t) => {
											var n = qe();
											o(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								f(p), f(d);
								var ee = T(d, 2), te = S(ee), ne = (e) => {
									var t = v();
									D((e) => g(t, e), [() => s()("loginDialog.nostrconnect_preparing")]), o(e, t);
								}, C = (e) => {
									{
										let n = t(() => s()("loginDialog.nostrconnect_opening_signer"));
										J(e, {
											get text() {
												return E(n);
											},
											showLoader: !0
										});
									}
								}, re = (e) => {
									{
										let n = t(() => s()("loginDialog.nostrconnect_handshake_started"));
										J(e, {
											get text() {
												return E(n);
											},
											showLoader: !0
										});
									}
								}, k = (e) => {
									var t = v();
									D((e) => g(t, e), [() => s()("loginDialog.nostrconnect_waiting")]), o(e, t);
								}, j = (e) => {
									var t = v();
									D((e) => g(t, e), [() => s()("loginDialog.nostrconnect_idle")]), o(e, t);
								};
								_(te, (e) => {
									E(je) ? e(ne) : E(ve) ? e(C, 1) : E(Me) ? e(re, 2) : w() ? e(k, 3) : e(j, -1);
								}), f(ee);
								var M = T(ee, 2), N = S(M), ie = S(N), P = S(ie), I = O(P, !0), oe = T(P, 2);
								{
									let e = t(() => s()("loginDialog.nostrconnect_relay_settings_description"));
									de(oe, {
										side: "top",
										sideOffset: 8,
										get ariaLabel() {
											return E(e);
										},
										children: (e, t) => {
											var n = Je(), r = S(n), i = O(r, !0), a = T(r, 2), c = O(a, !0), l = T(a, 2), u = O(l, !0);
											f(n), D((e, t, n) => {
												g(i, e), g(c, t), g(u, n);
											}, [
												() => s()("loginDialog.nostrconnect_relay_hint"),
												() => s()("loginDialog.nostrconnect_relay_update_hint"),
												() => s()("loginDialog.nostrconnect_relay_switch_hint")
											]), o(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								f(ie), f(N);
								var R = T(N, 2);
								m(R, 21, () => E(X), ae, (n, r, i) => {
									var a = Xe(), c = S(a);
									b(c);
									var l = T(c, 2);
									{
										let e = t(() => s()("loginDialog.nostrconnect_remove_relay")), n = t(() => E(X).length === 1 && !E(r).trim());
										U(l, {
											type: "button",
											variant: "close",
											shape: "square",
											className: "nostrconnect-remove-relay-btn",
											get ariaLabel() {
												return E(e);
											},
											onClick: () => He(i),
											get disabled() {
												return E(n);
											},
											children: (e, t) => {
												var n = Ye();
												o(e, n);
											},
											$$slots: { default: !0 }
										});
									}
									f(a), D((e) => {
										h(c, E(r)), F(c, "placeholder", e);
									}, [() => s()("loginDialog.nostrconnect_relay_placeholder")]), e("input", c, (e) => Be(i, e.currentTarget.value)), o(n, a);
								}), f(R);
								var z = T(R, 2), B = S(z);
								U(B, {
									type: "button",
									variant: "primary",
									className: "nostrconnect-relay-action",
									onClick: at,
									get disabled() {
										return E(Pe);
									},
									"data-testid": "nostrconnect-regenerate",
									children: (e, t) => {
										l();
										var n = v();
										D((e) => g(n, e), [() => s()("loginDialog.nostrconnect_generate")]), o(e, n);
									},
									$$slots: { default: !0 }
								});
								var V = T(B, 2);
								U(V, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: Ve,
									children: (e, t) => {
										l();
										var n = v();
										D((e) => g(n, e), [() => s()("loginDialog.nostrconnect_add_relay")]), o(e, n);
									},
									$$slots: { default: !0 }
								});
								var H = T(V, 2);
								U(H, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: it,
									"data-testid": "nostrconnect-reset-relays",
									children: (e, t) => {
										l();
										var n = v();
										D((e) => g(n, e), [() => s()("loginDialog.nostrconnect_reset_relays")]), o(e, n);
									},
									$$slots: { default: !0 }
								}), f(z), f(M);
								var W = T(M, 2), G = (e) => {
									var t = Ze(), n = O(t, !0);
									D(() => g(n, E(lt))), o(e, t);
								};
								_(W, (e) => {
									E(lt) && e(G);
								}), D((e) => {
									h(y, L() || ""), F(y, "title", L() || ""), g(I, e);
								}, [() => s()("loginDialog.nostrconnect_edit_relays")]), o(n, i);
							},
							$$slots: { default: !0 }
						});
					}), o(n, r);
				}, p = (n) => {
					var r = j(), a = A(r);
					i(a, () => q, (n, r) => {
						r(n, {
							value: "bunker",
							class: "remote-signer-panel bunker-panel",
							children: (n, r) => {
								var i = et(), a = S(i), c = S(a), l = S(c);
								b(l), te(l, (e) => P(Z, e), () => E(Z));
								var u = T(l, 2), d = (e) => {
									U(e, {
										variant: "secondary",
										type: "button",
										className: "clear-input-btn",
										get ariaLabel() {
											return E(z);
										},
										onClick: $,
										get onmousedown() {
											return le;
										},
										get ontouchstart() {
											return le;
										},
										get disabled() {
											return y();
										},
										children: (e, t) => {
											var n = $e();
											o(e, n);
										},
										$$slots: { default: !0 }
									});
								};
								_(u, (e) => {
									E(V).length > 0 && e(d);
								}), f(c);
								var p = T(c, 2);
								{
									let e = t(() => y() ? "loading" : "");
									U(p, {
										variant: "primary",
										shape: "square",
										type: "submit",
										get disabled() {
											return y();
										},
										get className() {
											return `bunker-connect-btn u-control ${E(e) ?? ""}`;
										},
										children: (e, t) => {
											var n = j(), r = A(n), i = (e) => {
												J(e, { showLoader: !0 });
											}, a = (e) => {
												var t = v();
												D((e) => g(t, e), [() => s()("loginDialog.bunker_connect")]), o(e, t);
											};
											_(r, (e) => {
												y() ? e(i) : e(a, -1);
											}), o(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								f(a);
								var m = T(a, 2), x = (e) => {
									var t = Ze(), n = O(t, !0);
									D(() => g(n, E(Q))), o(e, t);
								};
								_(m, (e) => {
									E(Q) && e(x);
								}), f(i), D(() => {
									h(l, E(V)), l.disabled = y();
								}), ee("submit", i, (e) => {
									e.preventDefault(), Re();
								}), e("input", l, Fe), o(n, i);
							},
							$$slots: { default: !0 }
						});
					}), o(n, r);
				};
				_(u, (e) => {
					E(W) === "qr" ? e(d) : e(p, -1);
				}), o(n, a);
			},
			$$slots: { default: !0 }
		});
	}), f(mt), f(ft);
	var vt = T(ft, 2);
	H(vt, {
		get show() {
			return E(fe);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = tt(), r = O(n, !0);
			D((e) => g(r, e), [() => s()("loginDialog.nostrconnect_direct_open_hint")]), o(e, n);
		},
		$$slots: { default: !0 }
	}), D((e) => g(gt, e), [() => s()("loginDialog.nostrconnect_input_title")]), o(n, dt);
	var yt = r(ut);
	return p(), yt;
}
p(["input"]);
var at = /^\s*(nsec1|ncryptsec1)/i, ot = a("<span></span>"), st = a("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), ct = a("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>"), lt = a("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <!> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), ut = a("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), dt = a("<p class=\"storage-hint svelte-avbusb\"> </p>"), ft = a("<fieldset class=\"key-storage svelte-avbusb\"><legend class=\"svelte-avbusb\"> </legend> <!> <!></fieldset>"), pt = a("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPasswordConfirm\" name=\"secretKeyPasswordConfirm\" autocomplete=\"new-password\" required=\"\"/>"), mt = a("<div class=\"password-fields svelte-avbusb\"><input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPassword\" name=\"secretKeyPassword\" required=\"\"/> <!> <label class=\"show-password svelte-avbusb\"><input type=\"checkbox\" class=\"svelte-avbusb\"/> </label></div>"), ht = a("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), gt = a("<div><div class=\"secret-heading-row svelte-avbusb\"><!> <div class=\"secret-heading-text svelte-avbusb\"><h3 class=\"svelte-avbusb\"> </h3> <p class=\"secret-heading-hint svelte-avbusb\"> </p></div></div> <form novalidate=\"\"><div class=\"secret-input-row\"><div class=\"input-shell\"><input class=\"secret-input u-control\" required=\"\" minlength=\"63\"/> <!></div></div> <!> <!> <!> <!></form></div>"), _t = {
	hash: "svelte-avbusb",
	code: "\n    /* A panel that matches the login method cards above it. */.secret-key-section.svelte-avbusb,\n    .public-key-section.svelte-avbusb {display:flex;flex-direction:column;width:100%;box-sizing:border-box;gap:12px;padding:12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);text-align:start;}.secret-heading-row.svelte-avbusb {display:flex;gap:12px;align-items:center;width:100%;}.secret-heading-text.svelte-avbusb {display:flex;flex-direction:column;gap:2px;min-width:0;}.secret-heading-row.svelte-avbusb h3:where(.svelte-avbusb) {margin:0;font-size:1.05rem;font-weight:600;line-height:1.3;}.secret-heading-hint.svelte-avbusb {margin:0;color:var(--text-light);font-size:0.85rem;line-height:1.35;overflow-wrap:anywhere;}.public-key-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.key-storage.svelte-avbusb {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 0;padding:0;border:none;text-align:start;}.key-storage.svelte-avbusb legend:where(.svelte-avbusb) {padding:0;margin-bottom:6px;color:var(--text-light);font-size:0.85rem;font-weight:600;}\n\n    /* Each storage choice is a selectable row; the chosen one is highlighted. */.storage-option.svelte-avbusb {display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;box-sizing:border-box;background:var(--dialog-bg);border:1px solid var(--border-hr);cursor:pointer;overflow-wrap:anywhere;transition:border-color 0.15s,\n            background-color 0.15s;&:has(input:where(.svelte-avbusb):checked) {border-color:var(--theme);background:color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);}input:where(.svelte-avbusb) {flex:none;margin:0;accent-color:var(--theme);}}.key-storage.svelte-avbusb:disabled .storage-option:where(.svelte-avbusb) {cursor:default;opacity:0.6;}.show-password.svelte-avbusb {display:flex;align-items:center;gap:6px;overflow-wrap:anywhere;input:where(.svelte-avbusb) {accent-color:var(--theme);}}.storage-hint.svelte-avbusb {margin:2px 0 0;color:var(--text-light);font-size:0.85rem;}.password-fields.svelte-avbusb {display:flex;flex-direction:column;gap:8px;width:100%;}.password-input.svelte-avbusb {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.secret-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function vt(i, a) {
	d(a, !0), c(i, _t);
	let s = () => N(I, "$_", l), [l, p] = k(), m = [], h = [], y = M(a, "secretKey", 15), C = M(a, "isSavingSecretKey", 15, !1), ae = M(a, "passkeyStorageAvailable", 3, !1), z = x(null), B = x(null), H = x(null), W = x(""), G = x("plain"), K = x("encrypted"), q = x(""), se = x(""), ce = x(!1), Y = t(() => a.publicKeyOnly ? null : oe(y()) ? "ncryptsec" : /^\s*nsec1/i.test(y()) ? "nsec" : null), Z = t(() => E(Y) === "ncryptsec" || E(Y) === "nsec" && E(G) === "encrypted"), ue = t(() => E(Y) === "nsec" && E(G) === "encrypted"), de = t(() => E(Y) === "nsec" && E(G) === "passkey" ? s()("loginDialog.storage_passkey_hint") : E(Y) === "nsec" && E(G) === "encrypted" || E(Y) === "ncryptsec" && E(K) === "encrypted" ? s()("loginDialog.storage_encrypted_hint") : E(Y) === "nsec" && E(G) === "none" || E(Y) === "ncryptsec" && E(K) === "none" ? s()("loginDialog.storage_none_hint") : ""), me = t(() => s()("clearInput") === "clearInput" ? "入力内容を消去" : s()("clearInput"));
	pe(() => a.open, () => {
		P(W, ""), he(), P(G, "plain"), P(K, "encrypted"), P(ce, !1);
	});
	function he() {
		P(q, ""), P(se, "");
	}
	function ge() {
		return E(B)?.setCustomValidity(""), E(H)?.setCustomValidity(""), !E(Z) || !E(B) ? !0 : E(q) ? E(ue) ? V(E(q)) ? E(H) && E(q) !== E(se) ? (E(H).setCustomValidity(s()("loginDialog.password_mismatch")), E(H).reportValidity(), !1) : !0 : (E(B).setCustomValidity(s()("loginDialog.password_too_short", { values: { min: 8 } })), E(B).reportValidity(), !1) : !0 : (E(B).setCustomValidity(s()("loginDialog.password_required")), E(B).reportValidity(), !1);
	}
	ie(() => {
		y() !== void 0 && E(z) && !y() && E(z).setCustomValidity("");
	});
	function _e() {
		y() && (y(""), he(), P(W, ""), E(z)?.setCustomValidity(""), E(z)?.focus({ preventScroll: !0 }));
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
		let { code: t, detail: n } = X(e);
		return Q(xe(t), n);
	}
	function xe(e) {
		return e === "invalid_public_key" || e === "public_key_account_already_registered" || ye.has(e) ? s()(`loginDialog.${e}`) : ve.has(e) ? s()(`passkeyCreate.${e}`) : e === "password_too_short" ? s()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "invalid_secret" ? s()("loginDialog.invalid_secret") : s()("loginDialog.secret_login_failed");
	}
	async function Se() {
		if (!C()) {
			if (a.onBeforeSubmit?.(), P(W, ""), a.publicKeyOnly) {
				if (!E(z) || !L(E(z).value)) {
					at.test(E(z)?.value ?? "") && y(""), P(W, s()("loginDialog.public_key_only"), !0);
					return;
				}
			} else if (E(z) && !L(E(z).value)) {
				let e = E(z).validity, t = E(z).value ?? "";
				if (e.valueMissing) {
					E(z).setCustomValidity(s()("loginDialog.secret_key_required")), E(z).reportValidity();
					return;
				}
				if (oe(t)) {
					if (!R(t)) {
						E(z).setCustomValidity(s()("loginDialog.invalid_ncryptsec")), E(z).reportValidity();
						return;
					}
					if (E(z).setCustomValidity(""), !ge()) return;
					await Ce({
						storage: E(K),
						password: E(q)
					});
					return;
				}
				if (!t.startsWith("nsec1")) {
					E(z).setCustomValidity(s()("loginDialog.secret_must_start_nsec1")), E(z).reportValidity();
					return;
				}
				if (t.length !== 63) {
					t.length < 63 ? E(z).setCustomValidity(s()("loginDialog.secret_too_short")) : E(z).setCustomValidity(s()("loginDialog.secret_too_long")), E(z).reportValidity();
					return;
				}
				if (!a.isValid) {
					E(z).setCustomValidity(s()("loginDialog.invalid_secret")), E(z).reportValidity();
					return;
				}
				if (E(z).setCustomValidity(""), !ge()) return;
				await Ce({
					storage: E(G),
					password: E(G) === "encrypted" ? E(q) : void 0
				});
				return;
			}
			await Ce({});
		}
	}
	async function Ce(e) {
		C(!0);
		try {
			let t = await a.onSave?.(e);
			t ? P(W, be(t), !0) : he();
		} catch {
			P(W, s()("loginDialog.secret_login_failed"), !0);
		} finally {
			C(!1);
		}
	}
	function we(e) {
		a.onBeforeSubmit?.(), e.preventDefault(), Se();
	}
	var Te = gt(), Ee = S(Te), De = S(Ee);
	fe(De, {
		children: (e, t) => {
			var r = ot();
			D(() => n(r, 1, u(a.publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"), "svelte-avbusb")), o(e, r);
		},
		$$slots: { default: !0 }
	});
	var Oe = T(De, 2), ke = S(Oe), Ae = O(ke, !0), je = T(ke, 2), Me = O(je, !0);
	f(Oe), f(Ee);
	var Ne = T(Ee, 2), Pe = S(Ne), Fe = S(Pe), $ = S(Fe);
	b($), te($, (e) => P(z, e), () => E(z));
	var Ie = T($, 2), Le = (e) => {
		U(e, {
			variant: "secondary",
			type: "button",
			className: "clear-input-btn",
			get ariaLabel() {
				return E(me);
			},
			onClick: _e,
			get onmousedown() {
				return le;
			},
			get ontouchstart() {
				return le;
			},
			children: (e, t) => {
				var n = st();
				o(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	_(Ie, (e) => {
		y().length > 0 && e(Le);
	}), f(Fe), f(Pe);
	var Re = T(Pe, 2), ze = (e) => {
		var t = ft(), n = S(t), r = O(n, !0), i = T(n, 2), a = (e) => {
			var t = lt(), n = A(t), r = S(n);
			b(r), r.value = r.__value = "plain";
			var i = T(r);
			f(n);
			var a = T(n, 2), c = S(a);
			b(c), c.value = c.__value = "encrypted";
			var l = T(c);
			f(a);
			var u = T(a, 2), d = (e) => {
				var t = ct(), n = S(t);
				b(n), n.value = n.__value = "passkey";
				var r = T(n);
				f(t), D((e) => g(r, ` ${e ?? ""}`), [() => s()("loginDialog.storage_passkey")]), w(m, [], n, () => E(G), (e) => P(G, e)), o(e, t);
			};
			_(u, (e) => {
				ae() && e(d);
			});
			var p = T(u, 2), h = S(p);
			b(h), h.value = h.__value = "none";
			var v = T(h);
			f(p), D((e, t, n) => {
				g(i, ` ${e ?? ""}`), g(l, ` ${t ?? ""}`), g(v, ` ${n ?? ""}`);
			}, [
				() => s()("loginDialog.storage_plain"),
				() => s()("loginDialog.storage_encrypted"),
				() => s()("loginDialog.storage_none")
			]), w(m, [], r, () => E(G), (e) => P(G, e)), w(m, [], c, () => E(G), (e) => P(G, e)), w(m, [], h, () => E(G), (e) => P(G, e)), o(e, t);
		}, c = (e) => {
			var t = ut(), n = A(t), r = S(n);
			b(r), r.value = r.__value = "encrypted";
			var i = T(r);
			f(n);
			var a = T(n, 2), c = S(a);
			b(c), c.value = c.__value = "none";
			var l = T(c);
			f(a), D((e, t) => {
				g(i, ` ${e ?? ""}`), g(l, ` ${t ?? ""}`);
			}, [() => s()("loginDialog.storage_keep_encrypted"), () => s()("loginDialog.storage_none")]), w(h, [], r, () => E(K), (e) => P(K, e)), w(h, [], c, () => E(K), (e) => P(K, e)), o(e, t);
		};
		_(i, (e) => {
			E(Y) === "nsec" ? e(a) : e(c, -1);
		});
		var l = T(i, 2), u = (e) => {
			var t = dt(), n = O(t, !0);
			D(() => g(n, E(de))), o(e, t);
		};
		_(l, (e) => {
			E(de) && e(u);
		}), f(t), D((e) => {
			t.disabled = C(), g(r, e);
		}, [() => s()("loginDialog.storage_label")]), o(e, t);
	};
	_(Re, (e) => {
		E(Y) && e(ze);
	});
	var Be = T(Re, 2), Ve = (t) => {
		var n = mt(), r = S(n);
		b(r), te(r, (e) => P(B, e), () => E(B));
		var i = T(r, 2), a = (t) => {
			var n = pt();
			b(n), te(n, (e) => P(H, e), () => E(H)), D((e, t) => {
				F(n, "type", E(ce) ? "text" : "password"), F(n, "placeholder", e), F(n, "aria-label", t), n.disabled = C();
			}, [() => s()("loginDialog.password_confirm"), () => s()("loginDialog.password_confirm")]), e("input", n, () => E(H)?.setCustomValidity("")), ne(n, () => E(se), (e) => P(se, e)), o(t, n);
		};
		_(i, (e) => {
			E(ue) && e(a);
		});
		var c = T(i, 2), l = S(c);
		b(l);
		var u = T(l);
		f(c), f(n), D((e, t, n) => {
			F(r, "type", E(ce) ? "text" : "password"), F(r, "autocomplete", E(ue) ? "new-password" : "current-password"), F(r, "placeholder", e), F(r, "aria-label", t), r.disabled = C(), g(u, ` ${n ?? ""}`);
		}, [
			() => s()("loginDialog.password"),
			() => s()("loginDialog.password"),
			() => s()("loginDialog.show_password")
		]), e("input", r, () => E(B)?.setCustomValidity("")), ne(r, () => E(q), (e) => P(q, e)), re(l, () => E(ce), (e) => P(ce, e)), o(t, n);
	};
	_(Be, (e) => {
		E(Z) && e(Ve);
	});
	var He = T(Be, 2), Ue = (e) => {
		var t = ht(), n = O(t, !0);
		D(() => g(n, E(W))), o(e, t);
	};
	_(He, (e) => {
		E(W) && e(Ue);
	});
	var We = T(He, 2);
	{
		let e = t(() => C() ? "loading" : "");
		U(We, {
			variant: "primary",
			shape: "square",
			type: "submit",
			get disabled() {
				return C();
			},
			get className() {
				return `save-btn u-control ${E(e) ?? ""}`;
			},
			children: (e, t) => {
				var n = j(), r = A(n), i = (e) => {
					J(e, { showLoader: !0 });
				}, a = (e) => {
					var t = v();
					D((e) => g(t, e), [() => s()("loginDialog.submit_login")]), o(e, t);
				};
				_(r, (e) => {
					C() ? e(i) : e(a, -1);
				}), o(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	f(Ne), f(Te), D((e, t, r) => {
		n(Te, 1, u(a.publicKeyOnly ? "public-key-section" : "secret-key-section"), "svelte-avbusb"), g(Ae, e), g(Me, t), F($, "type", a.publicKeyOnly ? "text" : "password"), F($, "placeholder", a.publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."), F($, "id", a.publicKeyOnly ? "publicKeyLogin" : "secretKey"), F($, "name", a.publicKeyOnly ? "publicKeyLogin" : "secretKey"), F($, "autocomplete", a.publicKeyOnly ? "off" : "current-password"), F($, "spellcheck", !a.publicKeyOnly && void 0), F($, "title", r);
	}, [
		() => a.publicKeyOnly ? s()("loginDialog.input_public_key") : s()("loginDialog.login_with_secret"),
		() => a.publicKeyOnly ? s()("loginDialog.hint_input_public_key") : s()("loginDialog.hint_input_secret"),
		() => a.publicKeyOnly ? s()("loginDialog.hint_input_public_key") : s()("loginDialog.hint_input_secret")
	]), ee("submit", Ne, we), e("input", $, () => {
		P(W, ""), E(z)?.setCustomValidity(""), a.publicKeyOnly && at.test(E(z)?.value ?? "") && (y(""), E(z) && (E(z).value = ""), P(W, s()("loginDialog.public_key_only"), !0));
	}), ne($, y), o(i, Te), r(), p();
}
p(["input"]);
var yt = a("<div><span style=\"word-break:break-all\"> </span></div>"), bt = a("<div class=\"toast npub-toast svelte-1vy8d2x\"><!> <!></div>"), xt = a("<div class=\"xmark-icon svg-icon svelte-1vy8d2x\" aria-hidden=\"true\"></div>"), St = a("<div class=\"divider svelte-1vy8d2x\"><span class=\"svelte-1vy8d2x\"> </span></div> <!>", 1), Ct = a("<div class=\"login-dialog-header svelte-1vy8d2x\" aria-hidden=\"true\"><div class=\"login-dialog-heading svelte-1vy8d2x\"> </div> <div class=\"login-dialog-subtitle svelte-1vy8d2x\"> </div></div> <div class=\"login-method-list svelte-1vy8d2x\"><fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!> <!></fieldset> <!> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset>", 1), wt = a("<!> <!>", 1), Tt = {
	hash: "svelte-1vy8d2x",
	code: ".existing-login-methods.svelte-1vy8d2x {display:contents;}.login-dialog-header.svelte-1vy8d2x {display:flex;flex-direction:column;gap:4px;width:100%;margin-bottom:16px;text-align:center;}.login-dialog-heading.svelte-1vy8d2x {font-size:1.4rem;font-weight:700;}.login-dialog-subtitle.svelte-1vy8d2x {color:var(--text-light);font-size:0.9rem;}.login-method-list.svelte-1vy8d2x {display:flex;flex-direction:column;gap:10px;width:100%;}\n\n    /* Each login method is a card: icon tile, name and description, arrow. */.ehagaki-app-root .login-dialog button.login-method-card {--btn-bg: var(--dialog-bg2);justify-content:flex-start;gap:12px;min-height:68px;padding:10px 12px;border:1px solid var(--border-hr);color:var(--text);text-align:start;transition:border-color 0.15s,\n            background-color 0.15s;}\n\n    @media (hover: hover) and (pointer: fine) {.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n    }.ehagaki-app-root .login-dialog button.login-method-card:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}\n\n    /* A method that cannot be used here is shown small and gray. */.ehagaki-app-root .login-dialog button.login-method-card.unavailable {--btn-bg: transparent;min-height:56px;border-style:dashed;opacity:1;}.login-dialog button.login-method-card.unavailable .icon-tile {background:var(--dialog-bg2);}.login-dialog button.login-method-card.unavailable .method-icon {--svg: var(--text-light);}.login-dialog button.login-method-card.unavailable .btn-text {color:var(--text-light);font-size:0.95rem;}.xmark-icon.svelte-1vy8d2x {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.login-dialog form {width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;}\n\n    /* トースト用スタイル */.toast.svelte-1vy8d2x {position:fixed;top:0px;left:50%;translate:-50% 0;display:flex;width:100%;max-width:500px;background:var(--dialog-bg);color:var(--text);border-radius:0 0 10px 10px;z-index:101;font-family:monospace;font-size:1rem;line-height:1.2;word-break:break-all;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 14px 14px;margin-bottom:8px;}\n    @keyframes svelte-1vy8d2x-toast-fadein {\n        from {\n            opacity: 0;\n            translate: -50% -10px;\n        }\n        to {\n            opacity: 0.98;\n            translate: -50% 0;\n        }\n    }\n\n    /* Shared by the login method sections in ./login/. */.login-dialog .parent-client-feedback,\n    .login-dialog .section-feedback {font-size:0.95rem;text-align:center;}.login-dialog .parent-client-feedback.info,\n    .login-dialog .section-feedback.info {color:var(--text-light);}.login-dialog .parent-client-feedback.error,\n    .login-dialog .section-feedback.error {background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));}.login-dialog .secret-input-row,\n    .login-dialog .bunker-input-row {display:flex;gap:6px;width:100%;flex:none;}.login-dialog .input-shell {position:relative;display:flex;align-items:center;flex:1;min-width:0;}.login-dialog .secret-input,\n    .login-dialog .bunker-input {font-family:monospace;font-size:1rem;padding:0.6rem 3.25rem 0.6rem 0.6rem;background-color:var(--btn-bg);border:none;flex:1;min-width:0;}.ehagaki-app-root button.clear-input-btn {position:absolute;inset:50% auto 50% auto;right:2px;transform:translateY(-50%);width:46px;min-width:46px;height:46px;min-height:46px;padding:0;display:inline-flex;align-items:center;justify-content:center;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);flex:0 0 auto;z-index:1;}.ehagaki-app-root button.clear-input-btn:hover:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:active:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:focus-visible,\n    .ehagaki-app-root button.clear-input-btn:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.clear-input-btn:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.login-dialog .clear-input-icon {width:24px;height:24px;mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 600px) {.login-dialog .bunker-input-row,\n        .login-dialog .secret-input-row {flex-direction:column;}\n    }.divider.svelte-1vy8d2x {display:flex;align-items:center;text-align:center;margin:18px 0 14px;width:100%;}.divider.svelte-1vy8d2x::before,\n    .divider.svelte-1vy8d2x::after {content:\"\";flex:1;height:1px;background:var(--border-hr);}.divider.svelte-1vy8d2x span:where(.svelte-1vy8d2x) {color:var(--text-light);padding:0 12px;font-size:0.85rem;}input.u-control, button.u-control {min-height:50px;min-width:60px;width:100%;display:inline-flex;align-items:center;}\n\n    @media (min-width: 601px) {.bunker-connect-btn.u-control {width:120px;}\n    }"
};
function Et(e, n) {
	d(n, !0), c(e, Tt);
	let a = () => N(I, "$_", s), [s, l] = k(), u = M(n, "show", 15, !1), p = M(n, "secretKey", 15), m = M(n, "nosskeyBusy", 3, !1), h = M(n, "isParentClientAvailable", 3, !1), v = M(n, "isLoadingParentClient", 3, !1), b = M(n, "isNip07ExtensionAvailable", 3, !1), ee = M(n, "isLoadingNip07", 3, !1), ne = M(n, "isLoadingNip46", 3, !1), C = M(n, "isPreparingNip46NostrConnect", 3, !1), w = M(n, "isWaitingNip46NostrConnect", 3, !1), re = M(n, "isHandshakeStartedNip46NostrConnect", 3, !1), F = M(n, "nip46NostrConnectUri", 3, null), ae = M(n, "nip46NostrConnectErrorMessage", 3, ""), L = M(n, "initialNostrConnectRelayCandidates", 19, () => []), oe = M(n, "isAddAccountMode", 3, !1), R = M(n, "localNsecAuthEnabled", 3, !0), B = M(n, "publicKeyAuthEnabled", 3, !0), V = M(n, "passkeyStorageAvailable", 3, !1), H = t(() => !R() && B());
	function G() {
		if (m()) return !1;
		u(!1), n.onClose?.();
	}
	Z(() => u(), G, !0);
	let K = new z(), q = t(() => K.isValid), se = t(() => K.npub), J = t(() => K.nprofile), ce = x(!1), le = x(void 0);
	function Y() {
		E(le)?.cleanupNostrConnectDirectOpenState();
	}
	pe(() => u(), () => {
		p("");
	}), ie(() => {
		p() !== void 0 && K.setNsec(E(H) && at.test(p()) ? "" : p());
	});
	var X = wt(), Q = A(X), de = (e) => {
		var t = bt(), n = S(t), r = (e) => {
			var t = yt(), n = S(t), r = O(n, !0);
			f(t), D(() => g(r, E(se))), o(e, t);
		};
		_(n, (e) => {
			E(se) && e(r);
		});
		var i = T(n, 2), a = (e) => {
			var t = yt(), n = S(t), r = O(n, !0);
			f(t), D(() => g(r, E(J))), o(e, t);
		};
		_(i, (e) => {
			E(J) && e(a);
		}), f(t), o(e, t);
	};
	_(Q, (e) => {
		(E(se) || E(J)) && e(de);
	});
	var fe = T(Q, 2);
	{
		let e = (e) => {
			var n = j(), r = A(n);
			{
				let e = (e, n) => {
					let r = () => (n?.()).props;
					{
						let n = t(() => a()("global.close"));
						U(e, y(r, {
							className: "modal-close",
							get disabled() {
								return m();
							},
							shape: "square",
							get ariaLabel() {
								return E(n);
							},
							children: (e, t) => {
								var n = xt();
								o(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(r, () => W, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			o(e, n);
		}, r = t(() => oe() ? a()("loginDialog.add_account_title") : R() ? a()("loginDialog.input_secret") : a()("app.login")), s = t(() => oe() ? a()("loginDialog.add_account_hint") : R() ? a()("loginDialog.hint_input_secret") : a()("loginDialog.login_methods_hint"));
		ue(fe, {
			onOpenChange: (e) => !e && G(),
			onInteractOutside: (e) => {
				m() && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				m() && e.preventDefault();
			},
			get title() {
				return E(r);
			},
			get description() {
				return E(s);
			},
			contentClass: "login-dialog",
			footerVariant: "close-button",
			get open() {
				return u();
			},
			set open(e) {
				u(e);
			},
			footer: e,
			children: (e, r) => {
				var i = Ct(), s = A(i), c = S(s), l = O(c, !0), d = T(c, 2), y = O(d, !0);
				f(s);
				var x = T(s, 2), k = S(x), j = S(k), M = (e) => {
					Ae(e, {
						get open() {
							return u();
						},
						get isLoadingParentClient() {
							return v();
						},
						get onParentClientLogin() {
							return n.onParentClientLogin;
						},
						onBeforeLogin: Y
					});
				};
				_(j, (e) => {
					h() && e(M);
				}), Pe(T(j, 2), {
					get open() {
						return u();
					},
					get isNip07Available() {
						return b();
					},
					get isLoadingNip07() {
						return ee();
					},
					get onNip07Login() {
						return n.onNip07Login;
					},
					onBeforeLogin: Y
				}), f(k);
				var N = T(k, 2), ie = (e) => {
					{
						let r = t(() => m() || ee() || ne() || E(ce));
						Re(e, {
							get nosskeyBusy() {
								return m();
							},
							get disabled() {
								return E(r);
							},
							get onNosskeyLogin() {
								return n.onNosskeyLogin;
							},
							get onCancelNosskeyLogin() {
								return n.onCancelNosskeyLogin;
							}
						});
					}
				};
				_(N, (e) => {
					n.onNosskeyLogin && e(ie);
				});
				var I = T(N, 2), z = S(I);
				te(it(z, {
					get open() {
						return u();
					},
					get onNip46Login() {
						return n.onNip46Login;
					},
					get onNostrConnectStart() {
						return n.onNostrConnectStart;
					},
					get onNostrConnectCancel() {
						return n.onNostrConnectCancel;
					},
					get isLoadingNip46() {
						return ne();
					},
					get isPreparingNip46NostrConnect() {
						return C();
					},
					get isWaitingNip46NostrConnect() {
						return w();
					},
					get isHandshakeStartedNip46NostrConnect() {
						return re();
					},
					get nip46NostrConnectUri() {
						return F();
					},
					get nip46NostrConnectErrorMessage() {
						return ae();
					},
					get initialNostrConnectRelayCandidates() {
						return L();
					}
				}), (e) => P(le, e, !0), () => E(le)), f(I), f(x);
				var U = T(x, 2), W = S(U), G = (e) => {
					var t = St(), r = A(t), i = S(r), s = O(i, !0);
					f(r), vt(T(r, 2), {
						get open() {
							return u();
						},
						get isValid() {
							return E(q);
						},
						get publicKeyOnly() {
							return E(H);
						},
						get onSave() {
							return n.onSave;
						},
						onBeforeSubmit: Y,
						get passkeyStorageAvailable() {
							return V();
						},
						get secretKey() {
							return p();
						},
						set secretKey(e) {
							p(e);
						},
						get isSavingSecretKey() {
							return E(ce);
						},
						set isSavingSecretKey(e) {
							P(ce, e, !0);
						}
					}), D((e) => g(s, e), [() => a()("common.or")]), o(e, t);
				};
				_(W, (e) => {
					(R() || B()) && e(G);
				}), f(U), D((e, t) => {
					g(l, e), g(y, t), k.disabled = m(), I.disabled = m(), U.disabled = m();
				}, [() => oe() ? a()("loginDialog.add_account_title") : a()("app.login"), () => oe() ? a()("loginDialog.add_account_hint") : a()("loginDialog.login_methods_hint")]), o(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	o(e, X), r(), l();
}
export { Et as default };

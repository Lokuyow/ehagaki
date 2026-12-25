import { Ba as e, Ec as t, Ha as n, Sc as r, Va as i, Yc as a, Zr as o, _a as s, _c as c, bc as l, fi as u, ra as d, ua as f, xc as p, yc as m, zt as ee } from "./App-B3jIg9zH.js";
import { $ as h, At as te, D as g, F as _, J as v, K as y, M as ne, Mt as re, Nt as b, O as ie, Q as x, R as S, S as C, U as w, V as T, Z as E, _t as D, b as O, et as ae, f as oe, g as k, gt as A, h as j, ht as M, it as N, kt as P, lt as F, mt as I, o as L, pt as R, q as z, r as B, s as se, ut as ce, wt as V, x as H, xt as U, yt as W, z as G } from "./index-client-B10c4WQM.js";
import { i as K, n as q, r as J, t as le } from "./tabs-trigger-CRPWRZtW.js";
import { t as Y } from "./PanelPageHeader-BJugcFEO.js";
import { n as X, t as ue } from "./useOnDialogOpen.svelte-KsfYNaft.js";
import { t as Z } from "./InfoPopoverButton-CfnBmI0T.js";
import { c as de, i as et, l as tt, n as nt, o as rt, s as it, t as at } from "./nip46ConnectUiUtils-DckHvRXz.js";
import { t as ot } from "./QrCodeDisplay-wJvQIF_e.js";
import { n as Q, r as st } from "./secretKeyInput-D3ANPxP5.js";
import { n as ct, t as lt } from "./SecretField-BsD_Ii9K.js";
var ut = v("<span></span>"), dt = v("<span class=\"method-description svelte-17x9ce7\"> </span>"), en = v("<span class=\"method-arrow svg-icon svelte-17x9ce7\" aria-hidden=\"true\"></span>"), tn = v("<!> <span class=\"method-text svelte-17x9ce7\"><span class=\"btn-text svelte-17x9ce7\"> </span> <!></span> <!>", 1), nn = {
	hash: "svelte-17x9ce7",
	code: ".method-icon.extension.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-657874656e73696f6e5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.passkey.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.remote-signer.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-736869656c645f6c6f636b65645f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.parent-client.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.method-text.svelte-17x9ce7 {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.method-text.svelte-17x9ce7 .btn-text:where(.svelte-17x9ce7) {color:var(--text);font-size:1.05rem;font-weight:600;line-height:1.3;overflow-wrap:anywhere;}.method-description.svelte-17x9ce7 {color:var(--text-light);font-size:0.85rem;font-weight:400;line-height:1.35;overflow-wrap:anywhere;}\n\n    @media (hover: hover) and (pointer: fine) {button.login-method-card:hover:not(:disabled) .method-arrow.svelte-17x9ce7 {translate:4px 0;}\n    }.method-arrow.svelte-17x9ce7 {transition:translate var(--motion-base) var(--ease-out);flex:0 0 auto;--svg: var(--text-light);--icon-size: 24px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function rn(e, t) {
	ne(e, nn);
	let n = B(t, "showArrow", 3, !0);
	var r = tn(), i = I(r);
	X(i, {
		children: (e, n) => {
			var r = ut();
			F(() => g(r, 1, `method-icon svg-icon ${t.icon ?? ""}`, "svelte-17x9ce7")), y(e, r);
		},
		$$slots: { default: !0 }
	});
	var a = A(i, 2), o = R(a), s = M(o, !0), c = A(o, 2), l = (e) => {
		var n = dt(), r = M(n, !0);
		F(() => w(r, t.description)), y(e, n);
	};
	T(c, (e) => {
		t.description && e(l);
	}), b(a);
	var u = A(a, 2), d = (e) => {
		var t = en();
		y(e, t);
	};
	T(u, (e) => {
		n() && e(d);
	}), F(() => w(s, t.title)), y(e, r);
}
var an = v("<div class=\"parent-client-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), on = v("<div class=\"parent-client-section svelte-1tq6qf5\"><!> <!></div>"), sn = {
	hash: "svelte-1tq6qf5",
	code: ".parent-client-section.svelte-1tq6qf5 {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.parent-client-login-button.loading {cursor:not-allowed;}"
};
function $(e, t) {
	te(t, !0), ne(e, sn);
	let n = () => se(a, "$_", r), [r, o] = L(), c = B(t, "isLoadingParentClient", 3, !1), l = U("");
	ue(() => t.open, () => {
		W(l, "");
	});
	function u(e) {
		switch (e) {
			case "parent_client_not_available": return n()("loginDialog.parent_client_not_available");
			case "parent_client_timeout": return n()("loginDialog.parent_client_timeout");
			case "parent_client_auth_rejected": return n()("loginDialog.parent_client_auth_rejected");
			case "parent_client_not_logged_in": return n()("loginDialog.parent_client_not_logged_in");
			case "parent_client_disconnected": return n()("loginDialog.parent_client_disconnected");
			case "parent_client_invalid_response": return n()("loginDialog.parent_client_invalid_response");
			case "parent_client_auth_error": return n()("loginDialog.parent_client_auth_error");
			default: return e.startsWith("parent_client_") ? n()("loginDialog.parent_client_auth_error") : e;
		}
	}
	var d = on(), f = R(d);
	{
		let e = V(() => c() ? "loading" : "");
		i(f, {
			shape: "square",
			get className() {
				return `parent-client-login-button login-method-card u-control ${N(e) ?? ""}`;
			},
			onClick: async function() {
				t.onBeforeLogin?.(), W(l, "");
				let e = await t.onParentClientLogin?.();
				e && W(l, u(e), !0);
			},
			get disabled() {
				return c();
			},
			children: (e, t) => {
				var r = z(), i = I(r), a = (e) => {
					s(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = V(() => n()("loginDialog.login_with_parent_client")), r = V(() => n()("loginDialog.parent_client_hint"));
						rn(e, {
							icon: "parent-client",
							get title() {
								return N(t);
							},
							get description() {
								return N(r);
							}
						});
					}
				};
				T(i, (e) => {
					c() ? e(a) : e(o, -1);
				}), y(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var p = A(f, 2), m = (e) => {
		var t = an(), n = M(t, !0);
		F(() => w(n, N(l))), y(e, t);
	};
	T(p, (e) => {
		N(l) && e(m);
	}), b(d), y(e, d), P(), o();
}
var cn = v("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), ln = v("<div class=\"nip07-login-section svelte-7xpvyo\"><!> <!></div>"), un = {
	hash: "svelte-7xpvyo",
	code: ".nip07-login-section.svelte-7xpvyo {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.nip07-login-button.loading {cursor:not-allowed;}"
};
function dn(e, t) {
	te(t, !0), ne(e, un);
	let n = () => se(a, "$_", r), [r, o] = L(), c = B(t, "isNip07Available", 3, !1), l = B(t, "isLoadingNip07", 3, !1), u = U("");
	ue(() => t.open, () => {
		W(u, "");
	});
	function d(e) {
		switch (e) {
			case "nip07_not_available": return n()("loginDialog.extension_not_found");
			case "nip07_auth_error": return n()("loginDialog.extension_login_failed");
			default: return e.startsWith("nip07_") ? n()("loginDialog.extension_login_failed") : e;
		}
	}
	var f = ln(), p = R(f);
	{
		let e = V(() => l() ? "loading" : ""), r = V(() => !c() && !l() ? "unavailable" : ""), a = V(() => l() || !c());
		i(p, {
			shape: "square",
			get className() {
				return `nip07-login-button login-method-card u-control ${N(e) ?? ""} ${N(r) ?? ""}`;
			},
			onClick: async function() {
				t.onBeforeLogin?.(), W(u, "");
				let e = await t.onNip07Login?.();
				e && W(u, d(e), !0);
			},
			get disabled() {
				return N(a);
			},
			children: (e, t) => {
				var r = z(), i = I(r), a = (e) => {
					s(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = V(() => n()("loginDialog.login_with_extension")), r = V(() => c() ? n()("loginDialog.extension_description") : n()("loginDialog.extension_not_found"));
						rn(e, {
							icon: "extension",
							get title() {
								return N(t);
							},
							get description() {
								return N(r);
							},
							get showArrow() {
								return c();
							}
						});
					}
				};
				T(i, (e) => {
					l() ? e(a) : e(o, -1);
				}), y(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var m = A(p, 2), ee = (e) => {
		var t = cn(), n = M(t, !0);
		F(() => w(n, N(u))), y(e, t);
	};
	T(m, (e) => {
		N(u) && e(ee);
	}), b(f), y(e, f), P(), o();
}
var er = v("<div class=\"nosskey-limits-popover svelte-18w448y\"><div> </div> <div> </div> <a class=\"nosskey-site-link svelte-18w448y\" href=\"https://nosskey.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><span> </span> <span class=\"open-icon svg-icon svelte-18w448y\" aria-hidden=\"true\"></span></a></div>"), tr = v("<span class=\"nosskey-info svelte-18w448y\"><!></span>"), nr = v("<section class=\"nosskey-login-section svelte-18w448y\"><div class=\"nosskey-card-row svelte-18w448y\"><!> <!></div> <!> <!></section>"), rr = {
	hash: "svelte-18w448y",
	code: ".nosskey-login-section.svelte-18w448y {display:flex;flex-direction:column;align-items:stretch;width:100%;gap:6px;}\n\n    /* The info button sits over the card's right edge, outside the button. */.nosskey-card-row.svelte-18w448y {position:relative;display:flex;}.nosskey-info.svelte-18w448y {position:absolute;inset-block:0;inset-inline-end:6px;display:flex;align-items:center;}\n\n    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button {padding-inline-end:52px;}.nosskey-login-section .nosskey-cancel-button {align-self:center;min-width:120px;}.nosskey-limits-popover.svelte-18w448y {display:flex;flex-direction:column;gap:6px;max-width:min(320px, calc(100vw - 48px));}.nosskey-site-link.svelte-18w448y {display:inline-flex;align-items:center;align-self:flex-start;gap:4px;min-height:40px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px;}.open-icon.svelte-18w448y {--icon-size: 18px;background-color:currentColor;mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nosskey-login-button.loading {cursor:not-allowed;}"
};
function ir(t, n) {
	te(n, !0), ne(t, rr);
	let r = () => se(a, "$_", o), [o, c] = L(), l = B(n, "nosskeyBusy", 3, !1), u = B(n, "disabled", 3, !1);
	var d = nr(), f = R(d), p = R(f);
	{
		let e = V(() => l() ? "loading" : "");
		i(p, {
			shape: "square",
			get className() {
				return `nosskey-login-button login-method-card u-control ${N(e) ?? ""}`;
			},
			onClick: () => void n.onNosskeyLogin?.(),
			get disabled() {
				return u();
			},
			children: (e, t) => {
				var n = z(), i = I(n), a = (e) => {
					{
						let t = V(() => r()("nosskey.preparing"));
						s(e, {
							get text() {
								return N(t);
							},
							showLoader: !0
						});
					}
				}, o = (e) => {
					{
						let t = V(() => r()("nosskey.login")), n = V(() => r()("nosskey.login_hint"));
						rn(e, {
							icon: "passkey",
							get title() {
								return N(t);
							},
							get description() {
								return N(n);
							},
							showArrow: !1
						});
					}
				};
				T(i, (e) => {
					l() ? e(a) : e(o, -1);
				}), y(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var m = A(p, 2), ee = (e) => {
		var t = tr(), n = R(t);
		{
			let e = V(() => r()("nosskey.limits_title"));
			Z(n, {
				side: "top",
				sideOffset: 8,
				get ariaLabel() {
					return N(e);
				},
				children: (e, t) => {
					var n = er(), i = R(n), a = M(i, !0), o = A(i, 2), s = M(o, !0), c = A(o, 2), l = R(c), u = M(l, !0);
					re(2), b(c), b(n), F((e, t, n) => {
						w(a, e), w(s, t), w(u, n);
					}, [
						() => r()("nosskey.limit_relay_auth"),
						() => r()("nosskey.limit_approvals"),
						() => r()("nosskey.open_site")
					]), y(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		b(t), y(e, t);
	};
	T(m, (e) => {
		l() || e(ee);
	}), b(f);
	var h = A(f, 2), g = (e) => {
		i(e, {
			variant: "secondary",
			shape: "square",
			className: "nosskey-cancel-button",
			get onClick() {
				return n.onCancelNosskeyLogin;
			},
			children: (e, t) => {
				re();
				var n = E();
				F((e) => w(n, e), [() => r()("nosskey.cancel")]), y(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	T(h, (e) => {
		l() && n.onCancelNosskeyLogin && e(g);
	});
	var _ = A(h, 2);
	e(_, {}), b(d), F((e) => H(d, "aria-label", e), [() => r()("nosskey.badge")]), y(t, d), P(), c();
}
var ar = v("<!> <!>", 1), or = v("<div class=\"nostrconnect-qr-shell svelte-7ekbr8\" data-testid=\"nostrconnect-qr-code\"><!></div>"), sr = v("<div class=\"nostrconnect-qr-loading svelte-7ekbr8\"><!></div>"), cr = v("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div>"), lr = v("<div class=\"nostrconnect-relay-popover svelte-7ekbr8\"><div> </div> <div> </div> <div> </div></div>"), ur = v("<div class=\"close-icon svg-icon\" aria-hidden=\"true\"></div>"), dr = v("<div class=\"nostrconnect-relay-row svelte-7ekbr8\"><input type=\"url\" class=\"nostrconnect-relay-field svelte-7ekbr8\"/> <!></div>"), ei = v("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), ti = v("<!> <div class=\"nostrconnect-uri-card svelte-7ekbr8\"><div class=\"nostrconnect-uri svelte-7ekbr8\" data-testid=\"nostrconnect-uri\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" class=\"svelte-7ekbr8\"/> <!></div></div> <div class=\"section-feedback info nostrconnect-status\" role=\"status\"><!></div> <div class=\"nostrconnect-relay-settings svelte-7ekbr8\"><div class=\"nostrconnect-relay-settings-header\"><div class=\"nostrconnect-relay-settings-title-row svelte-7ekbr8\"><span class=\"nostrconnect-relay-settings-title svelte-7ekbr8\"> </span> <!></div></div> <div class=\"nostrconnect-relay-editor-list svelte-7ekbr8\"></div> <div class=\"nostrconnect-relay-editor-actions svelte-7ekbr8\"><!> <!> <!></div></div> <!>", 1), ni = v("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), ri = v("<form novalidate=\"\"><div class=\"bunker-input-row\"><div class=\"input-shell\"><input type=\"password\" placeholder=\"bunker://...\" class=\"bunker-input u-control\" required=\"\" autocomplete=\"off\"/> <!></div> <!></div> <!></form>"), ii = v("<div> </div>"), ai = v("<div class=\"remote-signer-section svelte-7ekbr8\"><!> <details class=\"remote-signer-details svelte-7ekbr8\"><summary class=\"svelte-7ekbr8\"> </summary> <!></details></div> <!>", 1), oi = {
	hash: "svelte-7ekbr8",
	code: ".remote-signer-section.svelte-7ekbr8 {display:flex;flex-direction:column;width:100%;gap:6px;}.remote-signer-panel {display:flex;flex-direction:column;gap:8px;}\n\n    /* Matches the login method cards: same surface and border. */.remote-signer-details.svelte-7ekbr8 {width:100%;box-sizing:border-box;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.remote-signer-details.svelte-7ekbr8 summary:where(.svelte-7ekbr8) {padding:12px 14px;cursor:pointer;font-size:0.95rem;font-weight:600;}.nostrconnect-open-btn.loading {cursor:not-allowed;}.remote-signer-tabs {display:flex;flex-direction:column;padding:0 12px 12px;gap:10px;}.remote-signer-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));}\n\n    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */.ehagaki-app-root .remote-signer-tab {--btn-bg: var(--dialog-bg);background:var(--btn-bg);color:var(--text-light);padding:12px 16px;border:1px solid var(--border-hr);border-bottom:2px solid var(--border-hr);font-size:0.95rem;font-weight:600;cursor:pointer;}.ehagaki-app-root .remote-signer-tab[data-state=\"active\"] {--btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);background:var(--btn-bg);color:var(--text);border-bottom-color:var(--theme);}.nostrconnect-qr-shell.svelte-7ekbr8,\n    .nostrconnect-qr-loading.svelte-7ekbr8 {width:100%;}.nostrconnect-qr-loading.svelte-7ekbr8 {min-height:320px;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-uri-card.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-uri.svelte-7ekbr8 {display:flex;align-items:center;position:relative;height:44px;padding:0 48px 0 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);font-family:monospace;font-size:0.9rem;}.nostrconnect-uri.svelte-7ekbr8 input:where(.svelte-7ekbr8) {width:100%;border:none;background:transparent;font-family:inherit;font-size:inherit;outline:none;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}button.nostrconnect-copy-btn.copy {position:absolute;inset:0 0 0 auto;width:44px;min-width:44px;height:100%;flex:0 0 44px;--btn-bg: transparent;border-inline-start:1px solid var(--border-hr);z-index:1;}button.nostrconnect-copy-btn .copy-icon {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostrconnect-relay-editor-actions.svelte-7ekbr8 {display:flex;flex-wrap:wrap;gap:6px;}.nostrconnect-relay-settings.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;padding:4px 12px 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-relay-editor-actions button.nostrconnect-relay-action {min-height:40px;}.nostrconnect-relay-settings-title-row.svelte-7ekbr8 {display:flex;align-items:center;}.nostrconnect-relay-settings-title.svelte-7ekbr8 {font-weight:600;}.nostrconnect-relay-popover.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-relay-editor-list.svelte-7ekbr8 {display:flex;flex-direction:column;gap:6px;}.nostrconnect-relay-row.svelte-7ekbr8 {display:flex;align-items:stretch;height:40px;.nostrconnect-remove-relay-btn {width:auto;height:auto;--btn-bg: var(--dialog-bg2);border:1px solid var(--border-hr);border-inline-start:none;opacity:1;aspect-ratio:1;.close-icon {--svg: currentColor;width:24px;height:24px;}}}.nostrconnect-relay-field.svelte-7ekbr8 {flex:1;width:auto;height:auto;min-width:0;padding:0 0.75rem;background:var(--dialog-bg2);border:1px solid var(--border-hr);font-family:monospace;font-size:0.95rem;}"
};
function si(e, t) {
	te(t, !0), ne(e, oi);
	let r = () => se(a, "$_", l), [l, d] = L(), f = B(t, "isLoadingNip46", 3, !1), p = B(t, "isPreparingNip46NostrConnect", 3, !1), m = B(t, "isWaitingNip46NostrConnect", 3, !1), ee = B(t, "isHandshakeStartedNip46NostrConnect", 3, !1), g = B(t, "nip46NostrConnectUri", 3, null), v = B(t, "nip46NostrConnectErrorMessage", 3, ""), ie = B(t, "initialNostrConnectRelayCandidates", 19, () => []), x = V(() => r()("clearInput") === "clearInput" ? "入力内容を消去" : r()("clearInput")), k = U(""), j = U("qr"), Y = U(null), X = U(D([""])), Q = U(null), st = U(null), ct = U(!1), lt = U(!1), ut = U(!1), dt, en = U(null);
	function tn() {
		dt &&= (clearTimeout(dt), void 0), W(en, null), W(lt, !1);
	}
	function nn() {
		tn(), W(ut, !1);
	}
	ue(() => t.open, () => {
		W(k, ""), W(st, null), W(ct, !1), nn(), W(X, at(ie().length > 0 ? [...ie()] : et()), !0), W(j, "qr"), W(Y, null), queueMicrotask(() => {
			t.open && N(j) === "qr" && di();
		});
	}), ce(() => {
		g(), W(ct, !1), nn();
	}), ce(() => {
		if (typeof document > "u") return;
		function e() {
			document.visibilityState !== "visible" && tn();
		}
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e), nn();
		};
	});
	let an = V(() => tt(N(X))), on = V(() => N(an).errorKey === null ? N(an).relays.join("\n") : null), sn = V(() => N(j) === "qr" && N(an).errorKey ? r()(N(an).errorKey) : ""), $ = V(p), cn = V(ee), ln = V(() => N($) || m()), un = V(() => N($) || N(an).errorKey !== null || !N(on) || !!g() && N(on) === N(Y));
	ce(() => {
		N(cn) && (W(ut, !1), tn());
	}), ce(() => {
		t.open, N(j), g(), N(ln), t.open && N(j) === "qr" && g() && N(ln) || nn();
	});
	function dn(e) {
		W(k, e.currentTarget.value, !0), W(st, null), N(Q) && N(Q).setCustomValidity("");
	}
	function er() {
		N(k) && (W(k, ""), W(st, null), N(Q)?.setCustomValidity(""), N(Q)?.focus({ preventScroll: !0 }));
	}
	function tr(e) {
		return e.kind === "key" ? r()(e.key, e.values ? { values: e.values } : void 0) : e.kind === "hidden" ? "" : e.message;
	}
	let nr = V(() => N(st) ? tr(N(st)) : "");
	ce(() => {
		N(Q)?.setCustomValidity(N(nr));
	});
	function rr(e) {
		W(st, e, !0), N(Q)?.setCustomValidity(N(nr)), N(Q)?.reportValidity();
	}
	async function ir() {
		if (nn(), W(st, null), N(Q)) {
			let e = N(Q).value.trim();
			if (W(k, e, !0), N(Q).validity.valueMissing) {
				rr({
					kind: "key",
					key: "loginDialog.bunker_url_required"
				});
				return;
			}
			if (!c.test(e)) {
				rr({
					kind: "key",
					key: "loginDialog.bunker_invalid"
				});
				return;
			}
			N(Q).setCustomValidity("");
		}
		let e = N(k).trim(), n = await t.onNip46Login?.(e);
		n && N(Q) ? rr(it(n)) : W(st, null);
	}
	function si(e, t) {
		let n = [...N(X)];
		n[e] = t, W(X, nt(n), !0);
	}
	function ci() {
		W(X, [...N(X), ""], !0);
	}
	function li(e) {
		W(X, nt(N(X).filter((t, n) => n !== e)), !0);
	}
	function ui() {
		W(X, at(et()), !0);
	}
	async function di() {
		N(j) === "qr" && N(an).errorKey === null && N(on) && (N(ln) && t.onNostrConnectCancel?.(), W(Y, N(on), !0), await t.onNostrConnectStart?.(N(an).relays));
	}
	async function ea() {
		if (!g()) return !1;
		let e = await u(g(), "nostrconnect");
		return W(ct, e, !0), e;
	}
	let ta = V(() => v() ? function(e) {
		return tr(de(e));
	}(v()) : ""), na = V(() => N(j) === "qr" ? N(ta) || N(sn) : "");
	var ra = { cleanupNostrConnectDirectOpenState: nn }, ia = ai(), aa = I(ia), oa = R(aa);
	{
		let e = V(() => N(cn) ? r()("loginDialog.nostrconnect_handshake_started") : N(ut) ? r()("loginDialog.nostrconnect_opening_signer") : r()("loginDialog.nostrconnect_open")), n = V(() => N($) || !g() || N(ut) || N(cn)), a = V(() => N($) && !g() || N(ut) || N(cn) ? "loading" : "");
		i(oa, {
			type: "button",
			shape: "square",
			get ariaLabel() {
				return N(e);
			},
			onClick: function() {
				if (!g()) return;
				let e = g();
				tn(), W(en, e, !0), W(ut, !0), rt(e), dt = setTimeout(() => {
					dt = void 0, typeof document < "u" && document.visibilityState !== "visible" ? tn() : t.open && N(j) === "qr" && (p() || m()) && !N(cn) && g() === e && N(en) === e ? (W(lt, !0), dt = setTimeout(() => {
						W(lt, !1), dt = void 0;
					}, 6e3)) : tn();
				}, 1200);
			},
			get disabled() {
				return N(n);
			},
			get className() {
				return `nostrconnect-open-btn login-method-card u-control ${N(a) ?? ""}`;
			},
			"data-testid": "nostrconnect-open-button",
			children: (e, t) => {
				var n = z(), i = I(n), a = (e) => {
					{
						let t = V(() => r()("loginDialog.nostrconnect_preparing"));
						s(e, {
							get text() {
								return N(t);
							},
							showLoader: !0
						});
					}
				}, o = (e) => {
					{
						let t = V(() => r()("loginDialog.nostrconnect_handshake_started"));
						s(e, {
							get text() {
								return N(t);
							},
							showLoader: !0
						});
					}
				}, c = (e) => {
					{
						let t = V(() => r()("loginDialog.nostrconnect_opening_signer"));
						s(e, {
							get text() {
								return N(t);
							},
							showLoader: !0
						});
					}
				}, l = (e) => {
					{
						let t = V(() => r()("loginDialog.remote_signer_title")), n = V(() => r()("loginDialog.remote_signer_description"));
						rn(e, {
							icon: "remote-signer",
							get title() {
								return N(t);
							},
							get description() {
								return N(n);
							}
						});
					}
				};
				T(i, (e) => {
					N($) && !g() ? e(a) : N(cn) ? e(o, 1) : N(ut) ? e(c, 2) : e(l, -1);
				}), y(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var sa = A(oa, 2), ca = R(sa), la = M(ca, !0), ua = A(ca, 2);
	_(ua, () => K, (e, t) => {
		t(e, {
			get value() {
				return N(j);
			},
			onValueChange: (e) => function(e) {
				N(j) !== e && (W(j, e, !0), nn(), W(Y, null));
			}(e),
			class: "remote-signer-tabs",
			children: (e, t) => {
				var n = ar(), a = I(n);
				_(a, () => q, (e, t) => {
					t(e, {
						class: "remote-signer-tab-list",
						children: (e, t) => {
							var n = ar(), i = I(n);
							_(i, () => le, (e, t) => {
								t(e, {
									value: "qr",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-qr-tab",
									children: (e, t) => {
										re();
										var n = E();
										F((e) => w(n, e), [() => r()("loginDialog.nostrconnect_qr_tab")]), y(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var a = A(i, 2);
							_(a, () => le, (e, t) => {
								t(e, {
									value: "bunker",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-bunker-tab",
									children: (e, t) => {
										re();
										var n = E();
										F((e) => w(n, e), [() => r()("loginDialog.nostrconnect_bunker_tab")]), y(e, n);
									},
									$$slots: { default: !0 }
								});
							}), y(e, n);
						},
						$$slots: { default: !0 }
					});
				});
				var c = A(a, 2), l = (e) => {
					var t = z(), n = I(t);
					_(n, () => J, (e, t) => {
						t(e, {
							value: "qr",
							class: "remote-signer-panel nostrconnect-panel",
							children: (e, t) => {
								var n = ti(), a = I(n), o = (e) => {
									var t = or(), n = R(t);
									{
										let e = V(() => r()("loginDialog.nostrconnect_qr_alt"));
										ot(n, {
											get value() {
												return g();
											},
											get label() {
												return N(e);
											}
										});
									}
									b(t), y(e, t);
								}, c = (e) => {
									var t = sr(), n = R(t);
									s(n, {
										text: !0,
										showLoader: !0
									}), b(t), y(e, t);
								};
								T(a, (e) => {
									g() ? e(o) : N($) && e(c, 1);
								});
								var l = A(a, 2), u = R(l), d = R(u);
								O(d);
								var f = A(d, 2);
								{
									let e = V(() => r()("common.copySuccess")), t = V(() => N($) || !g()), n = V(() => N(ct) ? r()("loginDialog.nostrconnect_copied") : r()("loginDialog.nostrconnect_copy"));
									i(f, {
										type: "button",
										variant: "copy",
										shape: "square",
										contentLayout: "icon",
										onClick: ea,
										get floatingMessage() {
											return N(e);
										},
										get disabled() {
											return N(t);
										},
										className: "nostrconnect-copy-btn",
										get ariaLabel() {
											return N(n);
										},
										"data-testid": "nostrconnect-copy-button",
										children: (e, t) => {
											var n = cr();
											y(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								b(u), b(l);
								var p = A(l, 2), ee = R(p), te = (e) => {
									var t = E();
									F((e) => w(t, e), [() => r()("loginDialog.nostrconnect_preparing")]), y(e, t);
								}, _ = (e) => {
									{
										let t = V(() => r()("loginDialog.nostrconnect_opening_signer"));
										s(e, {
											get text() {
												return N(t);
											},
											showLoader: !0
										});
									}
								}, v = (e) => {
									{
										let t = V(() => r()("loginDialog.nostrconnect_handshake_started"));
										s(e, {
											get text() {
												return N(t);
											},
											showLoader: !0
										});
									}
								}, ne = (e) => {
									var t = E();
									F((e) => w(t, e), [() => r()("loginDialog.nostrconnect_waiting")]), y(e, t);
								}, ie = (e) => {
									var t = E();
									F((e) => w(t, e), [() => r()("loginDialog.nostrconnect_idle")]), y(e, t);
								};
								T(ee, (e) => {
									N($) ? e(te) : N(ut) ? e(_, 1) : N(cn) ? e(v, 2) : m() ? e(ne, 3) : e(ie, -1);
								}), b(p);
								var x = A(p, 2), D = R(x), ae = R(D), oe = R(ae), k = M(oe, !0), j = A(oe, 2);
								{
									let e = V(() => r()("loginDialog.nostrconnect_relay_settings_description"));
									Z(j, {
										side: "top",
										sideOffset: 8,
										get ariaLabel() {
											return N(e);
										},
										children: (e, t) => {
											var n = lr(), i = R(n), a = M(i, !0), o = A(i, 2), s = M(o, !0), c = A(o, 2), l = M(c, !0);
											b(n), F((e, t, n) => {
												w(a, e), w(s, t), w(l, n);
											}, [
												() => r()("loginDialog.nostrconnect_relay_hint"),
												() => r()("loginDialog.nostrconnect_relay_update_hint"),
												() => r()("loginDialog.nostrconnect_relay_switch_hint")
											]), y(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								b(ae), b(D);
								var P = A(D, 2);
								S(P, 21, () => N(X), G, (e, t, n) => {
									var a = dr(), o = R(a);
									O(o);
									var s = A(o, 2);
									{
										let e = V(() => r()("loginDialog.nostrconnect_remove_relay")), a = V(() => N(X).length === 1 && !N(t).trim());
										i(s, {
											type: "button",
											variant: "close",
											shape: "square",
											className: "nostrconnect-remove-relay-btn",
											get ariaLabel() {
												return N(e);
											},
											onClick: () => li(n),
											get disabled() {
												return N(a);
											},
											children: (e, t) => {
												var n = ur();
												y(e, n);
											},
											$$slots: { default: !0 }
										});
									}
									b(a), F((e) => {
										C(o, N(t)), H(o, "placeholder", e);
									}, [() => r()("loginDialog.nostrconnect_relay_placeholder")]), h("input", o, (e) => si(n, e.currentTarget.value)), y(e, a);
								}), b(P);
								var L = A(P, 2), z = R(L);
								i(z, {
									type: "button",
									variant: "primary",
									className: "nostrconnect-relay-action",
									onClick: di,
									get disabled() {
										return N(un);
									},
									"data-testid": "nostrconnect-regenerate",
									children: (e, t) => {
										re();
										var n = E();
										F((e) => w(n, e), [() => r()("loginDialog.nostrconnect_generate")]), y(e, n);
									},
									$$slots: { default: !0 }
								});
								var B = A(z, 2);
								i(B, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: ci,
									children: (e, t) => {
										re();
										var n = E();
										F((e) => w(n, e), [() => r()("loginDialog.nostrconnect_add_relay")]), y(e, n);
									},
									$$slots: { default: !0 }
								});
								var se = A(B, 2);
								i(se, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: ui,
									"data-testid": "nostrconnect-reset-relays",
									children: (e, t) => {
										re();
										var n = E();
										F((e) => w(n, e), [() => r()("loginDialog.nostrconnect_reset_relays")]), y(e, n);
									},
									$$slots: { default: !0 }
								}), b(L), b(x);
								var ce = A(x, 2), U = (e) => {
									var t = ei(), n = M(t, !0);
									F(() => w(n, N(na))), y(e, t);
								};
								T(ce, (e) => {
									N(na) && e(U);
								}), F((e) => {
									C(d, g() || ""), H(d, "title", g() || ""), w(k, e);
								}, [() => r()("loginDialog.nostrconnect_edit_relays")]), y(e, n);
							},
							$$slots: { default: !0 }
						});
					}), y(e, t);
				}, u = (e) => {
					var t = z(), n = I(t);
					_(n, () => J, (e, t) => {
						t(e, {
							value: "bunker",
							class: "remote-signer-panel bunker-panel",
							children: (e, t) => {
								var n = ri(), a = R(n), c = R(a), l = R(c);
								O(l), oe(l, (e) => W(Q, e), () => N(Q));
								var u = A(l, 2), d = (e) => {
									i(e, {
										variant: "secondary",
										type: "button",
										className: "clear-input-btn",
										get ariaLabel() {
											return N(x);
										},
										onClick: er,
										get onmousedown() {
											return o;
										},
										get ontouchstart() {
											return o;
										},
										get disabled() {
											return f();
										},
										children: (e, t) => {
											var n = ni();
											y(e, n);
										},
										$$slots: { default: !0 }
									});
								};
								T(u, (e) => {
									N(k).length > 0 && e(d);
								}), b(c);
								var p = A(c, 2);
								{
									let e = V(() => f() ? "loading" : "");
									i(p, {
										variant: "primary",
										shape: "square",
										type: "submit",
										get disabled() {
											return f();
										},
										get className() {
											return `bunker-connect-btn u-control ${N(e) ?? ""}`;
										},
										children: (e, t) => {
											var n = z(), i = I(n), a = (e) => {
												s(e, { showLoader: !0 });
											}, o = (e) => {
												var t = E();
												F((e) => w(t, e), [() => r()("loginDialog.bunker_connect")]), y(e, t);
											};
											T(i, (e) => {
												f() ? e(a) : e(o, -1);
											}), y(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								b(a);
								var m = A(a, 2), ee = (e) => {
									var t = ei(), n = M(t, !0);
									F(() => w(n, N(nr))), y(e, t);
								};
								T(m, (e) => {
									N(nr) && e(ee);
								}), b(n), F(() => {
									C(l, N(k)), l.disabled = f();
								}), ae("submit", n, (e) => {
									e.preventDefault(), ir();
								}), h("input", l, dn), y(e, n);
							},
							$$slots: { default: !0 }
						});
					}), y(e, t);
				};
				T(c, (e) => {
					N(j) === "qr" ? e(l) : e(u, -1);
				}), y(e, n);
			},
			$$slots: { default: !0 }
		});
	}), b(sa), b(aa);
	var da = A(aa, 2);
	n(da, {
		get show() {
			return N(lt);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = ii(), i = M(n, !0);
			F((e) => w(i, e), [() => r()("loginDialog.nostrconnect_direct_open_hint")]), y(e, n);
		},
		$$slots: { default: !0 }
	}), F((e) => w(la, e), [() => r()("loginDialog.nostrconnect_input_title")]), y(e, ia);
	var eo = P(ra);
	return d(), eo;
}
x(["input"]);
var ci = /^\s*(nsec1|ncryptsec1)/i, li = v("<span></span>"), ui = v("<input class=\"secret-input u-control\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\" minlength=\"63\"/>"), di = v("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), ea = v("<div class=\"input-shell\"><!> <!></div>"), ta = v("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>"), na = v("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <!> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), ra = v("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), ia = v("<p class=\"storage-hint svelte-avbusb\"> </p>"), aa = v("<fieldset class=\"key-storage svelte-avbusb\"><legend class=\"svelte-avbusb\"> </legend> <!> <!></fieldset>"), oa = v("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPassword\" name=\"secretKeyPassword\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), sa = v("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPasswordConfirm\" name=\"secretKeyPasswordConfirm\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), ca = v("<div class=\"password-fields svelte-avbusb\"><!> <!></div>"), la = v("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), ua = v("<div><div class=\"secret-heading-row svelte-avbusb\"><!> <div class=\"secret-heading-text svelte-avbusb\"><h3 class=\"svelte-avbusb\"> </h3> <p class=\"secret-heading-hint svelte-avbusb\"> </p></div></div> <form novalidate=\"\"><div class=\"secret-input-row\"><!></div> <!> <!> <!> <!></form></div>"), da = {
	hash: "svelte-avbusb",
	code: "\n    /* A panel that matches the login method cards above it. */.secret-key-section.svelte-avbusb,\n    .public-key-section.svelte-avbusb {display:flex;flex-direction:column;width:100%;box-sizing:border-box;gap:12px;padding:12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);text-align:start;}.secret-heading-row.svelte-avbusb {display:flex;gap:12px;align-items:center;width:100%;}.secret-heading-text.svelte-avbusb {display:flex;flex-direction:column;gap:2px;min-width:0;}.secret-heading-row.svelte-avbusb h3:where(.svelte-avbusb) {margin:0;font-size:1.05rem;font-weight:600;line-height:1.3;}.secret-heading-hint.svelte-avbusb {margin:0;color:var(--text-light);font-size:0.85rem;line-height:1.35;overflow-wrap:anywhere;}.public-key-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.key-storage.svelte-avbusb {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 0;padding:0;border:none;text-align:start;}.key-storage.svelte-avbusb legend:where(.svelte-avbusb) {padding:0;margin-bottom:6px;color:var(--text-light);font-size:0.85rem;font-weight:600;}\n\n    /* Each storage choice is a selectable row; the chosen one is highlighted. */.storage-option.svelte-avbusb {display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;box-sizing:border-box;background:var(--dialog-bg);border:1px solid var(--border-hr);cursor:pointer;overflow-wrap:anywhere;transition:border-color 0.15s,\n            background-color 0.15s;&:has(input:where(.svelte-avbusb):checked) {border-color:var(--theme);background:color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);}input:where(.svelte-avbusb) {flex:none;margin:0;accent-color:var(--theme);}}.key-storage.svelte-avbusb:disabled .storage-option:where(.svelte-avbusb) {cursor:default;opacity:0.6;}.storage-hint.svelte-avbusb {margin:2px 0 0;color:var(--text-light);font-size:0.85rem;}.password-fields.svelte-avbusb {display:flex;flex-direction:column;gap:8px;width:100%;}.password-input.svelte-avbusb {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.secret-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function eo(e, n) {
	te(n, !0), ne(e, da);
	let c = () => se(a, "$_", u), [u, f] = L(), m = [], ee = [], _ = B(n, "secretKey", 15), v = B(n, "isSavingSecretKey", 15, !1), re = B(n, "passkeyStorageAvailable", 3, !1), x = U(null), S = U(null), C = U(null), D = U(""), G = U("plain"), K = U("encrypted"), q = U(""), J = U(""), le = U(!1), Y = U(!1), Z = V(() => n.publicKeyOnly ? null : l(_()) ? "ncryptsec" : /^\s*nsec1/i.test(_()) ? "nsec" : null), de = V(() => N(Z) === "ncryptsec" || N(Z) === "nsec" && N(G) === "encrypted"), et = V(() => N(Z) === "nsec" && N(G) === "encrypted"), tt = V(() => N(Z) === "nsec" && N(G) === "passkey" ? c()("loginDialog.storage_passkey_hint") : N(Z) === "nsec" && N(G) === "encrypted" || N(Z) === "ncryptsec" && N(K) === "encrypted" ? c()("loginDialog.storage_encrypted_hint") : N(Z) === "nsec" && N(G) === "none" || N(Z) === "ncryptsec" && N(K) === "none" ? c()("loginDialog.storage_none_hint") : ""), nt = V(() => c()("clearInput") === "clearInput" ? "入力内容を消去" : c()("clearInput")), rt = V(() => n.open && N(le)), it = V(() => n.open && N(Y));
	ue(() => n.open, () => {
		W(D, ""), ot(), W(G, "plain"), W(K, "encrypted"), W(le, !1), W(Y, !1);
	});
	function at(e) {
		n.publicKeyOnly || st(e, _());
	}
	function ot() {
		W(q, ""), W(J, "");
	}
	function ut() {
		return N(S)?.setCustomValidity(""), N(C)?.setCustomValidity(""), !N(de) || !N(S) ? !0 : N(q) ? N(et) ? p(N(q)) ? N(C) && N(q) !== N(J) ? (N(C).setCustomValidity(c()("loginDialog.password_mismatch")), N(C).reportValidity(), !1) : !0 : (N(S).setCustomValidity(c()("loginDialog.password_too_short", { values: { min: 8 } })), N(S).reportValidity(), !1) : !0 : (N(S).setCustomValidity(c()("loginDialog.password_required")), N(S).reportValidity(), !1);
	}
	ce(() => {
		_() !== void 0 && N(x) && !_() && N(x).setCustomValidity("");
	});
	function dt() {
		_(""), W(D, ""), N(x)?.setCustomValidity(""), N(x)?.focus({ preventScroll: !0 });
	}
	let en = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed",
		"passkey_unsupported"
	]), tn = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]);
	function nn(e) {
		let { code: t, detail: n } = d(e);
		return ct(rn(t), n);
	}
	function rn(e) {
		return e === "invalid_public_key" || e === "public_key_account_already_registered" || tn.has(e) ? c()(`loginDialog.${e}`) : en.has(e) ? c()(`passkeyCreate.${e}`) : e === "password_too_short" ? c()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "invalid_secret" ? c()("loginDialog.invalid_secret") : c()("loginDialog.secret_login_failed");
	}
	async function an() {
		if (!v()) {
			if (n.onBeforeSubmit?.(), W(D, ""), n.publicKeyOnly) {
				if (!N(x) || !t(N(x).value)) {
					ci.test(N(x)?.value ?? "") && _(""), W(D, c()("loginDialog.public_key_only"), !0);
					return;
				}
			} else if (N(x) && !t(N(x).value)) {
				let e = N(x).validity, t = N(x).value ?? "";
				if (e.valueMissing) {
					N(x).setCustomValidity(c()("loginDialog.secret_key_required")), N(x).reportValidity();
					return;
				}
				if (l(t)) {
					if (!r(t)) {
						N(x).setCustomValidity(c()("loginDialog.invalid_ncryptsec")), N(x).reportValidity();
						return;
					}
					if (N(x).setCustomValidity(""), !ut()) return;
					await on({
						storage: N(K),
						password: N(q)
					});
					return;
				}
				if (!t.startsWith("nsec1")) {
					N(x).setCustomValidity(c()("loginDialog.secret_must_start_nsec1")), N(x).reportValidity();
					return;
				}
				if (t.length !== 63) {
					t.length < 63 ? N(x).setCustomValidity(c()("loginDialog.secret_too_short")) : N(x).setCustomValidity(c()("loginDialog.secret_too_long")), N(x).reportValidity();
					return;
				}
				if (!n.isValid) {
					N(x).setCustomValidity(c()("loginDialog.invalid_secret")), N(x).reportValidity();
					return;
				}
				if (N(x).setCustomValidity(""), !ut()) return;
				await on({
					storage: N(G),
					password: N(G) === "encrypted" ? N(q) : void 0
				});
				return;
			}
			await on({});
		}
	}
	async function on(e) {
		v(!0);
		try {
			let t = await n.onSave?.(e);
			t ? W(D, nn(t), !0) : ot();
		} catch {
			W(D, c()("loginDialog.secret_login_failed"), !0);
		} finally {
			v(!1);
		}
	}
	var sn = ua(), $ = R(sn), cn = R($);
	X(cn, {
		children: (e, t) => {
			var r = li();
			F(() => g(r, 1, ie(n.publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"), "svelte-avbusb")), y(e, r);
		},
		$$slots: { default: !0 }
	});
	var ln = A(cn, 2), un = R(ln), dn = M(un, !0), er = A(un, 2), tr = M(er, !0);
	b(ln), b($);
	var nr = A($, 2), rr = R(nr);
	{
		let e = (e) => {
			var t = ui();
			O(t), H(t, "spellcheck", !1), oe(t, (e) => W(x, e), () => N(x)), F((e) => {
				H(t, "type", n.publicKeyOnly || N(rt) ? "text" : "password"), H(t, "placeholder", n.publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."), H(t, "id", n.publicKeyOnly ? "publicKeyLogin" : "secretKey"), H(t, "name", n.publicKeyOnly ? "publicKeyLogin" : "secretKey"), H(t, "autocomplete", n.publicKeyOnly ? "off" : "current-password"), H(t, "title", e);
			}, [() => n.publicKeyOnly ? c()("loginDialog.hint_input_public_key") : c()("loginDialog.hint_input_secret")]), ae("input", t, at, !0), h("change", t, at), h("input", t, () => {
				W(D, ""), N(x)?.value || ot(), N(x)?.setCustomValidity(""), n.publicKeyOnly && ci.test(N(x)?.value ?? "") && (_(""), N(x) && (N(x).value = ""), W(D, c()("loginDialog.public_key_only"), !0));
			}), k(t, _), y(e, t);
		};
		var ir = R(rr), ar = (t) => {
			var n = ea(), r = R(n);
			e(r);
			var a = A(r, 2), s = (e) => {
				i(e, {
					variant: "secondary",
					type: "button",
					className: "clear-input-btn",
					get ariaLabel() {
						return N(nt);
					},
					onClick: dt,
					get onmousedown() {
						return o;
					},
					get ontouchstart() {
						return o;
					},
					children: (e, t) => {
						var n = di();
						y(e, n);
					},
					$$slots: { default: !0 }
				});
			};
			T(a, (e) => {
				_().length > 0 && e(s);
			}), b(n), y(t, n);
		}, or = (t) => {
			{
				let n = V(() => c()("unlockDialog.show_secret_key"));
				lt(t, {
					get showLabel() {
						return N(n);
					},
					get shown() {
						return N(le);
					},
					set shown(e) {
						W(le, e, !0);
					},
					children: (t, n) => {
						e(t);
					},
					$$slots: { default: !0 }
				});
			}
		};
		T(ir, (e) => {
			n.publicKeyOnly ? e(ar) : e(or, -1);
		}), b(rr);
	}
	var sr = A(rr, 2), cr = (e) => {
		var t = aa(), n = R(t), r = M(n, !0), i = A(n, 2), a = (e) => {
			var t = na(), n = I(t), r = R(n);
			O(r), r.value = r.__value = "plain";
			var i = A(r);
			b(n);
			var a = A(n, 2), o = R(a);
			O(o), o.value = o.__value = "encrypted";
			var s = A(o);
			b(a);
			var l = A(a, 2), u = (e) => {
				var t = ta(), n = R(t);
				O(n), n.value = n.__value = "passkey";
				var r = A(n);
				b(t), F((e) => w(r, ` ${e ?? ""}`), [() => c()("loginDialog.storage_passkey")]), j(m, [], n, () => N(G), (e) => W(G, e)), y(e, t);
			};
			T(l, (e) => {
				re() && e(u);
			});
			var d = A(l, 2), f = R(d);
			O(f), f.value = f.__value = "none";
			var p = A(f);
			b(d), F((e, t, n) => {
				w(i, ` ${e ?? ""}`), w(s, ` ${t ?? ""}`), w(p, ` ${n ?? ""}`);
			}, [
				() => c()("loginDialog.storage_plain"),
				() => c()("loginDialog.storage_encrypted"),
				() => c()("loginDialog.storage_none")
			]), j(m, [], r, () => N(G), (e) => W(G, e)), j(m, [], o, () => N(G), (e) => W(G, e)), j(m, [], f, () => N(G), (e) => W(G, e)), y(e, t);
		}, o = (e) => {
			var t = ra(), n = I(t), r = R(n);
			O(r), r.value = r.__value = "encrypted";
			var i = A(r);
			b(n);
			var a = A(n, 2), o = R(a);
			O(o), o.value = o.__value = "none";
			var s = A(o);
			b(a), F((e, t) => {
				w(i, ` ${e ?? ""}`), w(s, ` ${t ?? ""}`);
			}, [() => c()("loginDialog.storage_keep_encrypted"), () => c()("loginDialog.storage_none")]), j(ee, [], r, () => N(K), (e) => W(K, e)), j(ee, [], o, () => N(K), (e) => W(K, e)), y(e, t);
		};
		T(i, (e) => {
			N(Z) === "nsec" ? e(a) : e(o, -1);
		});
		var s = A(i, 2), l = (e) => {
			var t = ia(), n = M(t, !0);
			F(() => w(n, N(tt))), y(e, t);
		};
		T(s, (e) => {
			N(tt) && e(l);
		}), b(t), F((e) => {
			t.disabled = v(), w(r, e);
		}, [() => c()("loginDialog.storage_label")]), y(e, t);
	};
	T(sr, (e) => {
		N(Z) && e(cr);
	});
	var lr = A(sr, 2), ur = (e) => {
		var t = ca(), n = R(t);
		{
			let e = V(() => c()("loginDialog.show_password"));
			lt(n, {
				get showLabel() {
					return N(e);
				},
				get shown() {
					return N(Y);
				},
				set shown(e) {
					W(Y, e, !0);
				},
				children: (e, t) => {
					var n = oa();
					O(n), H(n, "spellcheck", !1), oe(n, (e) => W(S, e), () => N(S)), F((e, t) => {
						H(n, "type", N(it) ? "text" : "password"), H(n, "autocomplete", N(et) ? "new-password" : "current-password"), H(n, "placeholder", e), H(n, "aria-label", t), n.disabled = v();
					}, [() => c()("loginDialog.password"), () => c()("loginDialog.password")]), ae("input", n, (e) => Q(e, N(q)), !0), h("change", n, (e) => Q(e, N(q))), h("input", n, () => N(S)?.setCustomValidity("")), k(n, () => N(q), (e) => W(q, e)), y(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var r = A(n, 2), i = (e) => {
			{
				let t = V(() => c()("loginDialog.show_password"));
				lt(e, {
					get showLabel() {
						return N(t);
					},
					get shown() {
						return N(Y);
					},
					set shown(e) {
						W(Y, e, !0);
					},
					children: (e, t) => {
						var n = sa();
						O(n), H(n, "spellcheck", !1), oe(n, (e) => W(C, e), () => N(C)), F((e, t) => {
							H(n, "type", N(it) ? "text" : "password"), H(n, "placeholder", e), H(n, "aria-label", t), n.disabled = v();
						}, [() => c()("loginDialog.password_confirm"), () => c()("loginDialog.password_confirm")]), ae("input", n, (e) => Q(e, N(J)), !0), h("change", n, (e) => Q(e, N(J))), h("input", n, () => N(C)?.setCustomValidity("")), k(n, () => N(J), (e) => W(J, e)), y(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		};
		T(r, (e) => {
			N(et) && e(i);
		}), b(t), y(e, t);
	};
	T(lr, (e) => {
		N(de) && e(ur);
	});
	var dr = A(lr, 2), ei = (e) => {
		var t = la(), n = M(t, !0);
		F(() => w(n, N(D))), y(e, t);
	};
	T(dr, (e) => {
		N(D) && e(ei);
	});
	var ti = A(dr, 2);
	{
		let e = V(() => v() ? "loading" : "");
		i(ti, {
			variant: "primary",
			shape: "square",
			type: "submit",
			get disabled() {
				return v();
			},
			get className() {
				return `save-btn u-control ${N(e) ?? ""}`;
			},
			children: (e, t) => {
				var n = z(), r = I(n), i = (e) => {
					s(e, { showLoader: !0 });
				}, a = (e) => {
					var t = E();
					F((e) => w(t, e), [() => c()("loginDialog.submit_login")]), y(e, t);
				};
				T(r, (e) => {
					v() ? e(i) : e(a, -1);
				}), y(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	b(nr), b(sn), F((e, t) => {
		g(sn, 1, ie(n.publicKeyOnly ? "public-key-section" : "secret-key-section"), "svelte-avbusb"), w(dn, e), w(tr, t);
	}, [() => n.publicKeyOnly ? c()("loginDialog.input_public_key") : c()("loginDialog.login_with_secret"), () => n.publicKeyOnly ? c()("loginDialog.hint_input_public_key") : c()("loginDialog.hint_input_secret")]), ae("submit", nr, function(e) {
		n.onBeforeSubmit?.(), e.preventDefault(), an();
	}), y(e, sn), P(), f();
}
x(["change", "input"]);
var to = v("<div><span style=\"word-break:break-all\"> </span></div>"), no = v("<div class=\"toast npub-toast svelte-1vy8d2x\"><!> <!></div>"), ro = v("<div class=\"divider svelte-1vy8d2x\"><span class=\"svelte-1vy8d2x\"> </span></div> <!>", 1), io = v("<!> <div class=\"login-body login-page svelte-1vy8d2x\"><p class=\"login-page-hint svelte-1vy8d2x\"> </p> <div><div class=\"login-method-list svelte-1vy8d2x\"><fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!> <!></fieldset> <!> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div></div>", 1), ao = v("<!> <!>", 1), oo = {
	hash: "svelte-1vy8d2x",
	code: ".existing-login-methods.svelte-1vy8d2x {display:contents;}.login-method-list.svelte-1vy8d2x {display:flex;flex-direction:column;gap:10px;width:100%;}\n\n    /* Each login method is a card: icon tile, name and description, arrow. */.ehagaki-app-root .login-dialog button.login-method-card {--btn-bg: var(--dialog-bg2);justify-content:flex-start;gap:12px;min-height:68px;padding:10px 12px;border:1px solid var(--border-hr);color:var(--text);text-align:start;transition:border-color 0.15s,\n            background-color 0.15s;}\n\n    @media (hover: hover) and (pointer: fine) {.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n    }.ehagaki-app-root .login-dialog button.login-method-card:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}\n\n    /* A method that cannot be used here is shown small and gray. */.ehagaki-app-root .login-dialog button.login-method-card.unavailable {--btn-bg: transparent;min-height:56px;border-style:dashed;opacity:1;}.login-dialog button.login-method-card.unavailable .icon-tile {background:var(--dialog-bg2);}.login-dialog button.login-method-card.unavailable .method-icon {--svg: var(--text-light);}.login-dialog button.login-method-card.unavailable .btn-text {color:var(--text-light);font-size:0.95rem;}.login-dialog form {width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;}\n\n    /* トースト用スタイル */.toast.svelte-1vy8d2x {position:fixed;top:0px;left:50%;translate:-50% 0;display:flex;width:100%;max-width:500px;background:var(--dialog-bg);color:var(--text);border-radius:0 0 var(--radius) var(--radius);z-index:101;font-family:monospace;font-size:1rem;line-height:1.2;word-break:break-all;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 14px 14px;margin-bottom:8px;}\n    @keyframes svelte-1vy8d2x-toast-fadein {\n        from {\n            opacity: 0;\n            translate: -50% -10px;\n        }\n        to {\n            opacity: 0.98;\n            translate: -50% 0;\n        }\n    }\n\n    /* Shared by the login method sections in ./login/. */.login-dialog .parent-client-feedback,\n    .login-dialog .section-feedback {font-size:0.95rem;text-align:center;}.login-dialog .parent-client-feedback.info,\n    .login-dialog .section-feedback.info {color:var(--text-light);}.login-dialog .parent-client-feedback.error,\n    .login-dialog .section-feedback.error {background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));}.login-dialog .secret-input-row,\n    .login-dialog .bunker-input-row {display:flex;gap:6px;width:100%;flex:none;}.login-dialog .input-shell {position:relative;display:flex;align-items:center;flex:1;min-width:0;}.login-dialog .secret-input,\n    .login-dialog .bunker-input {font-family:monospace;font-size:1rem;padding:0.6rem 3.25rem 0.6rem 0.6rem;background-color:var(--btn-bg);border:none;flex:1;min-width:0;}.ehagaki-app-root button.clear-input-btn {position:absolute;inset:50% auto 50% auto;right:2px;transform:translateY(-50%);width:46px;min-width:46px;height:46px;min-height:46px;padding:0;display:inline-flex;align-items:center;justify-content:center;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);flex:0 0 auto;z-index:1;}.ehagaki-app-root button.clear-input-btn:hover:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:active:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:focus-visible,\n    .ehagaki-app-root button.clear-input-btn:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.clear-input-btn:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.login-dialog .clear-input-icon {width:24px;height:24px;mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 600px) {.login-dialog .bunker-input-row,\n        .login-dialog .secret-input-row {flex-direction:column;}\n    }.login-body.svelte-1vy8d2x {display:flex;flex-direction:column;width:100%;}\n\n    /* ログインのページ: 余白は自分で持ち、見出し行をパネルの端まで広げる */.login-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.login-page.svelte-1vy8d2x {container-type:inline-size;padding:16px;}.login-page-hint.svelte-1vy8d2x {margin:0 0 16px;color:var(--text-light);font-size:0.9rem;}\n\n    /*\n     * パネルが広いときは、署名アプリなどの方法と鍵の入力を左右に並べ、\n     * 「または」は縦の区切りにする\n     */\n    @container (min-width: 640px) {.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:start;column-gap:20px;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) {flex-direction:column;align-self:stretch;width:auto;margin:0;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::before,\n        .login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::after {width:1px;height:auto;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) span:where(.svelte-1vy8d2x) {padding:10px 0;}\n    }.divider.svelte-1vy8d2x {display:flex;align-items:center;text-align:center;margin:18px 0 14px;width:100%;}.divider.svelte-1vy8d2x::before,\n    .divider.svelte-1vy8d2x::after {content:\"\";flex:1;height:1px;background:var(--border-hr);}.divider.svelte-1vy8d2x span:where(.svelte-1vy8d2x) {color:var(--text-light);padding:0 12px;font-size:0.85rem;}input.u-control, button.u-control {min-height:50px;min-width:60px;width:100%;display:inline-flex;align-items:center;}\n\n    @media (min-width: 601px) {.bunker-connect-btn.u-control {width:120px;}\n    }"
};
function so(e, t) {
	te(t, !0), ne(e, oo);
	let n = () => se(a, "$_", r), [r, i] = L(), o = B(t, "show", 15, !1), s = B(t, "secretKey", 15), c = B(t, "nosskeyBusy", 3, !1), l = B(t, "isParentClientAvailable", 3, !1), u = B(t, "isLoadingParentClient", 3, !1), d = B(t, "isNip07ExtensionAvailable", 3, !1), p = B(t, "isLoadingNip07", 3, !1), h = B(t, "isLoadingNip46", 3, !1), _ = B(t, "isPreparingNip46NostrConnect", 3, !1), v = B(t, "isWaitingNip46NostrConnect", 3, !1), re = B(t, "isHandshakeStartedNip46NostrConnect", 3, !1), ie = B(t, "nip46NostrConnectUri", 3, null), x = B(t, "nip46NostrConnectErrorMessage", 3, ""), S = B(t, "initialNostrConnectRelayCandidates", 19, () => []), C = B(t, "isAddAccountMode", 3, !1), E = B(t, "onBack", 3, void 0), D = B(t, "localNsecAuthEnabled", 3, !0), O = B(t, "publicKeyAuthEnabled", 3, !0), ae = B(t, "passkeyStorageAvailable", 3, !1), k = V(() => !D() && O());
	function j() {
		return !c() && (o(!1), t.onClose?.(), !0);
	}
	f(() => o(), j, !0);
	let z = new m(), H = V(() => z.isValid), G = V(() => z.npub), K = V(() => z.nprofile), q = U(!1), J = U(void 0);
	function le() {
		N(J)?.cleanupNostrConnectDirectOpenState();
	}
	ue(() => o(), () => {
		s("");
	}), ce(() => {
		s() !== void 0 && z.setNsec(N(k) && ci.test(s()) ? "" : s());
	});
	var X = { requestClose: function() {
		return !o() || j();
	} }, Z = ao(), de = I(Z), et = (e) => {
		var t = no(), n = R(t), r = (e) => {
			var t = to(), n = R(t), r = M(n, !0);
			b(t), F(() => w(r, N(G))), y(e, t);
		};
		T(n, (e) => {
			N(G) && e(r);
		});
		var i = A(n, 2), a = (e) => {
			var t = to(), n = R(t), r = M(n, !0);
			b(t), F(() => w(r, N(K))), y(e, t);
		};
		T(i, (e) => {
			N(K) && e(a);
		}), b(t), y(e, t);
	};
	T(de, (e) => {
		(N(G) || N(K)) && e(et);
	});
	var tt = A(de, 2);
	{
		let e = V(() => C() ? n()("loginDialog.add_account_title") : D() ? n()("loginDialog.input_secret") : n()("app.login")), r = V(() => C() ? n()("loginDialog.add_account_hint") : D() ? n()("loginDialog.hint_input_secret") : n()("loginDialog.login_methods_hint"));
		ee(tt, {
			onOpenChange: (e) => !e && j(),
			onInteractOutside: (e) => {
				c() && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				c() && e.preventDefault();
			},
			get title() {
				return N(e);
			},
			get description() {
				return N(r);
			},
			contentClass: "login-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return o();
			},
			set open(e) {
				o(e);
			},
			children: (e, r) => {
				var i = io(), a = I(i), f = (e) => {
					{
						let t = V(() => n()("loginDialog.add_account_title")), r = V(() => n()("loginDialog.back_to_profile"));
						Y(e, {
							get title() {
								return N(t);
							},
							get onBack() {
								return E();
							},
							get backLabel() {
								return N(r);
							}
						});
					}
				}, m = (e) => {
					{
						let t = V(() => n()("app.login"));
						Y(e, { get title() {
							return N(t);
						} });
					}
				};
				T(a, (e) => {
					C() ? e(f) : e(m, -1);
				});
				var ee = A(a, 2), te = R(ee), ne = M(te, !0), j = A(te, 2);
				let P;
				var L = R(j), z = R(L), B = R(z), se = (e) => {
					$(e, {
						get open() {
							return o();
						},
						get isLoadingParentClient() {
							return u();
						},
						get onParentClientLogin() {
							return t.onParentClientLogin;
						},
						onBeforeLogin: le
					});
				};
				T(B, (e) => {
					l() && e(se);
				}), dn(A(B, 2), {
					get open() {
						return o();
					},
					get isNip07Available() {
						return d();
					},
					get isLoadingNip07() {
						return p();
					},
					get onNip07Login() {
						return t.onNip07Login;
					},
					onBeforeLogin: le
				}), b(z);
				var ce = A(z, 2), U = (e) => {
					{
						let n = V(() => c() || p() || h() || N(q));
						ir(e, {
							get nosskeyBusy() {
								return c();
							},
							get disabled() {
								return N(n);
							},
							get onNosskeyLogin() {
								return t.onNosskeyLogin;
							},
							get onCancelNosskeyLogin() {
								return t.onCancelNosskeyLogin;
							}
						});
					}
				};
				T(ce, (e) => {
					t.onNosskeyLogin && e(U);
				});
				var G = A(ce, 2), K = R(G);
				oe(si(K, {
					get open() {
						return o();
					},
					get onNip46Login() {
						return t.onNip46Login;
					},
					get onNostrConnectStart() {
						return t.onNostrConnectStart;
					},
					get onNostrConnectCancel() {
						return t.onNostrConnectCancel;
					},
					get isLoadingNip46() {
						return h();
					},
					get isPreparingNip46NostrConnect() {
						return _();
					},
					get isWaitingNip46NostrConnect() {
						return v();
					},
					get isHandshakeStartedNip46NostrConnect() {
						return re();
					},
					get nip46NostrConnectUri() {
						return ie();
					},
					get nip46NostrConnectErrorMessage() {
						return x();
					},
					get initialNostrConnectRelayCandidates() {
						return S();
					}
				}), (e) => W(J, e, !0), () => N(J)), b(G), b(L);
				var X = A(L, 2), ue = R(X), Z = (e) => {
					var r = ro(), i = I(r), a = R(i), c = M(a, !0);
					b(i), eo(A(i, 2), {
						get open() {
							return o();
						},
						get isValid() {
							return N(H);
						},
						get publicKeyOnly() {
							return N(k);
						},
						get onSave() {
							return t.onSave;
						},
						onBeforeSubmit: le,
						get passkeyStorageAvailable() {
							return ae();
						},
						get secretKey() {
							return s();
						},
						set secretKey(e) {
							s(e);
						},
						get isSavingSecretKey() {
							return N(q);
						},
						set isSavingSecretKey(e) {
							W(q, e, !0);
						}
					}), F((e) => w(c, e), [() => n()("common.or")]), y(e, r);
				};
				T(ue, (e) => {
					(D() || O()) && e(Z);
				}), b(X), b(j), b(ee), F((e) => {
					w(ne, e), P = g(j, 1, "login-columns svelte-1vy8d2x", null, P, { "has-key-section": D() || O() }), z.disabled = c(), G.disabled = c(), X.disabled = c();
				}, [() => C() ? n()("loginDialog.add_account_hint") : n()("loginDialog.login_methods_hint")]), y(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	y(e, Z);
	var nt = P(X);
	return i(), nt;
}
export { so as default };

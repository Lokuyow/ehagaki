import { Gc as e, Ia as t, La as n, Ra as r, Sc as i, Yr as a, _c as o, ca as s, gc as c, hc as l, pa as u, pc as d, ta as f, ui as p, vc as m, zt as ee } from "./App-UDTR5mux.js";
import { $ as te, At as ne, D as h, F as g, J as _, K as v, M as re, Mt as ie, Nt as y, O as ae, Q as b, R as x, S, U as C, V as w, Z as T, _t as E, b as D, et as oe, f as se, g as O, gt as k, h as A, ht as j, it as M, kt as N, lt as P, m as F, mt as I, o as L, pt as R, q as z, r as B, s as ce, ut as V, wt as H, x as U, xt as W, yt as G, z as K } from "./index-client-B10c4WQM.js";
import { i as q, n as J, r as le, t as Y } from "./tabs-trigger-DRGuNfGd.js";
import { t as X } from "./PanelPageHeader-BtPt-Dz6.js";
import { n as Z, t as ue } from "./useOnDialogOpen.svelte--gCka6Zs.js";
import { t as de } from "./InfoPopoverButton-Co2SK6pJ.js";
import { c as et, i as tt, l as nt, n as rt, o as it, s as at, t as ot } from "./nip46ConnectUiUtils-BvTRjJwN.js";
import { t as st } from "./QrCodeDisplay-vqHIj-K4.js";
import { t as ct } from "./passkeyErrorMessage-thPeKA4S.js";
var lt = _("<span></span>"), ut = _("<span class=\"method-description svelte-17x9ce7\"> </span>"), dt = _("<span class=\"method-arrow svg-icon svelte-17x9ce7\" aria-hidden=\"true\"></span>"), en = _("<!> <span class=\"method-text svelte-17x9ce7\"><span class=\"btn-text svelte-17x9ce7\"> </span> <!></span> <!>", 1), tn = {
	hash: "svelte-17x9ce7",
	code: ".method-icon.extension.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-657874656e73696f6e5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.passkey.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.remote-signer.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-736869656c645f6c6f636b65645f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.parent-client.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.method-text.svelte-17x9ce7 {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.method-text.svelte-17x9ce7 .btn-text:where(.svelte-17x9ce7) {color:var(--text);font-size:1.05rem;font-weight:600;line-height:1.3;overflow-wrap:anywhere;}.method-description.svelte-17x9ce7 {color:var(--text-light);font-size:0.85rem;font-weight:400;line-height:1.35;overflow-wrap:anywhere;}\n\n    @media (hover: hover) and (pointer: fine) {button.login-method-card:hover:not(:disabled) .method-arrow.svelte-17x9ce7 {translate:4px 0;}\n    }.method-arrow.svelte-17x9ce7 {transition:translate var(--motion-base) var(--ease-out);flex:0 0 auto;--svg: var(--text-light);--icon-size: 24px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function nn(e, t) {
	re(e, tn);
	let n = B(t, "showArrow", 3, !0);
	var r = en(), i = I(r);
	Z(i, {
		children: (e, n) => {
			var r = lt();
			P(() => h(r, 1, `method-icon svg-icon ${t.icon ?? ""}`, "svelte-17x9ce7")), v(e, r);
		},
		$$slots: { default: !0 }
	});
	var a = k(i, 2), o = R(a), s = j(o, !0), c = k(o, 2), l = (e) => {
		var n = ut(), r = j(n, !0);
		P(() => C(r, t.description)), v(e, n);
	};
	w(c, (e) => {
		t.description && e(l);
	}), y(a);
	var u = k(a, 2), d = (e) => {
		var t = dt();
		v(e, t);
	};
	w(u, (e) => {
		n() && e(d);
	}), P(() => C(s, t.title)), v(e, r);
}
var rn = _("<div class=\"parent-client-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), an = _("<div class=\"parent-client-section svelte-1tq6qf5\"><!> <!></div>"), on = {
	hash: "svelte-1tq6qf5",
	code: ".parent-client-section.svelte-1tq6qf5 {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.parent-client-login-button.loading {cursor:not-allowed;}"
};
function sn(t, r) {
	ne(r, !0), re(t, on);
	let i = () => ce(e, "$_", a), [a, o] = L(), s = B(r, "isLoadingParentClient", 3, !1), c = W("");
	ue(() => r.open, () => {
		G(c, "");
	});
	function l(e) {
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
	var d = an(), f = R(d);
	{
		let e = H(() => s() ? "loading" : "");
		n(f, {
			shape: "square",
			get className() {
				return `parent-client-login-button login-method-card u-control ${M(e) ?? ""}`;
			},
			onClick: async function() {
				r.onBeforeLogin?.(), G(c, "");
				let e = await r.onParentClientLogin?.();
				e && G(c, l(e), !0);
			},
			get disabled() {
				return s();
			},
			children: (e, t) => {
				var n = z(), r = I(n), a = (e) => {
					u(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = H(() => i()("loginDialog.login_with_parent_client")), n = H(() => i()("loginDialog.parent_client_hint"));
						nn(e, {
							icon: "parent-client",
							get title() {
								return M(t);
							},
							get description() {
								return M(n);
							}
						});
					}
				};
				w(r, (e) => {
					s() ? e(a) : e(o, -1);
				}), v(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var p = k(f, 2), m = (e) => {
		var t = rn(), n = j(t, !0);
		P(() => C(n, M(c))), v(e, t);
	};
	w(p, (e) => {
		M(c) && e(m);
	}), y(d), v(t, d), N(), o();
}
var cn = _("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), ln = _("<div class=\"nip07-login-section svelte-7xpvyo\"><!> <!></div>"), Q = {
	hash: "svelte-7xpvyo",
	code: ".nip07-login-section.svelte-7xpvyo {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.nip07-login-button.loading {cursor:not-allowed;}"
};
function un(t, r) {
	ne(r, !0), re(t, Q);
	let i = () => ce(e, "$_", a), [a, o] = L(), s = B(r, "isNip07Available", 3, !1), c = B(r, "isLoadingNip07", 3, !1), l = W("");
	ue(() => r.open, () => {
		G(l, "");
	});
	function d(e) {
		switch (e) {
			case "nip07_not_available": return i()("loginDialog.extension_not_found");
			case "nip07_auth_error": return i()("loginDialog.extension_login_failed");
			default: return e.startsWith("nip07_") ? i()("loginDialog.extension_login_failed") : e;
		}
	}
	var f = ln(), p = R(f);
	{
		let e = H(() => c() ? "loading" : ""), t = H(() => !s() && !c() ? "unavailable" : ""), a = H(() => c() || !s());
		n(p, {
			shape: "square",
			get className() {
				return `nip07-login-button login-method-card u-control ${M(e) ?? ""} ${M(t) ?? ""}`;
			},
			onClick: async function() {
				r.onBeforeLogin?.(), G(l, "");
				let e = await r.onNip07Login?.();
				e && G(l, d(e), !0);
			},
			get disabled() {
				return M(a);
			},
			children: (e, t) => {
				var n = z(), r = I(n), a = (e) => {
					u(e, {
						text: !0,
						showLoader: !0
					});
				}, o = (e) => {
					{
						let t = H(() => i()("loginDialog.login_with_extension")), n = H(() => s() ? i()("loginDialog.extension_description") : i()("loginDialog.extension_not_found"));
						nn(e, {
							icon: "extension",
							get title() {
								return M(t);
							},
							get description() {
								return M(n);
							},
							get showArrow() {
								return s();
							}
						});
					}
				};
				w(r, (e) => {
					c() ? e(a) : e(o, -1);
				}), v(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var m = k(p, 2), ee = (e) => {
		var t = cn(), n = j(t, !0);
		P(() => C(n, M(l))), v(e, t);
	};
	w(m, (e) => {
		M(l) && e(ee);
	}), y(f), v(t, f), N(), o();
}
var dn = _("<div class=\"nosskey-limits-popover svelte-18w448y\"><div> </div> <div> </div> <a class=\"nosskey-site-link svelte-18w448y\" href=\"https://nosskey.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><span> </span> <span class=\"open-icon svg-icon svelte-18w448y\" aria-hidden=\"true\"></span></a></div>"), $ = _("<span class=\"nosskey-info svelte-18w448y\"><!></span>"), er = _("<section class=\"nosskey-login-section svelte-18w448y\"><div class=\"nosskey-card-row svelte-18w448y\"><!> <!></div> <!> <!></section>"), tr = {
	hash: "svelte-18w448y",
	code: ".nosskey-login-section.svelte-18w448y {display:flex;flex-direction:column;align-items:stretch;width:100%;gap:6px;}\n\n    /* The info button sits over the card's right edge, outside the button. */.nosskey-card-row.svelte-18w448y {position:relative;display:flex;}.nosskey-info.svelte-18w448y {position:absolute;inset-block:0;inset-inline-end:6px;display:flex;align-items:center;}\n\n    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button {padding-inline-end:52px;}.nosskey-login-section .nosskey-cancel-button {align-self:center;min-width:120px;}.nosskey-limits-popover.svelte-18w448y {display:flex;flex-direction:column;gap:6px;max-width:min(320px, calc(100vw - 48px));}.nosskey-site-link.svelte-18w448y {display:inline-flex;align-items:center;align-self:flex-start;gap:4px;min-height:40px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px;}.open-icon.svelte-18w448y {--icon-size: 18px;background-color:currentColor;mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nosskey-login-button.loading {cursor:not-allowed;}"
};
function nr(r, i) {
	ne(i, !0), re(r, tr);
	let a = () => ce(e, "$_", o), [o, s] = L(), c = B(i, "nosskeyBusy", 3, !1), l = B(i, "disabled", 3, !1);
	var d = er(), f = R(d), p = R(f);
	{
		let e = H(() => c() ? "loading" : "");
		n(p, {
			shape: "square",
			get className() {
				return `nosskey-login-button login-method-card u-control ${M(e) ?? ""}`;
			},
			onClick: () => void i.onNosskeyLogin?.(),
			get disabled() {
				return l();
			},
			children: (e, t) => {
				var n = z(), r = I(n), i = (e) => {
					{
						let t = H(() => a()("nosskey.preparing"));
						u(e, {
							get text() {
								return M(t);
							},
							showLoader: !0
						});
					}
				}, o = (e) => {
					{
						let t = H(() => a()("nosskey.login")), n = H(() => a()("nosskey.login_hint"));
						nn(e, {
							icon: "passkey",
							get title() {
								return M(t);
							},
							get description() {
								return M(n);
							},
							showArrow: !1
						});
					}
				};
				w(r, (e) => {
					c() ? e(i) : e(o, -1);
				}), v(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var m = k(p, 2), ee = (e) => {
		var t = $(), n = R(t);
		{
			let e = H(() => a()("nosskey.limits_title"));
			de(n, {
				side: "top",
				sideOffset: 8,
				get ariaLabel() {
					return M(e);
				},
				children: (e, t) => {
					var n = dn(), r = R(n), i = j(r, !0), o = k(r, 2), s = j(o, !0), c = k(o, 2), l = R(c), u = j(l, !0);
					ie(2), y(c), y(n), P((e, t, n) => {
						C(i, e), C(s, t), C(u, n);
					}, [
						() => a()("nosskey.limit_relay_auth"),
						() => a()("nosskey.limit_approvals"),
						() => a()("nosskey.open_site")
					]), v(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		y(t), v(e, t);
	};
	w(m, (e) => {
		c() || e(ee);
	}), y(f);
	var te = k(f, 2), h = (e) => {
		n(e, {
			variant: "secondary",
			shape: "square",
			className: "nosskey-cancel-button",
			get onClick() {
				return i.onCancelNosskeyLogin;
			},
			children: (e, t) => {
				ie();
				var n = T();
				P((e) => C(n, e), [() => a()("nosskey.cancel")]), v(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	w(te, (e) => {
		c() && i.onCancelNosskeyLogin && e(h);
	});
	var g = k(te, 2);
	t(g, {}), y(d), P((e) => U(d, "aria-label", e), [() => a()("nosskey.badge")]), v(r, d), N(), s();
}
var rr = _("<!> <!>", 1), ir = _("<div class=\"nostrconnect-qr-shell svelte-7ekbr8\" data-testid=\"nostrconnect-qr-code\"><!></div>"), ar = _("<div class=\"nostrconnect-qr-loading svelte-7ekbr8\"><!></div>"), or = _("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div>"), sr = _("<div class=\"nostrconnect-relay-popover svelte-7ekbr8\"><div> </div> <div> </div> <div> </div></div>"), cr = _("<div class=\"close-icon svg-icon\" aria-hidden=\"true\"></div>"), lr = _("<div class=\"nostrconnect-relay-row svelte-7ekbr8\"><input type=\"url\" class=\"nostrconnect-relay-field svelte-7ekbr8\"/> <!></div>"), ur = _("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), dr = _("<!> <div class=\"nostrconnect-uri-card svelte-7ekbr8\"><div class=\"nostrconnect-uri svelte-7ekbr8\" data-testid=\"nostrconnect-uri\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" class=\"svelte-7ekbr8\"/> <!></div></div> <div class=\"section-feedback info nostrconnect-status\" role=\"status\"><!></div> <div class=\"nostrconnect-relay-settings svelte-7ekbr8\"><div class=\"nostrconnect-relay-settings-header\"><div class=\"nostrconnect-relay-settings-title-row svelte-7ekbr8\"><span class=\"nostrconnect-relay-settings-title svelte-7ekbr8\"> </span> <!></div></div> <div class=\"nostrconnect-relay-editor-list svelte-7ekbr8\"></div> <div class=\"nostrconnect-relay-editor-actions svelte-7ekbr8\"><!> <!> <!></div></div> <!>", 1), ei = _("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), ti = _("<form novalidate=\"\"><div class=\"bunker-input-row\"><div class=\"input-shell\"><input type=\"password\" placeholder=\"bunker://...\" class=\"bunker-input u-control\" required=\"\" autocomplete=\"off\"/> <!></div> <!></div> <!></form>"), ni = _("<div> </div>"), ri = _("<div class=\"remote-signer-section svelte-7ekbr8\"><!> <details class=\"remote-signer-details svelte-7ekbr8\"><summary class=\"svelte-7ekbr8\"> </summary> <!></details></div> <!>", 1), ii = {
	hash: "svelte-7ekbr8",
	code: ".remote-signer-section.svelte-7ekbr8 {display:flex;flex-direction:column;width:100%;gap:6px;}.remote-signer-panel {display:flex;flex-direction:column;gap:8px;}\n\n    /* Matches the login method cards: same surface and border. */.remote-signer-details.svelte-7ekbr8 {width:100%;box-sizing:border-box;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.remote-signer-details.svelte-7ekbr8 summary:where(.svelte-7ekbr8) {padding:12px 14px;cursor:pointer;font-size:0.95rem;font-weight:600;}.nostrconnect-open-btn.loading {cursor:not-allowed;}.remote-signer-tabs {display:flex;flex-direction:column;padding:0 12px 12px;gap:10px;}.remote-signer-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));}\n\n    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */.ehagaki-app-root .remote-signer-tab {--btn-bg: var(--dialog-bg);background:var(--btn-bg);color:var(--text-light);padding:12px 16px;border:1px solid var(--border-hr);border-bottom:2px solid var(--border-hr);font-size:0.95rem;font-weight:600;cursor:pointer;}.ehagaki-app-root .remote-signer-tab[data-state=\"active\"] {--btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);background:var(--btn-bg);color:var(--text);border-bottom-color:var(--theme);}.nostrconnect-qr-shell.svelte-7ekbr8,\n    .nostrconnect-qr-loading.svelte-7ekbr8 {width:100%;}.nostrconnect-qr-loading.svelte-7ekbr8 {min-height:320px;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-uri-card.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-uri.svelte-7ekbr8 {display:flex;align-items:center;position:relative;height:44px;padding:0 48px 0 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);font-family:monospace;font-size:0.9rem;}.nostrconnect-uri.svelte-7ekbr8 input:where(.svelte-7ekbr8) {width:100%;border:none;background:transparent;font-family:inherit;font-size:inherit;outline:none;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}button.nostrconnect-copy-btn.copy {position:absolute;inset:0 0 0 auto;width:44px;min-width:44px;height:100%;flex:0 0 44px;--btn-bg: transparent;border-inline-start:1px solid var(--border-hr);z-index:1;}button.nostrconnect-copy-btn .copy-icon {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostrconnect-relay-editor-actions.svelte-7ekbr8 {display:flex;flex-wrap:wrap;gap:6px;}.nostrconnect-relay-settings.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;padding:4px 12px 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-relay-editor-actions button.nostrconnect-relay-action {min-height:40px;}.nostrconnect-relay-settings-title-row.svelte-7ekbr8 {display:flex;align-items:center;}.nostrconnect-relay-settings-title.svelte-7ekbr8 {font-weight:600;}.nostrconnect-relay-popover.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-relay-editor-list.svelte-7ekbr8 {display:flex;flex-direction:column;gap:6px;}.nostrconnect-relay-row.svelte-7ekbr8 {display:flex;align-items:stretch;height:40px;.nostrconnect-remove-relay-btn {width:auto;height:auto;--btn-bg: var(--dialog-bg2);border:1px solid var(--border-hr);border-inline-start:none;opacity:1;aspect-ratio:1;.close-icon {--svg: currentColor;width:24px;height:24px;}}}.nostrconnect-relay-field.svelte-7ekbr8 {flex:1;width:auto;height:auto;min-width:0;padding:0 0.75rem;background:var(--dialog-bg2);border:1px solid var(--border-hr);font-family:monospace;font-size:0.95rem;}"
};
function ai(t, i) {
	ne(i, !0), re(t, ii);
	let o = () => ce(e, "$_", s), [s, c] = L(), l = B(i, "isLoadingNip46", 3, !1), f = B(i, "isPreparingNip46NostrConnect", 3, !1), m = B(i, "isWaitingNip46NostrConnect", 3, !1), ee = B(i, "isHandshakeStartedNip46NostrConnect", 3, !1), h = B(i, "nip46NostrConnectUri", 3, null), _ = B(i, "nip46NostrConnectErrorMessage", 3, ""), ae = B(i, "initialNostrConnectRelayCandidates", 19, () => []), b = H(() => o()("clearInput") === "clearInput" ? "入力内容を消去" : o()("clearInput")), O = W(""), A = W("qr"), F = W(null), X = W(E([""])), Z = W(null), ct = W(null), lt = W(!1), ut = W(!1), dt = W(!1), en, tn = W(null);
	function rn() {
		en &&= (clearTimeout(en), void 0), G(tn, null), G(ut, !1);
	}
	function an() {
		rn(), G(dt, !1);
	}
	ue(() => i.open, () => {
		G(O, ""), G(ct, null), G(lt, !1), an(), G(X, ot(ae().length > 0 ? [...ae()] : tt()), !0), G(A, "qr"), G(F, null), queueMicrotask(() => {
			i.open && M(A) === "qr" && di();
		});
	}), V(() => {
		h(), G(lt, !1), an();
	}), V(() => {
		if (typeof document > "u") return;
		function e() {
			document.visibilityState !== "visible" && rn();
		}
		return document.addEventListener("visibilitychange", e), () => {
			document.removeEventListener("visibilitychange", e), an();
		};
	});
	let on = H(() => nt(M(X))), sn = H(() => M(on).errorKey === null ? M(on).relays.join("\n") : null), cn = H(() => M(A) === "qr" && M(on).errorKey ? o()(M(on).errorKey) : ""), ln = H(f), Q = H(ee), un = H(() => M(ln) || m()), dn = H(() => M(ln) || M(on).errorKey !== null || !M(sn) || !!h() && M(sn) === M(F));
	V(() => {
		M(Q) && (G(dt, !1), rn());
	}), V(() => {
		i.open, M(A), h(), M(un), i.open && M(A) === "qr" && h() && M(un) || an();
	});
	function $(e) {
		G(O, e.currentTarget.value, !0), G(ct, null), M(Z) && M(Z).setCustomValidity("");
	}
	function er() {
		M(O) && (G(O, ""), G(ct, null), M(Z)?.setCustomValidity(""), M(Z)?.focus({ preventScroll: !0 }));
	}
	function tr(e) {
		return e.kind === "key" ? o()(e.key, e.values ? { values: e.values } : void 0) : e.kind === "hidden" ? "" : e.message;
	}
	let nr = H(() => M(ct) ? tr(M(ct)) : "");
	V(() => {
		M(Z)?.setCustomValidity(M(nr));
	});
	function ai(e) {
		G(ct, e, !0), M(Z)?.setCustomValidity(M(nr)), M(Z)?.reportValidity();
	}
	async function oi() {
		if (an(), G(ct, null), M(Z)) {
			let e = M(Z).value.trim();
			if (G(O, e, !0), M(Z).validity.valueMissing) {
				ai({
					kind: "key",
					key: "loginDialog.bunker_url_required"
				});
				return;
			}
			if (!d.test(e)) {
				ai({
					kind: "key",
					key: "loginDialog.bunker_invalid"
				});
				return;
			}
			M(Z).setCustomValidity("");
		}
		let e = M(O).trim(), t = await i.onNip46Login?.(e);
		t && M(Z) ? ai(at(t)) : G(ct, null);
	}
	function si(e, t) {
		let n = [...M(X)];
		n[e] = t, G(X, rt(n), !0);
	}
	function ci() {
		G(X, [...M(X), ""], !0);
	}
	function li(e) {
		G(X, rt(M(X).filter((t, n) => n !== e)), !0);
	}
	function ui() {
		G(X, ot(tt()), !0);
	}
	async function di() {
		M(A) === "qr" && M(on).errorKey === null && M(sn) && (M(un) && i.onNostrConnectCancel?.(), G(F, M(sn), !0), await i.onNostrConnectStart?.(M(on).relays));
	}
	async function ea() {
		if (!h()) return !1;
		let e = await p(h(), "nostrconnect");
		return G(lt, e, !0), e;
	}
	let ta = H(() => _() ? function(e) {
		return tr(et(e));
	}(_()) : ""), na = H(() => M(A) === "qr" ? M(ta) || M(cn) : "");
	var ra = { cleanupNostrConnectDirectOpenState: an }, ia = ri(), aa = I(ia), oa = R(aa);
	{
		let e = H(() => M(Q) ? o()("loginDialog.nostrconnect_handshake_started") : M(dt) ? o()("loginDialog.nostrconnect_opening_signer") : o()("loginDialog.nostrconnect_open")), t = H(() => M(ln) || !h() || M(dt) || M(Q)), r = H(() => M(ln) && !h() || M(dt) || M(Q) ? "loading" : "");
		n(oa, {
			type: "button",
			shape: "square",
			get ariaLabel() {
				return M(e);
			},
			onClick: function() {
				if (!h()) return;
				let e = h();
				rn(), G(tn, e, !0), G(dt, !0), it(e), en = setTimeout(() => {
					en = void 0, typeof document < "u" && document.visibilityState !== "visible" ? rn() : i.open && M(A) === "qr" && (f() || m()) && !M(Q) && h() === e && M(tn) === e ? (G(ut, !0), en = setTimeout(() => {
						G(ut, !1), en = void 0;
					}, 6e3)) : rn();
				}, 1200);
			},
			get disabled() {
				return M(t);
			},
			get className() {
				return `nostrconnect-open-btn login-method-card u-control ${M(r) ?? ""}`;
			},
			"data-testid": "nostrconnect-open-button",
			children: (e, t) => {
				var n = z(), r = I(n), i = (e) => {
					{
						let t = H(() => o()("loginDialog.nostrconnect_preparing"));
						u(e, {
							get text() {
								return M(t);
							},
							showLoader: !0
						});
					}
				}, a = (e) => {
					{
						let t = H(() => o()("loginDialog.nostrconnect_handshake_started"));
						u(e, {
							get text() {
								return M(t);
							},
							showLoader: !0
						});
					}
				}, s = (e) => {
					{
						let t = H(() => o()("loginDialog.nostrconnect_opening_signer"));
						u(e, {
							get text() {
								return M(t);
							},
							showLoader: !0
						});
					}
				}, c = (e) => {
					{
						let t = H(() => o()("loginDialog.remote_signer_title")), n = H(() => o()("loginDialog.remote_signer_description"));
						nn(e, {
							icon: "remote-signer",
							get title() {
								return M(t);
							},
							get description() {
								return M(n);
							}
						});
					}
				};
				w(r, (e) => {
					M(ln) && !h() ? e(i) : M(Q) ? e(a, 1) : M(dt) ? e(s, 2) : e(c, -1);
				}), v(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var sa = k(oa, 2), ca = R(sa), la = j(ca, !0), ua = k(ca, 2);
	g(ua, () => q, (e, t) => {
		t(e, {
			get value() {
				return M(A);
			},
			onValueChange: (e) => function(e) {
				M(A) !== e && (G(A, e, !0), an(), G(F, null));
			}(e),
			class: "remote-signer-tabs",
			children: (e, t) => {
				var r = rr(), i = I(r);
				g(i, () => J, (e, t) => {
					t(e, {
						class: "remote-signer-tab-list",
						children: (e, t) => {
							var n = rr(), r = I(n);
							g(r, () => Y, (e, t) => {
								t(e, {
									value: "qr",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-qr-tab",
									children: (e, t) => {
										ie();
										var n = T();
										P((e) => C(n, e), [() => o()("loginDialog.nostrconnect_qr_tab")]), v(e, n);
									},
									$$slots: { default: !0 }
								});
							});
							var i = k(r, 2);
							g(i, () => Y, (e, t) => {
								t(e, {
									value: "bunker",
									class: "remote-signer-tab",
									"data-testid": "nostrconnect-bunker-tab",
									children: (e, t) => {
										ie();
										var n = T();
										P((e) => C(n, e), [() => o()("loginDialog.nostrconnect_bunker_tab")]), v(e, n);
									},
									$$slots: { default: !0 }
								});
							}), v(e, n);
						},
						$$slots: { default: !0 }
					});
				});
				var s = k(i, 2), c = (e) => {
					var t = z(), r = I(t);
					g(r, () => le, (e, t) => {
						t(e, {
							value: "qr",
							class: "remote-signer-panel nostrconnect-panel",
							children: (e, t) => {
								var r = dr(), i = I(r), a = (e) => {
									var t = ir(), n = R(t);
									{
										let e = H(() => o()("loginDialog.nostrconnect_qr_alt"));
										st(n, {
											get value() {
												return h();
											},
											get label() {
												return M(e);
											}
										});
									}
									y(t), v(e, t);
								}, s = (e) => {
									var t = ar(), n = R(t);
									u(n, {
										text: !0,
										showLoader: !0
									}), y(t), v(e, t);
								};
								w(i, (e) => {
									h() ? e(a) : M(ln) && e(s, 1);
								});
								var c = k(i, 2), l = R(c), d = R(l);
								D(d);
								var f = k(d, 2);
								{
									let e = H(() => o()("common.copySuccess")), t = H(() => M(ln) || !h()), r = H(() => M(lt) ? o()("loginDialog.nostrconnect_copied") : o()("loginDialog.nostrconnect_copy"));
									n(f, {
										type: "button",
										variant: "copy",
										shape: "square",
										contentLayout: "icon",
										onClick: ea,
										get floatingMessage() {
											return M(e);
										},
										get disabled() {
											return M(t);
										},
										className: "nostrconnect-copy-btn",
										get ariaLabel() {
											return M(r);
										},
										"data-testid": "nostrconnect-copy-button",
										children: (e, t) => {
											var n = or();
											v(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								y(l), y(c);
								var p = k(c, 2), ee = R(p), ne = (e) => {
									var t = T();
									P((e) => C(t, e), [() => o()("loginDialog.nostrconnect_preparing")]), v(e, t);
								}, g = (e) => {
									{
										let t = H(() => o()("loginDialog.nostrconnect_opening_signer"));
										u(e, {
											get text() {
												return M(t);
											},
											showLoader: !0
										});
									}
								}, _ = (e) => {
									{
										let t = H(() => o()("loginDialog.nostrconnect_handshake_started"));
										u(e, {
											get text() {
												return M(t);
											},
											showLoader: !0
										});
									}
								}, re = (e) => {
									var t = T();
									P((e) => C(t, e), [() => o()("loginDialog.nostrconnect_waiting")]), v(e, t);
								}, ae = (e) => {
									var t = T();
									P((e) => C(t, e), [() => o()("loginDialog.nostrconnect_idle")]), v(e, t);
								};
								w(ee, (e) => {
									M(ln) ? e(ne) : M(dt) ? e(g, 1) : M(Q) ? e(_, 2) : m() ? e(re, 3) : e(ae, -1);
								}), y(p);
								var b = k(p, 2), E = R(b), oe = R(E), se = R(oe), O = j(se, !0), A = k(se, 2);
								{
									let e = H(() => o()("loginDialog.nostrconnect_relay_settings_description"));
									de(A, {
										side: "top",
										sideOffset: 8,
										get ariaLabel() {
											return M(e);
										},
										children: (e, t) => {
											var n = sr(), r = R(n), i = j(r, !0), a = k(r, 2), s = j(a, !0), c = k(a, 2), l = j(c, !0);
											y(n), P((e, t, n) => {
												C(i, e), C(s, t), C(l, n);
											}, [
												() => o()("loginDialog.nostrconnect_relay_hint"),
												() => o()("loginDialog.nostrconnect_relay_update_hint"),
												() => o()("loginDialog.nostrconnect_relay_switch_hint")
											]), v(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								y(oe), y(E);
								var N = k(E, 2);
								x(N, 21, () => M(X), K, (e, t, r) => {
									var i = lr(), a = R(i);
									D(a);
									var s = k(a, 2);
									{
										let e = H(() => o()("loginDialog.nostrconnect_remove_relay")), i = H(() => M(X).length === 1 && !M(t).trim());
										n(s, {
											type: "button",
											variant: "close",
											shape: "square",
											className: "nostrconnect-remove-relay-btn",
											get ariaLabel() {
												return M(e);
											},
											onClick: () => li(r),
											get disabled() {
												return M(i);
											},
											children: (e, t) => {
												var n = cr();
												v(e, n);
											},
											$$slots: { default: !0 }
										});
									}
									y(i), P((e) => {
										S(a, M(t)), U(a, "placeholder", e);
									}, [() => o()("loginDialog.nostrconnect_relay_placeholder")]), te("input", a, (e) => si(r, e.currentTarget.value)), v(e, i);
								}), y(N);
								var F = k(N, 2), L = R(F);
								n(L, {
									type: "button",
									variant: "primary",
									className: "nostrconnect-relay-action",
									onClick: di,
									get disabled() {
										return M(dn);
									},
									"data-testid": "nostrconnect-regenerate",
									children: (e, t) => {
										ie();
										var n = T();
										P((e) => C(n, e), [() => o()("loginDialog.nostrconnect_generate")]), v(e, n);
									},
									$$slots: { default: !0 }
								});
								var z = k(L, 2);
								n(z, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: ci,
									children: (e, t) => {
										ie();
										var n = T();
										P((e) => C(n, e), [() => o()("loginDialog.nostrconnect_add_relay")]), v(e, n);
									},
									$$slots: { default: !0 }
								});
								var B = k(z, 2);
								n(B, {
									type: "button",
									variant: "outline",
									className: "nostrconnect-relay-action",
									onClick: ui,
									"data-testid": "nostrconnect-reset-relays",
									children: (e, t) => {
										ie();
										var n = T();
										P((e) => C(n, e), [() => o()("loginDialog.nostrconnect_reset_relays")]), v(e, n);
									},
									$$slots: { default: !0 }
								}), y(F), y(b);
								var ce = k(b, 2), V = (e) => {
									var t = ur(), n = j(t, !0);
									P(() => C(n, M(na))), v(e, t);
								};
								w(ce, (e) => {
									M(na) && e(V);
								}), P((e) => {
									S(d, h() || ""), U(d, "title", h() || ""), C(O, e);
								}, [() => o()("loginDialog.nostrconnect_edit_relays")]), v(e, r);
							},
							$$slots: { default: !0 }
						});
					}), v(e, t);
				}, d = (e) => {
					var t = z(), r = I(t);
					g(r, () => le, (e, t) => {
						t(e, {
							value: "bunker",
							class: "remote-signer-panel bunker-panel",
							children: (e, t) => {
								var r = ti(), i = R(r), s = R(i), c = R(s);
								D(c), se(c, (e) => G(Z, e), () => M(Z));
								var d = k(c, 2), f = (e) => {
									n(e, {
										variant: "secondary",
										type: "button",
										className: "clear-input-btn",
										get ariaLabel() {
											return M(b);
										},
										onClick: er,
										get onmousedown() {
											return a;
										},
										get ontouchstart() {
											return a;
										},
										get disabled() {
											return l();
										},
										children: (e, t) => {
											var n = ei();
											v(e, n);
										},
										$$slots: { default: !0 }
									});
								};
								w(d, (e) => {
									M(O).length > 0 && e(f);
								}), y(s);
								var p = k(s, 2);
								{
									let e = H(() => l() ? "loading" : "");
									n(p, {
										variant: "primary",
										shape: "square",
										type: "submit",
										get disabled() {
											return l();
										},
										get className() {
											return `bunker-connect-btn u-control ${M(e) ?? ""}`;
										},
										children: (e, t) => {
											var n = z(), r = I(n), i = (e) => {
												u(e, { showLoader: !0 });
											}, a = (e) => {
												var t = T();
												P((e) => C(t, e), [() => o()("loginDialog.bunker_connect")]), v(e, t);
											};
											w(r, (e) => {
												l() ? e(i) : e(a, -1);
											}), v(e, n);
										},
										$$slots: { default: !0 }
									});
								}
								y(i);
								var m = k(i, 2), ee = (e) => {
									var t = ur(), n = j(t, !0);
									P(() => C(n, M(nr))), v(e, t);
								};
								w(m, (e) => {
									M(nr) && e(ee);
								}), y(r), P(() => {
									S(c, M(O)), c.disabled = l();
								}), oe("submit", r, (e) => {
									e.preventDefault(), oi();
								}), te("input", c, $), v(e, r);
							},
							$$slots: { default: !0 }
						});
					}), v(e, t);
				};
				w(s, (e) => {
					M(A) === "qr" ? e(c) : e(d, -1);
				}), v(e, r);
			},
			$$slots: { default: !0 }
		});
	}), y(sa), y(aa);
	var da = k(aa, 2);
	r(da, {
		get show() {
			return M(ut);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = ni(), r = j(n, !0);
			P((e) => C(r, e), [() => o()("loginDialog.nostrconnect_direct_open_hint")]), v(e, n);
		},
		$$slots: { default: !0 }
	}), P((e) => C(la, e), [() => o()("loginDialog.nostrconnect_input_title")]), v(t, ia);
	var eo = N(ra);
	return c(), eo;
}
b(["input"]);
var oi = /^\s*(nsec1|ncryptsec1)/i, si = _("<span></span>"), ci = _("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), li = _("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>"), ui = _("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <!> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), di = _("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), ea = _("<p class=\"storage-hint svelte-avbusb\"> </p>"), ta = _("<fieldset class=\"key-storage svelte-avbusb\"><legend class=\"svelte-avbusb\"> </legend> <!> <!></fieldset>"), na = _("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPasswordConfirm\" name=\"secretKeyPasswordConfirm\" autocomplete=\"new-password\" required=\"\"/>"), ra = _("<div class=\"password-fields svelte-avbusb\"><input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPassword\" name=\"secretKeyPassword\" required=\"\"/> <!> <label class=\"show-password svelte-avbusb\"><input type=\"checkbox\" class=\"svelte-avbusb\"/> </label></div>"), ia = _("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), aa = _("<div><div class=\"secret-heading-row svelte-avbusb\"><!> <div class=\"secret-heading-text svelte-avbusb\"><h3 class=\"svelte-avbusb\"> </h3> <p class=\"secret-heading-hint svelte-avbusb\"> </p></div></div> <form novalidate=\"\"><div class=\"secret-input-row\"><div class=\"input-shell\"><input class=\"secret-input u-control\" required=\"\" minlength=\"63\"/> <!></div></div> <!> <!> <!> <!></form></div>"), oa = {
	hash: "svelte-avbusb",
	code: "\n    /* A panel that matches the login method cards above it. */.secret-key-section.svelte-avbusb,\n    .public-key-section.svelte-avbusb {display:flex;flex-direction:column;width:100%;box-sizing:border-box;gap:12px;padding:12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);text-align:start;}.secret-heading-row.svelte-avbusb {display:flex;gap:12px;align-items:center;width:100%;}.secret-heading-text.svelte-avbusb {display:flex;flex-direction:column;gap:2px;min-width:0;}.secret-heading-row.svelte-avbusb h3:where(.svelte-avbusb) {margin:0;font-size:1.05rem;font-weight:600;line-height:1.3;}.secret-heading-hint.svelte-avbusb {margin:0;color:var(--text-light);font-size:0.85rem;line-height:1.35;overflow-wrap:anywhere;}.public-key-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.key-storage.svelte-avbusb {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 0;padding:0;border:none;text-align:start;}.key-storage.svelte-avbusb legend:where(.svelte-avbusb) {padding:0;margin-bottom:6px;color:var(--text-light);font-size:0.85rem;font-weight:600;}\n\n    /* Each storage choice is a selectable row; the chosen one is highlighted. */.storage-option.svelte-avbusb {display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;box-sizing:border-box;background:var(--dialog-bg);border:1px solid var(--border-hr);cursor:pointer;overflow-wrap:anywhere;transition:border-color 0.15s,\n            background-color 0.15s;&:has(input:where(.svelte-avbusb):checked) {border-color:var(--theme);background:color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);}input:where(.svelte-avbusb) {flex:none;margin:0;accent-color:var(--theme);}}.key-storage.svelte-avbusb:disabled .storage-option:where(.svelte-avbusb) {cursor:default;opacity:0.6;}.show-password.svelte-avbusb {display:flex;align-items:center;gap:6px;overflow-wrap:anywhere;input:where(.svelte-avbusb) {accent-color:var(--theme);}}.storage-hint.svelte-avbusb {margin:2px 0 0;color:var(--text-light);font-size:0.85rem;}.password-fields.svelte-avbusb {display:flex;flex-direction:column;gap:8px;width:100%;}.password-input.svelte-avbusb {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.secret-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
function sa(t, r) {
	ne(r, !0), re(t, oa);
	let s = () => ce(e, "$_", l), [l, d] = L(), p = [], ee = [], g = B(r, "secretKey", 15), _ = B(r, "isSavingSecretKey", 15, !1), ie = B(r, "passkeyStorageAvailable", 3, !1), b = W(null), x = W(null), S = W(null), E = W(""), K = W("plain"), q = W("encrypted"), J = W(""), le = W(""), Y = W(!1), X = H(() => r.publicKeyOnly ? null : c(g()) ? "ncryptsec" : /^\s*nsec1/i.test(g()) ? "nsec" : null), de = H(() => M(X) === "ncryptsec" || M(X) === "nsec" && M(K) === "encrypted"), et = H(() => M(X) === "nsec" && M(K) === "encrypted"), tt = H(() => M(X) === "nsec" && M(K) === "passkey" ? s()("loginDialog.storage_passkey_hint") : M(X) === "nsec" && M(K) === "encrypted" || M(X) === "ncryptsec" && M(q) === "encrypted" ? s()("loginDialog.storage_encrypted_hint") : M(X) === "nsec" && M(K) === "none" || M(X) === "ncryptsec" && M(q) === "none" ? s()("loginDialog.storage_none_hint") : ""), nt = H(() => s()("clearInput") === "clearInput" ? "入力内容を消去" : s()("clearInput"));
	ue(() => r.open, () => {
		G(E, ""), rt(), G(K, "plain"), G(q, "encrypted"), G(Y, !1);
	});
	function rt() {
		G(J, ""), G(le, "");
	}
	function it() {
		return M(x)?.setCustomValidity(""), M(S)?.setCustomValidity(""), !M(de) || !M(x) ? !0 : M(J) ? M(et) ? o(M(J)) ? M(S) && M(J) !== M(le) ? (M(S).setCustomValidity(s()("loginDialog.password_mismatch")), M(S).reportValidity(), !1) : !0 : (M(x).setCustomValidity(s()("loginDialog.password_too_short", { values: { min: 8 } })), M(x).reportValidity(), !1) : !0 : (M(x).setCustomValidity(s()("loginDialog.password_required")), M(x).reportValidity(), !1);
	}
	V(() => {
		g() !== void 0 && M(b) && !g() && M(b).setCustomValidity("");
	});
	function at() {
		g() && (g(""), rt(), G(E, ""), M(b)?.setCustomValidity(""), M(b)?.focus({ preventScroll: !0 }));
	}
	let ot = /* @__PURE__ */ new Set([
		"passkey_create_cancelled",
		"passkey_create_prf_unavailable",
		"passkey_create_failed",
		"passkey_unsupported"
	]), st = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable"
	]);
	function lt(e) {
		let { code: t, detail: n } = f(e);
		return ct(ut(t), n);
	}
	function ut(e) {
		return e === "invalid_public_key" || e === "public_key_account_already_registered" || st.has(e) ? s()(`loginDialog.${e}`) : ot.has(e) ? s()(`passkeyCreate.${e}`) : e === "password_too_short" ? s()("loginDialog.password_too_short", { values: { min: 8 } }) : e === "invalid_secret" ? s()("loginDialog.invalid_secret") : s()("loginDialog.secret_login_failed");
	}
	async function dt() {
		if (!_()) {
			if (r.onBeforeSubmit?.(), G(E, ""), r.publicKeyOnly) {
				if (!M(b) || !i(M(b).value)) {
					oi.test(M(b)?.value ?? "") && g(""), G(E, s()("loginDialog.public_key_only"), !0);
					return;
				}
			} else if (M(b) && !i(M(b).value)) {
				let e = M(b).validity, t = M(b).value ?? "";
				if (e.valueMissing) {
					M(b).setCustomValidity(s()("loginDialog.secret_key_required")), M(b).reportValidity();
					return;
				}
				if (c(t)) {
					if (!m(t)) {
						M(b).setCustomValidity(s()("loginDialog.invalid_ncryptsec")), M(b).reportValidity();
						return;
					}
					if (M(b).setCustomValidity(""), !it()) return;
					await en({
						storage: M(q),
						password: M(J)
					});
					return;
				}
				if (!t.startsWith("nsec1")) {
					M(b).setCustomValidity(s()("loginDialog.secret_must_start_nsec1")), M(b).reportValidity();
					return;
				}
				if (t.length !== 63) {
					t.length < 63 ? M(b).setCustomValidity(s()("loginDialog.secret_too_short")) : M(b).setCustomValidity(s()("loginDialog.secret_too_long")), M(b).reportValidity();
					return;
				}
				if (!r.isValid) {
					M(b).setCustomValidity(s()("loginDialog.invalid_secret")), M(b).reportValidity();
					return;
				}
				if (M(b).setCustomValidity(""), !it()) return;
				await en({
					storage: M(K),
					password: M(K) === "encrypted" ? M(J) : void 0
				});
				return;
			}
			await en({});
		}
	}
	async function en(e) {
		_(!0);
		try {
			let t = await r.onSave?.(e);
			t ? G(E, lt(t), !0) : rt();
		} catch {
			G(E, s()("loginDialog.secret_login_failed"), !0);
		} finally {
			_(!1);
		}
	}
	var tn = aa(), nn = R(tn), rn = R(nn);
	Z(rn, {
		children: (e, t) => {
			var n = si();
			P(() => h(n, 1, ae(r.publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"), "svelte-avbusb")), v(e, n);
		},
		$$slots: { default: !0 }
	});
	var an = k(rn, 2), on = R(an), sn = j(on, !0), cn = k(on, 2), ln = j(cn, !0);
	y(an), y(nn);
	var Q = k(nn, 2), un = R(Q), dn = R(un), $ = R(dn);
	D($), se($, (e) => G(b, e), () => M(b));
	var er = k($, 2), tr = (e) => {
		n(e, {
			variant: "secondary",
			type: "button",
			className: "clear-input-btn",
			get ariaLabel() {
				return M(nt);
			},
			onClick: at,
			get onmousedown() {
				return a;
			},
			get ontouchstart() {
				return a;
			},
			children: (e, t) => {
				var n = ci();
				v(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	w(er, (e) => {
		g().length > 0 && e(tr);
	}), y(dn), y(un);
	var nr = k(un, 2), rr = (e) => {
		var t = ta(), n = R(t), r = j(n, !0), i = k(n, 2), a = (e) => {
			var t = ui(), n = I(t), r = R(n);
			D(r), r.value = r.__value = "plain";
			var i = k(r);
			y(n);
			var a = k(n, 2), o = R(a);
			D(o), o.value = o.__value = "encrypted";
			var c = k(o);
			y(a);
			var l = k(a, 2), u = (e) => {
				var t = li(), n = R(t);
				D(n), n.value = n.__value = "passkey";
				var r = k(n);
				y(t), P((e) => C(r, ` ${e ?? ""}`), [() => s()("loginDialog.storage_passkey")]), A(p, [], n, () => M(K), (e) => G(K, e)), v(e, t);
			};
			w(l, (e) => {
				ie() && e(u);
			});
			var d = k(l, 2), f = R(d);
			D(f), f.value = f.__value = "none";
			var m = k(f);
			y(d), P((e, t, n) => {
				C(i, ` ${e ?? ""}`), C(c, ` ${t ?? ""}`), C(m, ` ${n ?? ""}`);
			}, [
				() => s()("loginDialog.storage_plain"),
				() => s()("loginDialog.storage_encrypted"),
				() => s()("loginDialog.storage_none")
			]), A(p, [], r, () => M(K), (e) => G(K, e)), A(p, [], o, () => M(K), (e) => G(K, e)), A(p, [], f, () => M(K), (e) => G(K, e)), v(e, t);
		}, o = (e) => {
			var t = di(), n = I(t), r = R(n);
			D(r), r.value = r.__value = "encrypted";
			var i = k(r);
			y(n);
			var a = k(n, 2), o = R(a);
			D(o), o.value = o.__value = "none";
			var c = k(o);
			y(a), P((e, t) => {
				C(i, ` ${e ?? ""}`), C(c, ` ${t ?? ""}`);
			}, [() => s()("loginDialog.storage_keep_encrypted"), () => s()("loginDialog.storage_none")]), A(ee, [], r, () => M(q), (e) => G(q, e)), A(ee, [], o, () => M(q), (e) => G(q, e)), v(e, t);
		};
		w(i, (e) => {
			M(X) === "nsec" ? e(a) : e(o, -1);
		});
		var c = k(i, 2), l = (e) => {
			var t = ea(), n = j(t, !0);
			P(() => C(n, M(tt))), v(e, t);
		};
		w(c, (e) => {
			M(tt) && e(l);
		}), y(t), P((e) => {
			t.disabled = _(), C(r, e);
		}, [() => s()("loginDialog.storage_label")]), v(e, t);
	};
	w(nr, (e) => {
		M(X) && e(rr);
	});
	var ir = k(nr, 2), ar = (e) => {
		var t = ra(), n = R(t);
		D(n), se(n, (e) => G(x, e), () => M(x));
		var r = k(n, 2), i = (e) => {
			var t = na();
			D(t), se(t, (e) => G(S, e), () => M(S)), P((e, n) => {
				U(t, "type", M(Y) ? "text" : "password"), U(t, "placeholder", e), U(t, "aria-label", n), t.disabled = _();
			}, [() => s()("loginDialog.password_confirm"), () => s()("loginDialog.password_confirm")]), te("input", t, () => M(S)?.setCustomValidity("")), O(t, () => M(le), (e) => G(le, e)), v(e, t);
		};
		w(r, (e) => {
			M(et) && e(i);
		});
		var a = k(r, 2), o = R(a);
		D(o);
		var c = k(o);
		y(a), y(t), P((e, t, r) => {
			U(n, "type", M(Y) ? "text" : "password"), U(n, "autocomplete", M(et) ? "new-password" : "current-password"), U(n, "placeholder", e), U(n, "aria-label", t), n.disabled = _(), C(c, ` ${r ?? ""}`);
		}, [
			() => s()("loginDialog.password"),
			() => s()("loginDialog.password"),
			() => s()("loginDialog.show_password")
		]), te("input", n, () => M(x)?.setCustomValidity("")), O(n, () => M(J), (e) => G(J, e)), F(o, () => M(Y), (e) => G(Y, e)), v(e, t);
	};
	w(ir, (e) => {
		M(de) && e(ar);
	});
	var or = k(ir, 2), sr = (e) => {
		var t = ia(), n = j(t, !0);
		P(() => C(n, M(E))), v(e, t);
	};
	w(or, (e) => {
		M(E) && e(sr);
	});
	var cr = k(or, 2);
	{
		let e = H(() => _() ? "loading" : "");
		n(cr, {
			variant: "primary",
			shape: "square",
			type: "submit",
			get disabled() {
				return _();
			},
			get className() {
				return `save-btn u-control ${M(e) ?? ""}`;
			},
			children: (e, t) => {
				var n = z(), r = I(n), i = (e) => {
					u(e, { showLoader: !0 });
				}, a = (e) => {
					var t = T();
					P((e) => C(t, e), [() => s()("loginDialog.submit_login")]), v(e, t);
				};
				w(r, (e) => {
					_() ? e(i) : e(a, -1);
				}), v(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	y(Q), y(tn), P((e, t, n) => {
		h(tn, 1, ae(r.publicKeyOnly ? "public-key-section" : "secret-key-section"), "svelte-avbusb"), C(sn, e), C(ln, t), U($, "type", r.publicKeyOnly ? "text" : "password"), U($, "placeholder", r.publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."), U($, "id", r.publicKeyOnly ? "publicKeyLogin" : "secretKey"), U($, "name", r.publicKeyOnly ? "publicKeyLogin" : "secretKey"), U($, "autocomplete", r.publicKeyOnly ? "off" : "current-password"), U($, "spellcheck", !r.publicKeyOnly && void 0), U($, "title", n);
	}, [
		() => r.publicKeyOnly ? s()("loginDialog.input_public_key") : s()("loginDialog.login_with_secret"),
		() => r.publicKeyOnly ? s()("loginDialog.hint_input_public_key") : s()("loginDialog.hint_input_secret"),
		() => r.publicKeyOnly ? s()("loginDialog.hint_input_public_key") : s()("loginDialog.hint_input_secret")
	]), oe("submit", Q, function(e) {
		r.onBeforeSubmit?.(), e.preventDefault(), dt();
	}), te("input", $, () => {
		G(E, ""), M(b)?.setCustomValidity(""), r.publicKeyOnly && oi.test(M(b)?.value ?? "") && (g(""), M(b) && (M(b).value = ""), G(E, s()("loginDialog.public_key_only"), !0));
	}), O($, g), v(t, tn), N(), d();
}
b(["input"]);
var ca = _("<div><span style=\"word-break:break-all\"> </span></div>"), la = _("<div class=\"toast npub-toast svelte-1vy8d2x\"><!> <!></div>"), ua = _("<div class=\"divider svelte-1vy8d2x\"><span class=\"svelte-1vy8d2x\"> </span></div> <!>", 1), da = _("<!> <div class=\"login-body login-page svelte-1vy8d2x\"><p class=\"login-page-hint svelte-1vy8d2x\"> </p> <div><div class=\"login-method-list svelte-1vy8d2x\"><fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!> <!></fieldset> <!> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div></div>", 1), eo = _("<!> <!>", 1), to = {
	hash: "svelte-1vy8d2x",
	code: ".existing-login-methods.svelte-1vy8d2x {display:contents;}.login-method-list.svelte-1vy8d2x {display:flex;flex-direction:column;gap:10px;width:100%;}\n\n    /* Each login method is a card: icon tile, name and description, arrow. */.ehagaki-app-root .login-dialog button.login-method-card {--btn-bg: var(--dialog-bg2);justify-content:flex-start;gap:12px;min-height:68px;padding:10px 12px;border:1px solid var(--border-hr);color:var(--text);text-align:start;transition:border-color 0.15s,\n            background-color 0.15s;}\n\n    @media (hover: hover) and (pointer: fine) {.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n    }.ehagaki-app-root .login-dialog button.login-method-card:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}\n\n    /* A method that cannot be used here is shown small and gray. */.ehagaki-app-root .login-dialog button.login-method-card.unavailable {--btn-bg: transparent;min-height:56px;border-style:dashed;opacity:1;}.login-dialog button.login-method-card.unavailable .icon-tile {background:var(--dialog-bg2);}.login-dialog button.login-method-card.unavailable .method-icon {--svg: var(--text-light);}.login-dialog button.login-method-card.unavailable .btn-text {color:var(--text-light);font-size:0.95rem;}.login-dialog form {width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;}\n\n    /* トースト用スタイル */.toast.svelte-1vy8d2x {position:fixed;top:0px;left:50%;translate:-50% 0;display:flex;width:100%;max-width:500px;background:var(--dialog-bg);color:var(--text);border-radius:0 0 var(--radius) var(--radius);z-index:101;font-family:monospace;font-size:1rem;line-height:1.2;word-break:break-all;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 14px 14px;margin-bottom:8px;}\n    @keyframes svelte-1vy8d2x-toast-fadein {\n        from {\n            opacity: 0;\n            translate: -50% -10px;\n        }\n        to {\n            opacity: 0.98;\n            translate: -50% 0;\n        }\n    }\n\n    /* Shared by the login method sections in ./login/. */.login-dialog .parent-client-feedback,\n    .login-dialog .section-feedback {font-size:0.95rem;text-align:center;}.login-dialog .parent-client-feedback.info,\n    .login-dialog .section-feedback.info {color:var(--text-light);}.login-dialog .parent-client-feedback.error,\n    .login-dialog .section-feedback.error {background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));}.login-dialog .secret-input-row,\n    .login-dialog .bunker-input-row {display:flex;gap:6px;width:100%;flex:none;}.login-dialog .input-shell {position:relative;display:flex;align-items:center;flex:1;min-width:0;}.login-dialog .secret-input,\n    .login-dialog .bunker-input {font-family:monospace;font-size:1rem;padding:0.6rem 3.25rem 0.6rem 0.6rem;background-color:var(--btn-bg);border:none;flex:1;min-width:0;}.ehagaki-app-root button.clear-input-btn {position:absolute;inset:50% auto 50% auto;right:2px;transform:translateY(-50%);width:46px;min-width:46px;height:46px;min-height:46px;padding:0;display:inline-flex;align-items:center;justify-content:center;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);flex:0 0 auto;z-index:1;}.ehagaki-app-root button.clear-input-btn:hover:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:active:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:focus-visible,\n    .ehagaki-app-root button.clear-input-btn:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.clear-input-btn:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.login-dialog .clear-input-icon {width:24px;height:24px;mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 600px) {.login-dialog .bunker-input-row,\n        .login-dialog .secret-input-row {flex-direction:column;}\n    }.login-body.svelte-1vy8d2x {display:flex;flex-direction:column;width:100%;}\n\n    /* ログインのページ: 余白は自分で持ち、見出し行をパネルの端まで広げる */.login-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.login-page.svelte-1vy8d2x {container-type:inline-size;padding:16px;}.login-page-hint.svelte-1vy8d2x {margin:0 0 16px;color:var(--text-light);font-size:0.9rem;}\n\n    /*\n     * パネルが広いときは、署名アプリなどの方法と鍵の入力を左右に並べ、\n     * 「または」は縦の区切りにする\n     */\n    @container (min-width: 640px) {.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:start;column-gap:20px;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) {flex-direction:column;align-self:stretch;width:auto;margin:0;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::before,\n        .login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::after {width:1px;height:auto;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) span:where(.svelte-1vy8d2x) {padding:10px 0;}\n    }.divider.svelte-1vy8d2x {display:flex;align-items:center;text-align:center;margin:18px 0 14px;width:100%;}.divider.svelte-1vy8d2x::before,\n    .divider.svelte-1vy8d2x::after {content:\"\";flex:1;height:1px;background:var(--border-hr);}.divider.svelte-1vy8d2x span:where(.svelte-1vy8d2x) {color:var(--text-light);padding:0 12px;font-size:0.85rem;}input.u-control, button.u-control {min-height:50px;min-width:60px;width:100%;display:inline-flex;align-items:center;}\n\n    @media (min-width: 601px) {.bunker-connect-btn.u-control {width:120px;}\n    }"
};
function no(t, n) {
	ne(n, !0), re(t, to);
	let r = () => ce(e, "$_", i), [i, a] = L(), o = B(n, "show", 15, !1), c = B(n, "secretKey", 15), u = B(n, "nosskeyBusy", 3, !1), d = B(n, "isParentClientAvailable", 3, !1), f = B(n, "isLoadingParentClient", 3, !1), p = B(n, "isNip07ExtensionAvailable", 3, !1), m = B(n, "isLoadingNip07", 3, !1), te = B(n, "isLoadingNip46", 3, !1), g = B(n, "isPreparingNip46NostrConnect", 3, !1), _ = B(n, "isWaitingNip46NostrConnect", 3, !1), ie = B(n, "isHandshakeStartedNip46NostrConnect", 3, !1), ae = B(n, "nip46NostrConnectUri", 3, null), b = B(n, "nip46NostrConnectErrorMessage", 3, ""), x = B(n, "initialNostrConnectRelayCandidates", 19, () => []), S = B(n, "isAddAccountMode", 3, !1), T = B(n, "onBack", 3, void 0), E = B(n, "localNsecAuthEnabled", 3, !0), D = B(n, "publicKeyAuthEnabled", 3, !0), oe = B(n, "passkeyStorageAvailable", 3, !1), O = H(() => !E() && D());
	function A() {
		return !u() && (o(!1), n.onClose?.(), !0);
	}
	s(() => o(), A, !0);
	let F = new l(), z = H(() => F.isValid), U = H(() => F.npub), K = H(() => F.nprofile), q = W(!1), J = W(void 0);
	function le() {
		M(J)?.cleanupNostrConnectDirectOpenState();
	}
	ue(() => o(), () => {
		c("");
	}), V(() => {
		c() !== void 0 && F.setNsec(M(O) && oi.test(c()) ? "" : c());
	});
	var Y = { requestClose: function() {
		return !o() || A();
	} }, Z = eo(), de = I(Z), et = (e) => {
		var t = la(), n = R(t), r = (e) => {
			var t = ca(), n = R(t), r = j(n, !0);
			y(t), P(() => C(r, M(U))), v(e, t);
		};
		w(n, (e) => {
			M(U) && e(r);
		});
		var i = k(n, 2), a = (e) => {
			var t = ca(), n = R(t), r = j(n, !0);
			y(t), P(() => C(r, M(K))), v(e, t);
		};
		w(i, (e) => {
			M(K) && e(a);
		}), y(t), v(e, t);
	};
	w(de, (e) => {
		(M(U) || M(K)) && e(et);
	});
	var tt = k(de, 2);
	{
		let e = H(() => S() ? r()("loginDialog.add_account_title") : E() ? r()("loginDialog.input_secret") : r()("app.login")), t = H(() => S() ? r()("loginDialog.add_account_hint") : E() ? r()("loginDialog.hint_input_secret") : r()("loginDialog.login_methods_hint"));
		ee(tt, {
			onOpenChange: (e) => !e && A(),
			onInteractOutside: (e) => {
				u() && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				u() && e.preventDefault();
			},
			get title() {
				return M(e);
			},
			get description() {
				return M(t);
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
			children: (e, t) => {
				var i = da(), a = I(i), s = (e) => {
					{
						let t = H(() => r()("loginDialog.add_account_title")), n = H(() => r()("loginDialog.back_to_profile"));
						X(e, {
							get title() {
								return M(t);
							},
							get onBack() {
								return T();
							},
							get backLabel() {
								return M(n);
							}
						});
					}
				}, l = (e) => {
					{
						let t = H(() => r()("app.login"));
						X(e, { get title() {
							return M(t);
						} });
					}
				};
				w(a, (e) => {
					S() ? e(s) : e(l, -1);
				});
				var ee = k(a, 2), ne = R(ee), re = j(ne, !0), A = k(ne, 2);
				let N;
				var F = R(A), L = R(F), B = R(L), ce = (e) => {
					sn(e, {
						get open() {
							return o();
						},
						get isLoadingParentClient() {
							return f();
						},
						get onParentClientLogin() {
							return n.onParentClientLogin;
						},
						onBeforeLogin: le
					});
				};
				w(B, (e) => {
					d() && e(ce);
				}), un(k(B, 2), {
					get open() {
						return o();
					},
					get isNip07Available() {
						return p();
					},
					get isLoadingNip07() {
						return m();
					},
					get onNip07Login() {
						return n.onNip07Login;
					},
					onBeforeLogin: le
				}), y(L);
				var V = k(L, 2), U = (e) => {
					{
						let t = H(() => u() || m() || te() || M(q));
						nr(e, {
							get nosskeyBusy() {
								return u();
							},
							get disabled() {
								return M(t);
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
				w(V, (e) => {
					n.onNosskeyLogin && e(U);
				});
				var W = k(V, 2), K = R(W);
				se(ai(K, {
					get open() {
						return o();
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
						return te();
					},
					get isPreparingNip46NostrConnect() {
						return g();
					},
					get isWaitingNip46NostrConnect() {
						return _();
					},
					get isHandshakeStartedNip46NostrConnect() {
						return ie();
					},
					get nip46NostrConnectUri() {
						return ae();
					},
					get nip46NostrConnectErrorMessage() {
						return b();
					},
					get initialNostrConnectRelayCandidates() {
						return x();
					}
				}), (e) => G(J, e, !0), () => M(J)), y(W), y(F);
				var Y = k(F, 2), Z = R(Y), ue = (e) => {
					var t = ua(), i = I(t), a = R(i), s = j(a, !0);
					y(i), sa(k(i, 2), {
						get open() {
							return o();
						},
						get isValid() {
							return M(z);
						},
						get publicKeyOnly() {
							return M(O);
						},
						get onSave() {
							return n.onSave;
						},
						onBeforeSubmit: le,
						get passkeyStorageAvailable() {
							return oe();
						},
						get secretKey() {
							return c();
						},
						set secretKey(e) {
							c(e);
						},
						get isSavingSecretKey() {
							return M(q);
						},
						set isSavingSecretKey(e) {
							G(q, e, !0);
						}
					}), P((e) => C(s, e), [() => r()("common.or")]), v(e, t);
				};
				w(Z, (e) => {
					(E() || D()) && e(ue);
				}), y(Y), y(A), y(ee), P((e) => {
					C(re, e), N = h(A, 1, "login-columns svelte-1vy8d2x", null, N, { "has-key-section": E() || D() }), L.disabled = u(), W.disabled = u(), Y.disabled = u();
				}, [() => S() ? r()("loginDialog.add_account_hint") : r()("loginDialog.login_methods_hint")]), v(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	v(t, Z);
	var nt = N(Y);
	return a(), nt;
}
export { no as default };

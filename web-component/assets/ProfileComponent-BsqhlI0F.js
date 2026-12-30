import { Ja as f, Nc as te, Pc as ot, Ut as r, _a as i, fn as a, qa as k, tl as N, ul as c, wa as l, yi as u, zr as d } from "./App-BWe8HNPG.js";
import { $ as e, C, Et as m, H, Ht as g, M, Ot as v, Pt as y, Q, R as ee, Rt as x, St as S, Vt as p, W, Y as t, _t as T, at as E, bt as D, et, k as re, mt as O, o, pt as A, q, r as _, s, vt as P, x as ie, xt as F, zt as I } from "./index-client-w1jwvPgF.js";
import { t as ae } from "./PanelPageHeader-BSekw4i8.js";
import { t as oe } from "./accountLoginMethodLabel-B5l6WKpI.js";
var se = t("<span class=\"account-type-badge public-key-status svelte-1qzltz2\"> </span>"), ce = t("<div class=\"copy-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div>"), le = t("<div class=\"profile-info-row svelte-1qzltz2\"><div class=\"profile-info-content svelte-1qzltz2\"><span class=\"profile-info-text svelte-1qzltz2\"> </span> <!></div></div>"), ue = t("<div class=\"logout-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span> </span>", 1), de = t("<div class=\"recovery-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"recovery-description svelte-1qzltz2\"> </div> <!></div>"), ne = t("<div class=\"nosskey-switch-status svelte-1qzltz2\" role=\"status\"><!> <span class=\"nosskey-switch-text svelte-1qzltz2\"> </span> <!></div>"), tt = t("<span class=\"active-badge svelte-1qzltz2\"> </span>"), nt = t("<div><div class=\"account-row svelte-1qzltz2\"><button class=\"account-info-button svelte-1qzltz2\"><!> <div class=\"account-details svelte-1qzltz2\"><span class=\"account-name svelte-1qzltz2\"> </span> <span class=\"account-meta-row svelte-1qzltz2\"><span class=\"account-npub-short svelte-1qzltz2\"> </span> <span class=\"account-type-badge svelte-1qzltz2\"> </span></span></div> <!></button> <button class=\"account-logout-button svelte-1qzltz2\"><div class=\"logout-icon svg-icon svelte-1qzltz2\"></div></button></div></div>"), rt = t("<div class=\"plus-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span class=\"add-account-label svelte-1qzltz2\"> </span>", 1), it = t("<div class=\"accounts-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"account-list svelte-1qzltz2\"></div> <!></div>"), at = t("<!> <div class=\"profile-page svelte-1qzltz2\"><div class=\"profile-container svelte-1qzltz2\"><div class=\"profile-column svelte-1qzltz2\"><div class=\"current-account-section svelte-1qzltz2\"><div class=\"profile-summary svelte-1qzltz2\"><!> <div class=\"profile-identity svelte-1qzltz2\"><div class=\"profile-name svelte-1qzltz2\"> </div> <!></div></div> <div class=\"nostr-ids svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"profile-info-container svelte-1qzltz2\"><!> <!></div></div></div> <!></div> <div class=\"profile-column svelte-1qzltz2\"><!> <!> <!></div></div></div>", 1), L = {
	hash: "svelte-1qzltz2",
	code: ".nosskey-switch-status.svelte-1qzltz2 {display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;padding:8px 12px;box-sizing:border-box;border:1px solid var(--border-hr);background:var(--dialog-bg2);}.nosskey-switch-text.svelte-1qzltz2 {flex:1 1 auto;min-width:0;}.nosskey-switch-status .nosskey-switch-cancel {min-height:40px;padding:4px 14px;}\n\n\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.profile-dialog .dialog-content {align-items:stretch;padding:0;}.profile-page.svelte-1qzltz2 {container-type:inline-size;width:100%;padding:16px;}.profile-container.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;width:100%;}.profile-column.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;min-width:0;}\n\n    /* パネルが広いときは「自分の情報」と「アカウント」を左右に並べる */\n    @container (min-width: 640px) {.profile-container.svelte-1qzltz2 {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:24px 32px;}\n    }.current-account-section.svelte-1qzltz2 {display:flex;flex-direction:column;width:100%;gap:20px;}\n\n    /* アバターと名前を横に並べる（狭い画面でも縦に積まない） */.profile-summary.svelte-1qzltz2 {display:flex;align-items:center;width:100%;min-width:0;gap:14px;.profile-image-container {width:72px;height:72px;flex:0 0 72px;border-radius:var(--radius);overflow:hidden;}.profile-image {width:100%;height:100%;object-fit:cover;}.profile-image-placeholder {width:100%;height:100%;}}.profile-identity.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;}.profile-name.svelte-1qzltz2 {max-width:100%;overflow:hidden;color:var(--text);font-size:1.375rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.nostr-ids.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;min-width:0;.profile-info-container:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;.profile-info-row:where(.svelte-1qzltz2) {min-height:50px;width:100%;min-width:0;display:flex;flex-direction:column;.profile-info-content:where(.svelte-1qzltz2) {display:flex;align-items:stretch;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);overflow:hidden;width:100%;min-width:0;.profile-info-text:where(.svelte-1qzltz2) {flex:1 1 auto;min-width:0;font-family:monospace;font-size:1rem;line-height:1.2;color:var(--text);margin:10px 0 10px 12px;overflow-wrap:anywhere;}}}}}.copy-button {height:auto;width:48px;flex:0 0 48px;--btn-bg: transparent;background-color:transparent;.copy-icon.svelte-1qzltz2 {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}.profile-info-label.svelte-1qzltz2 {font-size:0.85rem;font-weight:600;color:var(--text-light);}.accounts-section.svelte-1qzltz2 {display:flex;flex-direction:column;gap:8px;width:100%;.account-list:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:8px;}\n\n        /* Each account is one card; the switch and logout buttons sit inside it. */.account-item:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:stretch;padding:0;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);transition:border-color 0.15s,\n                background-color 0.15s;.account-row:where(.svelte-1qzltz2) {display:flex;align-items:stretch;}\n\n            @media (hover: hover) and (pointer: fine) {&:not(.active):has(.account-info-button:where(.svelte-1qzltz2):hover:not(:disabled)) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n            }&.active {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 10%);:disabled {opacity:1;}}}.account-avatar {width:38px;height:38px;border-radius:var(--radius);overflow:hidden;flex-shrink:0;}.account-avatar-img {width:100%;height:100%;object-fit:cover;}.account-avatar-placeholder {width:100%;height:100%;}.account-details:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:flex-start;min-width:0;width:100%;gap:2px;}.account-meta-row:where(.svelte-1qzltz2) {display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;min-width:0;width:100%;}.account-name:where(.svelte-1qzltz2) {max-width:100%;font-size:1rem;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex-shrink:1;}.account-npub-short:where(.svelte-1qzltz2) {font-size:0.7rem;color:var(--text-light);font-family:monospace;white-space:nowrap;flex-shrink:0;}.account-type-badge:where(.svelte-1qzltz2) {font-size:0.75rem;color:var(--text-light);}.active-badge:where(.svelte-1qzltz2) {font-size:0.875rem;font-weight:600;color:var(--theme);margin-inline-start:auto;flex-shrink:0;}.account-logout-button:where(.svelte-1qzltz2) {display:flex;align-items:center;justify-content:center;width:52px;min-height:60px;background-color:transparent;border:none;border-inline-start:1px solid var(--border-hr);cursor:pointer;flex-shrink:0;color:var(--text-light);transition:background-color 0.15s,\n                color 0.15s;\n\n            @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:rgba(239, 68, 68, 0.1);color:#ef4444;}\n            }&:disabled {opacity:0.4;cursor:default;}}.add-account-label:where(.svelte-1qzltz2) {font-size:1rem;font-weight:600;}}\n\n    /* A dashed \"add\" row under the list, quieter than a filled button. */.ehagaki-app-root button.add-account-btn {display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:52px;margin-top:2px;border-style:dashed;transition:border-color 0.15s,\n            background-color 0.15s;}.ehagaki-app-root button.add-account-btn .plus-icon {--svg: var(--theme);}.logout-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6c6f676f75745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;}.public-key-status.svelte-1qzltz2 {color:var(--text-light);font-size:0.85rem;}.recovery-section.svelte-1qzltz2 {width:100%;display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--border-hr);background:var(--dialog-bg2);.recovery-description:where(.svelte-1qzltz2) {color:var(--text-light);font-size:0.9rem;line-height:1.4;}.recovery-logout-btn {width:100%;min-height:44px;display:inline-flex;align-items:center;gap:8px;}}.account-info-button.svelte-1qzltz2 {display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:60px;padding:8px 12px;background-color:transparent;border:none;text-align:start;cursor:pointer;color:inherit;font:inherit;&:disabled {cursor:default;}}.plus-icon.svg-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6164645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;flex-shrink:0;}"
};
function n(e, t) {
	I(t, !0), M(e, L);
	let n = () => s(N, "$_", R), [R, z] = o(), B = _(t, "show", 15, !1), V = _(t, "fallbackRecoveryPubkeyHex", 3, ""), h = _(t, "nosskeySwitching", 3, !1), U = _(t, "accounts", 19, () => []), st = _(t, "accountProfiles", 19, () => /* @__PURE__ */ new Map()), w = _(t, "isLoggingOut", 3, !1), G = _(t, "isSwitchingAccount", 3, !1), ct = _(t, "profilePending", 3, !1);
	function K() {
		B(!1), t.onClose?.();
	}
	i(() => B(), K, !0);
	let j = y(() => a.value), J = y(() => c.value), Y = v(S(a.value)), X = y(() => E(J)?.pubkey || V() || ""), Z = y(() => E(Y).npub || (E(X) ? function(e) {
		try {
			return te(e);
		} catch {
			return "";
		}
	}(E(X)) : "")), lt = y(() => E(Y).displayName || E(Y).name ? E(Y).displayName || E(Y).name : n()("profileDialog.profile_image_alt")), ut = y(() => n()("profileDialog.profile_image_fallback")), dt = y(() => U().length === 0 && !!E(X));
	O(() => {
		!w() && E(j) && m(Y, E(j), !0);
	});
	function en(e) {
		let n = e || E(J)?.pubkey || V() || "";
		n && t.onLogout?.(n);
	}
	async function b(e, t) {
		return u(e, t, navigator, window);
	}
	var tn = { requestClose: function() {
		return B() && K(), !0;
	} };
	{
		let i = y(() => n()("profileDialog.title")), a = y(() => n()("profileDialog.npub"));
		r(e, {
			onOpenChange: (e) => !e && K(),
			get title() {
				return E(i);
			},
			get description() {
				return E(a);
			},
			contentClass: "profile-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return B();
			},
			set open(e) {
				B(e);
			},
			children: (e, r) => {
				var i = at(), a = P(i);
				{
					let e = y(() => n()("profileDialog.title"));
					ae(a, { get title() {
						return E(e);
					} });
				}
				var N = F(a, 2), c = T(N), u = T(c), m = T(u), M = T(m), v = T(M);
				d(v, {
					get pubkeyHex() {
						return E(X);
					},
					get displayName() {
						return E(Y).displayName;
					},
					get name() {
						return E(Y).name;
					},
					showLoadingIndicator: !0,
					get pending() {
						return ct();
					},
					get src() {
						return E(Y).picture;
					},
					get alt() {
						return E(lt);
					},
					rootClassName: "profile-image-container",
					imageClassName: "profile-image",
					fallbackClassName: "profile-image-placeholder",
					get fallbackAriaLabel() {
						return E(ut);
					}
				});
				var x = F(v, 2), S = T(x), O = D(S, !0), o = F(S, 2), _ = (e) => {
					var t = se(), r = D(t, !0);
					A((e) => W(r, e), [() => n()("profileDialog.public_key_login_active")]), q(e, t);
				};
				H(o, (e) => {
					E(J).type === "npub" && e(_);
				}), g(x), g(M);
				var s = F(M, 2), I = T(s), L = D(I, !0), R = F(I, 2), z = T(R), B = (e) => {
					var t = le(), r = T(t), i = T(r), a = D(i, !0), k = F(i, 2);
					{
						let e = y(() => n()("profileDialog.copy_npub")), t = y(() => n()("common.copySuccess"));
						f(k, {
							shape: "square",
							className: "copy-button",
							onClick: () => b(E(Z), "npub"),
							get ariaLabel() {
								return E(e);
							},
							get floatingMessage() {
								return E(t);
							},
							children: (e, t) => {
								var n = ce();
								q(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					g(r), g(t), A(() => W(a, E(Z))), q(e, t);
				};
				H(z, (e) => {
					E(Z) && e(B);
				});
				var V = F(z, 2), j = (e) => {
					var t = le(), r = T(t), i = T(r), a = D(i, !0), k = F(i, 2);
					{
						let e = y(() => n()("profileDialog.copy_nprofile")), t = y(() => n()("common.copySuccess"));
						f(k, {
							className: "copy-button",
							onClick: () => b(E(Y).nprofile, "nprofile"),
							get ariaLabel() {
								return E(e);
							},
							get floatingMessage() {
								return E(t);
							},
							children: (e, t) => {
								var n = ce();
								q(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					g(r), g(t), A(() => W(a, E(Y).nprofile)), q(e, t);
				};
				H(V, (e) => {
					E(Y).nprofile && e(j);
				}), g(R), g(s), g(m);
				var tn = F(m, 2), nn = (e) => {
					var t = de(), r = T(t), i = D(r, !0), a = F(r, 2), k = D(a, !0), N = F(a, 2);
					{
						let e = y(() => w() || G()), t = y(() => n()("profileDialog.recovery_logout_current"));
						f(N, {
							className: "recovery-logout-btn",
							variant: "danger",
							shape: "square",
							get disabled() {
								return E(e);
							},
							onClick: () => en(E(X)),
							get ariaLabel() {
								return E(t);
							},
							children: (e, t) => {
								var r = ue(), i = F(P(r), 2), a = D(i, !0);
								A((e) => W(a, e), [() => n()("profileDialog.recovery_logout_current")]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					g(t), A((e, t) => {
						W(i, e), W(k, t);
					}, [() => n()("profileDialog.recovery_title"), () => n()("profileDialog.recovery_description")]), q(e, t);
				};
				H(tn, (e) => {
					E(dt) && e(nn);
				}), g(u);
				var rn = F(u, 2), an = T(rn), on = (e) => {
					k(e, {});
				};
				H(an, (e) => {
					t.onSwitchNosskeyAccount && e(on);
				});
				var $ = F(an, 2), sn = (e) => {
					var r = ne(), i = T(r);
					l(i, {
						showLoader: !0,
						variant: "spinner",
						loaderSize: 20
					});
					var a = F(i, 2), k = D(a, !0), N = F(a, 2);
					f(N, {
						variant: "secondary",
						shape: "square",
						className: "nosskey-switch-cancel",
						get onClick() {
							return t.cancelNosskeySwitch;
						},
						children: (e, t) => {
							p();
							var r = Q();
							A((e) => W(r, e), [() => n()("nosskey.cancel")]), q(e, r);
						},
						$$slots: { default: !0 }
					}), g(r), A((e) => W(k, e), [() => n()("nosskey.preparing")]), q(e, r);
				};
				H($, (e) => {
					h() && e(sn);
				});
				var cn = F($, 2), ln = (e) => {
					var r = it(), i = T(r), a = D(i, !0), k = F(i, 2);
					ee(k, 21, U, (e) => e.pubkeyHex, (e, r) => {
						let i = y(() => E(r).pubkeyHex === E(J)?.pubkey), a = y(() => st().get(E(r).pubkeyHex));
						var k = nt();
						let N;
						var c = T(k), l = T(c), u = T(l);
						{
							let e = y(() => E(a)?.displayName), t = y(() => E(a)?.name), k = y(() => E(i) && ct()), N = y(() => E(a)?.picture), c = y(() => E(a)?.displayName || E(a)?.name || n()("profileDialog.profile_image_alt"));
							d(u, {
								get pubkeyHex() {
									return E(r).pubkeyHex;
								},
								get displayName() {
									return E(e);
								},
								get name() {
									return E(t);
								},
								showLoadingIndicator: !0,
								get pending() {
									return E(k);
								},
								get src() {
									return E(N);
								},
								get alt() {
									return E(c);
								},
								rootClassName: "account-avatar",
								imageClassName: "account-avatar-img",
								fallbackClassName: "account-avatar-placeholder",
								get fallbackAriaLabel() {
									return E(ut);
								}
							});
						}
						var f = F(u, 2), m = T(f), M = D(m, !0), v = F(m, 2), Q = T(v), ee = D(Q, !0), x = F(Q, 2), S = D(x, !0);
						g(v), g(f);
						var p = F(f, 2), O = (e) => {
							var t = tt(), r = D(t, !0);
							A((e) => W(r, e), [() => n()("profileDialog.active")]), q(e, t);
						};
						H(p, (e) => {
							E(i) && e(O);
						}), g(l);
						var o = F(l, 2);
						g(c), g(k), A((e, n, a, c) => {
							N = re(k, 1, "account-item svelte-1qzltz2", null, N, { active: E(i) }), C(l, "disabled", E(i) || G() || h() || E(r).type === "nosskey" && !t.onSwitchNosskeyAccount), W(M, e), W(ee, n), W(S, a), C(o, "disabled", w() || G() || h()), ie(o, "aria-label", c);
						}, [
							() => E(a)?.displayName || E(a)?.name || n()("profileDialog.anonymous"),
							() => function(e) {
								try {
									let t = te(e);
									return ot(t, 9, 4);
								} catch {
									return "";
								}
							}(E(r).pubkeyHex),
							() => oe(E(r).type, {
								keyStorage: E(r).type === "nsec" ? t.getSecretKeyStorage?.(E(r).pubkeyHex) : null,
								nosskeyAvailable: !!t.onSwitchNosskeyAccount
							}).map((e) => n()(e)).join(" · "),
							() => n()("profileDialog.logout_account")
						]), et("click", l, () => {
							E(r).type === "nosskey" ? t.onSwitchNosskeyAccount?.(E(r).pubkeyHex).then((e) => {
								e && K();
							}) : function(e) {
								t.onSwitchAccount?.(e), K();
							}(E(r).pubkeyHex);
						}), et("click", o, () => en(E(r).pubkeyHex)), q(e, k);
					}), g(k);
					var N = F(k, 2);
					f(N, {
						onClick: () => t.onAddAccount?.(),
						variant: "outline",
						className: "add-account-btn",
						shape: "square",
						children: (e, t) => {
							var r = rt(), i = F(P(r), 2), a = D(i, !0);
							A((e) => W(a, e), [() => n()("profileDialog.add_account")]), q(e, r);
						},
						$$slots: { default: !0 }
					}), g(r), A((e) => W(a, e), [() => n()("profileDialog.accounts")]), q(e, r);
				};
				H(cn, (e) => {
					U().length > 0 && e(ln);
				}), g(rn), g(c), g(N), A((e, t) => {
					W(O, e), W(L, t);
				}, [() => E(Y).displayName || E(Y).name || n()("profileDialog.anonymous"), () => n()("profileDialog.npub")]), q(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	var nn = x(tn);
	return z(), nn;
}
e(["click"]);
export { n as default };

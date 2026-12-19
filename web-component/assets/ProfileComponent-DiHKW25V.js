import { $ as e, At as t, D as n, Ft as r, It as i, J as a, K as o, M as s, Q as c, R as l, U as u, V as d, Z as f, _t as p, gt as m, ht as h, it as g, kt as _, lt as v, mt as y, o as b, pt as x, r as S, s as C, ut as w, wt as T, x as ee, xt as E, yt as D } from "./index-client-BT0G1IZp.js";
import { Y as O } from "./create-id-CKC7oW-9.js";
import { d as k, f as A } from "./nostrUtils-CQaga5_m.js";
import { r as j } from "./authStore.svelte-mgRwc_mX.js";
import { t as M } from "./Button-9_UETx-2.js";
import { t as te } from "./ProfileAvatar-5FgAsi3L.js";
import { t as ne } from "./LoadingPlaceholder-B958_92K.js";
import { a as N } from "./clipboardUtils-kYAPKACk.js";
import { X as P, _t as re, tt as F, vt as ie } from "./App-CJLvP9Ut.js";
import { t as ae } from "./PanelPageHeader-DZIlnymQ.js";
import { t as oe } from "./accountLoginMethodLabel-B5l6WKpI.js";
var se = a("<span class=\"account-type-badge public-key-status svelte-1qzltz2\"> </span>"), I = a("<div class=\"copy-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div>"), L = a("<div class=\"profile-info-row svelte-1qzltz2\"><div class=\"profile-info-content svelte-1qzltz2\"><span class=\"profile-info-text svelte-1qzltz2\"> </span> <!></div></div>"), ce = a("<div class=\"logout-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span> </span>", 1), le = a("<div class=\"recovery-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"recovery-description svelte-1qzltz2\"> </div> <!></div>"), ue = a("<div class=\"nosskey-switch-status svelte-1qzltz2\" role=\"status\"><!> <span class=\"nosskey-switch-text svelte-1qzltz2\"> </span> <!></div>"), de = a("<span class=\"active-badge svelte-1qzltz2\"> </span>"), fe = a("<div><div class=\"account-row svelte-1qzltz2\"><button class=\"account-info-button svelte-1qzltz2\"><!> <div class=\"account-details svelte-1qzltz2\"><span class=\"account-name svelte-1qzltz2\"> </span> <span class=\"account-meta-row svelte-1qzltz2\"><span class=\"account-npub-short svelte-1qzltz2\"> </span> <span class=\"account-type-badge svelte-1qzltz2\"> </span></span></div> <!></button> <button class=\"account-logout-button svelte-1qzltz2\"><div class=\"logout-icon svg-icon svelte-1qzltz2\"></div></button></div></div>"), pe = a("<div class=\"plus-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span class=\"add-account-label svelte-1qzltz2\"> </span>", 1), me = a("<div class=\"accounts-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"account-list svelte-1qzltz2\"></div> <!></div>"), he = a("<!> <div class=\"profile-page svelte-1qzltz2\"><div class=\"profile-container svelte-1qzltz2\"><div class=\"profile-column svelte-1qzltz2\"><div class=\"current-account-section svelte-1qzltz2\"><div class=\"profile-summary svelte-1qzltz2\"><!> <div class=\"profile-identity svelte-1qzltz2\"><div class=\"profile-name svelte-1qzltz2\"> </div> <!></div></div> <div class=\"nostr-ids svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"profile-info-container svelte-1qzltz2\"><!> <!></div></div></div> <!></div> <div class=\"profile-column svelte-1qzltz2\"><!> <!> <!></div></div></div>", 1), R = {
	hash: "svelte-1qzltz2",
	code: ".nosskey-switch-status.svelte-1qzltz2 {display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;padding:8px 12px;box-sizing:border-box;border:1px solid var(--border-hr);background:var(--dialog-bg2);}.nosskey-switch-text.svelte-1qzltz2 {flex:1 1 auto;min-width:0;}.nosskey-switch-status .nosskey-switch-cancel {min-height:40px;padding:4px 14px;}\n\n\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.profile-dialog .dialog-content {align-items:stretch;padding:0;}.profile-page.svelte-1qzltz2 {container-type:inline-size;width:100%;padding:16px;}.profile-container.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;width:100%;}.profile-column.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;min-width:0;}\n\n    /* パネルが広いときは「自分の情報」と「アカウント」を左右に並べる */\n    @container (min-width: 640px) {.profile-container.svelte-1qzltz2 {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:24px 32px;}\n    }.current-account-section.svelte-1qzltz2 {display:flex;flex-direction:column;width:100%;gap:20px;}\n\n    /* アバターと名前を横に並べる（狭い画面でも縦に積まない） */.profile-summary.svelte-1qzltz2 {display:flex;align-items:center;width:100%;min-width:0;gap:14px;.profile-image-container {width:72px;height:72px;flex:0 0 72px;border-radius:50%;overflow:hidden;}.profile-image {width:100%;height:100%;object-fit:cover;}.profile-image-placeholder {width:100%;height:100%;}}.profile-identity.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;}.profile-name.svelte-1qzltz2 {max-width:100%;overflow:hidden;color:var(--text);font-size:1.375rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.nostr-ids.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;min-width:0;.profile-info-container:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;.profile-info-row:where(.svelte-1qzltz2) {min-height:50px;width:100%;min-width:0;display:flex;flex-direction:column;.profile-info-content:where(.svelte-1qzltz2) {display:flex;align-items:stretch;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);overflow:hidden;width:100%;min-width:0;.profile-info-text:where(.svelte-1qzltz2) {flex:1 1 auto;min-width:0;font-family:monospace;font-size:1rem;line-height:1.2;color:var(--text);margin:10px 0 10px 12px;overflow-wrap:anywhere;}}}}}.copy-button {height:auto;width:48px;flex:0 0 48px;--btn-bg: transparent;background-color:transparent;.copy-icon.svelte-1qzltz2 {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}.profile-info-label.svelte-1qzltz2 {font-size:0.85rem;font-weight:600;color:var(--text-light);}.accounts-section.svelte-1qzltz2 {display:flex;flex-direction:column;gap:8px;width:100%;.account-list:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:8px;}\n\n        /* Each account is one card; the switch and logout buttons sit inside it. */.account-item:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:stretch;padding:0;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);transition:border-color 0.15s,\n                background-color 0.15s;.account-row:where(.svelte-1qzltz2) {display:flex;align-items:stretch;}\n\n            @media (hover: hover) and (pointer: fine) {&:not(.active):has(.account-info-button:where(.svelte-1qzltz2):hover:not(:disabled)) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n            }&.active {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 10%);:disabled {opacity:1;}}}.account-avatar {width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;}.account-avatar-img {width:100%;height:100%;object-fit:cover;}.account-avatar-placeholder {width:100%;height:100%;}.account-details:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:flex-start;min-width:0;width:100%;gap:2px;}.account-meta-row:where(.svelte-1qzltz2) {display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;min-width:0;width:100%;}.account-name:where(.svelte-1qzltz2) {max-width:100%;font-size:1rem;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex-shrink:1;}.account-npub-short:where(.svelte-1qzltz2) {font-size:0.7rem;color:var(--text-light);font-family:monospace;white-space:nowrap;flex-shrink:0;}.account-type-badge:where(.svelte-1qzltz2) {font-size:0.75rem;color:var(--text-light);}.active-badge:where(.svelte-1qzltz2) {font-size:0.875rem;font-weight:600;color:var(--theme);margin-inline-start:auto;flex-shrink:0;}.account-logout-button:where(.svelte-1qzltz2) {display:flex;align-items:center;justify-content:center;width:52px;min-height:60px;background-color:transparent;border:none;border-inline-start:1px solid var(--border-hr);cursor:pointer;flex-shrink:0;color:var(--text-light);transition:background-color 0.15s,\n                color 0.15s;\n\n            @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:rgba(239, 68, 68, 0.1);color:#ef4444;}\n            }&:disabled {opacity:0.4;cursor:default;}}.add-account-label:where(.svelte-1qzltz2) {font-size:1rem;font-weight:600;}}\n\n    /* A dashed \"add\" row under the list, quieter than a filled button. */.ehagaki-app-root button.add-account-btn {display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:52px;margin-top:2px;border-style:dashed;transition:border-color 0.15s,\n            background-color 0.15s;}.ehagaki-app-root button.add-account-btn .plus-icon {--svg: var(--theme);}.logout-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6c6f676f75745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;}.public-key-status.svelte-1qzltz2 {color:var(--text-light);font-size:0.85rem;}.recovery-section.svelte-1qzltz2 {width:100%;display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--border-hr);background:var(--dialog-bg2);.recovery-description:where(.svelte-1qzltz2) {color:var(--text-light);font-size:0.9rem;line-height:1.4;}.recovery-logout-btn {width:100%;min-height:44px;display:inline-flex;align-items:center;gap:8px;}}.account-info-button.svelte-1qzltz2 {display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:60px;padding:8px 12px;background-color:transparent;border:none;text-align:start;cursor:pointer;color:inherit;font:inherit;&:disabled {cursor:default;}}.plus-icon.svg-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6164645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;flex-shrink:0;}"
};
function z(a, c) {
	t(c, !0), s(a, R);
	let z = () => C(O, "$_", ge), [ge, _e] = b();
	function ve(e) {
		try {
			let t = k(e);
			return A(t, 9, 4);
		} catch {
			return "";
		}
	}
	function ye(e) {
		try {
			return k(e);
		} catch {
			return "";
		}
	}
	let B = S(c, "show", 15, !1), V = S(c, "fallbackRecoveryPubkeyHex", 3, ""), H = S(c, "nosskeySwitching", 3, !1), U = S(c, "accounts", 19, () => []), be = S(c, "accountProfiles", 19, () => /* @__PURE__ */ new Map()), W = S(c, "isLoggingOut", 3, !1), G = S(c, "isSwitchingAccount", 3, !1), xe = S(c, "profilePending", 3, !1);
	function K() {
		B(!1), c.onClose?.();
	}
	function q() {
		return B() && K(), !0;
	}
	re(() => B(), K, !0);
	let J = T(() => F.value), Y = T(() => j.value), X = E(p(F.value)), Z = T(() => g(Y)?.pubkey || V() || ""), Q = T(() => g(X).npub || (g(Z) ? ye(g(Z)) : "")), Se = T(() => g(X).displayName || g(X).name ? g(X).displayName || g(X).name : z()("profileDialog.profile_image_alt")), Ce = T(() => z()("profileDialog.profile_image_fallback")), we = T(() => U().length === 0 && !!g(Z));
	w(() => {
		!W() && g(J) && D(X, g(J), !0);
	});
	function Te(e) {
		let t = e || g(Y)?.pubkey || V() || "";
		t && c.onLogout?.(t);
	}
	function Ee(e) {
		c.onSwitchAccount?.(e), K();
	}
	async function De(e, t) {
		return N(e, t, navigator, window);
	}
	var Oe = { requestClose: q };
	{
		let t = T(() => z()("profileDialog.title")), s = T(() => z()("profileDialog.npub"));
		P(a, {
			onOpenChange: (e) => !e && K(),
			get title() {
				return g(t);
			},
			get description() {
				return g(s);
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
			children: (t, a) => {
				var s = he(), p = y(s);
				{
					let e = T(() => z()("profileDialog.title"));
					ae(p, { get title() {
						return g(e);
					} });
				}
				var _ = m(p, 2), b = x(_), S = x(b), C = x(S), w = x(C), E = x(w);
				te(E, {
					get pubkeyHex() {
						return g(Z);
					},
					get displayName() {
						return g(X).displayName;
					},
					get name() {
						return g(X).name;
					},
					showLoadingIndicator: !0,
					get pending() {
						return xe();
					},
					get src() {
						return g(X).picture;
					},
					get alt() {
						return g(Se);
					},
					rootClassName: "profile-image-container",
					imageClassName: "profile-image",
					fallbackClassName: "profile-image-placeholder",
					get fallbackAriaLabel() {
						return g(Ce);
					}
				});
				var D = m(E, 2), O = x(D), k = h(O, !0), A = m(O, 2), j = (e) => {
					var t = se(), n = h(t, !0);
					v((e) => u(n, e), [() => z()("profileDialog.public_key_login_active")]), o(e, t);
				};
				d(A, (e) => {
					g(Y).type === "npub" && e(j);
				}), i(D), i(w);
				var N = m(w, 2), P = x(N), re = h(P, !0), F = m(P, 2), R = x(F), ge = (e) => {
					var t = L(), n = x(t), r = x(n), a = h(r, !0), s = m(r, 2);
					{
						let e = T(() => z()("profileDialog.copy_npub")), t = T(() => z()("common.copySuccess"));
						M(s, {
							shape: "square",
							className: "copy-button",
							onClick: () => De(g(Q), "npub"),
							get ariaLabel() {
								return g(e);
							},
							get floatingMessage() {
								return g(t);
							},
							children: (e, t) => {
								var n = I();
								o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					i(n), i(t), v(() => u(a, g(Q))), o(e, t);
				};
				d(R, (e) => {
					g(Q) && e(ge);
				});
				var _e = m(R, 2), ye = (e) => {
					var t = L(), n = x(t), r = x(n), a = h(r, !0), s = m(r, 2);
					{
						let e = T(() => z()("profileDialog.copy_nprofile")), t = T(() => z()("common.copySuccess"));
						M(s, {
							className: "copy-button",
							onClick: () => De(g(X).nprofile, "nprofile"),
							get ariaLabel() {
								return g(e);
							},
							get floatingMessage() {
								return g(t);
							},
							children: (e, t) => {
								var n = I();
								o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					i(n), i(t), v(() => u(a, g(X).nprofile)), o(e, t);
				};
				d(_e, (e) => {
					g(X).nprofile && e(ye);
				}), i(F), i(N), i(C);
				var B = m(C, 2), V = (e) => {
					var t = le(), n = x(t), r = h(n, !0), a = m(n, 2), s = h(a, !0), c = m(a, 2);
					{
						let e = T(() => W() || G()), t = T(() => z()("profileDialog.recovery_logout_current"));
						M(c, {
							className: "recovery-logout-btn",
							variant: "danger",
							shape: "square",
							get disabled() {
								return g(e);
							},
							onClick: () => Te(g(Z)),
							get ariaLabel() {
								return g(t);
							},
							children: (e, t) => {
								var n = ce(), r = m(y(n), 2), i = h(r, !0);
								v((e) => u(i, e), [() => z()("profileDialog.recovery_logout_current")]), o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					i(t), v((e, t) => {
						u(r, e), u(s, t);
					}, [() => z()("profileDialog.recovery_title"), () => z()("profileDialog.recovery_description")]), o(e, t);
				};
				d(B, (e) => {
					g(we) && e(V);
				}), i(S);
				var q = m(S, 2), J = x(q), Oe = (e) => {
					ie(e, {});
				};
				d(J, (e) => {
					c.onSwitchNosskeyAccount && e(Oe);
				});
				var $ = m(J, 2), ke = (e) => {
					var t = ue(), n = x(t);
					ne(n, {
						showLoader: !0,
						variant: "spinner",
						loaderSize: 20
					});
					var a = m(n, 2), s = h(a, !0), l = m(a, 2);
					M(l, {
						variant: "secondary",
						shape: "square",
						className: "nosskey-switch-cancel",
						get onClick() {
							return c.cancelNosskeySwitch;
						},
						children: (e, t) => {
							r();
							var n = f();
							v((e) => u(n, e), [() => z()("nosskey.cancel")]), o(e, n);
						},
						$$slots: { default: !0 }
					}), i(t), v((e) => u(s, e), [() => z()("nosskey.preparing")]), o(e, t);
				};
				d($, (e) => {
					H() && e(ke);
				});
				var Ae = m($, 2), je = (t) => {
					var r = me(), a = x(r), s = h(a, !0), f = m(a, 2);
					l(f, 21, U, (e) => e.pubkeyHex, (t, r) => {
						let a = T(() => g(r).pubkeyHex === g(Y)?.pubkey), s = T(() => be().get(g(r).pubkeyHex));
						var l = fe();
						let f;
						var p = x(l), _ = x(p), y = x(_);
						{
							let e = T(() => g(s)?.displayName), t = T(() => g(s)?.name), n = T(() => g(a) && xe()), i = T(() => g(s)?.picture), o = T(() => g(s)?.displayName || g(s)?.name || z()("profileDialog.profile_image_alt"));
							te(y, {
								get pubkeyHex() {
									return g(r).pubkeyHex;
								},
								get displayName() {
									return g(e);
								},
								get name() {
									return g(t);
								},
								showLoadingIndicator: !0,
								get pending() {
									return g(n);
								},
								get src() {
									return g(i);
								},
								get alt() {
									return g(o);
								},
								rootClassName: "account-avatar",
								imageClassName: "account-avatar-img",
								fallbackClassName: "account-avatar-placeholder",
								get fallbackAriaLabel() {
									return g(Ce);
								}
							});
						}
						var b = m(y, 2), S = x(b), C = h(S, !0), w = m(S, 2), E = x(w), D = h(E, !0), O = m(E, 2), k = h(O, !0);
						i(w), i(b);
						var A = m(b, 2), j = (e) => {
							var t = de(), n = h(t, !0);
							v((e) => u(n, e), [() => z()("profileDialog.active")]), o(e, t);
						};
						d(A, (e) => {
							g(a) && e(j);
						}), i(_);
						var M = m(_, 2);
						i(p), i(l), v((e, t, i, o) => {
							f = n(l, 1, "account-item svelte-1qzltz2", null, f, { active: g(a) }), _.disabled = g(a) || G() || H() || g(r).type === "nosskey" && !c.onSwitchNosskeyAccount, u(C, e), u(D, t), u(k, i), M.disabled = W() || G() || H(), ee(M, "aria-label", o);
						}, [
							() => g(s)?.displayName || g(s)?.name || z()("profileDialog.anonymous"),
							() => ve(g(r).pubkeyHex),
							() => oe(g(r).type, {
								keyStorage: g(r).type === "nsec" ? c.getSecretKeyStorage?.(g(r).pubkeyHex) : null,
								nosskeyAvailable: !!c.onSwitchNosskeyAccount
							}).map((e) => z()(e)).join(" · "),
							() => z()("profileDialog.logout_account")
						]), e("click", _, () => {
							g(r).type === "nosskey" ? c.onSwitchNosskeyAccount?.(g(r).pubkeyHex).then((e) => {
								e && K();
							}) : Ee(g(r).pubkeyHex);
						}), e("click", M, () => Te(g(r).pubkeyHex)), o(t, l);
					}), i(f);
					var p = m(f, 2);
					M(p, {
						onClick: () => c.onAddAccount?.(),
						variant: "outline",
						className: "add-account-btn",
						shape: "square",
						children: (e, t) => {
							var n = pe(), r = m(y(n), 2), i = h(r, !0);
							v((e) => u(i, e), [() => z()("profileDialog.add_account")]), o(e, n);
						},
						$$slots: { default: !0 }
					}), i(r), v((e) => u(s, e), [() => z()("profileDialog.accounts")]), o(t, r);
				};
				d(Ae, (e) => {
					U().length > 0 && e(je);
				}), i(q), i(b), i(_), v((e, t) => {
					u(k, e), u(re, t);
				}, [() => g(X).displayName || g(X).name || z()("profileDialog.anonymous"), () => z()("profileDialog.npub")]), o(t, s);
			},
			$$slots: { default: !0 }
		});
	}
	var $ = _(Oe);
	return _e(), $;
}
c(["click"]);
export { z as default };

import { $ as e, Ct as t, D as n, Dt as r, F as i, J as a, K as o, M as s, Nt as c, Ot as l, Pt as u, Q as d, R as f, U as p, V as m, Z as h, a as g, bt as _, ft as v, gt as y, ht as b, it as x, lt as S, mt as C, o as w, pt as T, q as E, r as D, s as O, ut as k, vt as A, x as ee } from "./index-client-CqCiFHFs.js";
import { Y as j } from "./create-id-Cd4xXLEB.js";
import { d as M, u as N } from "./nostrUtils-DRxQpqWo.js";
import { r as te } from "./authStore.svelte-DKhDLY3m.js";
import { t as P } from "./Button-CTMIHhRx.js";
import { t as ne } from "./ProfileAvatar-Bjv1B87D.js";
import { t as F } from "./dialog-close-BcYDUwIe.js";
import { t as re } from "./LoadingPlaceholder-DxIhzhWq.js";
import { a as I } from "./clipboardUtils-CSBfZyZo.js";
import { X as L, dt as ie, lt as R } from "./App-DLNzR2tf.js";
import { t as z } from "./DialogWrapper-BkM7GJRd.js";
import { t as ae } from "./accountLoginMethodLabel-B5l6WKpI.js";
var oe = a("<div class=\"xmark-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div>"), se = a("<span class=\"account-type-badge public-key-status svelte-1qzltz2\"> </span>"), ce = a("<div class=\"copy-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div>"), le = a("<div class=\"profile-info-row svelte-1qzltz2\"><div class=\"profile-info-content svelte-1qzltz2\"><span class=\"profile-info-text svelte-1qzltz2\"> </span> <!></div></div>"), ue = a("<div class=\"logout-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span> </span>", 1), de = a("<div class=\"recovery-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"recovery-description svelte-1qzltz2\"> </div> <!></div>"), fe = a("<div class=\"nosskey-switch-status svelte-1qzltz2\" role=\"status\"><!> <span class=\"nosskey-switch-text svelte-1qzltz2\"> </span> <!></div>"), pe = a("<span class=\"active-badge svelte-1qzltz2\"> </span>"), me = a("<div><div class=\"account-row svelte-1qzltz2\"><button class=\"account-info-button svelte-1qzltz2\"><!> <div class=\"account-details svelte-1qzltz2\"><span class=\"account-name svelte-1qzltz2\"> </span> <span class=\"account-meta-row svelte-1qzltz2\"><span class=\"account-npub-short svelte-1qzltz2\"> </span> <span class=\"account-type-badge svelte-1qzltz2\"> </span></span></div> <!></button> <button class=\"account-logout-button svelte-1qzltz2\"><div class=\"logout-icon svg-icon svelte-1qzltz2\"></div></button></div></div>"), he = a("<div class=\"plus-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span class=\"add-account-label svelte-1qzltz2\"> </span>", 1), ge = a("<div class=\"accounts-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"account-list svelte-1qzltz2\"></div> <!></div>"), _e = a("<div class=\"profile-container svelte-1qzltz2\"><div class=\"current-account-section svelte-1qzltz2\"><div class=\"profile-summary svelte-1qzltz2\"><!> <div class=\"profile-name svelte-1qzltz2\"> </div></div> <!> <div class=\"nostr-ids svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"profile-info-container svelte-1qzltz2\"><!> <!></div></div></div> <!> <!> <!> <!></div>"), B = {
	hash: "svelte-1qzltz2",
	code: ".nosskey-switch-status.svelte-1qzltz2 {display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;padding:8px 12px;box-sizing:border-box;border:1px solid var(--border-hr);background:var(--dialog-bg2);}.nosskey-switch-text.svelte-1qzltz2 {flex:1 1 auto;min-width:0;}.nosskey-switch-status .nosskey-switch-cancel {min-height:40px;padding:4px 14px;}.xmark-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.profile-container.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:center;gap:28px;width:100%;height:100%;}.current-account-section.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:center;width:100%;gap:16px;padding:8px 0;border-bottom:1px solid var(--border-hr);}.profile-summary.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:center;width:100%;gap:10px;.profile-image-container {width:80px;height:80px;border-radius:50%;overflow:hidden;}.profile-image {width:100%;height:100%;object-fit:cover;}.profile-image-placeholder {width:100%;height:100%;}.profile-name:where(.svelte-1qzltz2) {font-size:1.375rem;font-weight:600;color:var(--text);text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}}.nostr-ids.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;min-width:0;.profile-info-container:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;.profile-info-row:where(.svelte-1qzltz2) {min-height:50px;width:100%;min-width:0;display:flex;flex-direction:column;.profile-info-content:where(.svelte-1qzltz2) {display:flex;align-items:stretch;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);overflow:hidden;width:100%;min-width:0;.profile-info-text:where(.svelte-1qzltz2) {flex:1 1 auto;min-width:0;font-family:monospace;font-size:1rem;line-height:1.2;color:var(--text);margin:10px 0 10px 12px;overflow-wrap:anywhere;}}}}}.copy-button {height:auto;width:48px;flex:0 0 48px;--btn-bg: transparent;background-color:transparent;.copy-icon.svelte-1qzltz2 {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}.profile-info-label.svelte-1qzltz2 {font-size:0.85rem;font-weight:600;color:var(--text-light);}.accounts-section.svelte-1qzltz2 {display:flex;flex-direction:column;gap:8px;width:100%;.account-list:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:8px;}\n\n        /* Each account is one card; the switch and logout buttons sit inside it. */.account-item:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:stretch;padding:0;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);transition:border-color 0.15s,\n                background-color 0.15s;.account-row:where(.svelte-1qzltz2) {display:flex;align-items:stretch;}\n\n            @media (hover: hover) and (pointer: fine) {&:not(.active):has(.account-info-button:where(.svelte-1qzltz2):hover:not(:disabled)) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n            }&.active {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 10%);:disabled {opacity:1;}}}.account-avatar {width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;}.account-avatar-img {width:100%;height:100%;object-fit:cover;}.account-avatar-placeholder {width:100%;height:100%;}.account-details:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:flex-start;min-width:0;width:100%;gap:2px;}.account-meta-row:where(.svelte-1qzltz2) {display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;min-width:0;width:100%;}.account-name:where(.svelte-1qzltz2) {max-width:100%;font-size:1rem;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex-shrink:1;}.account-npub-short:where(.svelte-1qzltz2) {font-size:0.7rem;color:var(--text-light);font-family:monospace;white-space:nowrap;flex-shrink:0;}.account-type-badge:where(.svelte-1qzltz2) {font-size:0.75rem;color:var(--text-light);}.active-badge:where(.svelte-1qzltz2) {font-size:0.875rem;font-weight:600;color:var(--theme);margin-inline-start:auto;flex-shrink:0;}.account-logout-button:where(.svelte-1qzltz2) {display:flex;align-items:center;justify-content:center;width:52px;min-height:60px;background-color:transparent;border:none;border-inline-start:1px solid var(--border-hr);cursor:pointer;flex-shrink:0;color:var(--text-light);transition:background-color 0.15s,\n                color 0.15s;\n\n            @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:rgba(239, 68, 68, 0.1);color:#ef4444;}\n            }&:disabled {opacity:0.4;cursor:default;}}.add-account-label:where(.svelte-1qzltz2) {font-size:1rem;font-weight:600;}}\n\n    /* A dashed \"add\" row under the list, quieter than a filled button. */.ehagaki-app-root button.add-account-btn {display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:52px;margin-top:2px;border-style:dashed;transition:border-color 0.15s,\n            background-color 0.15s;}.ehagaki-app-root button.add-account-btn .plus-icon {--svg: var(--theme);}.logout-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6c6f676f75745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;}.public-key-status.svelte-1qzltz2 {align-self:flex-start;}.recovery-section.svelte-1qzltz2 {width:100%;display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--border-hr);background:var(--dialog-bg2);.recovery-description:where(.svelte-1qzltz2) {color:var(--text-light);font-size:0.9rem;line-height:1.4;}.recovery-logout-btn {width:100%;min-height:44px;display:inline-flex;align-items:center;gap:8px;}}.account-info-button.svelte-1qzltz2 {display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:60px;padding:8px 12px;background-color:transparent;border:none;text-align:start;cursor:pointer;color:inherit;font:inherit;&:disabled {cursor:default;}}.plus-icon.svg-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6164645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;flex-shrink:0;}"
};
function V(a, d) {
	l(d, !0), s(a, B);
	let V = () => O(j, "$_", H), [H, ve] = w();
	function ye(e) {
		try {
			let t = N(e);
			return M(t, 9, 4);
		} catch {
			return "";
		}
	}
	function be(e) {
		try {
			return N(e);
		} catch {
			return "";
		}
	}
	let U = D(d, "show", 15, !1), xe = D(d, "fallbackRecoveryPubkeyHex", 3, ""), W = D(d, "nosskeySwitching", 3, !1), G = D(d, "accounts", 19, () => []), Se = D(d, "accountProfiles", 19, () => /* @__PURE__ */ new Map()), K = D(d, "isLoggingOut", 3, !1), q = D(d, "isSwitchingAccount", 3, !1), Ce = D(d, "profilePending", 3, !1);
	function J() {
		U(!1), d.onClose?.();
	}
	R(() => U(), J, !0);
	let we = t(() => L.value), Y = t(() => te.value), X = _(y(L.value)), Z = t(() => x(Y)?.pubkey || xe() || ""), Q = t(() => x(X).npub || (x(Z) ? be(x(Z)) : "")), Te = t(() => x(X).displayName || x(X).name ? x(X).displayName || x(X).name : V()("profileDialog.profile_image_alt")), Ee = t(() => V()("profileDialog.profile_image_fallback")), De = t(() => G().length === 0 && !!x(Z));
	k(() => {
		!K() && x(we) && A(X, x(we), !0);
	});
	function Oe(e) {
		let t = e || x(Y)?.pubkey || xe() || "";
		t && d.onLogout?.(t);
	}
	function ke(e) {
		d.onSwitchAccount?.(e), J();
	}
	async function $(e, t) {
		return I(e, t, navigator, window);
	}
	{
		let r = (e) => {
			var n = E(), r = T(n);
			{
				let e = (e, n) => {
					let r = () => (n?.()).props;
					{
						let n = t(() => V()("global.close"));
						P(e, g(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return x(n);
							},
							children: (e, t) => {
								var n = oe();
								o(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				i(r, () => F, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			o(e, n);
		}, s = t(() => V()("profileDialog.title")), l = t(() => V()("profileDialog.npub"));
		z(a, {
			onOpenChange: (e) => !e && J(),
			get title() {
				return x(s);
			},
			get description() {
				return x(l);
			},
			contentClass: "profile-dialog",
			footerVariant: "close-button",
			get open() {
				return U();
			},
			set open(e) {
				U(e);
			},
			footer: r,
			children: (r, i) => {
				var a = _e(), s = v(a), l = v(s), g = v(l);
				ne(g, {
					get pubkeyHex() {
						return x(Z);
					},
					get displayName() {
						return x(X).displayName;
					},
					get name() {
						return x(X).name;
					},
					showLoadingIndicator: !0,
					get pending() {
						return Ce();
					},
					get src() {
						return x(X).picture;
					},
					get alt() {
						return x(Te);
					},
					rootClassName: "profile-image-container",
					imageClassName: "profile-image",
					fallbackClassName: "profile-image-placeholder",
					get fallbackAriaLabel() {
						return x(Ee);
					}
				});
				var _ = b(g, 2), y = C(_, !0);
				u(l);
				var w = b(l, 2), E = (e) => {
					var t = se(), n = C(t, !0);
					S((e) => p(n, e), [() => V()("profileDialog.public_key_login_active")]), o(e, t);
				};
				m(w, (e) => {
					x(Y).type === "npub" && e(E);
				});
				var D = b(w, 2), O = v(D), k = C(O, !0), A = b(O, 2), j = v(A), M = (e) => {
					var n = le(), r = v(n), i = v(r), a = C(i, !0), s = b(i, 2);
					{
						let e = t(() => V()("profileDialog.copy_npub")), n = t(() => V()("common.copySuccess"));
						P(s, {
							shape: "square",
							className: "copy-button",
							onClick: () => $(x(Q), "npub"),
							get ariaLabel() {
								return x(e);
							},
							get floatingMessage() {
								return x(n);
							},
							children: (e, t) => {
								var n = ce();
								o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					u(r), u(n), S(() => p(a, x(Q))), o(e, n);
				};
				m(j, (e) => {
					x(Q) && e(M);
				});
				var N = b(j, 2), te = (e) => {
					var n = le(), r = v(n), i = v(r), a = C(i, !0), s = b(i, 2);
					{
						let e = t(() => V()("profileDialog.copy_nprofile")), n = t(() => V()("common.copySuccess"));
						P(s, {
							className: "copy-button",
							onClick: () => $(x(X).nprofile, "nprofile"),
							get ariaLabel() {
								return x(e);
							},
							get floatingMessage() {
								return x(n);
							},
							children: (e, t) => {
								var n = ce();
								o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					u(r), u(n), S(() => p(a, x(X).nprofile)), o(e, n);
				};
				m(N, (e) => {
					x(X).nprofile && e(te);
				}), u(A), u(D), u(s);
				var F = b(s, 2), I = (e) => {
					var n = de(), r = v(n), i = C(r, !0), a = b(r, 2), s = C(a, !0), c = b(a, 2);
					{
						let e = t(() => K() || q()), n = t(() => V()("profileDialog.recovery_logout_current"));
						P(c, {
							className: "recovery-logout-btn",
							variant: "danger",
							shape: "square",
							get disabled() {
								return x(e);
							},
							onClick: () => Oe(x(Z)),
							get ariaLabel() {
								return x(n);
							},
							children: (e, t) => {
								var n = ue(), r = b(T(n), 2), i = C(r, !0);
								S((e) => p(i, e), [() => V()("profileDialog.recovery_logout_current")]), o(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					u(n), S((e, t) => {
						p(i, e), p(s, t);
					}, [() => V()("profileDialog.recovery_title"), () => V()("profileDialog.recovery_description")]), o(e, n);
				};
				m(F, (e) => {
					x(De) && e(I);
				});
				var L = b(F, 2), R = (e) => {
					ie(e, {});
				};
				m(L, (e) => {
					d.onSwitchNosskeyAccount && e(R);
				});
				var z = b(L, 2), oe = (e) => {
					var t = fe(), n = v(t);
					re(n, {
						showLoader: !0,
						variant: "spinner",
						loaderSize: 20
					});
					var r = b(n, 2), i = C(r, !0), a = b(r, 2);
					P(a, {
						variant: "secondary",
						shape: "square",
						className: "nosskey-switch-cancel",
						get onClick() {
							return d.cancelNosskeySwitch;
						},
						children: (e, t) => {
							c();
							var n = h();
							S((e) => p(n, e), [() => V()("nosskey.cancel")]), o(e, n);
						},
						$$slots: { default: !0 }
					}), u(t), S((e) => p(i, e), [() => V()("nosskey.preparing")]), o(e, t);
				};
				m(z, (e) => {
					W() && e(oe);
				});
				var B = b(z, 2), H = (r) => {
					var i = ge(), a = v(i), s = C(a, !0), c = b(a, 2);
					f(c, 21, G, (e) => e.pubkeyHex, (r, i) => {
						let a = t(() => x(i).pubkeyHex === x(Y)?.pubkey), s = t(() => Se().get(x(i).pubkeyHex));
						var c = me();
						let l;
						var f = v(c), h = v(f), g = v(h);
						{
							let e = t(() => x(s)?.displayName), n = t(() => x(s)?.name), r = t(() => x(a) && Ce()), o = t(() => x(s)?.picture), c = t(() => x(s)?.displayName || x(s)?.name || V()("profileDialog.profile_image_alt"));
							ne(g, {
								get pubkeyHex() {
									return x(i).pubkeyHex;
								},
								get displayName() {
									return x(e);
								},
								get name() {
									return x(n);
								},
								showLoadingIndicator: !0,
								get pending() {
									return x(r);
								},
								get src() {
									return x(o);
								},
								get alt() {
									return x(c);
								},
								rootClassName: "account-avatar",
								imageClassName: "account-avatar-img",
								fallbackClassName: "account-avatar-placeholder",
								get fallbackAriaLabel() {
									return x(Ee);
								}
							});
						}
						var _ = b(g, 2), y = v(_), w = C(y, !0), T = b(y, 2), E = v(T), D = C(E, !0), O = b(E, 2), k = C(O, !0);
						u(T), u(_);
						var A = b(_, 2), j = (e) => {
							var t = pe(), n = C(t, !0);
							S((e) => p(n, e), [() => V()("profileDialog.active")]), o(e, t);
						};
						m(A, (e) => {
							x(a) && e(j);
						}), u(h);
						var M = b(h, 2);
						u(f), u(c), S((e, t, r, o) => {
							l = n(c, 1, "account-item svelte-1qzltz2", null, l, { active: x(a) }), h.disabled = x(a) || q() || W() || x(i).type === "nosskey" && !d.onSwitchNosskeyAccount, p(w, e), p(D, t), p(k, r), M.disabled = K() || q() || W(), ee(M, "aria-label", o);
						}, [
							() => x(s)?.displayName || x(s)?.name || V()("profileDialog.anonymous"),
							() => ye(x(i).pubkeyHex),
							() => ae(x(i).type, {
								keyStorage: x(i).type === "nsec" ? d.getSecretKeyStorage?.(x(i).pubkeyHex) : null,
								nosskeyAvailable: !!d.onSwitchNosskeyAccount
							}).map((e) => V()(e)).join(" · "),
							() => V()("profileDialog.logout_account")
						]), e("click", h, () => {
							x(i).type === "nosskey" ? d.onSwitchNosskeyAccount?.(x(i).pubkeyHex).then((e) => {
								e && J();
							}) : ke(x(i).pubkeyHex);
						}), e("click", M, () => Oe(x(i).pubkeyHex)), o(r, c);
					}), u(c);
					var l = b(c, 2);
					P(l, {
						onClick: () => d.onAddAccount?.(),
						variant: "outline",
						className: "add-account-btn",
						shape: "square",
						children: (e, t) => {
							var n = he(), r = b(T(n), 2), i = C(r, !0);
							S((e) => p(i, e), [() => V()("profileDialog.add_account")]), o(e, n);
						},
						$$slots: { default: !0 }
					}), u(i), S((e) => p(s, e), [() => V()("profileDialog.accounts")]), o(r, i);
				};
				m(B, (e) => {
					G().length > 0 && e(H);
				}), u(a), S((e, t) => {
					p(y, e), p(k, t);
				}, [() => x(X).displayName || x(X).name || V()("profileDialog.anonymous"), () => V()("profileDialog.npub")]), o(r, a);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	r(), ve();
}
d(["click"]);
export { V as default };

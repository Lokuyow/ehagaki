import { Cc as e, Gc as t, Ia as n, La as r, ca as i, el as a, jr as o, pa as s, sn as c, ui as l, wc as u, zt as d } from "./App-UDTR5mux.js";
import { $ as ee, At as f, D as te, J as p, K as m, M as h, Mt as g, Nt as _, Q as v, R as ne, U as y, V as b, Z as re, _t as x, gt as S, ht as C, it as w, kt as T, lt as E, mt as D, o as ie, pt as O, r as k, s as A, ut as j, wt as M, x as ae, xt as oe, yt as N } from "./index-client-B10c4WQM.js";
import { t as se } from "./PanelPageHeader-BtPt-Dz6.js";
import { t as ce } from "./accountLoginMethodLabel-B5l6WKpI.js";
var le = p("<span class=\"account-type-badge public-key-status svelte-1qzltz2\"> </span>"), ue = p("<div class=\"copy-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div>"), de = p("<div class=\"profile-info-row svelte-1qzltz2\"><div class=\"profile-info-content svelte-1qzltz2\"><span class=\"profile-info-text svelte-1qzltz2\"> </span> <!></div></div>"), et = p("<div class=\"logout-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span> </span>", 1), tt = p("<div class=\"recovery-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"recovery-description svelte-1qzltz2\"> </div> <!></div>"), nt = p("<div class=\"nosskey-switch-status svelte-1qzltz2\" role=\"status\"><!> <span class=\"nosskey-switch-text svelte-1qzltz2\"> </span> <!></div>"), rt = p("<span class=\"active-badge svelte-1qzltz2\"> </span>"), it = p("<div><div class=\"account-row svelte-1qzltz2\"><button class=\"account-info-button svelte-1qzltz2\"><!> <div class=\"account-details svelte-1qzltz2\"><span class=\"account-name svelte-1qzltz2\"> </span> <span class=\"account-meta-row svelte-1qzltz2\"><span class=\"account-npub-short svelte-1qzltz2\"> </span> <span class=\"account-type-badge svelte-1qzltz2\"> </span></span></div> <!></button> <button class=\"account-logout-button svelte-1qzltz2\"><div class=\"logout-icon svg-icon svelte-1qzltz2\"></div></button></div></div>"), at = p("<div class=\"plus-icon svg-icon svelte-1qzltz2\" aria-hidden=\"true\"></div> <span class=\"add-account-label svelte-1qzltz2\"> </span>", 1), ot = p("<div class=\"accounts-section svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"account-list svelte-1qzltz2\"></div> <!></div>"), st = p("<!> <div class=\"profile-page svelte-1qzltz2\"><div class=\"profile-container svelte-1qzltz2\"><div class=\"profile-column svelte-1qzltz2\"><div class=\"current-account-section svelte-1qzltz2\"><div class=\"profile-summary svelte-1qzltz2\"><!> <div class=\"profile-identity svelte-1qzltz2\"><div class=\"profile-name svelte-1qzltz2\"> </div> <!></div></div> <div class=\"nostr-ids svelte-1qzltz2\"><div class=\"profile-info-label svelte-1qzltz2\"> </div> <div class=\"profile-info-container svelte-1qzltz2\"><!> <!></div></div></div> <!></div> <div class=\"profile-column svelte-1qzltz2\"><!> <!> <!></div></div></div>", 1), P = {
	hash: "svelte-1qzltz2",
	code: ".nosskey-switch-status.svelte-1qzltz2 {display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;padding:8px 12px;box-sizing:border-box;border:1px solid var(--border-hr);background:var(--dialog-bg2);}.nosskey-switch-text.svelte-1qzltz2 {flex:1 1 auto;min-width:0;}.nosskey-switch-status .nosskey-switch-cancel {min-height:40px;padding:4px 14px;}\n\n\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.profile-dialog .dialog-content {align-items:stretch;padding:0;}.profile-page.svelte-1qzltz2 {container-type:inline-size;width:100%;padding:16px;}.profile-container.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;width:100%;}.profile-column.svelte-1qzltz2 {display:flex;flex-direction:column;gap:24px;min-width:0;}\n\n    /* パネルが広いときは「自分の情報」と「アカウント」を左右に並べる */\n    @container (min-width: 640px) {.profile-container.svelte-1qzltz2 {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:24px 32px;}\n    }.current-account-section.svelte-1qzltz2 {display:flex;flex-direction:column;width:100%;gap:20px;}\n\n    /* アバターと名前を横に並べる（狭い画面でも縦に積まない） */.profile-summary.svelte-1qzltz2 {display:flex;align-items:center;width:100%;min-width:0;gap:14px;.profile-image-container {width:72px;height:72px;flex:0 0 72px;border-radius:var(--radius);overflow:hidden;}.profile-image {width:100%;height:100%;object-fit:cover;}.profile-image-placeholder {width:100%;height:100%;}}.profile-identity.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0;}.profile-name.svelte-1qzltz2 {max-width:100%;overflow:hidden;color:var(--text);font-size:1.375rem;font-weight:600;line-height:1.3;text-overflow:ellipsis;white-space:nowrap;}.nostr-ids.svelte-1qzltz2 {display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;min-width:0;.profile-info-container:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;.profile-info-row:where(.svelte-1qzltz2) {min-height:50px;width:100%;min-width:0;display:flex;flex-direction:column;.profile-info-content:where(.svelte-1qzltz2) {display:flex;align-items:stretch;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);overflow:hidden;width:100%;min-width:0;.profile-info-text:where(.svelte-1qzltz2) {flex:1 1 auto;min-width:0;font-family:monospace;font-size:1rem;line-height:1.2;color:var(--text);margin:10px 0 10px 12px;overflow-wrap:anywhere;}}}}}.copy-button {height:auto;width:48px;flex:0 0 48px;--btn-bg: transparent;background-color:transparent;.copy-icon.svelte-1qzltz2 {width:20px;height:20px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}}.profile-info-label.svelte-1qzltz2 {font-size:0.85rem;font-weight:600;color:var(--text-light);}.accounts-section.svelte-1qzltz2 {display:flex;flex-direction:column;gap:8px;width:100%;.account-list:where(.svelte-1qzltz2) {display:flex;flex-direction:column;gap:8px;}\n\n        /* Each account is one card; the switch and logout buttons sit inside it. */.account-item:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:stretch;padding:0;background-color:var(--dialog-bg2);border:1px solid var(--border-hr);transition:border-color 0.15s,\n                background-color 0.15s;.account-row:where(.svelte-1qzltz2) {display:flex;align-items:stretch;}\n\n            @media (hover: hover) and (pointer: fine) {&:not(.active):has(.account-info-button:where(.svelte-1qzltz2):hover:not(:disabled)) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n            }&.active {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 10%);:disabled {opacity:1;}}}.account-avatar {width:38px;height:38px;border-radius:var(--radius);overflow:hidden;flex-shrink:0;}.account-avatar-img {width:100%;height:100%;object-fit:cover;}.account-avatar-placeholder {width:100%;height:100%;}.account-details:where(.svelte-1qzltz2) {display:flex;flex-direction:column;align-items:flex-start;min-width:0;width:100%;gap:2px;}.account-meta-row:where(.svelte-1qzltz2) {display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;min-width:0;width:100%;}.account-name:where(.svelte-1qzltz2) {max-width:100%;font-size:1rem;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex-shrink:1;}.account-npub-short:where(.svelte-1qzltz2) {font-size:0.7rem;color:var(--text-light);font-family:monospace;white-space:nowrap;flex-shrink:0;}.account-type-badge:where(.svelte-1qzltz2) {font-size:0.75rem;color:var(--text-light);}.active-badge:where(.svelte-1qzltz2) {font-size:0.875rem;font-weight:600;color:var(--theme);margin-inline-start:auto;flex-shrink:0;}.account-logout-button:where(.svelte-1qzltz2) {display:flex;align-items:center;justify-content:center;width:52px;min-height:60px;background-color:transparent;border:none;border-inline-start:1px solid var(--border-hr);cursor:pointer;flex-shrink:0;color:var(--text-light);transition:background-color 0.15s,\n                color 0.15s;\n\n            @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:rgba(239, 68, 68, 0.1);color:#ef4444;}\n            }&:disabled {opacity:0.4;cursor:default;}}.add-account-label:where(.svelte-1qzltz2) {font-size:1rem;font-weight:600;}}\n\n    /* A dashed \"add\" row under the list, quieter than a filled button. */.ehagaki-app-root button.add-account-btn {display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:52px;margin-top:2px;border-style:dashed;transition:border-color 0.15s,\n            background-color 0.15s;}.ehagaki-app-root button.add-account-btn .plus-icon {--svg: var(--theme);}.logout-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6c6f676f75745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;}.public-key-status.svelte-1qzltz2 {color:var(--text-light);font-size:0.85rem;}.recovery-section.svelte-1qzltz2 {width:100%;display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--border-hr);background:var(--dialog-bg2);.recovery-description:where(.svelte-1qzltz2) {color:var(--text-light);font-size:0.9rem;line-height:1.4;}.recovery-logout-btn {width:100%;min-height:44px;display:inline-flex;align-items:center;gap:8px;}}.account-info-button.svelte-1qzltz2 {display:flex;align-items:center;gap:8px;flex:1;min-width:0;min-height:60px;padding:8px 12px;background-color:transparent;border:none;text-align:start;cursor:pointer;color:inherit;font:inherit;&:disabled {cursor:default;}}.plus-icon.svg-icon.svelte-1qzltz2 {mask-image:var(--ehagaki-icon-6164645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;flex-shrink:0;}"
};
function F(p, v) {
	f(v, !0), h(p, P);
	let F = () => A(t, "$_", I), [I, L] = ie();
	function ct(t) {
		try {
			let n = e(t);
			return u(n, 9, 4);
		} catch {
			return "";
		}
	}
	let R = k(v, "show", 15, !1), z = k(v, "fallbackRecoveryPubkeyHex", 3, ""), B = k(v, "nosskeySwitching", 3, !1), V = k(v, "accounts", 19, () => []), lt = k(v, "accountProfiles", 19, () => /* @__PURE__ */ new Map()), H = k(v, "isLoggingOut", 3, !1), U = k(v, "isSwitchingAccount", 3, !1), ut = k(v, "profilePending", 3, !1);
	function W() {
		R(!1), v.onClose?.();
	}
	i(() => R(), W, !0);
	let G = M(() => c.value), K = M(() => a.value), q = oe(x(c.value)), J = M(() => w(K)?.pubkey || z() || ""), Y = M(() => w(q).npub || (w(J) ? function(t) {
		try {
			return e(t);
		} catch {
			return "";
		}
	}(w(J)) : "")), dt = M(() => w(q).displayName || w(q).name ? w(q).displayName || w(q).name : F()("profileDialog.profile_image_alt")), en = M(() => F()("profileDialog.profile_image_fallback")), tn = M(() => V().length === 0 && !!w(J));
	j(() => {
		!H() && w(G) && N(q, w(G), !0);
	});
	function nn(e) {
		let t = e || w(K)?.pubkey || z() || "";
		t && v.onLogout?.(t);
	}
	async function X(e, t) {
		return l(e, t, navigator, window);
	}
	var Z = { requestClose: function() {
		return R() && W(), !0;
	} };
	{
		let e = M(() => F()("profileDialog.title")), t = M(() => F()("profileDialog.npub"));
		d(p, {
			onOpenChange: (e) => !e && W(),
			get title() {
				return w(e);
			},
			get description() {
				return w(t);
			},
			contentClass: "profile-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return R();
			},
			set open(e) {
				R(e);
			},
			children: (e, t) => {
				var i = st(), a = D(i);
				{
					let e = M(() => F()("profileDialog.title"));
					se(a, { get title() {
						return w(e);
					} });
				}
				var c = S(a, 2), l = O(c), u = O(l), d = O(u), f = O(d), p = O(f);
				o(p, {
					get pubkeyHex() {
						return w(J);
					},
					get displayName() {
						return w(q).displayName;
					},
					get name() {
						return w(q).name;
					},
					showLoadingIndicator: !0,
					get pending() {
						return ut();
					},
					get src() {
						return w(q).picture;
					},
					get alt() {
						return w(dt);
					},
					rootClassName: "profile-image-container",
					imageClassName: "profile-image",
					fallbackClassName: "profile-image-placeholder",
					get fallbackAriaLabel() {
						return w(en);
					}
				});
				var h = S(p, 2), x = O(h), T = C(x, !0), ie = S(x, 2), k = (e) => {
					var t = le(), n = C(t, !0);
					E((e) => y(n, e), [() => F()("profileDialog.public_key_login_active")]), m(e, t);
				};
				b(ie, (e) => {
					w(K).type === "npub" && e(k);
				}), _(h), _(f);
				var A = S(f, 2), j = O(A), oe = C(j, !0), N = S(j, 2), P = O(N), I = (e) => {
					var t = de(), n = O(t), i = O(n), a = C(i, !0), o = S(i, 2);
					{
						let e = M(() => F()("profileDialog.copy_npub")), t = M(() => F()("common.copySuccess"));
						r(o, {
							shape: "square",
							className: "copy-button",
							onClick: () => X(w(Y), "npub"),
							get ariaLabel() {
								return w(e);
							},
							get floatingMessage() {
								return w(t);
							},
							children: (e, t) => {
								var n = ue();
								m(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					_(n), _(t), E(() => y(a, w(Y))), m(e, t);
				};
				b(P, (e) => {
					w(Y) && e(I);
				});
				var L = S(P, 2), R = (e) => {
					var t = de(), n = O(t), i = O(n), a = C(i, !0), o = S(i, 2);
					{
						let e = M(() => F()("profileDialog.copy_nprofile")), t = M(() => F()("common.copySuccess"));
						r(o, {
							className: "copy-button",
							onClick: () => X(w(q).nprofile, "nprofile"),
							get ariaLabel() {
								return w(e);
							},
							get floatingMessage() {
								return w(t);
							},
							children: (e, t) => {
								var n = ue();
								m(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					_(n), _(t), E(() => y(a, w(q).nprofile)), m(e, t);
				};
				b(L, (e) => {
					w(q).nprofile && e(R);
				}), _(N), _(A), _(d);
				var z = S(d, 2), G = (e) => {
					var t = tt(), n = O(t), i = C(n, !0), a = S(n, 2), o = C(a, !0), s = S(a, 2);
					{
						let e = M(() => H() || U()), t = M(() => F()("profileDialog.recovery_logout_current"));
						r(s, {
							className: "recovery-logout-btn",
							variant: "danger",
							shape: "square",
							get disabled() {
								return w(e);
							},
							onClick: () => nn(w(J)),
							get ariaLabel() {
								return w(t);
							},
							children: (e, t) => {
								var n = et(), r = S(D(n), 2), i = C(r, !0);
								E((e) => y(i, e), [() => F()("profileDialog.recovery_logout_current")]), m(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					_(t), E((e, t) => {
						y(i, e), y(o, t);
					}, [() => F()("profileDialog.recovery_title"), () => F()("profileDialog.recovery_description")]), m(e, t);
				};
				b(z, (e) => {
					w(tn) && e(G);
				}), _(u);
				var Z = S(u, 2), Q = O(Z), rn = (e) => {
					n(e, {});
				};
				b(Q, (e) => {
					v.onSwitchNosskeyAccount && e(rn);
				});
				var $ = S(Q, 2), an = (e) => {
					var t = nt(), n = O(t);
					s(n, {
						showLoader: !0,
						variant: "spinner",
						loaderSize: 20
					});
					var i = S(n, 2), a = C(i, !0), o = S(i, 2);
					r(o, {
						variant: "secondary",
						shape: "square",
						className: "nosskey-switch-cancel",
						get onClick() {
							return v.cancelNosskeySwitch;
						},
						children: (e, t) => {
							g();
							var n = re();
							E((e) => y(n, e), [() => F()("nosskey.cancel")]), m(e, n);
						},
						$$slots: { default: !0 }
					}), _(t), E((e) => y(a, e), [() => F()("nosskey.preparing")]), m(e, t);
				};
				b($, (e) => {
					B() && e(an);
				});
				var on = S($, 2), sn = (e) => {
					var t = ot(), n = O(t), i = C(n, !0), a = S(n, 2);
					ne(a, 21, V, (e) => e.pubkeyHex, (e, t) => {
						let n = M(() => w(t).pubkeyHex === w(K)?.pubkey), r = M(() => lt().get(w(t).pubkeyHex));
						var i = it();
						let a;
						var s = O(i), c = O(s), l = O(c);
						{
							let e = M(() => w(r)?.displayName), i = M(() => w(r)?.name), a = M(() => w(n) && ut()), s = M(() => w(r)?.picture), c = M(() => w(r)?.displayName || w(r)?.name || F()("profileDialog.profile_image_alt"));
							o(l, {
								get pubkeyHex() {
									return w(t).pubkeyHex;
								},
								get displayName() {
									return w(e);
								},
								get name() {
									return w(i);
								},
								showLoadingIndicator: !0,
								get pending() {
									return w(a);
								},
								get src() {
									return w(s);
								},
								get alt() {
									return w(c);
								},
								rootClassName: "account-avatar",
								imageClassName: "account-avatar-img",
								fallbackClassName: "account-avatar-placeholder",
								get fallbackAriaLabel() {
									return w(en);
								}
							});
						}
						var u = S(l, 2), d = O(u), f = C(d, !0), p = S(d, 2), h = O(p), g = C(h, !0), ne = S(h, 2), re = C(ne, !0);
						_(p), _(u);
						var x = S(u, 2), T = (e) => {
							var t = rt(), n = C(t, !0);
							E((e) => y(n, e), [() => F()("profileDialog.active")]), m(e, t);
						};
						b(x, (e) => {
							w(n) && e(T);
						}), _(c);
						var D = S(c, 2);
						_(s), _(i), E((e, r, o, s) => {
							a = te(i, 1, "account-item svelte-1qzltz2", null, a, { active: w(n) }), c.disabled = w(n) || U() || B() || w(t).type === "nosskey" && !v.onSwitchNosskeyAccount, y(f, e), y(g, r), y(re, o), D.disabled = H() || U() || B(), ae(D, "aria-label", s);
						}, [
							() => w(r)?.displayName || w(r)?.name || F()("profileDialog.anonymous"),
							() => ct(w(t).pubkeyHex),
							() => ce(w(t).type, {
								keyStorage: w(t).type === "nsec" ? v.getSecretKeyStorage?.(w(t).pubkeyHex) : null,
								nosskeyAvailable: !!v.onSwitchNosskeyAccount
							}).map((e) => F()(e)).join(" · "),
							() => F()("profileDialog.logout_account")
						]), ee("click", c, () => {
							w(t).type === "nosskey" ? v.onSwitchNosskeyAccount?.(w(t).pubkeyHex).then((e) => {
								e && W();
							}) : function(e) {
								v.onSwitchAccount?.(e), W();
							}(w(t).pubkeyHex);
						}), ee("click", D, () => nn(w(t).pubkeyHex)), m(e, i);
					}), _(a);
					var s = S(a, 2);
					r(s, {
						onClick: () => v.onAddAccount?.(),
						variant: "outline",
						className: "add-account-btn",
						shape: "square",
						children: (e, t) => {
							var n = at(), r = S(D(n), 2), i = C(r, !0);
							E((e) => y(i, e), [() => F()("profileDialog.add_account")]), m(e, n);
						},
						$$slots: { default: !0 }
					}), _(t), E((e) => y(i, e), [() => F()("profileDialog.accounts")]), m(e, t);
				};
				b(on, (e) => {
					V().length > 0 && e(sn);
				}), _(Z), _(l), _(c), E((e, t) => {
					y(T, e), y(oe, t);
				}, [() => w(q).displayName || w(q).name || F()("profileDialog.anonymous"), () => F()("profileDialog.npub")]), m(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	var Q = T(Z);
	return L(), Q;
}
v(["click"]);
export { F as default };

import { $ as e, Ct as t, Dt as n, F as r, J as i, K as a, M as o, Nt as s, Ot as c, Pt as l, Q as u, R as d, S as f, U as p, V as m, Z as h, a as g, b as _, bt as v, et as ee, f as te, ft as y, g as ne, ht as b, it as x, lt as S, m as re, mt as C, o as ie, ot as w, pt as T, q as ae, r as E, s as D, ut as O, vt as k, x as A } from "./index-client-CqCiFHFs.js";
import { a as oe } from "./esm-D0lnBI_d.js";
import { Y as se } from "./create-id-Cd4xXLEB.js";
import { i as ce, o as le, r as j } from "./nostrUtils-DRxQpqWo.js";
import { t as M } from "./Button-CTMIHhRx.js";
import { t as ue } from "./ProfileAvatar-Bjv1B87D.js";
import { t as de } from "./dialog-close-BcYDUwIe.js";
import { t as fe } from "./LoadingPlaceholder-DxIhzhWq.js";
import { it as N, lt as P, rt as pe } from "./App-DLNzR2tf.js";
import { t as F } from "./DialogWrapper-BkM7GJRd.js";
import { n as me, t as I } from "./useOnDialogOpen.svelte-Dp5dLzn_.js";
import { t as he } from "./accountLoginMethodLabel-B5l6WKpI.js";
var L = i("<div class=\"xmark-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></div>"), ge = i("<span class=\"lock-icon svg-icon svelte-5hgn1e\"></span>"), _e = i("<span class=\"account-name svelte-5hgn1e\"> </span>"), ve = i("<span class=\"passkey-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></span> ", 1), ye = i("<!> <div class=\"unlock-divider svelte-5hgn1e\" aria-hidden=\"true\"> </div>", 1), be = i("<input class=\"visually-hidden-username svelte-5hgn1e\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), xe = i("<div class=\"unlock-error svelte-5hgn1e\" aria-live=\"polite\" role=\"alert\"> </div>"), Se = i("<p class=\"unlock-hint svelte-5hgn1e\"> </p>"), Ce = i("<li><button type=\"button\" class=\"other-account-button svelte-5hgn1e\"><!> <span class=\"other-account-details svelte-5hgn1e\"><span class=\"other-account-name-row svelte-5hgn1e\"><span class=\"other-account-name svelte-5hgn1e\"> </span> <span class=\"other-account-npub svelte-5hgn1e\"> </span></span> <span class=\"other-account-method svelte-5hgn1e\"> </span></span></button></li>"), we = i("<section class=\"other-accounts svelte-5hgn1e\" aria-labelledby=\"unlock-other-accounts-label\"><h3 id=\"unlock-other-accounts-label\" class=\"other-accounts-label svelte-5hgn1e\"> </h3> <ul class=\"other-account-list svelte-5hgn1e\"></ul></section>"), Te = i("<div class=\"unlock-content svelte-5hgn1e\"><div class=\"unlock-heading svelte-5hgn1e\"><h2 class=\"svelte-5hgn1e\"> </h2> <p class=\"unlock-description svelte-5hgn1e\"> </p></div> <div class=\"account-card svelte-5hgn1e\"><!> <div class=\"account-label svelte-5hgn1e\"><!> <span class=\"account-npub svelte-5hgn1e\"> </span></div></div> <!> <form novalidate=\"\" class=\"svelte-5hgn1e\"><!> <input class=\"unlock-input u-control svelte-5hgn1e\" id=\"unlockInput\" required=\"\"/> <label class=\"show-value svelte-5hgn1e\"><input type=\"checkbox\" class=\"svelte-5hgn1e\"/> </label> <!> <!></form> <!> <!> <!></div>"), R = {
	hash: "svelte-5hgn1e",
	code: ".unlock-content.svelte-5hgn1e {display:flex;flex-direction:column;gap:12px;\n        /* Fill the dialog instead of growing to a long account name. */align-self:stretch;min-width:0;}.unlock-heading.svelte-5hgn1e {display:flex;flex-direction:column;align-items:center;gap:4px;margin-bottom:4px;text-align:center;}.unlock-heading.svelte-5hgn1e h2:where(.svelte-5hgn1e) {margin:0;font-size:1.4rem;font-weight:700;}.account-card.svelte-5hgn1e {display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.xmark-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.lock-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.account-label.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;}.account-name.svelte-5hgn1e {max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem;font-weight:600;}.account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.85rem;color:var(--text-light);}.unlock-description.svelte-5hgn1e,\n    .unlock-hint.svelte-5hgn1e {margin:0;overflow-wrap:anywhere;}.unlock-description.svelte-5hgn1e {color:var(--text-light);font-size:0.9rem;}.unlock-hint.svelte-5hgn1e {color:var(--text-light);font-size:0.85rem;}form.svelte-5hgn1e {display:flex;flex-direction:column;gap:10px;}.visually-hidden-username.svelte-5hgn1e {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.unlock-input.svelte-5hgn1e {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.show-value.svelte-5hgn1e {display:flex;align-items:center;gap:6px;input:where(.svelte-5hgn1e) {accent-color:var(--theme);}}.unlock-error.svelte-5hgn1e {padding:8px 10px;border-radius:6px;background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));overflow-wrap:anywhere;}.passkey-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;flex:0 0 24px;}.unlock-divider.svelte-5hgn1e {display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:0.85rem;}.unlock-divider.svelte-5hgn1e::before,\n    .unlock-divider.svelte-5hgn1e::after {content:\"\";flex:1;border-top:1px solid var(--border-hr);}.other-accounts.svelte-5hgn1e {display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--border-hr);}.other-accounts-label.svelte-5hgn1e {margin:0;color:var(--text-light);font-size:0.85rem;font-weight:600;}.other-account-list.svelte-5hgn1e {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.other-account-button.svelte-5hgn1e {display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:56px;padding:8px 12px;border:1px solid var(--border-hr);background-color:var(--dialog-bg2);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:border-color 0.15s,\n            background-color 0.15s;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n        }&:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}&:disabled {cursor:default;opacity:0.6;}}.other-account-avatar {width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;}.other-account-avatar-img,\n    .other-account-avatar-placeholder {width:100%;height:100%;object-fit:cover;}.other-account-details.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;}.other-account-name-row.svelte-5hgn1e {display:flex;align-items:baseline;gap:6px;min-width:0;}.other-account-name.svelte-5hgn1e {font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.other-account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.7rem;color:var(--text-light);white-space:nowrap;flex-shrink:0;}.other-account-method.svelte-5hgn1e {font-size:0.75rem;color:var(--text-light);overflow-wrap:anywhere;}.unlock-dialog .passkey-unlock-btn {gap:8px;}.unlock-dialog .passkey-unlock-btn,\n    .unlock-dialog .unlock-btn,\n    .unlock-dialog .another-method-btn {width:100%;min-height:50px;justify-content:center;}"
};
function z(i, u) {
	c(u, !0), o(i, R);
	let z = () => D(se, "$_", B), [B, Ee] = ie(), V = E(u, "show", 15, !1), H = E(u, "displayName", 3, ""), U = E(u, "passkeyAvailable", 3, !1), De = E(u, "otherAccounts", 19, () => []), W = v(""), G = v(!1), K = v(!1), q = v(""), J = v(null), Y = t(() => u.mode !== "secret-key" && U() && !!u.onUnlockWithPasskey), Oe = t(() => u.mode === "secret-key" ? z()("unlockDialog.description_secret_key") : u.mode === "passkey" ? z()(x(Y) ? "unlockDialog.description_passkey_only" : "unlockDialog.description_passkey_only_unavailable") : x(Y) ? z()("unlockDialog.description_passkey") : z()("unlockDialog.description_password")), ke = t(() => {
		try {
			return oe.npubEncode(u.pubkeyHex);
		} catch {
			return "";
		}
	});
	function X() {
		if (x(K)) return !1;
		V(!1), k(W, ""), u.onClose();
	}
	P(() => V(), X, !0), I(() => V(), () => {
		k(W, ""), k(q, ""), k(G, !1);
	});
	let Z = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable",
		"invalid_secret"
	]), Ae = /* @__PURE__ */ new Set([
		"passkey_cancelled",
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_unsupported"
	]);
	function Q(e) {
		let { code: t, detail: n } = N(e);
		return pe(je(t), n);
	}
	function je(e) {
		return e === "identity_mismatch" ? z()("unlockDialog.identity_mismatch") : Ae.has(e) ? u.mode === "passkey" && (e === "passkey_failed" || e === "passkey_prf_unavailable") ? z()(`unlockDialog.${e}_secret_key`) : z()(`unlockDialog.${e}`) : Z.has(e) ? z()(`loginDialog.${e}`) : z()("loginDialog.secret_login_failed");
	}
	let $ = null;
	O(() => {
		V() ? x(Y) && $ !== u.pubkeyHex && ($ = u.pubkeyHex, w(() => void Me({ automatic: !0 }))) : $ = null;
	});
	async function Me(e = {}) {
		if (!x(K) && u.onUnlockWithPasskey) {
			k(q, ""), k(K, !0);
			try {
				let t = await u.onUnlockWithPasskey();
				if (t) {
					if (e.automatic && N(t).code === "passkey_cancelled") return;
					k(q, Q(t), !0);
					return;
				}
				k(W, ""), V(!1);
			} catch {
				k(q, z()("unlockDialog.passkey_failed"), !0);
			} finally {
				k(K, !1);
			}
		}
	}
	async function Ne(e) {
		if (e.preventDefault(), x(K) || !x(J)) return;
		k(q, ""), x(J).setCustomValidity("");
		let t = x(W).trim();
		if (!t) x(J).setCustomValidity(z()(u.mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required")), x(J).reportValidity();
		else {
			if (u.mode !== "password") {
				if (!le(t)) {
					k(q, z()("loginDialog.invalid_secret"), !0);
					return;
				}
				if (j(t).hex !== u.pubkeyHex) {
					k(q, z()("unlockDialog.identity_mismatch"), !0);
					return;
				}
			}
			k(K, !0);
			try {
				let e = await u.onUnlock(u.mode === "password" ? x(W) : t);
				if (e) {
					k(q, Q(e), !0);
					return;
				}
				k(W, ""), V(!1);
			} catch {
				k(q, z()("loginDialog.secret_login_failed"), !0);
			} finally {
				k(K, !1);
			}
		}
	}
	{
		let n = (e) => {
			var n = ae(), i = T(n);
			{
				let e = (e, n) => {
					let r = () => (n?.()).props;
					{
						let n = t(() => z()("global.close"));
						M(e, g(r, {
							className: "modal-close",
							get disabled() {
								return x(K);
							},
							shape: "square",
							get ariaLabel() {
								return x(n);
							},
							children: (e, t) => {
								var n = L();
								a(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				r(i, () => de, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			a(e, n);
		}, o = t(() => z()("unlockDialog.title"));
		F(i, {
			onOpenChange: (e) => !e && X(),
			get title() {
				return x(o);
			},
			get description() {
				return x(Oe);
			},
			contentClass: "unlock-dialog",
			footerVariant: "close-button",
			get open() {
				return V();
			},
			set open(e) {
				V(e);
			},
			footer: n,
			children: (n, r) => {
				var i = Te(), o = y(i), c = y(o), g = C(c, !0), v = b(c, 2), ie = C(v, !0);
				l(o);
				var w = b(o, 2), E = y(w);
				me(E, {
					children: (e, t) => {
						var n = ge();
						a(e, n);
					},
					$$slots: { default: !0 }
				});
				var D = b(E, 2), O = y(D), oe = (e) => {
					var t = _e(), n = C(t, !0);
					S(() => {
						A(t, "title", H()), p(n, H());
					}), a(e, t);
				};
				m(O, (e) => {
					H() && e(oe);
				});
				var se = b(O, 2), le = C(se, !0);
				l(D), l(w);
				var j = b(w, 2), de = (e) => {
					var t = ye(), n = T(t);
					M(n, {
						variant: "primary",
						shape: "square",
						get disabled() {
							return x(K);
						},
						className: "passkey-unlock-btn",
						onClick: () => Me(),
						children: (e, t) => {
							var n = ve(), r = b(T(n));
							S((e) => p(r, ` ${e ?? ""}`), [() => z()("unlockDialog.unlock_with_passkey")]), a(e, n);
						},
						$$slots: { default: !0 }
					});
					var r = b(n, 2), i = C(r, !0);
					S((e) => p(i, e), [() => z()("unlockDialog.or")]), a(e, t);
				};
				m(j, (e) => {
					x(Y) && e(de);
				});
				var N = b(j, 2), P = y(N), pe = (e) => {
					var t = be();
					_(t), S(() => f(t, x(ke))), a(e, t);
				};
				m(P, (e) => {
					u.mode === "password" && e(pe);
				});
				var F = b(P, 2);
				_(F), A(F, "spellcheck", !1), te(F, (e) => k(J, e), () => x(J));
				var I = b(F, 2), L = y(I);
				_(L);
				var R = b(L);
				l(I);
				var B = b(I, 2), Ee = (e) => {
					var t = xe(), n = C(t, !0);
					S(() => p(n, x(q))), a(e, t);
				};
				m(B, (e) => {
					x(q) && e(Ee);
				});
				var V = b(B, 2);
				{
					let e = t(() => x(K) ? "loading" : "");
					M(V, {
						variant: "primary",
						shape: "square",
						type: "submit",
						get disabled() {
							return x(K);
						},
						get className() {
							return `unlock-btn u-control ${x(e) ?? ""}`;
						},
						children: (e, t) => {
							var n = ae(), r = T(n), i = (e) => {
								fe(e, { showLoader: !0 });
							}, o = (e) => {
								var t = h();
								S((e) => p(t, e), [() => z()("unlockDialog.unlock")]), a(e, t);
							};
							m(r, (e) => {
								x(K) ? e(i) : e(o, -1);
							}), a(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				l(N);
				var U = b(N, 2), X = (e) => {
					var t = Se(), n = C(t, !0);
					S((e) => p(n, e), [() => z()("unlockDialog.forgot_password")]), a(e, t);
				};
				m(U, (e) => {
					u.mode === "password" && e(X);
				});
				var Z = b(U, 2);
				M(Z, {
					variant: "outline",
					shape: "square",
					className: "another-method-btn",
					get disabled() {
						return x(K);
					},
					get onClick() {
						return u.onUseAnotherMethod;
					},
					children: (e, t) => {
						s();
						var n = h();
						S((e) => p(n, e), [() => z()("unlockDialog.use_another_method")]), a(e, n);
					},
					$$slots: { default: !0 }
				});
				var Ae = b(Z, 2), Q = (n) => {
					var r = we(), i = y(r), o = C(i, !0), s = b(i, 2);
					d(s, 21, De, (e) => e.pubkeyHex, (n, r) => {
						var i = Ce(), o = y(i), s = y(o);
						{
							let e = t(() => x(r).displayName || z()("profileDialog.profile_image_alt")), n = t(() => z()("profileDialog.profile_image_fallback"));
							ue(s, {
								get pubkeyHex() {
									return x(r).pubkeyHex;
								},
								get displayName() {
									return x(r).displayName;
								},
								get src() {
									return x(r).picture;
								},
								get alt() {
									return x(e);
								},
								rootClassName: "other-account-avatar",
								imageClassName: "other-account-avatar-img",
								fallbackClassName: "other-account-avatar-placeholder",
								get fallbackAriaLabel() {
									return x(n);
								}
							});
						}
						var c = b(s, 2), d = y(c), f = y(d), m = C(f, !0), h = b(f, 2), g = C(h, !0);
						l(d);
						var _ = b(d, 2), v = C(_, !0);
						l(c), l(o), l(i), S((e, t, n) => {
							o.disabled = x(K), p(m, e), p(g, t), p(v, n);
						}, [
							() => x(r).displayName || z()("profileDialog.anonymous"),
							() => ce(x(r).pubkeyHex),
							() => he(x(r).type, { keyStorage: x(r).keyStorage }).map((e) => z()(e)).join(" · ")
						]), e("click", o, () => u.onSwitchAccount(x(r).pubkeyHex)), a(n, i);
					}), l(s), l(r), S((e) => p(o, e), [() => z()("unlockDialog.other_accounts")]), a(n, r);
				};
				m(Ae, (e) => {
					De().length > 0 && u.onSwitchAccount && e(Q);
				}), l(i), S((e, t, n, r, i) => {
					p(g, e), p(ie, x(Oe)), p(le, t), A(F, "type", x(G) ? "text" : "password"), A(F, "name", u.mode === "password" ? "password" : "secretKey"), A(F, "autocomplete", u.mode === "password" ? "current-password" : "off"), A(F, "placeholder", n), A(F, "aria-label", r), F.disabled = x(K), p(R, ` ${i ?? ""}`);
				}, [
					() => z()("unlockDialog.title"),
					() => ce(u.pubkeyHex),
					() => u.mode === "password" ? z()("loginDialog.password") : z()("unlockDialog.secret_key_label"),
					() => u.mode === "password" ? z()("loginDialog.password") : z()("unlockDialog.secret_key_label"),
					() => z()(u.mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key")
				]), ee("submit", N, Ne), e("input", F, () => {
					k(q, ""), x(J)?.setCustomValidity("");
				}), ne(F, () => x(W), (e) => k(W, e)), re(L, () => x(G), (e) => k(G, e)), a(n, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	n(), Ee();
}
u(["input", "click"]);
export { z as default };

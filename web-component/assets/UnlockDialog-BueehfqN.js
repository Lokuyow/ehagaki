import { $ as e, At as t, D as n, Ft as r, It as i, J as a, K as o, M as s, Q as c, R as l, S as u, U as d, V as f, Z as p, b as m, et as ee, f as te, g as ne, gt as h, ht as g, it as _, kt as v, lt as y, m as re, mt as b, o as x, ot as S, pt as C, q as ie, r as w, s as T, ut as E, wt as D, x as O, xt as k, yt as A } from "./index-client-BT0G1IZp.js";
import { a as j } from "./esm-D0lnBI_d.js";
import { Y as M } from "./create-id-CKC7oW-9.js";
import { a as ae, r as N, s as P } from "./nostrUtils-CQaga5_m.js";
import { t as F } from "./Button-9_UETx-2.js";
import { t as oe } from "./ProfileAvatar-5FgAsi3L.js";
import { t as se } from "./LoadingPlaceholder-B958_92K.js";
import { X as ce, _t as le, lt as ue, ut as I } from "./App-CJLvP9Ut.js";
import { t as de } from "./PanelPageHeader-DZIlnymQ.js";
import { n as fe, t as pe } from "./useOnDialogOpen.svelte-HN_7VBoU.js";
import { t as me } from "./accountLoginMethodLabel-B5l6WKpI.js";
var he = a("<span class=\"lock-icon svg-icon svelte-5hgn1e\"></span>"), ge = a("<span class=\"account-name svelte-5hgn1e\"> </span>"), _e = a("<span class=\"passkey-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></span> ", 1), ve = a("<!> <div class=\"unlock-divider svelte-5hgn1e\" aria-hidden=\"true\"> </div>", 1), ye = a("<input class=\"visually-hidden-username svelte-5hgn1e\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), be = a("<div class=\"unlock-error svelte-5hgn1e\" aria-live=\"polite\" role=\"alert\"> </div>"), xe = a("<p class=\"unlock-hint svelte-5hgn1e\"> </p>"), Se = a("<li><button type=\"button\" class=\"other-account-button svelte-5hgn1e\"><!> <span class=\"other-account-details svelte-5hgn1e\"><span class=\"other-account-name-row svelte-5hgn1e\"><span class=\"other-account-name svelte-5hgn1e\"> </span> <span class=\"other-account-npub svelte-5hgn1e\"> </span></span> <span class=\"other-account-method svelte-5hgn1e\"> </span></span></button></li>"), Ce = a("<section class=\"other-accounts svelte-5hgn1e\" aria-labelledby=\"unlock-other-accounts-label\"><h3 id=\"unlock-other-accounts-label\" class=\"other-accounts-label svelte-5hgn1e\"> </h3> <ul class=\"other-account-list svelte-5hgn1e\"></ul></section>"), we = a("<!> <div class=\"unlock-page svelte-5hgn1e\"><div><div class=\"unlock-content svelte-5hgn1e\"><p class=\"unlock-description svelte-5hgn1e\"> </p> <div class=\"account-card svelte-5hgn1e\"><!> <div class=\"account-label svelte-5hgn1e\"><!> <span class=\"account-npub svelte-5hgn1e\"> </span></div></div> <!> <form novalidate=\"\" class=\"svelte-5hgn1e\"><!> <input class=\"unlock-input u-control svelte-5hgn1e\" id=\"unlockInput\" required=\"\"/> <label class=\"show-value svelte-5hgn1e\"><input type=\"checkbox\" class=\"svelte-5hgn1e\"/> </label> <!> <!></form> <!> <!></div> <!></div></div>", 1), L = {
	hash: "svelte-5hgn1e",
	code: "\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.unlock-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.unlock-page.svelte-5hgn1e {container-type:inline-size;width:100%;padding:16px;}.unlock-columns.svelte-5hgn1e {display:flex;flex-direction:column;gap:20px;min-width:0;}\n\n    /* パネルが広く、他のアカウントがあるときは、解除の操作と他のアカウントを左右に並べる */\n    @container (min-width: 640px) {.unlock-columns.has-other-accounts.svelte-5hgn1e {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:20px 32px;}\n\n        /* 横に並ぶときは区切り線を使わない */.unlock-columns.has-other-accounts.svelte-5hgn1e .other-accounts:where(.svelte-5hgn1e) {padding-top:0;border-top:none;}\n    }.unlock-content.svelte-5hgn1e {display:flex;flex-direction:column;gap:12px;\n        /* Fill the dialog instead of growing to a long account name. */align-self:stretch;min-width:0;}.account-card.svelte-5hgn1e {display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.lock-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.account-label.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;}.account-name.svelte-5hgn1e {max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem;font-weight:600;}.account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.85rem;color:var(--text-light);}.unlock-description.svelte-5hgn1e,\n    .unlock-hint.svelte-5hgn1e {margin:0;overflow-wrap:anywhere;}.unlock-description.svelte-5hgn1e {color:var(--text-light);font-size:0.9rem;}.unlock-hint.svelte-5hgn1e {color:var(--text-light);font-size:0.85rem;}form.svelte-5hgn1e {display:flex;flex-direction:column;gap:10px;}.visually-hidden-username.svelte-5hgn1e {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.unlock-input.svelte-5hgn1e {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.show-value.svelte-5hgn1e {display:flex;align-items:center;gap:6px;input:where(.svelte-5hgn1e) {accent-color:var(--theme);}}.unlock-error.svelte-5hgn1e {padding:8px 10px;border-radius:6px;background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));overflow-wrap:anywhere;}.passkey-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;flex:0 0 24px;}.unlock-divider.svelte-5hgn1e {display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:0.85rem;}.unlock-divider.svelte-5hgn1e::before,\n    .unlock-divider.svelte-5hgn1e::after {content:\"\";flex:1;border-top:1px solid var(--border-hr);}.other-accounts.svelte-5hgn1e {display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--border-hr);}.other-accounts-label.svelte-5hgn1e {margin:0;color:var(--text-light);font-size:0.85rem;font-weight:600;}.other-account-list.svelte-5hgn1e {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.other-account-button.svelte-5hgn1e {display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:56px;padding:8px 12px;border:1px solid var(--border-hr);background-color:var(--dialog-bg2);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:border-color 0.15s,\n            background-color 0.15s;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n        }&:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}&:disabled {cursor:default;opacity:0.6;}}.other-account-avatar {width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;}.other-account-avatar-img,\n    .other-account-avatar-placeholder {width:100%;height:100%;object-fit:cover;}.other-account-details.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;}.other-account-name-row.svelte-5hgn1e {display:flex;align-items:baseline;gap:6px;min-width:0;}.other-account-name.svelte-5hgn1e {font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.other-account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.7rem;color:var(--text-light);white-space:nowrap;flex-shrink:0;}.other-account-method.svelte-5hgn1e {font-size:0.75rem;color:var(--text-light);overflow-wrap:anywhere;}.unlock-dialog .passkey-unlock-btn {gap:8px;}.unlock-dialog .passkey-unlock-btn,\n    .unlock-dialog .unlock-btn,\n    .unlock-dialog .another-method-btn {width:100%;min-height:50px;justify-content:center;}"
};
function R(a, c) {
	t(c, !0), s(a, L);
	let R = () => T(M, "$_", z), [z, Te] = x(), B = w(c, "show", 15, !1), V = w(c, "displayName", 3, ""), H = w(c, "passkeyAvailable", 3, !1), U = w(c, "otherAccounts", 19, () => []), W = k(""), G = k(!1), K = k(!1), q = k(""), J = k(null), Y = D(() => c.mode !== "secret-key" && H() && !!c.onUnlockWithPasskey), Ee = D(() => c.mode === "secret-key" ? R()("unlockDialog.description_secret_key") : c.mode === "passkey" ? R()(_(Y) ? "unlockDialog.description_passkey_only" : "unlockDialog.description_passkey_only_unavailable") : _(Y) ? R()("unlockDialog.description_passkey") : R()("unlockDialog.description_password")), De = D(() => {
		try {
			return j.npubEncode(c.pubkeyHex);
		} catch {
			return "";
		}
	});
	function X() {
		return !_(K) && (B(!1), A(W, ""), c.onClose(), !0);
	}
	function Oe() {
		return !B() || X();
	}
	le(() => B(), X, !0), pe(() => B(), () => {
		A(W, ""), A(q, ""), A(G, !1);
	});
	let Z = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable",
		"invalid_secret"
	]), ke = /* @__PURE__ */ new Set([
		"passkey_cancelled",
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_unsupported"
	]);
	function Q(e) {
		let { code: t, detail: n } = I(e);
		return ue(Ae(t), n);
	}
	function Ae(e) {
		return e === "identity_mismatch" ? R()("unlockDialog.identity_mismatch") : ke.has(e) ? c.mode === "passkey" && (e === "passkey_failed" || e === "passkey_prf_unavailable") ? R()(`unlockDialog.${e}_secret_key`) : R()(`unlockDialog.${e}`) : Z.has(e) ? R()(`loginDialog.${e}`) : R()("loginDialog.secret_login_failed");
	}
	let $ = null;
	E(() => {
		B() ? _(Y) && $ !== c.pubkeyHex && ($ = c.pubkeyHex, S(() => void je({ automatic: !0 }))) : $ = null;
	});
	async function je(e = {}) {
		if (!_(K) && c.onUnlockWithPasskey) {
			A(q, ""), A(K, !0);
			try {
				let t = await c.onUnlockWithPasskey();
				if (t) {
					if (e.automatic && I(t).code === "passkey_cancelled") return;
					A(q, Q(t), !0);
					return;
				}
				A(W, ""), B(!1);
			} catch {
				A(q, R()("unlockDialog.passkey_failed"), !0);
			} finally {
				A(K, !1);
			}
		}
	}
	async function Me(e) {
		if (e.preventDefault(), _(K) || !_(J)) return;
		A(q, ""), _(J).setCustomValidity("");
		let t = _(W).trim();
		if (!t) _(J).setCustomValidity(R()(c.mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required")), _(J).reportValidity();
		else {
			if (c.mode !== "password") {
				if (!P(t)) {
					A(q, R()("loginDialog.invalid_secret"), !0);
					return;
				}
				if (N(t).hex !== c.pubkeyHex) {
					A(q, R()("unlockDialog.identity_mismatch"), !0);
					return;
				}
			}
			A(K, !0);
			try {
				let e = await c.onUnlock(c.mode === "password" ? _(W) : t);
				if (e) {
					A(q, Q(e), !0);
					return;
				}
				A(W, ""), B(!1);
			} catch {
				A(q, R()("loginDialog.secret_login_failed"), !0);
			} finally {
				A(K, !1);
			}
		}
	}
	var Ne = { requestClose: Oe };
	{
		let t = D(() => R()("unlockDialog.title"));
		ce(a, {
			onOpenChange: (e) => !e && X(),
			get title() {
				return _(t);
			},
			get description() {
				return _(Ee);
			},
			contentClass: "unlock-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return B();
			},
			set open(e) {
				B(e);
			},
			children: (t, a) => {
				var s = we(), v = b(s);
				{
					let e = D(() => R()("unlockDialog.title"));
					de(v, { get title() {
						return _(e);
					} });
				}
				var x = h(v, 2), S = C(x);
				let w;
				var T = C(S), E = C(T), k = g(E, !0), j = h(E, 2), M = C(j);
				fe(M, {
					children: (e, t) => {
						var n = he();
						o(e, n);
					},
					$$slots: { default: !0 }
				});
				var N = h(M, 2), P = C(N), ce = (e) => {
					var t = ge(), n = g(t, !0);
					y(() => {
						O(t, "title", V()), d(n, V());
					}), o(e, t);
				};
				f(P, (e) => {
					V() && e(ce);
				});
				var le = h(P, 2), ue = g(le, !0);
				i(N), i(j);
				var I = h(j, 2), pe = (e) => {
					var t = ve(), n = b(t);
					F(n, {
						variant: "primary",
						shape: "square",
						get disabled() {
							return _(K);
						},
						className: "passkey-unlock-btn",
						onClick: () => je(),
						children: (e, t) => {
							var n = _e(), r = h(b(n));
							y((e) => d(r, ` ${e ?? ""}`), [() => R()("unlockDialog.unlock_with_passkey")]), o(e, n);
						},
						$$slots: { default: !0 }
					});
					var r = h(n, 2), i = g(r, !0);
					y((e) => d(i, e), [() => R()("unlockDialog.or")]), o(e, t);
				};
				f(I, (e) => {
					_(Y) && e(pe);
				});
				var L = h(I, 2), z = C(L), Te = (e) => {
					var t = ye();
					m(t), y(() => u(t, _(De))), o(e, t);
				};
				f(z, (e) => {
					c.mode === "password" && e(Te);
				});
				var B = h(z, 2);
				m(B), O(B, "spellcheck", !1), te(B, (e) => A(J, e), () => _(J));
				var H = h(B, 2), X = C(H);
				m(X);
				var Oe = h(X);
				i(H);
				var Z = h(H, 2), ke = (e) => {
					var t = be(), n = g(t, !0);
					y(() => d(n, _(q))), o(e, t);
				};
				f(Z, (e) => {
					_(q) && e(ke);
				});
				var Q = h(Z, 2);
				{
					let e = D(() => _(K) ? "loading" : "");
					F(Q, {
						variant: "primary",
						shape: "square",
						type: "submit",
						get disabled() {
							return _(K);
						},
						get className() {
							return `unlock-btn u-control ${_(e) ?? ""}`;
						},
						children: (e, t) => {
							var n = ie(), r = b(n), i = (e) => {
								se(e, { showLoader: !0 });
							}, a = (e) => {
								var t = p();
								y((e) => d(t, e), [() => R()("unlockDialog.unlock")]), o(e, t);
							};
							f(r, (e) => {
								_(K) ? e(i) : e(a, -1);
							}), o(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				i(L);
				var Ae = h(L, 2), $ = (e) => {
					var t = xe(), n = g(t, !0);
					y((e) => d(n, e), [() => R()("unlockDialog.forgot_password")]), o(e, t);
				};
				f(Ae, (e) => {
					c.mode === "password" && e($);
				});
				var Ne = h(Ae, 2);
				F(Ne, {
					variant: "outline",
					shape: "square",
					className: "another-method-btn",
					get disabled() {
						return _(K);
					},
					get onClick() {
						return c.onUseAnotherMethod;
					},
					children: (e, t) => {
						r();
						var n = p();
						y((e) => d(n, e), [() => R()("unlockDialog.use_another_method")]), o(e, n);
					},
					$$slots: { default: !0 }
				}), i(T);
				var Pe = h(T, 2), Fe = (t) => {
					var n = Ce(), r = C(n), a = g(r, !0), s = h(r, 2);
					l(s, 21, U, (e) => e.pubkeyHex, (t, n) => {
						var r = Se(), a = C(r), s = C(a);
						{
							let e = D(() => _(n).displayName || R()("profileDialog.profile_image_alt")), t = D(() => R()("profileDialog.profile_image_fallback"));
							oe(s, {
								get pubkeyHex() {
									return _(n).pubkeyHex;
								},
								get displayName() {
									return _(n).displayName;
								},
								get src() {
									return _(n).picture;
								},
								get alt() {
									return _(e);
								},
								rootClassName: "other-account-avatar",
								imageClassName: "other-account-avatar-img",
								fallbackClassName: "other-account-avatar-placeholder",
								get fallbackAriaLabel() {
									return _(t);
								}
							});
						}
						var l = h(s, 2), u = C(l), f = C(u), p = g(f, !0), m = h(f, 2), ee = g(m, !0);
						i(u);
						var te = h(u, 2), ne = g(te, !0);
						i(l), i(a), i(r), y((e, t, n) => {
							a.disabled = _(K), d(p, e), d(ee, t), d(ne, n);
						}, [
							() => _(n).displayName || R()("profileDialog.anonymous"),
							() => ae(_(n).pubkeyHex),
							() => me(_(n).type, { keyStorage: _(n).keyStorage }).map((e) => R()(e)).join(" · ")
						]), e("click", a, () => c.onSwitchAccount(_(n).pubkeyHex)), o(t, r);
					}), i(s), i(n), y((e) => d(a, e), [() => R()("unlockDialog.other_accounts")]), o(t, n);
				};
				f(Pe, (e) => {
					U().length > 0 && c.onSwitchAccount && e(Fe);
				}), i(S), i(x), y((e, t, r, i) => {
					w = n(S, 1, "unlock-columns svelte-5hgn1e", null, w, { "has-other-accounts": U().length > 0 && !!c.onSwitchAccount }), d(k, _(Ee)), d(ue, e), O(B, "type", _(G) ? "text" : "password"), O(B, "name", c.mode === "password" ? "password" : "secretKey"), O(B, "autocomplete", c.mode === "password" ? "current-password" : "off"), O(B, "placeholder", t), O(B, "aria-label", r), B.disabled = _(K), d(Oe, ` ${i ?? ""}`);
				}, [
					() => ae(c.pubkeyHex),
					() => c.mode === "password" ? R()("loginDialog.password") : R()("unlockDialog.secret_key_label"),
					() => c.mode === "password" ? R()("loginDialog.password") : R()("unlockDialog.secret_key_label"),
					() => R()(c.mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key")
				]), ee("submit", L, Me), e("input", B, () => {
					A(q, ""), _(J)?.setCustomValidity("");
				}), ne(B, () => _(W), (e) => A(W, e)), re(X, () => _(G), (e) => A(G, e)), o(t, s);
			},
			$$slots: { default: !0 }
		});
	}
	var Pe = v(Ne);
	return Te(), Pe;
}
c(["input", "click"]);
export { R as default };

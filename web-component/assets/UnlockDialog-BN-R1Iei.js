import { Gc as e, La as t, Ll as n, Rl as r, ca as i, jr as a, pa as o, ta as s, xc as ee, zt as c } from "./App-UDTR5mux.js";
import { $ as te, At as l, D as ne, J as u, K as d, M as f, Mt as p, Nt as m, Q as h, R as re, S as ie, U as g, V as _, Z as v, b as y, et as ae, f as oe, g as se, gt as b, ht as x, it as S, kt as ce, lt as C, m as le, mt as w, o as T, ot as E, pt as D, q as ue, r as O, s as k, ut as de, wt as A, x as j, xt as M, yt as N } from "./index-client-B10c4WQM.js";
import { a as et } from "./esm-BEXCbRCR.js";
import { t as tt } from "./PanelPageHeader-BtPt-Dz6.js";
import { n as nt, t as P } from "./useOnDialogOpen.svelte--gCka6Zs.js";
import { t as rt } from "./accountLoginMethodLabel-B5l6WKpI.js";
import { t as it } from "./passkeyErrorMessage-thPeKA4S.js";
var at = u("<span class=\"lock-icon svg-icon svelte-5hgn1e\"></span>"), ot = u("<span class=\"account-name svelte-5hgn1e\"> </span>"), st = u("<span class=\"passkey-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></span> ", 1), ct = u("<!> <div class=\"unlock-divider svelte-5hgn1e\" aria-hidden=\"true\"> </div>", 1), lt = u("<input class=\"visually-hidden-username svelte-5hgn1e\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), ut = u("<div class=\"unlock-error svelte-5hgn1e\" aria-live=\"polite\" role=\"alert\"> </div>"), dt = u("<p class=\"unlock-hint svelte-5hgn1e\"> </p>"), en = u("<li><button type=\"button\" class=\"other-account-button svelte-5hgn1e\"><!> <span class=\"other-account-details svelte-5hgn1e\"><span class=\"other-account-name-row svelte-5hgn1e\"><span class=\"other-account-name svelte-5hgn1e\"> </span> <span class=\"other-account-npub svelte-5hgn1e\"> </span></span> <span class=\"other-account-method svelte-5hgn1e\"> </span></span></button></li>"), tn = u("<section class=\"other-accounts svelte-5hgn1e\" aria-labelledby=\"unlock-other-accounts-label\"><h3 id=\"unlock-other-accounts-label\" class=\"other-accounts-label svelte-5hgn1e\"> </h3> <ul class=\"other-account-list svelte-5hgn1e\"></ul></section>"), nn = u("<!> <div class=\"unlock-page svelte-5hgn1e\"><div><div class=\"unlock-content svelte-5hgn1e\"><p class=\"unlock-description svelte-5hgn1e\"> </p> <div class=\"account-card svelte-5hgn1e\"><!> <div class=\"account-label svelte-5hgn1e\"><!> <span class=\"account-npub svelte-5hgn1e\"> </span></div></div> <!> <form novalidate=\"\" class=\"svelte-5hgn1e\"><!> <input class=\"unlock-input u-control svelte-5hgn1e\" id=\"unlockInput\" required=\"\"/> <label class=\"show-value svelte-5hgn1e\"><input type=\"checkbox\" class=\"svelte-5hgn1e\"/> </label> <!> <!></form> <!> <!></div> <!></div></div>", 1), F = {
	hash: "svelte-5hgn1e",
	code: "\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.unlock-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.unlock-page.svelte-5hgn1e {container-type:inline-size;width:100%;padding:16px;}.unlock-columns.svelte-5hgn1e {display:flex;flex-direction:column;gap:20px;min-width:0;}\n\n    /* パネルが広く、他のアカウントがあるときは、解除の操作と他のアカウントを左右に並べる */\n    @container (min-width: 640px) {.unlock-columns.has-other-accounts.svelte-5hgn1e {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:20px 32px;}\n\n        /* 横に並ぶときは区切り線を使わない */.unlock-columns.has-other-accounts.svelte-5hgn1e .other-accounts:where(.svelte-5hgn1e) {padding-top:0;border-top:none;}\n    }.unlock-content.svelte-5hgn1e {display:flex;flex-direction:column;gap:12px;\n        /* Fill the dialog instead of growing to a long account name. */align-self:stretch;min-width:0;}.account-card.svelte-5hgn1e {display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.lock-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.account-label.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;}.account-name.svelte-5hgn1e {max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem;font-weight:600;}.account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.85rem;color:var(--text-light);}.unlock-description.svelte-5hgn1e,\n    .unlock-hint.svelte-5hgn1e {margin:0;overflow-wrap:anywhere;}.unlock-description.svelte-5hgn1e {color:var(--text-light);font-size:0.9rem;}.unlock-hint.svelte-5hgn1e {color:var(--text-light);font-size:0.85rem;}form.svelte-5hgn1e {display:flex;flex-direction:column;gap:10px;}.visually-hidden-username.svelte-5hgn1e {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.unlock-input.svelte-5hgn1e {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.show-value.svelte-5hgn1e {display:flex;align-items:center;gap:6px;input:where(.svelte-5hgn1e) {accent-color:var(--theme);}}.unlock-error.svelte-5hgn1e {padding:8px 10px;border-radius:var(--radius);background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));overflow-wrap:anywhere;}.passkey-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;flex:0 0 24px;}.unlock-divider.svelte-5hgn1e {display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:0.85rem;}.unlock-divider.svelte-5hgn1e::before,\n    .unlock-divider.svelte-5hgn1e::after {content:\"\";flex:1;border-top:1px solid var(--border-hr);}.other-accounts.svelte-5hgn1e {display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--border-hr);}.other-accounts-label.svelte-5hgn1e {margin:0;color:var(--text-light);font-size:0.85rem;font-weight:600;}.other-account-list.svelte-5hgn1e {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.other-account-button.svelte-5hgn1e {display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:56px;padding:8px 12px;border:1px solid var(--border-hr);background-color:var(--dialog-bg2);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:border-color 0.15s,\n            background-color 0.15s;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n        }&:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}&:disabled {cursor:default;opacity:0.6;}}.other-account-avatar {width:38px;height:38px;border-radius:var(--radius);overflow:hidden;flex-shrink:0;}.other-account-avatar-img,\n    .other-account-avatar-placeholder {width:100%;height:100%;object-fit:cover;}.other-account-details.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;}.other-account-name-row.svelte-5hgn1e {display:flex;align-items:baseline;gap:6px;min-width:0;}.other-account-name.svelte-5hgn1e {font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.other-account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.7rem;color:var(--text-light);white-space:nowrap;flex-shrink:0;}.other-account-method.svelte-5hgn1e {font-size:0.75rem;color:var(--text-light);overflow-wrap:anywhere;}.unlock-dialog .passkey-unlock-btn {gap:8px;}.unlock-dialog .passkey-unlock-btn,\n    .unlock-dialog .unlock-btn,\n    .unlock-dialog .another-method-btn {width:100%;min-height:50px;justify-content:center;}"
};
function I(u, h) {
	l(h, !0), f(u, F);
	let I = () => k(e, "$_", L), [L, rn] = T(), R = O(h, "show", 15, !1), z = O(h, "displayName", 3, ""), B = O(h, "passkeyAvailable", 3, !1), V = O(h, "otherAccounts", 19, () => []), H = M(""), U = M(!1), W = M(!1), G = M(""), K = M(null), q = A(() => h.mode !== "secret-key" && B() && !!h.onUnlockWithPasskey), an = A(() => h.mode === "secret-key" ? I()("unlockDialog.description_secret_key") : h.mode === "passkey" ? I()(S(q) ? "unlockDialog.description_passkey_only" : "unlockDialog.description_passkey_only_unavailable") : S(q) ? I()("unlockDialog.description_passkey") : I()("unlockDialog.description_password")), on = A(() => {
		try {
			return et.npubEncode(h.pubkeyHex);
		} catch {
			return "";
		}
	});
	function J() {
		return !S(W) && (R(!1), N(H, ""), h.onClose(), !0);
	}
	i(() => R(), J, !0), P(() => R(), () => {
		N(H, ""), N(G, ""), N(U, !1);
	});
	let sn = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable",
		"invalid_secret"
	]), Y = /* @__PURE__ */ new Set([
		"passkey_cancelled",
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_unsupported"
	]);
	function X(e) {
		let { code: t, detail: n } = s(e);
		return it(cn(t), n);
	}
	function cn(e) {
		return e === "identity_mismatch" ? I()("unlockDialog.identity_mismatch") : Y.has(e) ? h.mode === "passkey" && (e === "passkey_failed" || e === "passkey_prf_unavailable") ? I()(`unlockDialog.${e}_secret_key`) : I()(`unlockDialog.${e}`) : sn.has(e) ? I()(`loginDialog.${e}`) : I()("loginDialog.secret_login_failed");
	}
	let Z = null;
	de(() => {
		R() ? S(q) && Z !== h.pubkeyHex && (Z = h.pubkeyHex, E(() => void Q({ automatic: !0 }))) : Z = null;
	});
	async function Q(e = {}) {
		if (!S(W) && h.onUnlockWithPasskey) {
			N(G, ""), N(W, !0);
			try {
				let t = await h.onUnlockWithPasskey();
				if (t) {
					if (e.automatic && s(t).code === "passkey_cancelled") return;
					N(G, X(t), !0);
					return;
				}
				N(H, ""), R(!1);
			} catch {
				N(G, I()("unlockDialog.passkey_failed"), !0);
			} finally {
				N(W, !1);
			}
		}
	}
	async function ln(e) {
		if (e.preventDefault(), S(W) || !S(K)) return;
		N(G, ""), S(K).setCustomValidity("");
		let t = S(H).trim();
		if (!t) S(K).setCustomValidity(I()(h.mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required")), S(K).reportValidity();
		else {
			if (h.mode !== "password") {
				if (!r(t)) {
					N(G, I()("loginDialog.invalid_secret"), !0);
					return;
				}
				if (n(t).hex !== h.pubkeyHex) {
					N(G, I()("unlockDialog.identity_mismatch"), !0);
					return;
				}
			}
			N(W, !0);
			try {
				let e = await h.onUnlock(h.mode === "password" ? S(H) : t);
				if (e) {
					N(G, X(e), !0);
					return;
				}
				N(H, ""), R(!1);
			} catch {
				N(G, I()("loginDialog.secret_login_failed"), !0);
			} finally {
				N(W, !1);
			}
		}
	}
	var un = { requestClose: function() {
		return !R() || J();
	} };
	{
		let e = A(() => I()("unlockDialog.title"));
		c(u, {
			onOpenChange: (e) => !e && J(),
			get title() {
				return S(e);
			},
			get description() {
				return S(an);
			},
			contentClass: "unlock-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return R();
			},
			set open(e) {
				R(e);
			},
			children: (e, n) => {
				var r = nn(), i = w(r);
				{
					let e = A(() => I()("unlockDialog.title"));
					tt(i, { get title() {
						return S(e);
					} });
				}
				var s = b(i, 2), c = D(s);
				let l;
				var u = D(c), f = D(u), ce = x(f, !0), T = b(f, 2), E = D(T);
				nt(E, {
					children: (e, t) => {
						var n = at();
						d(e, n);
					},
					$$slots: { default: !0 }
				});
				var O = b(E, 2), k = D(O), de = (e) => {
					var t = ot(), n = x(t, !0);
					C(() => {
						j(t, "title", z()), g(n, z());
					}), d(e, t);
				};
				_(k, (e) => {
					z() && e(de);
				});
				var M = b(k, 2), et = x(M, !0);
				m(O), m(T);
				var P = b(T, 2), it = (e) => {
					var n = ct(), r = w(n);
					t(r, {
						variant: "primary",
						shape: "square",
						get disabled() {
							return S(W);
						},
						className: "passkey-unlock-btn",
						onClick: () => Q(),
						children: (e, t) => {
							var n = st(), r = b(w(n));
							C((e) => g(r, ` ${e ?? ""}`), [() => I()("unlockDialog.unlock_with_passkey")]), d(e, n);
						},
						$$slots: { default: !0 }
					});
					var i = b(r, 2), a = x(i, !0);
					C((e) => g(a, e), [() => I()("unlockDialog.or")]), d(e, n);
				};
				_(P, (e) => {
					S(q) && e(it);
				});
				var F = b(P, 2), L = D(F), rn = (e) => {
					var t = lt();
					y(t), C(() => ie(t, S(on))), d(e, t);
				};
				_(L, (e) => {
					h.mode === "password" && e(rn);
				});
				var R = b(L, 2);
				y(R), j(R, "spellcheck", !1), oe(R, (e) => N(K, e), () => S(K));
				var B = b(R, 2), J = D(B);
				y(J);
				var sn = b(J);
				m(B);
				var Y = b(B, 2), X = (e) => {
					var t = ut(), n = x(t, !0);
					C(() => g(n, S(G))), d(e, t);
				};
				_(Y, (e) => {
					S(G) && e(X);
				});
				var cn = b(Y, 2);
				{
					let e = A(() => S(W) ? "loading" : "");
					t(cn, {
						variant: "primary",
						shape: "square",
						type: "submit",
						get disabled() {
							return S(W);
						},
						get className() {
							return `unlock-btn u-control ${S(e) ?? ""}`;
						},
						children: (e, t) => {
							var n = ue(), r = w(n), i = (e) => {
								o(e, { showLoader: !0 });
							}, a = (e) => {
								var t = v();
								C((e) => g(t, e), [() => I()("unlockDialog.unlock")]), d(e, t);
							};
							_(r, (e) => {
								S(W) ? e(i) : e(a, -1);
							}), d(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				m(F);
				var Z = b(F, 2), un = (e) => {
					var t = dt(), n = x(t, !0);
					C((e) => g(n, e), [() => I()("unlockDialog.forgot_password")]), d(e, t);
				};
				_(Z, (e) => {
					h.mode === "password" && e(un);
				});
				var $ = b(Z, 2);
				t($, {
					variant: "outline",
					shape: "square",
					className: "another-method-btn",
					get disabled() {
						return S(W);
					},
					get onClick() {
						return h.onUseAnotherMethod;
					},
					children: (e, t) => {
						p();
						var n = v();
						C((e) => g(n, e), [() => I()("unlockDialog.use_another_method")]), d(e, n);
					},
					$$slots: { default: !0 }
				}), m(u);
				var dn = b(u, 2), er = (e) => {
					var t = tn(), n = D(t), r = x(n, !0), i = b(n, 2);
					re(i, 21, V, (e) => e.pubkeyHex, (e, t) => {
						var n = en(), r = D(n), i = D(r);
						{
							let e = A(() => S(t).displayName || I()("profileDialog.profile_image_alt")), n = A(() => I()("profileDialog.profile_image_fallback"));
							a(i, {
								get pubkeyHex() {
									return S(t).pubkeyHex;
								},
								get displayName() {
									return S(t).displayName;
								},
								get src() {
									return S(t).picture;
								},
								get alt() {
									return S(e);
								},
								rootClassName: "other-account-avatar",
								imageClassName: "other-account-avatar-img",
								fallbackClassName: "other-account-avatar-placeholder",
								get fallbackAriaLabel() {
									return S(n);
								}
							});
						}
						var o = b(i, 2), s = D(o), c = D(s), l = x(c, !0), ne = b(c, 2), u = x(ne, !0);
						m(s);
						var f = b(s, 2), p = x(f, !0);
						m(o), m(r), m(n), C((e, t, n) => {
							r.disabled = S(W), g(l, e), g(u, t), g(p, n);
						}, [
							() => S(t).displayName || I()("profileDialog.anonymous"),
							() => ee(S(t).pubkeyHex),
							() => rt(S(t).type, { keyStorage: S(t).keyStorage }).map((e) => I()(e)).join(" · ")
						]), te("click", r, () => h.onSwitchAccount(S(t).pubkeyHex)), d(e, n);
					}), m(i), m(t), C((e) => g(r, e), [() => I()("unlockDialog.other_accounts")]), d(e, t);
				};
				_(dn, (e) => {
					V().length > 0 && h.onSwitchAccount && e(er);
				}), m(c), m(s), C((e, t, n, r) => {
					l = ne(c, 1, "unlock-columns svelte-5hgn1e", null, l, { "has-other-accounts": V().length > 0 && !!h.onSwitchAccount }), g(ce, S(an)), g(et, e), j(R, "type", S(U) ? "text" : "password"), j(R, "name", h.mode === "password" ? "password" : "secretKey"), j(R, "autocomplete", h.mode === "password" ? "current-password" : "off"), j(R, "placeholder", t), j(R, "aria-label", n), R.disabled = S(W), g(sn, ` ${r ?? ""}`);
				}, [
					() => ee(h.pubkeyHex),
					() => h.mode === "password" ? I()("loginDialog.password") : I()("unlockDialog.secret_key_label"),
					() => h.mode === "password" ? I()("loginDialog.password") : I()("unlockDialog.secret_key_label"),
					() => I()(h.mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key")
				]), ae("submit", F, ln), te("input", R, () => {
					N(G, ""), S(K)?.setCustomValidity("");
				}), se(R, () => S(H), (e) => N(H, e)), le(J, () => S(U), (e) => N(U, e)), d(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var $ = ce(un);
	return rn(), $;
}
h(["input", "click"]);
export { I as default };

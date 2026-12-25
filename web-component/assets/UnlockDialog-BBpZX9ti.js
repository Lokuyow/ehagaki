import { Hl as e, Mr as t, Tc as n, Va as r, Vl as i, Yc as a, _a as o, ra as s, ua as c, zt as l } from "./App-B3jIg9zH.js";
import { $ as ee, At as u, D as te, J as d, K as f, M as p, Mt as m, Nt as h, Q as g, R as ne, S as re, U as _, V as v, Z as ie, b as ae, et as oe, f as se, g as ce, gt as y, ht as b, it as x, kt as S, lt as C, mt as w, o as T, ot as E, pt as D, q as le, r as O, s as k, ut as ue, wt as A, x as j, xt as M, yt as N } from "./index-client-B10c4WQM.js";
import { a as de } from "./esm-BEXCbRCR.js";
import { t as et } from "./PanelPageHeader-BJugcFEO.js";
import { n as tt, t as P } from "./useOnDialogOpen.svelte-KsfYNaft.js";
import { n as nt, t as rt } from "./SecretField-BsD_Ii9K.js";
import { t as it } from "./accountLoginMethodLabel-B5l6WKpI.js";
var at = d("<span class=\"lock-icon svg-icon svelte-5hgn1e\"></span>"), ot = d("<span class=\"account-name svelte-5hgn1e\"> </span>"), st = d("<span class=\"passkey-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></span> ", 1), ct = d("<!> <div class=\"unlock-divider svelte-5hgn1e\" aria-hidden=\"true\"> </div>", 1), lt = d("<input class=\"visually-hidden-username svelte-5hgn1e\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), ut = d("<input class=\"unlock-input u-control svelte-5hgn1e\" id=\"unlockInput\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), dt = d("<div class=\"unlock-error svelte-5hgn1e\" aria-live=\"polite\" role=\"alert\"> </div>"), en = d("<p class=\"unlock-hint svelte-5hgn1e\"> </p>"), tn = d("<li><button type=\"button\" class=\"other-account-button svelte-5hgn1e\"><!> <span class=\"other-account-details svelte-5hgn1e\"><span class=\"other-account-name-row svelte-5hgn1e\"><span class=\"other-account-name svelte-5hgn1e\"> </span> <span class=\"other-account-npub svelte-5hgn1e\"> </span></span> <span class=\"other-account-method svelte-5hgn1e\"> </span></span></button></li>"), nn = d("<section class=\"other-accounts svelte-5hgn1e\" aria-labelledby=\"unlock-other-accounts-label\"><h3 id=\"unlock-other-accounts-label\" class=\"other-accounts-label svelte-5hgn1e\"> </h3> <ul class=\"other-account-list svelte-5hgn1e\"></ul></section>"), rn = d("<!> <div class=\"unlock-page svelte-5hgn1e\"><div><div class=\"unlock-content svelte-5hgn1e\"><p class=\"unlock-description svelte-5hgn1e\"> </p> <div class=\"account-card svelte-5hgn1e\"><!> <div class=\"account-label svelte-5hgn1e\"><!> <span class=\"account-npub svelte-5hgn1e\"> </span></div></div> <!> <form novalidate=\"\" class=\"svelte-5hgn1e\"><!> <!> <!> <!></form> <!> <!></div> <!></div></div>", 1), F = {
	hash: "svelte-5hgn1e",
	code: "\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.unlock-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.unlock-page.svelte-5hgn1e {container-type:inline-size;width:100%;padding:16px;}.unlock-columns.svelte-5hgn1e {display:flex;flex-direction:column;gap:20px;min-width:0;}\n\n    /* パネルが広く、他のアカウントがあるときは、解除の操作と他のアカウントを左右に並べる */\n    @container (min-width: 640px) {.unlock-columns.has-other-accounts.svelte-5hgn1e {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:20px 32px;}\n\n        /* 横に並ぶときは区切り線を使わない */.unlock-columns.has-other-accounts.svelte-5hgn1e .other-accounts:where(.svelte-5hgn1e) {padding-top:0;border-top:none;}\n    }.unlock-content.svelte-5hgn1e {display:flex;flex-direction:column;gap:12px;\n        /* Fill the dialog instead of growing to a long account name. */align-self:stretch;min-width:0;}.account-card.svelte-5hgn1e {display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.lock-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.account-label.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;}.account-name.svelte-5hgn1e {max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem;font-weight:600;}.account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.85rem;color:var(--text-light);}.unlock-description.svelte-5hgn1e,\n    .unlock-hint.svelte-5hgn1e {margin:0;overflow-wrap:anywhere;}.unlock-description.svelte-5hgn1e {color:var(--text-light);font-size:0.9rem;}.unlock-hint.svelte-5hgn1e {color:var(--text-light);font-size:0.85rem;}form.svelte-5hgn1e {display:flex;flex-direction:column;gap:10px;}.visually-hidden-username.svelte-5hgn1e {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.unlock-input.svelte-5hgn1e {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.unlock-error.svelte-5hgn1e {padding:8px 10px;border-radius:var(--radius);background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));overflow-wrap:anywhere;}.passkey-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;flex:0 0 24px;}.unlock-divider.svelte-5hgn1e {display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:0.85rem;}.unlock-divider.svelte-5hgn1e::before,\n    .unlock-divider.svelte-5hgn1e::after {content:\"\";flex:1;border-top:1px solid var(--border-hr);}.other-accounts.svelte-5hgn1e {display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--border-hr);}.other-accounts-label.svelte-5hgn1e {margin:0;color:var(--text-light);font-size:0.85rem;font-weight:600;}.other-account-list.svelte-5hgn1e {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.other-account-button.svelte-5hgn1e {display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:56px;padding:8px 12px;border:1px solid var(--border-hr);background-color:var(--dialog-bg2);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:border-color 0.15s,\n            background-color 0.15s;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n        }&:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}&:disabled {cursor:default;opacity:0.6;}}.other-account-avatar {width:38px;height:38px;border-radius:var(--radius);overflow:hidden;flex-shrink:0;}.other-account-avatar-img,\n    .other-account-avatar-placeholder {width:100%;height:100%;object-fit:cover;}.other-account-details.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;}.other-account-name-row.svelte-5hgn1e {display:flex;align-items:baseline;gap:6px;min-width:0;}.other-account-name.svelte-5hgn1e {font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.other-account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.7rem;color:var(--text-light);white-space:nowrap;flex-shrink:0;}.other-account-method.svelte-5hgn1e {font-size:0.75rem;color:var(--text-light);overflow-wrap:anywhere;}.unlock-dialog .passkey-unlock-btn {gap:8px;}.unlock-dialog .passkey-unlock-btn,\n    .unlock-dialog .unlock-btn,\n    .unlock-dialog .another-method-btn {width:100%;min-height:50px;justify-content:center;}"
};
function I(d, g) {
	u(g, !0), p(d, F);
	let I = () => k(a, "$_", L), [L, R] = T(), z = O(g, "show", 15, !1), B = O(g, "displayName", 3, ""), V = O(g, "passkeyAvailable", 3, !1), H = O(g, "otherAccounts", 19, () => []), U = M(""), W = M(!1), G = M(!1), K = M(""), q = M(null), J = A(() => g.mode !== "secret-key" && V() && !!g.onUnlockWithPasskey), an = A(() => g.mode === "secret-key" ? I()("unlockDialog.description_secret_key") : g.mode === "passkey" ? I()(x(J) ? "unlockDialog.description_passkey_only" : "unlockDialog.description_passkey_only_unavailable") : x(J) ? I()("unlockDialog.description_passkey") : I()("unlockDialog.description_password")), on = A(() => I()(g.mode === "password" ? "loginDialog.password" : "unlockDialog.secret_key_label")), sn = A(() => {
		try {
			return de.npubEncode(g.pubkeyHex);
		} catch {
			return "";
		}
	});
	function Y() {
		return !x(G) && (z(!1), N(U, ""), g.onClose(), !0);
	}
	c(() => z(), Y, !0), P(() => z(), () => {
		N(U, ""), N(K, ""), N(W, !1);
	});
	let cn = /* @__PURE__ */ new Set([
		"wrong_password",
		"invalid_ncryptsec",
		"ncryptsec_cost_too_high",
		"nip49_failed",
		"nip49_unavailable",
		"invalid_secret"
	]), X = /* @__PURE__ */ new Set([
		"passkey_cancelled",
		"passkey_prf_unavailable",
		"passkey_failed",
		"passkey_unsupported"
	]);
	function Z(e) {
		let { code: t, detail: n } = s(e);
		return nt(ln(t), n);
	}
	function ln(e) {
		return e === "identity_mismatch" ? I()("unlockDialog.identity_mismatch") : X.has(e) ? g.mode === "passkey" && (e === "passkey_failed" || e === "passkey_prf_unavailable") ? I()(`unlockDialog.${e}_secret_key`) : I()(`unlockDialog.${e}`) : cn.has(e) ? I()(`loginDialog.${e}`) : I()("loginDialog.secret_login_failed");
	}
	let Q = null;
	ue(() => {
		z() ? x(J) && Q !== g.pubkeyHex && (Q = g.pubkeyHex, E(() => void un({ automatic: !0 }))) : Q = null;
	});
	async function un(e = {}) {
		if (!x(G) && g.onUnlockWithPasskey) {
			N(K, ""), N(G, !0);
			try {
				let t = await g.onUnlockWithPasskey();
				if (t) {
					if (e.automatic && s(t).code === "passkey_cancelled") return;
					N(K, Z(t), !0);
					return;
				}
				N(U, ""), z(!1);
			} catch {
				N(K, I()("unlockDialog.passkey_failed"), !0);
			} finally {
				N(G, !1);
			}
		}
	}
	async function dn(t) {
		if (t.preventDefault(), x(G) || !x(q)) return;
		N(K, ""), x(q).setCustomValidity("");
		let n = x(U).trim();
		if (!n) x(q).setCustomValidity(I()(g.mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required")), x(q).reportValidity();
		else {
			if (g.mode !== "password") {
				if (!e(n)) {
					N(K, I()("loginDialog.invalid_secret"), !0);
					return;
				}
				if (i(n).hex !== g.pubkeyHex) {
					N(K, I()("unlockDialog.identity_mismatch"), !0);
					return;
				}
			}
			N(G, !0);
			try {
				let e = await g.onUnlock(g.mode === "password" ? x(U) : n);
				if (e) {
					N(K, Z(e), !0);
					return;
				}
				N(U, ""), z(!1);
			} catch {
				N(K, I()("loginDialog.secret_login_failed"), !0);
			} finally {
				N(G, !1);
			}
		}
	}
	var $ = { requestClose: function() {
		return !z() || Y();
	} };
	{
		let e = A(() => I()("unlockDialog.title"));
		l(d, {
			onOpenChange: (e) => !e && Y(),
			get title() {
				return x(e);
			},
			get description() {
				return x(an);
			},
			contentClass: "unlock-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return z();
			},
			set open(e) {
				z(e);
			},
			children: (e, i) => {
				var a = rn(), s = w(a);
				{
					let e = A(() => I()("unlockDialog.title"));
					et(s, { get title() {
						return x(e);
					} });
				}
				var c = y(s, 2), l = D(c);
				let u;
				var d = D(l), p = D(d), S = b(p, !0), T = y(p, 2), E = D(T);
				tt(E, {
					children: (e, t) => {
						var n = at();
						f(e, n);
					},
					$$slots: { default: !0 }
				});
				var O = y(E, 2), k = D(O), ue = (e) => {
					var t = ot(), n = b(t, !0);
					C(() => {
						j(t, "title", B()), _(n, B());
					}), f(e, t);
				};
				v(k, (e) => {
					B() && e(ue);
				});
				var M = y(k, 2), de = b(M, !0);
				h(O), h(T);
				var P = y(T, 2), nt = (e) => {
					var t = ct(), n = w(t);
					r(n, {
						variant: "primary",
						shape: "square",
						get disabled() {
							return x(G);
						},
						className: "passkey-unlock-btn",
						onClick: () => un(),
						children: (e, t) => {
							var n = st(), r = y(w(n));
							C((e) => _(r, ` ${e ?? ""}`), [() => I()("unlockDialog.unlock_with_passkey")]), f(e, n);
						},
						$$slots: { default: !0 }
					});
					var i = y(n, 2), a = b(i, !0);
					C((e) => _(a, e), [() => I()("unlockDialog.or")]), f(e, t);
				};
				v(P, (e) => {
					x(J) && e(nt);
				});
				var F = y(P, 2), L = D(F), R = (e) => {
					var t = lt();
					ae(t), C(() => re(t, x(sn))), f(e, t);
				};
				v(L, (e) => {
					g.mode === "password" && e(R);
				});
				var z = y(L, 2);
				{
					let e = A(() => I()(g.mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key"));
					rt(z, {
						get showLabel() {
							return x(e);
						},
						get shown() {
							return x(W);
						},
						set shown(e) {
							N(W, e, !0);
						},
						children: (e, t) => {
							var n = ut();
							ae(n), j(n, "spellcheck", !1), se(n, (e) => N(q, e), () => x(q)), C(() => {
								j(n, "type", x(W) ? "text" : "password"), j(n, "name", g.mode === "password" ? "password" : "secretKey"), j(n, "autocomplete", g.mode === "password" ? "current-password" : "off"), j(n, "placeholder", x(on)), j(n, "aria-label", x(on)), n.disabled = x(G);
							}), ee("input", n, () => {
								N(K, ""), x(q)?.setCustomValidity("");
							}), ce(n, () => x(U), (e) => N(U, e)), f(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				var V = y(z, 2), Y = (e) => {
					var t = dt(), n = b(t, !0);
					C(() => _(n, x(K))), f(e, t);
				};
				v(V, (e) => {
					x(K) && e(Y);
				});
				var cn = y(V, 2);
				{
					let e = A(() => x(G) ? "loading" : "");
					r(cn, {
						variant: "primary",
						shape: "square",
						type: "submit",
						get disabled() {
							return x(G);
						},
						get className() {
							return `unlock-btn u-control ${x(e) ?? ""}`;
						},
						children: (e, t) => {
							var n = le(), r = w(n), i = (e) => {
								o(e, { showLoader: !0 });
							}, a = (e) => {
								var t = ie();
								C((e) => _(t, e), [() => I()("unlockDialog.unlock")]), f(e, t);
							};
							v(r, (e) => {
								x(G) ? e(i) : e(a, -1);
							}), f(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				h(F);
				var X = y(F, 2), Z = (e) => {
					var t = en(), n = b(t, !0);
					C((e) => _(n, e), [() => I()("unlockDialog.forgot_password")]), f(e, t);
				};
				v(X, (e) => {
					g.mode === "password" && e(Z);
				});
				var ln = y(X, 2);
				r(ln, {
					variant: "outline",
					shape: "square",
					className: "another-method-btn",
					get disabled() {
						return x(G);
					},
					get onClick() {
						return g.onUseAnotherMethod;
					},
					children: (e, t) => {
						m();
						var n = ie();
						C((e) => _(n, e), [() => I()("unlockDialog.use_another_method")]), f(e, n);
					},
					$$slots: { default: !0 }
				}), h(d);
				var Q = y(d, 2), $ = (e) => {
					var r = nn(), i = D(r), a = b(i, !0), o = y(i, 2);
					ne(o, 21, H, (e) => e.pubkeyHex, (e, r) => {
						var i = tn(), a = D(i), o = D(a);
						{
							let e = A(() => x(r).displayName || I()("profileDialog.profile_image_alt")), n = A(() => I()("profileDialog.profile_image_fallback"));
							t(o, {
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
						var s = y(o, 2), c = D(s), l = D(c), u = b(l, !0), te = y(l, 2), d = b(te, !0);
						h(c);
						var p = y(c, 2), m = b(p, !0);
						h(s), h(a), h(i), C((e, t, n) => {
							a.disabled = x(G), _(u, e), _(d, t), _(m, n);
						}, [
							() => x(r).displayName || I()("profileDialog.anonymous"),
							() => n(x(r).pubkeyHex),
							() => it(x(r).type, { keyStorage: x(r).keyStorage }).map((e) => I()(e)).join(" · ")
						]), ee("click", a, () => g.onSwitchAccount(x(r).pubkeyHex)), f(e, i);
					}), h(o), h(r), C((e) => _(a, e), [() => I()("unlockDialog.other_accounts")]), f(e, r);
				};
				v(Q, (e) => {
					H().length > 0 && g.onSwitchAccount && e($);
				}), h(l), h(c), C((e) => {
					u = te(l, 1, "unlock-columns svelte-5hgn1e", null, u, { "has-other-accounts": H().length > 0 && !!g.onSwitchAccount }), _(S, x(an)), _(de, e);
				}, [() => n(g.pubkeyHex)]), oe("submit", F, dn), f(e, a);
			},
			$$slots: { default: !0 }
		});
	}
	var er = S($);
	return R(), er;
}
g(["input", "click"]);
export { I as default };

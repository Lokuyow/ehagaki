import { Ac as te, Ja as y, Ql as I, Ut as r, Zl as i, _a as a, tl as T, ua as k, wa as c, zr as ee } from "./App-BWe8HNPG.js";
import { $ as e, C, Et as u, H, Ht as f, J as ne, M, Ot as m, Pt as h, Q, R as re, Rt as _, Vt as ie, W, Y as t, _t as b, at as p, b as ae, bt as S, et as l, f as oe, g as se, k as ce, mt as w, o, pt as E, q, r as O, s, st as A, tt, vt as j, w as ue, x, xt as N, zt as de } from "./index-client-w1jwvPgF.js";
import { a as et } from "./esm-3UplZROY.js";
import { t as le } from "./PanelPageHeader-BSekw4i8.js";
import { n as nt, t as rt } from "./useOnDialogOpen.svelte-CwjL9Oc3.js";
import { n as P, t as it } from "./SecretField-CX3UNIde.js";
import { t as at } from "./accountLoginMethodLabel-B5l6WKpI.js";
var ot = t("<span class=\"lock-icon svg-icon svelte-5hgn1e\"></span>"), st = t("<span class=\"account-name svelte-5hgn1e\"> </span>"), ct = t("<span class=\"passkey-icon svg-icon svelte-5hgn1e\" aria-hidden=\"true\"></span> ", 1), lt = t("<!> <div class=\"unlock-divider svelte-5hgn1e\" aria-hidden=\"true\"> </div>", 1), ut = t("<input class=\"visually-hidden-username svelte-5hgn1e\" type=\"text\" name=\"username\" autocomplete=\"username\" readonly=\"\" tabindex=\"-1\" aria-hidden=\"true\"/>"), dt = t("<input class=\"unlock-input u-control svelte-5hgn1e\" id=\"unlockInput\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), en = t("<div class=\"unlock-error svelte-5hgn1e\" aria-live=\"polite\" role=\"alert\"> </div>"), tn = t("<p class=\"unlock-hint svelte-5hgn1e\"> </p>"), nn = t("<li><button type=\"button\" class=\"other-account-button svelte-5hgn1e\"><!> <span class=\"other-account-details svelte-5hgn1e\"><span class=\"other-account-name-row svelte-5hgn1e\"><span class=\"other-account-name svelte-5hgn1e\"> </span> <span class=\"other-account-npub svelte-5hgn1e\"> </span></span> <span class=\"other-account-method svelte-5hgn1e\"> </span></span></button></li>"), rn = t("<section class=\"other-accounts svelte-5hgn1e\" aria-labelledby=\"unlock-other-accounts-label\"><h3 id=\"unlock-other-accounts-label\" class=\"other-accounts-label svelte-5hgn1e\"> </h3> <ul class=\"other-account-list svelte-5hgn1e\"></ul></section>"), an = t("<!> <div class=\"unlock-page svelte-5hgn1e\"><div><div class=\"unlock-content svelte-5hgn1e\"><p class=\"unlock-description svelte-5hgn1e\"> </p> <div class=\"account-card svelte-5hgn1e\"><!> <div class=\"account-label svelte-5hgn1e\"><!> <span class=\"account-npub svelte-5hgn1e\"> </span></div></div> <!> <form novalidate=\"\" class=\"svelte-5hgn1e\"><!> <!> <!> <!></form> <!> <!></div> <!></div></div>", 1), F = {
	hash: "svelte-5hgn1e",
	code: "\n    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */.unlock-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.unlock-page.svelte-5hgn1e {container-type:inline-size;width:100%;padding:16px;}.unlock-columns.svelte-5hgn1e {display:flex;flex-direction:column;gap:20px;min-width:0;}\n\n    /* パネルが広く、他のアカウントがあるときは、解除の操作と他のアカウントを左右に並べる */\n    @container (min-width: 640px) {.unlock-columns.has-other-accounts.svelte-5hgn1e {display:grid;grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);align-items:start;gap:20px 32px;}\n\n        /* 横に並ぶときは区切り線を使わない */.unlock-columns.has-other-accounts.svelte-5hgn1e .other-accounts:where(.svelte-5hgn1e) {padding-top:0;border-top:none;}\n    }.unlock-content.svelte-5hgn1e {display:flex;flex-direction:column;gap:12px;\n        /* Fill the dialog instead of growing to a long account name. */align-self:stretch;min-width:0;}.account-card.svelte-5hgn1e {display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.lock-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.account-label.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;flex:1;min-width:0;}.account-name.svelte-5hgn1e {max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem;font-weight:600;}.account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.85rem;color:var(--text-light);}.unlock-description.svelte-5hgn1e,\n    .unlock-hint.svelte-5hgn1e {margin:0;overflow-wrap:anywhere;}.unlock-description.svelte-5hgn1e {color:var(--text-light);font-size:0.9rem;}.unlock-hint.svelte-5hgn1e {color:var(--text-light);font-size:0.85rem;}form.svelte-5hgn1e {display:flex;flex-direction:column;gap:10px;}.visually-hidden-username.svelte-5hgn1e {position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;}.unlock-input.svelte-5hgn1e {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.unlock-error.svelte-5hgn1e {padding:8px 10px;border-radius:var(--radius);background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));overflow-wrap:anywhere;}.passkey-icon.svelte-5hgn1e {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;flex:0 0 24px;}.unlock-divider.svelte-5hgn1e {display:flex;align-items:center;gap:8px;color:var(--text-light);font-size:0.85rem;}.unlock-divider.svelte-5hgn1e::before,\n    .unlock-divider.svelte-5hgn1e::after {content:\"\";flex:1;border-top:1px solid var(--border-hr);}.other-accounts.svelte-5hgn1e {display:flex;flex-direction:column;gap:8px;padding-top:12px;border-top:1px solid var(--border-hr);}.other-accounts-label.svelte-5hgn1e {margin:0;color:var(--text-light);font-size:0.85rem;font-weight:600;}.other-account-list.svelte-5hgn1e {display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none;}.other-account-button.svelte-5hgn1e {display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:56px;padding:8px 12px;border:1px solid var(--border-hr);background-color:var(--dialog-bg2);color:inherit;font:inherit;text-align:start;cursor:pointer;transition:border-color 0.15s,\n            background-color 0.15s;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n        }&:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}&:disabled {cursor:default;opacity:0.6;}}.other-account-avatar {width:38px;height:38px;border-radius:var(--radius);overflow:hidden;flex-shrink:0;}.other-account-avatar-img,\n    .other-account-avatar-placeholder {width:100%;height:100%;object-fit:cover;}.other-account-details.svelte-5hgn1e {display:flex;flex-direction:column;gap:2px;min-width:0;flex:1;}.other-account-name-row.svelte-5hgn1e {display:flex;align-items:baseline;gap:6px;min-width:0;}.other-account-name.svelte-5hgn1e {font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.other-account-npub.svelte-5hgn1e {font-family:monospace;font-size:0.7rem;color:var(--text-light);white-space:nowrap;flex-shrink:0;}.other-account-method.svelte-5hgn1e {font-size:0.75rem;color:var(--text-light);overflow-wrap:anywhere;}.unlock-dialog .passkey-unlock-btn {gap:8px;}.unlock-dialog .passkey-unlock-btn,\n    .unlock-dialog .unlock-btn,\n    .unlock-dialog .another-method-btn {width:100%;min-height:50px;justify-content:center;}"
};
function n(e, t) {
	de(t, !0), M(e, F);
	let n = () => s(T, "$_", L), [L, R] = o(), z = O(t, "show", 15, !1), B = O(t, "displayName", 3, ""), V = O(t, "passkeyAvailable", 3, !1), d = O(t, "otherAccounts", 19, () => []), U = m(""), v = m(!1), G = m(!1), K = m(""), D = m(null), J = h(() => t.mode !== "secret-key" && V() && !!t.onUnlockWithPasskey), on = h(() => t.mode === "secret-key" ? n()("unlockDialog.description_secret_key") : t.mode === "passkey" ? n()(p(J) ? "unlockDialog.description_passkey_only" : "unlockDialog.description_passkey_only_unavailable") : p(J) ? n()("unlockDialog.description_passkey") : n()("unlockDialog.description_password")), sn = h(() => n()(t.mode === "password" ? "loginDialog.password" : "unlockDialog.secret_key_label")), cn = h(() => {
		try {
			return et.npubEncode(t.pubkeyHex);
		} catch {
			return "";
		}
	});
	function Y() {
		return !p(G) && (z(!1), u(U, ""), t.onClose(), !0);
	}
	a(() => z(), Y, !0), rt(() => z(), () => {
		u(U, ""), u(K, ""), u(v, !1);
	});
	let ln = /* @__PURE__ */ new Set([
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
		var r;
		let { code: i, detail: a } = k(e);
		return P((r = i) === "identity_mismatch" ? n()("unlockDialog.identity_mismatch") : X.has(r) ? t.mode === "passkey" && (r === "passkey_failed" || r === "passkey_prf_unavailable") ? n()(`unlockDialog.${r}_secret_key`) : n()(`unlockDialog.${r}`) : ln.has(r) ? n()(`loginDialog.${r}`) : n()("loginDialog.secret_login_failed"), a);
	}
	let g = null;
	w(() => {
		z() ? p(J) && g !== t.pubkeyHex && (g = t.pubkeyHex, A(() => void un({ automatic: !0 }))) : g = null;
	});
	async function un(e = {}) {
		if (!p(G) && t.onUnlockWithPasskey) {
			u(K, ""), u(G, !0);
			try {
				let n = await t.onUnlockWithPasskey();
				if (n) {
					if (e.automatic && k(n).code === "passkey_cancelled") return;
					u(K, Z(n), !0);
					return;
				}
				u(U, ""), z(!1);
			} catch {
				u(K, n()("unlockDialog.passkey_failed"), !0);
			} finally {
				u(G, !1);
			}
		}
	}
	async function dn(e) {
		if (e.preventDefault(), p(G) || !p(D)) return;
		u(K, ""), p(D).setCustomValidity("");
		let r = p(U).trim();
		if (!r) p(D).setCustomValidity(n()(t.mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required")), p(D).reportValidity();
		else {
			if (t.mode !== "password") {
				if (!I(r)) {
					u(K, n()("loginDialog.invalid_secret"), !0);
					return;
				}
				if (i(r).hex !== t.pubkeyHex) {
					u(K, n()("unlockDialog.identity_mismatch"), !0);
					return;
				}
			}
			u(G, !0);
			try {
				let e = await t.onUnlock(t.mode === "password" ? p(U) : r);
				if (e) {
					u(K, Z(e), !0);
					return;
				}
				u(U, ""), z(!1);
			} catch {
				u(K, n()("loginDialog.secret_login_failed"), !0);
			} finally {
				u(G, !1);
			}
		}
	}
	var er = { requestClose: function() {
		return !z() || Y();
	} };
	{
		let i = h(() => n()("unlockDialog.title"));
		r(e, {
			onOpenChange: (e) => !e && Y(),
			get title() {
				return p(i);
			},
			get description() {
				return p(on);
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
			children: (e, r) => {
				var i = an(), a = j(i);
				{
					let e = h(() => n()("unlockDialog.title"));
					le(a, { get title() {
						return p(e);
					} });
				}
				var T = N(a, 2), k = b(T);
				let M;
				var m = b(k), _ = b(m), w = S(_, !0), o = N(_, 2), O = b(o);
				nt(O, {
					children: (e, t) => {
						var n = ot();
						q(e, n);
					},
					$$slots: { default: !0 }
				});
				var s = N(O, 2), A = b(s), de = (e) => {
					var t = st(), n = S(t, !0);
					E(() => {
						x(t, "title", B()), W(n, B());
					}), q(e, t);
				};
				H(A, (e) => {
					B() && e(de);
				});
				var et = N(A, 2), rt = S(et, !0);
				f(s), f(o);
				var P = N(o, 2), F = (e) => {
					var t = lt(), r = j(t);
					y(r, {
						variant: "primary",
						shape: "square",
						get disabled() {
							return p(G);
						},
						className: "passkey-unlock-btn",
						onClick: () => un(),
						children: (e, t) => {
							var r = ct(), i = N(j(r));
							E((e) => W(i, ` ${e ?? ""}`), [() => n()("unlockDialog.unlock_with_passkey")]), q(e, r);
						},
						$$slots: { default: !0 }
					});
					var i = N(r, 2), a = S(i, !0);
					E((e) => W(a, e), [() => n()("unlockDialog.or")]), q(e, t);
				};
				H(P, (e) => {
					p(J) && e(F);
				});
				var I = N(P, 2), L = b(I), R = (e) => {
					var t = ut();
					ae(t), E(() => ue(t, p(cn))), q(e, t);
				};
				H(L, (e) => {
					t.mode === "password" && e(R);
				});
				var z = N(L, 2);
				{
					let e = h(() => n()(t.mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key"));
					it(z, {
						get showLabel() {
							return p(e);
						},
						get shown() {
							return p(v);
						},
						set shown(e) {
							u(v, e, !0);
						},
						children: (e, n) => {
							var r = dt();
							ae(r), x(r, "spellcheck", !1), oe(r, (e) => u(D, e), () => p(D)), E(() => {
								x(r, "type", p(v) ? "text" : "password"), x(r, "name", t.mode === "password" ? "password" : "secretKey"), x(r, "autocomplete", t.mode === "password" ? "current-password" : "off"), x(r, "placeholder", p(sn)), x(r, "aria-label", p(sn)), C(r, "disabled", p(G));
							}), l("input", r, () => {
								u(K, ""), p(D)?.setCustomValidity("");
							}), se(r, () => p(U), (e) => u(U, e)), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				var V = N(z, 2), Y = (e) => {
					var t = en(), n = S(t, !0);
					E(() => W(n, p(K))), q(e, t);
				};
				H(V, (e) => {
					p(K) && e(Y);
				});
				var ln = N(V, 2);
				{
					let e = h(() => p(G) ? "loading" : "");
					y(ln, {
						variant: "primary",
						shape: "square",
						type: "submit",
						get disabled() {
							return p(G);
						},
						get className() {
							return `unlock-btn u-control ${p(e) ?? ""}`;
						},
						children: (e, t) => {
							var r = ne(), i = j(r), a = (e) => {
								c(e, { showLoader: !0 });
							}, T = (e) => {
								var t = Q();
								E((e) => W(t, e), [() => n()("unlockDialog.unlock")]), q(e, t);
							};
							H(i, (e) => {
								p(G) ? e(a) : e(T, -1);
							}), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				f(I);
				var X = N(I, 2), Z = (e) => {
					var t = tn(), r = S(t, !0);
					E((e) => W(r, e), [() => n()("unlockDialog.forgot_password")]), q(e, t);
				};
				H(X, (e) => {
					t.mode === "password" && e(Z);
				});
				var g = N(X, 2);
				y(g, {
					variant: "outline",
					shape: "square",
					className: "another-method-btn",
					get disabled() {
						return p(G);
					},
					get onClick() {
						return t.onUseAnotherMethod;
					},
					children: (e, t) => {
						ie();
						var r = Q();
						E((e) => W(r, e), [() => n()("unlockDialog.use_another_method")]), q(e, r);
					},
					$$slots: { default: !0 }
				}), f(m);
				var er = N(m, 2), $ = (e) => {
					var r = rn(), i = b(r), a = S(i, !0), T = N(i, 2);
					re(T, 21, d, (e) => e.pubkeyHex, (e, r) => {
						var i = nn(), a = b(i), T = b(a);
						{
							let e = h(() => p(r).displayName || n()("profileDialog.profile_image_alt")), t = h(() => n()("profileDialog.profile_image_fallback"));
							ee(T, {
								get pubkeyHex() {
									return p(r).pubkeyHex;
								},
								get displayName() {
									return p(r).displayName;
								},
								get src() {
									return p(r).picture;
								},
								get alt() {
									return p(e);
								},
								rootClassName: "other-account-avatar",
								imageClassName: "other-account-avatar-img",
								fallbackClassName: "other-account-avatar-placeholder",
								get fallbackAriaLabel() {
									return p(t);
								}
							});
						}
						var k = N(T, 2), c = b(k), u = b(c), H = S(u, !0), ne = N(u, 2), M = S(ne, !0);
						f(c);
						var m = N(c, 2), Q = S(m, !0);
						f(k), f(a), f(i), E((e, t, n) => {
							C(a, "disabled", p(G)), W(H, e), W(M, t), W(Q, n);
						}, [
							() => p(r).displayName || n()("profileDialog.anonymous"),
							() => te(p(r).pubkeyHex),
							() => at(p(r).type, { keyStorage: p(r).keyStorage }).map((e) => n()(e)).join(" · ")
						]), l("click", a, () => t.onSwitchAccount(p(r).pubkeyHex)), q(e, i);
					}), f(T), f(r), E((e) => W(a, e), [() => n()("unlockDialog.other_accounts")]), q(e, r);
				};
				H(er, (e) => {
					d().length > 0 && t.onSwitchAccount && e($);
				}), f(k), f(T), E((e) => {
					M = ce(k, 1, "unlock-columns svelte-5hgn1e", null, M, { "has-other-accounts": d().length > 0 && !!t.onSwitchAccount }), W(w, p(on)), W(rt, e);
				}, [() => te(t.pubkeyHex)]), tt("submit", I, dn), q(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	var $ = _(er);
	return R(), $;
}
e(["input", "click"]);
export { n as default };

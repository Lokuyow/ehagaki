import { Gc as e, La as t, ca as n, dn as r, eo as i, zt as a } from "./App-UDTR5mux.js";
import { $ as o, At as s, D as c, E as l, F as u, J as d, K as f, M as p, Mt as m, Nt as h, Q as g, R as _, U as v, V as y, Z as b, a as x, at as S, et as C, f as ee, ft as w, gt as T, ht as E, it as D, kt as O, lt as k, mt as A, o as j, pt as M, q as N, r as P, s as F, wt as I, x as L, xt as R, yt as z } from "./index-client-B10c4WQM.js";
var te = d("<button type=\"button\"></button>"), ne = d("<li class=\"item svelte-10qljse\"><span class=\"item-tile svelte-10qljse\" aria-hidden=\"true\"><span></span></span> <span class=\"item-text svelte-10qljse\"><span class=\"item-title svelte-10qljse\"> </span> <span class=\"item-description svelte-10qljse\"> </span></span></li>"), B = d("<p class=\"lead svelte-10qljse\"> </p> <ul class=\"item-list svelte-10qljse\"></ul>", 1), V = d("<li class=\"feature svelte-10qljse\"><span class=\"item-tile svelte-10qljse\" aria-hidden=\"true\"><span></span></span> <span class=\"item-text svelte-10qljse\"><span class=\"item-title svelte-10qljse\"> </span> <span class=\"item-description svelte-10qljse\"> </span></span></li>"), H = d("<ul class=\"feature-grid svelte-10qljse\"></ul>"), U = d("<li class=\"item svelte-10qljse\"><span class=\"step-number svelte-10qljse\" aria-hidden=\"true\"> </span> <span class=\"item-text svelte-10qljse\"><span class=\"item-title svelte-10qljse\"> </span> <span class=\"item-description svelte-10qljse\"> </span></span></li>"), re = d("<span class=\"svg-icon login-icon svelte-10qljse\" aria-hidden=\"true\"></span> <span> </span>", 1), ie = d("<ol class=\"item-list start-list svelte-10qljse\"></ol> <p class=\"safety-note svelte-10qljse\"><span class=\"svg-icon safety-icon svelte-10qljse\" aria-hidden=\"true\"></span> <span> </span></p> <!>", 1), ae = d("<div class=\"welcome-content svelte-10qljse\"><div class=\"title-section svelte-10qljse\"><img alt=\"\" class=\"site-icon svelte-10qljse\"/> <h2 class=\"svelte-10qljse\"> </h2></div> <nav class=\"step-indicator svelte-10qljse\"></nav> <section class=\"step-panel svelte-10qljse\" aria-live=\"polite\" aria-labelledby=\"welcome-step-title\"><h3 id=\"welcome-step-title\" class=\"step-title svelte-10qljse\" tabindex=\"-1\"> </h3> <!></section> <div class=\"step-nav svelte-10qljse\"><!> <span class=\"step-count svelte-10qljse\" aria-hidden=\"true\"> </span> <!></div></div>"), oe = {
	hash: "svelte-10qljse",
	code: ".welcome-content.svelte-10qljse {display:flex;flex-direction:column;gap:14px;min-width:0;}.title-section.svelte-10qljse {display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 4px;}.site-icon.svelte-10qljse {width:38px;height:38px;\n        animation: svelte-10qljse-welcome-stamp-enter 240ms var(--ease-spring);}\n\n    /* 見出しの切手を、はがきに貼るように置く */\n    @keyframes svelte-10qljse-welcome-stamp-enter {\n        from {\n            transform: scale(1.5) rotate(-16deg);\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.site-icon.svelte-10qljse {\n            animation: none;}\n    }h2.svelte-10qljse {color:var(--text-light);margin:0;overflow-wrap:anywhere;}.step-indicator.svelte-10qljse {display:flex;justify-content:center;gap:4px;}.step-dot.svelte-10qljse {\n        /* タップしやすい大きさを確保し、見た目の点は疑似要素で描く */display:grid;place-items:center;width:32px;height:24px;padding:0;border:none;background:transparent;cursor:pointer;}.step-dot.svelte-10qljse::before {content:\"\";width:8px;height:8px;background:color-mix(in srgb, var(--text) 30%, transparent);transition:width 0.2s ease,\n            background-color 0.2s ease;}.step-dot.active.svelte-10qljse::before {width:22px;background:var(--theme);}.step-dot.svelte-10qljse:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.step-panel.svelte-10qljse {display:flex;flex-direction:column;gap:12px;min-width:0;}.step-panel.svelte-10qljse > * {\n        animation: svelte-10qljse-welcome-step-enter var(--motion-enter) var(--ease-enter);}\n\n    @keyframes svelte-10qljse-welcome-step-enter {\n        from {\n            transform: translateX(var(--welcome-step-from, 0));\n        }\n    }.step-title.svelte-10qljse {margin:0;font-size:1.125rem;text-align:center;color:var(--text);}.step-title.svelte-10qljse:focus {outline:none;}.step-title.svelte-10qljse:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.lead.svelte-10qljse {margin:0;font-size:1.0625rem;line-height:1.6;overflow-wrap:anywhere;}.item-list.svelte-10qljse,\n    .feature-grid.svelte-10qljse {list-style:none;margin:0;padding:0;display:grid;gap:10px;}.feature-grid.svelte-10qljse {grid-template-columns:repeat(auto-fill, minmax(min(100%, 240px), 1fr));}.item.svelte-10qljse,\n    .feature.svelte-10qljse {display:flex;align-items:flex-start;gap:12px;min-width:0;}.item-tile.svelte-10qljse,\n    .step-number.svelte-10qljse {flex:0 0 40px;display:grid;place-items:center;width:40px;height:40px;background:color-mix(in srgb, var(--theme) 16%, transparent);--svg: var(--theme);--icon-size: 24px;}.step-number.svelte-10qljse {color:var(--theme);font-weight:700;font-size:1.05rem;}.item-text.svelte-10qljse {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.item-title.svelte-10qljse {font-weight:600;line-height:1.35;overflow-wrap:anywhere;}.item-description.svelte-10qljse {font-size:0.9rem;line-height:1.5;color:var(--text-light);overflow-wrap:anywhere;}.safety-note.svelte-10qljse {display:flex;align-items:flex-start;gap:8px;margin:0;padding:10px 12px;font-size:0.9rem;line-height:1.5;background:color-mix(in srgb, var(--theme) 8%, transparent);border-inline-start:3px solid var(--theme);overflow-wrap:anywhere;--svg: var(--theme);--icon-size: 20px;}.safety-icon.svelte-10qljse {flex:0 0 auto;mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.welcome-dialog .welcome-login-btn {width:100%;min-height:46px;gap:8px;}.login-icon.svelte-10qljse {--icon-size: 22px;--svg: var(--theme);mask-image:var(--ehagaki-icon-6c6f67696e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.step-nav.svelte-10qljse {display:flex;align-items:center;justify-content:space-between;gap:8px;}.welcome-dialog .step-nav-btn {min-width:80px;height:40px;padding-inline:12px;}.step-count.svelte-10qljse {font-size:0.9rem;color:var(--text-light);font-variant-numeric:tabular-nums;}.nostr-decentralized.svelte-10qljse {mask-image:var(--ehagaki-icon-646576696365735f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostr-keys.svelte-10qljse {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.nostr-relays.svelte-10qljse {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-compression.svelte-10qljse {mask-image:var(--ehagaki-icon-696d6167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-editor.svelte-10qljse {mask-image:var(--ehagaki-icon-656469745f6e6f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-hashtag.svelte-10qljse {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-emoji.svelte-10qljse {mask-image:var(--ehagaki-icon-73656e74696d656e745f7361746973666965645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-reply.svelte-10qljse {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-share.svelte-10qljse {mask-image:var(--ehagaki-icon-75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.feature-embed.svelte-10qljse {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.welcome-dialog .get-started-btn {width:100%;height:50px;font-size:1.0625rem;}.welcome-dialog .get-started-btn:active {scale:1;}"
};
function W(d, g) {
	s(g, !0), p(d, oe);
	let W = () => F(e, "$_", se), [se, ce] = j(), G = P(g, "show", 15, !1), le = P(g, "isAuthenticated", 3, !1), K = P(g, "onLogin", 3, void 0), ue = r("ehagaki_icon.svg"), q = [
		"about",
		"features",
		"start"
	], de = [
		"decentralized",
		"keys",
		"relays"
	], et = [
		"compression",
		"editor",
		"hashtag",
		"emoji",
		"reply",
		"share",
		"embed"
	], tt = [
		"login",
		"write",
		"install"
	], J = R(0), Y = I(() => q[D(J)]), nt = I(() => D(J) === 0), rt = I(() => D(J) === q.length - 1), it = I(() => !le() && !!K()), X = R(null), Z = R("0");
	async function Q(e) {
		let t = Math.min(Math.max(e, 0), q.length - 1);
		if (t === D(J)) return;
		z(Z, t > D(J) ? "16px" : "-16px", !0), z(J, t, !0), await S();
		let n = document.activeElement;
		(!n || n === document.body || n instanceof HTMLButtonElement && n.disabled) && D(X)?.focus();
	}
	function $() {
		G(!1), g.onClose?.();
	}
	function at() {
		$(), K()?.();
	}
	n(() => G(), $, !0), C("keydown", w, function(e) {
		e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.composedPath().some((e) => e instanceof Element && e.classList.contains("welcome-dialog")) && (e.key === "ArrowRight" ? (e.preventDefault(), Q(D(J) + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), Q(D(J) - 1)));
	});
	{
		let e = (e) => {
			var n = N(), r = A(n);
			{
				let e = (e, n) => {
					t(e, x(() => (n?.()).props, {
						variant: "primary",
						shape: "square",
						className: "get-started-btn",
						children: (e, t) => {
							m();
							var n = b();
							k((e) => v(n, e), [() => W()("welcomeDialog.get_started")]), f(e, n);
						},
						$$slots: { default: !0 }
					}));
				};
				u(r, () => i, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			f(e, n);
		}, n = I(() => W()("welcomeDialog.title")), r = I(() => W()("welcomeDialog.description"));
		a(d, {
			onOpenChange: (e) => !e && $(),
			get title() {
				return D(n);
			},
			get description() {
				return D(r);
			},
			contentClass: "welcome-dialog",
			initialFocus: "content",
			get open() {
				return G();
			},
			set open(e) {
				G(e);
			},
			footer: e,
			children: (e, n) => {
				var r = ae(), i = M(r), a = M(i), s = T(a, 2), u = E(s, !0);
				h(i);
				var d = T(i, 2);
				_(d, 22, () => q, (e) => e, (e, t, n) => {
					var r = te();
					let i;
					k((e) => {
						i = c(r, 1, "step-dot svelte-10qljse", null, i, { active: D(n) === D(J) }), L(r, "aria-current", D(n) === D(J) ? "step" : void 0), L(r, "aria-label", e);
					}, [() => W()("welcomeDialog.step_of", { values: {
						current: D(n) + 1,
						total: q.length,
						title: W()(`welcomeDialog.${t}.title`)
					} })]), o("click", r, () => Q(D(n))), f(e, r);
				}), h(d);
				var p = T(d, 2);
				let g;
				var x = M(p), S = E(x, !0);
				ee(x, (e) => z(X, e), () => D(X));
				var C = T(x, 2), w = (e) => {
					var t = B(), n = A(t), r = E(n, !0), i = T(n, 2);
					_(i, 20, () => de, (e) => e, (e, t) => {
						var n = ne(), r = M(n), i = E(r), a = T(r, 2), o = M(a), s = E(o, !0), l = T(o, 2), u = E(l, !0);
						h(a), h(n), k((e, n) => {
							c(i, 1, `svg-icon item-icon nostr-${t ?? ""}`, "svelte-10qljse"), v(s, e), v(u, n);
						}, [() => W()(`welcomeDialog.about.${t}_title`), () => W()(`welcomeDialog.about.${t}_text`)]), f(e, n);
					}), h(i), k((e) => v(r, e), [() => W()("welcomeDialog.description")]), f(e, t);
				}, O = (e) => {
					var t = H();
					_(t, 20, () => et, (e) => e, (e, t) => {
						var n = V(), r = M(n), i = E(r), a = T(r, 2), o = M(a), s = E(o, !0), l = T(o, 2), u = E(l, !0);
						h(a), h(n), k((e, n) => {
							c(i, 1, `svg-icon item-icon feature-${t ?? ""}`, "svelte-10qljse"), v(s, e), v(u, n);
						}, [() => W()(`welcomeDialog.features_list.${t}_title`), () => W()(`welcomeDialog.features_list.${t}_text`)]), f(e, n);
					}), h(t), f(e, t);
				}, j = (e) => {
					var n = ie(), r = A(n);
					_(r, 22, () => tt, (e) => e, (e, t, n) => {
						var r = U(), i = M(r), a = E(i, !0), o = T(i, 2), s = M(o), c = E(s, !0), l = T(s, 2), u = E(l, !0);
						h(o), h(r), k((e, t) => {
							v(a, D(n) + 1), v(c, e), v(u, t);
						}, [() => W()(`welcomeDialog.start.${t}_title`), () => W()(`welcomeDialog.start.${t}_text`)]), f(e, r);
					}), h(r);
					var i = T(r, 2), a = T(M(i), 2), o = E(a, !0);
					h(i);
					var s = T(i, 2), c = (e) => {
						t(e, {
							variant: "outline",
							shape: "square",
							contentLayout: "iconText",
							className: "welcome-login-btn",
							onClick: at,
							children: (e, t) => {
								var n = re(), r = T(A(n), 2), i = E(r, !0);
								k((e) => v(i, e), [() => W()("welcomeDialog.start.login_action")]), f(e, n);
							},
							$$slots: { default: !0 }
						});
					};
					y(s, (e) => {
						D(it) && e(c);
					}), k((e) => v(o, e), [() => W()("welcomeDialog.start.safety")]), f(e, n);
				};
				y(C, (e) => {
					D(Y) === "about" ? e(w) : D(Y) === "features" ? e(O, 1) : e(j, -1);
				}), h(p);
				var N = T(p, 2), P = M(N);
				t(P, {
					variant: "default",
					shape: "square",
					className: "step-nav-btn",
					get disabled() {
						return D(nt);
					},
					onClick: () => Q(D(J) - 1),
					children: (e, t) => {
						m();
						var n = b();
						k((e) => v(n, e), [() => W()("welcomeDialog.previous")]), f(e, n);
					},
					$$slots: { default: !0 }
				});
				var F = T(P, 2), I = E(F), R = T(F, 2);
				t(R, {
					variant: "default",
					shape: "square",
					className: "step-nav-btn",
					get disabled() {
						return D(rt);
					},
					onClick: () => Q(D(J) + 1),
					children: (e, t) => {
						m();
						var n = b();
						k((e) => v(n, e), [() => W()("welcomeDialog.next")]), f(e, n);
					},
					$$slots: { default: !0 }
				}), h(N), h(r), k((e, t, n) => {
					L(a, "src", ue), v(u, e), L(d, "aria-label", t), g = l(p, "", g, { "--welcome-step-from": D(Z) }), v(S, n), v(I, `${D(J) + 1} / ${q.length ?? ""}`);
				}, [
					() => W()("welcomeDialog.title"),
					() => W()("welcomeDialog.steps_label"),
					() => W()(`welcomeDialog.${D(Y)}.title`)
				]), f(e, r);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	O(), ce();
}
g(["click"]);
export { W as default };

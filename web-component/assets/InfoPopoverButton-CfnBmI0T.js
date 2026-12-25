import { $a as e, So as t, oo as n, so as r, un as i } from "./App-B3jIg9zH.js";
import { At as a, F as o, I as s, It as c, J as l, K as u, M as d, Nt as f, et as p, ft as m, gt as h, it as g, kt as _, mt as v, pt as y, q as b, r as x, xt as S, yt as C } from "./index-client-B10c4WQM.js";
import { n as w } from "./appRuntimeEnvironment-BuaWUgFN.js";
var T = l("<div class=\"info-icon svg-icon svelte-7gepox\"></div>"), E = l("<div class=\"popover-body svelte-7gepox\"><div class=\"popover-children svelte-7gepox\"><!></div></div>"), D = l("<!> <!>", 1), O = {
	hash: "svelte-7gepox",
	code: "button.info-trigger {display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;min-height:44px;padding:0;box-sizing:border-box;flex-shrink:0;--btn-bg: transparent;border-radius:50%;}.info-icon.svelte-7gepox {display:block;mask-image:var(--ehagaki-icon-696e666f5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.popover-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:var(--radius);padding:10px 12px;max-width:320px;z-index:100001;outline:none;}.popover-content[data-state=\"open\"] {\n        animation: svelte-7gepox-popover-in var(--motion-enter) var(--ease-enter);}.popover-content[data-state=\"closed\"] {\n        animation: svelte-7gepox-popover-out 60ms ease-in;}\n\n    @keyframes svelte-7gepox-popover-in {\n        from {\n            translate: 0 -8px;\n        }\n        to {\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-7gepox-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.popover-content[data-state=\"open\"],\n        .popover-content[data-state=\"closed\"] {\n            animation: none;}\n    }.popover-body.svelte-7gepox {display:inline-flex;align-items:center;gap:4px;width:100%;}.popover-children.svelte-7gepox {padding:0 2px;line-height:1.4;}"
};
function k(l, k) {
	a(k, !0), d(l, O);
	let A = x(k, "side", 3, "top"), j = x(k, "sideOffset", 3, 0), M = x(k, "ariaLabel", 3, "情報を表示"), N = w().overlayTarget, P = S(null), F = i(() => g(P));
	var I = b();
	p("pointerdown", m, function(...e) {
		F.rememberPressedTarget?.apply(this, e);
	}, !0);
	var L = v(I);
	o(L, () => e, (e, i) => {
		i(e, {
			children: (e, i) => {
				var a = D(), l = v(a);
				o(l, () => n, (e, t) => {
					t(e, {
						class: "info-trigger",
						get "aria-label"() {
							return M();
						},
						get ref() {
							return g(P);
						},
						set ref(e) {
							C(P, e, !0);
						},
						children: (e, t) => {
							var n = T();
							u(e, n);
						},
						$$slots: { default: !0 }
					});
				});
				var d = h(l, 2);
				o(d, () => t, (e, t) => {
					t(e, {
						get to() {
							return N;
						},
						children: (e, t) => {
							var n = b(), i = v(n);
							o(i, () => r, (e, t) => {
								t(e, {
									get side() {
										return A();
									},
									get sideOffset() {
										return j();
									},
									class: "popover-content",
									trapFocus: !1,
									get onInteractOutside() {
										return F.ignoreTriggerPress;
									},
									onCloseAutoFocus: (e) => e.preventDefault(),
									children: (e, t) => {
										var n = E(), r = y(n), i = y(r);
										s(i, () => k.children ?? c), f(r), f(n), u(e, n);
									},
									$$slots: { default: !0 }
								});
							}), u(e, n);
						},
						$$slots: { default: !0 }
					});
				}), u(e, a);
			},
			$$slots: { default: !0 }
		});
	}), u(l, I), _();
}
export { k as t };

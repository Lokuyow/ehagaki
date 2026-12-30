import { Do as e, do as t, fo as w, mn as y, oo as i } from "./App-BWe8HNPG.js";
import { Et as a, F, Ht as s, I, J as l, M, Ot as d, Rt as f, Y as p, _t as m, at as h, gt as g, q as _, qt as v, r, tt as b, vt as x, xt as S, zt as C } from "./index-client-w1jwvPgF.js";
import { n } from "./appRuntimeEnvironment-DpZHE72H.js";
var T = p("<div class=\"info-icon svg-icon svelte-7gepox\"></div>"), E = p("<div class=\"popover-body svelte-7gepox\"><div class=\"popover-children svelte-7gepox\"><!></div></div>"), D = p("<!> <!>", 1), O = {
	hash: "svelte-7gepox",
	code: "button.info-trigger {display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;min-height:44px;padding:0;box-sizing:border-box;flex-shrink:0;--btn-bg: transparent;border-radius:50%;}.info-icon.svelte-7gepox {display:block;mask-image:var(--ehagaki-icon-696e666f5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.popover-content {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:var(--radius);padding:10px 12px;max-width:320px;z-index:100001;outline:none;}.popover-content[data-state=\"open\"] {\n        animation: svelte-7gepox-popover-in var(--motion-enter) var(--ease-enter);}.popover-content[data-state=\"closed\"] {\n        animation: svelte-7gepox-popover-out 60ms ease-in;}\n\n    @keyframes svelte-7gepox-popover-in {\n        from {\n            translate: 0 -8px;\n        }\n        to {\n            translate: 0 0;\n        }\n    }\n\n    @keyframes svelte-7gepox-popover-out {\n        from {\n            opacity: 1;\n            translate: 0 0;\n        }\n        to {\n            opacity: 0;\n            translate: 0 -4px;\n        }\n    }\n\n    @media (prefers-reduced-motion: reduce) {.popover-content[data-state=\"open\"],\n        .popover-content[data-state=\"closed\"] {\n            animation: none;}\n    }.popover-body.svelte-7gepox {display:inline-flex;align-items:center;gap:4px;width:100%;}.popover-children.svelte-7gepox {padding:0 2px;line-height:1.4;}"
};
function k(p, k) {
	C(k, !0), M(p, O);
	let A = r(k, "side", 3, "top"), j = r(k, "sideOffset", 3, 0), u = r(k, "ariaLabel", 3, "情報を表示"), N = n().overlayTarget, P = d(null), o = y(() => h(P));
	var c = l();
	b("pointerdown", g, function(...e) {
		o.rememberPressedTarget?.apply(this, e);
	}, !0);
	var L = x(c);
	F(L, () => i, (y, i) => {
		i(y, {
			children: (y, i) => {
				var M = D(), d = x(M);
				F(d, () => t, (e, t) => {
					t(e, {
						class: "info-trigger",
						get "aria-label"() {
							return u();
						},
						get ref() {
							return h(P);
						},
						set ref(e) {
							a(P, e, !0);
						},
						children: (e, t) => {
							var w = T();
							_(e, w);
						},
						$$slots: { default: !0 }
					});
				});
				var f = S(d, 2);
				F(f, () => e, (e, t) => {
					t(e, {
						get to() {
							return N;
						},
						children: (e, t) => {
							var y = l(), i = x(y);
							F(i, () => w, (e, t) => {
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
										return o.ignoreTriggerPress;
									},
									onCloseAutoFocus: (e) => e.preventDefault(),
									children: (e, t) => {
										var w = E(), y = m(w), i = m(y);
										I(i, () => k.children ?? v), s(y), s(w), _(e, w);
									},
									$$slots: { default: !0 }
								});
							}), _(e, y);
						},
						$$slots: { default: !0 }
					});
				}), _(y, M);
			},
			$$slots: { default: !0 }
		});
	}), _(p, c), f();
}
export { k as t };

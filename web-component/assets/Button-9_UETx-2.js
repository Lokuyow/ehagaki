import { At as e, D as t, E as n, I as r, It as i, J as a, K as o, Lt as s, M as c, P as l, U as u, V as d, at as f, f as p, gt as m, ht as h, i as g, it as _, kt as v, lt as y, mt as b, pt as x, q as S, r as C, t as w, ut as T, wt as E, x as D, xt as O, y as k, yt as A } from "./index-client-BT0G1IZp.js";
import { n as j } from "./appRuntimeEnvironment-COhOGhyf.js";
import "./create-id-CKC7oW-9.js";
import { t as M } from "./portal-ByNG4UnY.js";
var N = (e) => e;
function P(e, { delay: t = 0, duration: n = 400, easing: r = N } = {}) {
	let i = +getComputedStyle(e).opacity;
	return {
		delay: t,
		duration: n,
		easing: r,
		css: (e) => `opacity: ${e * i}`
	};
}
var F = a("<span class=\"info-icon svg-icon svelte-1226wk1\" aria-hidden=\"true\"></span>"), I = a("<div aria-atomic=\"true\"><div class=\"floating-message-body svelte-1226wk1\"><!> <div class=\"floating-message-content svelte-1226wk1\"><!></div></div></div>"), L = {
	hash: "svelte-1226wk1",
	code: ".floating-message.svelte-1226wk1 {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:6px;box-shadow:0 6px 20px rgba(0, 0, 0, 0.18);padding:10px 12px;max-width:320px;position:fixed;z-index:100001;display:inline-flex;align-items:flex-start;white-space:nowrap;pointer-events:none;}.floating-message.top-right.svelte-1226wk1 {top:16px;right:16px;max-width:min(360px, calc(100vw - 32px));max-height:calc(100dvh - 32px);box-sizing:border-box;overflow:clip;contain:paint;white-space:normal;}\n\n    /* The positioned parent owns these coordinates from the first render. */.floating-message.parent-top.svelte-1226wk1 {position:absolute;top:12px;left:50%;translate:-50% 0;max-width:min(360px, calc(100% - 24px));max-height:calc(100% - 24px);box-sizing:border-box;overflow:clip;contain:paint;white-space:normal;}.floating-message.top-right.svelte-1226wk1 .floating-message-body:where(.svelte-1226wk1),\n    .floating-message.top-right.svelte-1226wk1 .floating-message-content:where(.svelte-1226wk1),\n    .floating-message.parent-top.svelte-1226wk1 .floating-message-body:where(.svelte-1226wk1),\n    .floating-message.parent-top.svelte-1226wk1 .floating-message-content:where(.svelte-1226wk1) {min-width:0;overflow-wrap:anywhere;}.floating-message.container-top-right.svelte-1226wk1 {top:auto;right:auto;box-sizing:border-box;white-space:normal;}.floating-message.anchor-bottom-right.svelte-1226wk1,\n    .floating-message.anchor-center.svelte-1226wk1 {top:auto;right:auto;box-sizing:border-box;white-space:normal;}.floating-message-body.svelte-1226wk1 {display:inline-flex;align-items:center;gap:4px;width:100%;}.floating-message-content.svelte-1226wk1 {padding:0 2px;font-size:1rem;font-weight:bold;color:var(--text);text-align:center;}.info-icon.svelte-1226wk1 {mask-image:var(--ehagaki-icon-696e666f5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;min-width:24px;}"
};
function R(a, u) {
	e(u, !0), c(a, L);
	let h = C(u, "show", 3, !1), g = C(u, "x", 3, 0), w = C(u, "y", 3, 0), k = C(u, "variant", 3, "pointer"), N = C(u, "anchor", 3, null), R = C(u, "anchorRightOffset", 3, 0), z = C(u, "showInfoIcon", 3, !0), B = C(u, "fadeOutDuration", 3, 0), V = C(u, "role", 3, "status"), ee = C(u, "children", 3, void 0), H = O(void 0), U = O(0), W = O(0), G = O(320), K = O(!1), { overlayTarget: q, layoutTarget: J } = j();
	T(() => {
		k() === "pointer" && (A(U, g()), A(W, w()));
	}), T(() => {
		h() && _(H) && k() === "pointer" && (async () => {
			if (await f(), !_(H)) return;
			let e = _(H).getBoundingClientRect(), t = window.innerWidth, n = window.innerHeight, r = g(), i = w();
			r + e.width + 10 > t && (r = t - e.width - 10), r - 10 < 0 && (r = 10), i + e.height + 10 > n && (i = n - e.height - 10), i - 10 < 0 && (i = 10), A(U, r, !0), A(W, i, !0);
		})();
	}), T(() => {
		h() && _(H) && k() === "container-top-right" && (async () => {
			if (await f(), !_(H)) return;
			let e = J.getBoundingClientRect();
			if (A(G, Math.min(320, Math.max(0, e.width - 20)), !0), await f(), !_(H)) return;
			let t = _(H).getBoundingClientRect();
			A(U, Math.max(e.left + 10, e.right - t.width - 10), !0), A(W, e.top + 10);
		})();
	}), T(() => {
		if (k() !== "anchor-bottom-right" && k() !== "anchor-center" || !h()) return;
		if (!_(H) || !N()) {
			A(K, !1);
			return;
		}
		let e = !1;
		A(K, !1);
		let t = async () => {
			if (await f(), e || !_(H) || !N()) return;
			let t = N().getBoundingClientRect(), n = window.innerWidth, r = window.innerHeight, i = Math.max(0, n - 20), a = Math.min(320, i);
			if (_(G) !== a && (A(G, a, !0), await f(), e || !_(H))) return;
			let o = _(H).getBoundingClientRect(), s = k() === "anchor-center" ? t.left + (t.width - o.width) / 2 : t.right - o.width - R(), c = k() === "anchor-center" ? t.top + (t.height - o.height) / 2 : t.bottom + 8;
			A(U, Math.max(10, Math.min(s, n - o.width - 10)), !0), A(W, Math.max(10, Math.min(c, r - o.height - 10)), !0), A(K, !0);
		}, n = 0, r = () => {
			n || e || (n = requestAnimationFrame(() => {
				n = 0, t();
			}));
		};
		window.addEventListener("resize", r), window.addEventListener("scroll", r, {
			capture: !0,
			passive: !0
		});
		let i = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => void t());
		return i?.observe(N()), i?.observe(_(H)), t(), () => {
			e = !0, n && cancelAnimationFrame(n), window.removeEventListener("resize", r), window.removeEventListener("scroll", r, !0), i?.disconnect();
		};
	});
	var Y = S(), X = b(Y), Z = (e) => {
		{
			let a = E(() => k() === "parent-top");
			M(e, {
				get to() {
					return q;
				},
				get disabled() {
					return _(a);
				},
				children: (e, a) => {
					var c = S(), u = b(c), f = (e) => {
						var a = I(), c = x(a), u = x(c), f = (e) => {
							var t = F();
							o(e, t);
						};
						d(u, (e) => {
							z() && e(f);
						});
						var h = m(u, 2), g = x(h);
						r(g, () => ee() ?? s), i(h), i(c), i(a), p(a, (e) => A(H, e), () => _(H)), y(() => {
							t(a, 1, `floating-message ${k() ?? ""}`, "svelte-1226wk1"), n(a, k() === "container-top-right" ? `left: ${_(U)}px; top: ${_(W)}px; width: ${_(G)}px;` : k() === "anchor-bottom-right" || k() === "anchor-center" ? `left: ${_(U)}px; top: ${_(W)}px; max-width: ${_(G)}px; visibility: ${_(K) ? "visible" : "hidden"};` : k() === "pointer" ? `left: ${_(U)}px; top: ${_(W)}px;` : void 0), D(a, "role", V()), D(a, "aria-live", V() === "alert" ? "assertive" : "polite");
						}), l(2, a, () => P, () => ({ duration: B() })), o(e, a);
					};
					d(u, (e) => {
						h() && e(f);
					}), o(e, c);
				},
				$$slots: { default: !0 }
			});
		}
	};
	d(X, (e) => {
		(h() || B() > 0) && e(Z);
	}), o(a, Y), v();
}
var z = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"className",
	"class",
	"disabled",
	"type",
	"ariaLabel",
	"style",
	"variant",
	"shape",
	"contentLayout",
	"children",
	"ref",
	"onClick",
	"selected",
	"floatingMessage",
	"floatingMessageDuration",
	"floatingMessageVariant"
]), B = a("<div class=\"svelte-1kbd9s6\"> </div>"), V = a("<button><!></button> <!>", 1), ee = {
	hash: "svelte-1kbd9s6",
	code: "button.svelte-1kbd9s6 {background-color:var(--btn-bg);}\n    /* --- Variant Styles --- */.ehagaki-app-root :where(.default, .primary, .secondary, .outline) {padding:8px 12px;}.ehagaki-app-root :where(.default) {:where(.svg-icon) {width:24px;height:24px;}.btn-text {font-size:1rem;font-weight:500;}}.ehagaki-app-root :where(.primary) {--btn-bg: var(--theme);--text: white;font-weight:500;gap:8px;border:none;.svg-icon {--svg: white;width:28px;height:28px;}.btn-text {color:white;font-size:1rem;font-weight:500;}\n                .loading-placeholder.post-button-loading\n                    .loader-container\n                    .square\n             {background-color:white;}\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {color:light-dark(\n                    color-mix(in srgb, white, black 6%),\n                    color-mix(in srgb, white, black 10%)\n                );background-color:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 4%),\n                    color-mix(in srgb, var(--btn-bg), black 7%)\n                );.btn-text {color:currentColor;}}\n        }}:root.light .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :root.dark .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :host(.light) .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :host(.dark) .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon {background-color:currentColor;}.ehagaki-app-root :where(.secondary) {border:1px solid var(--btn-border);--btn-bg: white;--text: var(--text-black);--border: var(--light-gray);\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 3%),\n                    color-mix(in srgb, var(--btn-bg), black 8%)\n                );color:light-dark(\n                    color-mix(in srgb, var(--text), black 6%),\n                    black\n                );}\n        }}\n\n    /* A quiet bordered button, so a filled primary action next to it stays the main one. */.ehagaki-app-root :where(.outline) {--btn-bg: transparent;border:1px solid var(--border-hr);color:var(--text);\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background:color-mix(in srgb, transparent, var(--theme) 8%);color:var(--text);}\n        }}.header.svelte-1kbd9s6 {border:1px solid var(--accent-color-custom, var(--hagaki));\n        @media (hover: hover) and (pointer: fine) {:root.light &,\n            :host(.light) & {&:hover:not(:disabled) {border-color:color-mix(\n                        in srgb,\n                        var(--accent-color-custom, var(--hagaki)),\n                        black 3%\n                    );}}\n        }:root.light &,\n        :host(.light) & {--btn-bg: var(--base-color-surface-button, var(--surface-editor));}}.danger.svelte-1kbd9s6 {--btn-bg: var(--danger);--text: white;border:none;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 8%),\n                    color-mix(in srgb, var(--btn-bg), black 12%)\n                );color:light-dark(\n                    color-mix(in srgb, white, black 8%),\n                    color-mix(in srgb, white, black 12%)\n                );}\n        }}.warning.svelte-1kbd9s6 {--btn-bg: hsl(58, 99%, 74%);--text: var(--text-black);border:none;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 8%),\n                    color-mix(in srgb, var(--btn-bg), black 12%)\n                );}\n        }}.footer.svelte-1kbd9s6 {max-width:100px;flex:1 1 0;--btn-bg: transparent;}button.svelte-1kbd9s6:is(.close:where(.svelte-1kbd9s6), .copy:where(.svelte-1kbd9s6)) {--btn-bg: rgb(0 0 0 / var(--overlay-opacity));--svg: whitesmoke;width:50px;height:50px;padding:0;border:none;opacity:0.8;backdrop-filter:blur(4px);transition:background 0.2s ease;background:var(--btn-bg);.svg-icon {width:var(--icon-size);height:var(--icon-size);mask-image:var(--icon-mask);}\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {--btn-bg: rgb(25 25 25 / var(--hover-overlay-opacity));background:var(--btn-bg);}\n        }}button.close.svelte-1kbd9s6 {--overlay-opacity: 0.5;--hover-overlay-opacity: 0.5;--icon-size: 32px;--icon-mask: var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}button.copy.svelte-1kbd9s6 {--overlay-opacity: 0.45;--hover-overlay-opacity: 0.45;--icon-size: 20px;--icon-mask: var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    /* --- Shape Styles --- */.square.svelte-1kbd9s6,\n    .circle.svelte-1kbd9s6 {padding:0;}.square.svelte-1kbd9s6 {border-radius:0;:where(.svg-icon) {width:30px;height:30px;}}.rounded.svelte-1kbd9s6 {border-radius:6px;}.pill.svelte-1kbd9s6 {border-radius:50px;}.circle.svelte-1kbd9s6 {border-radius:50%;display:flex;align-items:center;justify-content:center;aspect-ratio:1;.svg-icon {width:28px;height:28px;}}\n\n    /* --- Content Layout Styles --- */.ehagaki-app-root :where(.content-iconText) {gap:8px;padding:12px 18px 12px 14px;}.content-icon.svelte-1kbd9s6 {padding:0;:where(.svg-icon) {width:30px;height:30px;}}"
};
function H(t, n) {
	e(n, !0), c(t, ee);
	let a = C(n, "className", 3, ""), l = C(n, "class", 3, ""), f = C(n, "disabled", 3, !1), S = C(n, "type", 3, "button"), T = C(n, "ariaLabel", 3, void 0), D = C(n, "style", 3, ""), j = C(n, "variant", 3, void 0), M = C(n, "shape", 3, void 0), N = C(n, "contentLayout", 3, void 0), P = C(n, "ref", 15, null), F = C(n, "onClick", 3, void 0), I = C(n, "selected", 3, !1), L = C(n, "floatingMessage", 3, ""), H = C(n, "floatingMessageDuration", 3, 1800), U = C(n, "floatingMessageVariant", 3, "pointer"), W = g(n, z), G = O(!1), K = O(0), q = O(0), J, Y = E(() => j() ?? ""), X = E(() => N() ? `content-${N()}` : ""), Z = E(() => `${l()} ${a()}`.trim()), te = E(() => M() ?? "");
	function Q() {
		J !== void 0 && (clearTimeout(J), J = void 0);
	}
	function ne(e) {
		if (e.detail !== 0) return {
			x: e.clientX,
			y: e.clientY
		};
		let t = e.currentTarget.getBoundingClientRect();
		return {
			x: t.left + t.width / 2,
			y: t.bottom + 8
		};
	}
	function re(e) {
		L() && (Q(), A(K, e.x, !0), A(q, e.y, !0), A(G, !0), J = setTimeout(() => {
			A(G, !1), J = void 0;
		}, H()));
	}
	async function ie(e) {
		let t = L() ? ne(e) : null;
		(F() ? await F()(e) : void 0) !== !1 && t && re(t);
	}
	w(Q);
	var ae = V(), $ = b(ae);
	k($, () => ({
		type: S(),
		class: `${_(Z)} ${_(Y)} ${_(te)} ${_(X)} ${I() ? "selected" : ""}`,
		disabled: f(),
		"aria-label": T() || void 0,
		style: D(),
		onclick: ie,
		...W
	}), void 0, void 0, void 0, "svelte-1kbd9s6");
	var oe = x($);
	r(oe, () => n.children ?? s), i($), p($, (e) => P(e), () => P());
	var se = m($, 2), ce = (e) => {
		R(e, {
			get show() {
				return _(G);
			},
			get x() {
				return _(K);
			},
			get y() {
				return _(q);
			},
			get variant() {
				return U();
			},
			children: (e, t) => {
				var n = B(), r = h(n, !0);
				y(() => u(r, L())), o(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	d(se, (e) => {
		L() && e(ce);
	}), o(t, ae), v();
}
export { R as n, H as t };

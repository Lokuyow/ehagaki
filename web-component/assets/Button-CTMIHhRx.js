import { Ct as e, D as t, Dt as n, E as r, Ft as i, I as a, J as o, K as s, M as c, Ot as l, P as u, Pt as d, U as f, V as p, at as m, bt as h, f as g, ft as _, ht as v, i as y, it as b, lt as x, mt as S, pt as C, q as w, r as T, t as E, ut as D, vt as O, x as k, y as A } from "./index-client-CqCiFHFs.js";
import { n as ee } from "./appRuntimeEnvironment-COhOGhyf.js";
import "./create-id-Cd4xXLEB.js";
import { t as j } from "./portal-DeRSweR5.js";
var M = (e) => e;
function N(e, { delay: t = 0, duration: n = 400, easing: r = M } = {}) {
	let i = +getComputedStyle(e).opacity;
	return {
		delay: t,
		duration: n,
		easing: r,
		css: (e) => `opacity: ${e * i}`
	};
}
var P = o("<span class=\"info-icon svg-icon svelte-1226wk1\" aria-hidden=\"true\"></span>"), F = o("<div aria-atomic=\"true\"><div class=\"floating-message-body svelte-1226wk1\"><!> <div class=\"floating-message-content svelte-1226wk1\"><!></div></div></div>"), I = {
	hash: "svelte-1226wk1",
	code: ".floating-message.svelte-1226wk1 {background:var(--dialog-bg, #fff);color:var(--text, #000);border:1px solid var(--border, #ccc);border-radius:8px;box-shadow:0 6px 20px rgba(0, 0, 0, 0.18);padding:10px 12px;max-width:320px;position:fixed;z-index:100001;display:inline-flex;align-items:flex-start;white-space:nowrap;pointer-events:none;}.floating-message.top-right.svelte-1226wk1 {top:16px;right:16px;max-width:min(360px, calc(100vw - 32px));max-height:calc(100dvh - 32px);box-sizing:border-box;overflow:clip;contain:paint;white-space:normal;}\n\n    /* The positioned parent owns these coordinates from the first render. */.floating-message.parent-top.svelte-1226wk1 {position:absolute;top:12px;left:50%;translate:-50% 0;max-width:min(360px, calc(100% - 24px));max-height:calc(100% - 24px);box-sizing:border-box;overflow:clip;contain:paint;white-space:normal;}.floating-message.top-right.svelte-1226wk1 .floating-message-body:where(.svelte-1226wk1),\n    .floating-message.top-right.svelte-1226wk1 .floating-message-content:where(.svelte-1226wk1),\n    .floating-message.parent-top.svelte-1226wk1 .floating-message-body:where(.svelte-1226wk1),\n    .floating-message.parent-top.svelte-1226wk1 .floating-message-content:where(.svelte-1226wk1) {min-width:0;overflow-wrap:anywhere;}.floating-message.container-top-right.svelte-1226wk1 {top:auto;right:auto;box-sizing:border-box;white-space:normal;}.floating-message.anchor-bottom-right.svelte-1226wk1,\n    .floating-message.anchor-center.svelte-1226wk1 {top:auto;right:auto;box-sizing:border-box;white-space:normal;}.floating-message-body.svelte-1226wk1 {display:inline-flex;align-items:center;gap:4px;width:100%;}.floating-message-content.svelte-1226wk1 {padding:0 2px;font-size:1rem;font-weight:bold;color:var(--text);text-align:center;}.info-icon.svelte-1226wk1 {mask-image:var(--ehagaki-icon-696e666f5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;min-width:24px;}"
};
function L(o, f) {
	l(f, !0), c(o, I);
	let y = T(f, "show", 3, !1), S = T(f, "x", 3, 0), E = T(f, "y", 3, 0), A = T(f, "variant", 3, "pointer"), M = T(f, "anchor", 3, null), L = T(f, "anchorRightOffset", 3, 0), R = T(f, "showInfoIcon", 3, !0), z = T(f, "fadeOutDuration", 3, 0), B = T(f, "role", 3, "status"), V = T(f, "children", 3, void 0), H = h(void 0), U = h(0), W = h(0), G = h(320), K = h(!1), { overlayTarget: q, layoutTarget: J } = ee();
	D(() => {
		A() === "pointer" && (O(U, S()), O(W, E()));
	}), D(() => {
		y() && b(H) && A() === "pointer" && (async () => {
			if (await m(), !b(H)) return;
			let e = b(H).getBoundingClientRect(), t = window.innerWidth, n = window.innerHeight, r = S(), i = E();
			r + e.width + 10 > t && (r = t - e.width - 10), r - 10 < 0 && (r = 10), i + e.height + 10 > n && (i = n - e.height - 10), i - 10 < 0 && (i = 10), O(U, r, !0), O(W, i, !0);
		})();
	}), D(() => {
		y() && b(H) && A() === "container-top-right" && (async () => {
			if (await m(), !b(H)) return;
			let e = J.getBoundingClientRect();
			if (O(G, Math.min(320, Math.max(0, e.width - 20)), !0), await m(), !b(H)) return;
			let t = b(H).getBoundingClientRect();
			O(U, Math.max(e.left + 10, e.right - t.width - 10), !0), O(W, e.top + 10);
		})();
	}), D(() => {
		if (A() !== "anchor-bottom-right" && A() !== "anchor-center" || !y()) return;
		if (!b(H) || !M()) {
			O(K, !1);
			return;
		}
		let e = !1;
		O(K, !1);
		let t = async () => {
			if (await m(), e || !b(H) || !M()) return;
			let t = M().getBoundingClientRect(), n = window.innerWidth, r = window.innerHeight, i = Math.max(0, n - 20), a = Math.min(320, i);
			if (b(G) !== a && (O(G, a, !0), await m(), e || !b(H))) return;
			let o = b(H).getBoundingClientRect(), s = A() === "anchor-center" ? t.left + (t.width - o.width) / 2 : t.right - o.width - L(), c = A() === "anchor-center" ? t.top + (t.height - o.height) / 2 : t.bottom + 8;
			O(U, Math.max(10, Math.min(s, n - o.width - 10)), !0), O(W, Math.max(10, Math.min(c, r - o.height - 10)), !0), O(K, !0);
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
		return i?.observe(M()), i?.observe(b(H)), t(), () => {
			e = !0, n && cancelAnimationFrame(n), window.removeEventListener("resize", r), window.removeEventListener("scroll", r, !0), i?.disconnect();
		};
	});
	var Y = w(), X = C(Y), Z = (n) => {
		{
			let o = e(() => A() === "parent-top");
			j(n, {
				get to() {
					return q;
				},
				get disabled() {
					return b(o);
				},
				children: (e, n) => {
					var o = w(), c = C(o), l = (e) => {
						var n = F(), o = _(n), c = _(o), l = (e) => {
							var t = P();
							s(e, t);
						};
						p(c, (e) => {
							R() && e(l);
						});
						var f = v(c, 2), m = _(f);
						a(m, () => V() ?? i), d(f), d(o), d(n), g(n, (e) => O(H, e), () => b(H)), x(() => {
							t(n, 1, `floating-message ${A() ?? ""}`, "svelte-1226wk1"), r(n, A() === "container-top-right" ? `left: ${b(U)}px; top: ${b(W)}px; width: ${b(G)}px;` : A() === "anchor-bottom-right" || A() === "anchor-center" ? `left: ${b(U)}px; top: ${b(W)}px; max-width: ${b(G)}px; visibility: ${b(K) ? "visible" : "hidden"};` : A() === "pointer" ? `left: ${b(U)}px; top: ${b(W)}px;` : void 0), k(n, "role", B()), k(n, "aria-live", B() === "alert" ? "assertive" : "polite");
						}), u(2, n, () => N, () => ({ duration: z() })), s(e, n);
					};
					p(c, (e) => {
						y() && e(l);
					}), s(e, o);
				},
				$$slots: { default: !0 }
			});
		}
	};
	p(X, (e) => {
		(y() || z() > 0) && e(Z);
	}), s(o, Y), n();
}
var R = /* @__PURE__ */ new Set([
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
]), z = o("<div class=\"svelte-1kbd9s6\"> </div>"), B = o("<button><!></button> <!>", 1), V = {
	hash: "svelte-1kbd9s6",
	code: "button.svelte-1kbd9s6 {background-color:var(--btn-bg);}\n    /* --- Variant Styles --- */.ehagaki-app-root :where(.default, .primary, .secondary, .outline) {padding:8px 12px;}.ehagaki-app-root :where(.default) {:where(.svg-icon) {width:24px;height:24px;}.btn-text {font-size:1rem;font-weight:500;}}.ehagaki-app-root :where(.primary) {--btn-bg: var(--theme);--text: white;font-weight:500;gap:8px;border:none;.svg-icon {--svg: white;width:28px;height:28px;}.btn-text {color:white;font-size:1rem;font-weight:500;}\n                .loading-placeholder.post-button-loading\n                    .loader-container\n                    .square\n             {background-color:white;}\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {color:light-dark(\n                    color-mix(in srgb, white, black 6%),\n                    color-mix(in srgb, white, black 10%)\n                );background-color:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 4%),\n                    color-mix(in srgb, var(--btn-bg), black 7%)\n                );.btn-text {color:currentColor;}}\n        }}:root.light .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :root.dark .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :host(.light) .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon,\n    :host(.dark) .ehagaki-app-root button.primary.svelte-1kbd9s6:hover:not(:disabled) .svg-icon {background-color:currentColor;}.ehagaki-app-root :where(.secondary) {border:1px solid var(--btn-border);--btn-bg: white;--text: var(--text-black);--border: var(--light-gray);\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 3%),\n                    color-mix(in srgb, var(--btn-bg), black 8%)\n                );color:light-dark(\n                    color-mix(in srgb, var(--text), black 6%),\n                    black\n                );}\n        }}\n\n    /* A quiet bordered button, so a filled primary action next to it stays the main one. */.ehagaki-app-root :where(.outline) {--btn-bg: transparent;border:1px solid var(--border-hr);color:var(--text);\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {border-color:var(--theme);background:color-mix(in srgb, transparent, var(--theme) 8%);color:var(--text);}\n        }}.header.svelte-1kbd9s6 {border:1px solid var(--accent-color-custom, var(--hagaki));\n        @media (hover: hover) and (pointer: fine) {:root.light &,\n            :host(.light) & {&:hover:not(:disabled) {border-color:color-mix(\n                        in srgb,\n                        var(--accent-color-custom, var(--hagaki)),\n                        black 3%\n                    );}}\n        }:root.light &,\n        :host(.light) & {--btn-bg: var(--base-color-surface-button, var(--surface-editor));}}.danger.svelte-1kbd9s6 {--btn-bg: var(--danger);--text: white;border:none;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background-color:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 8%),\n                    color-mix(in srgb, var(--btn-bg), black 12%)\n                );color:light-dark(\n                    color-mix(in srgb, white, black 8%),\n                    color-mix(in srgb, white, black 12%)\n                );}\n        }}.warning.svelte-1kbd9s6 {--btn-bg: hsl(58, 99%, 74%);--text: var(--text-black);border:none;\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {background:light-dark(\n                    color-mix(in srgb, var(--btn-bg), black 8%),\n                    color-mix(in srgb, var(--btn-bg), black 12%)\n                );}\n        }}.footer.svelte-1kbd9s6 {max-width:100px;flex:1 1 0;--btn-bg: transparent;}button.svelte-1kbd9s6:is(.close:where(.svelte-1kbd9s6), .copy:where(.svelte-1kbd9s6)) {--btn-bg: rgb(0 0 0 / var(--overlay-opacity));--svg: whitesmoke;width:50px;height:50px;padding:0;border:none;opacity:0.8;backdrop-filter:blur(4px);transition:background 0.2s ease;background:var(--btn-bg);.svg-icon {width:var(--icon-size);height:var(--icon-size);mask-image:var(--icon-mask);}\n\n        @media (hover: hover) and (pointer: fine) {&:hover:not(:disabled) {--btn-bg: rgb(25 25 25 / var(--hover-overlay-opacity));background:var(--btn-bg);}\n        }}button.close.svelte-1kbd9s6 {--overlay-opacity: 0.5;--hover-overlay-opacity: 0.5;--icon-size: 32px;--icon-mask: var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}button.copy.svelte-1kbd9s6 {--overlay-opacity: 0.45;--hover-overlay-opacity: 0.45;--icon-size: 20px;--icon-mask: var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    /* --- Shape Styles --- */.square.svelte-1kbd9s6,\n    .circle.svelte-1kbd9s6 {padding:0;}.square.svelte-1kbd9s6 {border-radius:0;:where(.svg-icon) {width:30px;height:30px;}}.rounded.svelte-1kbd9s6 {border-radius:6px;}.pill.svelte-1kbd9s6 {border-radius:50px;}.circle.svelte-1kbd9s6 {border-radius:50%;display:flex;align-items:center;justify-content:center;aspect-ratio:1;.svg-icon {width:28px;height:28px;}}\n\n    /* --- Content Layout Styles --- */.ehagaki-app-root :where(.content-iconText) {gap:8px;padding:12px 18px 12px 14px;}.content-icon.svelte-1kbd9s6 {padding:0;:where(.svg-icon) {width:30px;height:30px;}}"
};
function H(t, r) {
	l(r, !0), c(t, V);
	let o = T(r, "className", 3, ""), u = T(r, "class", 3, ""), m = T(r, "disabled", 3, !1), w = T(r, "type", 3, "button"), D = T(r, "ariaLabel", 3, void 0), k = T(r, "style", 3, ""), ee = T(r, "variant", 3, void 0), j = T(r, "shape", 3, void 0), M = T(r, "contentLayout", 3, void 0), N = T(r, "ref", 15, null), P = T(r, "onClick", 3, void 0), F = T(r, "selected", 3, !1), I = T(r, "floatingMessage", 3, ""), H = T(r, "floatingMessageDuration", 3, 1800), U = T(r, "floatingMessageVariant", 3, "pointer"), W = y(r, R), G = h(!1), K = h(0), q = h(0), J, Y = e(() => ee() ?? ""), X = e(() => M() ? `content-${M()}` : ""), Z = e(() => `${u()} ${o()}`.trim()), te = e(() => j() ?? "");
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
		I() && (Q(), O(K, e.x, !0), O(q, e.y, !0), O(G, !0), J = setTimeout(() => {
			O(G, !1), J = void 0;
		}, H()));
	}
	async function ie(e) {
		let t = I() ? ne(e) : null;
		(P() ? await P()(e) : void 0) !== !1 && t && re(t);
	}
	E(Q);
	var ae = B(), $ = C(ae);
	A($, () => ({
		type: w(),
		class: `${b(Z)} ${b(Y)} ${b(te)} ${b(X)} ${F() ? "selected" : ""}`,
		disabled: m(),
		"aria-label": D() || void 0,
		style: k(),
		onclick: ie,
		...W
	}), void 0, void 0, void 0, "svelte-1kbd9s6");
	var oe = _($);
	a(oe, () => r.children ?? i), d($), g($, (e) => N(e), () => N());
	var se = v($, 2), ce = (e) => {
		L(e, {
			get show() {
				return b(G);
			},
			get x() {
				return b(K);
			},
			get y() {
				return b(q);
			},
			get variant() {
				return U();
			},
			children: (e, t) => {
				var n = z(), r = S(n, !0);
				x(() => f(r, I())), s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	p(se, (e) => {
		I() && e(ce);
	}), s(t, ae), n();
}
export { L as n, H as t };

import { B as e, Ct as t, D as n, Dt as r, E as i, F as a, J as o, K as s, M as c, Nt as ee, Ot as l, Pt as u, R as te, U as d, V as f, Z as ne, a as re, bt as p, dt as m, f as h, ft as g, ht as _, i as v, it as y, lt as b, mt as ie, o as ae, ot as oe, pt as x, q as S, r as C, s as se, t as ce, ut as le, vt as w, x as T, xt as E, z as D } from "./index-client-CqCiFHFs.js";
import { Y as ue } from "./create-id-Cd4xXLEB.js";
import { t as O } from "./Button-CTMIHhRx.js";
import { t as de } from "./appAssetUrl-ZSflQC3N.js";
import { _ as k, lt as A, v as j } from "./App-DLNzR2tf.js";
import { t as M } from "./DialogWrapper-BkM7GJRd.js";
var N = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure"
]), P = o("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), F = o("<p role=\"status\"> </p> <!>", 1), I = o("<div class=\"placeholder-entry svelte-1mnlykx\"><div class=\"placeholder-heading svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-chip svelte-1mnlykx\"></span></div> <div class=\"placeholder-card svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-line svelte-1mnlykx\"></span><span class=\"placeholder-line short svelte-1mnlykx\"></span></div></div>"), L = o("<div class=\"notification-opening-placeholder svelte-1mnlykx\" aria-hidden=\"true\"></div>"), R = o("<div class=\"notification-viewport svelte-1mnlykx\"><div><!></div> <!></div>"), z = {
	hash: "svelte-1mnlykx",
	code: ".notification-dialog {width:min(800px, calc(100% - 16px));min-width:0;}.notification-dialog.dialog {top:0;translate:-50% 0;height:100svh;max-height:100svh;}.notification-dialog.dialog.dialog-container-layout {height:100%;max-height:100%;}.notification-dialog .dialog-content {flex:1;min-height:0;max-height:none;overflow-anchor:none;}.notification-dialog .dialog-footer {flex:none;}.notification-dialog.dialog[data-state=\"open\"] { animation: svelte-1mnlykx-notification-open 250ms ease-out;}\n    @keyframes svelte-1mnlykx-notification-open { from { opacity: 0; } to { opacity: 1; } }\n    @media (prefers-reduced-motion: reduce) {.notification-dialog.dialog[data-state=\"open\"] { animation: none;} }.notification-viewport.svelte-1mnlykx {position:relative;width:100%;min-width:0;}.hidden.svelte-1mnlykx {visibility:hidden;}.notification-opening-placeholder.svelte-1mnlykx {position:absolute;inset:0;min-height:420px;overflow:hidden;pointer-events:none;}.notification-viewport[aria-busy=\"true\"].svelte-1mnlykx {min-height:420px;}.placeholder-entry.svelte-1mnlykx {padding-block:12px;border-bottom:1px solid var(--border-hr);}.placeholder-heading.svelte-1mnlykx {display:flex;gap:8px;align-items:center;margin-bottom:8px;}.placeholder-avatar.svelte-1mnlykx, .placeholder-chip.svelte-1mnlykx, .placeholder-line.svelte-1mnlykx {display:block;background:var(--text);opacity:.07;border-radius:4px;}.placeholder-avatar.svelte-1mnlykx {width:24px;height:24px;border-radius:50%;}.placeholder-chip.svelte-1mnlykx {width:70px;height:24px;border-radius:20px;}.placeholder-card.svelte-1mnlykx {display:grid;gap:12px;padding:8px;background:var(--bg-input);}.placeholder-line.svelte-1mnlykx {width:90%;height:12px;}.placeholder-line.short.svelte-1mnlykx {width:55%;}"
};
function B(o, B) {
	l(B, !0), c(o, z);
	let V = () => se(ue, "$_", H), [H, fe] = ae(), U = C(B, "show", 15, !1), pe = C(B, "returnFocus", 3, null), me = C(B, "isStaleAssetReloadRequired", 3, () => !1), he = v(B, N), W = p(!0), ge = de("icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), G = p(null), K = p(null), q = p(!1), J = p(!1), Y = p(!1), X = p(0), Z = !1, _e = k("notifications-content", j, { isStale: () => Z || me()() });
	function Q() {
		y(K)?.invalidateSession(), w(Y, !0), E(X), w(q, !1);
	}
	function $(e = !0) {
		return !y(K)?.isFullscreen() && (U() && w(W, e, !0), Q(), U(!1), B.onClose(), !0);
	}
	A(() => U(), () => $());
	let ve = t(() => ({
		owner: B.pubkeyHex,
		runtime: B.rxNostr,
		relays: B.relayConfig
	}));
	m(() => {
		y(ve), oe(() => {
			y(K)?.invalidateSession(), E(X), w(q, !1), w(Y, !1), w(J, !1);
		});
	}), le(() => {
		if (!U() || y(Y)) return;
		let e = y(X);
		_e().then((t) => {
			Z || !U() || y(Y) || e !== y(X) || (t.status === "loaded" ? w(G, t.component, !0) : (w(J, !0), B.onLoadFailure?.(t)));
		});
	}), ce(() => {
		Z = !0, Q();
	});
	var ye = { invalidateSession: Q };
	{
		let r = (e) => {
			{
				let n = t(() => V()("global.close"));
				O(e, {
					className: "modal-close",
					shape: "square",
					get ariaLabel() {
						return y(n);
					},
					onClick: () => $(),
					children: (e, t) => {
						var n = P();
						let r;
						b(() => r = i(n, "", r, { "mask-image": `url("${ge}")` })), s(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		}, c = t(() => V()("notifications.title")), l = t(() => V()("notifications.description"));
		M(o, {
			onOpenChange: (e) => {
				e || $();
			},
			get title() {
				return y(c);
			},
			get description() {
				return y(l);
			},
			contentClass: "notification-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: (e) => {
				y(K)?.isFullscreen() && e.preventDefault();
			},
			onInteractOutside: (e) => {
				y(K)?.isFullscreen() && e.preventDefault();
			},
			get returnFocus() {
				return pe();
			},
			get open() {
				return U();
			},
			set open(e) {
				U(e);
			},
			get restoreFocusOnClose() {
				return y(W);
			},
			set restoreFocusOnClose(e) {
				w(W, e, !0);
			},
			footer: r,
			children: (t, r) => {
				var i = R(), o = g(i);
				let c;
				var l = g(o);
				e(l, () => y(X), (e) => {
					var t = S(), n = x(t), r = (e) => {
						var t = S(), n = x(t);
						a(n, () => y(G), (e, t) => {
							h(t(e, re(() => he, {
								show: !0,
								get presentationReady() {
									return y(q);
								},
								onClose: () => $(!1),
								onInitialReady: () => w(q, !0)
							})), (e) => w(K, e, !0), () => y(K));
						}), s(e, t);
					};
					f(n, (e) => {
						y(G) && U() && !y(Y) && e(r);
					}), s(e, t);
				}), u(o);
				var p = _(o, 2), m = (e) => {
					var t = F(), n = x(t), r = ie(n, !0), i = _(n, 2);
					O(i, {
						onClick: () => {
							w(J, !1), E(X);
						},
						children: (e, t) => {
							ee();
							var n = ne();
							b((e) => d(n, e), [() => V()("notifications.retry")]), s(e, n);
						},
						$$slots: { default: !0 }
					}), b((e) => d(r, e), [() => V()("notifications.partialFailure")]), s(e, t);
				}, v = (e) => {
					var t = L();
					te(t, 20, () => [
						0,
						1,
						2
					], D, (e, t) => {
						var n = I();
						s(e, n);
					}), u(t), s(e, t);
				};
				f(p, (e) => {
					y(J) ? e(m) : y(q) || e(v, 1);
				}), u(i), b(() => {
					T(i, "aria-busy", !y(q) && !y(J)), o.inert = !y(q), T(o, "aria-hidden", y(q) ? void 0 : "true"), c = n(o, 1, "svelte-1mnlykx", null, c, { hidden: !y(q) });
				}), s(t, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var be = r(ye);
	return fe(), be;
}
export { B as default };

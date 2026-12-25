import { D as e, E as t, T as n, Va as r, Yc as i, ua as a, zt as o } from "./App-B3jIg9zH.js";
import { At as s, B as ee, D as c, F as l, J as u, K as d, M as f, Mt as te, Nt as p, R as ne, St as m, U as h, V as g, Z as re, _t as _, a as v, dt as ie, f as ae, gt as y, ht as oe, i as b, it as x, kt as se, lt as S, mt as C, o as w, ot as T, pt as E, q as D, r as O, s as ce, t as le, ut as ue, wt as k, x as A, xt as j, yt as M, z as N } from "./index-client-B10c4WQM.js";
var P = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure"
]), F = u("<p role=\"status\"> </p> <!>", 1), I = u("<div class=\"placeholder-entry svelte-1mnlykx\"><div class=\"placeholder-heading svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-chip svelte-1mnlykx\"></span></div> <div class=\"placeholder-card svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-line svelte-1mnlykx\"></span><span class=\"placeholder-line short svelte-1mnlykx\"></span></div></div>"), L = u("<div class=\"notification-opening-placeholder svelte-1mnlykx\" aria-hidden=\"true\"></div>"), R = u("<div class=\"notification-viewport svelte-1mnlykx\"><div><!></div> <!></div>"), z = {
	hash: "svelte-1mnlykx",
	code: ".notification-dialog .dialog-content {overflow-anchor:none;}.notification-viewport.svelte-1mnlykx {position:relative;width:100%;min-width:0;}.hidden.svelte-1mnlykx {visibility:hidden;}.notification-opening-placeholder.svelte-1mnlykx {position:absolute;inset:0;min-height:420px;overflow:hidden;pointer-events:none;}.notification-viewport[aria-busy=\"true\"].svelte-1mnlykx {min-height:420px;}.placeholder-entry.svelte-1mnlykx {padding-block:12px;border-bottom:1px solid var(--border-hr);}.placeholder-heading.svelte-1mnlykx {display:flex;gap:8px;align-items:center;margin-bottom:8px;}.placeholder-avatar.svelte-1mnlykx, .placeholder-chip.svelte-1mnlykx, .placeholder-line.svelte-1mnlykx {display:block;background:var(--text);opacity:.07;border-radius:var(--radius);}.placeholder-avatar.svelte-1mnlykx {width:24px;height:24px;}.placeholder-chip.svelte-1mnlykx {width:70px;height:24px;}.placeholder-card.svelte-1mnlykx {display:grid;gap:12px;padding:8px;background:var(--bg-input);}.placeholder-line.svelte-1mnlykx {width:90%;height:12px;}.placeholder-line.short.svelte-1mnlykx {width:55%;}"
};
function B(u, B) {
	s(B, !0), f(u, z);
	let V = () => ce(i, "$_", H), [H, de] = w(), U = O(B, "show", 15, !1), et = O(B, "returnFocus", 3, null), tt = O(B, "isStaleAssetReloadRequired", 3, () => !1), nt = b(B, P), W = j(!0), G = j(_(t())), K = j(null), q = j(!1), J = j(!1), Y = j(!1), X = j(0), Z = !1, rt = n("notifications-content", e, { isStale: () => Z || tt()() });
	function Q() {
		x(K)?.invalidateSession(), M(Y, !0), m(X), M(q, !1);
	}
	function $(e = !0) {
		return !x(K)?.isFullscreen() && (U() && M(W, e, !0), Q(), U(!1), B.onClose(), !0);
	}
	a(() => U(), () => $());
	let it = k(() => ({
		owner: B.pubkeyHex,
		runtime: B.rxNostr,
		relays: B.relayConfig
	}));
	ie(() => {
		x(it), T(() => {
			x(K)?.invalidateSession(), m(X), M(q, !1), M(Y, !1), M(J, !1);
		});
	}), ue(() => {
		if (!U() || x(Y)) return;
		let e = x(X);
		T(() => x(G)) || rt().then((t) => {
			Z || !U() || x(Y) || e !== x(X) || (t.status === "loaded" ? M(G, t.component, !0) : (M(J, !0), B.onLoadFailure?.(t)));
		});
	}), le(() => {
		Z = !0, Q();
	});
	var at = {
		invalidateSession: Q,
		requestClose: function(e = !0) {
			return $(e);
		}
	};
	{
		let e = k(() => V()("notifications.title")), t = k(() => V()("notifications.description"));
		o(u, {
			onOpenChange: (e) => {
				e || $();
			},
			get title() {
				return x(e);
			},
			get description() {
				return x(t);
			},
			contentClass: "notification-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: (e) => {
				x(K)?.isFullscreen() && e.preventDefault();
			},
			onInteractOutside: (e) => {
				x(K)?.isFullscreen() && e.preventDefault();
			},
			get returnFocus() {
				return et();
			},
			get open() {
				return U();
			},
			set open(e) {
				U(e);
			},
			get restoreFocusOnClose() {
				return x(W);
			},
			set restoreFocusOnClose(e) {
				M(W, e, !0);
			},
			children: (e, t) => {
				var n = R(), i = E(n);
				let a;
				var o = E(i);
				ee(o, () => x(X), (e) => {
					var t = D(), n = C(t), r = (e) => {
						var t = D(), n = C(t);
						l(n, () => x(G), (e, t) => {
							ae(t(e, v(() => nt, {
								show: !0,
								get presentationReady() {
									return x(q);
								},
								onClose: () => $(!1),
								onInitialReady: () => M(q, !0)
							})), (e) => M(K, e, !0), () => x(K));
						}), d(e, t);
					};
					g(n, (e) => {
						x(G) && U() && !x(Y) && e(r);
					}), d(e, t);
				}), p(i);
				var s = y(i, 2), u = (e) => {
					var t = F(), n = C(t), i = oe(n, !0), a = y(n, 2);
					r(a, {
						onClick: () => {
							M(J, !1), m(X);
						},
						children: (e, t) => {
							te();
							var n = re();
							S((e) => h(n, e), [() => V()("notifications.retry")]), d(e, n);
						},
						$$slots: { default: !0 }
					}), S((e) => h(i, e), [() => V()("notifications.partialFailure")]), d(e, t);
				}, f = (e) => {
					var t = L();
					ne(t, 20, () => [
						0,
						1,
						2
					], N, (e, t) => {
						var n = I();
						d(e, n);
					}), p(t), d(e, t);
				};
				g(s, (e) => {
					x(J) ? e(u) : x(q) || e(f, 1);
				}), p(n), S(() => {
					A(n, "aria-busy", !x(q) && !x(J)), i.inert = !x(q), A(i, "aria-hidden", x(q) ? void 0 : "true"), a = c(i, 1, "svelte-1mnlykx", null, a, { hidden: !x(q) });
				}), d(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var ot = se(at);
	return de(), ot;
}
export { B as default };

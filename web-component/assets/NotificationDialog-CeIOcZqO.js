import { At as e, B as t, D as n, F as r, Ft as i, It as a, J as o, K as s, M as c, R as ee, St as l, U as u, V as d, Z as te, a as ne, dt as f, f as re, gt as p, ht as m, i as h, it as g, kt as _, lt as v, mt as y, o as b, ot as x, pt as S, q as C, r as w, s as T, t as E, ut as ie, wt as D, x as O, xt as k, yt as A, z as ae } from "./index-client-BT0G1IZp.js";
import { Y as oe } from "./create-id-CKC7oW-9.js";
import { t as se } from "./Button-9_UETx-2.js";
import { X as ce, _ as le, _t as ue, v as j } from "./App-CJLvP9Ut.js";
var M = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure"
]), N = o("<p role=\"status\"> </p> <!>", 1), P = o("<div class=\"placeholder-entry svelte-1mnlykx\"><div class=\"placeholder-heading svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-chip svelte-1mnlykx\"></span></div> <div class=\"placeholder-card svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-line svelte-1mnlykx\"></span><span class=\"placeholder-line short svelte-1mnlykx\"></span></div></div>"), F = o("<div class=\"notification-opening-placeholder svelte-1mnlykx\" aria-hidden=\"true\"></div>"), I = o("<div class=\"notification-viewport svelte-1mnlykx\"><div><!></div> <!></div>"), L = {
	hash: "svelte-1mnlykx",
	code: ".notification-dialog .dialog-content {overflow-anchor:none;}.notification-dialog.dialog[data-state=\"open\"] { animation: svelte-1mnlykx-notification-open 250ms ease-out;}\n    @keyframes svelte-1mnlykx-notification-open { from { opacity: 0; } to { opacity: 1; } }\n    @media (prefers-reduced-motion: reduce) {.notification-dialog.dialog[data-state=\"open\"] { animation: none;} }.notification-viewport.svelte-1mnlykx {position:relative;width:100%;min-width:0;}.hidden.svelte-1mnlykx {visibility:hidden;}.notification-opening-placeholder.svelte-1mnlykx {position:absolute;inset:0;min-height:420px;overflow:hidden;pointer-events:none;}.notification-viewport[aria-busy=\"true\"].svelte-1mnlykx {min-height:420px;}.placeholder-entry.svelte-1mnlykx {padding-block:12px;border-bottom:1px solid var(--border-hr);}.placeholder-heading.svelte-1mnlykx {display:flex;gap:8px;align-items:center;margin-bottom:8px;}.placeholder-avatar.svelte-1mnlykx, .placeholder-chip.svelte-1mnlykx, .placeholder-line.svelte-1mnlykx {display:block;background:var(--text);opacity:.07;border-radius:4px;}.placeholder-avatar.svelte-1mnlykx {width:24px;height:24px;border-radius:50%;}.placeholder-chip.svelte-1mnlykx {width:70px;height:24px;border-radius:20px;}.placeholder-card.svelte-1mnlykx {display:grid;gap:12px;padding:8px;background:var(--bg-input);}.placeholder-line.svelte-1mnlykx {width:90%;height:12px;}.placeholder-line.short.svelte-1mnlykx {width:55%;}"
};
function R(o, R) {
	e(R, !0), c(o, L);
	let z = () => T(oe, "$_", B), [B, V] = b(), H = w(R, "show", 15, !1), de = w(R, "returnFocus", 3, null), fe = w(R, "isStaleAssetReloadRequired", 3, () => !1), pe = h(R, M), U = k(!0), W = k(null), G = k(null), K = k(!1), q = k(!1), J = k(!1), Y = k(0), X = !1, me = le("notifications-content", j, { isStale: () => X || fe()() });
	function Z() {
		g(G)?.invalidateSession(), A(J, !0), l(Y), A(K, !1);
	}
	function he(e = !0) {
		return Q(e);
	}
	function Q(e = !0) {
		return !g(G)?.isFullscreen() && (H() && A(U, e, !0), Z(), H(!1), R.onClose(), !0);
	}
	ue(() => H(), () => Q());
	let ge = D(() => ({
		owner: R.pubkeyHex,
		runtime: R.rxNostr,
		relays: R.relayConfig
	}));
	f(() => {
		g(ge), x(() => {
			g(G)?.invalidateSession(), l(Y), A(K, !1), A(J, !1), A(q, !1);
		});
	}), ie(() => {
		if (!H() || g(J)) return;
		let e = g(Y);
		me().then((t) => {
			X || !H() || g(J) || e !== g(Y) || (t.status === "loaded" ? A(W, t.component, !0) : (A(q, !0), R.onLoadFailure?.(t)));
		});
	}), E(() => {
		X = !0, Z();
	});
	var $ = {
		invalidateSession: Z,
		requestClose: he
	};
	{
		let e = D(() => z()("notifications.title")), c = D(() => z()("notifications.description"));
		ce(o, {
			onOpenChange: (e) => {
				e || Q();
			},
			get title() {
				return g(e);
			},
			get description() {
				return g(c);
			},
			contentClass: "notification-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: (e) => {
				g(G)?.isFullscreen() && e.preventDefault();
			},
			onInteractOutside: (e) => {
				g(G)?.isFullscreen() && e.preventDefault();
			},
			get returnFocus() {
				return de();
			},
			get open() {
				return H();
			},
			set open(e) {
				H(e);
			},
			get restoreFocusOnClose() {
				return g(U);
			},
			set restoreFocusOnClose(e) {
				A(U, e, !0);
			},
			children: (e, o) => {
				var c = I(), f = S(c);
				let h;
				var _ = S(f);
				t(_, () => g(Y), (e) => {
					var t = C(), n = y(t), i = (e) => {
						var t = C(), n = y(t);
						r(n, () => g(W), (e, t) => {
							re(t(e, ne(() => pe, {
								show: !0,
								get presentationReady() {
									return g(K);
								},
								onClose: () => Q(!1),
								onInitialReady: () => A(K, !0)
							})), (e) => A(G, e, !0), () => g(G));
						}), s(e, t);
					};
					d(n, (e) => {
						g(W) && H() && !g(J) && e(i);
					}), s(e, t);
				}), a(f);
				var b = p(f, 2), x = (e) => {
					var t = N(), n = y(t), r = m(n, !0), a = p(n, 2);
					se(a, {
						onClick: () => {
							A(q, !1), l(Y);
						},
						children: (e, t) => {
							i();
							var n = te();
							v((e) => u(n, e), [() => z()("notifications.retry")]), s(e, n);
						},
						$$slots: { default: !0 }
					}), v((e) => u(r, e), [() => z()("notifications.partialFailure")]), s(e, t);
				}, w = (e) => {
					var t = F();
					ee(t, 20, () => [
						0,
						1,
						2
					], ae, (e, t) => {
						var n = P();
						s(e, n);
					}), a(t), s(e, t);
				};
				d(b, (e) => {
					g(q) ? e(x) : g(K) || e(w, 1);
				}), a(c), v(() => {
					O(c, "aria-busy", !g(K) && !g(q)), f.inert = !g(K), O(f, "aria-hidden", g(K) ? void 0 : "true"), h = n(f, 1, "svelte-1mnlykx", null, h, { hidden: !g(K) });
				}), s(e, c);
			},
			$$slots: { default: !0 }
		});
	}
	var _e = _($);
	return V(), _e;
}
export { R as default };

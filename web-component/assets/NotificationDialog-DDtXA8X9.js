import { D as e, E as t, Ja as n, T, Ut as i, _a as a, tl as o } from "./App-BWe8HNPG.js";
import { C as ee, Et as s, F, H, Ht as u, J, M, Ot as p, Pt as m, Q, R as te, Rt as ne, St as g, V as re, Vt as ie, W, Y, _t as y, a as ae, at as b, bt as oe, f as se, ht as C, i as ce, jt as S, k, mt as le, o as ue, pt as w, q, r, s as de, st as D, t as et, vt as O, x, xt as A, z, zt as f } from "./index-client-w1jwvPgF.js";
function N(e = Date.now) {
	let t = null, n = 1e400, T = p(/* @__PURE__ */ new Set());
	function i() {
		t = null, n = 1e400, s(T, /* @__PURE__ */ new Set());
	}
	return {
		isStarted: (e) => t === e,
		start(T, a) {
			t !== T && (i(), t = T, n = a ?? Math.floor(e() / 1e3));
		},
		add(e) {
			e.some((e) => !b(T).has(e)) && s(T, /* @__PURE__ */ new Set([...b(T), ...e]));
		},
		isNew: (e) => b(T).has(e.eventId) && e.createdAt >= n,
		reset: i
	};
}
var P = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"show",
	"onClose",
	"returnFocus",
	"isStaleAssetReloadRequired",
	"onLoadFailure"
]), c = Y("<p role=\"status\"> </p> <!>", 1), I = Y("<div class=\"placeholder-entry svelte-1mnlykx\"><div class=\"placeholder-heading svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-chip svelte-1mnlykx\"></span></div> <div class=\"placeholder-card svelte-1mnlykx\"><span class=\"placeholder-avatar svelte-1mnlykx\"></span><span class=\"placeholder-line svelte-1mnlykx\"></span><span class=\"placeholder-line short svelte-1mnlykx\"></span></div></div>"), L = Y("<div class=\"notification-opening-placeholder svelte-1mnlykx\" aria-hidden=\"true\"></div>"), R = Y("<div class=\"notification-viewport svelte-1mnlykx\"><div><!></div> <!></div>"), j = {
	hash: "svelte-1mnlykx",
	code: ".notification-dialog .dialog-content {overflow-anchor:none;}.notification-viewport.svelte-1mnlykx {position:relative;width:100%;min-width:0;}.hidden.svelte-1mnlykx {visibility:hidden;}.notification-opening-placeholder.svelte-1mnlykx {position:absolute;inset:0;min-height:420px;overflow:hidden;pointer-events:none;}.notification-viewport[aria-busy=\"true\"].svelte-1mnlykx {min-height:420px;}.placeholder-entry.svelte-1mnlykx {padding-block:12px;border-bottom:1px solid var(--border-hr);}.placeholder-heading.svelte-1mnlykx {display:flex;gap:8px;align-items:center;margin-bottom:8px;}.placeholder-avatar.svelte-1mnlykx, .placeholder-chip.svelte-1mnlykx, .placeholder-line.svelte-1mnlykx {display:block;background:var(--text);opacity:.07;border-radius:var(--radius);}.placeholder-avatar.svelte-1mnlykx {width:24px;height:24px;}.placeholder-chip.svelte-1mnlykx {width:70px;height:24px;}.placeholder-card.svelte-1mnlykx {display:grid;gap:12px;padding:8px;background:var(--bg-input);}.placeholder-line.svelte-1mnlykx {width:90%;height:12px;}.placeholder-line.short.svelte-1mnlykx {width:55%;}"
};
function B(Y, B) {
	f(B, !0), M(Y, j);
	let V = () => de(o, "$_", tt), [tt, nt] = ue(), l = r(B, "show", 15, !1), rt = r(B, "returnFocus", 3, null), it = r(B, "isStaleAssetReloadRequired", 3, () => !1), at = ce(B, P), U = p(!0), _ = p(g(t())), G = p(null), K = p(!1), E = p(!1), d = p(!1), v = p(0), X = !1, Z = N();
	C(() => {
		l() || D(() => Z.reset());
	});
	let ot = T("notifications-content", e, { isStale: () => X || it()() });
	function h() {
		b(G)?.invalidateSession(), s(d, !0), S(v), s(K, !1);
	}
	function $(e = !0) {
		return !b(G)?.isFullscreen() && (l() && s(U, e, !0), h(), l(!1), B.onClose(), !0);
	}
	a(() => l(), () => $());
	let st = m(() => ({
		owner: B.pubkeyHex,
		runtime: B.rxNostr,
		relays: B.relayConfig
	}));
	C(() => {
		b(st), D(() => {
			b(G)?.invalidateSession(), S(v), s(K, !1), s(d, !1), s(E, !1);
		});
	}), le(() => {
		if (!l() || b(d)) return;
		let e = b(v);
		D(() => b(_)) || ot().then((t) => {
			X || !l() || b(d) || e !== b(v) || (t.status === "loaded" ? s(_, t.component, !0) : (s(E, !0), B.onLoadFailure?.(t)));
		});
	}), et(() => {
		X = !0, h();
	});
	var ct = {
		invalidateSession: h,
		requestClose: function(e = !0) {
			return $(e);
		}
	};
	{
		let e = m(() => V()("notifications.title")), t = m(() => V()("notifications.description"));
		i(Y, {
			onOpenChange: (e) => {
				e || $();
			},
			get title() {
				return b(e);
			},
			get description() {
				return b(t);
			},
			contentClass: "notification-dialog",
			placement: "above-footer",
			initialFocus: "content",
			trapFocus: !1,
			onEscapeKeydown: (e) => {
				b(G)?.isFullscreen() && e.preventDefault();
			},
			onInteractOutside: (e) => {
				b(G)?.isFullscreen() && e.preventDefault();
			},
			get returnFocus() {
				return rt();
			},
			get open() {
				return l();
			},
			set open(e) {
				l(e);
			},
			get restoreFocusOnClose() {
				return b(U);
			},
			set restoreFocusOnClose(e) {
				s(U, e, !0);
			},
			children: (e, t) => {
				var T = R(), i = y(T);
				let a;
				var o = y(i);
				re(o, () => b(v), (e) => {
					var t = J(), n = O(t), T = (e) => {
						var t = J(), n = O(t);
						F(n, () => b(_), (e, t) => {
							se(t(e, ae(() => at, {
								get arrivals() {
									return Z;
								},
								show: !0,
								get presentationReady() {
									return b(K);
								},
								onClose: () => $(!1),
								onInitialReady: () => s(K, !0)
							})), (e) => s(G, e, !0), () => b(G));
						}), q(e, t);
					};
					H(n, (e) => {
						b(_) && l() && !b(d) && e(T);
					}), q(e, t);
				}), u(i);
				var M = A(i, 2), p = (e) => {
					var t = c(), T = O(t), i = oe(T, !0), a = A(T, 2);
					n(a, {
						onClick: () => {
							s(E, !1), S(v);
						},
						children: (e, t) => {
							ie();
							var n = Q();
							w((e) => W(n, e), [() => V()("notifications.retry")]), q(e, n);
						},
						$$slots: { default: !0 }
					}), w((e) => W(i, e), [() => V()("notifications.partialFailure")]), q(e, t);
				}, m = (e) => {
					var t = L();
					te(t, 20, () => [
						0,
						1,
						2
					], z, (e, t) => {
						var n = I();
						q(e, n);
					}), u(t), q(e, t);
				};
				H(M, (e) => {
					b(E) ? e(p) : b(K) || e(m, 1);
				}), u(T), w(() => {
					x(T, "aria-busy", !b(K) && !b(E)), ee(i, "inert", !b(K)), x(i, "aria-hidden", b(K) ? void 0 : "true"), a = k(i, 1, "svelte-1mnlykx", null, a, { hidden: !b(K) });
				}), q(e, T);
			},
			$$slots: { default: !0 }
		});
	}
	var lt = ne(ct);
	return nt(), lt;
}
export { B as default };

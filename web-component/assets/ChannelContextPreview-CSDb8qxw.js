import { ct as e, sn as t, tl as n, tn as x, wa as i } from "./App-BWe8HNPG.js";
import { Et as a, H, Ht as S, J as c, M, Ot as u, Pt as d, Rt as f, W, Y as m, _t as h, at as g, bt as _, o, pt as y, q as b, r, s, vt as C, xt as w, zt as T } from "./index-client-w1jwvPgF.js";
var E = m("<!> <span class=\"channel-name svelte-xl8smc\"> </span> <!>", 1), D = m("<p class=\"about-text svelte-xl8smc\"> </p>"), O = m("<dl class=\"meta-list svelte-xl8smc\"><div class=\"meta-row svelte-xl8smc\"><dt class=\"svelte-xl8smc\"> </dt> <dd class=\"svelte-xl8smc\"> </dd></div></dl>"), k = m("<p class=\"metadata-status svelte-xl8smc\"> </p>"), A = m("<!> <!> <!>", 1), j = {
	hash: "svelte-xl8smc",
	code: ".channel-context-preview {--preview-meta-gap: 8px;--preview-content-display: grid;--preview-content-gap: 10px;--preview-content-padding: 12px 20px 14px;}.channel-context-preview .channel-loading-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;}.channel-context-preview .channel-refreshing-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;font-size:0.82rem;}\n            .channel-context-preview .channel-loading-inline .placeholder-text\n         {padding:0;white-space:nowrap;}.channel-context-preview .channel-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.channel-name.svelte-xl8smc {min-width:0;color:var(--text-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.channel-context-preview .channel-loading-block {width:100%;padding:0;}.channel-context-preview .channel-picture {width:42px;height:42px;object-fit:cover;background:var(--dialog-bg);flex-shrink:0;}.about-text.svelte-xl8smc {margin:0;white-space:pre-wrap;line-height:1.45;}.metadata-status.svelte-xl8smc {margin:0;color:var(--text-muted);font-size:0.86rem;}.meta-list.svelte-xl8smc {display:grid;gap:8px;margin:0;}.meta-row.svelte-xl8smc {display:grid;gap:4px;}.meta-row.svelte-xl8smc dt:where(.svelte-xl8smc) {font-size:0.82rem;color:var(--text-muted);}.meta-row.svelte-xl8smc dd:where(.svelte-xl8smc) {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;}"
};
function l(m, l) {
	T(l, !0), M(m, j);
	let N = () => s(n, "$_", P), [P, F] = o(), I = r(l, "runtime", 19, () => ({
		phase: "ready",
		quality: null,
		source: null
	})), L = r(l, "pictureCacheEligible", 3, !1), R = u(!1), z = d(() => I().phase === "loading"), B = d(() => I().phase === "refreshing"), V = d(() => I().phase === "refresh-failed" ? N()("channelComposer.refresh_failed") : I().phase === "unavailable" ? N()("channelComposer.unavailable") : ""), v = d(() => l.channel.name?.trim() || `ID: ${l.channel.eventId}`), U = d(() => l.channel.about ? e.sanitize(l.channel.about, {
		ALLOWED_TAGS: [],
		ALLOWED_ATTR: []
	}) : ""), p = d(() => (l.channel.channelRelays ?? []).join("\n")), G = d(() => g(z) || g(B) || !!g(V) || !!g(U) || !!l.channel.picture || (l.channel.channelRelays?.length ?? 0) > 0), K = d(() => g(G) ? g(R) ? N()("channelComposer.collapse") : N()("channelComposer.expand") : N()("channelComposer.selected_label"));
	{
		let e = (e) => {
			var t = c(), n = C(t), a = (e) => {
				{
					let t = d(() => N()("channelComposer.loading"));
					i(e, {
						showLoader: !0,
						get text() {
							return g(t);
						},
						customClass: "channel-loading-inline"
					});
				}
			}, S = (e) => {
				var t = E(), n = C(t), a = (e) => {
					x(e, {
						get eventId() {
							return l.channel.eventId;
						},
						get pictureUrl() {
							return l.channel.picture;
						},
						get cacheEligible() {
							return L();
						},
						get alt() {
							return g(v);
						},
						className: "channel-picture"
					});
				};
				H(n, (e) => {
					l.channel.picture && e(a);
				});
				var S = w(n, 2), c = _(S, !0), M = w(S, 2), u = (e) => {
					{
						let t = d(() => N()("channelComposer.refreshing"));
						i(e, {
							showLoader: !0,
							get text() {
								return g(t);
							},
							customClass: "channel-refreshing-inline"
						});
					}
				};
				H(M, (e) => {
					g(B) && e(u);
				}), y(() => W(c, g(v))), b(e, t);
			};
			H(n, (e) => {
				g(z) ? e(a) : e(S, -1);
			}), b(e, t);
		}, n = (e) => {
			var t = c(), n = C(t), x = (e) => {
				{
					let t = d(() => N()("channelComposer.loading"));
					i(e, {
						showLoader: !0,
						get text() {
							return g(t);
						},
						customClass: "channel-loading-block"
					});
				}
			}, a = (e) => {
				var t = A(), n = C(t), x = (e) => {
					var t = D(), n = _(t, !0);
					y(() => W(n, g(U))), b(e, t);
				};
				H(n, (e) => {
					g(U) && e(x);
				});
				var i = w(n, 2), a = (e) => {
					var t = O(), n = h(t), x = h(n), i = _(x, !0), a = w(x, 2), H = _(a, !0);
					S(n), S(t), y((e) => {
						W(i, e), W(H, g(p));
					}, [() => N()("channelComposer.relays_label")]), b(e, t);
				};
				H(i, (e) => {
					g(p) && e(a);
				});
				var c = w(i, 2), M = (e) => {
					var t = k(), n = _(t, !0);
					y(() => W(n, g(V))), b(e, t);
				};
				H(c, (e) => {
					g(V) && e(M);
				}), b(e, t);
			};
			H(n, (e) => {
				g(z) ? e(x) : e(a, -1);
			}), b(e, t);
		}, M = d(() => N()("channelComposer.selected_label")), u = d(() => N()("channelComposer.clear"));
		t(m, {
			previewClass: "channel-context-preview",
			modeIconClass: "channel-icon",
			get modeLabel() {
				return g(M);
			},
			get expanded() {
				return g(R);
			},
			get canToggleExpand() {
				return g(G);
			},
			get toggleAriaLabel() {
				return g(K);
			},
			get clearAriaLabel() {
				return g(u);
			},
			onToggle: function() {
				g(G) && a(R, !g(R));
			},
			onClear: function() {
				l.onClear(), a(R, !1);
			},
			meta: e,
			content: n,
			$$slots: {
				meta: !0,
				content: !0
			}
		});
	}
	f(), F();
}
export { l as default };

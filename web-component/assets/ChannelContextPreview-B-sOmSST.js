import { Gc as e, Zt as t, pa as n, rn as r, st as i } from "./App-UDTR5mux.js";
import { At as a, J as o, K as s, M as c, Nt as l, U as u, V as d, gt as f, ht as p, it as m, kt as h, lt as g, mt as _, o as v, pt as y, q as b, r as x, s as S, wt as C, xt as w, yt as T } from "./index-client-B10c4WQM.js";
var E = o("<!> <span class=\"channel-name svelte-xl8smc\"> </span> <!>", 1), D = o("<p class=\"about-text svelte-xl8smc\"> </p>"), O = o("<dl class=\"meta-list svelte-xl8smc\"><div class=\"meta-row svelte-xl8smc\"><dt class=\"svelte-xl8smc\"> </dt> <dd class=\"svelte-xl8smc\"> </dd></div></dl>"), k = o("<p class=\"metadata-status svelte-xl8smc\"> </p>"), A = o("<!> <!> <!>", 1), j = {
	hash: "svelte-xl8smc",
	code: ".channel-context-preview {--preview-meta-gap: 8px;--preview-content-display: grid;--preview-content-gap: 10px;--preview-content-padding: 12px 20px 14px;}.channel-context-preview .channel-loading-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;}.channel-context-preview .channel-refreshing-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;font-size:0.82rem;}\n            .channel-context-preview .channel-loading-inline .placeholder-text\n         {padding:0;white-space:nowrap;}.channel-context-preview .channel-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.channel-name.svelte-xl8smc {min-width:0;color:var(--text-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.channel-context-preview .channel-loading-block {width:100%;padding:0;}.channel-context-preview .channel-picture {width:42px;height:42px;object-fit:cover;background:var(--dialog-bg);flex-shrink:0;}.about-text.svelte-xl8smc {margin:0;white-space:pre-wrap;line-height:1.45;}.metadata-status.svelte-xl8smc {margin:0;color:var(--text-muted);font-size:0.86rem;}.meta-list.svelte-xl8smc {display:grid;gap:8px;margin:0;}.meta-row.svelte-xl8smc {display:grid;gap:4px;}.meta-row.svelte-xl8smc dt:where(.svelte-xl8smc) {font-size:0.82rem;color:var(--text-muted);}.meta-row.svelte-xl8smc dd:where(.svelte-xl8smc) {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;}"
};
function M(o, M) {
	a(M, !0), c(o, j);
	let N = () => S(e, "$_", P), [P, F] = v(), I = x(M, "runtime", 19, () => ({
		phase: "ready",
		quality: null,
		source: null
	})), L = x(M, "pictureCacheEligible", 3, !1), R = w(!1), z = C(() => I().phase === "loading"), B = C(() => I().phase === "refreshing"), V = C(() => I().phase === "refresh-failed" ? N()("channelComposer.refresh_failed") : I().phase === "unavailable" ? N()("channelComposer.unavailable") : ""), H = C(() => M.channel.name?.trim() || `ID: ${M.channel.eventId}`), U = C(() => M.channel.about ? i.sanitize(M.channel.about, {
		ALLOWED_TAGS: [],
		ALLOWED_ATTR: []
	}) : ""), W = C(() => (M.channel.channelRelays ?? []).join("\n")), G = C(() => m(z) || m(B) || !!m(V) || !!m(U) || !!M.channel.picture || (M.channel.channelRelays?.length ?? 0) > 0), K = C(() => m(G) ? m(R) ? N()("channelComposer.collapse") : N()("channelComposer.expand") : N()("channelComposer.selected_label"));
	{
		let e = (e) => {
			var r = b(), i = _(r), a = (e) => {
				{
					let t = C(() => N()("channelComposer.loading"));
					n(e, {
						showLoader: !0,
						get text() {
							return m(t);
						},
						customClass: "channel-loading-inline"
					});
				}
			}, o = (e) => {
				var r = E(), i = _(r), a = (e) => {
					t(e, {
						get eventId() {
							return M.channel.eventId;
						},
						get pictureUrl() {
							return M.channel.picture;
						},
						get cacheEligible() {
							return L();
						},
						get alt() {
							return m(H);
						},
						className: "channel-picture"
					});
				};
				d(i, (e) => {
					M.channel.picture && e(a);
				});
				var o = f(i, 2), c = p(o, !0), l = f(o, 2), h = (e) => {
					{
						let t = C(() => N()("channelComposer.refreshing"));
						n(e, {
							showLoader: !0,
							get text() {
								return m(t);
							},
							customClass: "channel-refreshing-inline"
						});
					}
				};
				d(l, (e) => {
					m(B) && e(h);
				}), g(() => u(c, m(H))), s(e, r);
			};
			d(i, (e) => {
				m(z) ? e(a) : e(o, -1);
			}), s(e, r);
		}, i = (e) => {
			var t = b(), r = _(t), i = (e) => {
				{
					let t = C(() => N()("channelComposer.loading"));
					n(e, {
						showLoader: !0,
						get text() {
							return m(t);
						},
						customClass: "channel-loading-block"
					});
				}
			}, a = (e) => {
				var t = A(), n = _(t), r = (e) => {
					var t = D(), n = p(t, !0);
					g(() => u(n, m(U))), s(e, t);
				};
				d(n, (e) => {
					m(U) && e(r);
				});
				var i = f(n, 2), a = (e) => {
					var t = O(), n = y(t), r = y(n), i = p(r, !0), a = f(r, 2), o = p(a, !0);
					l(n), l(t), g((e) => {
						u(i, e), u(o, m(W));
					}, [() => N()("channelComposer.relays_label")]), s(e, t);
				};
				d(i, (e) => {
					m(W) && e(a);
				});
				var o = f(i, 2), c = (e) => {
					var t = k(), n = p(t, !0);
					g(() => u(n, m(V))), s(e, t);
				};
				d(o, (e) => {
					m(V) && e(c);
				}), s(e, t);
			};
			d(r, (e) => {
				m(z) ? e(i) : e(a, -1);
			}), s(e, t);
		}, a = C(() => N()("channelComposer.selected_label")), c = C(() => N()("channelComposer.clear"));
		r(o, {
			previewClass: "channel-context-preview",
			modeIconClass: "channel-icon",
			get modeLabel() {
				return m(a);
			},
			get expanded() {
				return m(R);
			},
			get canToggleExpand() {
				return m(G);
			},
			get toggleAriaLabel() {
				return m(K);
			},
			get clearAriaLabel() {
				return m(c);
			},
			onToggle: function() {
				m(G) && T(R, !m(R));
			},
			onClear: function() {
				M.onClear(), T(R, !1);
			},
			meta: e,
			content: i,
			$$slots: {
				meta: !0,
				content: !0
			}
		});
	}
	h(), F();
}
export { M as default };

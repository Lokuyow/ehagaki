import { Ct as e, Dt as t, J as n, K as r, M as i, Ot as a, Pt as o, U as s, V as c, bt as l, ft as u, ht as d, it as f, lt as p, mt as m, o as h, pt as g, q as _, r as v, s as y, vt as b } from "./index-client-CqCiFHFs.js";
import { Y as x } from "./create-id-Cd4xXLEB.js";
import { t as S } from "./LoadingPlaceholder-DxIhzhWq.js";
import { t as C } from "./purify.es-DA5PMNA4.js";
import { K as w } from "./App-DLNzR2tf.js";
import { t as T } from "./ChannelPicture-T1nZ_pwy.js";
var E = n("<!> <span class=\"channel-name svelte-xl8smc\"> </span> <!>", 1), D = n("<p class=\"about-text svelte-xl8smc\"> </p>"), O = n("<dl class=\"meta-list svelte-xl8smc\"><div class=\"meta-row svelte-xl8smc\"><dt class=\"svelte-xl8smc\"> </dt> <dd class=\"svelte-xl8smc\"> </dd></div></dl>"), k = n("<p class=\"metadata-status svelte-xl8smc\"> </p>"), A = n("<!> <!> <!>", 1), j = {
	hash: "svelte-xl8smc",
	code: ".channel-context-preview {--preview-meta-gap: 8px;--preview-content-display: grid;--preview-content-gap: 10px;--preview-content-padding: 12px 20px 14px;}.channel-context-preview .channel-loading-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;}.channel-context-preview .channel-refreshing-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;font-size:0.82rem;}\n            .channel-context-preview .channel-loading-inline .placeholder-text\n         {padding:0;white-space:nowrap;}.channel-context-preview .channel-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.channel-name.svelte-xl8smc {min-width:0;color:var(--text-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.channel-context-preview .channel-loading-block {width:100%;padding:0;}.channel-context-preview .channel-picture {width:42px;height:42px;object-fit:cover;background:var(--dialog-bg);flex-shrink:0;}.about-text.svelte-xl8smc {margin:0;white-space:pre-wrap;line-height:1.45;}.metadata-status.svelte-xl8smc {margin:0;color:var(--text-muted);font-size:0.86rem;}.meta-list.svelte-xl8smc {display:grid;gap:8px;margin:0;}.meta-row.svelte-xl8smc {display:grid;gap:4px;}.meta-row.svelte-xl8smc dt:where(.svelte-xl8smc) {font-size:0.82rem;color:var(--text-muted);}.meta-row.svelte-xl8smc dd:where(.svelte-xl8smc) {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;}"
};
function M(n, M) {
	a(M, !0), i(n, j);
	let N = () => y(x, "$_", P), [P, F] = h(), I = v(M, "runtime", 19, () => ({
		phase: "ready",
		quality: null,
		source: null
	})), L = v(M, "pictureCacheEligible", 3, !1), R = l(!1), z = e(() => I().phase === "loading"), B = e(() => I().phase === "refreshing"), V = e(() => I().phase === "refresh-failed" ? N()("channelComposer.refresh_failed") : I().phase === "unavailable" ? N()("channelComposer.unavailable") : ""), H = e(() => M.channel.name?.trim() || `ID: ${M.channel.eventId}`), U = e(() => M.channel.about ? C.sanitize(M.channel.about, {
		ALLOWED_TAGS: [],
		ALLOWED_ATTR: []
	}) : ""), W = e(() => (M.channel.channelRelays ?? []).join("\n")), G = e(() => f(z) || f(B) || !!f(V) || !!f(U) || !!M.channel.picture || (M.channel.channelRelays?.length ?? 0) > 0), K = e(() => f(G) ? f(R) ? N()("channelComposer.collapse") : N()("channelComposer.expand") : N()("channelComposer.selected_label"));
	function q() {
		f(G) && b(R, !f(R));
	}
	function J() {
		M.onClear(), b(R, !1);
	}
	{
		let t = (t) => {
			var n = _(), i = g(n), a = (t) => {
				{
					let n = e(() => N()("channelComposer.loading"));
					S(t, {
						showLoader: !0,
						get text() {
							return f(n);
						},
						customClass: "channel-loading-inline"
					});
				}
			}, o = (t) => {
				var n = E(), i = g(n), a = (e) => {
					T(e, {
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
							return f(H);
						},
						className: "channel-picture"
					});
				};
				c(i, (e) => {
					M.channel.picture && e(a);
				});
				var o = d(i, 2), l = m(o, !0), u = d(o, 2), h = (t) => {
					{
						let n = e(() => N()("channelComposer.refreshing"));
						S(t, {
							showLoader: !0,
							get text() {
								return f(n);
							},
							customClass: "channel-refreshing-inline"
						});
					}
				};
				c(u, (e) => {
					f(B) && e(h);
				}), p(() => s(l, f(H))), r(t, n);
			};
			c(i, (e) => {
				f(z) ? e(a) : e(o, -1);
			}), r(t, n);
		}, i = (t) => {
			var n = _(), i = g(n), a = (t) => {
				{
					let n = e(() => N()("channelComposer.loading"));
					S(t, {
						showLoader: !0,
						get text() {
							return f(n);
						},
						customClass: "channel-loading-block"
					});
				}
			}, l = (e) => {
				var t = A(), n = g(t), i = (e) => {
					var t = D(), n = m(t, !0);
					p(() => s(n, f(U))), r(e, t);
				};
				c(n, (e) => {
					f(U) && e(i);
				});
				var a = d(n, 2), l = (e) => {
					var t = O(), n = u(t), i = u(n), a = m(i, !0), c = d(i, 2), l = m(c, !0);
					o(n), o(t), p((e) => {
						s(a, e), s(l, f(W));
					}, [() => N()("channelComposer.relays_label")]), r(e, t);
				};
				c(a, (e) => {
					f(W) && e(l);
				});
				var h = d(a, 2), _ = (e) => {
					var t = k(), n = m(t, !0);
					p(() => s(n, f(V))), r(e, t);
				};
				c(h, (e) => {
					f(V) && e(_);
				}), r(e, t);
			};
			c(i, (e) => {
				f(z) ? e(a) : e(l, -1);
			}), r(t, n);
		}, a = e(() => N()("channelComposer.selected_label")), l = e(() => N()("channelComposer.clear"));
		w(n, {
			previewClass: "channel-context-preview",
			modeIconClass: "channel-icon",
			get modeLabel() {
				return f(a);
			},
			get expanded() {
				return f(R);
			},
			get canToggleExpand() {
				return f(G);
			},
			get toggleAriaLabel() {
				return f(K);
			},
			get clearAriaLabel() {
				return f(l);
			},
			onToggle: q,
			onClear: J,
			meta: t,
			content: i,
			$$slots: {
				meta: !0,
				content: !0
			}
		});
	}
	t(), F();
}
export { M as default };

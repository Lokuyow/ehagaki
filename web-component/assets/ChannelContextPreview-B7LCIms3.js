import { At as e, It as t, J as n, K as r, M as i, U as a, V as o, gt as s, ht as c, it as l, kt as u, lt as d, mt as f, o as p, pt as m, q as h, r as g, s as _, wt as v, xt as y, yt as b } from "./index-client-BT0G1IZp.js";
import { Y as x } from "./create-id-CKC7oW-9.js";
import { t as S } from "./LoadingPlaceholder-B958_92K.js";
import { t as C } from "./purify.es-DA5PMNA4.js";
import { Z as w } from "./App-CJLvP9Ut.js";
import { t as T } from "./ChannelPicture-PXsEs_f4.js";
var E = n("<!> <span class=\"channel-name svelte-xl8smc\"> </span> <!>", 1), D = n("<p class=\"about-text svelte-xl8smc\"> </p>"), O = n("<dl class=\"meta-list svelte-xl8smc\"><div class=\"meta-row svelte-xl8smc\"><dt class=\"svelte-xl8smc\"> </dt> <dd class=\"svelte-xl8smc\"> </dd></div></dl>"), k = n("<p class=\"metadata-status svelte-xl8smc\"> </p>"), A = n("<!> <!> <!>", 1), j = {
	hash: "svelte-xl8smc",
	code: ".channel-context-preview {--preview-meta-gap: 8px;--preview-content-display: grid;--preview-content-gap: 10px;--preview-content-padding: 12px 20px 14px;}.channel-context-preview .channel-loading-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;}.channel-context-preview .channel-refreshing-inline {width:auto;flex:0 1 auto;justify-content:flex-start;flex-wrap:nowrap;font-size:0.82rem;}\n            .channel-context-preview .channel-loading-inline .placeholder-text\n         {padding:0;white-space:nowrap;}.channel-context-preview .channel-icon {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.channel-name.svelte-xl8smc {min-width:0;color:var(--text-light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.channel-context-preview .channel-loading-block {width:100%;padding:0;}.channel-context-preview .channel-picture {width:42px;height:42px;object-fit:cover;background:var(--dialog-bg);flex-shrink:0;}.about-text.svelte-xl8smc {margin:0;white-space:pre-wrap;line-height:1.45;}.metadata-status.svelte-xl8smc {margin:0;color:var(--text-muted);font-size:0.86rem;}.meta-list.svelte-xl8smc {display:grid;gap:8px;margin:0;}.meta-row.svelte-xl8smc {display:grid;gap:4px;}.meta-row.svelte-xl8smc dt:where(.svelte-xl8smc) {font-size:0.82rem;color:var(--text-muted);}.meta-row.svelte-xl8smc dd:where(.svelte-xl8smc) {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;}"
};
function M(n, M) {
	e(M, !0), i(n, j);
	let N = () => _(x, "$_", P), [P, F] = p(), I = g(M, "runtime", 19, () => ({
		phase: "ready",
		quality: null,
		source: null
	})), L = g(M, "pictureCacheEligible", 3, !1), R = y(!1), z = v(() => I().phase === "loading"), B = v(() => I().phase === "refreshing"), V = v(() => I().phase === "refresh-failed" ? N()("channelComposer.refresh_failed") : I().phase === "unavailable" ? N()("channelComposer.unavailable") : ""), H = v(() => M.channel.name?.trim() || `ID: ${M.channel.eventId}`), U = v(() => M.channel.about ? C.sanitize(M.channel.about, {
		ALLOWED_TAGS: [],
		ALLOWED_ATTR: []
	}) : ""), W = v(() => (M.channel.channelRelays ?? []).join("\n")), G = v(() => l(z) || l(B) || !!l(V) || !!l(U) || !!M.channel.picture || (M.channel.channelRelays?.length ?? 0) > 0), K = v(() => l(G) ? l(R) ? N()("channelComposer.collapse") : N()("channelComposer.expand") : N()("channelComposer.selected_label"));
	function q() {
		l(G) && b(R, !l(R));
	}
	function J() {
		M.onClear(), b(R, !1);
	}
	{
		let e = (e) => {
			var t = h(), n = f(t), i = (e) => {
				{
					let t = v(() => N()("channelComposer.loading"));
					S(e, {
						showLoader: !0,
						get text() {
							return l(t);
						},
						customClass: "channel-loading-inline"
					});
				}
			}, u = (e) => {
				var t = E(), n = f(t), i = (e) => {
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
							return l(H);
						},
						className: "channel-picture"
					});
				};
				o(n, (e) => {
					M.channel.picture && e(i);
				});
				var u = s(n, 2), p = c(u, !0), m = s(u, 2), h = (e) => {
					{
						let t = v(() => N()("channelComposer.refreshing"));
						S(e, {
							showLoader: !0,
							get text() {
								return l(t);
							},
							customClass: "channel-refreshing-inline"
						});
					}
				};
				o(m, (e) => {
					l(B) && e(h);
				}), d(() => a(p, l(H))), r(e, t);
			};
			o(n, (e) => {
				l(z) ? e(i) : e(u, -1);
			}), r(e, t);
		}, i = (e) => {
			var n = h(), i = f(n), u = (e) => {
				{
					let t = v(() => N()("channelComposer.loading"));
					S(e, {
						showLoader: !0,
						get text() {
							return l(t);
						},
						customClass: "channel-loading-block"
					});
				}
			}, p = (e) => {
				var n = A(), i = f(n), u = (e) => {
					var t = D(), n = c(t, !0);
					d(() => a(n, l(U))), r(e, t);
				};
				o(i, (e) => {
					l(U) && e(u);
				});
				var p = s(i, 2), h = (e) => {
					var n = O(), i = m(n), o = m(i), u = c(o, !0), f = s(o, 2), p = c(f, !0);
					t(i), t(n), d((e) => {
						a(u, e), a(p, l(W));
					}, [() => N()("channelComposer.relays_label")]), r(e, n);
				};
				o(p, (e) => {
					l(W) && e(h);
				});
				var g = s(p, 2), _ = (e) => {
					var t = k(), n = c(t, !0);
					d(() => a(n, l(V))), r(e, t);
				};
				o(g, (e) => {
					l(V) && e(_);
				}), r(e, n);
			};
			o(i, (e) => {
				l(z) ? e(u) : e(p, -1);
			}), r(e, n);
		}, u = v(() => N()("channelComposer.selected_label")), p = v(() => N()("channelComposer.clear"));
		w(n, {
			previewClass: "channel-context-preview",
			modeIconClass: "channel-icon",
			get modeLabel() {
				return l(u);
			},
			get expanded() {
				return l(R);
			},
			get canToggleExpand() {
				return l(G);
			},
			get toggleAriaLabel() {
				return l(K);
			},
			get clearAriaLabel() {
				return l(p);
			},
			onToggle: q,
			onClear: J,
			meta: e,
			content: i,
			$$slots: {
				meta: !0,
				content: !0
			}
		});
	}
	u(), F();
}
export { M as default };

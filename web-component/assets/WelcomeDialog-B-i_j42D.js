import { Ct as e, Dt as t, F as n, J as r, K as i, M as a, Nt as o, Ot as s, Pt as c, U as l, Z as u, a as d, ft as f, ht as p, it as m, lt as h, mt as g, o as _, pt as v, q as y, r as b, s as x, x as S } from "./index-client-CqCiFHFs.js";
import { Y as C } from "./create-id-Cd4xXLEB.js";
import { t as w } from "./Button-CTMIHhRx.js";
import { t as T } from "./dialog-close-BcYDUwIe.js";
import { t as E } from "./appAssetUrl-ZSflQC3N.js";
import { lt as D } from "./App-DLNzR2tf.js";
import { t as O } from "./DialogWrapper-BkM7GJRd.js";
var k = r("<div class=\"welcome-content svelte-10qljse\"><div class=\"title-section svelte-10qljse\"><img alt=\"ehagaki icon\" class=\"site-icon svelte-10qljse\"/> <h2 class=\"svelte-10qljse\"> </h2></div> <p class=\"svelte-10qljse\"> </p> <pre class=\"features svelte-10qljse\"> </pre></div>"), A = {
	hash: "svelte-10qljse",
	code: ".welcome-content.svelte-10qljse {text-align:center;}.title-section.svelte-10qljse {display:flex;align-items:center;justify-content:center;gap:8px;margin:20px 0 38px 0;}.site-icon.svelte-10qljse {width:38px;height:38px;}h2.svelte-10qljse {color:var(--text-light);margin-bottom:1rem;margin:0;}p.svelte-10qljse {font-size:1.0625rem;margin-bottom:1.5rem;line-height:1.6;}.features.svelte-10qljse {text-align:start;white-space:pre-line;margin-bottom:1rem;padding-inline-start:1rem;border-radius:8px;line-height:1.6;}.welcome-dialog .get-started-btn {width:100%;height:50px;font-size:1.0625rem;}.welcome-dialog .get-started-btn:active {scale:1;}"
};
function j(r, j) {
	s(j, !0), a(r, A);
	let M = () => x(C, "$_", N), [N, P] = _(), F = b(j, "show", 15, !1), I = E("ehagaki_icon.svg");
	function L() {
		F(!1), j.onClose?.();
	}
	D(() => F(), L, !0);
	{
		let t = (e) => {
			var t = y(), r = v(t);
			{
				let e = (e, t) => {
					w(e, d(() => (t?.()).props, {
						variant: "primary",
						shape: "square",
						className: "get-started-btn",
						children: (e, t) => {
							o();
							var n = u();
							h((e) => l(n, e), [() => M()("welcomeDialog.get_started")]), i(e, n);
						},
						$$slots: { default: !0 }
					}));
				};
				n(r, () => T, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			i(e, t);
		}, a = e(() => M()("welcomeDialog.title")), s = e(() => M()("welcomeDialog.description"));
		O(r, {
			onOpenChange: (e) => !e && L(),
			get title() {
				return m(a);
			},
			get description() {
				return m(s);
			},
			contentClass: "welcome-dialog",
			initialFocus: "content",
			get open() {
				return F();
			},
			set open(e) {
				F(e);
			},
			footer: t,
			children: (e, t) => {
				var n = k(), r = f(n), a = f(r), o = p(a, 2), s = g(o, !0);
				c(r);
				var u = p(r, 2), d = g(u, !0), m = p(u, 2), _ = g(m, !0);
				c(n), h((e, t, n) => {
					S(a, "src", I), l(s, e), l(d, t), l(_, n);
				}, [
					() => M()("welcomeDialog.title"),
					() => M()("welcomeDialog.description"),
					() => M()("welcomeDialog.features")
				]), i(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	t(), P();
}
export { j as default };

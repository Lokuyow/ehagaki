import "./App-BWe8HNPG.js";
import { Et as e, H as t, Ht as n, L as h, M as i, Ot as a, Rt as o, Y as s, _t as c, at as l, mt as u, pt as d, q as f, x, zt as m } from "./index-client-w1jwvPgF.js";
import { r } from "./nip46ConnectUiUtils-BiP2PzFo.js";
var g = s("<div class=\"qr-code-svg svelte-1pb586e\" role=\"img\"></div>"), _ = s("<div class=\"qr-code-placeholder svelte-1pb586e\" aria-hidden=\"true\"></div>"), v = s("<div class=\"qr-code-frame\"><!></div>"), y = {
	hash: "svelte-1pb586e",
	code: ".qr-code-svg.svelte-1pb586e {display:flex;justify-content:center;align-items:center;width:100%;}.qr-code-svg.svelte-1pb586e svg {display:block;width:min(100%, 288px);height:auto;background:#ffffff;}.qr-code-placeholder.svelte-1pb586e {width:min(100%, 288px);aspect-ratio:1;border-radius:var(--radius);background:color-mix(in srgb, var(--text) 6%, #ffffff);}"
};
function b(s, b) {
	m(b, !0), i(s, y);
	let p = a(""), S = 0;
	u(() => {
		let t = b.value, n = ++S;
		e(p, ""), t && r(t).then((h) => {
			n === S && b.value === t && e(p, h, !0);
		}).catch(() => {
			n === S && e(p, "");
		});
	});
	var C = v(), w = c(C), T = (e) => {
		var t = g();
		h(t, () => l(p), !0), n(t), d(() => x(t, "aria-label", b.label)), f(e, t);
	}, E = (e) => {
		var t = _();
		f(e, t);
	};
	t(w, (e) => {
		l(p) ? e(T) : e(E, -1);
	}), n(C), d(() => x(C, "data-qr-value", b.value)), f(s, C), o();
}
export { b as t };

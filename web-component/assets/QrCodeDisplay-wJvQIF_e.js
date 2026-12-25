import "./App-B3jIg9zH.js";
import { At as e, J as t, K as n, L as r, M as i, Nt as a, V as o, it as s, kt as c, lt as l, pt as u, ut as d, x as f, xt as p, yt as m } from "./index-client-B10c4WQM.js";
import { r as h } from "./nip46ConnectUiUtils-DckHvRXz.js";
var g = t("<div class=\"qr-code-svg svelte-1pb586e\" role=\"img\"></div>"), _ = t("<div class=\"qr-code-placeholder svelte-1pb586e\" aria-hidden=\"true\"></div>"), v = t("<div class=\"qr-code-frame\"><!></div>"), y = {
	hash: "svelte-1pb586e",
	code: ".qr-code-svg.svelte-1pb586e {display:flex;justify-content:center;align-items:center;width:100%;}.qr-code-svg.svelte-1pb586e svg {display:block;width:min(100%, 288px);height:auto;background:#ffffff;}.qr-code-placeholder.svelte-1pb586e {width:min(100%, 288px);aspect-ratio:1;border-radius:var(--radius);background:color-mix(in srgb, var(--text) 6%, #ffffff);}"
};
function b(t, b) {
	e(b, !0), i(t, y);
	let x = p(""), S = 0;
	d(() => {
		let e = b.value, t = ++S;
		m(x, ""), e && h(e).then((n) => {
			t === S && b.value === e && m(x, n, !0);
		}).catch(() => {
			t === S && m(x, "");
		});
	});
	var C = v(), w = u(C), T = (e) => {
		var t = g();
		r(t, () => s(x), !0), a(t), l(() => f(t, "aria-label", b.label)), n(e, t);
	}, E = (e) => {
		var t = _();
		n(e, t);
	};
	o(w, (e) => {
		s(x) ? e(T) : e(E, -1);
	}), a(C), l(() => f(C, "data-qr-value", b.value)), n(t, C), c();
}
export { b as t };

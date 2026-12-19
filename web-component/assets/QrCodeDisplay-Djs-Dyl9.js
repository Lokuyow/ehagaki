import { At as e, It as t, J as n, K as r, L as i, M as a, V as o, it as s, kt as c, lt as l, pt as u, ut as d, x as f, xt as p, yt as m } from "./index-client-BT0G1IZp.js";
import "./create-id-CKC7oW-9.js";
import { r as h } from "./nip46ConnectUiUtils-BuGW6pXc.js";
var g = n("<div class=\"qr-code-svg svelte-1pb586e\" role=\"img\"></div>"), _ = n("<div class=\"qr-code-placeholder svelte-1pb586e\" aria-hidden=\"true\"></div>"), v = n("<div class=\"qr-code-frame\"><!></div>"), y = {
	hash: "svelte-1pb586e",
	code: ".qr-code-svg.svelte-1pb586e {display:flex;justify-content:center;align-items:center;width:100%;}.qr-code-svg.svelte-1pb586e svg {display:block;width:min(100%, 288px);height:auto;background:#ffffff;}.qr-code-placeholder.svelte-1pb586e {width:min(100%, 288px);aspect-ratio:1;border-radius:6px;background:color-mix(in srgb, var(--text) 6%, #ffffff);}"
};
function b(n, b) {
	e(b, !0), a(n, y);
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
		var n = g();
		i(n, () => s(x), !0), t(n), l(() => f(n, "aria-label", b.label)), r(e, n);
	}, E = (e) => {
		var t = _();
		r(e, t);
	};
	o(w, (e) => {
		s(x) ? e(T) : e(E, -1);
	}), t(C), l(() => f(C, "data-qr-value", b.value)), r(n, C), c();
}
export { b as t };

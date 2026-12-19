import { At as e, I as t, K as n, Lt as r, kt as i, mt as a, ot as o, q as s, r as c } from "./index-client-BT0G1IZp.js";
import { U as l } from "./create-id-CKC7oW-9.js";
import { o as u } from "./safe-polygon.svelte-DFUeHD-4.js";
function d(d, f) {
	e(f, !0);
	let p = c(f, "tooltip", 3, !1);
	u.create({
		id: l(() => f.id),
		virtualEl: l(() => f.virtualEl),
		ref: o(() => f.ref)
	}, o(() => p()));
	var m = s(), h = a(m);
	t(h, () => f.children ?? r), n(d, m), i();
}
export { d as t };

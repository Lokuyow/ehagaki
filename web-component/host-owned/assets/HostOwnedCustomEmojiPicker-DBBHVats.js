import { r } from "./HostOwnedComposerLiteApp-p08j50Q6.js";
import { B as t, C as n, Ct as e, Dt as i, R as a, U as d, W as f, Y as c, g, k as u, o, s, st as p, tt as m, wt as h } from "./index-client-COfeCpFh.js";
var l = t("<button type=\"button\" class=\"emoji-button svelte-1210hgo\"><img class=\"svelte-1210hgo\"/></button>"), _ = t("<div class=\"host-owned-emoji-picker svelte-1210hgo\"></div>"), v = {
	hash: "svelte-1210hgo",
	code: ".host-owned-emoji-picker.svelte-1210hgo {display:flex;flex-wrap:wrap;gap:4px;padding:8px;}.emoji-button.svelte-1210hgo {width:36px;height:36px;border:0;background:transparent;padding:4px;cursor:pointer;}.emoji-button.svelte-1210hgo img:where(.svelte-1210hgo) {width:100%;height:100%;object-fit:contain;}"
};
function y(t, d) {
	h(d, !0), n(t, v);
	let [y, b] = o();
	var x = _();
	u(x, 21, () => d.items, (r) => r.identityKey, (r, t) => {
		var n = l(), e = p(n);
		m(() => {
			g(n, "aria-label", `:${c(t).shortcode}:`), g(e, "src", c(t).src), g(e, "alt", `:${c(t).shortcode}:`);
		}), f("click", n, () => d.onSelect(c(t))), a(r, n);
	}), i(x), m((r) => g(x, "aria-label", r), [() => s(r, "$_", y)("keyboardButtonBar.custom_emoji")]), a(t, x), e(), b();
}
d(["click"]);
export { y as default };

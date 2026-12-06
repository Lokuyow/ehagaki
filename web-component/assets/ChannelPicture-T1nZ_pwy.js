import { Ct as e, D as t, Dt as n, J as r, K as i, O as a, Ot as o, V as s, bt as c, et as l, it as u, lt as d, nt as f, pt as p, q as m, r as h, vt as g, x as _ } from "./index-client-CqCiFHFs.js";
import { n as v } from "./appRuntimeEnvironment-COhOGhyf.js";
import "./create-id-Cd4xXLEB.js";
import { R as y, z as b } from "./App-DLNzR2tf.js";
var x = r("<img/>");
function S(r, S) {
	o(S, !0);
	let C = h(S, "alt", 3, ""), w = h(S, "className", 3, ""), T = v().serviceWorkerEnabled && typeof navigator < "u" && !!navigator.serviceWorker?.controller, E = c(null), D = e(() => b(S.pictureUrl) ?? ""), O = e(() => T && S.cacheEligible && u(D) ? y({
		eventId: S.eventId,
		pictureUrl: u(D),
		baseUrl: "./"
	}) ?? "" : ""), k = e(() => u(O) && u(E) !== u(O) ? u(O) : u(D));
	function A() {
		u(O) && u(k) === u(O) && g(E, u(O), !0);
	}
	var j = m(), M = p(j), N = (e) => {
		var n = x();
		d(() => {
			_(n, "src", u(k)), _(n, "alt", C()), t(n, 1, a(w()));
		}), l("error", n, A), f(n), i(e, n);
	};
	s(M, (e) => {
		u(k) && e(N);
	}), i(r, j), n();
}
export { S as t };

import { n as e } from "./appRuntimeEnvironment-BRTDAQ-3.js";
import { i as t, n, o as r, t as i } from "./ehagakiDbUpgradeState-4xmyMC1Q.js";
var a = {
	en: {
		blocked: "Another eHagaki tab has this database open. Closing that tab lets the update continue. The database will not be deleted.",
		retry: "The database update did not finish. You can try again.",
		retryButton: "Try again",
		versionError: "This database is newer than this page. Reload the page. The database will not be deleted."
	},
	ja: {
		blocked: "他のeHagakiタブがデータベースを開いています。それらのタブを閉じると更新を続けます。データベースは削除しません。",
		retry: "データベースの更新を完了できませんでした。再試行できます。",
		retryButton: "再試行",
		versionError: "このデータベースは、このページより新しいバージョンです。ページを再読み込みしてください。データベースは削除しません。"
	}
}, o = "EHAGAKI_DB_CAPABILITY_REPORT", s = "EHAGAKI_DB_UPGRADE_REQUEST", c = "ehagaki-db-gate-notice";
function l(e = window, t = {}) {
	n(() => p(e, t));
}
function u(e = indexedDB, i = r) {
	n(() => t(e, { databaseName: i }));
}
async function d(t) {
	e().serviceWorkerEnabled || await f(t) ? l() : u();
}
async function f(e) {
	return typeof navigator > "u" || !navigator.serviceWorker?.getRegistrations || e.origin !== window.location.origin ? !1 : (await navigator.serviceWorker.getRegistrations()).some((t) => {
		let n = t.active?.scriptURL ?? t.waiting?.scriptURL ?? t.installing?.scriptURL ?? "";
		return n.startsWith(e.origin) && n.endsWith("/sw.js");
	});
}
function p(e, n) {
	let r = n.databaseName ?? "eHagakiDB", a = n.indexedDb ?? e.indexedDB;
	return new Promise((l) => {
		let u = !1, d = !1, f = null, p = () => {
			u || d || (u = !0, function(e) {
				e.getElementById(c)?.remove();
			}(e.document), i(!1), l());
		}, h = e.navigator.serviceWorker, g = () => {
			u || d || (f ||= t(a, {
				databaseName: r,
				onBlocked: () => {
					m(e, "blocked"), i(!0);
				},
				onBlockedResolved: () => i(!1)
			}).then(() => {
				f = null, p();
			}).catch((t) => {
				f = null, u || (typeof t == "object" && t && "name" in t && t.name === "VersionError" ? (d = !0, m(e, "versionError")) : m(e, "retry", () => g()));
			}));
		};
		if (g(), !h || n.serviceWorkerUpgrade === !1) return;
		let _ = (e) => {
			let t = e, n = t.data;
			n?.type === "EHAGAKI_DB_CAPABILITY_PROBE" && t.source?.postMessage?.({
				type: o,
				supportedNativeVersion: 200
			}), n?.type === "EHAGAKI_DB_UPGRADE_COMPLETE" && g();
		}, v = () => {
			h.controller?.postMessage({ type: s });
		};
		h.addEventListener("message", _), h.addEventListener("controllerchange", v), v();
	});
}
function m(e, t, n) {
	let r = function(e) {
		return (e?.getItem("locale") ?? "").toLowerCase().startsWith("en") ? a.en : a.ja;
	}(e.localStorage), i = e.document.getElementById(c) ?? e.document.createElement("div");
	i.id = c, i.setAttribute("role", "alert"), i.dataset.ehagakiDbGate = t, i.style.position = "fixed", i.style.zIndex = "11000", i.style.left = "16px", i.style.right = "16px", i.style.bottom = "16px", i.style.padding = "12px 16px", i.style.borderRadius = "6px", i.style.background = "var(--dialog-bg, #fff)", i.style.color = "var(--text, #111)", i.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.28)";
	let o = t === "blocked" ? r.blocked : t === "versionError" ? r.versionError : r.retry;
	i.replaceChildren();
	let s = e.document.createElement("p");
	if (s.textContent = o, i.append(s), n && t !== "blocked") {
		let t = e.document.createElement("button");
		t.type = "button", t.textContent = r.retryButton, t.style.height = "auto", t.style.minHeight = "44px", t.style.padding = "8px 0", t.style.justifyContent = "flex-start", t.addEventListener("click", n), i.append(t);
	}
	i.isConnected || e.document.body.append(i);
}
export { d as installEhagakiDatabaseGateForRuntime };

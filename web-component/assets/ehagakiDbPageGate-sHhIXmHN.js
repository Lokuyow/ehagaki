import { n as e } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { a as t, d as n, n as r, r as i, t as a } from "./ehagakiDbUpgradeState-R5JEgrit.js";
var o = {
	en: {
		blocked: "Another eHagaki tab or window has this database open. Closing it lets the update continue. The database will not be deleted.",
		retry: "The database update did not finish. You can try again.",
		retryButton: "Try again",
		versionError: "This database is newer than this page. Reload the page. The database will not be deleted."
	},
	ja: {
		blocked: "他のタブやウィンドウのeHagakiがデータベースを開いています。それらを閉じると更新を続けます。データベースは削除しません。",
		retry: "データベースの更新を完了できませんでした。再試行できます。",
		retryButton: "再試行",
		versionError: "このデータベースは、このページより新しいバージョンです。ページを再読み込みしてください。データベースは削除しません。"
	}
}, s = "EHAGAKI_DB_CAPABILITY_REPORT", c = "EHAGAKI_DB_UPGRADE_REQUEST", l = "ehagaki-db-gate-notice";
function u(e = window, t = {}) {
	i(() => m(e, t));
}
function d(e = indexedDB, r = n) {
	i(() => t(e, { databaseName: r }));
}
async function f(t) {
	e().serviceWorkerEnabled || await p(t) ? u() : d();
}
async function p(e) {
	return typeof navigator > "u" || !navigator.serviceWorker?.getRegistrations || e.origin !== window.location.origin ? !1 : (await navigator.serviceWorker.getRegistrations()).some((t) => {
		let n = t.active?.scriptURL ?? t.waiting?.scriptURL ?? t.installing?.scriptURL ?? "";
		return n.startsWith(e.origin) && n.endsWith("/sw.js");
	});
}
function m(e, n) {
	let i = n.databaseName ?? "eHagakiDB", o = n.indexedDb ?? e.indexedDB;
	return new Promise((u) => {
		let d = !1, f = !1, p = null, m = () => {
			d || f || (d = !0, function(e) {
				e.getElementById(l)?.remove();
			}(e.document), a(), u());
		}, g = e.navigator.serviceWorker, _ = () => {
			d || f || (p ||= t(o, {
				databaseName: i,
				onBlocked: () => {
					h(e, "blocked"), r(!0);
				},
				onBlockedResolved: () => r(!1)
			}).then(() => {
				p = null, m();
			}).catch((t) => {
				p = null, d || (typeof t == "object" && t && "name" in t && t.name === "VersionError" ? (f = !0, h(e, "versionError")) : h(e, "retry", () => _()));
			}));
		};
		if (_(), !g || n.serviceWorkerUpgrade === !1) return;
		let v = (e) => {
			let t = e, n = t.data;
			n?.type === "EHAGAKI_DB_CAPABILITY_PROBE" && t.source?.postMessage?.({
				type: s,
				supportedNativeVersion: 200
			}), n?.type === "EHAGAKI_DB_UPGRADE_COMPLETE" && _();
		}, y = () => {
			g.controller?.postMessage({ type: c });
		};
		g.addEventListener("message", v), g.addEventListener("controllerchange", y), y();
	});
}
function h(e, t, n) {
	let r = function(e) {
		return (e?.getItem("locale") ?? "").toLowerCase().startsWith("en") ? o.en : o.ja;
	}(e.localStorage), i = e.document.getElementById(l) ?? e.document.createElement("div");
	i.id = l, i.setAttribute("role", "alert"), i.dataset.ehagakiDbGate = t, i.style.position = "fixed", i.style.zIndex = "11000", i.style.left = "16px", i.style.right = "16px", i.style.bottom = "16px", i.style.padding = "12px 16px", i.style.borderRadius = "6px", i.style.background = "var(--dialog-bg, #fff)", i.style.color = "var(--text, #111)", i.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.28)";
	let a = t === "blocked" ? r.blocked : t === "versionError" ? r.versionError : r.retry;
	i.replaceChildren();
	let s = e.document.createElement("p");
	if (s.textContent = a, i.append(s), n && t !== "blocked") {
		let t = e.document.createElement("button");
		t.type = "button", t.textContent = r.retryButton, t.style.height = "auto", t.style.minHeight = "44px", t.style.padding = "8px 0", t.style.justifyContent = "flex-start", t.addEventListener("click", n), i.append(t);
	}
	i.isConnected || e.document.body.append(i);
}
export { f as installEhagakiDatabaseGateForRuntime };

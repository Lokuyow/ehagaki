import { n as e } from "./appRuntimeEnvironment-BQmfOJHT.js";
import { a as t, n, r, s as i, t as a } from "./ehagakiDbUpgradeState-C1UFnyXz.js";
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
function u(e = window, i = {}) {
	r(() => function(e, r) {
		let i = r.databaseName ?? "eHagakiDB", o = r.indexedDb ?? e.indexedDB;
		return new Promise((l) => {
			let u = !1, d = !1, f = null, p = () => {
				u || d || (u = !0, g(e.document), a(), l());
			}, _ = e.navigator.serviceWorker, v = () => {
				u || d || (f ||= t(o, {
					databaseName: i,
					onBlocked: () => {
						h(e, "blocked"), n(!0);
					},
					onBlockedResolved: () => n(!1)
				}).then(() => {
					f = null, p();
				}).catch((t) => {
					f = null, u || (m(t) ? (d = !0, h(e, "versionError")) : h(e, "retry", () => v()));
				}));
			};
			if (v(), !_ || r.serviceWorkerUpgrade === !1) return;
			let y = (e) => {
				let t = e.data;
				t?.type === "EHAGAKI_DB_CAPABILITY_PROBE" && e.source?.postMessage?.({
					type: s,
					supportedNativeVersion: 200
				}), t?.type === "EHAGAKI_DB_UPGRADE_COMPLETE" && v();
			}, b = () => {
				_.controller?.postMessage({ type: c });
			};
			_.addEventListener("message", y), _.addEventListener("controllerchange", b), b();
		});
	}(e, i));
}
function d(e = indexedDB, n = i) {
	r(() => t(e, { databaseName: n }));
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
function m(e) {
	return typeof e == "object" && !!e && "name" in e && e.name === "VersionError";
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
function g(e) {
	e.getElementById(l)?.remove();
}
export { f as installEhagakiDatabaseGateForRuntime };

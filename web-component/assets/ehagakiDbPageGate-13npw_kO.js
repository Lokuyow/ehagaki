import { n as e } from "./appRuntimeEnvironment-DpZHE72H.js";
import { a as t, d, n, r, t as a } from "./ehagakiDbUpgradeState-DL2RKVa-.js";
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
function u(e = window, d = {}) {
	r(() => function(e, d) {
		let r = d.databaseName ?? "eHagakiDB", o = d.indexedDb ?? e.indexedDB;
		return new Promise((l) => {
			let u = !1, i = !1, f = null, p = () => {
				u || i || (u = !0, g(e.document), a(), l());
			}, _ = e.navigator.serviceWorker, v = () => {
				u || i || (f ||= t(o, {
					databaseName: r,
					onBlocked: () => {
						h(e, "blocked"), n(!0);
					},
					onBlockedResolved: () => n(!1)
				}).then(() => {
					f = null, p();
				}).catch((t) => {
					f = null, u || (m(t) ? (i = !0, h(e, "versionError")) : h(e, "retry", () => v()));
				}));
			};
			if (v(), !_ || d.serviceWorkerUpgrade === !1) return;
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
	}(e, d));
}
function i(e = indexedDB, n = d) {
	r(() => t(e, { databaseName: n }));
}
async function f(t) {
	e().serviceWorkerEnabled || await p(t) ? u() : i();
}
async function p(e) {
	return typeof navigator > "u" || !navigator.serviceWorker?.getRegistrations || e.origin !== window.location.origin ? !1 : (await navigator.serviceWorker.getRegistrations()).some((t) => {
		let d = t.active?.scriptURL ?? t.waiting?.scriptURL ?? t.installing?.scriptURL ?? "";
		return d.startsWith(e.origin) && d.endsWith("/sw.js");
	});
}
function m(e) {
	return typeof e == "object" && !!e && "name" in e && e.name === "VersionError";
}
function h(e, t, d) {
	let n = function(e) {
		return (e?.getItem("locale") ?? "").toLowerCase().startsWith("en") ? o.en : o.ja;
	}(e.localStorage), r = e.document.getElementById(l) ?? e.document.createElement("div");
	r.id = l, r.setAttribute("role", "alert"), r.dataset.ehagakiDbGate = t, r.style.position = "fixed", r.style.zIndex = "11000", r.style.left = "16px", r.style.right = "16px", r.style.bottom = "16px", r.style.padding = "12px 16px", r.style.borderRadius = "6px", r.style.background = "var(--dialog-bg, #fff)", r.style.color = "var(--text, #111)", r.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.28)";
	let a = t === "blocked" ? n.blocked : t === "versionError" ? n.versionError : n.retry;
	r.replaceChildren();
	let s = e.document.createElement("p");
	if (s.textContent = a, r.append(s), d && t !== "blocked") {
		let t = e.document.createElement("button");
		t.type = "button", t.textContent = n.retryButton, t.style.height = "auto", t.style.minHeight = "44px", t.style.padding = "8px 0", t.style.justifyContent = "flex-start", t.addEventListener("click", d), r.append(t);
	}
	r.isConnected || e.document.body.append(r);
}
function g(e) {
	e.getElementById(l)?.remove();
}
export { f as installEhagakiDatabaseGateForRuntime };

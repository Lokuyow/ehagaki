import { n as e, r as t, t as n } from "./constants-BVQOlqEc.js";
import { t as r } from "./httpUrlCandidates-Cy5u86dC.js";
function i(e) {
	return encodeURI(e.trim());
}
function a(t) {
	return e.includes(t);
}
function o(e) {
	let t = e.toLowerCase();
	return n.some((e) => t.endsWith(e));
}
function s(e) {
	let n = e.toLowerCase();
	return t.some((e) => n.endsWith(e));
}
function c(e) {
	try {
		let t = i(e), n = new URL(t);
		return a(n.protocol) ? n.href : null;
	} catch {
		return null;
	}
}
function l(e) {
	let t = c(e);
	if (!t) return null;
	try {
		return o(new URL(t).pathname) ? t : null;
	} catch {
		return null;
	}
}
function u(e) {
	let t = c(e);
	if (!t) return null;
	try {
		return s(new URL(t).pathname) ? t : null;
	} catch {
		return null;
	}
}
function d(e) {
	return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}
function f(e) {
	return !e || /[\s\n\u3000]/.test(e) || r(e);
}
function p(e, t = {}) {
	let { collapseEmptyLines: n = !1, maxConsecutiveEmptyLines: r = 2 } = t, i = d(e);
	if (n) {
		let e = RegExp(`\\n{${r + 2},}`, "g");
		i = i.replace(e, "\n".repeat(r + 1));
	}
	let a = i.split("\n");
	return a.length > 0 && a[a.length - 1] === "" && (a = a.slice(0, -1)), a.length === 1 && a[0] === "" && (a = []), {
		normalized: i,
		lines: a
	};
}
function m(e) {
	return e.join("\n");
}
async function h(e, t = "", n, r) {
	await g(e, t, n, r);
}
async function g(e, t = "", n, r) {
	try {
		let r = n ?? navigator;
		if (r?.clipboard && typeof r.clipboard.writeText == "function") return await r.clipboard.writeText(e), console.log(`${t} copied to clipboard`), !0;
	} catch (e) {
		console.error(`Failed to copy ${t}:`, e);
	}
	return _(e, t, r);
}
async function _(e, t = "", n) {
	let r = (n ?? window)?.document ?? document, i = r.createElement("textarea");
	try {
		let n = r.activeElement, a = (n instanceof HTMLElement ? n : null)?.closest("dialog, [role='dialog'], .dialog") ?? r.body;
		if (i.value = e, i.style.position = "fixed", i.style.left = "-9999px", i.style.top = "0", i.setAttribute("readonly", "true"), a.appendChild(i), i.focus(), i.select(), r.execCommand && r.execCommand("copy")) return console.log(`${t} copied to clipboard (fallback)`), !0;
		throw Error("fallback_copy_failed");
	} catch (e) {
		return console.warn(`Failed to copy ${t} (both clipboard API and fallback failed):`, e), !1;
	} finally {
		i.remove();
	}
}
function v(e) {
	if (!e) return [];
	let t = Array.from(e.items ?? []).filter((e) => e.kind === "file").map((e) => e.getAsFile()).filter((e) => !!e);
	return t.length > 0 ? t : Array.from(e.files ?? []);
}
export { g as a, d as c, c as d, u as f, m as i, i as l, v as n, a as o, p as r, f as s, h as t, l as u };

import { i as e, n as t, r as n, t as r } from "./constants-81dMk1ua.js";
import { t as i } from "./httpUrlCandidates-Cy5u86dC.js";
function a(e) {
	return encodeURI(e.trim());
}
function o(e) {
	return n.includes(e);
}
function s(e) {
	let n = e.toLowerCase();
	return t.some((e) => n.endsWith(e));
}
function c(t) {
	let n = t.toLowerCase();
	return e.some((e) => n.endsWith(e));
}
function l(e) {
	let t = e.toLowerCase();
	return r.some((e) => t.endsWith(e));
}
function u(e) {
	try {
		let t = a(e), n = new URL(t);
		return o(n.protocol) ? n.href : null;
	} catch {
		return null;
	}
}
function d(e) {
	let t = u(e);
	if (!t) return null;
	try {
		return s(new URL(t).pathname) ? t : null;
	} catch {
		return null;
	}
}
function f(e) {
	let t = u(e);
	if (!t) return null;
	try {
		return c(new URL(t).pathname) ? t : null;
	} catch {
		return null;
	}
}
function p(e) {
	let t = u(e);
	if (!t) return null;
	try {
		return l(new URL(t).pathname) ? t : null;
	} catch {
		return null;
	}
}
function m(e) {
	return e.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}
function h(e) {
	return !e || /[\s\n\u3000]/.test(e) || i(e);
}
function g(e, t = {}) {
	let { collapseEmptyLines: n = !1, maxConsecutiveEmptyLines: r = 2 } = t, i = m(e);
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
function _(e) {
	return e.join("\n");
}
async function v(e, t = "", n, r) {
	await y(e, t, n, r);
}
async function y(e, t = "", n, r) {
	try {
		let r = n ?? navigator;
		if (r?.clipboard && typeof r.clipboard.writeText == "function") return await r.clipboard.writeText(e), console.log(`${t} copied to clipboard`), !0;
	} catch (e) {
		console.error(`Failed to copy ${t}:`, e);
	}
	return b(e, t, r);
}
async function b(e, t = "", n) {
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
function x(e) {
	if (!e) return [];
	let t = Array.from(e.items ?? []).filter((e) => e.kind === "file").map((e) => e.getAsFile()).filter((e) => !!e);
	return t.length > 0 ? t : Array.from(e.files ?? []);
}
export { y as a, m as c, d, u as f, _ as i, a as l, x as n, o, f as p, g as r, h as s, v as t, p as u };

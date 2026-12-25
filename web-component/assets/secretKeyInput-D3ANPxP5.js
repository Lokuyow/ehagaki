function e(e) {
	return e.isTrusted && !!e.inputType && e.inputType !== "insertReplacementText";
}
function t(t, n) {
	return /^\s*(nsec|ncryptsec|npub|nprofile)1/i.test(t) || e(n);
}
function n(t, n) {
	return !/^\s*(nsec|ncryptsec)1/i.test(t) || e(n);
}
function r(e, t, n) {
	let r = e.currentTarget;
	r.value !== t && !n(r.value, e) && (r.value = t);
}
function i(e, n) {
	r(e, n, t);
}
function a(e, t) {
	r(e, t, n);
}
export { a as n, i as r, e as t };

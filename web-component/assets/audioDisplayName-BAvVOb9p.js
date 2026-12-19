function e(e) {
	if (!e) return "";
	let t = e;
	try {
		t = new URL(e).pathname;
	} catch {
		t = e.split(/[?#]/)[0];
	}
	let n = t.split("/").filter(Boolean).pop();
	if (!n) return e;
	try {
		return decodeURIComponent(n);
	} catch {
		return n;
	}
}
export { e as t };

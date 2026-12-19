function e(e) {
	return e === "image" || e === "video" || e === "audio";
}
function t(e) {
	let t = String(e ?? "").trim();
	if (!t) return "";
	try {
		let e = new URL(t);
		return e.protocol !== "http:" && e.protocol !== "https:" ? "" : (e.hash = "", e.toString());
	} catch {
		return "";
	}
}
function n(e) {
	let t = String(e ?? "").trim();
	if (!t) return "";
	try {
		let e = new URL(t);
		return e.hash = "", e.toString();
	} catch {
		return t.replace(/#.*$/, "");
	}
}
function r(e) {
	let t = e.mimeType?.toLowerCase();
	if (t?.startsWith("image/")) return "image";
	if (t?.startsWith("video/")) return "video";
	if (t?.startsWith("audio/")) return "audio";
	let n = (() => {
		try {
			return new URL(e.url).pathname.toLowerCase();
		} catch {
			return e.url.toLowerCase();
		}
	})();
	return /\.(jpe?g|png|webp|gif|bmp|svg|avif)(?:$|[?#])/i.test(n) ? "image" : /\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i.test(n) ? "video" : /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)(?:$|[?#])/i.test(n) ? "audio" : "unknown";
}
export { t as i, e as n, n as r, r as t };

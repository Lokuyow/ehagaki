function e(e, { keyStorage: t = null, nosskeyAvailable: n = !0 } = {}) {
	switch (e) {
		case "nsec": return [
			"profileDialog.login_method_nsec",
			...t === "encrypted" ? ["profileDialog.key_encrypted"] : [],
			...t === "passkey" ? ["profileDialog.key_passkey"] : [],
			...t === "none" ? ["profileDialog.key_not_saved"] : []
		];
		case "nip07": return ["profileDialog.login_method_nip07"];
		case "nip46": return ["profileDialog.login_method_nip46"];
		case "nosskey": return [n ? "nosskey.badge" : "nosskey.standalone_only"];
		case "npub": return ["profileDialog.login_method_public_key"];
		case "parentClient": return ["profileDialog.login_method_parent_client"];
	}
}
export { e as t };

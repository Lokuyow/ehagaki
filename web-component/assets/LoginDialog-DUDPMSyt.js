import { Dc as te, Ec as ae, Ja as $, Sc as r, Tc as i, Ut as a, Ya as o, _a as s, ii as c, jc as l, qa as u, tl as d, ua as f, wa as p, wc as m, yi as ee } from "./App-BWe8HNPG.js";
import { $ as e, B as ne, C as re, Et as h, F as g, H, Ht as v, J, M, Ot as x, Pt as S, Q, R as w, Rt as ie, St as T, Vt as E, W as D, Y as t, _t as O, at as k, b, bt as j, et, f as se, g as A, h as N, k as P, lt as F, mt as ce, o as le, pt as I, q as L, r as R, s as ue, tt as de, vt as U, w as B, x as V, xt as _, z, zt as oe } from "./index-client-w1jwvPgF.js";
import { i as W, n as tt, r as nt, t as rt } from "./tabs-trigger-R-NxcYqj.js";
import { t as G } from "./PanelPageHeader-BSekw4i8.js";
import { n as K, t as it } from "./useOnDialogOpen.svelte-CwjL9Oc3.js";
import { t as at } from "./InfoPopoverButton-CamDggGK.js";
import { c as ot, i as st, l as ct, n as lt, o as ut, s as dt, t as en } from "./nip46ConnectUiUtils-BiP2PzFo.js";
import { t as tn } from "./QrCodeDisplay-BRJytBa7.js";
import { n as nn, r as rn } from "./secretKeyInput-D3ANPxP5.js";
import { n as an, t as on } from "./SecretField-CX3UNIde.js";
var sn = t("<span></span>"), q = t("<span class=\"method-description svelte-17x9ce7\"> </span>"), y = t("<span class=\"method-arrow svg-icon svelte-17x9ce7\" aria-hidden=\"true\"></span>"), Y = t("<!> <span class=\"method-text svelte-17x9ce7\"><span class=\"btn-text svelte-17x9ce7\"> </span> <!></span> <!>", 1), X = {
	hash: "svelte-17x9ce7",
	code: ".method-icon.extension.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-657874656e73696f6e5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.passkey.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-706173736b65795f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.remote-signer.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-736869656c645f6c6f636b65645f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.method-icon.parent-client.svelte-17x9ce7 {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.method-text.svelte-17x9ce7 {flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}.method-text.svelte-17x9ce7 .btn-text:where(.svelte-17x9ce7) {color:var(--text);font-size:1.05rem;font-weight:600;line-height:1.3;overflow-wrap:anywhere;}.method-description.svelte-17x9ce7 {color:var(--text-light);font-size:0.85rem;font-weight:400;line-height:1.35;overflow-wrap:anywhere;}\n\n    @media (hover: hover) and (pointer: fine) {button.login-method-card:hover:not(:disabled) .method-arrow.svelte-17x9ce7 {translate:4px 0;}\n    }.method-arrow.svelte-17x9ce7 {transition:translate var(--motion-base) var(--ease-out);flex:0 0 auto;--svg: var(--text-light);--icon-size: 24px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function cn(e, t) {
	M(e, X);
	let n = R(t, "showArrow", 3, !0);
	var r = Y(), i = U(r);
	K(i, {
		children: (e, n) => {
			var r = sn();
			I(() => P(r, 1, `method-icon svg-icon ${t.icon ?? ""}`, "svelte-17x9ce7")), L(e, r);
		},
		$$slots: { default: !0 }
	});
	var a = _(i, 2), o = O(a), s = j(o, !0), c = _(o, 2), l = (e) => {
		var n = q(), r = j(n, !0);
		I(() => D(r, t.description)), L(e, n);
	};
	H(c, (e) => {
		t.description && e(l);
	}), v(a);
	var u = _(a, 2), d = (e) => {
		var t = y();
		L(e, t);
	};
	H(u, (e) => {
		n() && e(d);
	}), I(() => D(s, t.title)), L(e, r);
}
var ln = t("<div class=\"parent-client-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), Z = t("<div class=\"parent-client-section svelte-1tq6qf5\"><!> <!></div>"), C = {
	hash: "svelte-1tq6qf5",
	code: ".parent-client-section.svelte-1tq6qf5 {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.parent-client-login-button.loading {cursor:not-allowed;}"
}, un = t("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), dn = t("<div class=\"nip07-login-section svelte-7xpvyo\"><!> <!></div>"), er = {
	hash: "svelte-7xpvyo",
	code: ".nip07-login-section.svelte-7xpvyo {display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;gap:6px;}.nip07-login-button.loading {cursor:not-allowed;}"
}, tr = t("<div class=\"nosskey-limits-popover svelte-18w448y\"><div> </div> <div> </div> <a class=\"nosskey-site-link svelte-18w448y\" href=\"https://nosskey.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><span> </span> <span class=\"open-icon svg-icon svelte-18w448y\" aria-hidden=\"true\"></span></a></div>"), nr = t("<span class=\"nosskey-info svelte-18w448y\"><!></span>"), rr = t("<section class=\"nosskey-login-section svelte-18w448y\"><div class=\"nosskey-card-row svelte-18w448y\"><!> <!></div> <!> <!></section>"), ir = {
	hash: "svelte-18w448y",
	code: ".nosskey-login-section.svelte-18w448y {display:flex;flex-direction:column;align-items:stretch;width:100%;gap:6px;}\n\n    /* The info button sits over the card's right edge, outside the button. */.nosskey-card-row.svelte-18w448y {position:relative;display:flex;}.nosskey-info.svelte-18w448y {position:absolute;inset-block:0;inset-inline-end:6px;display:flex;align-items:center;}\n\n    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button {padding-inline-end:52px;}.nosskey-login-section .nosskey-cancel-button {align-self:center;min-width:120px;}.nosskey-limits-popover.svelte-18w448y {display:flex;flex-direction:column;gap:6px;max-width:min(320px, calc(100vw - 48px));}.nosskey-site-link.svelte-18w448y {display:inline-flex;align-items:center;align-self:flex-start;gap:4px;min-height:40px;color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px;}.open-icon.svelte-18w448y {--icon-size: 18px;background-color:currentColor;mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nosskey-login-button.loading {cursor:not-allowed;}"
}, ar = t("<!> <!>", 1), or = t("<div class=\"nostrconnect-qr-shell svelte-7ekbr8\" data-testid=\"nostrconnect-qr-code\"><!></div>"), sr = t("<div class=\"nostrconnect-qr-loading svelte-7ekbr8\"><!></div>"), cr = t("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div>"), lr = t("<div class=\"nostrconnect-relay-popover svelte-7ekbr8\"><div> </div> <div> </div> <div> </div></div>"), ur = t("<div class=\"close-icon svg-icon\" aria-hidden=\"true\"></div>"), dr = t("<div class=\"nostrconnect-relay-row svelte-7ekbr8\"><input type=\"url\" class=\"nostrconnect-relay-field svelte-7ekbr8\"/> <!></div>"), ei = t("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), ti = t("<!> <div class=\"nostrconnect-uri-card svelte-7ekbr8\"><div class=\"nostrconnect-uri svelte-7ekbr8\" data-testid=\"nostrconnect-uri\"><input type=\"text\" readonly=\"\" spellcheck=\"false\" autocomplete=\"off\" class=\"svelte-7ekbr8\"/> <!></div></div> <div class=\"section-feedback info nostrconnect-status\" role=\"status\"><!></div> <div class=\"nostrconnect-relay-settings svelte-7ekbr8\"><div class=\"nostrconnect-relay-settings-header\"><div class=\"nostrconnect-relay-settings-title-row svelte-7ekbr8\"><span class=\"nostrconnect-relay-settings-title svelte-7ekbr8\"> </span> <!></div></div> <div class=\"nostrconnect-relay-editor-list svelte-7ekbr8\"></div> <div class=\"nostrconnect-relay-editor-actions svelte-7ekbr8\"><!> <!> <!></div></div> <!>", 1), ni = t("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), ri = t("<form novalidate=\"\"><div class=\"bunker-input-row\"><div class=\"input-shell\"><input type=\"password\" placeholder=\"bunker://...\" class=\"bunker-input u-control\" required=\"\" autocomplete=\"off\"/> <!></div> <!></div> <!></form>"), ii = t("<div> </div>"), ai = t("<div class=\"remote-signer-section svelte-7ekbr8\"><!> <details class=\"remote-signer-details svelte-7ekbr8\"><summary class=\"svelte-7ekbr8\"> </summary> <!></details></div> <!>", 1), oi = {
	hash: "svelte-7ekbr8",
	code: ".remote-signer-section.svelte-7ekbr8 {display:flex;flex-direction:column;width:100%;gap:6px;}.remote-signer-panel {display:flex;flex-direction:column;gap:8px;}\n\n    /* Matches the login method cards: same surface and border. */.remote-signer-details.svelte-7ekbr8 {width:100%;box-sizing:border-box;background:var(--dialog-bg2);border:1px solid var(--border-hr);}.remote-signer-details.svelte-7ekbr8 summary:where(.svelte-7ekbr8) {padding:12px 14px;cursor:pointer;font-size:0.95rem;font-weight:600;}.nostrconnect-open-btn.loading {cursor:not-allowed;}.remote-signer-tabs {display:flex;flex-direction:column;padding:0 12px 12px;gap:10px;}.remote-signer-tab-list {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));}\n\n    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */.ehagaki-app-root .remote-signer-tab {--btn-bg: var(--dialog-bg);background:var(--btn-bg);color:var(--text-light);padding:12px 16px;border:1px solid var(--border-hr);border-bottom:2px solid var(--border-hr);font-size:0.95rem;font-weight:600;cursor:pointer;}.ehagaki-app-root .remote-signer-tab[data-state=\"active\"] {--btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);background:var(--btn-bg);color:var(--text);border-bottom-color:var(--theme);}.nostrconnect-qr-shell.svelte-7ekbr8,\n    .nostrconnect-qr-loading.svelte-7ekbr8 {width:100%;}.nostrconnect-qr-loading.svelte-7ekbr8 {min-height:320px;display:flex;align-items:center;justify-content:center;padding:16px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-uri-card.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-uri.svelte-7ekbr8 {display:flex;align-items:center;position:relative;height:44px;padding:0 48px 0 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);font-family:monospace;font-size:0.9rem;}.nostrconnect-uri.svelte-7ekbr8 input:where(.svelte-7ekbr8) {width:100%;border:none;background:transparent;font-family:inherit;font-size:inherit;outline:none;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}button.nostrconnect-copy-btn.copy {position:absolute;inset:0 0 0 auto;width:44px;min-width:44px;height:100%;flex:0 0 44px;--btn-bg: transparent;border-inline-start:1px solid var(--border-hr);z-index:1;}button.nostrconnect-copy-btn .copy-icon {width:18px;height:18px;mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.nostrconnect-relay-editor-actions.svelte-7ekbr8 {display:flex;flex-wrap:wrap;gap:6px;}.nostrconnect-relay-settings.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;padding:4px 12px 12px;background:var(--dialog-bg);border:1px solid var(--border-hr);}.nostrconnect-relay-editor-actions button.nostrconnect-relay-action {min-height:40px;}.nostrconnect-relay-settings-title-row.svelte-7ekbr8 {display:flex;align-items:center;}.nostrconnect-relay-settings-title.svelte-7ekbr8 {font-weight:600;}.nostrconnect-relay-popover.svelte-7ekbr8 {display:flex;flex-direction:column;gap:8px;}.nostrconnect-relay-editor-list.svelte-7ekbr8 {display:flex;flex-direction:column;gap:6px;}.nostrconnect-relay-row.svelte-7ekbr8 {display:flex;align-items:stretch;height:40px;.nostrconnect-remove-relay-btn {width:auto;height:auto;--btn-bg: var(--dialog-bg2);border:1px solid var(--border-hr);border-inline-start:none;opacity:1;aspect-ratio:1;.close-icon {--svg: currentColor;width:24px;height:24px;}}}.nostrconnect-relay-field.svelte-7ekbr8 {flex:1;width:auto;height:auto;min-width:0;padding:0 0.75rem;background:var(--dialog-bg2);border:1px solid var(--border-hr);font-family:monospace;font-size:0.95rem;}"
};
e(["input"]);
var si = /^\s*(nsec1|ncryptsec1)/i, ci = t("<span></span>"), li = t("<input class=\"secret-input u-control\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\" minlength=\"63\"/>"), ui = t("<div class=\"clear-input-icon svg-icon\" aria-hidden=\"true\"></div>"), di = t("<div class=\"input-shell\"><!> <!></div>"), ea = t("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>"), ta = t("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <!> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), na = t("<label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label> <label class=\"storage-option svelte-avbusb\"><input type=\"radio\" name=\"keyStorage\" class=\"svelte-avbusb\"/> </label>", 1), ra = t("<p class=\"storage-hint svelte-avbusb\"> </p>"), ia = t("<fieldset class=\"key-storage svelte-avbusb\"><legend class=\"svelte-avbusb\"> </legend> <!> <!></fieldset>"), aa = t("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPassword\" name=\"secretKeyPassword\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), oa = t("<input class=\"password-input u-control svelte-avbusb\" id=\"secretKeyPasswordConfirm\" name=\"secretKeyPasswordConfirm\" autocomplete=\"new-password\" autocapitalize=\"none\" autocorrect=\"off\" required=\"\"/>"), sa = t("<div class=\"password-fields svelte-avbusb\"><!> <!></div>"), ca = t("<div class=\"section-feedback error\" aria-live=\"polite\" role=\"alert\"> </div>"), la = t("<div><div class=\"secret-heading-row svelte-avbusb\"><!> <div class=\"secret-heading-text svelte-avbusb\"><h3 class=\"svelte-avbusb\"> </h3> <p class=\"secret-heading-hint svelte-avbusb\"> </p></div></div> <form novalidate=\"\"><div class=\"secret-input-row\"><!></div> <!> <!> <!> <!></form></div>"), ua = {
	hash: "svelte-avbusb",
	code: "\n    /* A panel that matches the login method cards above it. */.secret-key-section.svelte-avbusb,\n    .public-key-section.svelte-avbusb {display:flex;flex-direction:column;width:100%;box-sizing:border-box;gap:12px;padding:12px;background:var(--dialog-bg2);border:1px solid var(--border-hr);text-align:start;}.secret-heading-row.svelte-avbusb {display:flex;gap:12px;align-items:center;width:100%;}.secret-heading-text.svelte-avbusb {display:flex;flex-direction:column;gap:2px;min-width:0;}.secret-heading-row.svelte-avbusb h3:where(.svelte-avbusb) {margin:0;font-size:1.05rem;font-weight:600;line-height:1.3;}.secret-heading-hint.svelte-avbusb {margin:0;color:var(--text-light);font-size:0.85rem;line-height:1.35;overflow-wrap:anywhere;}.public-key-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6163636f756e745f636972636c655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.key-storage.svelte-avbusb {display:flex;flex-direction:column;gap:6px;width:100%;min-width:0;box-sizing:border-box;margin:4px 0 0;padding:0;border:none;text-align:start;}.key-storage.svelte-avbusb legend:where(.svelte-avbusb) {padding:0;margin-bottom:6px;color:var(--text-light);font-size:0.85rem;font-weight:600;}\n\n    /* Each storage choice is a selectable row; the chosen one is highlighted. */.storage-option.svelte-avbusb {display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 12px;box-sizing:border-box;background:var(--dialog-bg);border:1px solid var(--border-hr);cursor:pointer;overflow-wrap:anywhere;transition:border-color 0.15s,\n            background-color 0.15s;&:has(input:where(.svelte-avbusb):checked) {border-color:var(--theme);background:color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);}input:where(.svelte-avbusb) {flex:none;margin:0;accent-color:var(--theme);}}.key-storage.svelte-avbusb:disabled .storage-option:where(.svelte-avbusb) {cursor:default;opacity:0.6;}.storage-hint.svelte-avbusb {margin:2px 0 0;color:var(--text-light);font-size:0.85rem;}.password-fields.svelte-avbusb {display:flex;flex-direction:column;gap:8px;width:100%;}.password-input.svelte-avbusb {width:100%;min-width:0;box-sizing:border-box;font-size:1rem;padding:0.6rem;background-color:var(--btn-bg);border:none;}.secret-icon.svelte-avbusb {mask-image:var(--ehagaki-icon-6b65795f766572746963616c5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}"
};
e(["change", "input"]);
var da = t("<div><span style=\"word-break:break-all\"> </span></div>"), eo = t("<div class=\"toast npub-toast svelte-1vy8d2x\"><!> <!></div>"), to = t("<div class=\"divider svelte-1vy8d2x\"><span class=\"svelte-1vy8d2x\"> </span></div> <!>", 1), no = t("<!> <div class=\"login-body login-page svelte-1vy8d2x\"><p class=\"login-page-hint svelte-1vy8d2x\"> </p> <div><div class=\"login-method-list svelte-1vy8d2x\"><fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!> <!></fieldset> <!> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div> <fieldset class=\"existing-login-methods svelte-1vy8d2x\"><!></fieldset></div></div>", 1), ro = t("<!> <!>", 1), io = {
	hash: "svelte-1vy8d2x",
	code: ".existing-login-methods.svelte-1vy8d2x {display:contents;}.login-method-list.svelte-1vy8d2x {display:flex;flex-direction:column;gap:10px;width:100%;}\n\n    /* Each login method is a card: icon tile, name and description, arrow. */.ehagaki-app-root .login-dialog button.login-method-card {--btn-bg: var(--dialog-bg2);justify-content:flex-start;gap:12px;min-height:68px;padding:10px 12px;border:1px solid var(--border-hr);color:var(--text);text-align:start;transition:border-color 0.15s,\n            background-color 0.15s;}\n\n    @media (hover: hover) and (pointer: fine) {.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled) {border-color:var(--theme);background-color:color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);}\n    }.ehagaki-app-root .login-dialog button.login-method-card:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}\n\n    /* A method that cannot be used here is shown small and gray. */.ehagaki-app-root .login-dialog button.login-method-card.unavailable {--btn-bg: transparent;min-height:56px;border-style:dashed;opacity:1;}.login-dialog button.login-method-card.unavailable .icon-tile {background:var(--dialog-bg2);}.login-dialog button.login-method-card.unavailable .method-icon {--svg: var(--text-light);}.login-dialog button.login-method-card.unavailable .btn-text {color:var(--text-light);font-size:0.95rem;}.login-dialog form {width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;}\n\n    /* トースト用スタイル */.toast.svelte-1vy8d2x {position:fixed;top:0px;left:50%;translate:-50% 0;display:flex;width:100%;max-width:500px;background:var(--dialog-bg);color:var(--text);border-radius:0 0 var(--radius) var(--radius);z-index:101;font-family:monospace;font-size:1rem;line-height:1.2;word-break:break-all;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 14px 14px;margin-bottom:8px;}\n    @keyframes svelte-1vy8d2x-toast-fadein {\n        from {\n            opacity: 0;\n            translate: -50% -10px;\n        }\n        to {\n            opacity: 0.98;\n            translate: -50% 0;\n        }\n    }\n\n    /* Shared by the login method sections in ./login/. */.login-dialog .parent-client-feedback,\n    .login-dialog .section-feedback {font-size:0.95rem;text-align:center;}.login-dialog .parent-client-feedback.info,\n    .login-dialog .section-feedback.info {color:var(--text-light);}.login-dialog .parent-client-feedback.error,\n    .login-dialog .section-feedback.error {background:var(--balloon-error-bg, hsl(351, 99%, 96%));border:1px solid var(--balloon-error-border, hsl(351, 99%, 70%));color:var(--balloon-error-color, hsl(351, 99%, 32%));}.login-dialog .secret-input-row,\n    .login-dialog .bunker-input-row {display:flex;gap:6px;width:100%;flex:none;}.login-dialog .input-shell {position:relative;display:flex;align-items:center;flex:1;min-width:0;}.login-dialog .secret-input,\n    .login-dialog .bunker-input {font-family:monospace;font-size:1rem;padding:0.6rem 3.25rem 0.6rem 0.6rem;background-color:var(--btn-bg);border:none;flex:1;min-width:0;}.ehagaki-app-root button.clear-input-btn {position:absolute;inset:50% auto 50% auto;right:2px;transform:translateY(-50%);width:46px;min-width:46px;height:46px;min-height:46px;padding:0;display:inline-flex;align-items:center;justify-content:center;--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);flex:0 0 auto;z-index:1;}.ehagaki-app-root button.clear-input-btn:hover:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:active:not(:disabled),\n    .ehagaki-app-root button.clear-input-btn:focus-visible,\n    .ehagaki-app-root button.clear-input-btn:disabled {--btn-bg: transparent;background-color:transparent;background-image:none;border:none;color:var(--text-muted);}.ehagaki-app-root button.clear-input-btn:focus-visible {outline:2px solid var(--theme);outline-offset:2px;}.login-dialog .clear-input-icon {width:24px;height:24px;mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}\n\n    @media (max-width: 600px) {.login-dialog .bunker-input-row,\n        .login-dialog .secret-input-row {flex-direction:column;}\n    }.login-body.svelte-1vy8d2x {display:flex;flex-direction:column;width:100%;}\n\n    /* ログインのページ: 余白は自分で持ち、見出し行をパネルの端まで広げる */.login-dialog.dialog-above-footer .dialog-content {align-items:stretch;padding:0;}.login-page.svelte-1vy8d2x {container-type:inline-size;padding:16px;}.login-page-hint.svelte-1vy8d2x {margin:0 0 16px;color:var(--text-light);font-size:0.9rem;}\n\n    /*\n     * パネルが広いときは、署名アプリなどの方法と鍵の入力を左右に並べ、\n     * 「または」は縦の区切りにする\n     */\n    @container (min-width: 640px) {.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) {display:grid;grid-template-columns:minmax(0, 1fr) auto minmax(0, 1fr);align-items:start;column-gap:20px;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) {flex-direction:column;align-self:stretch;width:auto;margin:0;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::before,\n        .login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x)::after {width:1px;height:auto;}.login-page.svelte-1vy8d2x .login-columns.has-key-section:where(.svelte-1vy8d2x) .divider:where(.svelte-1vy8d2x) span:where(.svelte-1vy8d2x) {padding:10px 0;}\n    }.divider.svelte-1vy8d2x {display:flex;align-items:center;text-align:center;margin:18px 0 14px;width:100%;}.divider.svelte-1vy8d2x::before,\n    .divider.svelte-1vy8d2x::after {content:\"\";flex:1;height:1px;background:var(--border-hr);}.divider.svelte-1vy8d2x span:where(.svelte-1vy8d2x) {color:var(--text-light);padding:0 12px;font-size:0.85rem;}input.u-control, button.u-control {min-height:50px;min-width:60px;width:100%;display:inline-flex;align-items:center;}\n\n    @media (min-width: 601px) {.bunker-connect-btn.u-control {width:120px;}\n    }"
};
function n(e, t) {
	oe(t, !0), M(e, io);
	let n = () => ue(d, "$_", sn), [sn, q] = le(), y = R(t, "show", 15, !1), Y = R(t, "secretKey", 15), X = R(t, "nosskeyBusy", 3, !1), ao = R(t, "isParentClientAvailable", 3, !1), oo = R(t, "isLoadingParentClient", 3, !1), so = R(t, "isNip07ExtensionAvailable", 3, !1), co = R(t, "isLoadingNip07", 3, !1), lo = R(t, "isLoadingNip46", 3, !1), uo = R(t, "isPreparingNip46NostrConnect", 3, !1), es = R(t, "isWaitingNip46NostrConnect", 3, !1), ts = R(t, "isHandshakeStartedNip46NostrConnect", 3, !1), ns = R(t, "nip46NostrConnectUri", 3, null), rs = R(t, "nip46NostrConnectErrorMessage", 3, ""), is = R(t, "initialNostrConnectRelayCandidates", 19, () => []), as = R(t, "isAddAccountMode", 3, !1), os = R(t, "onBack", 3, void 0), ss = R(t, "localNsecAuthEnabled", 3, !0), cs = R(t, "publicKeyAuthEnabled", 3, !0), ls = R(t, "passkeyStorageAvailable", 3, !1), us = S(() => !ss() && cs());
	function ds() {
		return !X() && (y(!1), t.onClose?.(), !0);
	}
	s(() => y(), ds, !0);
	let ec = new m(), tc = S(() => ec.isValid), nc = S(() => ec.npub), rc = S(() => ec.nprofile), ic = x(!1), ac = x(void 0);
	function oc() {
		k(ac)?.cleanupNostrConnectDirectOpenState();
	}
	it(() => y(), () => {
		Y("");
	}), ce(() => {
		Y() !== void 0 && ec.setNsec(k(us) && si.test(Y()) ? "" : Y());
	});
	var sc = { requestClose: function() {
		return !y() || ds();
	} }, cc = ro(), lc = U(cc), uc = (e) => {
		var t = eo(), n = O(t), r = (e) => {
			var t = da(), n = O(t), r = j(n, !0);
			v(t), I(() => D(r, k(nc))), L(e, t);
		};
		H(n, (e) => {
			k(nc) && e(r);
		});
		var i = _(n, 2), a = (e) => {
			var t = da(), n = O(t), r = j(n, !0);
			v(t), I(() => D(r, k(rc))), L(e, t);
		};
		H(i, (e) => {
			k(rc) && e(a);
		}), v(t), L(e, t);
	};
	H(lc, (e) => {
		(k(nc) || k(rc)) && e(uc);
	});
	var dc = _(lc, 2);
	{
		let e = S(() => as() ? n()("loginDialog.add_account_title") : ss() ? n()("loginDialog.input_secret") : n()("app.login")), s = S(() => as() ? n()("loginDialog.add_account_hint") : ss() ? n()("loginDialog.hint_input_secret") : n()("loginDialog.login_methods_hint"));
		a(dc, {
			onOpenChange: (e) => !e && ds(),
			onInteractOutside: (e) => {
				X() && e.preventDefault();
			},
			onEscapeKeydown: (e) => {
				X() && e.preventDefault();
			},
			get title() {
				return k(e);
			},
			get description() {
				return k(s);
			},
			contentClass: "login-dialog",
			placement: "above-footer",
			panelHeight: "content",
			get open() {
				return y();
			},
			set open(e) {
				y(e);
			},
			children: (e, a) => {
				var s = no(), m = U(s), sn = (e) => {
					{
						let t = S(() => n()("loginDialog.add_account_title")), r = S(() => n()("loginDialog.back_to_profile"));
						G(e, {
							get title() {
								return k(t);
							},
							get onBack() {
								return os();
							},
							get backLabel() {
								return k(r);
							}
						});
					}
				}, q = (e) => {
					{
						let t = S(() => n()("app.login"));
						G(e, { get title() {
							return k(t);
						} });
					}
				};
				H(m, (e) => {
					as() ? e(sn) : e(q, -1);
				});
				var da = _(m, 2), eo = O(da), ro = j(eo, !0), io = _(eo, 2);
				let ds;
				var ec = O(io), nc = O(ec), rc = O(nc), sc = (e) => {
					(function(e, t) {
						oe(t, !0), M(e, C);
						let n = () => ue(d, "$_", r), [r, i] = le(), a = R(t, "isLoadingParentClient", 3, !1), o = x("");
						it(() => t.open, () => {
							h(o, "");
						});
						var s = Z(), c = O(s);
						{
							let e = S(() => a() ? "loading" : "");
							$(c, {
								shape: "square",
								get className() {
									return `parent-client-login-button login-method-card u-control ${k(e) ?? ""}`;
								},
								onClick: async function() {
									t.onBeforeLogin?.(), h(o, "");
									let e = await t.onParentClientLogin?.();
									e && h(o, function(e) {
										switch (e) {
											case "parent_client_not_available": return n()("loginDialog.parent_client_not_available");
											case "parent_client_timeout": return n()("loginDialog.parent_client_timeout");
											case "parent_client_auth_rejected": return n()("loginDialog.parent_client_auth_rejected");
											case "parent_client_not_logged_in": return n()("loginDialog.parent_client_not_logged_in");
											case "parent_client_disconnected": return n()("loginDialog.parent_client_disconnected");
											case "parent_client_invalid_response": return n()("loginDialog.parent_client_invalid_response");
											case "parent_client_auth_error": return n()("loginDialog.parent_client_auth_error");
											default: return e.startsWith("parent_client_") ? n()("loginDialog.parent_client_auth_error") : e;
										}
									}(e), !0);
								},
								get disabled() {
									return a();
								},
								children: (e, t) => {
									var r = J(), i = U(r), o = (e) => {
										p(e, {
											text: !0,
											showLoader: !0
										});
									}, s = (e) => {
										{
											let t = S(() => n()("loginDialog.login_with_parent_client")), r = S(() => n()("loginDialog.parent_client_hint"));
											cn(e, {
												icon: "parent-client",
												get title() {
													return k(t);
												},
												get description() {
													return k(r);
												}
											});
										}
									};
									H(i, (e) => {
										a() ? e(o) : e(s, -1);
									}), L(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						var l = _(c, 2), u = (e) => {
							var t = ln(), n = j(t, !0);
							I(() => D(n, k(o))), L(e, t);
						};
						H(l, (e) => {
							k(o) && e(u);
						}), v(s), L(e, s), ie(), i();
					})(e, {
						get open() {
							return y();
						},
						get isLoadingParentClient() {
							return oo();
						},
						get onParentClientLogin() {
							return t.onParentClientLogin;
						},
						onBeforeLogin: oc
					});
				};
				H(rc, (e) => {
					ao() && e(sc);
				}), function(e, t) {
					oe(t, !0), M(e, er);
					let n = () => ue(d, "$_", r), [r, i] = le(), a = R(t, "isNip07Available", 3, !1), o = R(t, "isLoadingNip07", 3, !1), s = x("");
					it(() => t.open, () => {
						h(s, "");
					});
					var c = dn(), l = O(c);
					{
						let e = S(() => o() ? "loading" : ""), r = S(() => !a() && !o() ? "unavailable" : ""), i = S(() => o() || !a());
						$(l, {
							shape: "square",
							get className() {
								return `nip07-login-button login-method-card u-control ${k(e) ?? ""} ${k(r) ?? ""}`;
							},
							onClick: async function() {
								t.onBeforeLogin?.(), h(s, "");
								let e = await t.onNip07Login?.();
								e && h(s, function(e) {
									switch (e) {
										case "nip07_not_available": return n()("loginDialog.extension_not_found");
										case "nip07_auth_error": return n()("loginDialog.extension_login_failed");
										default: return e.startsWith("nip07_") ? n()("loginDialog.extension_login_failed") : e;
									}
								}(e), !0);
							},
							get disabled() {
								return k(i);
							},
							children: (e, t) => {
								var r = J(), i = U(r), s = (e) => {
									p(e, {
										text: !0,
										showLoader: !0
									});
								}, c = (e) => {
									{
										let t = S(() => n()("loginDialog.login_with_extension")), r = S(() => a() ? n()("loginDialog.extension_description") : n()("loginDialog.extension_not_found"));
										cn(e, {
											icon: "extension",
											get title() {
												return k(t);
											},
											get description() {
												return k(r);
											},
											get showArrow() {
												return a();
											}
										});
									}
								};
								H(i, (e) => {
									o() ? e(s) : e(c, -1);
								}), L(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					var u = _(l, 2), f = (e) => {
						var t = un(), n = j(t, !0);
						I(() => D(n, k(s))), L(e, t);
					};
					H(u, (e) => {
						k(s) && e(f);
					}), v(c), L(e, c), ie(), i();
				}(_(rc, 2), {
					get open() {
						return y();
					},
					get isNip07Available() {
						return so();
					},
					get isLoadingNip07() {
						return co();
					},
					get onNip07Login() {
						return t.onNip07Login;
					},
					onBeforeLogin: oc
				}), v(nc);
				var cc = _(nc, 2), lc = (e) => {
					{
						let n = S(() => X() || co() || lo() || k(ic));
						(function(e, t) {
							oe(t, !0), M(e, ir);
							let n = () => ue(d, "$_", r), [r, i] = le(), a = R(t, "nosskeyBusy", 3, !1), o = R(t, "disabled", 3, !1);
							var s = rr(), c = O(s), l = O(c);
							{
								let e = S(() => a() ? "loading" : "");
								$(l, {
									shape: "square",
									get className() {
										return `nosskey-login-button login-method-card u-control ${k(e) ?? ""}`;
									},
									onClick: () => void t.onNosskeyLogin?.(),
									get disabled() {
										return o();
									},
									children: (e, t) => {
										var r = J(), i = U(r), o = (e) => {
											{
												let t = S(() => n()("nosskey.preparing"));
												p(e, {
													get text() {
														return k(t);
													},
													showLoader: !0
												});
											}
										}, s = (e) => {
											{
												let t = S(() => n()("nosskey.login")), r = S(() => n()("nosskey.login_hint"));
												cn(e, {
													icon: "passkey",
													get title() {
														return k(t);
													},
													get description() {
														return k(r);
													},
													showArrow: !1
												});
											}
										};
										H(i, (e) => {
											a() ? e(o) : e(s, -1);
										}), L(e, r);
									},
									$$slots: { default: !0 }
								});
							}
							var f = _(l, 2), m = (e) => {
								var t = nr(), r = O(t);
								{
									let e = S(() => n()("nosskey.limits_title"));
									at(r, {
										side: "top",
										sideOffset: 8,
										get ariaLabel() {
											return k(e);
										},
										children: (e, t) => {
											var r = tr(), i = O(r), a = j(i, !0), o = _(i, 2), s = j(o, !0), c = _(o, 2), l = O(c), u = j(l, !0);
											E(2), v(c), v(r), I((e, t, n) => {
												D(a, e), D(s, t), D(u, n);
											}, [
												() => n()("nosskey.limit_relay_auth"),
												() => n()("nosskey.limit_approvals"),
												() => n()("nosskey.open_site")
											]), L(e, r);
										},
										$$slots: { default: !0 }
									});
								}
								v(t), L(e, t);
							};
							H(f, (e) => {
								a() || e(m);
							}), v(c);
							var ee = _(c, 2), te = (e) => {
								$(e, {
									variant: "secondary",
									shape: "square",
									className: "nosskey-cancel-button",
									get onClick() {
										return t.onCancelNosskeyLogin;
									},
									children: (e, t) => {
										E();
										var r = Q();
										I((e) => D(r, e), [() => n()("nosskey.cancel")]), L(e, r);
									},
									$$slots: { default: !0 }
								});
							};
							H(ee, (e) => {
								a() && t.onCancelNosskeyLogin && e(te);
							});
							var ne = _(ee, 2);
							u(ne, {}), v(s), I((e) => V(s, "aria-label", e), [() => n()("nosskey.badge")]), L(e, s), ie(), i();
						})(e, {
							get nosskeyBusy() {
								return X();
							},
							get disabled() {
								return k(n);
							},
							get onNosskeyLogin() {
								return t.onNosskeyLogin;
							},
							get onCancelNosskeyLogin() {
								return t.onCancelNosskeyLogin;
							}
						});
					}
				};
				H(cc, (e) => {
					t.onNosskeyLogin && e(lc);
				});
				var uc = _(cc, 2), dc = O(uc);
				se(function(e, t) {
					oe(t, !0), M(e, oi);
					let n = () => ue(d, "$_", i), [i, a] = le(), s = R(t, "isLoadingNip46", 3, !1), l = R(t, "isPreparingNip46NostrConnect", 3, !1), u = R(t, "isWaitingNip46NostrConnect", 3, !1), f = R(t, "isHandshakeStartedNip46NostrConnect", 3, !1), m = R(t, "nip46NostrConnectUri", 3, null), te = R(t, "nip46NostrConnectErrorMessage", 3, ""), ne = R(t, "initialNostrConnectRelayCandidates", 19, () => []), ae = S(() => n()("clearInput") === "clearInput" ? "入力内容を消去" : n()("clearInput")), A = x(""), N = x("qr"), P = x(null), F = x(T([""])), G = x(null), K = x(null), nn = x(!1), rn = x(!1), an = x(!1), on, sn = x(null);
					function q() {
						on &&= (clearTimeout(on), void 0), h(sn, null), h(rn, !1);
					}
					function y() {
						q(), h(an, !1);
					}
					it(() => t.open, () => {
						h(A, ""), h(K, null), h(nn, !1), y(), h(F, en(ne().length > 0 ? [...ne()] : st()), !0), h(N, "qr"), h(P, null), queueMicrotask(() => {
							t.open && k(N) === "qr" && ea();
						});
					}), ce(() => {
						m(), h(nn, !1), y();
					}), ce(() => {
						if (typeof document > "u") return;
						function e() {
							document.visibilityState !== "visible" && q();
						}
						return document.addEventListener("visibilitychange", e), () => {
							document.removeEventListener("visibilitychange", e), y();
						};
					});
					let Y = S(() => ct(k(F))), X = S(() => k(Y).errorKey === null ? k(Y).relays.join("\n") : null), ln = S(() => k(N) === "qr" && k(Y).errorKey ? n()(k(Y).errorKey) : ""), Z = S(() => l()), C = S(() => f()), un = S(() => k(Z) || u()), dn = S(() => k(Z) || k(Y).errorKey !== null || !k(X) || !!m() && k(X) === k(P));
					ce(() => {
						k(C) && (h(an, !1), q());
					}), ce(() => {
						t.open, k(N), m(), k(un), t.open && k(N) === "qr" && m() && k(un) || y();
					});
					function er(e) {
						h(A, e.currentTarget.value, !0), h(K, null), k(G) && k(G).setCustomValidity("");
					}
					function tr() {
						k(A) && (h(A, ""), h(K, null), k(G)?.setCustomValidity(""), k(G)?.focus({ preventScroll: !0 }));
					}
					function nr(e) {
						return e.kind === "key" ? n()(e.key, e.values ? { values: e.values } : void 0) : e.kind === "hidden" ? "" : e.message;
					}
					let rr = S(() => k(K) ? nr(k(K)) : "");
					ce(() => {
						k(G)?.setCustomValidity(k(rr));
					});
					function ir(e) {
						h(K, e, !0), k(G)?.setCustomValidity(k(rr)), k(G)?.reportValidity();
					}
					async function si() {
						if (y(), h(K, null), k(G)) {
							let e = k(G).value.trim();
							if (h(A, e, !0), k(G).validity.valueMissing) {
								ir({
									kind: "key",
									key: "loginDialog.bunker_url_required"
								});
								return;
							}
							if (!r.test(e)) {
								ir({
									kind: "key",
									key: "loginDialog.bunker_invalid"
								});
								return;
							}
							k(G).setCustomValidity("");
						}
						let e = k(A).trim(), n = await t.onNip46Login?.(e);
						n && k(G) ? ir(dt(n)) : h(K, null);
					}
					function ci(e, t) {
						let n = [...k(F)];
						n[e] = t, h(F, lt(n), !0);
					}
					function li() {
						h(F, [...k(F), ""], !0);
					}
					function ui(e) {
						h(F, lt(k(F).filter((t, n) => n !== e)), !0);
					}
					function di() {
						h(F, en(st()), !0);
					}
					async function ea() {
						k(N) === "qr" && k(Y).errorKey === null && k(X) && (k(un) && t.onNostrConnectCancel?.(), h(P, k(X), !0), await t.onNostrConnectStart?.(k(Y).relays));
					}
					async function ta() {
						if (!m()) return !1;
						let e = await ee(m(), "nostrconnect");
						return h(nn, e, !0), e;
					}
					let na = S(() => te() ? function(e) {
						return nr(ot(e));
					}(te()) : ""), ra = S(() => k(N) === "qr" ? k(na) || k(ln) : "");
					var ia = { cleanupNostrConnectDirectOpenState: y }, aa = ai(), oa = U(aa), sa = O(oa);
					{
						let e = S(() => k(C) ? n()("loginDialog.nostrconnect_handshake_started") : k(an) ? n()("loginDialog.nostrconnect_opening_signer") : n()("loginDialog.nostrconnect_open")), r = S(() => k(Z) || !m() || k(an) || k(C)), i = S(() => k(Z) && !m() || k(an) || k(C) ? "loading" : "");
						$(sa, {
							type: "button",
							shape: "square",
							get ariaLabel() {
								return k(e);
							},
							onClick: function() {
								if (!m()) return;
								let e = m();
								q(), h(sn, e, !0), h(an, !0), ut(e), on = setTimeout(() => {
									on = void 0, typeof document < "u" && document.visibilityState !== "visible" ? q() : t.open && k(N) === "qr" && (l() || u()) && !k(C) && m() === e && k(sn) === e ? (h(rn, !0), on = setTimeout(() => {
										h(rn, !1), on = void 0;
									}, 6e3)) : q();
								}, 1200);
							},
							get disabled() {
								return k(r);
							},
							get className() {
								return `nostrconnect-open-btn login-method-card u-control ${k(i) ?? ""}`;
							},
							"data-testid": "nostrconnect-open-button",
							children: (e, t) => {
								var r = J(), i = U(r), a = (e) => {
									{
										let t = S(() => n()("loginDialog.nostrconnect_preparing"));
										p(e, {
											get text() {
												return k(t);
											},
											showLoader: !0
										});
									}
								}, o = (e) => {
									{
										let t = S(() => n()("loginDialog.nostrconnect_handshake_started"));
										p(e, {
											get text() {
												return k(t);
											},
											showLoader: !0
										});
									}
								}, s = (e) => {
									{
										let t = S(() => n()("loginDialog.nostrconnect_opening_signer"));
										p(e, {
											get text() {
												return k(t);
											},
											showLoader: !0
										});
									}
								}, c = (e) => {
									{
										let t = S(() => n()("loginDialog.remote_signer_title")), r = S(() => n()("loginDialog.remote_signer_description"));
										cn(e, {
											icon: "remote-signer",
											get title() {
												return k(t);
											},
											get description() {
												return k(r);
											}
										});
									}
								};
								H(i, (e) => {
									k(Z) && !m() ? e(a) : k(C) ? e(o, 1) : k(an) ? e(s, 2) : e(c, -1);
								}), L(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					var ca = _(sa, 2), la = O(ca), ua = j(la, !0), da = _(la, 2);
					g(da, () => W, (e, t) => {
						t(e, {
							get value() {
								return k(N);
							},
							onValueChange: (e) => function(e) {
								k(N) !== e && (h(N, e, !0), y(), h(P, null));
							}(e),
							class: "remote-signer-tabs",
							children: (e, t) => {
								var r = ar(), i = U(r);
								g(i, () => tt, (e, t) => {
									t(e, {
										class: "remote-signer-tab-list",
										children: (e, t) => {
											var r = ar(), i = U(r);
											g(i, () => rt, (e, t) => {
												t(e, {
													value: "qr",
													class: "remote-signer-tab",
													"data-testid": "nostrconnect-qr-tab",
													children: (e, t) => {
														E();
														var r = Q();
														I((e) => D(r, e), [() => n()("loginDialog.nostrconnect_qr_tab")]), L(e, r);
													},
													$$slots: { default: !0 }
												});
											});
											var a = _(i, 2);
											g(a, () => rt, (e, t) => {
												t(e, {
													value: "bunker",
													class: "remote-signer-tab",
													"data-testid": "nostrconnect-bunker-tab",
													children: (e, t) => {
														E();
														var r = Q();
														I((e) => D(r, e), [() => n()("loginDialog.nostrconnect_bunker_tab")]), L(e, r);
													},
													$$slots: { default: !0 }
												});
											}), L(e, r);
										},
										$$slots: { default: !0 }
									});
								});
								var a = _(i, 2), o = (e) => {
									var t = J(), r = U(t);
									g(r, () => nt, (e, t) => {
										t(e, {
											value: "qr",
											class: "remote-signer-panel nostrconnect-panel",
											children: (e, t) => {
												var r = ti(), i = U(r), a = (e) => {
													var t = or(), r = O(t);
													{
														let e = S(() => n()("loginDialog.nostrconnect_qr_alt"));
														tn(r, {
															get value() {
																return m();
															},
															get label() {
																return k(e);
															}
														});
													}
													v(t), L(e, t);
												}, o = (e) => {
													var t = sr(), n = O(t);
													p(n, {
														text: !0,
														showLoader: !0
													}), v(t), L(e, t);
												};
												H(i, (e) => {
													m() ? e(a) : k(Z) && e(o, 1);
												});
												var s = _(i, 2), c = O(s), l = O(c);
												b(l);
												var d = _(l, 2);
												{
													let e = S(() => n()("common.copySuccess")), t = S(() => k(Z) || !m()), r = S(() => k(nn) ? n()("loginDialog.nostrconnect_copied") : n()("loginDialog.nostrconnect_copy"));
													$(d, {
														type: "button",
														variant: "copy",
														shape: "square",
														contentLayout: "icon",
														onClick: ta,
														get floatingMessage() {
															return k(e);
														},
														get disabled() {
															return k(t);
														},
														className: "nostrconnect-copy-btn",
														get ariaLabel() {
															return k(r);
														},
														"data-testid": "nostrconnect-copy-button",
														children: (e, t) => {
															var n = cr();
															L(e, n);
														},
														$$slots: { default: !0 }
													});
												}
												v(c), v(s);
												var f = _(s, 2), ee = O(f), te = (e) => {
													var t = Q();
													I((e) => D(t, e), [() => n()("loginDialog.nostrconnect_preparing")]), L(e, t);
												}, ne = (e) => {
													{
														let t = S(() => n()("loginDialog.nostrconnect_opening_signer"));
														p(e, {
															get text() {
																return k(t);
															},
															showLoader: !0
														});
													}
												}, re = (e) => {
													{
														let t = S(() => n()("loginDialog.nostrconnect_handshake_started"));
														p(e, {
															get text() {
																return k(t);
															},
															showLoader: !0
														});
													}
												}, h = (e) => {
													var t = Q();
													I((e) => D(t, e), [() => n()("loginDialog.nostrconnect_waiting")]), L(e, t);
												}, g = (e) => {
													var t = Q();
													I((e) => D(t, e), [() => n()("loginDialog.nostrconnect_idle")]), L(e, t);
												};
												H(ee, (e) => {
													k(Z) ? e(te) : k(an) ? e(ne, 1) : k(C) ? e(re, 2) : u() ? e(h, 3) : e(g, -1);
												}), v(f);
												var J = _(f, 2), M = O(J), x = O(M), ie = O(x), T = j(ie, !0), ae = _(ie, 2);
												{
													let e = S(() => n()("loginDialog.nostrconnect_relay_settings_description"));
													at(ae, {
														side: "top",
														sideOffset: 8,
														get ariaLabel() {
															return k(e);
														},
														children: (e, t) => {
															var r = lr(), i = O(r), a = j(i, !0), o = _(i, 2), s = j(o, !0), c = _(o, 2), l = j(c, !0);
															v(r), I((e, t, n) => {
																D(a, e), D(s, t), D(l, n);
															}, [
																() => n()("loginDialog.nostrconnect_relay_hint"),
																() => n()("loginDialog.nostrconnect_relay_update_hint"),
																() => n()("loginDialog.nostrconnect_relay_switch_hint")
															]), L(e, r);
														},
														$$slots: { default: !0 }
													});
												}
												v(x), v(M);
												var se = _(M, 2);
												w(se, 21, () => k(F), z, (e, t, r) => {
													var i = dr(), a = O(i);
													b(a);
													var o = _(a, 2);
													{
														let e = S(() => n()("loginDialog.nostrconnect_remove_relay")), i = S(() => k(F).length === 1 && !k(t).trim());
														$(o, {
															type: "button",
															variant: "close",
															shape: "square",
															className: "nostrconnect-remove-relay-btn",
															get ariaLabel() {
																return k(e);
															},
															onClick: () => ui(r),
															get disabled() {
																return k(i);
															},
															children: (e, t) => {
																var n = ur();
																L(e, n);
															},
															$$slots: { default: !0 }
														});
													}
													v(i), I((e) => {
														B(a, k(t)), V(a, "placeholder", e);
													}, [() => n()("loginDialog.nostrconnect_relay_placeholder")]), et("input", a, (e) => ci(r, e.currentTarget.value)), L(e, i);
												}), v(se);
												var A = _(se, 2), N = O(A);
												$(N, {
													type: "button",
													variant: "primary",
													className: "nostrconnect-relay-action",
													onClick: ea,
													get disabled() {
														return k(dn);
													},
													"data-testid": "nostrconnect-regenerate",
													children: (e, t) => {
														E();
														var r = Q();
														I((e) => D(r, e), [() => n()("loginDialog.nostrconnect_generate")]), L(e, r);
													},
													$$slots: { default: !0 }
												});
												var P = _(N, 2);
												$(P, {
													type: "button",
													variant: "outline",
													className: "nostrconnect-relay-action",
													onClick: li,
													children: (e, t) => {
														E();
														var r = Q();
														I((e) => D(r, e), [() => n()("loginDialog.nostrconnect_add_relay")]), L(e, r);
													},
													$$slots: { default: !0 }
												});
												var ce = _(P, 2);
												$(ce, {
													type: "button",
													variant: "outline",
													className: "nostrconnect-relay-action",
													onClick: di,
													"data-testid": "nostrconnect-reset-relays",
													children: (e, t) => {
														E();
														var r = Q();
														I((e) => D(r, e), [() => n()("loginDialog.nostrconnect_reset_relays")]), L(e, r);
													},
													$$slots: { default: !0 }
												}), v(A), v(J);
												var le = _(J, 2), R = (e) => {
													var t = ei(), n = j(t, !0);
													I(() => D(n, k(ra))), L(e, t);
												};
												H(le, (e) => {
													k(ra) && e(R);
												}), I((e) => {
													B(l, m() || ""), V(l, "title", m() || ""), D(T, e);
												}, [() => n()("loginDialog.nostrconnect_edit_relays")]), L(e, r);
											},
											$$slots: { default: !0 }
										});
									}), L(e, t);
								}, l = (e) => {
									var t = J(), r = U(t);
									g(r, () => nt, (e, t) => {
										t(e, {
											value: "bunker",
											class: "remote-signer-panel bunker-panel",
											children: (e, t) => {
												var r = ri(), i = O(r), a = O(i), o = O(a);
												b(o), se(o, (e) => h(G, e), () => k(G));
												var l = _(o, 2), u = (e) => {
													$(e, {
														variant: "secondary",
														type: "button",
														className: "clear-input-btn",
														get ariaLabel() {
															return k(ae);
														},
														onClick: tr,
														get onmousedown() {
															return c;
														},
														get ontouchstart() {
															return c;
														},
														get disabled() {
															return s();
														},
														children: (e, t) => {
															var n = ni();
															L(e, n);
														},
														$$slots: { default: !0 }
													});
												};
												H(l, (e) => {
													k(A).length > 0 && e(u);
												}), v(a);
												var d = _(a, 2);
												{
													let e = S(() => s() ? "loading" : "");
													$(d, {
														variant: "primary",
														shape: "square",
														type: "submit",
														get disabled() {
															return s();
														},
														get className() {
															return `bunker-connect-btn u-control ${k(e) ?? ""}`;
														},
														children: (e, t) => {
															var r = J(), i = U(r), a = (e) => {
																p(e, { showLoader: !0 });
															}, o = (e) => {
																var t = Q();
																I((e) => D(t, e), [() => n()("loginDialog.bunker_connect")]), L(e, t);
															};
															H(i, (e) => {
																s() ? e(a) : e(o, -1);
															}), L(e, r);
														},
														$$slots: { default: !0 }
													});
												}
												v(i);
												var f = _(i, 2), m = (e) => {
													var t = ei(), n = j(t, !0);
													I(() => D(n, k(rr))), L(e, t);
												};
												H(f, (e) => {
													k(rr) && e(m);
												}), v(r), I(() => {
													B(o, k(A)), re(o, "disabled", s());
												}), de("submit", r, (e) => {
													e.preventDefault(), si();
												}), et("input", o, er), L(e, r);
											},
											$$slots: { default: !0 }
										});
									}), L(e, t);
								};
								H(a, (e) => {
									k(N) === "qr" ? e(o) : e(l, -1);
								}), L(e, r);
							},
							$$slots: { default: !0 }
						});
					}), v(ca), v(oa);
					var eo = _(oa, 2);
					o(eo, {
						get show() {
							return k(rn);
						},
						variant: "top-right",
						children: (e, t) => {
							var r = ii(), i = j(r, !0);
							I((e) => D(i, e), [() => n()("loginDialog.nostrconnect_direct_open_hint")]), L(e, r);
						},
						$$slots: { default: !0 }
					}), I((e) => D(ua, e), [() => n()("loginDialog.nostrconnect_input_title")]), L(e, aa);
					var to = ie(ia);
					return a(), to;
				}(dc, {
					get open() {
						return y();
					},
					get onNip46Login() {
						return t.onNip46Login;
					},
					get onNostrConnectStart() {
						return t.onNostrConnectStart;
					},
					get onNostrConnectCancel() {
						return t.onNostrConnectCancel;
					},
					get isLoadingNip46() {
						return lo();
					},
					get isPreparingNip46NostrConnect() {
						return uo();
					},
					get isWaitingNip46NostrConnect() {
						return es();
					},
					get isHandshakeStartedNip46NostrConnect() {
						return ts();
					},
					get nip46NostrConnectUri() {
						return ns();
					},
					get nip46NostrConnectErrorMessage() {
						return rs();
					},
					get initialNostrConnectRelayCandidates() {
						return is();
					}
				}), (e) => h(ac, e, !0), () => k(ac)), v(uc), v(ec);
				var el = _(ec, 2), tl = O(el), nl = (e) => {
					var r = to(), a = U(r), o = O(a), s = j(o, !0);
					v(a), function(e, t) {
						oe(t, !0), M(e, ua);
						let n = () => ue(d, "$_", r), [r, a] = le(), o = [], s = [], u = R(t, "secretKey", 15), m = R(t, "isSavingSecretKey", 15, !1), ee = R(t, "passkeyStorageAvailable", 3, !1), g = x(null), w = x(null), T = x(null), E = x(""), B = x("plain"), z = x("encrypted"), W = x(""), tt = x(""), nt = x(!1), rt = x(!1), G = S(() => t.publicKeyOnly ? null : i(u()) ? "ncryptsec" : /^\s*nsec1/i.test(u()) ? "nsec" : null), at = S(() => k(G) === "ncryptsec" || k(G) === "nsec" && k(B) === "encrypted"), ot = S(() => k(G) === "nsec" && k(B) === "encrypted"), st = S(() => k(G) === "nsec" && k(B) === "passkey" ? n()("loginDialog.storage_passkey_hint") : k(G) === "nsec" && k(B) === "encrypted" || k(G) === "ncryptsec" && k(z) === "encrypted" ? n()("loginDialog.storage_encrypted_hint") : k(G) === "nsec" && k(B) === "none" || k(G) === "ncryptsec" && k(z) === "none" ? n()("loginDialog.storage_none_hint") : ""), ct = S(() => n()("clearInput") === "clearInput" ? "入力内容を消去" : n()("clearInput")), lt = S(() => t.open && k(nt)), ut = S(() => t.open && k(rt));
						function dt(e) {
							t.publicKeyOnly || rn(e, u());
						}
						function en() {
							h(W, ""), h(tt, "");
						}
						function tn() {
							return k(w)?.setCustomValidity(""), k(T)?.setCustomValidity(""), !k(at) || !k(w) ? !0 : k(W) ? k(ot) ? ae(k(W)) ? k(T) && k(W) !== k(tt) ? (k(T).setCustomValidity(n()("loginDialog.password_mismatch")), k(T).reportValidity(), !1) : !0 : (k(w).setCustomValidity(n()("loginDialog.password_too_short", { values: { min: 8 } })), k(w).reportValidity(), !1) : !0 : (k(w).setCustomValidity(n()("loginDialog.password_required")), k(w).reportValidity(), !1);
						}
						it(() => t.open, () => {
							h(E, ""), en(), h(B, "plain"), h(z, "encrypted"), h(nt, !1), h(rt, !1);
						}), ce(() => {
							u() !== void 0 && k(g) && !u() && k(g).setCustomValidity("");
						});
						function sn() {
							u(""), h(E, ""), k(g)?.setCustomValidity(""), k(g)?.focus({ preventScroll: !0 });
						}
						let q = /* @__PURE__ */ new Set([
							"passkey_create_cancelled",
							"passkey_create_prf_unavailable",
							"passkey_create_failed",
							"passkey_unsupported"
						]), y = /* @__PURE__ */ new Set([
							"wrong_password",
							"invalid_ncryptsec",
							"ncryptsec_cost_too_high",
							"nip49_failed",
							"nip49_unavailable"
						]);
						function Y(e) {
							var t;
							let { code: r, detail: i } = f(e);
							return an((t = r) === "invalid_public_key" || t === "public_key_account_already_registered" || y.has(t) ? n()(`loginDialog.${t}`) : q.has(t) ? n()(`passkeyCreate.${t}`) : t === "password_too_short" ? n()("loginDialog.password_too_short", { values: { min: 8 } }) : t === "invalid_secret" ? n()("loginDialog.invalid_secret") : n()("loginDialog.secret_login_failed"), i);
						}
						async function X() {
							if (!m()) {
								if (t.onBeforeSubmit?.(), h(E, ""), t.publicKeyOnly) {
									if (!k(g) || !l(k(g).value)) {
										si.test(k(g)?.value ?? "") && u(""), h(E, n()("loginDialog.public_key_only"), !0);
										return;
									}
								} else if (k(g) && !l(k(g).value)) {
									let e = k(g).validity, r = k(g).value ?? "";
									if (e.valueMissing) {
										k(g).setCustomValidity(n()("loginDialog.secret_key_required")), k(g).reportValidity();
										return;
									}
									if (i(r)) {
										if (!te(r)) {
											k(g).setCustomValidity(n()("loginDialog.invalid_ncryptsec")), k(g).reportValidity();
											return;
										}
										if (k(g).setCustomValidity(""), !tn()) return;
										await cn({
											storage: k(z),
											password: k(W)
										});
										return;
									}
									if (!r.startsWith("nsec1")) {
										k(g).setCustomValidity(n()("loginDialog.secret_must_start_nsec1")), k(g).reportValidity();
										return;
									}
									if (r.length !== 63) {
										r.length < 63 ? k(g).setCustomValidity(n()("loginDialog.secret_too_short")) : k(g).setCustomValidity(n()("loginDialog.secret_too_long")), k(g).reportValidity();
										return;
									}
									if (!t.isValid) {
										k(g).setCustomValidity(n()("loginDialog.invalid_secret")), k(g).reportValidity();
										return;
									}
									if (k(g).setCustomValidity(""), !tn()) return;
									await cn({
										storage: k(B),
										password: k(B) === "encrypted" ? k(W) : void 0
									});
									return;
								}
								await cn({});
							}
						}
						async function cn(e) {
							m(!0);
							try {
								let n = await t.onSave?.(e);
								n ? h(E, Y(n), !0) : en();
							} catch {
								h(E, n()("loginDialog.secret_login_failed"), !0);
							} finally {
								m(!1);
							}
						}
						var ln = la(), Z = O(ln), C = O(Z);
						K(C, {
							children: (e, n) => {
								var r = ci();
								I(() => P(r, 1, ne(t.publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"), "svelte-avbusb")), L(e, r);
							},
							$$slots: { default: !0 }
						});
						var un = _(C, 2), dn = O(un), er = j(dn, !0), tr = _(dn, 2), nr = j(tr, !0);
						v(un), v(Z);
						var rr = _(Z, 2), ir = O(rr);
						{
							let e = (e) => {
								var r = li();
								b(r), V(r, "spellcheck", !1), se(r, (e) => h(g, e), () => k(g)), I((e) => {
									V(r, "type", t.publicKeyOnly || k(lt) ? "text" : "password"), V(r, "placeholder", t.publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."), V(r, "id", t.publicKeyOnly ? "publicKeyLogin" : "secretKey"), V(r, "name", t.publicKeyOnly ? "publicKeyLogin" : "secretKey"), V(r, "autocomplete", t.publicKeyOnly ? "off" : "current-password"), V(r, "title", e);
								}, [() => t.publicKeyOnly ? n()("loginDialog.hint_input_public_key") : n()("loginDialog.hint_input_secret")]), de("input", r, dt, !0), et("change", r, dt), et("input", r, () => {
									h(E, ""), k(g)?.value || en(), k(g)?.setCustomValidity(""), t.publicKeyOnly && si.test(k(g)?.value ?? "") && (u(""), k(g) && (k(g).value = ""), h(E, n()("loginDialog.public_key_only"), !0));
								}), A(r, u), L(e, r);
							};
							var ar = O(ir), or = (t) => {
								var n = di(), r = O(n);
								e(r);
								var i = _(r, 2), a = (e) => {
									$(e, {
										variant: "secondary",
										type: "button",
										className: "clear-input-btn",
										get ariaLabel() {
											return k(ct);
										},
										onClick: sn,
										get onmousedown() {
											return c;
										},
										get ontouchstart() {
											return c;
										},
										children: (e, t) => {
											var n = ui();
											L(e, n);
										},
										$$slots: { default: !0 }
									});
								};
								H(i, (e) => {
									u().length > 0 && e(a);
								}), v(n), L(t, n);
							}, sr = (t) => {
								{
									let r = S(() => n()("unlockDialog.show_secret_key"));
									on(t, {
										get showLabel() {
											return k(r);
										},
										get shown() {
											return k(nt);
										},
										set shown(e) {
											h(nt, e, !0);
										},
										children: (t, n) => {
											e(t);
										},
										$$slots: { default: !0 }
									});
								}
							};
							H(ar, (e) => {
								t.publicKeyOnly ? e(or) : e(sr, -1);
							}), v(ir);
						}
						var cr = _(ir, 2), lr = (e) => {
							var t = ia(), r = O(t), i = j(r, !0), a = _(r, 2), c = (e) => {
								var t = ta(), r = U(t), i = O(r);
								b(i), i.value = i.__value = "plain";
								var a = _(i);
								v(r);
								var s = _(r, 2), c = O(s);
								b(c), c.value = c.__value = "encrypted";
								var l = _(c);
								v(s);
								var u = _(s, 2), d = (e) => {
									var t = ea(), r = O(t);
									b(r), r.value = r.__value = "passkey";
									var i = _(r);
									v(t), I((e) => D(i, ` ${e ?? ""}`), [() => n()("loginDialog.storage_passkey")]), N(o, [], r, () => k(B), (e) => h(B, r.type === "checkbox" ? F(k(B), e) : e)), L(e, t);
								};
								H(u, (e) => {
									ee() && e(d);
								});
								var f = _(u, 2), p = O(f);
								b(p), p.value = p.__value = "none";
								var m = _(p);
								v(f), I((e, t, n) => {
									D(a, ` ${e ?? ""}`), D(l, ` ${t ?? ""}`), D(m, ` ${n ?? ""}`);
								}, [
									() => n()("loginDialog.storage_plain"),
									() => n()("loginDialog.storage_encrypted"),
									() => n()("loginDialog.storage_none")
								]), N(o, [], i, () => k(B), (e) => h(B, i.type === "checkbox" ? F(k(B), e) : e)), N(o, [], c, () => k(B), (e) => h(B, c.type === "checkbox" ? F(k(B), e) : e)), N(o, [], p, () => k(B), (e) => h(B, p.type === "checkbox" ? F(k(B), e) : e)), L(e, t);
							}, l = (e) => {
								var t = na(), r = U(t), i = O(r);
								b(i), i.value = i.__value = "encrypted";
								var a = _(i);
								v(r);
								var o = _(r, 2), c = O(o);
								b(c), c.value = c.__value = "none";
								var l = _(c);
								v(o), I((e, t) => {
									D(a, ` ${e ?? ""}`), D(l, ` ${t ?? ""}`);
								}, [() => n()("loginDialog.storage_keep_encrypted"), () => n()("loginDialog.storage_none")]), N(s, [], i, () => k(z), (e) => h(z, i.type === "checkbox" ? F(k(z), e) : e)), N(s, [], c, () => k(z), (e) => h(z, c.type === "checkbox" ? F(k(z), e) : e)), L(e, t);
							};
							H(a, (e) => {
								k(G) === "nsec" ? e(c) : e(l, -1);
							});
							var u = _(a, 2), d = (e) => {
								var t = ra(), n = j(t, !0);
								I(() => D(n, k(st))), L(e, t);
							};
							H(u, (e) => {
								k(st) && e(d);
							}), v(t), I((e) => {
								re(t, "disabled", m()), D(i, e);
							}, [() => n()("loginDialog.storage_label")]), L(e, t);
						};
						H(cr, (e) => {
							k(G) && e(lr);
						});
						var ur = _(cr, 2), dr = (e) => {
							var t = sa(), r = O(t);
							{
								let e = S(() => n()("loginDialog.show_password"));
								on(r, {
									get showLabel() {
										return k(e);
									},
									get shown() {
										return k(rt);
									},
									set shown(e) {
										h(rt, e, !0);
									},
									children: (e, t) => {
										var r = aa();
										b(r), V(r, "spellcheck", !1), se(r, (e) => h(w, e), () => k(w)), I((e, t) => {
											V(r, "type", k(ut) ? "text" : "password"), V(r, "autocomplete", k(ot) ? "new-password" : "current-password"), V(r, "placeholder", e), V(r, "aria-label", t), re(r, "disabled", m());
										}, [() => n()("loginDialog.password"), () => n()("loginDialog.password")]), de("input", r, (e) => nn(e, k(W)), !0), et("change", r, (e) => nn(e, k(W))), et("input", r, () => k(w)?.setCustomValidity("")), A(r, () => k(W), (e) => h(W, e)), L(e, r);
									},
									$$slots: { default: !0 }
								});
							}
							var i = _(r, 2), a = (e) => {
								{
									let t = S(() => n()("loginDialog.show_password"));
									on(e, {
										get showLabel() {
											return k(t);
										},
										get shown() {
											return k(rt);
										},
										set shown(e) {
											h(rt, e, !0);
										},
										children: (e, t) => {
											var r = oa();
											b(r), V(r, "spellcheck", !1), se(r, (e) => h(T, e), () => k(T)), I((e, t) => {
												V(r, "type", k(ut) ? "text" : "password"), V(r, "placeholder", e), V(r, "aria-label", t), re(r, "disabled", m());
											}, [() => n()("loginDialog.password_confirm"), () => n()("loginDialog.password_confirm")]), de("input", r, (e) => nn(e, k(tt)), !0), et("change", r, (e) => nn(e, k(tt))), et("input", r, () => k(T)?.setCustomValidity("")), A(r, () => k(tt), (e) => h(tt, e)), L(e, r);
										},
										$$slots: { default: !0 }
									});
								}
							};
							H(i, (e) => {
								k(ot) && e(a);
							}), v(t), L(e, t);
						};
						H(ur, (e) => {
							k(at) && e(dr);
						});
						var ei = _(ur, 2), ti = (e) => {
							var t = ca(), n = j(t, !0);
							I(() => D(n, k(E))), L(e, t);
						};
						H(ei, (e) => {
							k(E) && e(ti);
						});
						var ni = _(ei, 2);
						{
							let e = S(() => m() ? "loading" : "");
							$(ni, {
								variant: "primary",
								shape: "square",
								type: "submit",
								get disabled() {
									return m();
								},
								get className() {
									return `save-btn u-control ${k(e) ?? ""}`;
								},
								children: (e, t) => {
									var r = J(), i = U(r), a = (e) => {
										p(e, { showLoader: !0 });
									}, o = (e) => {
										var t = Q();
										I((e) => D(t, e), [() => n()("loginDialog.submit_login")]), L(e, t);
									};
									H(i, (e) => {
										m() ? e(a) : e(o, -1);
									}), L(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						v(rr), v(ln), I((e, n) => {
							P(ln, 1, ne(t.publicKeyOnly ? "public-key-section" : "secret-key-section"), "svelte-avbusb"), D(er, e), D(nr, n);
						}, [() => t.publicKeyOnly ? n()("loginDialog.input_public_key") : n()("loginDialog.login_with_secret"), () => t.publicKeyOnly ? n()("loginDialog.hint_input_public_key") : n()("loginDialog.hint_input_secret")]), de("submit", rr, function(e) {
							t.onBeforeSubmit?.(), e.preventDefault(), X();
						}), L(e, ln), ie(), a();
					}(_(a, 2), {
						get open() {
							return y();
						},
						get isValid() {
							return k(tc);
						},
						get publicKeyOnly() {
							return k(us);
						},
						get onSave() {
							return t.onSave;
						},
						onBeforeSubmit: oc,
						get passkeyStorageAvailable() {
							return ls();
						},
						get secretKey() {
							return Y();
						},
						set secretKey(e) {
							Y(e);
						},
						get isSavingSecretKey() {
							return k(ic);
						},
						set isSavingSecretKey(e) {
							h(ic, e, !0);
						}
					}), I((e) => D(s, e), [() => n()("common.or")]), L(e, r);
				};
				H(tl, (e) => {
					(ss() || cs()) && e(nl);
				}), v(el), v(io), v(da), I((e) => {
					D(ro, e), ds = P(io, 1, "login-columns svelte-1vy8d2x", null, ds, { "has-key-section": ss() || cs() }), re(nc, "disabled", X()), re(uc, "disabled", X()), re(el, "disabled", X());
				}, [() => as() ? n()("loginDialog.add_account_hint") : n()("loginDialog.login_methods_hint")]), L(e, s);
			},
			$$slots: { default: !0 }
		});
	}
	L(e, cc);
	var el = ie(sc);
	return q(), el;
}
export { n as default };

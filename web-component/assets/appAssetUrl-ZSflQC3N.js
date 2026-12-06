import { n as e } from "./appRuntimeEnvironment-COhOGhyf.js";
function t(t) {
	let n = e().assetBase;
	return n ? new URL(t, n).href : `./${t}`;
}
export { t };

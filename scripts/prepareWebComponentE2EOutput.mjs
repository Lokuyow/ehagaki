// Build before Playwright starts. Otherwise the first Web Component spec runs the
// production build inside a worker and starves the tests running beside it.
import { ensureWebComponentE2EOutput } from "./ensureWebComponentE2EOutput.mjs";

await ensureWebComponentE2EOutput();

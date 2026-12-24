const LIGHT = `
    --accent: var(--keytten-accent, #1f7a55);
    --on-accent: var(--keytten-on-accent, #fff);
    --accent-text: var(--keytten-accent-text, #1f7a55);
    --surface: var(--keytten-surface, #fff);
    --surface-raised: var(--keytten-surface-raised, #f5f7f6);
    --text: var(--keytten-text, #26302c);
    --text-soft: var(--keytten-text-soft, #5b6862);
    --line: var(--keytten-line, #ccd5d0);
    --danger: var(--keytten-danger, #b3261e);
    color-scheme: light;
`;

const DARK = `
    --accent: var(--keytten-accent, #5cc998);
    --on-accent: var(--keytten-on-accent, #0e2219);
    --accent-text: var(--keytten-accent-text, #7ad9ae);
    --surface: var(--keytten-surface, #1d2220);
    --surface-raised: var(--keytten-surface-raised, #272e2b);
    --text: var(--keytten-text, #e8eeeb);
    --text-soft: var(--keytten-text-soft, #a7b4ae);
    --line: var(--keytten-line, #46514c);
    --danger: var(--keytten-danger, #ffb4ab);
    color-scheme: dark;
`;

/**
 * The colors of everything in a host, by its `data-theme`. Set on what is
 * inside the shadow root, not on the host, where the page's styles would win.
 */
export const THEME_CSS = `
:host > * {
    ${LIGHT}
    --radius: var(--keytten-radius, 4px);
    --font: var(--keytten-font, system-ui, sans-serif);
}
:host([data-theme="dark"]) > * { ${DARK} }
@media (prefers-color-scheme: dark) {
    :host([data-theme="auto"]) > * { ${DARK} }
}
`;

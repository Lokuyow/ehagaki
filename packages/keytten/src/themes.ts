export const THEMES = ["auto", "light", "dark"] as const;
export type KeyttenTheme = (typeof THEMES)[number];

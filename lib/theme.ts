/*
 * Theme settings shared by the root layout (pre-paint script) and the theme switcher.
 * "system" follows prefers-color-scheme; "light" and "dark" force a theme by setting
 * data-theme on <html> (see globals.css). Keep this file free of server-only imports.
 */

export const themes = ["system", "light", "dark"] as const;
export type Theme = (typeof themes)[number];

/** localStorage key. Absent means "system". */
export const themeStorageKey = "theme";

/**
 * Runs in <head> while the HTML is parsed, before the first paint, so a saved theme
 * never flashes the system one. Pages stay statically prerendered: the server never
 * reads the preference.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

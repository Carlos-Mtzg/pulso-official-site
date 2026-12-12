/*
 * Locale settings shared by the proxy, server components and client components.
 * Keep this file free of server-only imports.
 */

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

/** Same fallback as the app: any language other than Spanish gets English. */
export const defaultLocale: Locale = "en";

/** Remembers the language the visitor picked with the switcher. */
export const localeCookie = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

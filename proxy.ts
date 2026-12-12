import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, hasLocale, localeCookie, locales, type Locale } from "@/lib/i18n/config";

/** Picks the first supported language from Accept-Language, by quality order. */
function localeFromHeader(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return undefined;
}

function getLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (saved && hasLocale(saved)) return saved;
  return localeFromHeader(request.headers.get("accept-language")) ?? defaultLocale;
}

/** Sends any path without a locale prefix to the visitor's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasPrefix) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals and static files (anything with an extension, like /favicon.ico).
  matcher: ["/((?!_next|.*\\..*).*)"],
};

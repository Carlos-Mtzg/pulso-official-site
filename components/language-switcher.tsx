"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { localeCookie, type Locale } from "@/lib/i18n/config";

/** Each language's name in its own language, so speakers recognize it. */
const languageNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

type Props = {
  current: Locale;
  /** Accessible label, in the current language. */
  label: string;
};

/**
 * Switches to the other language on the same page. It is a link, so it works
 * without JavaScript and search engines can follow it; it looks like a button.
 */
export function LanguageSwitcher({ current, label }: Props) {
  const pathname = usePathname();
  const target: Locale = current === "es" ? "en" : "es";
  const href = pathname.replace(new RegExp(`^/${current}(?=/|$)`), `/${target}`);

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={`${label}: ${languageNames[target]}`}
      // Remember the choice so the proxy sends future visits to this language.
      onClick={() => {
        document.cookie = `${localeCookie}=${target}; path=/; max-age=31536000; samesite=lax`;
      }}
      className="inline-flex items-center rounded-full bg-primary-tonal px-3 py-2 text-sm font-semibold text-on-primary-tonal transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
    >
      {languageNames[target]}
    </Link>
  );
}

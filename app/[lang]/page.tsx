import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";

import { getDictionary, getLocale } from "./dictionaries";

export default async function Home() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <main className="flex items-center gap-3 p-6">
      {/* Temporary spot until the site header exists. */}
      <LanguageSwitcher current={locale} label={dict.languageSwitcher.label} />
      <ThemeSwitcher labels={dict.themeSwitcher} />
    </main>
  );
}

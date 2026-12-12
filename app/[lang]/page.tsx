import { LanguageSwitcher } from "@/components/language-switcher";

import { getDictionary, getLocale } from "./dictionaries";

export default async function Home() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <main className="p-6">
      {/* Temporary spot until the site header exists. */}
      <LanguageSwitcher current={locale} label={dict.languageSwitcher.label} />
    </main>
  );
}

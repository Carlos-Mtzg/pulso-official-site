import type { Metadata } from "next";

import { InlineScript } from "@/components/inline-script";
import { locales } from "@/lib/i18n/config";
import { themeScript } from "@/lib/theme";
import "../globals.css";
import { getDictionary, getLocale } from "./dictionaries";

// Prerender /es and /en. Any other first segment is a 404 (see getLocale).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { metadata } = await getDictionary();
  return {
    title: metadata.title,
    description: metadata.description,
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    // suppressHydrationWarning: the head script may add data-theme before React hydrates.
    <html lang={await getLocale()} className="h-full antialiased" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

"use client";

/**
 * Inline script that runs only from the server HTML, while the page is parsed.
 * On client renders (e.g. switching language re-renders the root layout) it is
 * text/plain: React would never run it anyway, and this avoids its dev warning
 * about script tags. suppressHydrationWarning covers the type mismatch.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

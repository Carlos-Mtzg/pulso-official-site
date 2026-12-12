"use client";

import { useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";

import { themeStorageKey, themes, type Theme } from "@/lib/theme";

/** Same-tab notification; the storage event only fires in other tabs. */
const themeChangeEvent = "pulso:theme-change";

function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage blocked (e.g. some private modes): fall back to the system theme.
  }
  return "system";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

function saveTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(themeStorageKey);
    else localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Not persisted, but still applied for this page view.
  }
  applyTheme(theme);
  window.dispatchEvent(new Event(themeChangeEvent));
}

function subscribe(onChange: () => void) {
  // Another tab changed the theme: apply it here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== themeStorageKey) return;
    applyTheme(readTheme());
    onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

const icons: Record<Theme, ReactNode> = {
  system: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  light: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),
  dark: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />,
};

type Props = {
  /** Strings in the current language: the group label and each option's name. */
  labels: { label: string } & Record<Theme, string>;
};

/**
 * Picks system, light or dark. Native radio buttons, so arrow keys and screen
 * readers work as expected; only the icons are visible.
 */
export function ThemeSwitcher({ labels }: Props) {
  // The server can't know the saved theme, so it renders "system"; React then
  // re-renders with the stored one right after hydration.
  const theme = useSyncExternalStore(subscribe, readTheme, () => "system" as const);

  // In development, Strict Mode's remount resets <html> to its JSX attributes and
  // drops the data-theme the head script set. No-op in production.
  useLayoutEffect(() => applyTheme(readTheme()), []);

  return (
    <fieldset className="inline-flex gap-1 rounded-full bg-primary-tonal p-1">
      <legend className="sr-only">{labels.label}</legend>
      {themes.map((option) => (
        <label
          key={option}
          title={labels[option]}
          className="grid size-8 cursor-pointer place-items-center rounded-full text-on-primary-tonal transition-[background-color,color,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 has-checked:bg-surface has-checked:text-primary has-checked:hover:opacity-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
        >
          <input
            type="radio"
            name="theme"
            value={option}
            checked={theme === option}
            onChange={() => saveTheme(option)}
            className="sr-only"
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4"
          >
            {icons[option]}
          </svg>
          <span className="sr-only">{labels[option]}</span>
        </label>
      ))}
    </fieldset>
  );
}

export type Locale = "de" | "en";

export const LOCALES: Locale[] = ["de", "en"];
export const DEFAULT_LOCALE: Locale = "de";
/** Cookie that stores the visitor's language. Set by the switcher and by /en links. */
export const LOCALE_COOKIE = "lang";

export function toLocale(value: string | undefined | null): Locale {
  return value === "en" ? "en" : "de";
}

/** Picks the text for the given language: t(locale, "Hallo", "Hello"). */
export function pick<T>(locale: Locale, de: T, en: T): T {
  return locale === "en" ? en : de;
}

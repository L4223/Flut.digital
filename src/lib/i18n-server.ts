import { cookies } from "next/headers";
import { LOCALE_COOKIE, toLocale, type Locale } from "@/lib/i18n";

/** Language of the current request, read from the cookie (German by default). */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return toLocale(store.get(LOCALE_COOKIE)?.value);
}

/** Server-side translator: const t = await getT(); t("Hallo", "Hello"). */
export async function getT() {
  const locale = await getLocale();
  return (de: string, en: string) => (locale === "en" ? en : de);
}

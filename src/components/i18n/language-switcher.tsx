"use client";

import { cn } from "@/lib/utils";
import { LOCALES } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

const LABELS = { de: "Deutsch", en: "English" } as const;

/** Small DE | EN toggle for the header. */
export default function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div role="group" aria-label={locale === "en" ? "Language" : "Sprache"} className={cn("flex items-center rounded-full border p-0.5 text-xs font-semibold", className)}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => l !== locale && setLocale(l)}
          aria-pressed={l === locale}
          aria-label={LABELS[l]}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            l === locale ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

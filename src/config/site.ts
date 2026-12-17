import type { NavItem } from '@/types/nav';
import type { Locale } from '@/lib/i18n';

export const siteConfig = {
  name: "Flut.digital",
  description:
    "Webdesign, KI-Integrationen und 3D/AR-Erlebnisse aus Schwedeneck bei Kiel – für Unternehmen, die digital mehr wollen.",
  url: "https://flut.digital",
  contact: {
    owner: "Lasse Knodt",
    email: "kontakt@flut.digital",
    // Example number: a subscriber number starting with 0 cannot be assigned in Germany.
    phone: "+49 (0) 431 0123456",
    address: {
      street: "Kieler Str. 9 b",
      postalCode: "24229",
      city: "Schwedeneck",
      country: "Deutschland",
    },
    region: "Schwedeneck bei Kiel, Schleswig-Holstein",
    hours: "Montag – Freitag, 09:00 – 18:00 Uhr",
  },
  // Only profiles with a real URL are rendered in the footer.
  // Add e.g. { name: "LinkedIn", href: "https://www.linkedin.com/in/…" }.
  social: [] as { name: "GitHub" | "LinkedIn" | "Instagram"; href: string }[],
};

/** Texts of siteConfig that depend on the language. */
export function getSiteText(locale: Locale) {
  if (locale === "en") {
    return {
      titleSuffix: "Web design, AI & 3D from Schleswig-Holstein",
      description:
        "Web design, AI integrations and 3D/AR experiences from Schwedeneck near Kiel, Germany – for businesses that want more from digital.",
      region: "Schwedeneck near Kiel, Schleswig-Holstein, Germany",
      hours: "Monday – Friday, 9 am – 6 pm (CET)",
      country: "Germany",
    };
  }
  return {
    titleSuffix: "Webdesign, KI & 3D aus Schleswig-Holstein",
    description: siteConfig.description,
    region: siteConfig.contact.region,
    hours: siteConfig.contact.hours,
    country: siteConfig.contact.address.country,
  };
}

export const navItems: NavItem[] = [
  { title: "Leistungen", href: "/leistungen" },
  { title: "Referenzen", href: "/referenzen" },
  { title: "Über uns", href: "/ueber" },
  { title: "Tech", href: "/tech" },
  { title: "Blog", href: "/blog" },
];

const navTitlesEn: Record<string, string> = {
  "/leistungen": "Services",
  "/referenzen": "Work",
  "/ueber": "About",
  "/tech": "Tech",
  "/blog": "Blog",
};

export function getNavItems(locale: Locale): NavItem[] {
  if (locale === "de") return navItems;
  return navItems.map((item) => ({ ...item, title: navTitlesEn[item.href] ?? item.title }));
}

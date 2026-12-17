import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "en"
    ? {
        title: "Work",
        description: "Selected projects by Flut.digital: websites, AI solutions and interactive 3D experiences.",
      }
    : {
        title: "Referenzen",
        description: "Ausgewählte Projekte von Flut.digital: Websites, KI-Lösungen und interaktive 3D-Erlebnisse.",
      };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

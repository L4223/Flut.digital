import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "en"
    ? {
        title: "About us",
        description: "Who is behind Flut.digital, what we work for and how we approach projects.",
      }
    : {
        title: "Über uns",
        description: "Wer hinter Flut.digital steht, wofür wir arbeiten und wie wir Projekte angehen.",
      };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

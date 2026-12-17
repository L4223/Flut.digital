import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "en"
    ? {
        title: "Technologies",
        description: "The Flut.digital tech stack explained clearly – and how we use AI deliberately in our development process.",
      }
    : {
        title: "Technologien",
        description: "Der Tech-Stack von Flut.digital verständlich erklärt – und wie wir KI gezielt im Entwicklungsprozess einsetzen.",
      };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

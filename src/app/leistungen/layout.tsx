import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return locale === "en"
    ? {
        title: "Services",
        description: "Web development, branding, 3D/AR, AI integration and social media – all Flut.digital services at a glance.",
      }
    : {
        title: "Leistungen",
        description: "Webentwicklung, Branding, 3D/AR, KI-Integration und Social Media – alle Leistungen von Flut.digital im Überblick.",
      };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

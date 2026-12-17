import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: "Blog",
    description:
      locale === "en"
        ? "Articles on web development, AI and digital design by Flut.digital."
        : "Artikel zu Webentwicklung, KI und digitalem Design von Flut.digital.",
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

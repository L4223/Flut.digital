import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { getStaticReferences, type Reference } from "@/config/references";
import type { Locale } from "@/lib/i18n";

/**
 * All references: Firestore entries first (newest content), then static case studies.
 * CMS entries are written in German, so the English site shows the translated static ones only.
 */
export async function getAllReferences(locale: Locale = "de"): Promise<Reference[]> {
  const staticReferences = getStaticReferences(locale);
  if (locale === "en") return staticReferences;
  let remote: Reference[] = [];
  if (db) {
    try {
      const snapshot = await getDocs(collection(db, "references"));
      remote = snapshot.docs.map((d) => d.data() as Reference);
    } catch {
      remote = [];
    }
  }
  const remoteSlugs = new Set(remote.map((r) => r.slug));
  return [...remote, ...staticReferences.filter((r) => !remoteSlugs.has(r.slug))];
}

export async function getReference(slug: string, locale: Locale = "de"): Promise<Reference | null> {
  const staticReferences = getStaticReferences(locale);
  if (locale === "de" && db) {
    try {
      const q = query(collection(db, "references"), where("slug", "==", slug));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) return snapshot.docs[0].data() as Reference;
    } catch {
      // fall through to static data
    }
  }
  return staticReferences.find((r) => r.slug === slug) ?? null;
}

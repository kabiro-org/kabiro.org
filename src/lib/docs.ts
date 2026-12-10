import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/content";

export type DocEntry = CollectionEntry<"docs">;
export type DocSectionKey = DocEntry["data"]["section"];

export const DOC_SECTION_LABELS: Record<Locale, Record<DocSectionKey, string>> = {
  en: {
    "getting-started": "Getting Started",
    product: "Product & Studios",
    "remote-dev": "Local IDEs & Agents",
    operations: "Self-Hosting & Security",
  },
  de: {
    "getting-started": "Erste Schritte",
    product: "Produkt & Studios",
    "remote-dev": "Lokale IDEs & Agenten",
    operations: "Self-Hosting & Sicherheit",
  },
};

export interface DocSectionGroup {
  key: DocSectionKey;
  label: string;
  items: DocEntry[];
}

export function docHref(lang: Locale, slugKey: string): string {
  if (slugKey === "overview") return lang === "de" ? "/de/docs/" : "/docs/";
  return lang === "de" ? `/de/docs/${slugKey}/` : `/docs/${slugKey}/`;
}

export async function getDocsForLang(lang: Locale): Promise<DocEntry[]> {
  const all = await getCollection("docs", ({ data }) => data.lang === lang);
  return all.sort((a, b) => {
    if (a.data.sectionOrder !== b.data.sectionOrder) {
      return a.data.sectionOrder - b.data.sectionOrder;
    }
    return a.data.order - b.data.order;
  });
}

export function groupDocsBySection(lang: Locale, entries: DocEntry[]): DocSectionGroup[] {
  const map = new Map<DocSectionKey, DocEntry[]>();
  for (const entry of entries) {
    const list = map.get(entry.data.section) ?? [];
    list.push(entry);
    map.set(entry.data.section, list);
  }
  const result: DocSectionGroup[] = [];
  for (const [key, items] of map.entries()) {
    result.push({
      key,
      label: DOC_SECTION_LABELS[lang][key],
      items,
    });
  }
  return result;
}

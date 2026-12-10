import type { APIRoute } from "astro";
import { DOC_SECTION_LABELS, docHref, getDocsForLang } from "../lib/docs";

export const GET: APIRoute = async () => {
  const entries = await getDocsForLang("de");
  const payload = entries.map((entry) => ({
    title: entry.data.title,
    description: entry.data.description,
    section: DOC_SECTION_LABELS.de[entry.data.section],
    url: docHref("de", entry.data.slugKey),
    body: (entry.body || "").replace(/[#*`>_]/g, " ").replace(/\s+/g, " ").slice(0, 1200),
  }));
  return new Response(JSON.stringify(payload), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};

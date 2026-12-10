import type { APIRoute } from "astro";
import { DOC_SECTION_LABELS, docHref, getDocsForLang } from "../lib/docs";

function extractHeadings(markdown: string): string[] {
  return markdown
    .split("\n")
    .filter((line) => /^#{2,3}\s+/.test(line))
    .map((line) => line.replace(/^#{2,3}\s+/, "").replace(/`/g, "").trim());
}

export const GET: APIRoute = async () => {
  const entries = await getDocsForLang("en");
  const payload = entries.map((entry) => {
    const raw = entry.body || "";
    return {
      title: entry.data.title,
      description: entry.data.description,
      section: DOC_SECTION_LABELS.en[entry.data.section],
      url: docHref("en", entry.data.slugKey),
      headings: extractHeadings(raw),
      body: raw.replace(/<[^>]+>/g, " ").replace(/[#*`>_]/g, " ").replace(/\s+/g, " ").trim(),
    };
  });
  return new Response(JSON.stringify(payload), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};

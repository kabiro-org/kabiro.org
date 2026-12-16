import type { APIRoute } from "astro";
import { DOC_SECTION_LABELS, docHref, getDocsForLang } from "../lib/docs";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

function cleanText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*`>_[\]()|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractSections(markdown: string, pageUrl: string) {
  const lines = markdown.split("\n");
  const sections: Array<{ heading: string; url: string; body: string }> = [];
  let currentHeading = "";
  let currentSlug = "";
  let buffer: string[] = [];

  const flush = () => {
    if (!currentHeading) return;
    const text = cleanText(buffer.join("\n"));
    sections.push({
      heading: currentHeading,
      url: `${pageUrl}#${currentSlug}`,
      body: text.slice(0, 600),
    });
  };

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line);
    if (match) {
      flush();
      currentHeading = match[2].replace(/`/g, "").trim();
      currentSlug = slugifyHeading(currentHeading);
      buffer = [];
    } else if (currentHeading) {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

export const GET: APIRoute = async () => {
  const entries = await getDocsForLang("en");
  const payload = entries.map((entry) => {
    const raw = entry.body || "";
    const url = docHref("en", entry.data.slugKey);
    return {
      title: entry.data.title,
      description: entry.data.description,
      section: DOC_SECTION_LABELS.en[entry.data.section],
      url,
      sections: extractSections(raw, url),
      body: cleanText(raw),
    };
  });
  return new Response(JSON.stringify(payload), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};

import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("de");
  const sections = groupDocsBySection("de", entries);

  const chunks: string[] = [
    "# Kabiro Dokumentation (Vollständiger Korpus · DE)",
    `Quelle: ${base}/de/docs/`,
    `Index: ${base}/de/llms.txt`,
    `Trust Center: ${base}/de/trust/`,
    "Lizenz: Apache-2.0",
    "",
  ];

  for (const section of sections) {
    for (const item of section.items) {
      chunks.push(
        "---",
        `# ${item.data.title}`,
        `Bereich: ${section.label}`,
        `URL: ${base}${docHref("de", item.data.slugKey)}`,
        `Markdown: ${base}/de/docs/${item.data.slugKey}.md`,
        `Zusammenfassung: ${item.data.description}`,
        "",
        (item.body || "").trim(),
        "",
      );
    }
  }

  return new Response(chunks.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

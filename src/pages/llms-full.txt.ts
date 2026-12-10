import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("en");
  const sections = groupDocsBySection("en", entries);

  const chunks: string[] = [
    "# Kabiro Documentation (Complete Corpus · EN)",
    `Source: ${base}/docs/`,
    `Index: ${base}/llms.txt`,
    `Trust Center: ${base}/trust/`,
    "License: Apache-2.0",
    "",
  ];

  for (const section of sections) {
    for (const item of section.items) {
      chunks.push(
        "---",
        `# ${item.data.title}`,
        `Section: ${section.label}`,
        `URL: ${base}${docHref("en", item.data.slugKey)}`,
        `Markdown: ${base}/docs/${item.data.slugKey}.md`,
        `Summary: ${item.data.description}`,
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

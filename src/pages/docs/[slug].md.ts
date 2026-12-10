import type { APIRoute } from "astro";
import { docHref, getDocsForLang, type DocEntry } from "../../lib/docs";

export async function getStaticPaths() {
  const entries = await getDocsForLang("en");
  return entries.map((entry) => ({
    params: { slug: entry.data.slugKey },
    props: { entry },
  }));
}

export const GET: APIRoute = async ({ props, site }) => {
  const entry = props.entry as DocEntry;
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const md = [
    `# ${entry.data.title}`,
    "",
    `> ${entry.data.description}`,
    "",
    `Canonical: ${base}${docHref("en", entry.data.slugKey)}`,
    `Full docs index: ${base}/llms.txt`,
    "",
    (entry.body || "").trim(),
    "",
  ].join("\n");

  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

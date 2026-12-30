import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("en");
  const sections = groupDocsBySection("en", entries);

  const lines: string[] = [
    "# Kabiro",
    "",
    "> Kabiro is the sovereign, self-hosted open-source software factory for enterprise teams (Apache-2.0, zero telemetry) on Kubernetes. It pairs approved requirements, isolated Substrate microVM workspaces (recommended in production; gVisor fallback on non-KVM/Kind), a native Solid 2 + Monaco + LSP browser ADE with Live Steering and Checkpoints, screenshot-first Evidence Decks with Safety Proof (Level 1-5) and Carried Approval, a persistent FIFO Merge Queue & Epic Waves, DORA governance (Model Connection Allowlists, hard Budget Caps, Four-eyes Delivery Policies, SLSA/in-toto Provenance Bundles), GitOps handover (zero production cloud credentials), 9-tool Factory MCP (OAuth 2.1 PKCE / PAT), and native Remote-SSH (:2222).",
    "",
    `- Full single-file documentation corpus: ${base}/llms-full.txt`,
    `- Trust Center (Architecture, 4-Role Matrix, DORA Security Controls): ${base}/trust/`,
    `- German documentation index: ${base}/de/llms.txt`,
    `- Source repository: https://github.com/kabiro-org/kabiro`,
    "",
  ];

  for (const section of sections) {
    lines.push(`## ${section.label}`, "");
    for (const item of section.items) {
      const mdUrl = `${base}/docs/${item.data.slugKey}.md`;
      const htmlUrl = `${base}${docHref("en", item.data.slugKey)}`;
      lines.push(`- [${item.data.title}](${mdUrl}): ${item.data.description} (HTML: ${htmlUrl})`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

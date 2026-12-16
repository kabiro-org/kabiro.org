import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("en");
  const sections = groupDocsBySection("en", entries);

  const lines: string[] = [
    "# Kabiro",
    "",
    "> Kabiro is a self-hosted, requirements-first open-source software factory (Apache-2.0, zero telemetry) for Kubernetes. It pairs isolated Substrate microVM Workspaces (recommended in production; gVisor fallback on non-KVM/Kind) and a shared stateless Developer IDE with autonomous coding agents, exact-commit verification, Focus Review Video, framework-agnostic Agents Studio (.kabiro/agents.json), GitOps-first System Studio (zero production cloud credentials), external Factory MCP (10 tools over OAuth 2.1 PKCE), and native Remote-SSH (:2222).",
    "",
    `- Full single-file documentation corpus: ${base}/llms-full.txt`,
    `- Trust Center (Architecture, 4-Role Matrix, Security Controls): ${base}/trust/`,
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

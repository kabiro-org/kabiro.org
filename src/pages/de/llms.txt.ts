import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("de");
  const sections = groupDocsBySection("de", entries);

  const lines: string[] = [
    "# Kabiro (Deutsch)",
    "",
    "> Kabiro ist eine selbst gehostete, anforderungsgetriebene Open-Source Software Factory (Apache-2.0, null Telemetrie) auf Kubernetes mit isolierten Substrate-microVM-Workspaces (Empfehlung für Produktion; gVisor-Fallback für Non-KVM/Kind), geteilter stateless Developer IDE, autonomen Coding-Agenten, Focus Review Video, framework-unabhängigem Agents Studio (.kabiro/agents.json), GitOps-System-Studio (null Produktions-Cloud-Credentials), External Factory MCP (10 Tools per OAuth 2.1 PKCE) und nativem Remote-SSH (:2222).",
    "",
    `- Vollständige Doku in einer Datei: ${base}/de/llms-full.txt`,
    `- Trust Center (Architektur, 4-Rollen-Matrix, Sicherheitskontrollen): ${base}/de/trust/`,
    `- Englischer Doku-Index: ${base}/llms.txt`,
    `- Quellcode-Repository: https://github.com/kabiro-org/kabiro`,
    "",
  ];

  for (const section of sections) {
    lines.push(`## ${section.label}`, "");
    for (const item of section.items) {
      const mdUrl = `${base}/de/docs/${item.data.slugKey}.md`;
      const htmlUrl = `${base}${docHref("de", item.data.slugKey)}`;
      lines.push(`- [${item.data.title}](${mdUrl}): ${item.data.description} (HTML: ${htmlUrl})`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

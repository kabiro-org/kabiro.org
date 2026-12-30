import type { APIRoute } from "astro";
import { docHref, getDocsForLang, groupDocsBySection } from "../../lib/docs";

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || "https://kabiro.org").replace(/\/$/, "");
  const entries = await getDocsForLang("de");
  const sections = groupDocsBySection("de", entries);

  const lines: string[] = [
    "# Kabiro (Deutsch)",
    "",
    "> Kabiro ist die souveräne, selbst gehostete Open-Source Software Factory für Enterprise-Teams (Apache-2.0, null Telemetrie) auf Kubernetes. Sie verbindet freigegebene Anforderungen, isolierte Substrate-microVM-Workspaces (Empfehlung für Produktion; gVisor-Fallback für Non-KVM/Kind), eine native Solid-2-+-Monaco-+-LSP-Browser-ADE mit Live Steering und Checkpoints, screenshot-basierte Evidence Decks mit Safety Proof (Stufe 1-5) und Carried Approval, eine serielle FIFO-Merge-Queue & Epic Waves, DORA-Governance (Model Connection Allowlists, harte Budget Caps, Four-Eyes-Delivery-Policies, SLSA-/in-toto-Provenance-Bundles), GitOps-Übergabe (null Produktiv-Cloud-Credentials), 9-Tool Factory MCP (OAuth 2.1 PKCE / PAT) und natives Remote-SSH (:2222).",
    "",
    `- Vollständige Doku in einer Datei: ${base}/de/llms-full.txt`,
    `- Trust Center (Architektur, 4-Rollen-Matrix, DORA-Sicherheitskontrollen): ${base}/de/trust/`,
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

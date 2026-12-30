---
title: "Factory MCP (9 Tools) & Auth"
description: "Lokale Coding-Agenten (OpenCode, Claude Code, Codex, Cursor) über OAuth 2.1 PKCE oder PAT und die 9 externen Factory-MCP-Tools mit Kabiro verbinden."
section: "reference"
sectionOrder: 3
order: 2
lang: "de"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external.ts"
agentPrompt: "Nutze den Kabiro-MCP-Server (siehe https://kabiro.org/de/docs/factory-mcp.md): rufe projects({ action: 'list' }), danach projects({ action: 'overview', projectID }) und ticket({ action: 'get', ticketID }) auf, um mein aktives Ticket zu prüfen."
nextSteps:
  - slug: "remote-ssh"
    title: "Natives Remote-SSH (:2222)"
    reason: "MCP-Kontext mit nativem SSH-Zugang in VS Code, Cursor oder Zed kombinieren."
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "setup({ action: 'validate' }) gegen Kabiros Live-Zod-Schemas ausführen."
---

Kabiro stellt einen Remote-MCP-Server (Model Context Protocol) unter `https://<ihr-kabiro>/api/mcp` bereit, abgesichert über **Nutzer-OAuth-2.1 + PKCE** (`/.well-known/oauth-authorization-server`, RFC 8414) oder eng gescopete **Personal Access Tokens (PATs)**. Lokale Coding-Agenten lesen und steuern Tickets, Wiki, Evidence, System-Topologie, Releases und Workspaces ohne geteilte statische API-Keys und ohne lokale Secrets.

## Lokalen Coding-Agenten verbinden

<div class="docs-tabs" data-tabs data-tab-sync="mcp-client">
  <div class="docs-tabs-bar" role="tablist" aria-label="MCP-Client-Setup">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="opencode" aria-selected="true">OpenCode</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="claude" aria-selected="false">Claude Code</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cursor" aria-selected="false">Cursor / JSON-Config</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="opencode">
    <pre><code>opencode mcp add kabiro --url https://factory.example.com/api/mcp
# Danach über /mcps im Browser anmelden (OAuth 2.1 PKCE)</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="claude" hidden>
    <pre><code>claude mcp add --transport http kabiro https://factory.example.com/api/mcp
# Beim ersten Aufruf im Browser per OAuth 2.1 PKCE bestätigen</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cursor" hidden>
    <pre><code>{
  "mcpServers": {
    "kabiro": {
      "url": "https://factory.example.com/api/mcp"
    }
  }
}</code></pre>
  </div>
</div>

## Vollständige Referenz: Die 9 externen Factory-MCP-Tools

Lesende Aufrufe (`projects`, `wiki` list/read/search, `ticket` list/get, `delivery` status, `system`, `conversations`, `workspace` list/ssh) **wecken niemals pausiertes Sandbox-Compute und starten niemals KI-Inferenz**.

| Tool | Exakte Actions | Aufgabe |
| :--- | :--- | :--- |
| `projects` | `list`, `overview` | Zugängliche Projekte auflisten oder einen 1-Call-Snapshot (aktive Tickets, Wiki, Workspaces, Releases, offene Incidents) laden. |
| `wiki` | `list`, `read`, `search`, `create`, `update` | Projekt-Wiki-Seiten durchsuchen, lesen, anlegen oder mit optimistischer Versionsprüfung (`expectedVersion`) aktualisieren. |
| `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Freigegebene Spec-Revisionen lesen, Anforderungen anlegen/schärfen oder Umsetzung freigeben und starten. |
| `workspace` | `list`, `open`, `ssh`, `start`, `resume`, `pause` | Substrate-microVM-Workspaces verwalten und native OpenSSH-Koordinaten (`:2222`) für interaktive Shells abrufen. |
| `delivery` | `status`, `submit` | Exakte Commit-CI, Safety Proof und Evidence-Status prüfen oder einen gespeicherten Workspace-Stand einreichen. |
| `system` | `topology`, `incidents` | Beobachtete System-Studio-Topologie (Services, OTLP-Signale, Releases) und offene Incidents inspizieren. |
| `releases` | `list`, `publish` | Unveränderliche Projekt-Release-Artefakte mit Commit-SHAs und Prüfsummen auflisten oder veröffentlichen. |
| `conversations` | `list`, `read` | Zugängliche Companion-Threads (geteilte Ticket-Threads und eigene Projekt-Threads) lesen. |
| `setup` | `scan`, `validate` | Bestehendes Repo scannen und `.kabiro/system.json` sowie Verification-Workflows gegen Live-Zod-Schemas prüfen. |

## Outbound-MCP-Verbindungen (für Kabiro-Agenten)

Für externe MCP-Server, die *von* Kabiro-Agenten genutzt werden (z. B. Sentry oder Datadog), konfigurieren Administratoren und Projektleitungen freigegebene HTTPS-Endpunkte unter **Einstellungen → MCP-Verbindungen** mit Write-only-Secrets in OpenBao. Siehe [Projekt-Wiki, Skills &amp; MCP-Bibliothek](/de/docs/wiki-and-skills/).

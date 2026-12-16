---
title: "Factory MCP (10 Tools) & Auth"
description: "Lokale Coding-Agenten (OpenCode, Claude Code, Codex, Cursor) per OAuth 2.1 PKCE mit den 10 External-Factory-MCP-Tools verbinden."
section: "reference"
sectionOrder: 3
order: 2
lang: "de"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
agentPrompt: "Nutze den Kabiro-MCP-Server (siehe https://kabiro.org/de/docs/factory-mcp.md): rufe projects({ action: 'list' }), dann projects({ action: 'overview', projectID }) und ticket({ action: 'get', ticketID }) auf, um mein aktives Ticket zu prüfen."
nextSteps:
  - slug: "remote-ssh"
    title: "Natives Remote-SSH (:2222)"
    reason: "MCP-Kontext mit nativem SSH-Zugriff in VS Code, Cursor oder Zed kombinieren."
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Manifeste per setup({ action: 'validate' }) gegen Live-Zod-Schemas prüfen."
---

Kabiro bietet unter `https://<ihr-kabiro>/api/mcp` einen Remote-MCP-Server mit **OAuth 2.1 + PKCE** (`/.well-known/oauth-authorization-server`, RFC 8414). Lokale Coding-Agenten prüfen Tickets, Wiki, Verifikation, Agents Studio, System-Topologie und Workspaces ohne statische API-Keys und ohne Secrets auf dem Entwickler-Laptop.

## Coding-Agent verbinden

<div class="docs-tabs" data-tabs data-tab-sync="mcp-client">
  <div class="docs-tabs-bar" role="tablist" aria-label="MCP-Client einrichten">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="opencode" aria-selected="true">OpenCode</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="claude" aria-selected="false">Claude Code</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cursor" aria-selected="false">Cursor / JSON-Config</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="opencode">
    <pre><code>opencode mcp add kabiro --url https://factory.example.com/api/mcp
# Danach im Browser über /mcps anmelden (OAuth 2.1 PKCE)</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="claude" hidden>
    <pre><code>claude mcp add --transport http kabiro https://factory.example.com/api/mcp
# Beim ersten Aufruf den OAuth-2.1-PKCE-Login im Browser bestätigen</code></pre>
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

## Vollständige Referenz: Die 10 External-Factory-MCP-Tools

Reine Lese-Aufrufe (`projects`, `wiki`, `ticket` get/list, `delivery` get, `system`, `conversations`) **wecken niemals Sandbox-Compute und starten niemals KI-Inferenz**.

| # | Tool | Hauptaktionen | Funktion |
| :--- | :--- | :--- | :--- |
| 1 | `projects` | `list`, `overview` | Zugängliche Projekte auflisten oder kompletten 1-Call-Überblick (Tickets, Wiki-Index, Workspaces, Agenten, Releases, offene Incidents) laden. |
| 2 | `wiki` | `list`, `read`, `search` | Projekt-Wiki-Seiten (Architektur, Entscheidungen, Runbooks) durchsuchen und lesen. |
| 3 | `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Freigegebene Spec-Revisionen und technisches Design prüfen, Anforderungen pflegen oder Umsetzung starten. |
| 4 | `workspace` | `list`, `open`, `start`, `pause`, `ssh`, `takeOver`, `release`, `exec`, ... | Substrate-Workspaces steuern, native SSH-Koordinaten abrufen, Schreibhoheit übergeben oder begrenzte Befehle ausführen. |
| 5 | `delivery` | `get`, `submit` | Verifikations-Checks am exakten Commit, Read-Only-Auto-Review-Befunde, App-QA-Nachweise und PR-Status prüfen oder Workspace-Änderung einreichen. |
| 6 | `agents` | `list`, `scaffold`, `saveInstructions`, `runEvals` | Repo-Agenten/Workflows/Runs/Evals aus `.kabiro/agents.json` prüfen, Agenten anlegen, Instruktionen aktualisieren oder Evals ausführen. |
| 7 | `system` | `topology`, `incidents` | Beobachtete System-Studio-Topologie (Services, OTLP-Kanten, Releases, MCPs) und offene Produktions-Incidents abrufen. |
| 8 | `releases` | `list`, `publish` | Unveränderliche Projekt-Release-Artefakte mit Commit-SHAs und Prüfsummen auflisten oder veröffentlichen. |
| 9 | `conversations` | `list`, `read` | Zugängliche Web-Orchestrator-Threads (geteilte Ticket-Threads und eigene private Projekt-Threads) lesen, um lokal nahtlos weiterzuarbeiten. |
| 10 | `setup` | `scan`, `validate`, `readiness` | Bestehendes Repository auf Runtimes/CI/IaC/Agenten scannen, `.kabiro/*`- & Verifikationsdateien gegen Live-Schemas validieren und Projekt-Bereitschaft prüfen. |

## Ausgehende MCP-Governance

Für externe MCP-Server, die *von* Kabiro-Coding-Agenten in Workspaces genutzt werden, geben Administration und Projektleitung explizite Server-URLs frei und hinterlegen Zugangsdaten verschlüsselt in OpenBao. Nicht freigegebene MCP-Ziele sind standardmäßig gesperrt.

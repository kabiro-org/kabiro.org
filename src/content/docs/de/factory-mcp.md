---
title: "External Factory MCP (/api/mcp)"
description: "Vollständige Referenz aller 11 konsolidierten Kabiro-MCP-Tools per OAuth 2.1 PKCE für OpenCode, Claude Code, Cursor und Codex."
section: "remote-dev"
sectionOrder: 3
order: 1
lang: "de"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
---

Verbinden Sie Ihren lokalen Coding-Agenten (**OpenCode**, **Claude Code**, **Cursor**, **Codex** oder `t3code`) direkt mit Kabiros Tickets, Wiki, Workspaces, Agents Studio, System Studio und Verifikations-Status über **OAuth 2.1 PKCE** (RFC-8414-Discovery unterstützt). Es werden weder statische API-Keys noch lokale Repo-Kopien benötigt.

## Client verbinden

Kopieren Sie die MCP-URL Ihrer Installation mit einem Klick im **Account**-Menü von Kabiro (`https://<your-kabiro>/api/mcp`):

### OpenCode

```sh
opencode mcp add kabiro --url https://factory.example.com/api/mcp
# Interaktiv über /mcps per OAuth 2.1 PKCE anmelden (Scope: kabiro:work)
```

### Claude Code

```sh
claude mcp add --transport http kabiro https://factory.example.com/api/mcp
```

### Cursor / Generischer HTTP-MCP-Client (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "kabiro": {
      "url": "https://factory.example.com/api/mcp"
    }
  }
}
```

## Vollständige Referenz: Alle 11 konsolidierten MCP-Tools

Jeder Aufruf wird gegen Ihre authentifizierte Kabiro-Rolle und Projektmitgliedschaft geprüft:

| # | Tool | Aktionen (`action`) | Aufgabe & Sicherheitsgrenzen |
| :-: | :--- | :--- | :--- |
| 1 | `projects` | `list`, `overview` | Read-Only. Projekte listen oder 1-Call-Überblick (Tickets, Wiki-Index, Workspaces, Agenten, Deploy-Targets, Releases, offene Incidents) ohne Compute zu wecken. |
| 2 | `wiki` | `list`, `read`, `search` | Read-Only. Verifizierte Projekt-Wiki-Seiten listen, lesen oder durchsuchen. Weckt niemals Compute. |
| 3 | `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Tickets inkl. genehmigter Spec-Revision, Design und aktivem Change prüfen, Entwürfe speichern oder Umsetzung starten. |
| 4 | `agents` | `list`, `createAgent`, `updateAgent`, `syncRepo`, `publishToRepo` | Agents Studio (Agenten, Workflows, Runs, Evals) einsehen/verwalten, aus Git synchronisieren oder Änderungen als Repo-PR veröffentlichen. |
| 5 | `system` | `topology`, `incidents` | Read-Only. Live System-Studio-Topologie (Services, OTLP-Edges, Releases, Targets) oder offene Produktiv-Incidents abrufen. |
| 6 | `deploy` | `list`, `scaffold`, `plan`, `reconcile`, `promote` | Pulumi-TypeScript-Deploy-Targets & Dry-Run-Pläne steuern. **`promote` gilt nur für Nicht-Produktion; Produktiv-Promotions erfordern immer menschliche Freigabe in der Kabiro-UI.** |
| 7 | `releases` | `list`, `publish` | Unveränderliche Projekt-Release-Artefakte mit Checksums listen oder veröffentlichen. |
| 8 | `conversations` | `list`, `read` | Read-Only. Geteilte Ticket-Orchestrator-Threads oder eigene private Projekt-Threads aus dem Browser nahtlos fortsetzen. |
| 9 | `setup` | `scan`, `validate`, `readiness` | Bestands-Repositories übernehmen: Repo-Pfade scannen, `.kabiro/*` & Verifikations-YAML gegen Live-Zod-Schemas validieren oder Readiness prüfen. |
| 10 | `workspace` | `list`, `open`, `start`, `pause`, `resume`, `takeOver`, `release`, `ssh`, `exec`, `execRead`, `execCancel` | Substrate-Workspaces steuern, Ticket-Writer-Ownership übergeben, OpenSSH-Koordinaten abrufen oder begrenzte Headless-Befehle ausführen/lesen/abbrechen. |
| 11 | `delivery` | `status`, `submit` | Exact-Commit-Verifikation, unabhängige Review-Befunde, Writer-Epoch und Delivery-Freigaben prüfen oder einen gespeicherten Workspace-Stand einreichen. |

## Die ersten 3 Tool-Aufrufe zum Ausprobieren

Fügen Sie diesen Prompt in Ihren verbundenen lokalen Coding-Agenten ein:

```text
Nutze den Kabiro-MCP-Server:
1. Rufe projects({ action: "list" }) auf, um meine zugänglichen Projekte zu finden.
2. Rufe projects({ action: "overview", projectID: "<id>" }) für einen Gesamtüberblick auf, ohne Compute zu starten.
3. Rufe ticket({ action: "get", ticketID: "<id>" }) und workspace({ action: "ssh", workspaceID: "<id>" }) auf, damit wir direkt am aktiven Ticket arbeiten können.
```

## Ausgehende MCP-Governance

Wenn Kabiro-Projekte *ausgehende* Drittanbieter-MCP-Server einbinden, müssen Projektleitung oder Administratoren die Schemas prüfen und Tools explizit freigeben. Read-Only Auto-Reviewer erhalten niemals Projekt-MCP-Tools.

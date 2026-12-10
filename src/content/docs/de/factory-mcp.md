---
title: "External Factory MCP (/api/mcp)"
description: "OpenCode, Claude Code, Codex oder Cursor per OAuth 2.1 PKCE direkt mit Kabiros 11 konsolidierten MCP-Tools verbinden."
section: "remote-dev"
sectionOrder: 3
order: 1
lang: "de"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
---

Nutzen Sie Ihren bevorzugten lokalen Coding-Agenten (**OpenCode**, **Claude Code**, **Codex**, **Cursor**, `t3code`) direkt gegen Kabiros Tickets, Wiki, Verifikation, Agents Studio, System Studio und isolierte Substrate-Workspaces, ohne Quellcode oder Secrets auf Ihren Laptop zu kopieren.

## Schnellverbindung (OAuth 2.1 PKCE)

Kopieren Sie die MCP-URL Ihrer Installation mit einem Klick im **Account**-Menü von Kabiro oder fügen Sie sie direkt hinzu:

```sh
opencode mcp add kabiro --url https://YOUR_KABIRO/api/mcp
# Interaktiv per OAuth 2.1 PKCE anmelden (RFC-8414-Discovery unterstützt)
```

Andere MCP-kompatible Clients nutzen exakt denselben Endpunkt `https://YOUR_KABIRO/api/mcp` und authentifizieren sich über Ihre persönliche Kabiro-Identität mit PKCE. Statische API-Keys sind nicht erforderlich.

## Konsolidierte External-MCP-Fähigkeiten

Kabiro stellt eine kompakte, rollengeprüfte MCP-Tool-Oberfläche über den gesamten Factory-Lifecycle bereit:

| Bereich | Fähigkeiten |
| :--- | :--- |
| **Factory-Kontext & Tickets** | Projekte einsehen, Tickets listen und lesen (genehmigte Spec-Revisionen, Design, aktiver Change), Entwürfe speichern und freigegebene Umsetzung starten. |
| **Wiki & Wissen** | Verifizierte Wiki-Seiten rein lesend listen, lesen und durchsuchen, ohne Workspace-Compute aufzuwecken oder Inferenz zu starten. |
| **Delivery & Releases** | Verifikation am exakten Commit, unabhängige Review-Befunde, App-QA-Nachweise und PR-Status prüfen sowie geprüfte Releases veröffentlichen. |
| **Workspaces, Dateien & Befehle** | Workspaces öffnen, starten oder pausieren; Remote-Befehle ausführen (überleben Laptop-Disconnects); Dateien mit optimistischer Versionierung bearbeiten; SHA-256-Binärtransfers bis 128 MiB. |
| **Yjs-Kollaboration & Übergabe** | Persönliche Workspaces teilen, Live-Yjs-Buffer unter eigener Identität editieren und explizite `takeOverTicketEditing` / `releaseTicketEditing`-Übergaben ausführen. |
| **Agents & System Studios** | Mastra-Agenten synchronisieren oder ins Repo veröffentlichen (`Agents Studio`), System-Topologie lesen, Pulumi-Infra erzeugen sowie `plan` / `reconcile` / `approveAndApply` steuern. |

## Ausgehende MCP-Governance

Wenn Kabiro-Projekte *ausgehende* Drittanbieter-MCP-Server nutzen, müssen Administratoren oder Projektleitungen deren Schemas prüfen und Tools explizit freigeben. Read-Only Auto-Reviewer erhalten niemals Projekt-MCP-Tools.

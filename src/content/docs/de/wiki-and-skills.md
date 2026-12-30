---
title: "Projekt-Wiki, Skills & MCP-Bibliothek"
description: "Manuell-first Projekt-Wiki (UI, Companion und MCP), dreistufige Skills (System / Projekt / Persönlich) und OpenBao-abgesicherte Outbound-MCP-Verbindungen."
section: "guides"
sectionOrder: 2
order: 4
lang: "de"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/integrations/mcp/controller.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/wiki-and-skills.md und hilf mir, Projekt-Wiki-Seiten, gescopete Skills und Outbound-MCP-Verbindungen sauber zu strukturieren."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Details zu .kabiro/system.json und kabiro-verification.yml nachschlagen."
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Wiki-Seiten direkt aus Ihrem lokalen Coding-Agenten lesen und aktualisieren."
---

Kabiro hält Architekturdokumentation, wiederverwendbare Agent-Skills und freigegebene Outbound-MCP-Verbindungen sauber versioniert — ohne jemals ungefragte Hintergrund-Inferenz auszulösen.

## Manuell-first Projekt-Wiki

- **Keine versteckten KI-Kosten:** Öffnen, Bearbeiten oder Speichern einer Wiki-Seite startet niemals Modell-Inferenz und weckt kein Sandbox-Compute.
- **Direktes Arbeiten überall:** Legen Sie Seiten direkt im **Wiki**-Bereich an, bitten Sie den **Single Companion** (Orchestrator-Thread) um fundierte Entwürfe gegen das aktuelle Repository oder nutzen Sie das externe Factory MCP (`wiki({ action: "list" | "read" | "search" | "create" | "update" })`) aus Ihrem lokalen Coding-Agenten.
- **Fundierte Planung:** Hängen Sie beliebige Wiki-Seiten als **Context Chip** im Companion an, damit Ticket-Specs und Coding-Runs exakt auf Ihren ADRs, Runbooks und Compliance-Grenzen aufsetzen.

## Gescopete Skills (`System · Projekt · Persönlich`)

Skills verpacken wiederkehrende Abläufe, Coding-Konventionen oder Prüf-Checklisten als versionierte Markdown-Anweisungen unter **Einstellungen → Skills**:

- **System-Skills:** Zentral von Administratoren für die gesamte Installation gepflegt.
- **Projekt-Skills:** Von Projektleitungen für ein konkretes Repository gepinnt und getrennt für `Planung` und `Build` freigeschaltet.
- **Persönliche Skills:** Privat für einzelne Entwickler; werden **niemals** an Hintergrund-Ticket-Runs oder unabhängige Verification vererbt.
- **Read-only-Mount &amp; Review-Isolation:** Freigegebene Build-Skills werden read-only (`0555`, root-owned) in Build-Workspaces gemountet; unabhängige Verification-Sandboxes bleiben isoliert, damit Review-Ergebnisse objektiv bleiben.

## Kuratierte Outbound-MCP-Verbindungen

Wenn Kabiro-Agenten Zugriff auf externe Engineering-Tools (wie Sentry, Datadog oder interne HTTPS-MCP-Server) brauchen, verwalten Administratoren und Projektleitungen diese unter **Einstellungen → MCP-Verbindungen**:

- **Drei Scopes &amp; Rollen-Steuerung:** Freischaltung pro `System`, `Projekt` oder `Persönlich` getrennt für `Planung` und/oder `Build` (begrenzt auf maximal 8 Verbindungen pro Rolle und 32 Tools pro Server).
- **In OpenBao verschlüsselte Secrets:** Bearer-Tokens und Custom-Auth-Header liegen write-only in OpenBao (`none`, `bearer` oder `header`) — Entwickler kopieren keine geteilten API-Keys auf Laptops.
- **Fail-closed Transport-Hygiene:** Outbound-MCP-Endpunkte verlangen öffentliche HTTPS-URLs (private SSRF-Ziele und Credential-weiterleitende Redirects werden blockiert) und persönliche Verbindungen werden niemals an Hintergrundjobs vererbt.

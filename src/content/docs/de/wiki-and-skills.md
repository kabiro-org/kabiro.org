---
title: "Wiki, Skills & Learning-Audits"
description: "Mitwachsendes Projekt-Wiki, gegliederte Skills, OpenCode Learning Repo-Audits und gebündelte Guardrail-Tickets."
section: "guides"
sectionOrder: 2
order: 5
lang: "de"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/agents/learning/service.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/wiki-and-skills.md und hilf mir, Projekt-Wiki-Seiten, Skills und Learning-Guardrail-Audits zu strukturieren."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Die deklarativen Dateien prüfen, die das Projekt steuern."
  - slug: "factory-mcp"
    title: "Factory MCP (10 Tools) & Auth"
    reason: "Wiki-Seiten und Tickets direkt aus dem lokalen Coding-Agenten lesen."
---

Kabiro hält Architekturdokumentation, wiederverwendbare Agenten-Skills und laufende Engineering-Guardrails synchron zur Codebasis, ohne ungefragte KI-Inferenz auszulösen.

## Mitwachsendes Projekt-Wiki

- **Manuelle Pflege zuerst:** Bearbeiten oder Speichern einer Wiki-Seite startet niemals einen KI-Lauf.
- **Fundierte Aktualisierung:** Fachbereich und Entwicklung können gezielte Wiki-Updates auf Basis des aktuellen Repository-Commits anfordern, inklusive vollständiger Revisionshistorie und lesbarer Diffs.
- **Zero-Compute-MCP-Zugriff:** Lokale Coding-Agenten durchsuchen und lesen das Projekt-Wiki per `wiki({ action: "list" | "read" | "search" })`, ohne Sandbox-Compute zu wecken.

## Gegliederte Skills

Skills bündeln wiederkehrende Abläufe, Coding-Konventionen oder fachliche Prüfungen als versionierte Markdown-Anweisungen:

- **Persönliche Bibliothek:** Privat für einzelne Entwickler; wird niemals von Hintergrund-Automation oder Team-Läufen geerbt.
- **Projekt- & System-Skills:** Werden von Projektleitung oder Administration explizit gepinnt und schreibgeschützt (`0555`, root-owned) in Build-Workspaces gemountet.
- **Review-Isolation:** Unabhängige Read-Only-Auto-Review-Läufe mounten keine Build-Skills, damit Prüfer objektiv bleiben.

## OpenCode Learning-Engine, Repo-Audits & Guardrail-Bundling

Kabiros Learning-Engine läuft als kurzlebiger **OpenCode Coding-Agent**, geforkt vom **Zero-Secret-Basis-Tag** des Projekts (mit Entwicklungs-Egress und niedriger Priorität, sodass aktive Entwicklungsarbeit niemals verdrängt wird):

1. **Änderungsanalyse & Clean-Context Repo-Audits:** Prüft abgeschlossene Änderungen stichprobenartig und fährt periodische (alle 10 gemergten Änderungen mit 24h-Cooldown) oder manuelle Clean-Context-Repository-Audits auf exakten Commit-SHAs.
2. **Guardrail-Ticket-Bundling:** Bündelt 1 bis 12 verwandte Vorschläge in ein strukturiertes **Guardrail-Ticket** (mit polyglottem Anforderungs-Blueprint), statt unzählige Mini-Tickets zu streuen oder Einstellungen still im Hintergrund umzuschreiben.
3. **Menschliche Kontrolle:** Jede vorgeschlagene Wiki-Änderung, Skill-Anpassung oder jedes Guardrail-Ticket benötigt explizite menschliche Freigabe.

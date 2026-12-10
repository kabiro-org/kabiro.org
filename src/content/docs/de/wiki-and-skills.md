---
title: "Wiki, Skills & Self-Learning"
description: "Mitwachsende Projekt-Dokumentation, gegliederte Skill-Bibliotheken und gesteuerte Self-Learning-Vorschläge."
section: "product"
sectionOrder: 2
order: 5
lang: "de"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/planning/knowledge/"
---

Jede geprüfte Änderung, jeder Review-Thread und jeder Produktiv-Incident enthält wertvolles Fachwissen, das Teams nach einem Merge häufig verlieren. Kabiro hält dieses Wissen in einem lebenden **Wiki- & Skill-System** fest.

## Projekt-Wiki mit voller Historie

- Fachbereich, Entwicklung und Projektleitung pflegen Fachregeln, Architektur-Entscheidungen und Runbooks direkt im **Wiki** (`Wiki` im Top-Dock).
- Jede Seite besitzt eine lückenlose Revisions-Historie mit Diffs. Das Bearbeiten von Wiki-Seiten startet **niemals** ungefragt KI-Inferenz.
- Sowohl der Orchestrator als auch lokale MCP-Agenten (`listWikiPages`, `readWikiPage`, `searchWiki`) nutzen das Wiki als verifizierten Projektkontext.

## Gegliederte Skill-Bibliothek

Skills kapseln wiederholbare Engineering- und QA-Praktiken (z. B. `form-qa.md`, Migrations-Checklisten oder Validierungsregeln):

- **Persönliche Skills:** Privat für einzelne Nutzer zum Ausprobieren.
- **Projekt- & System-Skills:** Versioniert und explizit durch Projektleitung oder Administratoren gepinnt, damit Coding-Agenten deterministischen Team-Standards folgen.
- Unabhängige QA-Review-Läufe mounten bewusst keine Build-Skills, um das Ergebnis objektiv zu prüfen.

## Gesteuertes Self-Learning

Signale aus abgeschlossenen Reviews, wiederkehrenden QA-Hinweisen und diagnostizierten Monitoring-Incidents erscheinen als **Learning Proposals**. Erst nach menschlicher Prüfung und Freigabe aktualisieren sie ein Wiki-Dokument oder pinnen eine neue Skill-Version.

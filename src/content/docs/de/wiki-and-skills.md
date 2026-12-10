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

Jede geprüfte Änderung, jeder Review-Thread und jeder Produktiv-Incident enthält wertvolles Fachwissen, das nach einem Merge sonst verloren geht. Kabiro hält es strukturiert und versioniert im **Wiki- & Skill-System** fest.

## Projekt-Wiki mit voller Historie

- Fachbereich, Entwicklung und Projektleitung pflegen Fachregeln, Architektur-Entscheidungen (ADRs) und Runbooks direkt im **Wiki** (`Wiki` im Top-Dock).
- Jede Seite besitzt eine vollständige Revisions-Historie mit Diffs. Das Lesen oder Bearbeiten von Wiki-Seiten startet **niemals** ungefragt KI-Inferenz.
- Lokale Agenten lesen verifizierte Wiki-Seiten rein lesend über MCP `wiki({ action: "list" | "read" | "search", projectID })`, ohne Workspace-Compute aufzuwecken.

## Gegliederte Skill-Bibliothek

Skills kapseln wiederholbare Engineering- und QA-Praktiken (z. B. `form-qa.md`, Migrations-Checklisten oder Validierungsregeln):

1. **Persönliche Skills:** Privat für einzelne Nutzer zum Ausprobieren.
2. **Projekt- & System-Skills:** Versioniert und explizit durch Projektleitung oder Administratoren gepinnt, damit Coding-Agenten deterministischen Team-Standards folgen.
3. **Unabhängige QA-Review-Isolation:** Read-Only-QA-Review-Läufe mounten bewusst keine Build-Skills, um Code objektiv gegen die freigegebene Spezifikation zu prüfen.

## Gesteuerte Self-Learning-Vorschläge

Signale aus abgeschlossenen Reviews, wiederkehrenden App-QA-Befunden und diagnostizierten Produktiv-Incidents erscheinen als **Learning Proposals**. Nichts ändert sich stillschweigend im Hintergrund: Ein Mensch prüft und genehmigt jeden Vorschlag, bevor ein Wiki-Dokument aktualisiert oder eine neue Skill-Version gepinnt wird.

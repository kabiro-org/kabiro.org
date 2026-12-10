---
title: "Tickets, Verifikation & App-QA"
description: "Manuelles Anforderungs-Authoring, KI-Interviews, Verifikation am exakten Commit, Read-Only Auto-Review und Multi-User Live-Preview-QA."
section: "product"
sectionOrder: 2
order: 1
lang: "de"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
---

Kabiro arbeitet konsequent **anforderungsgetrieben**, damit Coding-Agenten ausschließlich explizit freigegebenen Umfang umsetzen.

## Manuelles Authoring & KI-Interviews

- Das Lesen, Bearbeiten oder Speichern eines Tickets startet **niemals** ungefragt eine KI-Inferenz.
- Wenn offene Fachfragen geschärft werden sollen, starten Sie ein **KI-Interview** im begleitenden Orchestrator-Chat. Der Assistent stellt strukturierte Auswahlfragen, während die Spezifikation live daneben wächst.
- Ein Klick auf **Umsetzung starten** pinnt und genehmigt exakt die gespeicherte Spezifikations-Revision, bevor Workspace oder Coding-Agent starten.

## Verifikation am exakten Commit & Read-Only Auto-Review

Bevor ein Mensch über die Übergabe entscheidet, laufen zwei unabhängige Prüfungen gegen **denselben unveränderlichen Git-Commit**:

1. **Deterministische Verifikation:** Führt Build-, Lint-, Typecheck- und Test-Befehle des Projekts isoliert aus.
2. **Read-Only Auto-Reviewer:** Prüft den Diff gegen die genehmigten Akzeptanzkriterien **ohne Shell-Zugriff, ohne Schreibrechte, ohne OpenBao-Secrets und ohne Projekt-MCP-Tools**. Hintergrundläufe erben niemals persönliche Zugangsdaten einzelner Nutzer.

## Multi-User Live-Preview & blockierende QA-Threads

Fachbereich und Entwicklung prüfen die laufende Anwendung gemeinsam unter ihrer Live-Preview-URL (`*.runtime.<domain>`):

- Heften Sie **Kommentare direkt an UI-Elemente** oder QA-Aufnahmen an.
- Offene Kommentar-Threads **blockieren das Veröffentlichen**, bis Agent oder Entwickler sie überarbeitet und erledigt haben und die Verifikation am aktualisierten Commit erneut grün ist.
- **Veröffentlichen** überführt den geprüften Stand nach Staging und erzeugt ein unveränderliches Release-Artefakt.

---
title: "Tickets, Verifikation & App-QA"
description: "Manuelles Anforderungs-Authoring, KI-Interviews, Verifikation am exakten Commit, Read-Only Auto-Review und Live-Preview-QA."
section: "product"
sectionOrder: 2
order: 1
lang: "de"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
---

Kabiro arbeitet konsequent **anforderungsgetrieben**, damit Coding-Agenten ausschließlich explizit freigegebenen Umfang umsetzen und jedes Release auf exakten Commit-Nachweisen basiert.

<figure>
  <img src="/screens/spec-light.jpg" alt="Kabiro Spezifikation, Akzeptanzkriterien und technisches Design vor Freigabe" class="dark:hidden" loading="lazy" />
  <img src="/screens/spec-dark.jpg" alt="Kabiro Spezifikation und Akzeptanzkriterien im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Anforderungen & Spec-Freigabe: manuell pflegen oder offene Fragen im optionalen KI-Interview schärfen, bevor die Umsetzung startet.</figcaption>
</figure>

## Schritt 1: Manuelles Authoring & optionales KI-Interview

1. **Keine ungefragte Inferenz:** Das Öffnen, Lesen, Bearbeiten oder Speichern eines Tickets startet niemals automatisch einen KI-Lauf.
2. **Optionales KI-Interview:** Wenn Randfälle offen sind, starten Sie ein Interview im begleitenden Orchestrator-Chat. Der Assistent stellt strukturierte Fragen, während das Konzept live daneben wächst.
3. **Explizite Freigabe:** Ein Klick auf **Umsetzung starten** pinnt und genehmigt exakt die gespeicherte Spezifikations-Revision, bevor Workspace oder Coding-Agent starten.

## Schritt 2: Exact-Commit-Verifikation & Read-Only Auto-Review

Bevor ein Mensch eine Änderung prüft, laufen zwei automatische Gates gegen **denselben unveränderlichen Git-Commit-SHA**:

1. **Deterministische Verifikation:** Führt `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) isoliert aus.
2. **Read-Only Auto-Reviewer:** Prüft den Diff gegen die genehmigten Akzeptanzkriterien **ohne Shell-Zugriff, ohne Schreibrechte, ohne OpenBao-Secrets und ohne Projekt-MCP-Tools**. Unabhängige Review-Läufe mounten keine Build-Skills und erben niemals persönliche Nutzer-Zugangsdaten.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro Review-Ansicht mit grünen CI-Checks und Live-Preview vor dem Veröffentlichen" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro Review-Ansicht im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Verifikation & Review: Exact-Commit-CI-Checks, Auto-Review-Befunde, App-QA-Aufnahme und Live-Preview vor der Übergabe prüfen.</figcaption>
</figure>

## Schritt 3: Multi-User Live-Preview & blockierende QA-Threads

Fachbereich und Entwicklung prüfen die laufende Vorschau (`*.runtime.<domain>`) gemeinsam:

- Heften Sie **Inline-Kommentare** direkt an UI-Elemente der Live-Vorschau oder an QA-Aufnahmen an.
- Offene Kommentar-Threads **blockieren das Veröffentlichen**, bis Agent oder Entwickler sie behoben haben und die Verifikation am neuen Commit wieder grün ist.
- **Veröffentlichen** überführt den geprüften Stand nach Staging und erzeugt ein unveränderliches Release-Artefakt mit Checksums.

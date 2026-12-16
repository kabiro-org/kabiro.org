---
title: "Tickets, Verifikation & Focus Review"
description: "Manuelles Anforderungs-Authoring, optionales KI-Interview, Verifikation am exakten Commit, Read-Only Auto-Review und Focus Review Video."
section: "guides"
sectionOrder: 2
order: 1
lang: "de"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/tickets-and-review.md und hilf mir, Ticket-Akzeptanzkriterien und Verifikations-Checks für mein Projekt zu strukturieren."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "Workspaces, Shared IDE & Yjs"
    reason: "Wie freigegebene Tickets in isolierten Substrate-microVMs umgesetzt werden."
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning-Audits"
    reason: "Wiederkehrende Review-Befunde als gebündelte Guardrail-Tickets absichern."
---

Kabiro erzwingt einen **anforderungsgetriebenen** Ablauf. Coding-Agenten setzen ausschließlich explizit freigegebenen Umfang um, und jede Auslieferung stützt sich auf Nachweise am exakten Git-Commit.

<figure>
  <img src="/screens/spec-light.jpg" alt="Kabiro Spezifikation, Akzeptanzkriterien und technisches Design vor der Freigabe" class="dark:hidden" loading="lazy" />
  <img src="/screens/spec-dark.jpg" alt="Kabiro Spezifikation und Akzeptanzkriterien im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Anforderungen &amp; Spec-Freigabe: manuell pflegen oder bei Bedarf über ein strukturiertes KI-Interview schärfen, bevor Implement gestartet wird.</figcaption>
</figure>

## 1. Manuelles Authoring & optionales KI-Interview

- **Null ungefragte Inferenz:** Öffnen, Lesen, Bearbeiten oder Speichern eines Tickets startet niemals einen KI-Lauf und weckt keine Compute-Ressourcen.
- **Optionales KI-Interview:** Bei offenen Randfällen startet das Team im parallelen Orchestrator-Chat ein Interview. Der Assistent stellt strukturierte Rückfragen, während das Konzept-Dokument live mitwächst.
- **Gepinnte Revisions-Freigabe:** Ein Klick auf **Implement** pinnt und bestätigt exakt die gespeicherte Spezifikations-Revision, bevor ein Workspace gestartet wird.

## 2. Verifikation am exakten Commit & Read-Only Auto-Review

Bevor ein Mensch eine Änderung prüft, laufen zwei automatische Gates auf dem **exakten, unveränderlichen Git-Commit-SHA**:

1. **Deterministische Verifikation:** Führt `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) in einer isolierten Umgebung aus.
2. **Read-Only Auto-Reviewer:** Prüft den Diff gegen die freigegebenen Akzeptanzkriterien mit **null Shell-Zugriff, null Schreibrechten, null OpenBao-Secrets und null Projekt-MCP-Tools**. Review-Läufe mounten keine Build-Skills und erben niemals persönliche Nutzer-Tokens.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro Review-Ansicht mit grünen CI-Checks und Live-Preview vor dem Veröffentlichen" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro Review-Ansicht im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Verifikation &amp; Review: CI-Status am exakten Commit, Read-Only Auto-Review, Focus Review Video und Live-Preview vor dem Publish.</figcaption>
</figure>

## 3. Focus Review Video & blockierende Multi-User App-QA

Statt roher Terminal-Dumps oder starrer Screenshots zeichnet Kabiro automatische **Focus Review Videos** der laufenden Anwendung auf:

- **YUV420 Pixel-Diff-Cues & virtueller Kamera-Director:** Hebt aktive UI-Übergänge hervor und fokussiert den Review-Player gezielt auf sichtbare Änderungen aus der App-QA.
- **Live-Preview (`*.runtime.<domain>`) & Inline-Kommentare:** Fachbereich und Entwicklung prüfen die laufende Preview gemeinsam und heften Kommentare direkt an UI-Elemente oder Video-Zeitstempel.
- **Blockierende Threads:** Offene Review-Threads blockieren das Veröffentlichen, bis sie behoben sind und die Verifikation am neuen Commit-SHA erneut grün ist.
- **Unveränderliches Release-Artefakt:** Ein Klick auf **Publish** übernimmt den geprüften Commit und erzeugt ein unveränderliches Release-Artefakt mit Prüfsummen.

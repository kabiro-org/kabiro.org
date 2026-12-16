---
title: "Spezifikation, Verifikation & Review"
description: "Wie Kabiro Coding-Agenten an freigegebene Spezifikationen bindet, blinde Read-Only-Reviews fährt und Focus Review Videos zur Freigabe erstellt."
section: "guides"
sectionOrder: 2
order: 1
lang: "de"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/tickets-and-review.md und hilf mir, Ticket-Akzeptanzkriterien und Verifikations-Checks für mein Projekt zu strukturieren."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "Workspaces & Shared IDE"
    reason: "Wie freigegebene Tickets in isolierten Substrate-microVMs umgesetzt werden."
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning-Audits"
    reason: "Wiederkehrende Review-Befunde als gebündelte Guardrail-Tickets absichern."
---

Die meisten KI-Coding-Tools optimieren darauf, möglichst schnell einen Diff zu erzeugen, und überlassen den schwierigen Teil (prüfen, ob der Diff wirklich die fachliche Absicht erfüllt und nichts anderes bricht) überlasteten Reviewern. Kabiro dreht diese Reihenfolge um: **gepinnte Spezifikation vor dem Coding** und **unabhängige Verifikation vor dem menschlichen Review**.

<figure>
  <img src="/screens/focus-spec-light.jpg" alt="Kabiro Spezifikation, Akzeptanzkriterien und technisches Design vor der Freigabe" class="dark:hidden" loading="lazy" />
  <img src="/screens/focus-spec-dark.jpg" alt="Kabiro Spezifikation und Akzeptanzkriterien im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Manuelles Anforderungs-Authoring: direkt pflegen oder bei Bedarf über ein KI-Interview schärfen. Zum Vergrößern klicken.</figcaption>
</figure>

## 1. Manuelles Authoring & gepinnte Spec-Freigabe

- **Null ungefragte KI-Läufe:** Öffnen, Lesen, Bearbeiten oder Speichern eines Tickets löst niemals Inferenz aus und weckt keine Sandbox-Ressourcen.
- **Optionales KI-Interview:** Sind Randfälle unklar, bitten Sie den Orchestrator neben dem Dokument um ein Interview. Er stellt gezielte Rückfragen und schärft Akzeptanzkriterien und Non-Goals live mit.
- **Gepinnter Freigabe-Gate:** Ein Klick auf **Implement** friert exakt die gespeicherte Spezifikations-Revision ein. Jeder folgende Coding- und Review-Lauf bezieht sich verbindlich auf diese unveränderliche Revisions-ID.

## 2. Deterministische Verifikation & blinder Read-Only-Reviewer

Sobald der Coding-Agent seine Änderungen committet, laufen zwei automatische Gates auf dem **exakten, unveränderlichen Git-Commit-SHA**, bevor ein Mensch Zeit ins Review investiert:

1. **Repository-Verifikations-Workflow:** Führt `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) exakt auf dem Pull-Request-SHA aus.
2. **Blinder Read-Only-Auto-Reviewer:** Prüft den Diff streng gegen die gepinnten Akzeptanzkriterien in einer gesperrten Review-Umgebung mit **null Shell-Zugriff, null Schreibrechten, null OpenBao-Secrets, null Build-Skills und null Projekt-MCP-Tools**. Da er weder den Coding-Kontext noch persönliche Nutzer-Tokens erbt, deckt er Scope-Drift und vergessene Randfälle objektiv auf.

<figure>
  <img src="/screens/focus-review-light.jpg" alt="Kabiro Review-Ansicht mit grünen CI-Checks, Recording und Live-Preview vor dem Veröffentlichen" class="dark:hidden" loading="lazy" />
  <img src="/screens/focus-review-dark.jpg" alt="Kabiro Review-Ansicht im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>CI-Status am exakten Commit, Read-Only Auto-Review, Focus Review Video und Live-Preview. Zum Vergrößern klicken.</figcaption>
</figure>

## 3. Focus Review Video & blockierende Live-Preview-QA

Fachbereich und Reviewer sollten keinen Branch lokal auschecken müssen, nur um eine UI-Änderung zu prüfen:

- **Automatisches Focus Review Video:** Während der App-QA zeichnet Kabiro die laufende Anwendung auf und fokussiert die Wiedergabe automatisch auf sichtbar veränderte UI-Bereiche, als schneller visueller Beleg direkt neben dem Diff.
- **Interaktive Live-Preview (`*.runtime.<domain>`):** Fachbereich und Entwicklung klicken gemeinsam durch die echte laufende Anwendung und heften Kommentare direkt an UI-Elemente oder Video-Zeitstempel.
- **Blockierende Review-Threads:** Jeder offene Thread sperrt das Veröffentlichen, bis der Agent (oder ein Entwickler) nachbessert und alle Verifikations-Checks am neuen Commit-SHA erneut grün sind.
- **Unveränderliches Release:** Ein Klick auf **Publish** übernimmt den geprüften Commit und erzeugt ein unveränderliches Release-Artefakt für Ihre GitOps- oder CI-Pipeline.

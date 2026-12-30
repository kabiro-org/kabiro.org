---
title: "Specs, Evidence Deck & Merge Queue"
description: "Gepinnte Spezifikationen, screenshot-basierte Evidence Decks, Safety Proof (Stufe 1-5), Carried Approval, Run Receipts und parallele FIFO Merge Queue."
section: "guides"
sectionOrder: 2
order: 1
lang: "de"
slugKey: "tickets-and-review"
githubPath: "docs/adr/0002-review-evidence-deck-and-safety-proof.md"
agentPrompt: "Lies https://kabiro.org/de/docs/tickets-and-review.md und hilf mir, Ticket-Akzeptanzkriterien, Evidence-Deck-Prüfungen und Merge-Queue-Policies für mein Projekt zu strukturieren."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "microVM-Workspaces & Native ADE"
    reason: "Laufende Coding-Agenten per Live Steering, Checkpoints und Human Handover steuern."
  - slug: "security-and-ops"
    title: "Identität, DORA-Governance & Backups"
    reason: "Four-Eyes-Delivery-Policies, Budget Caps und SLSA-Provenance-Bundles einrichten."
---

Die meisten KI-Coding-Tools optimieren darauf, schnell einen Diff zu erzeugen — und laden den schwierigen Teil (prüfen, ob die Änderung wirklich den Fachwunsch ohne Regressionen erfüllt) bei überlasteten Reviewern ab. Kabiro dreht diese Reihenfolge um: **gepinnte Spezifikation vor dem Code**, **screenshot-basierte Evidence Decks mit ehrlichem Safety Proof** und eine **serielle FIFO Merge Queue**.

## 1. Manuell-first & gepinnte Spec-Freigabe

- **Keine ungefragte Inferenz:** Öffnen, Lesen, Bearbeiten oder Speichern eines Tickets startet niemals KI-Aufrufe und weckt kein Sandbox-Compute.
- **Optionales Companion-Interview:** Bitten Sie den **Single Companion**, offene Randfälle zu schärfen. Er stellt präzise Rückfragen und ergänzt Akzeptanzkriterien und Nicht-Ziele parallel neben dem Chat.
- **Fixierte Revisions-Freigabe:** Ein Klick auf **Umsetzen** pinnt die freigegebene Spec-Revision. Während aktiver Umsetzung bietet eine Nachbesserung einen 1-Klick-Hinweis *An Agent senden*; im Review und in der Merge Queue ist die Spec sauber gesperrt.

## 2. Evidence Deck, Safety Proof (Stufe 1–5) & Run Receipt

Jeder Kandidaten-Commit durchläuft exakte Commit-CI (`.forgejo/workflows/kabiro-verification.yml`) plus einen **unabhängigen Review-Agenten** in einer ephemeren Verification-Sandbox mit **null Git-Push-Rechten und null Produktiv-Secrets**.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro Review Evidence Deck mit CI bestanden, 3/3 Kriterien verifiziert, Safety Proof, Screenshot-Filmstrip, Run Receipt und Veröffentlichen-Button" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro Review Evidence Deck im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Screenshot-first Evidence Deck: Expected-vs.-Observed-Filmstrip, Vorher-Vergleich, Safety Proof, Run Receipt und 1-Klick-Publish. Zum Vergrößern klicken.</figcaption>
</figure>

Prüfer sehen vier konkrete Nachweise auf einer ruhigen Fläche:

- **Evidence Deck:** Vorher/Nachher-Screenshot-Filmstrip (`Vorher`-Umschalter) für jedes verifizierte Szenario, gekoppelt mit einem sofortigen **Live-Preview**-Umschalter (`*.runtime.<domain>`).
- **Safety Proof (Stufe 1–5):** Benennt die zentrale Invariante, die den Merge sicher macht — ehrlich eingestuft von **Stufe 1** (*behauptet*) bis **Stufe 5** (*in der laufenden App reproduziert*) inklusive konkreter `file:line`-Risikohinweise.
- **Run Receipt:** Ruhige einzeilige Kosten- und Laufzeit-Quittung (z. B. `~$0,47 · 3m 15s`) für jeden Ticket-Change.
- **Artifact Feedback & Carried Approval:** Pinnen Sie Kommentare direkt auf eine Screenshot-Region, ein Element der Live Preview oder eine Diff-Zeile. Bei Kleinigkeiten wählen Sie **Beheben & automatisch liefern (Carried Approval)** — sobald der Fix CI besteht und Sicherheitsinvarianten erhält, geht er ohne weitere Review-Schleife direkt in die Merge Queue.

## 3. Parallele Auslieferung: Epic Runs, Waves & FIFO Merge Queue

Zehn parallele Coding-Agenten scheitern, wenn zehn Branches auf `main` kollidieren. Kabiro koordiniert parallele Lieferung nativ (ADR-0004):

- **Epic Runs in Waves:** Bündeln Sie zusammengehörige Tickets mit expliziten Abhängigkeiten in einem Epic. Freigegebene Epic Runs starten jede **Wave** (alle Tickets mit erfüllten Voraussetzungen) parallel in isolierten microVMs.
- **Scope-Overlap-Warnungen:** Erkennt passiv, wenn zwei parallel laufende, noch nicht gemergte Changes dieselben Dateien oder denselben Blast-Radius berühren.
- **Persistente serielle FIFO Merge Queue:** Freigegebene Changes reihen sich strikt nach FIFO auf den Default-Branch ein:
  - Saubere Rebases laufen erneut gegen exakte Commit-CI und mergen per Fast-Forward **ohne** redundante erneute Menschen-Freigabe.
  - Echte Merge-Konflikte werden sauber mit genau einem begrenzten Auto-Repair-Versuch behandelt, bevor das Team benachrichtigt wird.
- **Konfigurierbare Delivery Policy:** Installationen und Projekte wählen zwischen `Standard`, `Human approval` oder technischem **`Four-eyes`**-Vier-Augen-Prinzip, bevor ein Change in die Merge Queue gelangt.

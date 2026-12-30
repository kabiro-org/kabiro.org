---
title: "Specs, Evidence Deck & Merge Queue"
description: "Pinned requirement specs, screenshot-first Evidence Decks, Safety Proof (Level 1-5), Carried Approval, Run Receipts, and parallel FIFO Merge Queue."
section: "guides"
sectionOrder: 2
order: 1
lang: "en"
slugKey: "tickets-and-review"
githubPath: "docs/adr/0002-review-evidence-deck-and-safety-proof.md"
agentPrompt: "Read https://kabiro.org/docs/tickets-and-review.md and help me structure Ticket acceptance criteria, Evidence Deck verification, and Merge Queue delivery policies."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "microVM Workspaces & Native ADE"
    reason: "Steer running coding agents with Live Steering, Checkpoints, and Human Handover."
  - slug: "security-and-ops"
    title: "Identity, DORA Governance & Backups"
    reason: "Enforce Four-eyes Delivery Policies, Budget Caps, and SLSA Provenance Bundles."
---

Most AI coding tools optimize for generating a diff quickly and push the hard work — verifying whether the change satisfies business intent without regressions — onto exhausted reviewers. Kabiro flips that order with **pinned specifications before coding**, **screenshot-first Evidence Decks with honest Safety Proof**, and a **persistent serial FIFO Merge Queue**.

## 1. Manual-First Authoring & Pinned Spec Approval

- **Zero unsolicited inference:** Opening, reading, editing, or saving a Ticket never triggers model calls and never wakes sandbox compute.
- **Optional Companion Interview:** Ask the **Single Companion** to clarify edge cases. It asks concrete questions while updating acceptance criteria and non-goals side by side.
- **Pinned Revision Gate:** Clicking **Implement** freezes the approved specification revision. During active coding, minor edits offer a 1-click *Send to agent* notice; once a Ticket enters Review or the Merge Queue, the spec locks cleanly.

## 2. Evidence Deck, Safety Proof (Level 1–5) & Run Receipt

Every candidate commit runs exact-commit CI (`.forgejo/workflows/kabiro-verification.yml`) plus an **independent Review Agent** inside an ephemeral Verification Sandbox with **zero git push credentials and zero production secrets**.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro Review Evidence Deck with CI passed, 3/3 criteria verified, Safety Proof, screenshot filmstrip, Run Receipt, and Publish button" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro Review Evidence Deck in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Screenshot-first Evidence Deck: Expected vs. Observed filmstrip, Show before toggle, Safety Proof, Run Receipt, and 1-click Publish. Click to expand.</figcaption>
</figure>

Reviewers inspect four concrete artifacts on one calm surface:

- **Evidence Deck:** Before/after screenshot filmstrip (`Show before` comparison toggle) covering each verified user scenario, paired with an instant **Live Preview** toggle (`*.runtime.<domain>`).
- **Safety Proof (Levels 1–5):** States the single core invariant that makes the change safe to ship, graded honestly from **Level 1** (*claimed*) to **Level 5** (*reproduced in the live app*), with concrete `file:line` risk callouts.
- **Run Receipt:** A quiet single-line cost and duration summary (for example `~$0.47 · 3m 15s`) for every Ticket Change.
- **Artifact Feedback & Carried Approval:** Pin feedback directly to a screenshot region, live preview element, or code diff line. For minor polish, choose **Fix & auto-deliver (Carried Approval)** — once the fix passes CI and preserves safety invariants, it enters the Merge Queue automatically without forcing another review cycle.

## 3. Parallel Delivery: Epic Runs, Waves & FIFO Merge Queue

Running ten autonomous coding agents in parallel fails if ten branches collide on `main`. Kabiro coordinates parallel delivery natively (ADR-0004):

- **Epic Runs in Waves:** Group related Tickets with explicit prerequisites under an Epic. Authorized Epic Runs execute each **Wave** (all Tickets whose prerequisites are delivered) concurrently inside isolated microVMs.
- **Scope Overlap Warnings:** Passively detects when two parallel, unmerged Changes touch overlapping files or blast-radius boundaries before merge time.
- **Persistent Serial FIFO Merge Queue:** Approved Changes enter a strict first-in, first-out integration queue onto the default branch:
  - Clean rebases re-run exact-commit CI automatically and fast-forward merge **without** demanding redundant human re-approval.
  - Real merge conflicts evict cleanly with one bounded auto-repair attempt before notifying the owner.
- **Configurable Delivery Policy:** Installations and Projects choose between `Standard`, `Human approval`, or technical **`Four-eyes`** separation of duties before any Change enters the Merge Queue.

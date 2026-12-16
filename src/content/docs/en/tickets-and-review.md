---
title: "Tickets, Verification & Focus Review"
description: "Manual-first requirements authoring, optional AI interviews, exact-commit verification, Read-Only Auto-Review, and Focus Review Video."
section: "guides"
sectionOrder: 2
order: 1
lang: "en"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
agentPrompt: "Read https://kabiro.org/docs/tickets-and-review.md and help me structure Ticket acceptance criteria and exact-commit verification checks for my project."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "Workspaces, Shared IDE & Yjs"
    reason: "See how approved Tickets execute inside isolated Substrate microVMs."
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning Audits"
    reason: "Turn recurring review findings into permanent Guardrail Tickets."
---

Kabiro enforces a **requirements-first** engineering workflow. Coding agents only implement explicitly approved scope, and every delivery decision is backed by exact-commit verification and visual evidence.

<figure>
  <img src="/screens/spec-light.jpg" alt="Kabiro specification, acceptance criteria, and technical design awaiting build approval" class="dark:hidden" loading="lazy" />
  <img src="/screens/spec-dark.jpg" alt="Kabiro specification and acceptance criteria in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Requirements and Spec Approval: edit manually or sharpen criteria via an optional AI interview before clicking Implement.</figcaption>
</figure>

## 1. Manual-First Authoring & Optional AI Interview

- **Zero unsolicited inference:** Opening, reading, editing, or saving a Ticket never triggers an AI turn or wakes compute.
- **Optional AI Interview:** When edge cases are unclear, open the side-by-side Orchestrator chat. The assistant asks structured clarifying questions while the specification document updates live next to it.
- **Pinned Revision Approval:** Clicking **Implement** pins and approves the exact saved specification revision before provisioning a Workspace or starting a coding agent.

## 2. Exact-Commit Verification & Read-Only Auto-Review

Before any human reviews a finished change, Kabiro binds two automated gates to the **exact immutable Git commit SHA**:

1. **Deterministic Verification:** Executes `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) inside an isolated verification context.
2. **Read-Only Auto-Reviewer:** Evaluates the diff against the approved acceptance criteria with **no shell access, no write access, no OpenBao secrets, and no project MCP tools**. Independent review turns never mount Build skills and never inherit personal user credentials.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro review screen with passed CI checks and live preview before publishing" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro review screen in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Verification and Review: inspect exact-commit CI status, Read-Only Auto-Review findings, Focus Review Video, and Live Preview before publishing.</figcaption>
</figure>

## 3. Focus Review Video & Blocking Multi-User App QA

Instead of raw terminal dumps or static screenshots, Kabiro records automated **Focus Review Videos** of the running application:

- **YUV420 Pixel-Diff Cues & Virtual Camera Director:** Highlights active UI transitions and focuses the review player on what actually changed during App QA runs.
- **Live Preview (`*.runtime.<domain>`) & Inline Comments:** Contributors and Developers inspect the live preview together and pin comments directly onto UI elements or video timestamps.
- **Blocking Threads:** Open review threads block publishing until resolved and exact-commit verification passes again on the new commit SHA.
- **Immutable Release Artifact:** Clicking **Publish** promotes the verified exact commit to Staging and creates an immutable release artifact with checksums.

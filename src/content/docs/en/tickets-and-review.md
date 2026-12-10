---
title: "Tickets, Verification & App QA"
description: "Manual-first requirements authoring, AI interviews, exact-commit verification, Read-Only Auto-Review, and Live Preview App QA."
section: "product"
sectionOrder: 2
order: 1
lang: "en"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
---

Kabiro enforces a **requirements-first** workflow so coding agents only implement explicitly approved scope and every release is backed by exact-commit evidence.

<figure>
  <img src="/screens/spec-light.jpg" alt="Kabiro specification, acceptance criteria, and technical design awaiting approval" class="dark:hidden" loading="lazy" />
  <img src="/screens/spec-dark.jpg" alt="Kabiro specification and acceptance criteria in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Requirements & Spec Approval: edit manually or sharpen criteria via an optional AI Interview before clicking Implement.</figcaption>
</figure>

## Step 1: Manual-First Authoring & Optional AI Interview

1. **Zero unsolicited inference:** Opening, reading, editing, or saving a Ticket never starts an AI turn.
2. **Optional AI Interview:** When requirements have open edge cases, start an interview inside the side-by-side Orchestrator chat. The assistant asks structured questions while the specification document updates live next to it.
3. **Explicit approval:** Clicking **Implement** pins and approves the exact saved specification revision before provisioning a Workspace or starting a coding agent.

## Step 2: Exact-Commit Verification & Read-Only Auto-Review

Before any human reviews a finished change, Kabiro runs two automated gates against the **exact immutable Git commit SHA**:

1. **Deterministic Verification:** Runs `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) inside an isolated verification context.
2. **Read-Only Auto-Reviewer:** Evaluates the diff against approved acceptance criteria with **no shell access, no write access, no OpenBao secrets, and no project MCP tools**. Independent review turns skip Build skill mounts and never inherit personal user credentials.

<figure>
  <img src="/screens/review-light.jpg" alt="Kabiro review screen with passed CI checks and live preview before publishing" class="dark:hidden" loading="lazy" />
  <img src="/screens/review-dark.jpg" alt="Kabiro review screen in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Verification & Review: inspect exact-commit CI status, Auto-Review findings, App QA recording, and Live Preview before publishing.</figcaption>
</figure>

## Step 3: Multi-User Live Preview & Blocking QA Threads

Contributors and Developers inspect the running preview (`*.runtime.<domain>`) together:

- Pin **inline comments** directly onto Live Preview UI elements or recorded App QA frames.
- Open review threads **block publishing** until the agent or a developer addresses them and exact-commit verification passes again on the new SHA.
- Clicking **Publish** promotes the verified exact commit to Staging and creates an immutable release artifact with checksums.

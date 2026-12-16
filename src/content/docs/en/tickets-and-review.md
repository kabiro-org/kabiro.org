---
title: "Specs, Verification & Focus Review"
description: "How Kabiro binds coding agents to an approved specification, runs blind read-only reviews, and generates Focus Review Videos for visual sign-off."
section: "guides"
sectionOrder: 2
order: 1
lang: "en"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
agentPrompt: "Read https://kabiro.org/docs/tickets-and-review.md and help me structure Ticket acceptance criteria and exact-commit verification checks for my project."
nextSteps:
  - slug: "workspaces-and-ide"
    title: "Workspaces & Shared IDE"
    reason: "See how approved Tickets execute inside isolated Substrate microVMs."
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning Audits"
    reason: "Turn recurring review findings into permanent Guardrail Tickets."
---

Most AI coding tools optimize for generating a diff quickly and leave the hard part (figuring out whether the diff actually satisfies the business intent without breaking adjacent flows) to exhausted human reviewers. Kabiro flips that order by putting **pinned requirements before coding** and **independent verification before human review**.

<figure>
  <img src="/screens/focus-spec-light.jpg" alt="Kabiro specification, acceptance criteria, and technical design awaiting build approval" class="dark:hidden" loading="lazy" />
  <img src="/screens/focus-spec-dark.jpg" alt="Kabiro specification and acceptance criteria in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Manual-first requirements authoring: edit directly or run an optional AI interview before clicking Queue build. Click to expand.</figcaption>
</figure>

## 1. Manual-First Authoring & Pinned Spec Approval

- **Zero unsolicited AI runs:** Opening, reading, editing, or saving a Ticket never triggers model inference and never wakes sandbox compute.
- **Optional AI Interview:** When edge cases are fuzzy, ask the side-by-side Orchestrator to interview you. It asks concrete clarifying questions while updating the Ticket's acceptance criteria and non-goals live next to the chat.
- **Pinned Revision Gate:** Clicking **Implement** freezes and approves the exact saved specification revision. Every subsequent coding run and review check references that immutable revision ID.

## 2. Deterministic Verification & Blind Read-Only Review

Once the coding agent commits its changes, two automated gates run on the **exact immutable Git commit SHA** before any human spends time reviewing:

1. **Repository Verification Workflow:** Executes `.forgejo/workflows/kabiro-verification.yml` (`runs-on: kabiro-verification`) on the exact pull request commit SHA.
2. **Blind Read-Only Auto-Reviewer:** Evaluates the diff strictly against the pinned acceptance criteria inside a locked-down review turn with **no shell access, no write permissions, no OpenBao secrets, no Build skills, and no project MCP tools**. Because it cannot inherit the coding agent's context or personal user tokens, it catches scope drift and missing edge cases objectively.

<figure>
  <img src="/screens/focus-review-light.jpg" alt="Kabiro review screen with passed CI checks, recording, and live preview before publishing" class="dark:hidden" loading="lazy" />
  <img src="/screens/focus-review-dark.jpg" alt="Kabiro review screen in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Exact-commit CI status, Read-Only Auto-Review findings, Focus Review Video, and Live Preview in one view. Click to expand.</figcaption>
</figure>

## 3. Focus Review Video & Blocking Live Preview QA

Non-engineers and reviewers should not have to clone a branch or run local containers just to verify a UI change:

- **Automated Focus Review Video:** During App QA, Kabiro automatically records the running application and focuses playback on the regions that visually changed, giving reviewers a fast visual proof alongside the diff.
- **Interactive Live Preview (`*.runtime.<domain>`):** Product contributors and engineers click through the real running application together and pin comments directly onto UI elements or video timestamps.
- **Blocking Review Threads:** Any open thread blocks publishing until the coding agent (or a developer) fixes it and exact-commit verification passes again on the new commit SHA.
- **Immutable Release:** Clicking **Publish** merges the verified commit and produces an immutable Release artifact ready for your GitOps or CI pipeline.

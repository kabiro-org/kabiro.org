---
title: "Tickets, Verification & App QA"
description: "Manual-first requirements authoring, AI interviews, exact-commit verification, read-only Auto-Review, and multi-user Live Preview QA."
section: "product"
sectionOrder: 2
order: 1
lang: "en"
slugKey: "tickets-and-review"
githubPath: "apps/kabiro/src/coding/delivery/verification.ts"
---

Kabiro enforces a **requirements-first** workflow so coding agents only implement explicitly approved scope.

## Manual-First Authoring & AI Interviews

- Reading, editing, or saving a Ticket **never** triggers unsolicited AI inference.
- When you want help sharpening edge cases, launch an **AI Interview** inside the side-by-side Orchestrator chat. The assistant proposes multi-select questions while the specification document grows live beside it.
- Clicking **Implement** pins and approves the exact saved specification revision before any Workspace or coding agent starts.

## Exact-Commit Verification & Read-Only Auto-Review

Before any human is asked to approve delivery, Kabiro runs two independent automated checks against the **exact immutable Git commit**:

1. **Deterministic Verification:** Executes the project's configured build, lint, typecheck, and test commands inside an isolated verification context.
2. **Read-Only Auto-Reviewer:** Evaluates the diff against the approved acceptance criteria with **no shell access, no write access, no OpenBao secrets, and no project MCP tools**. Background verification and review runs never inherit personal user credentials.

## Multi-User Live Preview & Blocking QA Threads

Product Contributors and Developers inspect the running application together on its live preview URL (`*.runtime.<domain>`):

- Drop **anchored inline comments** directly onto UI elements or recorded QA frames.
- Open comments **block publishing** until the coding agent or a developer resolves them and verification passes again on the updated commit.
- Clicking **Publish** promotes the verified exact commit to Staging and creates an immutable release artifact.

---
title: "Wiki, Skills & Self-Learning"
description: "Self-updating project documentation, scoped Skills libraries, and governed self-learning proposals."
section: "product"
sectionOrder: 2
order: 5
lang: "en"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/planning/knowledge/"
---

Every verified change, review thread, and production incident contains institutional knowledge that teams usually lose after merging. Kabiro captures and versions it in a living **Wiki & Skills** system.

## Project Wiki with Full Revisions

- Contributors, Developers, and Project Managers author domain rules, architectural decision records (ADRs), and runbooks directly in **Wiki** (`Wiki` in the top dock).
- Every page retains a complete revision history with clean diffs. Reading or editing Wiki pages **never** triggers unsolicited AI inference.
- Local agents query verified Wiki pages read-only via MCP `wiki({ action: "list" | "read" | "search", projectID })` without waking Workspace compute.

## Scoped Skills Library

Skills encode repeatable engineering and QA practices (such as `form-qa.md`, migration checklists, or domain validation conventions):

1. **Personal Skills:** Private to one user for local experimentation.
2. **Project & System Skills:** Versioned and explicitly pinned by Project Managers or Administrators so coding agents follow deterministic engineering standards.
3. **Independent QA Review Isolation:** Read-only QA review turns intentionally skip Build skill mounts so reviewers evaluate code objectively against the approved specification.

## Governed Self-Learning Proposals

Signals from completed reviews, recurring App QA findings, and diagnosed production incidents surface as **Learning Proposals**. Nothing updates automatically behind your back: a human reviews and approves each proposal before it updates a Wiki document or pins a new Skill version.

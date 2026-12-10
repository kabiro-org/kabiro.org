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

Every verified change, review thread, and production incident contains institutional knowledge that teams usually lose after a merge. Kabiro captures it in a living **Wiki & Skills** system.

## Project Wiki with Full Revisions

- Contributors, Developers, and Project Managers author domain rules, architectural decisions, and runbooks in the **Wiki** (`Wiki` in the top dock).
- Every page maintains a complete revision history with clean diffs. Editing Wiki pages **never** triggers unsolicited AI inference.
- Both the Orchestrator and local MCP agents (`listWikiPages`, `readWikiPage`, `searchWiki`) query the Wiki as verified project context.

## Scoped Skills Library

Skills encode repeatable engineering and QA practices (for example `form-qa.md`, migration checklists, or domain validation patterns):

- **Personal Skills:** Private to an individual user for experimentation.
- **Project & System Skills:** Versioned and explicitly pinned by Project Managers or Administrators so coding agents follow deterministic team standards.
- Independent QA review turns intentionally skip Build skill mounts so reviewers evaluate output objectively.

## Governed Self-Learning

Signals from completed reviews, recurring QA findings, and diagnosed monitoring incidents surface as **Learning Proposals**. A human reviews and accepts each proposal before it updates a Wiki document or pins a new Skill version.

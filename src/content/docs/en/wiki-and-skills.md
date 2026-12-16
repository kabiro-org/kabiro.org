---
title: "Wiki, Skills & Learning Audits"
description: "Self-updating Project Wiki, scoped Skills, OpenCode Learning Repo Audits, and multi-proposal Guardrail Ticket bundling."
section: "guides"
sectionOrder: 2
order: 5
lang: "en"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/agents/learning/service.ts"
agentPrompt: "Read https://kabiro.org/docs/wiki-and-skills.md and help me structure Project Wiki pages, scoped Skills, and Learning Guardrail audits."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Inspect the declarative files that govern your project."
  - slug: "factory-mcp"
    title: "Factory MCP (10 Tools) & Auth"
    reason: "Read Wiki pages and Tickets directly from your local coding agent."
---

Kabiro keeps architectural documentation, reusable agent Skills, and continuous engineering guardrails synchronized with the codebase without triggering unsolicited inference.

## Self-Updating Project Wiki

- **Manual edits first:** Editing or saving a Wiki page never starts an AI run.
- **Grounded updates:** Contributors and Developers can request targeted Wiki refreshes grounded in the current repository commit, with full revision history and human-readable diffs.
- **Zero-compute MCP access:** Local coding agents can browse, read, and search the Project Wiki via `wiki({ action: "list" | "read" | "search" })` without waking sandbox compute.

## Scoped Skills

Skills package repeatable workflows, coding conventions, or domain checks into versioned Markdown instructions:

- **Personal Library:** Private to an individual developer; never inherited by background automation or team runs.
- **Project & System Skills:** Explicitly pinned by Project Managers or Administrators and mounted read-only (`0555`, root-owned) inside Build Workspaces.
- **Review isolation:** Independent Read-Only Auto-Review turns never mount Build skills so reviewers stay objective.

## OpenCode Learning Engine, Repo Audits & Guardrail Bundling

Kabiro's Learning engine runs as an ephemeral **OpenCode Coding-Agent** forked from the project's **zero-secret base tag** (inheriting project development egress with low priority so it never preempts active developer work):

1. **Completed-Change Analysis & Clean-Context Repo Audits:** Samples completed changes and runs periodic (every 10 merged changes with a 24h cooldown) or manual clean-context Repository Audits anchored to exact commit SHAs.
2. **Guardrail Ticket Bundling:** Bundle 1 to 12 related learning proposals into one structured **Guardrail Ticket** (with a polyglot Guardrail Requirement Blueprint) instead of scattering tiny one-off fixes or silently mutating installation settings.
3. **Human Control:** Every proposed Wiki update, Skill refinement, or Guardrail Ticket requires explicit human approval before it becomes active.

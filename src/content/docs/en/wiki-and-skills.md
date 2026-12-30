---
title: "Project Wiki, Skills & MCP Library"
description: "Manual-first Project Wiki authoring (UI, Companion, and MCP), three-scope Skills (System / Project / Personal), and OpenBao-backed outbound MCP connections."
section: "guides"
sectionOrder: 2
order: 4
lang: "en"
slugKey: "wiki-and-skills"
githubPath: "apps/kabiro/src/integrations/mcp/controller.ts"
agentPrompt: "Read https://kabiro.org/docs/wiki-and-skills.md and help me structure Project Wiki pages, scoped Skills, and outbound MCP connections."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Inspect .kabiro/system.json and kabiro-verification.yml."
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Read and update Wiki pages directly from your local coding agent."
---

Kabiro keeps architectural documentation, reusable agent Skills, and approved outbound MCP connections structured and versioned — without triggering unsolicited background inference.

## Manual-First Project Wiki

- **Zero surprise AI costs:** Opening, editing, or saving a Wiki page never starts model inference or wakes sandbox compute.
- **Direct authoring everywhere:** Create and edit pages directly in the **Wiki** space, ask the **Single Companion** (Orchestrator Thread) to draft or update architecture pages against the current repository, or use the external Factory MCP (`wiki({ action: "list" | "read" | "search" | "create" | "update" })`) from your local coding agent.
- **Grounded planning:** Attach any Wiki page as a **Context Chip** in the Companion so Ticket specs and coding turns stay aligned with your team's ADRs, runbooks, and compliance boundaries.

## Scoped Skills (`System · Project · Personal`)

Skills package repeatable workflows, coding conventions, or verification checklists into versioned Markdown instructions managed under **Settings → Skills**:

- **System Skills:** Curated by Administrators across the entire installation.
- **Project Skills:** Pinned by Project Managers for a specific repository and enabled separately for `Planning` and `Build` work types.
- **Personal Skills:** Private to an individual developer; **never** inherited by background Ticket runs or independent verification.
- **Read-only mount &amp; Review isolation:** Approved Build Skills are mounted read-only (`0555`, root-owned) inside Build Workspaces, while independent Verification Sandboxes stay isolated so review findings remain objective.

## Curated Outbound MCP Connections

When Kabiro agents need live read/write access to external engineering tools (such as Sentry, Datadog, or internal HTTPS MCP servers), Administrators and Project Managers manage them under **Settings → MCP connections**:

- **Three scopes &amp; role gating:** Enable connections per `System`, `Project`, or `Personal` scope for `Planning` and/or `Build` roles (bounded to at most 8 connections per role and 32 tools per server).
- **OpenBao-encrypted credentials:** Bearer tokens and custom auth headers are stored write-only in OpenBao (`none`, `bearer`, or `header` auth) — developers never paste shared API keys onto laptops.
- **Fail-closed transport hygiene:** Outbound MCP endpoints require public HTTPS URLs (private network SSRF targets and credential-carrying HTTP redirects are blocked) and personal connections are never inherited by background automation.

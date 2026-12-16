---
title: "Factory MCP (10 Tools) & Auth"
description: "Connect local coding agents (OpenCode, Claude Code, Codex, Cursor) to Kabiro over OAuth 2.1 PKCE and the 10 external Factory MCP tools."
section: "reference"
sectionOrder: 3
order: 2
lang: "en"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
agentPrompt: "Use the Kabiro MCP server (see https://kabiro.org/docs/factory-mcp.md): call projects({ action: 'list' }), then projects({ action: 'overview', projectID }) and ticket({ action: 'get', ticketID }) to inspect my active Ticket."
nextSteps:
  - slug: "remote-ssh"
    title: "Native Remote-SSH (:2222)"
    reason: "Pair MCP context with native SSH access inside VS Code, Cursor, or Zed."
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Use setup({ action: 'validate' }) against live Zod schemas."
---

Kabiro exposes a remote Model Context Protocol (MCP) server at `https://<your-kabiro>/api/mcp` authenticated with **OAuth 2.1 + PKCE** (`/.well-known/oauth-authorization-server`, RFC 8414). Local coding agents inspect Tickets, Wiki, Verification, Agents Studio, System Topology, and Workspaces without static API keys or copying secrets to your laptop.

## Connect Your Coding Agent

<div class="docs-tabs" data-tabs data-tab-sync="mcp-client">
  <div class="docs-tabs-bar" role="tablist" aria-label="MCP client setup">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="opencode" aria-selected="true">OpenCode</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="claude" aria-selected="false">Claude Code</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cursor" aria-selected="false">Cursor / JSON Config</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="opencode">
    <pre><code>opencode mcp add kabiro --url https://factory.example.com/api/mcp
# Then sign in via /mcps in your browser (OAuth 2.1 PKCE)</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="claude" hidden>
    <pre><code>claude mcp add --transport http kabiro https://factory.example.com/api/mcp
# Complete the browser OAuth 2.1 PKCE prompt when first invoked</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cursor" hidden>
    <pre><code>{
  "mcpServers": {
    "kabiro": {
      "url": "https://factory.example.com/api/mcp"
    }
  }
}</code></pre>
  </div>
</div>

## Complete Reference: The 10 External Factory MCP Tools

Read-only queries (`projects`, `wiki`, `ticket` get/list, `delivery` get, `system`, `conversations`) **never wake sandbox compute and never trigger AI inference**.

| # | Tool | Primary Actions | What It Does |
| :--- | :--- | :--- | :--- |
| 1 | `projects` | `list`, `overview` | List accessible Projects or fetch a 1-call Project snapshot (Tickets, Wiki index, Workspaces, Agents, Releases, open Incidents). |
| 2 | `wiki` | `list`, `read`, `search` | Browse, read, or search Project Wiki pages (architecture, decisions, runbooks). |
| 3 | `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Inspect approved spec revisions and technical design, create/update requirements, or approve and start implementation. |
| 4 | `workspace` | `list`, `open`, `start`, `pause`, `ssh`, `takeOver`, `release`, `exec`, ... | Manage Substrate Workspaces, retrieve native SSH coordinates, hand off writer ownership, or run bounded headless commands. |
| 5 | `delivery` | `get`, `submit` | Inspect exact-commit Verification checks, Read-Only Auto-Review findings, App QA evidence, and PR status, or submit a saved Workspace checkout. |
| 6 | `agents` | `list`, `scaffold`, `saveInstructions`, `runEvals` | Inspect repo agents/workflows/runs/evals from `.kabiro/agents.json`, scaffold an agent, update instructions, or run evals. |
| 7 | `system` | `topology`, `incidents` | Inspect observed System Studio topology (services, OTLP edges, releases, MCPs) and open production incidents. |
| 8 | `releases` | `list`, `publish` | List or publish immutable Project Release artifacts with commit SHAs and checksums. |
| 9 | `conversations` | `list`, `read` | Read accessible Kabiro Web Orchestrator threads (shared Ticket threads and your private Project threads) to continue work seamlessly from your local terminal. |
| 10 | `setup` | `scan`, `validate`, `readiness` | Scan an existing repository for runtimes/CI/IaC/Agents, validate `.kabiro/*` & verification files against live schemas, and inspect Project readiness. |

## Outbound MCP Governance

For external MCP servers *consumed* by Kabiro coding agents inside Workspaces, Administrators and Project Managers approve explicit server URLs and inject credentials via OpenBao. Unapproved outbound MCP endpoints are blocked by default.

---
title: "Factory MCP (9 Tools) & Auth"
description: "Connect local coding agents (OpenCode, Claude Code, Codex, Cursor) to Kabiro over OAuth 2.1 PKCE or PAT and the 9 external Factory MCP tools."
section: "reference"
sectionOrder: 3
order: 2
lang: "en"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external.ts"
agentPrompt: "Use the Kabiro MCP server (see https://kabiro.org/docs/factory-mcp.md): call projects({ action: 'list' }), then projects({ action: 'overview', projectID }) and ticket({ action: 'get', ticketID }) to inspect my active Ticket."
nextSteps:
  - slug: "remote-ssh"
    title: "Native Remote-SSH (:2222)"
    reason: "Pair MCP context with native SSH access inside VS Code, Cursor, or Zed."
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Use setup({ action: 'validate' }) against live Zod schemas."
---

Kabiro exposes a remote Model Context Protocol (MCP) server at `https://<your-kabiro>/api/mcp` authenticated with **user OAuth 2.1 + PKCE** (`/.well-known/oauth-authorization-server`, RFC 8414) or scoped **Personal Access Tokens (PATs)**. Local coding agents inspect Tickets, Wiki, Evidence, System Topology, Releases, and Workspaces without static shared keys or copying secrets to your laptop.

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
# Complete the browser OAuth 2.1 PKCE prompt on first invocation</code></pre>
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

## Complete Reference: The 9 External Factory MCP Tools

Read-only calls (`projects`, `wiki` list/read/search, `ticket` list/get, `delivery` status, `system`, `conversations`, `workspace` list/ssh) **never wake paused sandbox compute and never trigger AI inference**.

| Tool | Exact Actions | Purpose |
| :--- | :--- | :--- |
| `projects` | `list`, `overview` | List accessible Projects or fetch a 1-call snapshot (active Tickets, Wiki, Workspaces, Releases, open Incidents). |
| `wiki` | `list`, `read`, `search`, `create`, `update` | Browse, search, create, or update Project Wiki pages with optimistic version checks (`expectedVersion`). |
| `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Inspect approved spec revisions, create or refine requirements, or approve and start implementation. |
| `workspace` | `list`, `open`, `ssh`, `start`, `resume`, `pause` | Manage Substrate microVM Workspaces and retrieve native OpenSSH coordinates (`:2222`) for interactive shells and editing. |
| `delivery` | `status`, `submit` | Inspect exact-commit CI, Safety Proof, and Evidence status, or submit a verified Workspace checkout. |
| `system` | `topology`, `incidents` | Inspect observed System Studio topology (services, OTLP signals, releases) and open production incidents. |
| `releases` | `list`, `publish` | List or publish immutable Project Release artifacts with commit SHAs and checksums. |
| `conversations` | `list`, `read` | Read accessible Companion threads (shared Ticket threads and your private Project threads). |
| `setup` | `scan`, `validate` | Scan an existing repo and validate `.kabiro/system.json` and verification workflows against live Zod schemas. |

## Outbound MCP Connections (Consumed by Kabiro Agents)

For external MCP servers *consumed* by Kabiro agents inside Workspaces (such as Sentry or Datadog), Administrators and Project Managers configure approved HTTPS endpoints under **Settings → MCP connections** with write-only credentials in OpenBao. See [Project Wiki, Skills &amp; MCP Library](/docs/wiki-and-skills/).

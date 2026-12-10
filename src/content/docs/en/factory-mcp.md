---
title: "External Factory MCP (/api/mcp)"
description: "Connect OpenCode, Claude Code, Codex, or Cursor directly to Kabiro's 11 consolidated MCP tools over OAuth 2.1 PKCE."
section: "remote-dev"
sectionOrder: 3
order: 1
lang: "en"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
---

Use your favorite local coding agent (**OpenCode**, **Claude Code**, **Codex**, **Cursor**, `t3code`) directly against Kabiro's Tickets, Wiki, Verification, Agents Studio, System Studio, and isolated Substrate Workspaces without copying source code or secrets onto your laptop.

## Quick Connect (OAuth 2.1 PKCE)

Copy your installation's MCP URL in one click from the **Account** menu in Kabiro, or add it directly:

```sh
opencode mcp add kabiro --url https://YOUR_KABIRO/api/mcp
# Sign in interactively via OAuth 2.1 PKCE (RFC 8414 discovery supported)
```

Other MCP-compatible clients use the exact same `https://YOUR_KABIRO/api/mcp` endpoint and authenticate via your personal Kabiro identity with PKCE. Static API keys are never required.

## Consolidated External MCP Capabilities

Kabiro exposes a clean, role-checked MCP tool surface covering the entire factory lifecycle:

| Domain | Capabilities |
| :--- | :--- |
| **Factory Context & Tickets** | Inspect projects, list and read Tickets (approved spec revisions, technical design, active Change), save drafts, and start approved implementation. |
| **Wiki & Knowledge** | List, read, and search verified Wiki pages read-only without waking Workspace compute or starting inference. |
| **Delivery & Releases** | Inspect exact-commit Verification, independent Review findings, App QA evidence, PR status, and publish verified releases. |
| **Workspaces, Files & Commands** | Open, start, or pause Workspaces; run remote commands that survive laptop disconnects; read/edit files with optimistic versioning; SHA-256 binary transfers up to 128 MiB. |
| **Yjs Collaboration & Writer Handoff** | Share personal Workspaces, edit live Yjs buffers under your identity, and perform explicit `takeOverTicketEditing` / `releaseTicketEditing` handoffs. |
| **Agents & System Studios** | Sync or publish Mastra agents (`Agents Studio`), inspect System topology, scaffold Pulumi infra, and run `plan` / `reconcile` / `approveAndApply`. |

## Outbound MCP Governance

When Kabiro projects connect to *outbound* third-party MCP servers, Administrators and Project Managers must explicitly inspect schemas and approve tools before agents can invoke them. Read-only Auto-Reviewers never receive project MCP tools.

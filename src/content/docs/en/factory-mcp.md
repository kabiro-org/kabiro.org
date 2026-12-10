---
title: "External Factory MCP (/api/mcp)"
description: "Complete reference for all 11 consolidated Kabiro MCP tools over OAuth 2.1 PKCE for OpenCode, Claude Code, Cursor, and Codex."
section: "remote-dev"
sectionOrder: 3
order: 1
lang: "en"
slugKey: "factory-mcp"
githubPath: "apps/kabiro/src/integrations/mcp/external-factory.ts"
---

Connect your local coding agent (**OpenCode**, **Claude Code**, **Cursor**, **Codex**, or `t3code`) directly to Kabiro's Tickets, Wiki, Workspaces, Agents Studio, System Studio, and Verification status over **OAuth 2.1 PKCE** (RFC 8414 discovery supported). No static API keys or local repo copies are required.

## Connect Your Client

Copy your installation's MCP URL in one click from the **Account** popover in Kabiro (`https://<your-kabiro>/api/mcp`):

### OpenCode

```sh
opencode mcp add kabiro --url https://factory.example.com/api/mcp
# Sign in interactively via /mcps using OAuth 2.1 PKCE (scope: kabiro:work)
```

### Claude Code

```sh
claude mcp add --transport http kabiro https://factory.example.com/api/mcp
```

### Cursor / Generic HTTP MCP Client (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "kabiro": {
      "url": "https://factory.example.com/api/mcp"
    }
  }
}
```

## Complete Reference: All 11 Consolidated MCP Tools

Every call is authorized against your authenticated Kabiro role and project membership:

| # | Tool | Actions (`action`) | Purpose & Guardrails |
| :-: | :--- | :--- | :--- |
| 1 | `projects` | `list`, `overview` | Read-only. List projects or fetch a 1-call overview (Tickets, Wiki index, Workspaces, Agents, Deploy Targets, Releases, open Incidents) without waking compute. |
| 2 | `wiki` | `list`, `read`, `search` | Read-only. Browse, read, or full-text search verified Project Wiki pages. Never wakes compute. |
| 3 | `ticket` | `list`, `get`, `create`, `saveRequirements`, `implement` | Inspect tickets (approved spec revisions, technical design, active Change), author drafts, or approve and start implementation. |
| 4 | `agents` | `list`, `createAgent`, `updateAgent`, `syncRepo`, `publishToRepo` | Inspect and manage Project Agents Studio (agents, workflows, runs, evals), sync from Git, or publish edits to a repo PR. |
| 5 | `system` | `topology`, `incidents` | Read-only. Inspect live System Studio topology (services, OTLP edges, releases, targets) or open production incidents. |
| 6 | `deploy` | `list`, `scaffold`, `plan`, `reconcile`, `promote` | Manage Pulumi TypeScript Deploy Targets & dry-run plans. **`promote` applies non-production hashes only; production always requires human UI approval.** |
| 7 | `releases` | `list`, `publish` | List or publish immutable Project Release artifacts with checksums. |
| 8 | `conversations` | `list`, `read` | Read-only. Continue shared Ticket Orchestrator threads or your own private Project threads started in the browser. |
| 9 | `setup` | `scan`, `validate`, `readiness` | Adopt existing repositories: scan repo paths, validate `.kabiro/*` & verification YAML against live Zod schemas, or check setup readiness. |
| 10 | `workspace` | `list`, `open`, `start`, `pause`, `resume`, `takeOver`, `release`, `ssh`, `exec`, `execRead`, `execCancel` | Manage Substrate Workspaces, hand off Ticket writer ownership, retrieve OpenSSH coordinates, or run/read/cancel bounded headless commands. |
| 11 | `delivery` | `status`, `submit` | Inspect exact-commit Verification, independent Review findings, writer epoch, and Delivery approvals, or submit a saved Workspace checkout. |

## First 3 Tool Calls to Try

Paste this prompt into your connected local coding agent:

```text
Use the Kabiro MCP server:
1. Call projects({ action: "list" }) to find my accessible projects.
2. Call projects({ action: "overview", projectID: "<id>" }) for a complete snapshot without waking compute.
3. Call ticket({ action: "get", ticketID: "<id>" }) and workspace({ action: "ssh", workspaceID: "<id>" }) so we can work directly on the active Ticket.
```

## Outbound MCP Governance

When Kabiro projects connect to *outbound* third-party MCP servers, Project Managers or Administrators must inspect schemas and explicitly approve tools before agents can call them. Read-only Auto-Reviewers never receive project MCP tools.

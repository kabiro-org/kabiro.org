---
title: "Adopt an Existing Repo"
description: "Onboard any brownfield repository into Kabiro with 3 declarative files and live schema validation via MCP setup()."
section: "start"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
agentPrompt: "Read https://kabiro.org/docs/import-repo.md, call Kabiro MCP setup({ action: 'scan' }) on this repo, draft .kabiro/actor-template.json, .kabiro/system.json, and .forgejo/workflows/kabiro-verification.yml, and validate all 3 via setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Full field-by-field reference including .kabiro/agents.json."
  - slug: "tickets-and-review"
    title: "Tickets, Verification & Focus Review"
    reason: "Run your first approved spec through exact-commit verification."
---

Kabiro works directly on existing repositories without requiring nested Docker, Dev Containers, or rewrites to your application code. Onboarding requires three declarative files (plus an optional fourth file if your project contains AI agents).

## The Three Required Repository Files

| File | Responsibility |
| :--- | :--- |
| `.kabiro/actor-template.json` | Defines digest-pinned `@sha256` project container images, preparation steps, and native service commands for Substrate. |
| `.kabiro/system.json` | Declares previewable apps, ports, and health paths so Kabiro routes `*.runtime.<domain>` and System Studio topology automatically. |
| `.forgejo/workflows/kabiro-verification.yml` | Runs exact-commit verification checks (`runs-on: kabiro-verification`) on every candidate commit before review and publishing. |
| `.kabiro/agents.json` *(optional)* | Connects framework-agnostic AI agents (HTTP/SSE, Voice WS, or CLI commands) and eval suites into Agents Studio. |

## Step 1: Define Native Containers (`.kabiro/actor-template.json`)

Use immutable `@sha256` image references so worker nodes enforce fail-closed supply-chain trust:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/actor-template.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "containers": {
    "work": {
      "image": "ghcr.io/your-org/app-dev@sha256:...",
      "workdir": "/workspace"
    },
    "postgres": {
      "image": "ghcr.io/your-org/postgres-19@sha256:..."
    }
  },
  "prepare": [
    { "container": "work", "command": ["bun", "install", "--frozen-lockfile"] }
  ],
  "services": [
    { "id": "web", "container": "work", "command": ["bun", "run", "dev"], "port": 3000 }
  ]
}</code></pre>
</div>

## Step 2: Declare Preview Apps (`.kabiro/system.json`)

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "apps": [
    {
      "id": "web",
      "name": "Customer Portal",
      "port": 3000,
      "healthPath": "/health",
      "service": "web"
    }
  ]
}</code></pre>
</div>

## Step 3: Add Exact-Commit Verification (`.forgejo/workflows/kabiro-verification.yml`)

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.forgejo/workflows/kabiro-verification.yml</span><span>YAML</span></div>
  <pre><code>name: Kabiro Verification
on:
  push:
jobs:
  verify:
    runs-on: kabiro-verification
    steps:
      - name: Typecheck &amp; Unit Tests
        run: bun run check</code></pre>
</div>

## Automated Repo Adoption via Factory MCP

Instead of drafting files by hand, let your local coding agent (OpenCode, Claude Code, Codex, or Cursor) scan and validate against Kabiro's live Zod schemas:

1. `setup({ action: "scan", paths: [...] })`: inspects repository paths for runtimes, CI workflows, IaC definitions, agents, and env patterns.
2. `setup({ action: "validate", files: [...] })`: validates drafted `.kabiro/*` and verification workflow files until zero schema errors remain.
3. `setup({ action: "readiness", projectID })`: confirms the project is ready to admit isolated Workspaces.

For complete schema details (including `.kabiro/agents.json`), see [Repository Contracts](/docs/repo-contracts/).

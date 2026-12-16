---
title: "Adopt an Existing Repo"
description: "Onboard any existing repository into Kabiro with 3 Zod-validated declarative files and live MCP setup() verification."
section: "start"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
agentPrompt: "Read https://kabiro.org/docs/import-repo.md and https://kabiro.org/docs/repo-contracts.md, call Kabiro MCP setup({ action: 'scan' }) on this repo, draft .kabiro/actor-template.json, .kabiro/system.json, and .forgejo/workflows/kabiro-verification.yml, and validate all 3 via setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Inspect every Zod field rule, volume type, and .kabiro/agents.json."
  - slug: "tickets-and-review"
    title: "Tickets, Verification & Focus Review"
    reason: "Run your first approved Ticket through exact-commit verification."
---

Kabiro runs directly on brownfield repositories without nested Docker, Dev Containers, or rewrites to your application code. Onboarding requires three declarative files (plus an optional fourth file if your project contains AI agents).

## The Three Required Repository Files

| File | Responsibility |
| :--- | :--- |
| `.kabiro/actor-template.json` | Defines digest-pinned `@sha256` containers (`work` + optional native services) and volumes (`source` durableDir or read-only OCI image volumes). |
| `.kabiro/system.json` | Declares previewable apps, start commands, ports, and health paths for `*.runtime.<domain>` and System Studio. |
| `.forgejo/workflows/kabiro-verification.yml` | Single-job `pull_request` verification workflow (`runs-on: kabiro-verification`) enforced before Review and Publish. |
| `.kabiro/agents.json` *(optional)* | Connects framework-agnostic AI agents (HTTP/SSE, Voice WS, or CLI commands) and eval suites into Agents Studio. |

## Step 1: Define Native Containers (`.kabiro/actor-template.json`)

Every image reference must be pinned by `@sha256`, and the `work` container must mount the `source` durable directory exactly once. Pre-bake locked dependencies into the `work` image rather than running uncached downloads on cold boot:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/actor-template.json</span><span>Zod-Validated JSON</span></div>
  <pre><code>{
  "containers": [
    {
      "name": "work",
      "image": "ghcr.io/your-org/app-work@sha256:0123...abcd",
      "volumeMounts": [
        { "name": "source", "mountPath": "/workspace" }
      ]
    },
    {
      "name": "postgres",
      "image": "ghcr.io/your-org/postgres-19@sha256:4567...ef01",
      "command": ["postgres", "-D", "/var/lib/postgresql/data"],
      "volumeMounts": [
        { "name": "pgdata", "mountPath": "/var/lib/postgresql/data" }
      ]
    }
  ],
  "volumes": [
    { "name": "source", "durableDir": {} },
    { "name": "pgdata", "durableDir": {} }
  ],
  "snapshotConfig": {
    "preferredFidelity": "SNAPSHOT_FIDELITY_MEMORY"
  }
}</code></pre>
</div>

## Step 2: Declare Preview Apps (`.kabiro/system.json`)

Commands are explicit argv arrays (no shell `-c` wrapper strings), and `primaryApp` must match one declared app ID:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>Zod-Validated JSON</span></div>
  <pre><code>{
  "version": 1,
  "primaryApp": "web",
  "apps": [
    {
      "id": "web",
      "label": "Web app",
      "command": ["npm", "run", "dev"],
      "port": 4300,
      "healthPath": "/health"
    }
  ]
}</code></pre>
</div>

## Step 3: Add Exact-Commit Verification (`.forgejo/workflows/kabiro-verification.yml`)

Kabiro validates that the verification workflow triggers on `pull_request` and defines a single job on `runs-on: kabiro-verification`:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.forgejo/workflows/kabiro-verification.yml</span><span>YAML</span></div>
  <pre><code>name: Kabiro Verification
on:
  pull_request:
    types: [opened, reopened, synchronize]
jobs:
  verify:
    runs-on: kabiro-verification
    steps:
      - name: Confirm assigned commit
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: test "$(git rev-parse HEAD)" = "${{ forgejo.event.pull_request.head.sha }}"
      - name: Run project checks
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: npm run check</code></pre>
</div>

## Automated Onboarding via Factory MCP

Let your local coding agent (OpenCode, Claude Code, Codex, or Cursor) scan and validate against Kabiro's live schemas automatically:

1. `setup({ action: "scan", paths: [...] })`: inspects repository files for runtimes, CI, IaC, agents, and env templates.
2. `setup({ action: "validate", files: [...] })`: validates drafted `.kabiro/*` and verification workflow files until zero schema errors remain.
3. `setup({ action: "readiness", projectID })`: verifies the project is ready to admit isolated Workspaces.

For every schema constraint, see [Repository Contracts](/docs/repo-contracts/).

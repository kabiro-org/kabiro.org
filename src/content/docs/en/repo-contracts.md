---
title: "Repository Contracts (.kabiro/*)"
description: "Authoritative Zod schema reference for .kabiro/system.json (apps, runtime, architecture, companionRepos, languageServers) and kabiro-verification.yml."
section: "reference"
sectionOrder: 3
order: 1
lang: "en"
slugKey: "repo-contracts"
githubPath: "packages/domain/src/system-contract.ts"
agentPrompt: "Read https://kabiro.org/docs/repo-contracts.md and validate .kabiro/system.json and .forgejo/workflows/kabiro-verification.yml in my repository."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Validate manifests programmatically via MCP setup({ action: 'validate' })."
  - slug: "import-repo"
    title: "Import & Configure a Repository"
    reason: "Use the Kaniko Work-Image Builder to generate pinned @sha256 work images automatically."
---

Kabiro stores optional runtime, preview, architecture, companion-repo, and verification metadata in just **two** repository files — validated strictly by Zod schemas (each JSON manifest capped at `64 KiB`).

## 1. `.kabiro/system.json`

Single declarative contract (`packages/domain/src/system-contract.ts`). Every section except `version: 1` is optional, as long as at least one section (`runtime`, `apps`, `architecture`, `release`, `languageServers`, or `companionRepos`) is declared. Repositories without `.kabiro/system.json` still boot cleanly on Kabiro's default `runtime-host` image.

### Preview Apps (`apps` &amp; `primaryApp`)

| Field | Required | Rules |
| :--- | :--- | :--- |
| `version` | Yes | Must be `1`. |
| `primaryApp` | When `apps` is non-empty | Must match the `id` of one declared app in `apps`. |
| `apps[].id` | Yes | Lowercase kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Reserved IDs: `agent`, `ide`, `terminal`, `verification`. |
| `apps[].label` | Yes | Display name in Preview and System Studio (max 64 chars). |
| `apps[].command` | Yes | Explicit argv array (`string[]`, 1 to 32 items, no null bytes). |
| `apps[].port` | Yes | Unique TCP port (`1024` to `65535`). |
| `apps[].healthPath` | Yes | Absolute path without query or fragment (e.g. `/health`) for ~100 ms `app_ready` checks. |
| `apps[].autoStart` | No | Optional boolean (`false` keeps heavy optional processes lazy). |

### Optional Multi-Container Runtime (`runtime`)

Defines native Substrate containers and volumes directly inside `.kabiro/system.json` (no nested Docker or Dev Containers).

| Field | Required | Rules &amp; Best Practices |
| :--- | :--- | :--- |
| `runtime.containers` | Yes | 1 to 8 containers. Must include `name: "work"` mounting `source` once. Every `image` must be pinned by immutable `@sha256` digest. |
| `runtime.containers[].env` | No | Up to 32 literal `{ name, value }` pairs (`ATE_*` and transport vars are rejected; use Project Environments in OpenBao for secrets). |
| `runtime.containers[].wakeupProbe` | No | Optional `{ httpGet: { path, port }, timeoutSeconds? }` for native sidecar services (not allowed on `work`). |
| `runtime.volumes` | Yes | 1 to 8 volumes. Must declare `{ name: "source", durableDir: {} }`. Also supports read-only OCI image volumes: `{ name, image: { reference } }`. |
| `runtime.snapshotConfig` | No | Optional `{ preferredFidelity: "SNAPSHOT_FIDELITY_MEMORY" \| "SNAPSHOT_FIDELITY_ROOTFS", goldenSnapshotMode? }`. |

### Optional Sections (`architecture`, `companionRepos`, `languageServers`, `release`)

- **`architecture`:** Optional explicit components (`app`, `service`, `worker`, `datastore`, `external`, `pipeline`) and typed connections rendered in System Studio alongside repository discovery.
- **`companionRepos`:** Up to 8 read-only sibling Kabiro projects (`{ alias, projectSlug, branch?, readOnly: true }`) mounted into the native ADE explorer for cross-repo context.
- **`languageServers`:** Up to 16 custom LSP server command/extension overrides (or `{ disabled: true }`) for the native Monaco ADE.
- **`release`:** Optional immutable release artifact contract for GitOps handover.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>Complete Example</span></div>
  <pre><code>{
  "version": 1,
  "primaryApp": "web",
  "apps": [
    {
      "id": "web",
      "label": "Team Hub",
      "command": ["bun", "run", "dev"],
      "port": 4300,
      "healthPath": "/health"
    }
  ],
  "companionRepos": [
    { "alias": "shared-ui", "projectSlug": "design-system", "readOnly": true }
  ],
  "languageServers": {
    "go": { "command": ["gopls"], "extensions": [".go"] }
  }
}</code></pre>
</div>

## 2. `.forgejo/workflows/kabiro-verification.yml`

Must trigger on `pull_request` and define exactly one job targeting `runs-on: kabiro-verification`. Steps run inside `${{ env.KABIRO_CHECKOUT_ROOT }}` against the exact pull request commit SHA before Review and Merge Queue unlock.

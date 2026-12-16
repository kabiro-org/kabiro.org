---
title: "Repository Contracts (.kabiro/*)"
description: "Authoritative Zod schema reference for .kabiro/actor-template.json, .kabiro/system.json, .kabiro/agents.json, and kabiro-verification.yml."
section: "reference"
sectionOrder: 3
order: 1
lang: "en"
slugKey: "repo-contracts"
githubPath: "packages/domain/src/agents-contract.ts"
agentPrompt: "Read https://kabiro.org/docs/repo-contracts.md and validate all .kabiro/* manifests and .forgejo/workflows/kabiro-verification.yml in my repository."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (10 Tools) & Auth"
    reason: "Validate manifests programmatically via MCP setup({ action: 'validate' })."
  - slug: "agents-studio"
    title: "Agents Studio (Framework-Agnostic)"
    reason: "See how Agents Studio renders and tests .kabiro/agents.json."
---

Kabiro stores runtime, preview, verification, and agent metadata as strict Zod-validated JSON and YAML files in your Git repository (each manifest capped at `64 KiB`).

## 1. `.kabiro/actor-template.json`

Project-authored subset of Substrate's `ActorTemplate` format (`packages/runtime-kubernetes/src/substrate-project-template.ts`). No nested Docker or Dev Containers.

| Field | Required | Rules & Best Practices |
| :--- | :--- | :--- |
| `containers` | Yes | Array of 1 to 8 containers. Must include `name: "work"` mounting `source` once. Every `image` must be pinned by `@sha256` digest. |
| `containers[].env` | No | Up to 32 literal `{ name, value }` pairs (`${...}` and `$(...)` interpolation are rejected; use Project Environments for secrets). |
| `containers[].wakeupProbe` | No | Optional `{ httpGet: { path, port }, timeoutSeconds? }` for native service containers (not allowed on `work`). |
| `volumes` | Yes | Array of 1 to 8 volumes. Must declare `{ name: "source", durableDir: {} }`. Also supports read-only OCI image volumes: `{ name, image: { reference } }`. |
| `snapshotConfig` | No | Optional `{ preferredFidelity: "SNAPSHOT_FIDELITY_MEMORY" \| "SNAPSHOT_FIDELITY_ROOTFS", goldenSnapshotMode? }`. |

<div class="docs-callout">
  <div class="docs-callout-title">Pre-bake dependencies for fast cold boots</div>
  <p>Pre-bake locked project dependencies into your <code>work</code> image (or mount shared toolchains via read-only OCI <code>volumes[].image.reference</code>), never run uncached <code>npm ci</code> on cold boot, and point bundler caches (such as Vite <code>cacheDir</code>) at <code>/tmp</code> rather than <code>durableDir</code>.</p>
</div>

## 2. `.kabiro/system.json`

Maps previewable apps (`packages/domain/src/system-contract.ts`) to `*.runtime.<domain>` routes and System Studio topology.

| Field | Required | Rules |
| :--- | :--- | :--- |
| `version` | Yes | Must be `1`. |
| `primaryApp` | Yes | Must match the `id` of one declared app in `apps`. |
| `apps[].id` | Yes | Lowercase kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Reserved IDs: `agent`, `ide`, `terminal`, `verification`. |
| `apps[].label` | Yes | Display name in Preview and System Studio (max 64 chars). |
| `apps[].command` | Yes | Argv array (`string[]`, 1 to 32 items). Shell `-c` wrappers (`sh -c`, `bash -c`) are rejected. |
| `apps[].port` | Yes | Unique TCP port (`1024` to `65535`). |
| `apps[].healthPath` | Yes | Absolute path without query or fragment (e.g. `/health`) for ~100 ms `app_ready` checks. |
| `apps[].autoStart` | No | Optional boolean (`false` keeps heavy optional processes lazy). |

## 3. `.kabiro/agents.json`

Connects any AI agent framework or CLI into Agents Studio (`packages/domain/src/agents-contract.ts`). Content paths (`instructionsPath`, `knowledgeDir`, `evalsPath`) may never traverse (`..`) or target `.git/`, `.forgejo/`, or `.kabiro/`.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/agents.json</span><span>Zod v1 Schema</span></div>
  <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "support-triage",
      "name": "Support Triage",
      "description": "Classifies requests and drafts policy replies.",
      "model": "gpt-5.2",
      "reasoningEffort": "medium",
      "instructionsPath": "agents/triage/instructions.md",
      "knowledgeDir": "agents/triage/knowledge",
      "evalsPath": "agents/triage/evals.json",
      "subAgents": ["billing-lookup"],
      "capabilities": {
        "tools": ["lookupCustomer", "createRefundDraft"],
        "mcpServers": [
          {
            "id": "crm",
            "name": "Internal CRM MCP",
            "url": "https://crm-mcp.internal/mcp",
            "authEnvVar": "CRM_MCP_TOKEN",
            "enabled": true
          }
        ],
        "memory": true,
        "guardrails": ["pii-redaction"],
        "scorers": ["groundedness"],
        "voice": { "enabled": true, "language": "en" },
        "channels": ["web", "api"],
        "workflows": ["refund-escalation"]
      },
      "runtime": {
        "kind": "http",
        "app": "web",
        "chatPath": "/api/agents/support-triage/chat",
        "voiceWsPath": "/api/agents/support-triage/voice",
        "authHeaderEnv": "AGENT_API_TOKEN",
        "authHeaderName": "Authorization"
      },
      "evalCommand": ["bun", "run", "eval:triage"]
    }
  ],
  "workflows": [
    {
      "id": "refund-escalation",
      "name": "Refund Escalation",
      "path": "agents/workflows/refund-escalation.ts"
    }
  ]
}</code></pre>
</div>

### Runtime Adapter Variants

- **`kind: "http"`:** Requires `app` (matching `.kabiro/system.json`), `chatPath` (absolute path, no query/fragment), optional `voiceWsPath` (thin Voice WebSocket relay), and optional `authHeaderEnv` / `authHeaderName` (forbidden headers like `host`, `cookie`, `x-kabiro-*` are rejected).
- **`kind: "command"`:** Requires `command` (`string[]`, 1 to 32 arguments, no null bytes) executed inside the isolated Workspace.

## 4. `.forgejo/workflows/kabiro-verification.yml`

Must trigger on `pull_request` and define exactly one job targeting `runs-on: kabiro-verification`. Steps run inside `${{ env.KABIRO_CHECKOUT_ROOT }}` against the exact pull request commit SHA.

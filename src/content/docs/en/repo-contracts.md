---
title: "Repository Contracts (.kabiro/*)"
description: "Complete schema reference for .kabiro/actor-template.json, .kabiro/system.json, .kabiro/agents.json, evals.json, and kabiro-verification.yml."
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

Kabiro stores project runtime, preview, verification, and agent metadata as plain, Zod-validated JSON/YAML files in your Git repository.

## 1. `.kabiro/actor-template.json`

Defines the native container topology that Substrate runs for every Workspace and Preview (no nested Docker or Dev Containers).

| Field | Required | Notes |
| :--- | :--- | :--- |
| `version` | Yes | Must be `1`. |
| `containers` | Yes | Map of container names to `{ image, workdir? }`. Images must use immutable `@sha256` digests for fail-closed registry trust. |
| `prepare` | No | Ordered commands run inside named containers when preparing a project base tag (`SourceTag`). Best practice: pre-bake project dependencies and toolchains in the `work` image (or mount read-only OCI image volumes via `volumes[].image.reference`), keep build caches in `/tmp` rather than `durableDir`, and leave optional heavy processes lazy (`autoStart: false`). |
| `services` | No | Long-running dev services (`{ id, container, command, port }`) exposed to Preview and `.kabiro/system.json`. |

## 2. `.kabiro/system.json`

Maps declared services to live preview endpoints (`*.runtime.<domain>`) and System Studio topology nodes.

| Field | Required | Notes |
| :--- | :--- | :--- |
| `version` | Yes | Must be `1`. |
| `apps[].id` | Yes | Lowercase kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Referenced by `.kabiro/agents.json` HTTP adapters. |
| `apps[].name` | Yes | Display name in Preview and System Studio. |
| `apps[].port` | Yes | Container port routed by Kabiro runtime edge. |
| `apps[].healthPath` | No | HTTP health path (e.g. `/health`) checked for ~100 ms `app_ready` detection. |
| `apps[].service` | Yes | Matches a service ID in `.kabiro/actor-template.json`. |

## 3. `.kabiro/agents.json` (Framework-Agnostic Agents Contract)

Connects any AI agent framework or CLI into Agents Studio (strict Zod schema, 64 KiB cap). Content paths (`instructionsPath`, `knowledgeDir`, `evalsPath`) may never traverse (`..`) or target `.git/`, `.forgejo/`, or `.kabiro/`.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/agents.json</span><span>Zod v1 Schema</span></div>
  <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "support-triage",
      "name": "Support Triage",
      "description": "Classifies incoming requests and drafts policy-checked replies.",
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

Standard Forgejo Actions YAML targeting `runs-on: kabiro-verification`. Every candidate commit must pass this workflow before Review and Publishing are unlocked.

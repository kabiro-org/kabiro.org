---
title: "System Studio, OTLP & GitOps"
description: "Observed 2D topology, exact OTLP/HTTP-JSON trace ingestion setup, and zero-credential GitOps handover to ArgoCD, Flux, or CI/CD."
section: "guides"
sectionOrder: 2
order: 4
lang: "en"
slugKey: "system-studio"
githubPath: "apps/kabiro/src/integrations/monitoring/routes.ts"
agentPrompt: "Read https://kabiro.org/docs/system-studio.md and help me wire OTLP/HTTP-JSON tracing and GitOps IaC/CI handover for my repository."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning Audits"
    reason: "Connect recurring production signals and repo audits to Guardrail Tickets."
  - slug: "helm-production"
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Mirror verified releases straight to GitHub or GitLab."
---

**System Studio** (`System` in the top dock) gives engineering teams a single live view of **observed architecture topology**, **immutable Releases**, **bounded OTLP signals**, and **GitOps handover**, without ever holding production cloud credentials inside Kabiro.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">ZERO PRODUCTION CREDENTIALS IN KABIRO</div>
  <p>Kabiro never executes production cloud applies, never stores AWS/Azure/GCP deploy keys, and never hosts a cloud deploy OIDC issuer. Production rollouts run strictly inside your own CI/CD or GitOps controller (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Observed 2D Architecture Topology

System Studio works on day one with zero cloud credentials by merging four authoritative signals onto one canvas:

- **Repository discovery:** Services, datastores, IaC files (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`), and CI/CD pipelines found in Git.
- **Local & staging contracts:** Declared preview apps and health endpoints from `.kabiro/system.json` and `.kabiro/actor-template.json`.
- **Agents & MCP edges:** Agents, workflows, and connected MCP servers from `.kabiro/agents.json`.
- **Live OpenTelemetry signals:** Service versions, environments, error rates, average latencies, and open incidents ingested via OTLP/HTTP-JSON.

## 2. Exact OTLP/HTTP-JSON Ingest Contract

Create a monitoring input hook under **Project Settings → Monitoring** to generate your scoped endpoint URL:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>Production App Environment</span><span>env</span></div>
  <pre><code>OTEL_EXPORTER_OTLP_ENDPOINT="https://&lt;your-kabiro&gt;/hooks/inputs/&lt;hookId&gt;/&lt;credential&gt;"
OTEL_EXPORTER_OTLP_PROTOCOL="http/json"</code></pre>
</div>

Standard OpenTelemetry HTTP/JSON exporters automatically append `/v1/traces` and `POST` JSON payloads to that URL. Key ingest rules:

- **Protocol & Limits:** `POST` with `Content-Type: application/json`, maximum **512 KiB** per OTLP batch (browser requests with an `Origin` header are rejected; ingest is server-to-server only).
- **Automatic PII Redaction:** Prompts and completions on `gen_ai.*` spans are scrubbed before storage.
- **Recognized Resource & Span Attributes:**

| Attribute | Where It Surfaces in Kabiro |
| :--- | :--- |
| `service.name`, `service.version`, `deployment.environment.name` | Maps spans onto the matching node, release version, and environment in System Studio Topology. |
| `http.route` + error status | Aggregates incidents on the affected service node with 1-click Ticket creation. |
| `gen_ai.agent.name`, `gen_ai.request.model`, `gen_ai.prompt.version` | Links traces to the matching agent in Agents Studio (**Tests & Traces**). |
| `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`, `feedback.score` | Populates run latency, token metrics, and low-score triage filters for offline eval replay. |

## 3. How GitOps Handover Works End-to-End

When you add a new service, database, or queue from System Studio (or change infrastructure requirements):

1. System Studio hands the structured context to **Kabiro's Orchestrator**, which spawns a coding turn in an isolated Workspace.
2. The coding agent updates `.kabiro/actor-template.json` / `.kabiro/system.json` for local Substrate execution **and** authors reviewable IaC + CI workflow diffs in Git (for example Terraform modules, Helm values, or `.github/workflows/deploy.yml`).
3. The diff goes through Kabiro's normal exact-commit verification, Read-Only Auto-Review, and human sign-off.
4. Clicking **Publish** creates an immutable Release artifact and push-mirrors the verified commit/tag to GitHub or GitLab, where your existing **GitHub Actions, GitLab CI, ArgoCD, or Flux** controller applies it into production using your own cloud IAM.

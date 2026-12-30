---
title: "System Studio, OTLP & GitOps"
description: "Observed 2D architecture topology, bounded OTLP/HTTP-JSON signal ingestion, immutable Releases with Provenance Bundles, and zero-credential GitOps handover."
section: "guides"
sectionOrder: 2
order: 3
lang: "en"
slugKey: "system-studio"
githubPath: "apps/kabiro/src/integrations/monitoring/routes.ts"
agentPrompt: "Read https://kabiro.org/docs/system-studio.md and help me wire OTLP/HTTP-JSON signals and GitOps IaC/CI handover for my repository."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Project Wiki, Skills & MCP Library"
    reason: "Keep architectural runbooks, Skills, and external MCP connections organized per project."
  - slug: "helm-production"
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Mirror verified releases straight to GitHub or GitLab."
---

**System Studio** (`System` in the Left Rail) gives engineering teams one live view of **observed architecture topology**, **immutable Releases &amp; Provenance Bundles**, **bounded OTLP signals**, and **GitOps handover** — without ever storing production cloud credentials inside Kabiro.

<div class="docs-callout">
  <div class="docs-callout-title">Zero production credentials in Kabiro</div>
  <p>Kabiro never executes production cloud applies, never stores AWS/Azure/GCP deploy keys, and never hosts a cloud deploy OIDC issuer. Production rollouts run strictly inside your own CI/CD or GitOps controller (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Observed 2D Architecture Topology

System Studio works on day one with zero cloud credentials by combining three authoritative signals onto one canvas:

- **Repository discovery:** Services, datastores, IaC files (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`), and CI/CD pipelines found in Git.
- **System contract:** Declared preview apps, `runtime` containers, and optional explicit `architecture` components/connections from `.kabiro/system.json`.
- **Live OpenTelemetry signals:** Service versions, environments, error rates, average latencies, and open incidents ingested via OTLP/HTTP-JSON.

## 2. Bounded OTLP/HTTP-JSON Signal Ingestion

Create a monitoring input hook under **Settings → Signals &amp; monitoring** to generate your scoped endpoint URL:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>Production App Environment</span><span>env</span></div>
  <pre><code>OTEL_EXPORTER_OTLP_ENDPOINT="https://&lt;your-kabiro&gt;/hooks/inputs/&lt;hookId&gt;/&lt;credential&gt;"
OTEL_EXPORTER_OTLP_PROTOCOL="http/json"</code></pre>
</div>

Standard OpenTelemetry HTTP/JSON exporters automatically append `/v1/traces` and `POST` JSON payloads to that URL:

- **Protocol &amp; Limits:** `POST` with `Content-Type: application/json`, maximum **512 KiB** per batch (browser requests with an `Origin` header are rejected; ingest is server-to-server only).
- **Automatic PII Redaction:** Sensitive prompt/payload attributes are scrubbed before storage.
- **Recognized Attributes:**

| Attribute | Where It Surfaces in Kabiro |
| :--- | :--- |
| `service.name`, `service.version`, `deployment.environment.name` | Maps spans onto the matching node, release version, and environment in System Studio Topology. |
| `http.route` + error status | Aggregates incidents on the affected service node with 1-click Ticket creation. |

## 3. Releases, Provenance Bundles & GitOps Handover

When you evolve your infrastructure or prepare a release from System Studio:

1. System Studio hands the structured context to the **Single Companion** (Orchestrator Thread), which drafts a Ticket and spawns a verified coding turn inside an isolated microVM.
2. The coding agent updates `.kabiro/system.json` for local Substrate execution **and** authors reviewable IaC + CI workflow diffs in Git (for example Terraform modules, Helm values, or `.github/workflows/deploy.yml`).
3. The change passes exact-commit verification, the **Evidence Deck** / **Safety Proof**, and your **Delivery Policy** (`Standard`, `Human approval`, or `Four-eyes`).
4. Publishing produces an immutable **Release** with a 1-click downloadable **SLSA / in-toto Provenance Bundle (`.json`)** and push-mirrors the verified commit/tag to GitHub or GitLab so your existing **ArgoCD, Flux, GitHub Actions, or GitLab CI** controller deploys into production using your own cloud IAM.

---
title: "System Studio & GitOps Handover"
description: "Observed 2D architecture topology, immutable Releases, bounded OTLP signals, and zero-credential GitOps IaC/CI handover."
section: "guides"
sectionOrder: 2
order: 4
lang: "en"
slugKey: "system-studio"
githubPath: "packages/domain/src/system-topology.ts"
agentPrompt: "Read https://kabiro.org/docs/system-studio.md and inspect my repository to wire .kabiro/system.json, OTLP signals, and GitOps IaC/CI workflows."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning Audits"
    reason: "Connect recurring signals and repo audits to Guardrail Tickets."
  - slug: "security-and-ops"
    title: "Identity, Governance & Backups"
    reason: "Review the 4-zone trust model and backup strategy."
---

**System Studio** (`System` in the top dock) unifies **Observed Topology**, **Releases**, **OTLP Signals**, and **GitOps Handover** for web services, background workers, datastores, MCP integrations, and AI agents.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">ZERO PRODUCTION CREDENTIALS IN KABIRO</div>
  <p>Kabiro never runs production cloud applies, never stores AWS/Azure/GCP deploy keys, and never hosts a cloud deploy OIDC issuer. Production deployments stay inside your own CI/CD or GitOps controller (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Observed 2D Architecture Topology

System Studio works immediately on any repository with **zero cloud credentials** by combining four authoritative sources onto one interactive canvas:

- **Repository discovery:** Services, datastores, IaC files (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`), and CI/CD pipelines detected in Git.
- **Local and staging execution:** Declared apps and health endpoints from `.kabiro/system.json` and `.kabiro/actor-template.json`.
- **Agents & MCP edges:** Agents, workflows, and connected MCP servers from `.kabiro/agents.json` and project configuration.
- **Live OpenTelemetry signals:** Real service names, versions, environments, error rates, latency averages, and open incidents ingested via bounded OTLP/HTTP-JSON.

## 2. GitOps IaC & CI/CD Handover

When your team adds a new service, datastore, or queue from the System Studio component catalog:

1. System Studio hands the structured context to **Kabiro's Orchestrator** (never a competing inline AI box).
2. A coding agent updates `.kabiro/actor-template.json` / `.kabiro/system.json` for local Substrate execution **and** authors reviewable production IaC + CI/CD workflow diffs in Git.
3. The change passes through Kabiro's normal exact-commit verification and human approval gate.
4. Once merged or published as an **immutable Release artifact** (with commit SHA and checksums), your own GitOps pipeline or CI/CD runner deploys it into production.

## 3. Bounded OTLP Signals & Incident Diagnosis

Kabiro ingests bounded OTLP/HTTP-JSON payloads via `monitoring/` (designed for incident diagnosis and agent evals, never high-volume APM log lakes):

- **Application incidents:** Spikes and unhandled errors surface directly on affected nodes in System Studio with structured diagnosis context and 1-click Ticket creation.
- **GenAI traces (`gen_ai.*`):** Automatically PII-redacted and linked straight into **Agents Studio** for offline replay and regression eval generation.

---
title: "System Studio & Direct Cloud Connect"
description: "Unified 2D architecture topology canvas, Pulumi TypeScript plans, short-lived OIDC federation, and live OTLP signals."
section: "product"
sectionOrder: 2
order: 4
lang: "en"
slugKey: "system-studio"
githubPath: "docs/architecture/deploy-targets.md"
---

**System Studio** (`System` in the top dock) unifies **Topology**, **Releases**, **Signals**, and **Targets** on one linear, full-bleed operations workspace for both traditional applications and AI agents.

## Observed vs. Managed Modes on One Canvas

The 2D architecture canvas models web services, serverless functions, databases, queues, and Mastra agents uniformly:

1. **Observed (Brownfield, zero cloud credentials):** Works immediately on any repository by synthesizing repo services, `infra/*.ts`, connected MCPs, confirmed releases, and live OpenTelemetry signals (`service.name`, `service.version`, `deployment.environment.name`, error rates, latencies, and incidents).
2. **Managed (Pulumi TypeScript `refresh → plan → approve → apply`):** Overlays structured `+ / ~ / -` Plan diffs, approval gates, Apply status, and live URLs directly onto canvas nodes. Visual edits hand off cleanly to Kabiro's Orchestrator so coding agents author reviewable IaC diffs in Git rather than locking state in a proprietary GUI database.

## Direct Cloud Connect (Short-Lived OIDC)

Deploy Targets never expose cloud credentials to Coding Workspaces, coding agents, or staging preview environments:

- **AWS / GCP / Azure:** Short-lived **OIDC workload identity federation**. Kabiro serves signed RS256 OIDC Discovery and JWKS endpoints (`/api/deploy-oidc/.well-known/openid-configuration` and `/api/deploy-oidc/jwks.json`) so every deployment job mints ephemeral tokens automatically.
- **Cloudflare / Hetzner / Kubernetes:** Scoped API tokens or kubeconfigs encrypted inside an isolated OpenBao namespace (`deploy-targets/<project>/<target>`).
- **Zero-Privilege Ephemeral Runner Pods:** Pulumi executes inside ephemeral Kubernetes Pods (`automountServiceAccountToken: false`), stores encrypted state inside Kabiro's built-in Garage S3 (or an optional external S3/GCS/Azure Blob backend), and scrubs secrets from logs.

## Safety, Rollback & Closed-Loop OTel

- Every `Plan` performs a pre-plan `refresh` against live cloud state and freezes a `plan_hash` tied to the exact Release commit.
- Production `Apply` always requires explicit **Project Manager** approval.
- Ambiguous or interrupted applies transition honestly to `uncertain` with a 1-click `Refresh / Plan` reconciliation path (never silent auto-rollback).
- Deployed targets receive `KABIRO_OTEL_ENDPOINT` automatically so production errors feed **Monitoring** and `gen_ai.*` traces feed **Agents Studio**.

---
title: "System Studio & Direct Cloud Connect"
description: "Unified 2D architecture topology canvas, Pulumi TypeScript plans, short-lived OIDC federation, and live OTLP monitoring."
section: "product"
sectionOrder: 2
order: 4
lang: "en"
slugKey: "system-studio"
githubPath: "docs/architecture/deploy-targets.md"
---

**System Studio** (`System` in the top dock) unifies **Topology**, **Releases**, **Signals**, and **Targets** into one full-bleed operations workspace for web apps, serverless functions, datastores, queues, and AI agents.

## Two Modes on One 2D Architecture Canvas

1. **Observed Mode (Brownfield, zero cloud credentials):** Works immediately on any repository by synthesizing repo services, `infra/*.ts` Pulumi resources, connected MCPs, immutable releases, and live OpenTelemetry signals (`service.name`, `service.version`, `deployment.environment.name`, error rates, latencies, and open incidents).
2. **Managed Mode (Pulumi TypeScript `refresh → plan → approve → apply`):** Overlays structured `+ / ~ / -` plan-diff badges, approval gates, Apply status, and live URLs onto the exact same nodes. Visual edits hand off to Kabiro's Orchestrator so coding agents author reviewable IaC diffs in Git rather than locking infrastructure inside a proprietary database.

## Example `infra/index.ts` (Pulumi TypeScript)

```ts
import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

const env = pulumi.getStack(); // e.g. "staging" or "production"

export const bucket = new aws.s3.BucketV2(`portal-assets-${env}`, {
  forceDestroy: env !== "production",
});

export const serviceUrl = pulumi.interpolate`https://${env}.portal.example.com`;
```

## Direct Cloud Connect (Short-Lived OIDC)

Deploy Target credentials are **strictly invisible** to Coding Workspaces, coding agents, and staging preview environments:

- **AWS / GCP / Azure:** Short-lived **OIDC workload identity federation**. Kabiro serves signed RS256 discovery and JWKS endpoints:
  - `https://<your-kabiro>/api/deploy-oidc/.well-known/openid-configuration`
  - `https://<your-kabiro>/api/deploy-oidc/jwks.json`
- **Cloudflare / Hetzner / Kubernetes:** Scoped API token or kubeconfig encrypted inside an isolated OpenBao namespace (`deploy-targets/<project>/<target>`).
- **Zero-Privilege Ephemeral Runner Pods:** Pulumi runs in ephemeral Kubernetes Pods (`automountServiceAccountToken: false`), stores encrypted state inside Kabiro's built-in Garage S3 (with per-target HMAC passphrase, or an optional external S3/GCS/Azure Blob backend), and scrubs secrets from all logs.

## Safety Guarantees & Production Approval Gate

- Every `Plan` performs a pre-plan `refresh` against live cloud state and freezes an immutable `plan_hash` tied to the exact Release commit.
- Non-production targets (`development` / `staging`) can be applied by Developers or via MCP `deploy({ action: "promote" })`. **Production applies always require explicit Project Manager approval in the Kabiro UI.**
- Interrupted or ambiguous applies transition honestly to `uncertain` with a 1-click `Refresh / Plan` reconciliation path (never silent auto-rollback).
- Deployed targets automatically receive `KABIRO_OTEL_ENDPOINT`, `service.version`, and `deployment.environment.name` so errors feed **Signals** and `gen_ai.*` traces feed **Agents Studio**.

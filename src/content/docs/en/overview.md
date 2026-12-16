---
title: "Overview & Architecture"
description: "System architecture, Software Factory and GitOps boundary, why Substrate runs separately with microVMs, and the 6 Kabiro apps."
section: "start"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/llms.txt for the full Kabiro docs index, then help me evaluate, deploy, or connect to Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Quickstart (Local & Cluster)"
    reason: "Reach a running cluster and verified /health/ready endpoint in minutes."
  - slug: "import-repo"
    title: "Adopt an Existing Repo"
    reason: "Add the 3 declarative repository files without changing application logic."
---

Kabiro is a self-hosted, **requirements-first open-source software factory** (Apache-2.0, zero telemetry) for Kubernetes (`linux/arm64` and `linux/amd64`). Teams author requirements, delegate coding inside isolated microVM sandboxes, verify exact Git commits, test framework-agnostic AI agents, and hand off clean GitOps pull requests to their own production clouds.

<figure>
  <img src="/diagrams/kabiro-architecture-en.svg" alt="Kabiro System Architecture: Clients and Local IDEs, Namespace-Scoped Kabiro Helm Chart, Separate Substrate v1.0.1 microVM Operator Pool, and Customer GitOps and Production Cloud" loading="eager" />
  <figcaption>Kabiro bundles its Control Plane, Traefik v3 Edge, Shared Stateless IDE, PostgreSQL 19, Forgejo, OpenBao, Garage S3, and Offline Voice in one Helm chart. Substrate v1.0.1 runs separately on dedicated microVM (or fallback gVisor) worker nodes.</figcaption>
</figure>

## The Software Factory & GitOps Boundary

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">HARD ARCHITECTURAL BOUNDARY</div>
  <p>Kabiro never executes production cloud applies, never holds production cloud credentials, never hosts a cloud deploy OIDC issuer, and never serves customer production traffic.</p>
</div>

- **Kabiro owns:** planning, requirements approval, Wiki, isolated Substrate Workspaces, autonomous coding agents, exact-commit verification, Focus Review Video QA, framework-agnostic Agents Studio, immutable Release artifacts, and GitOps IaC/CI handover PRs.
- **Your cloud and CI own:** production infrastructure applies (Terraform, OpenTofu, ArgoCD, Flux, GitHub Actions, GitLab CI), production secrets, custom production domains, and 24/7 SLAs.

If Kabiro is stopped, upgraded, or restarted, every deployed production application and AI agent continues running undisturbed inside your own cloud.

## Why Substrate Runs as a Separate Cluster Operator

Substrate (`ate-system`) is intentionally installed outside the Kabiro Helm chart, for the same reason `cert-manager` or `kata-containers` live at cluster level:

1. **Zero Cluster-RBAC for Kabiro:** Substrate manages cluster-wide CRDs, node taints, and KVM `microvm` (or `gvisor`) worker pools. Keeping it separate allows the Kabiro Helm chart to run **strictly namespace-scoped with zero cluster-wide RBAC, zero CRDs, and non-root read-only containers**.
2. **Independent Lifecycles:** Platform teams install and upgrade Substrate once per cluster on dedicated runtime worker nodes, while Kabiro releases upgrade independently without touching worker pools.

## Core Components at a Glance

| Component | Role |
| :--- | :--- |
| **Kabiro Control Plane** (`apps/kabiro`) | Solid 2 + TanStack Start web app, authenticated server functions, SSE live sync, Orchestrator, framework-agnostic Agents Studio, and GitOps System Studio. |
| **Traefik v3 Edge** | Namespace-scoped reverse proxy (zero cluster RBAC) handling HTTPS (`443`), automatic Let's Encrypt DNS-01 wildcard TLS, and native TCP SSH on port `2222`. |
| **Shared Stateless IDE** | Shared browser Theia IDE Deployment (never per-user K8s pods). App build failures never block source inspection or terminal access. |
| **PostgreSQL 19 + Forgejo** | Lean, zero-trigger Drizzle + PostgreSQL 19 relational store (`packages/db`) and internal Git authority with optional external mirrors. Managed PostgreSQL is supported. |
| **OpenBao + Garage S3 + Voice** | Purpose-split write-only secrets vault, S3 object storage for attachments and immutable Releases (external S3 supported), and cluster-local offline Speech-to-Text. |
| **Substrate v1.0.1 & Connectors** | Isolated `microvm` (recommended on KVM + NVMe) or `gvisor` *Actors* with durable `MEMORY`/`ROOTFS` suspend & resume, plus lightweight Go connectors over SPIFFE mTLS. |

## The Six Top-Level Workspace Apps

1. **Home:** Kanban board, Epics, Tickets, manual-first requirements approval, and the Orchestrator assistant.
2. **Agents:** Framework-agnostic, repo-first Agents Studio (`.kabiro/agents.json`) with live chat, eval suites, suggestion PRs, and OTel trace replay.
3. **System:** Observed 2D topology canvas (repo services, datastores, agents, MCPs, OTLP signals), immutable Releases, and GitOps IaC/CI handover.
4. **Wiki:** Self-updating project documentation, scoped Skills, and OpenCode Learning Repo Audits.
5. **IDE:** Shared stateless browser Theia IDE, integrated terminal, and Yjs real-time collaboration.
6. **Preview:** Live running application preview (`*.runtime.<domain>`) with Focus Review Video and blocking multi-user App QA threads.

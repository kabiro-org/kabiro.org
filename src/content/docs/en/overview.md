---
title: "Overview & Architecture"
description: "System architecture, Software Factory boundary, why Substrate runs as a separate cluster operator, and the 6 Kabiro apps."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/llms.txt for the full Kabiro docs index, then help me evaluate, deploy, or connect to Kabiro."
---

Kabiro is a self-hosted, **requirements-first open-source software factory** (Apache-2.0, zero telemetry) for Kubernetes (`linux/arm64` and `linux/amd64`). Teams plan requirements, delegate implementation to coding agents inside isolated sandboxes, verify exact Git commits, build their own AI agents, and deploy safely into their own clouds.

<figure>
  <img src="/diagrams/kabiro-architecture-en.svg" alt="Kabiro System Architecture: Users and Local IDEs, Kabiro Helm Chart, Separate Substrate gVisor Runtime Pool, and Customer Production Cloud" loading="eager" />
  <figcaption>Kabiro bundles its Control Plane, Traefik v3 Edge, PostgreSQL, Forgejo, OpenBao, Garage S3, Voice, and Pulumi Runner in one Helm chart, while Substrate v1.0.1 runs separately on dedicated gVisor worker nodes.</figcaption>
</figure>

## Why Substrate Is a Separate Cluster Operator

Substrate (`ate-system`) is intentionally **not** bundled inside the Kabiro Helm chart, for the same reason `cert-manager` or `kata-containers` are installed separately at cluster level:

1. **Zero Cluster-RBAC for Kabiro:** Substrate manages cluster-wide CRDs, node taints, and gVisor (`runsc`) worker runtimes. Keeping it separate lets the Kabiro Helm chart run **strictly namespace-scoped with zero cluster-wide RBAC, zero CRDs, and non-root read-only containers**.
2. **Independent Lifecycles:** Platform teams install and upgrade Substrate once per cluster on dedicated worker nodes, while Kabiro releases upgrade independently without disrupting worker pools.

## The Software Factory Boundary

Kabiro draws one strict line between **building software** and **hosting production**:

- **Kabiro owns:** planning, specifications, Wiki, isolated coding Workspaces, autonomous agents, exact-commit verification, independent QA review, Agents Studio, immutable release artifacts, and reviewable IaC deployment plans.
- **Kabiro never owns:** customer production traffic, 24/7 production SLAs, custom production domains, or high-volume APM log lakes.

> If Kabiro is stopped, upgraded, or restarted, every deployed production application and AI agent keeps running undisturbed inside your own cloud or cluster.

## Components at a Glance

| Component | Role |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Web UI (Solid 2 + TanStack Start), authenticated server functions, PostgreSQL `LISTEN/NOTIFY` live sync, Orchestrator, Agents Studio, and System Studio. |
| **Traefik v3 Edge** | Namespace-scoped reverse proxy (zero cluster RBAC) handling HTTPS, automatic Let's Encrypt DNS-01 wildcard TLS, and native TCP SSH on port `2222`. |
| **PostgreSQL + Forgejo** | Transactional relational store (`packages/db`) and internal Git authority with optional external mirrors. External managed PostgreSQL is supported. |
| **OpenBao + Garage S3** | Purpose-split encrypted secrets vault (write-only after save) and object storage for attachments, artifacts, and encrypted Pulumi state. External S3 is supported. |
| **Substrate & Runtime Connector** | Isolated gVisor/microVM *Actors* with durable `MEMORY` / `ROOTFS` pause & resume, plus a lightweight Go connector bridging files, terminals, Yjs, and pure-Go SSH over SPIFFE mTLS. |

## The Six Top-Level Workspace Apps

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro project board with Epics, Tickets, and Orchestrator" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro project board in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Kabiro Project Board: manage Epics, Tickets, requirements approvals, and the Orchestrator assistant in one surface.</figcaption>
</figure>

1. **Home:** Kanban board, Epics, Tickets, requirements approval, and the Orchestrator assistant.
2. **Agents:** Native Mastra Agents Studio with prompt history, evals, live test chat, and a horizontal branching workflow canvas.
3. **System:** Unified 2D architecture topology canvas, Releases, OTLP Signals/Incidents, and Direct Cloud Connect Deploy Targets.
4. **Wiki:** Self-updating project documentation and scoped Skills.
5. **IDE:** Browser Theia IDE, integrated terminal, Remote Desktop VNC, and Yjs collaboration.
6. **Preview:** Live running application preview (`*.runtime.<domain>`) with anchored multi-user App QA comments.

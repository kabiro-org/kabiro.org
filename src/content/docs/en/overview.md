---
title: "Overview & Architecture"
description: "How Kabiro separates software planning, isolated AI execution, verification, and production infrastructure boundaries."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
---

Kabiro is a self-hosted, **requirements-first open-source software factory** licensed under Apache-2.0 with zero telemetry. It runs on Kubernetes (`linux/arm64` and `linux/amd64`) and uses **pinned official Substrate** (gVisor + native ActorTemplates) as its sole execution runtime.

## The Software Factory Boundary

Kabiro intentionally draws a hard boundary between **software delivery** and **production hosting**:

- **Kabiro owns:** planning, specifications, Wiki, isolated Workspaces, autonomous coding agents, exact-commit verification, independent QA review, Agents Studio, release artifacts, and IaC deployment plans.
- **Kabiro never owns:** customer production traffic, 24/7 production SLAs, custom production domains, or high-volume APM log lakes.

> If Kabiro is stopped, upgraded, or restarted, every deployed production application and AI agent continues running undisturbed inside your own cloud or cluster.

## Core System Components

By default, Kabiro installs as a single self-contained Helm appliance with optional external overrides for managed PostgreSQL and S3:

| Component | Role |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Solid 2 + TanStack Start web UI, authenticated server functions, PostgreSQL `LISTEN/NOTIFY` SSE sync, Orchestrator, Agents Studio, and System Studio. |
| **Substrate Runtime** | Dedicated gVisor worker pool running native Project Actor containers with durable `MEMORY` / `ROOTFS` suspend & resume. |
| **Traefik v3 Edge** | Namespace-scoped edge proxy with zero cluster-wide RBAC or CRDs, automatic Let's Encrypt DNS-01 TLS, and TCP SSH passthrough on port `2222`. |
| **PostgreSQL + Forgejo** | Transactional planning & release state (`packages/db`) paired with internal Git hosting and optional repository mirroring. |
| **OpenBao + Garage S3** | Purpose-split encrypted secret storage and content-addressed object storage (artifacts, attachments, encrypted Pulumi state). |
| **Runtime Connector** | In-Actor Go service providing file operations, Yjs sync, embedded pure-Go SSH (no `sshd`), and SPIFFE mTLS communication. |

## The Six Top-Level Workspace Apps

Inside every Kabiro project, the floating top dock gives teams one cohesive surface:

1. **Home:** Kanban board, Epics, Tickets, requirements approval, and the Orchestrator assistant.
2. **Agents:** Native Mastra Agents Studio with prompt history, evals, live chat, and a horizontal branching workflow canvas.
3. **System:** Unified 2D architecture topology canvas, Releases, OTLP Signals/Incidents, and Direct Cloud Connect Deploy Targets.
4. **Wiki:** Self-updating project documentation and versioned Skills.
5. **IDE:** Browser Theia IDE, terminal, and Yjs real-time collaboration inside isolated Substrate Workspaces.
6. **Preview:** Live running application preview (`*.runtime.<domain>`) with inline multi-user App QA comments.

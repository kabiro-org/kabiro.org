---
title: "Overview & Architecture"
description: "Mental model, plain-English glossary, Software Factory boundary, and the 6 top-level Kabiro apps."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
---

Kabiro is a self-hosted, **requirements-first open-source software factory** (Apache-2.0, zero telemetry) for Kubernetes (`linux/arm64` and `linux/amd64`). Teams plan requirements, delegate implementation to coding agents inside isolated sandboxes, verify exact Git commits, build their own AI agents, and deploy safely into their own clouds.

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro Liquid Glass project board with Epics, Tickets, and Orchestrator" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro Liquid Glass project board in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Kabiro Project Board: manage Epics, Tickets, requirements approvals, and the Orchestrator assistant in one surface.</figcaption>
</figure>

## System Architecture at a Glance

<figure>
  <img src="/diagrams/kabiro-architecture-en.svg" alt="Kabiro System Architecture: Users and Local IDEs, Kabiro Helm Chart, Separate Substrate gVisor Runtime Pool, and Customer Production Cloud" loading="lazy" />
  <figcaption>What ships inside the Kabiro Helm chart (Control Plane, Traefik Edge, PostgreSQL, Forgejo, OpenBao, Garage S3, Voice, Pulumi Runner) versus the separate Substrate gVisor runtime pool and your independent production cloud.</figcaption>
</figure>

## The Software Factory Boundary

Kabiro draws one strict architectural line between **building software** and **hosting production**:

- **Kabiro owns:** planning, specifications, Wiki, isolated coding Workspaces, autonomous agents, exact-commit verification, independent QA review, Agents Studio, immutable release artifacts, and reviewable IaC deployment plans.
- **Kabiro never owns:** customer production traffic, 24/7 production SLAs, custom production domains, or high-volume APM log lakes.

> If Kabiro is stopped, upgraded, or restarted, every deployed production application and AI agent keeps running undisturbed inside your own cloud or cluster.

## Plain-English Component Glossary

Every component installs together via a single Helm chart (with optional overrides for managed PostgreSQL and S3):

| Component | Plain-English Role |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Web UI (Solid 2 + TanStack Start), authenticated server functions, PostgreSQL `LISTEN/NOTIFY` live sync, Orchestrator, Agents Studio, and System Studio. |
| **Substrate & Actors** | Pinned official runtime (`v1.0.1`) on dedicated **gVisor** (or Cloud Hypervisor) nodes. Each Workspace is one isolated *Actor* container with durable `MEMORY` / `ROOTFS` suspend & resume and zero nested Docker. |
| **Traefik v3 Edge** | Namespace-scoped reverse proxy (zero cluster RBAC, zero CRDs) handling HTTPS, automatic Let's Encrypt DNS-01 wildcard TLS, and native TCP SSH on port `2222`. |
| **Forgejo + PostgreSQL** | Internal Git repository authority (with optional external mirrors) and transactional relational store (`packages/db`). |
| **OpenBao + Garage S3** | Purpose-split encrypted secrets vault (write-only after save) and content-addressed object storage (attachments, release artifacts, encrypted Pulumi state). |
| **Runtime Connector** | Lightweight Go binary inside each Actor bridging files, terminals, live App Previews, Yjs buffers, and embedded pure-Go SSH (no `sshd`) over SPIFFE mTLS. |

## The Six Top-Level Workspace Apps

Every Kabiro project exposes six apps in its floating top dock:

1. **Home:** Kanban board, Epics, Tickets, requirements approval, and the Orchestrator assistant.
2. **Agents:** Native Mastra Agents Studio with prompt history, evals, live test chat, and a horizontal branching workflow canvas.
3. **System:** Unified 2D architecture topology canvas, Releases, OTLP Signals/Incidents, and Direct Cloud Connect Deploy Targets.
4. **Wiki:** Self-updating project documentation and scoped Skills.
5. **IDE:** Browser Theia IDE, integrated terminal, Remote Desktop VNC, and Yjs collaboration.
6. **Preview:** Live running application preview (`*.runtime.<domain>`) with anchored multi-user App QA comments.

## For AI Coding Agents

Point OpenCode, Claude Code, Codex, or Cursor directly at our machine-readable indexes:

- Concise index: `https://kabiro.org/llms.txt`
- Complete single-file corpus: `https://kabiro.org/llms-full.txt`
- Any single page as raw Markdown: append `.md` (for example `https://kabiro.org/docs/factory-mcp.md`)

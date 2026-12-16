---
title: "Overview & Mental Model"
description: "Why Kabiro exists, the five core concepts, system architecture, and honest operational boundaries."
section: "start"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/llms.txt for the full Kabiro docs index, then help me evaluate, deploy, or connect to Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Deploy & First Ticket (0 -> 1)"
    reason: "Install Substrate + Kabiro on Kubernetes and run your first Ticket end-to-end."
  - slug: "import-repo"
    title: "Walkthrough: Adopt an Existing Repo"
    reason: "Containerize a Node or Python repo, add 3 files, and mirror to GitHub/GitLab."
---

Local coding agents are fast for one developer on a laptop, yet break down when an engineering organization scales them: specifications live in scattered chat threads, secrets sit on developer machines, reviewers cannot easily verify UI behavior without checking out branches, and unreviewed changes slip past product stakeholders.

**Kabiro** solves this as a self-hosted, Apache-2.0 **Software Factory** on Kubernetes (`linux/arm64` and `linux/amd64`, zero telemetry). It turns team-approved specifications into isolated coding runs, exact-commit verification, visual review evidence, and clean GitOps pull requests into your own infrastructure.

## Choose Your Starting Path

<div class="docs-goal-grid">
  <a href="/docs/quickstart/" class="docs-goal-card">
    <span class="docs-goal-kicker">DEPLOY</span>
    <span class="docs-goal-title">First Cluster Install</span>
    <span class="docs-goal-desc">Install Substrate, deploy Kabiro via Helm, sign in, and run your first Ticket.</span>
  </a>
  <a href="/docs/import-repo/" class="docs-goal-card">
    <span class="docs-goal-kicker">WALKTHROUGH</span>
    <span class="docs-goal-title">Adopt an Existing Repo</span>
    <span class="docs-goal-desc">Build a pre-baked work image, add 3 files, and push-mirror to GitHub or GitLab.</span>
  </a>
  <a href="/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-goal-kicker">LOCAL TOOLS</span>
    <span class="docs-goal-title">Connect Local IDE &amp; Agents</span>
    <span class="docs-goal-desc">Use OpenCode, Claude Code, Cursor, or VS Code over 10-tool MCP and SSH :2222.</span>
  </a>
</div>

## Five Core Concepts

Before diving into configuration files, every workflow in Kabiro maps onto five plain primitives:

1. **Project:** A repository managed by Kabiro (hosted in internal Forgejo, with optional automatic push mirrors to GitHub or GitLab so your existing CI/CD keeps running untouched).
2. **Ticket & Pinned Spec:** Requirements authored manually by humans (never triggering unsolicited AI inference), optionally refined through a structured AI interview. Clicking **Implement** freezes that exact saved revision as the binding contract.
3. **Workspace:** An isolated sandbox running your repository's real containers on Substrate (microVM recommended in production; gVisor fallback on non-KVM/Kind). Workspaces pause durably to disk when idle and wake in seconds without restarting inference.
4. **Verification & Focus Review:** Every candidate commit must pass your repository's pull-request checks, a blind read-only AI reviewer (zero shell, zero secrets), and human review backed by a live preview URL plus an automated Focus Review Video of visible UI changes.
5. **Release & GitOps Handover:** Publishing produces an immutable Release record tied to the verified commit SHA. Production deployments stay inside your own GitOps or CI pipeline (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform).

## System Architecture

<figure>
  <img src="/diagrams/kabiro-architecture-en.svg" alt="Kabiro 4-Zone System Architecture: Clients, Namespace-Scoped Kabiro Helm Chart, Separate Substrate v1.0.1 microVM Operator, and Customer GitOps Cloud" loading="eager" />
  <figcaption>Kabiro bundles its Control Plane, Traefik v3 Edge, Shared Stateless IDE, PostgreSQL 19, Forgejo, OpenBao, Garage S3, and Offline Voice into one namespace-scoped chart. Substrate v1.0.1 runs separately on dedicated microVM (or fallback gVisor) worker nodes.</figcaption>
</figure>

## Two Hard Boundaries & Honest Trade-Offs

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">1. SOFTWARE FACTORY &amp; GITOPS BOUNDARY</div>
  <p>Kabiro never runs production cloud applies, never stores production cloud credentials, and never serves customer production traffic. If you stop, upgrade, or wipe Kabiro, every deployed production app and AI agent continues running untouched in your own cloud.</p>
</div>

<div class="docs-callout">
  <div class="docs-callout-title">2. WHY SUBSTRATE RUNS AS A SEPARATE OPERATOR</div>
  <p>Sandbox runtimes require cluster-wide CRDs, node taints, and KVM virtualization, just like <code>cert-manager</code> or <code>kata-containers</code>. Keeping Substrate in <code>ate-system</code> allows Kabiro's own Helm chart to run strictly namespace-scoped with <strong>zero cluster-wide RBAC and zero CRDs</strong>.</p>
</div>

### Know the Explicit Limits Up Front

| Boundary / Constraint | Deliberate Design Reason |
| :--- | :--- |
| **Kubernetes >= 1.37 on AKS** (or feature gates on 1.35/1.36) | Uses native `PodCertificateRequest` and `ClusterTrustBundle` for automatic kubelet-rotated SPIFFE mTLS instead of static long-lived cluster tokens. |
| **64 KiB cap per `.kabiro/*` manifest** | Keeps declarative repository contracts reviewable, fast to parse, and resistant to abuse. |
| **512 KiB cap per OTLP/HTTP-JSON batch** | Monitoring intake exists for incident diagnosis and agent eval replay, never as a high-volume APM log lake. |
| **No production hosting or cloud deploy runner** | Eliminates the highest-risk blast radius (production cloud credentials inside a development platform). |

## The Six Workspace Apps

| App | Role in the Team |
| :--- | :--- |
| `Home` | Kanban board, Epics, Tickets, manual-first spec approval, and the scoped Orchestrator assistant. |
| `Agents` | Framework-agnostic Agents Studio (`.kabiro/agents.json`) for testing, scoring, and iterating on any AI agent in Git. |
| `System` | Observed 2D topology canvas (repo services, datastores, agents, MCPs, OTLP signals), Releases, and GitOps handover. |
| `Wiki` | Self-updating project documentation, read-only Skills, and OpenCode Learning Repo Audits. |
| `IDE` | Shared stateless browser Theia IDE and integrated terminal backed by the active Workspace sandbox. |
| `Preview` | Live running application preview (`*.runtime.<domain>`) with Focus Review Video and blocking App QA threads. |

---
title: "Overview & Architecture"
description: "How Kabiro turns approved specifications into verified code and GitOps releases inside isolated Substrate microVMs."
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
    reason: "Add the 3 Zod-validated repository files without changing app code."
---

Kabiro is a self-hosted, **requirements-first open-source software factory** (Apache-2.0, zero telemetry) for Kubernetes (`linux/arm64` and `linux/amd64`). Teams write and approve specifications, delegate coding inside isolated microVM sandboxes, verify exact Git commits, test framework-agnostic AI agents, and hand off clean GitOps pull requests to their own production clouds.

## Choose Your Starting Path

<div class="docs-goal-grid">
  <a href="/docs/quickstart/" class="docs-goal-card">
    <span class="docs-goal-kicker">DEPLOY</span>
    <span class="docs-goal-title">Run on Kubernetes</span>
    <span class="docs-goal-desc">Install pinned tools with mise or deploy the Helm chart with Substrate microVMs.</span>
  </a>
  <a href="/docs/import-repo/" class="docs-goal-card">
    <span class="docs-goal-kicker">ONBOARD</span>
    <span class="docs-goal-title">Adopt an Existing Repo</span>
    <span class="docs-goal-desc">Add actor-template.json, system.json, and kabiro-verification.yml in 5 minutes.</span>
  </a>
  <a href="/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-goal-kicker">CONNECT</span>
    <span class="docs-goal-title">Use Local IDE &amp; Agents</span>
    <span class="docs-goal-desc">Connect OpenCode, Claude Code, Cursor, or VS Code via 10-tool MCP and SSH :2222.</span>
  </a>
</div>

## How a Change Flows End-to-End

Every change follows one explicit lifecycle from idea to immutable release:

1. **Plan & Approve (`Home`):** Product and engineering draft a Ticket manually (zero unsolicited AI runs) or sharpen acceptance criteria with an optional AI interview. Clicking **Implement** pins and approves that exact specification revision.
2. **Build in Isolation (`Workspaces` & `IDE`):** Substrate provisions or forks a fast project microVM Actor (`SourceTag`). Coding agents implement the spec while developers inspect files or terminals in the shared stateless browser IDE or over native SSH `:2222`.
3. **Verify the Exact Commit (`Verification` & `Focus Review`):** Forgejo runs `.forgejo/workflows/kabiro-verification.yml` on the pull request commit SHA, followed by a Read-Only Auto-Reviewer (zero shell, zero secrets) and an automated **Focus Review Video** alongside the live preview (`*.runtime.<domain>`).
4. **Test AI Agents (`Agents`):** If the repository ships AI agents, test and score them directly from `.kabiro/agents.json` with HTTP/SSE, Voice WS, or CLI adapters and non-destructive `evals.json`.
5. **Hand Off via GitOps (`System`):** Publish an immutable Release artifact and hand off production IaC/CI changes as reviewable pull requests to your own ArgoCD, Flux, Terraform, or CI runner.

## System Architecture

<figure>
  <img src="/diagrams/kabiro-architecture-en.svg" alt="Kabiro 4-Zone System Architecture: Clients, Namespace-Scoped Kabiro Helm Chart, Separate Substrate v1.0.1 microVM Operator, and Customer GitOps Cloud" loading="eager" />
  <figcaption>Kabiro bundles Control Plane, Traefik v3 Edge, Shared Stateless IDE, PostgreSQL 19, Forgejo, OpenBao, Garage S3, and Offline Voice in one namespace-scoped chart. Substrate v1.0.1 runs separately on dedicated microVM (or fallback gVisor) worker nodes.</figcaption>
</figure>

## Two Hard Architectural Boundaries

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">1. SOFTWARE FACTORY &amp; GITOPS BOUNDARY</div>
  <p>Kabiro never executes production cloud applies, never holds production cloud credentials, never hosts a cloud deploy OIDC issuer, and never serves customer production traffic. Stopping or upgrading Kabiro never interrupts your running production apps or AI agents.</p>
</div>

<div class="docs-callout">
  <div class="docs-callout-title">2. WHY SUBSTRATE RUNS AS A SEPARATE OPERATOR</div>
  <p>Substrate (<code>ate-system</code>) manages cluster-wide CRDs, node taints, and KVM <code>microvm</code> worker pools, just like <code>cert-manager</code> or <code>kata-containers</code>. Keeping it outside Kabiro's Helm chart lets Kabiro itself run strictly namespace-scoped with <strong>zero cluster-wide RBAC and zero CRDs</strong>.</p>
</div>

## The Six Top-Level Workspace Apps

| App | What Teams Do Here |
| :--- | :--- |
| `Home` | Kanban board, Epics, Tickets, manual-first spec approval, and the scoped Orchestrator assistant. |
| `Agents` | Framework-agnostic, repo-first Agents Studio (`.kabiro/agents.json`) with live chat, evals, suggestion PRs, and OTel replay. |
| `System` | Observed 2D topology canvas (repo services, datastores, agents, MCPs, OTLP signals), Releases, and GitOps IaC/CI handover. |
| `Wiki` | Self-updating project documentation, scoped Skills, and OpenCode Learning Repo Audits. |
| `IDE` | Shared stateless browser Theia IDE and integrated terminal backed by the active Substrate Actor. |
| `Preview` | Live running application preview (`*.runtime.<domain>`) with Focus Review Video and blocking App QA threads. |

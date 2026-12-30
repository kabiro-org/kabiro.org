---
title: "Overview & Mental Model"
description: "Why Kabiro exists, how a change flows in five stages, system architecture, and explicit operational boundaries."
section: "start"
sectionOrder: 1
order: 1
lang: "en"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/llms.txt for the full Kabiro docs index, then help me evaluate, deploy, or connect to Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Deploy & First Ticket"
    reason: "Install Substrate + Kabiro on Kubernetes, try My Sandbox, or import a repository."
  - slug: "import-repo"
    title: "Import & Configure a Repository"
    reason: "Connect GitHub, GitLab, Azure DevOps, Bitbucket, or self-hosted Git with URL-first import and Kaniko."
---

Local coding agents are fast for one developer on a laptop, yet break down at enterprise scale: specifications scatter across chats, secrets sit on developer machines, and reviewers have no fast visual proof or provenance trail before merging. **Kabiro** is the **sovereign, self-hosted software factory for enterprise teams** (Apache-2.0, Kubernetes `arm64` & `amd64`, zero telemetry) — combining approved requirements, isolated **Substrate microVM** workspaces, verified coding agents, screenshot-first **Evidence Decks**, and auditable **DORA governance**.

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro project board with five lanes, vertical Left Rail, Liquid Glass Satellite Pill, and floating Single Companion" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro project board in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Five board lanes, calm Left Rail, and one Single Companion with a Liquid Glass Satellite Pill. Click to expand.</figcaption>
</figure>

## Choose Your Starting Path

<div class="docs-goal-grid">
  <a href="/docs/quickstart/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
    <span class="docs-goal-kicker">Deploy</span>
    <span class="docs-goal-title">First Cluster Install</span>
    <span class="docs-goal-desc">Install Substrate v1.0.1, deploy Kabiro via Helm, and try My Sandbox or import a repo.</span>
  </a>
  <a href="/docs/import-repo/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg></span>
    <span class="docs-goal-kicker">Onboarding</span>
    <span class="docs-goal-title">Import an Existing Repo</span>
    <span class="docs-goal-desc">URL-first PAT import, automatic Kaniko work-image build, and GitHub/GitLab push mirrors.</span>
  </a>
  <a href="/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg></span>
    <span class="docs-goal-kicker">Local Tools</span>
    <span class="docs-goal-title">Connect Local IDE &amp; Agents</span>
    <span class="docs-goal-desc">Use OpenCode, Claude Code, Codex, Cursor, or VS Code over 9-tool MCP and SSH :2222.</span>
  </a>
</div>

## Five Stages from Intent to Release

<div class="docs-flow-grid">
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
      <span class="docs-flow-num">01</span>
    </div>
    <div class="docs-flow-title">Project</div>
    <div class="docs-flow-desc">Imported repo in internal Forgejo with optional push mirrors and Kaniko work images.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
      <span class="docs-flow-num">02</span>
    </div>
    <div class="docs-flow-title">Pinned Spec</div>
    <div class="docs-flow-desc">Manual-first requirements + optional AI interview frozen when you click Implement.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>
      <span class="docs-flow-num">03</span>
    </div>
    <div class="docs-flow-title">microVM ADE</div>
    <div class="docs-flow-desc">Isolated microVM sandbox with native Solid 2 + Monaco ADE, Live Steering &amp; Checkpoints.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
      <span class="docs-flow-num">04</span>
    </div>
    <div class="docs-flow-title">Evidence Deck</div>
    <div class="docs-flow-desc">Exact-SHA CI, Safety Proof (L1–5), before/after screenshots, Run Receipt &amp; Carried Approval.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
      <span class="docs-flow-num">05</span>
    </div>
    <div class="docs-flow-title">Merge Queue &amp; GitOps</div>
    <div class="docs-flow-desc">Serial FIFO Merge Queue, Four-eyes Delivery Policy, and SLSA Provenance Bundles.</div>
  </div>
</div>

## System Architecture

<div class="arch-diagram" role="region" aria-label="Kabiro System Architecture">
  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">1. Team &amp; Local Tools</span>
      <span class="arch-layer-meta">Built-in accounts or optional OIDC SSO</span>
    </div>
    <div class="arch-grid-3">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span class="arch-node-name">Kabiro Web Desktop</span></div>
        <div class="arch-node-sub">5 Left-Rail spaces, Single Companion &amp; native ADE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg><span class="arch-node-name">Local Coding Agents</span></div>
        <div class="arch-node-sub">9-tool Factory MCP over OAuth 2.1 PKCE / PAT</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span class="arch-node-name">Local IDE Remote-SSH</span></div>
        <div class="arch-node-sub">VS Code, Cursor, or Zed on TCP :2222</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ HTTPS :443 · TCP SSH :2222</span>
  </div>

  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">2. Kabiro Helm Chart</span>
      <span class="arch-layer-meta">Strictly namespace-scoped · 0 cluster RBAC · 0 CRDs</span>
    </div>
    <div class="arch-grid-4">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span class="arch-node-name">Traefik v3 Edge</span></div>
        <div class="arch-node-sub">Single LoadBalancer, ACME DNS-01 TLS, SSH :2222</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg><span class="arch-node-name">Control Plane &amp; Native ADE</span></div>
        <div class="arch-node-sub">Solid 2 + TanStack + Monaco SPA, Go doc-convert</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg><span class="arch-node-name">PostgreSQL 19 &amp; Forgejo</span></div>
        <div class="arch-node-sub">0 PG triggers, internal Git + OCI registry + mirrors</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span class="arch-node-name">OpenBao, S3 &amp; Voice</span></div>
        <div class="arch-node-sub">Write-only secrets, Evidence &amp; Releases, offline STT</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ SPIFFE mTLS (Workspaces &amp; Kaniko)</span>
    <span class="arch-connector-pill">↕ GitOps PR &amp; OTLP (Your Cloud)</span>
  </div>

  <div class="arch-grid-2">
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">3. Substrate v1.0.1 Pool</span>
        <span class="arch-layer-meta">Separate cluster operator</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg><span class="arch-node-name">microVM recommended (fallback: gVisor)</span></div>
        <div class="arch-node-sub">KVM + NVMe warm resume (~1–3 s), virtio-fs, per-project egress allowlist, ephemeral verification</div>
      </div>
    </div>
    <div class="arch-layer" data-boundary="dashed">
      <div class="arch-layer-head">
        <span class="arch-layer-title">4. Your CI &amp; Production Cloud</span>
        <span class="arch-layer-meta">0 prod credentials in Kabiro</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span class="arch-node-name">GitOps &amp; Production Apps</span></div>
        <div class="arch-node-sub">ArgoCD, Flux, Terraform, GitHub Actions; bounded PII-redacted OTLP signals back to Kabiro</div>
      </div>
    </div>
  </div>

  <div class="arch-footnote">Stopping or upgrading Kabiro never interrupts your deployed production apps.</div>
</div>

## Hard Boundaries & Explicit Limits

<div class="docs-callout">
  <div class="docs-callout-title">Software Factory &amp; GitOps boundary</div>
  <p>Kabiro never executes production cloud applies, never holds production cloud credentials, and never serves customer traffic. Sandbox runtime management stays in Substrate (<code>ate-system</code>) so Kabiro's Helm chart runs strictly namespace-scoped with <strong>zero cluster RBAC and zero CRDs</strong>.</p>
</div>

| Boundary / Constraint | Design Reason |
| :--- | :--- |
| `Kubernetes >= 1.37` on AKS *(or 1.35/1.36 feature gates)* | Uses native `PodCertificateRequest` and `ClusterTrustBundle` for kubelet-rotated SPIFFE mTLS instead of static tokens. |
| `64 KiB` cap per `.kabiro/system.json` | Keeps repository contracts reviewable, fast to parse, and resistant to abuse. |
| `512 KiB` cap per OTLP/HTTP-JSON batch | Built for incident diagnosis and System Studio topology, never as a high-volume APM log lake. |
| Zero production deploy runner | Eliminates the highest-risk blast radius (production cloud credentials inside a dev platform). |

## Five Left-Rail Spaces & Single Companion

Kabiro organizes every project around a 3-zone vertical Left Rail and one unified **Single Companion** (floating as an **Island** over planning surfaces with a **Liquid Glass Satellite Pill**, or docked as a **Sidebar** inside Tickets and the **ADE**):

| Space | Role in the Team |
| :--- | :--- |
| `Board` | Five lanes (`Ideas`, `Specs`, `Building`, `Review`, `Completed`), Epics, Epic Runs in Waves, and manual-first Ticket specs. |
| `System` | Observed 2D topology canvas (repo services, datastores, IaC, OTLP signals), Releases, Provenance Bundles, and GitOps handover. |
| `Wiki` | Manual-first project architecture documentation and runbooks, editable in UI, via Companion, or via MCP. |
| `IDE (ADE)` | Native browser-only Solid 2 + Monaco + LSP + xterm.js Agentic Development Environment with Live Steering, Checkpoints, and Handover. |
| `Preview` | Interactive running application preview (`*.runtime.<domain>`) with cross-tab Element Picker and click-to-pin Artifact Feedback. |

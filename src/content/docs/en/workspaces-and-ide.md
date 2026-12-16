---
title: "Workspaces, Shared IDE & Yjs"
description: "Substrate microVM Workspaces (with gVisor fallback), userfaultfd warm resume, shared stateless Developer IDE, egress allowlists, and Yjs collaboration."
section: "guides"
sectionOrder: 2
order: 2
lang: "en"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
agentPrompt: "Read https://kabiro.org/docs/workspaces-and-ide.md and help me configure Substrate microVM Workspaces, egress allowlists, and Shared IDE settings."
nextSteps:
  - slug: "remote-ssh"
    title: "Native Remote-SSH (:2222)"
    reason: "Connect local VS Code, Cursor, or Zed directly into any Workspace."
  - slug: "helm-production"
    title: "Helm Chart & Substrate (microVM)"
    reason: "Configure KVM microVM worker pools and local NVMe snapshot storage."
---

Every Ticket and personal coding session runs inside a native **Substrate Actor** on dedicated runtime worker nodes, backed by a **shared stateless Developer IDE** Deployment.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolated Kubernetes Workspace with shared Browser Theia IDE, terminal, and running services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser Theia IDE workspace in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolated Workspace: shared Browser Theia IDE, integrated terminal, live services, and durable Pause/Resume inside a Substrate Actor.</figcaption>
</figure>

## microVM (Recommended) vs. gVisor Runtime

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate runtime class">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Production Recommended)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Local Kind / Non-KVM)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="microvm">
    <p>Run vanilla <code>ateworker-microvm</code> on KVM-enabled Linux nodes with local NVMe mounted at <code>/var/lib/ate/snapshots</code> (for example Azure AKS <code>Standard_D8ds_v5</code> / <code>D16ds_v5</code>):</p>
    <ul>
      <li><strong><code>userfaultfd</code> demand-paged memory restore:</strong> ~1-3 s warm resume even on multi-GB monorepos.</li>
      <li><strong><code>virtio-fs</code> rootfs:</strong> 3-5x faster package installs and Git I/O compared to userspace filesystem shims.</li>
      <li><strong>Hardware virtualization boundary:</strong> Dedicated kernel per sandbox, zero custom worker image build required.</li>
    </ul>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="gvisor" hidden>
    <p>Run vanilla <code>ateworker-gvisor</code> whenever nodes lack <code>/dev/kvm</code> (such as local Kind clusters or nested VMs without KVM exposure). Uses the exact same Kabiro connector, SPIFFE mTLS, and snapshot contract.</p>
  </div>
</div>

## Fast Project Forking & Durable Suspend / Resume

After first Source admission, the native Actor remains the canonical owner of Workspace files:

- **Shared Project Atespace & `SourceTag` Forking:** Projects share a content-addressed Atespace (`proj-<id>`) and base tags (`CreateTag` / `SourceTag`) so new Ticket Workspaces and Warm Main Previews boot rapidly (~100 ms `app_ready`) instead of cloning and installing from scratch.
- **Pause (Durable Suspend):** Calls `SuspendActor` (`DURABILITY_MODE_ASYNCHRONOUS` for fast pauses and auto idle-preempt, `DURABILITY_MODE_SYNCHRONOUS` when publishing a shared project base tag) with `MEMORY` fidelity preferred and clean `ROOTFS` fallback.
- **Resume Without Inference:** Restores the original Actor without copying source files or starting AI inference. Opening files, running commands, or connecting over SSH/MCP wakes paused compute automatically.

## Shared Stateless Developer IDE

- The browser **Theia IDE** runs as a **shared stateless Kubernetes Deployment** rather than spawning per-user IDE pods, cutting cluster RAM and startup latency dramatically.
- **App health never gates Source:** Even if the application fails to compile or crashes on boot, the IDE, file tree, Git panel, and terminal remain fully interactive.

## Isolation, Egress Allowlist & Self-Healing

- **Per-Project Egress Allowlist:** Restrict outbound network destinations per project while keeping default-deny egress enforced by Substrate.
- **OOM Auto-Step-Up:** Automatically detects out-of-memory kills and steps up Actor compute reservations cleanly.
- **Yjs Collaboration & Writer Ownership:** Personal Workspaces are private by default and can be shared explicitly for observation or collaborative editing via Yjs. Ticket Workspaces enforce explicit writer ownership so human developers and coding agents never clobber edits (`workspace({ action: "takeOver" })` / `workspace({ action: "release" })`).

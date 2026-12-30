---
title: "microVM Workspaces & Native ADE"
description: "Substrate microVMs (recommended, gVisor fallback), durable suspend/resume, native Solid 2 + Monaco + LSP browser ADE, Live Steering, Checkpoints, and Handover."
section: "guides"
sectionOrder: 2
order: 2
lang: "en"
slugKey: "workspaces-and-ide"
githubPath: "docs/adr/0005-live-steering-and-human-handover.md"
agentPrompt: "Read https://kabiro.org/docs/workspaces-and-ide.md and help me configure Substrate microVM Workspaces, egress allowlists, and native ADE workflows."
nextSteps:
  - slug: "remote-ssh"
    title: "Native Remote-SSH (:2222)"
    reason: "Connect local VS Code, Cursor, or Zed directly into any microVM Workspace."
  - slug: "helm-production"
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Configure KVM microVM worker pools and local NVMe snapshot storage."
---

Every Ticket and personal coding workspace runs inside an isolated **Substrate Actor** on dedicated runtime worker nodes, paired with Kabiro's browser-only **Agentic Development Environment (ADE)**.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro native Solid 2 browser ADE with Monaco LSP editor, file explorer, live preview toggle, and docked Single Companion Sidebar" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro native browser ADE in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Native Solid 2 + Monaco + LSP + xterm.js ADE with zero per-user IDE pods and docked Single Companion Sidebar. Click to expand.</figcaption>
</figure>

## Why microVMs? Honest Runtime Comparison

Autonomous coding agents execute arbitrary build scripts, package managers, and test suites. Standard Kubernetes Pods share the host Linux kernel, while Docker-in-Docker requires privileged containers. Kabiro runs exclusively on pinned official **Substrate v1.0.1** and supports two sandbox classes:

| Runtime | Isolation Boundary | Warm Resume | Filesystem &amp; Git I/O | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **`microvm`** *(Recommended)* | Dedicated Linux kernel per sandbox (KVM hardware virtualization) | **~1–3 s** via `userfaultfd` demand-paged memory restore | **3–5× faster** via `virtio-fs` rootfs | Production Kubernetes clusters on KVM + local NVMe nodes (e.g. AKS `Standard_D8ds_v5` / `D16ds_v5`). |
| **`gvisor`** *(Fallback)* | Userspace kernel (`runsc`) syscall interception | Seconds (memory or rootfs snapshot) | Good for small/medium repos; slower on heavy `node_modules` | Local Kind clusters or cloud VMs without `/dev/kvm`. |
| Standard K8s Pod / DinD *(Not used)* | Shared host kernel or privileged host daemon | Cold container restart | Fast, but high blast radius | Not supported by Kabiro by design. |

## Native Browser ADE (Solid 2 + Monaco + LSP + xterm.js)

Kabiro serves its **ADE** purely as a static browser SPA talking over internal mTLS to `runtime-connector` inside the active microVM — **zero per-user IDE pods** and no heavyweight backend server:

- **Full editing &amp; diagnostics:** Monaco editor with auto-configured **LSP** servers, file explorer, Git diff view, xterm.js terminal, and live Service logs.
- **Embedded or standalone Split Preview + Element Picker:** Open live App Previews (`*.runtime.<domain>`) right beside your code or in a standalone browser tab, and click **Pick element** to attach exact DOM context to the Companion.
- **Read-only Companion Repos:** Declare cross-repo dependencies under `companionRepos` in `.kabiro/system.json` so both developers and coding agents can inspect sibling repositories read-only inside the explorer.
- **App failures never block engineering:** Even if your application fails to compile or crashes on boot, Source, Git, and Terminal remain interactive.

## Live Steering, Linear Checkpoints & Human Handover

Inside the ADE, the left-docked **Single Companion Sidebar** binds directly to the active Coding Thread (ADR-0005):

- **Live Steering Notes:** Inject mid-run guidance while the agent is still executing without aborting the turn or losing context — refining implementation details without silently mutating approved requirements.
- **Linear Checkpoints:** Rewind both the Thread and matching Workspace files linearly to any previous turn boundary inside the same Ticket and branch, with zero force-pushes.
- **Zero-Friction Human Handover:** Click **Take over** (in the browser ADE or over native Remote-SSH `:2222`) to edit directly, then **Hand back** to the agent — Kabiro preserves clean per-author `git blame` attribution across human and agent commits.

## Durable Suspend / Resume & Compute Guardrails

- **Zero-Compute Pause (Suspend):** Idle or manually paused Workspaces suspend durably (`MEMORY` snapshot preferred so running dev servers and PTYs restore cleanly; `ROOTFS` fallback preserves all files).
- **Resume Without Inference:** Opening a file, running a terminal command, or attaching over SSH/MCP wakes a paused Workspace automatically and **never** starts an unsolicited AI turn.
- **Default Reservation &amp; Guardrails:** Default Actor reservation is `1000m` CPU / `1536 MiB` RAM (Small tier, overridable per installation), enforced alongside **Per-Project Egress Allowlists** and automatic OOM step-up.

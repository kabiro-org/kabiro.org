---
title: "Workspaces & Shared IDE"
description: "Why Kabiro uses Substrate microVMs (with gVisor fallback), durable suspend/resume, shared stateless Developer IDE, egress allowlists, and OOM step-up."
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
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Configure KVM microVM worker pools and local NVMe snapshot storage."
---

Every Ticket and personal coding session executes inside an isolated **Substrate Workspace** on dedicated runtime worker nodes, paired with a **shared stateless Developer IDE** Deployment.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolated Kubernetes Workspace with shared Browser Theia IDE, terminal, and running services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser Theia IDE workspace in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolated Workspace: shared stateless Browser Theia IDE, integrated terminal, live services, and durable Pause/Resume.</figcaption>
</figure>

## Why microVMs? Honest Runtime Comparison

Autonomous coding agents execute arbitrary build scripts, package managers, and test suites. Standard Kubernetes Pods share the host Linux kernel, while Docker-in-Docker requires privileged containers. Kabiro runs exclusively on pinned official **Substrate v1.0.1** and supports two sandbox classes:

| Runtime | Isolation Boundary | Warm Resume | Filesystem & Git I/O | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **`microvm`** *(Recommended)* | Dedicated Linux kernel per sandbox (KVM hardware virtualization) | **~1-3 s** via `userfaultfd` demand-paged memory restore | **3-5x faster** via `virtio-fs` rootfs | Production Kubernetes clusters on KVM + local NVMe nodes (e.g. AKS `Standard_D8ds_v5` / `D16ds_v5`). |
| **`gvisor`** *(Fallback)* | Userspace kernel (`runsc`) syscall interception | Seconds (memory or rootfs snapshot) | Good for small/medium repos; slower on heavy `node_modules` | Local Kind clusters or cloud VMs without `/dev/kvm`. |
| Standard K8s Pod / DinD *(Not used)* | Shared host kernel or privileged host daemon | Cold container restart | Fast, but high blast radius | Not supported by Kabiro by design. |

## Fast Forking & Durable Suspend / Resume

Once a Workspace admits your repository's source tree, the sandbox remains the canonical owner of your working files:

- **Shared Project Base Tags:** Projects maintain a warm project base snapshot so new Ticket Workspaces and Main Previews fork and reach `app_ready` in ~100 ms instead of re-cloning Git and reinstalling dependencies from scratch.
- **Zero-Compute Pause (Suspend):** Idle or manually paused Workspaces suspend durably to disk (`MEMORY` snapshot preferred so running dev servers and open PTYs resume cleanly; automatic `ROOTFS` fallback restarts processes while preserving every file).
- **Resume Without Inference:** Opening a file, running a terminal command, or attaching over SSH/MCP wakes a paused Workspace automatically, and **never** starts an unsolicited AI coding turn.

## Shared Stateless Developer IDE

- Rather than spinning up one heavy IDE pod per user, Kabiro serves the browser **Theia IDE** from a **shared stateless Deployment** connected over internal mTLS to whichever Workspace you open.
- **App failures never block engineering:** Even if your application fails to compile or crashes on boot, the file tree, Git view, and integrated terminal remain fully interactive.

## Network & Compute Guardrails

- **Per-Project Egress Allowlist:** Substrate enforces default-deny egress by default; Project Managers explicitly allow only the package registries or API hosts a project needs.
- **Automatic OOM Step-Up:** If a heavy build or test runner exceeds the default reservation (`1500m` CPU / `3072 MiB` RAM), Kabiro detects the out-of-memory kill and steps up the sandbox compute allocation cleanly.
- **Private Personal Workspaces & Coordinated Ticket Writes:** Personal Workspaces belong exclusively to their owner, while Ticket Workspaces coordinate active human and coding-agent writes so edits never overwrite each other.

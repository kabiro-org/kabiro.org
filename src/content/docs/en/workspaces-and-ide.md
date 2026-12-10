---
title: "Workspaces, Browser IDE & Yjs"
description: "Isolated Substrate Workspaces with durable MEMORY/ROOTFS suspend, Browser Theia IDE, Remote Desktop VNC, and Yjs collaboration."
section: "product"
sectionOrder: 2
order: 2
lang: "en"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
---

Every Ticket and personal coding session runs inside a native **Substrate Actor** on dedicated gVisor (`runsc`) or Cloud Hypervisor microVM worker nodes.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolated Kubernetes Workspace with Browser Theia IDE, terminal, and running services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser Theia IDE workspace in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolated Workspace: Browser Theia IDE, upgraded terminal, live services, and durable Pause/Resume inside a gVisor Actor.</figcaption>
</figure>

## Durable Suspend & Resume

After first Source admission, the native Actor stays the canonical owner of your Workspace files:

1. **Pause (Durable Suspend):** Calls synchronous `SuspendActor` and verifies `durableSnapshot.state=COMPLETED` with `MEMORY` fidelity (falling back cleanly to `ROOTFS` cold snapshots). Idle Workspaces consume zero compute while keeping all canonical files intact.
2. **Resume (Instant Wake):** Restores the original Actor without copying source files or starting AI inference. Accessing files, running terminal commands, or attaching over SSH/MCP wakes paused compute automatically.
3. **Self-Healing & Compute Tiers:** Workspaces support configurable compute tiers, DB-backed **OOM auto-step-up**, and automatic idle-pause recovery.

## Browser Theia IDE, Terminal & Remote Desktop VNC

- Open the **Browser Theia IDE** directly from the top dock (`IDE`) with an integrated terminal and live service controls.
- Inspect graphical applications or browser test sessions inside the built-in **Remote Desktop VNC** view.
- **App health never gates source access:** Even if the app fails to compile or start, the IDE, terminal, and file tree remain fully interactive.

## Yjs Collaboration & Explicit Writer Ownership

- Personal Workspaces are **private by default** and can be shared explicitly for observation or collaborative editing via **Yjs** real-time buffer sync.
- Ticket Workspaces enforce deterministic writer ownership so human developers and coding agents never clobber edits. Use the UI controls or MCP `workspace({ action: "takeOver", workspaceID })` and `workspace({ action: "release", workspaceID })` to hand off active editing cleanly.

---
title: "Workspaces, Browser IDE & Yjs"
description: "Isolated Substrate Workspaces with durable memory suspend/resume, browser Theia IDE, VNC desktop, and real-time Yjs collaboration."
section: "product"
sectionOrder: 2
order: 2
lang: "en"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
---

Every Ticket and personal coding session runs inside an isolated **Substrate Actor** on dedicated gVisor or Cloud Hypervisor runtime worker nodes.

## Durable Suspend & Resume

- A Workspace retains its native Actor and canonical files after first admission.
- **Pause** executes native durable suspend (preferring `MEMORY` snapshots with `ROOTFS` cold fallback) so idle Workspaces consume zero compute while keeping their exact filesystem and process state.
- **Resume** wakes paused compute in milliseconds when you open files, run commands, or attach via SSH/MCP. Waking compute for file access **never** starts AI inference.
- Compute tiers support **OOM auto-step-up** and self-healing idle pause recovery.

## Browser Theia IDE, Terminal & Remote Desktop VNC

- Open the full **Browser Theia IDE** directly from the top dock (`IDE`) with an upgraded integrated terminal and live service controls.
- Inspect GUI apps or automated browser runs through the built-in lean **Remote Desktop VNC** view.
- App health never gates source access or UI interaction: even if the app under development fails to boot, the IDE, terminal, and file tree remain responsive.

## Yjs Real-Time Collaboration & Writer Handoff

- Personal Workspaces are **private by default** and can be shared explicitly for observation or live editing.
- Multiple developers, local MCP agents, and browser IDE sessions edit shared buffers under their authenticated identities via **Yjs** real-time synchronization.
- Ticket Workspaces enforce explicit writer ownership (`takeOverTicketEditing` / `releaseTicketEditing`) so concurrent human and agent edits never clobber one another.

---
title: "microVM-Workspaces & Native ADE"
description: "Substrate microVMs (Empfehlung, gVisor-Fallback), dauerhaftes Suspend/Resume, native Solid-2-+-Monaco-+-LSP-Browser-ADE, Live Steering, Checkpoints und Handover."
section: "guides"
sectionOrder: 2
order: 2
lang: "de"
slugKey: "workspaces-and-ide"
githubPath: "docs/adr/0005-live-steering-and-human-handover.md"
agentPrompt: "Lies https://kabiro.org/de/docs/workspaces-and-ide.md und hilf mir, Substrate-microVM-Workspaces, Egress-Allowlists und native ADE-Workflows einzurichten."
nextSteps:
  - slug: "remote-ssh"
    title: "Natives Remote-SSH (:2222)"
    reason: "Lokales VS Code, Cursor oder Zed direkt in jeden microVM-Workspace verbinden."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "KVM-microVM-WorkerPools und lokalen NVMe-Snapshot-Speicher konfigurieren."
---

Jedes Ticket und jeder persönliche Workspace läuft in einem isolierten **Substrate Actor** auf dedizierten Runtime-Worker-Nodes — gekoppelt mit Kabiros reiner Browser-**Agentic Development Environment (ADE)**.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro native Solid 2 Browser-ADE mit Monaco LSP-Editor, Datei-Explorer, Live-Preview-Toggle und angedockter Single Companion Sidebar" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro native Browser-ADE im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Native Solid-2-+-Monaco-+-LSP-+-xterm.js-ADE mit null Per-User-IDE-Pods und angedockter Single Companion Sidebar. Zum Vergrößern klicken.</figcaption>
</figure>

## Warum microVMs? Ehrlicher Laufzeit-Vergleich

Autonome Coding-Agenten führen beliebige Build-Skripte, Paketmanager und Test-Suiten aus. Standard-Kubernetes-Pods teilen sich den Host-Linux-Kernel, während Docker-in-Docker privilegierte Container verlangt. Kabiro läuft ausschließlich auf gepinntem offiziellem **Substrate v1.0.1** mit zwei Sandbox-Klassen:

| Laufzeit | Isolationsgrenze | Warm-Resume | Dateisystem- &amp; Git-I/O | Ideal für |
| :--- | :--- | :--- | :--- | :--- |
| **`microvm`** *(Empfehlung)* | Eigener Linux-Kernel pro Sandbox (KVM-Hardwarevirtualisierung) | **~1–3 s** via `userfaultfd` Demand-Paged Memory Restore | **3–5× schneller** über `virtio-fs` Rootfs | Produktions-Kubernetes auf KVM-+-NVMe-Nodes (z. B. AKS `Standard_D8ds_v5` / `D16ds_v5`). |
| **`gvisor`** *(Fallback)* | Userspace-Kernel (`runsc`) Syscall-Interception | Sekunden (Memory- oder Rootfs-Snapshot) | Gut für kleine/mittlere Repos; langsamer bei großen `node_modules` | Lokale Kind-Cluster oder Cloud-VMs ohne `/dev/kvm`. |
| Standard K8s Pod / DinD *(Nicht genutzt)* | Geteilter Host-Kernel oder privilegierter Host-Daemon | Cold-Container-Neustart | Schnell, aber hoher Blast-Radius | Von Kabiro bewusst ausgeschlossen. |

## Native Browser-ADE (Solid 2 + Monaco + LSP + xterm.js)

Kabiro liefert seine **ADE** rein als statische Browser-SPA aus, die über internes mTLS mit dem `runtime-connector` in der laufenden microVM spricht — **null Per-User-IDE-Pods** und kein schwerer IDE-Backend-Server:

- **Vollständige Bearbeitung &amp; Diagnose:** Monaco-Editor mit automatisch konfigurierten **LSP**-Servern, Datei-Explorer, Git-Diff-Ansicht, xterm.js-Terminal und Live-Service-Logs.
- **Eingebettete oder eigenständige Split-Preview + Element-Picker:** Öffnen Sie Live-App-Previews (`*.runtime.<domain>`) direkt neben dem Code oder im separaten Tab und klicken Sie auf **Element wählen**, um exakten DOM-Kontext an den Companion zu hängen.
- **Read-only Companion Repos:** Deklarieren Sie verwandte Repositories unter `companionRepos` in `.kabiro/system.json`, damit Entwickler und Coding-Agenten Nachbar-Repos read-only im Explorer lesen können.
- **App-Abstürze blockieren niemals die Arbeit:** Selbst bei Build- oder Startfehlern bleiben Quellcode, Git und Terminal voll bedienbar.

## Live Steering, lineare Checkpoints & Human Handover

In der ADE bindet sich die links angedockte **Single Companion Sidebar** direkt an den aktiven Coding-Thread (ADR-0005):

- **Live Steering Notes:** Geben Sie während eines laufenden Runs präzise Hinweise ein, ohne den Turn abzubrechen oder Kontext zu verlieren — Details werden verfeinert, ohne freigegebene Anforderungen stillschweigend zu ändern.
- **Lineare Checkpoints:** Spulen Sie Thread und zugehörigen Workspace-Stand linear auf jede vorherige Turn-Grenze innerhalb desselben Tickets und Branches zurück — ganz ohne Force-Push.
- **Reibungsloser Human Handover:** Mit **Übernehmen** bearbeiten Sie den Code selbst in der Browser-ADE oder per nativem Remote-SSH (`:2222`) und geben per **Zurückgeben** wieder an den Agenten ab — inklusive sauber getrennter `git blame`-Autorschaft.

## Dauerhaftes Suspend / Resume & Compute-Leitplanken

- **Zero-Compute-Pause (Suspend):** Inaktive oder pausierte Workspaces frieren dauerhaft ein (`MEMORY`-Snapshot bevorzugt, sodass Dev-Server und PTYs nahtlos weiterlaufen; `ROOTFS`-Fallback erhält sämtliche Dateien).
- **Resume ohne Inferenz:** Dateizugriff, Terminal, SSH oder MCP wecken einen pausierten Workspace automatisch und starten **niemals** ungefragt einen KI-Turn.
- **Standard-Reservierung &amp; Leitplanken:** Standard-Actor-Reservierung beträgt `1000m` CPU / `1536 MiB` RAM (Small-Tier, pro Installation anpassbar), abgesichert durch **Per-Project Egress Allowlists** und automatisches OOM-Step-Up.

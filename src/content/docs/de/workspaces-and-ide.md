---
title: "Workspaces & Shared IDE"
description: "Warum Kabiro Substrate-microVMs (mit gVisor-Fallback) nutzt, dauerhaftes Suspend/Resume, geteilte stateless IDE, Egress-Allowlists und OOM Step-Up."
section: "guides"
sectionOrder: 2
order: 2
lang: "de"
slugKey: "workspaces-and-ide"
githubPath: "deploy/substrate/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/workspaces-and-ide.md und hilf mir bei Substrate-microVM-Workspaces, Egress-Allowlists und der geteilten IDE."
nextSteps:
  - slug: "remote-ssh"
    title: "Natives Remote-SSH (:2222)"
    reason: "Lokales VS Code, Cursor oder Zed direkt mit jedem Workspace verbinden."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "KVM-microVM-Worker-Pools und lokalen NVMe-Snapshot-Speicher konfigurieren."
---

Jedes Ticket und jede persönliche Coding-Session läuft in einem isolierten **Substrate-Workspace** auf dedizierten Runtime-Worker-Nodes, kombiniert mit einem **geteilten, zustandslosen Developer-IDE-Deployment**.

<div class="arch-diagram" role="region" aria-label="Geteilte IDE und Substrate microVM Workspace">
  <div class="arch-grid-2">
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">Geteilte stateless Developer IDE</span>
        <span class="arch-layer-meta">Ein Deployment · 0 Per-User-Pods</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span class="arch-node-name">Browser-Theia-IDE &amp; Terminal</span></div>
        <div class="arch-node-sub">Verbindet sich per internem mTLS mit jedem autorisierten Workspace; App-Fehler blockieren niemals Code oder Git.</div>
      </div>
    </div>
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">Substrate microVM Sandbox</span>
        <span class="arch-layer-meta">Eigener Kernel · KVM + NVMe</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg><span class="arch-node-name">Kanonischer Source &amp; Services</span></div>
        <div class="arch-node-sub">Verwaltet /workspace, Dev-Services, Pure-Go-SSH (:2222) und ~1-3 s Warm-Suspend/Resume.</div>
      </div>
    </div>
  </div>
</div>

## Warum microVMs? Ehrlicher Runtime-Vergleich

Autonome Coding-Agenten führen beliebige Build-Skripte, Paketmanager und Test-Suites aus. Reguläre Kubernetes-Pods teilen sich den Host-Linux-Kernel, während Docker-in-Docker privilegierte Container verlangt. Kabiro nutzt ausschließlich gepinntes offizielles **Substrate v1.0.1** mit zwei Sandbox-Klassen:

| Runtime | Isolationsgrenze | Warm-Resume | Dateisystem- & Git-I/O | Ideal für |
| :--- | :--- | :--- | :--- | :--- |
| **`microvm`** *(Empfohlen)* | Eigener Linux-Kernel pro Sandbox (KVM Hardware-Virtualisierung) | **~1-3 s** via `userfaultfd` Demand-Paged Memory Restore | **3-5x schneller** über `virtio-fs` RootFS | Produktive Kubernetes-Cluster auf KVM- + NVMe-Nodes (z. B. AKS `Standard_D8ds_v5` / `D16ds_v5`). |
| **`gvisor`** *(Fallback)* | Userspace-Kernel (`runsc`) Syscall-Isolation | Sekunden (Memory- oder RootFS-Snapshot) | Gut für kleine/mittlere Repos; langsamer bei großen `node_modules` | Lokales Kind oder Cloud-VMs ohne `/dev/kvm`. |
| Regulärer K8s-Pod / DinD *(Nicht genutzt)* | Geteilter Host-Kernel oder privilegierter Host-Daemon | Kalter Container-Neustart | Schnell, aber hoher Blast Radius | Von Kabiro bewusst nicht unterstützt. |

## Schnelles Forking & dauerhaftes Suspend / Resume

Sobald ein Workspace Ihren Quellcode einmal aufgenommen hat, bleibt die Sandbox die maßgebliche Quelle für Ihre Arbeitsdateien:

- **Geteilte Projekt-Basis-Tags:** Projekte pflegen einen warmen Basis-Snapshot, sodass neue Ticket-Workspaces und Main-Previews in ~100 ms `app_ready` erreichen, statt jedes Mal Git neu zu klonen und Abhängigkeiten neu zu installieren.
- **Zero-Compute-Pause (Suspend):** Inaktive oder manuell pausierte Workspaces frieren dauerhaft auf Disk ein (`MEMORY`-Snapshot bevorzugt, damit laufende Dev-Server und PTYs nahtlos weiterlaufen; automatischer `ROOTFS`-Fallback startet Prozesse sauber neu und erhält alle Dateien).
- **Resume ohne Inferenz:** Dateien öffnen, Terminal-Befehle starten oder per SSH/MCP verbinden weckt pausierte Workspaces automatisch auf und löst **niemals** ungefragt einen KI-Coding-Lauf aus.

## Geteilte stateless Developer IDE

- Statt für jede Person einen schweren eigenen IDE-Pod im Cluster zu starten, liefert Kabiro die Browser-**Theia-IDE** aus einem **geteilten, zustandslosen Deployment**, das per internem mTLS mit dem geöffneten Workspace spricht.
- **App-Fehler blockieren niemals die Entwicklung:** Selbst wenn Ihre Anwendung nicht kompiliert oder beim Start abstürzt, bleiben Dateibaum, Git-Ansicht und Terminal voll bedienbar.

## Netzwerk- & Compute-Guardrails

- **Projektbezogene Egress-Allowlist:** Substrate erzwingt standardmäßig Default-Deny-Egress; Projektleitungen schalten exakt die benötigten Paket-Registries oder API-Hosts frei.
- **Automatisches OOM-Step-Up:** Überschreitet ein Build die Standard-Reservierung (`1500m` CPU / `3072 MiB` RAM), erkennt Kabiro den Out-of-Memory-Abbruch und hebt die Compute-Zuteilung sauber an.
- **Private Personal Workspaces & koordinierte Ticket-Writes:** Persönliche Workspaces gehören strikt der jeweiligen Person, während Ticket-Workspaces Schreibzugriffe zwischen Mensch und Agent sauber koordinieren, sodass sich Änderungen nie überschreiben.

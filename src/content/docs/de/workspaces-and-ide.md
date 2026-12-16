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

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolierter Kubernetes-Workspace mit geteilter Browser-Theia-IDE, Terminal und laufenden Services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser-Theia-IDE im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolierter Workspace: geteilte stateless Browser-Theia-IDE, integriertes Terminal, Live-Services und dauerhaftes Pausieren/Fortsetzen.</figcaption>
</figure>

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

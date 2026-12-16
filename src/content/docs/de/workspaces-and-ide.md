---
title: "Workspaces, Shared IDE & Yjs"
description: "Substrate-microVM-Workspaces (mit gVisor-Fallback), userfaultfd Warm-Resume, geteilte stateless Developer IDE, Egress-Allowlists und Yjs."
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
    title: "Helm-Chart & Substrate (microVM)"
    reason: "KVM-microVM-Worker-Pools und lokalen NVMe-Snapshot-Speicher konfigurieren."
---

Jedes Ticket und jede persönliche Entwicklungs-Session läuft in einem nativen **Substrate Actor** auf dedizierten Runtime-Worker-Nodes, angebunden an ein **geteiltes, zustandsloses Developer-IDE-Deployment**.

<figure>
  <img src="/screens/ide-light.jpg" alt="Kabiro isolierter Kubernetes-Workspace mit geteilter Browser-Theia-IDE, Terminal und laufenden Services" class="dark:hidden" loading="lazy" />
  <img src="/screens/ide-dark.jpg" alt="Kabiro Browser-Theia-IDE im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Isolierter Workspace: geteilte Browser-Theia-IDE, integriertes Terminal, Live-Services und dauerhaftes Pausieren/Fortsetzen in einem Substrate Actor.</figcaption>
</figure>

## microVM (Empfohlen) vs. gVisor Runtime

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate Runtime-Klasse">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Empfehlung Produktion)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Kind / Non-KVM)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="microvm">
    <p>Vanilla-<code>ateworker-microvm</code> auf KVM-fähigen Linux-Nodes mit lokalem NVMe unter <code>/var/lib/ate/snapshots</code> (z. B. Azure AKS <code>Standard_D8ds_v5</code> / <code>D16ds_v5</code>):</p>
    <ul>
      <li><strong><code>userfaultfd</code> Demand-Paged Memory Restore:</strong> ~1-3 s Warm-Resume selbst bei Multi-GB-Monorepos.</li>
      <li><strong><code>virtio-fs</code> RootFS:</strong> 3-5x schnellere Paketinstallationen und Git-I/O gegenüber Userspace-Dateisystemen.</li>
      <li><strong>Hardware-Virtualisierungsgrenze:</strong> Eigener Kernel pro Sandbox, kein eigener Worker-Image-Build nötig.</li>
    </ul>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="gvisor" hidden>
    <p>Vanilla-<code>ateworker-gvisor</code> für Umgebungen ohne <code>/dev/kvm</code> (z. B. lokales Kind oder verschachtelte VMs). Nutzt exakt denselben Kabiro-Connector, SPIFFE-mTLS und denselben Snapshot-Vertrag.</p>
  </div>
</div>

## Schnelles Projekt-Forking & dauerhaftes Suspend / Resume

Nach der ersten Source-Aufnahme bleibt der native Actor der maßgebliche Besitzer aller Workspace-Dateien:

- **Geteilter Projekt-Atespace & `SourceTag`-Forking:** Projekte teilen sich einen content-adressierten Atespace (`proj-<id>`) und Basis-Tags (`CreateTag` / `SourceTag`), sodass neue Ticket-Workspaces und Warm Main Previews blitzschnell (~100 ms `app_ready`) starten statt neu zu klonen und Abhängigkeiten zu installieren.
- **Pause (Durable Suspend):** Ruft `SuspendActor` auf (`DURABILITY_MODE_ASYNCHRONOUS` für schnelles Pausieren und automatisches Idle-Preempt, `DURABILITY_MODE_SYNCHRONOUS` beim Veröffentlichen eines geteilten Projekt-Basis-Tags) mit bevorzugter `MEMORY`-Treue und sauberem `ROOTFS`-Fallback.
- **Resume ohne Inferenz:** Stellt den ursprünglichen Actor wieder her, ohne Dateien zu kopieren oder KI-Inferenz auszulösen. Datei-Zugriffe, Befehle oder SSH/MCP wecken pausierte Workspaces automatisch.

## Geteilte stateless Developer IDE

- Die Browser-**Theia-IDE** läuft als **geteiltes, zustandsloses Kubernetes-Deployment** statt einzelner Per-User-Pods und spart so erheblich RAM und Startzeit im Cluster.
- **App-Zustand blockiert niemals Quellcode:** Selbst wenn die Anwendung nicht kompiliert oder beim Start abstürzt, bleiben IDE, Dateibaum, Git-Ansicht und Terminal uneingeschränkt nutzbar.

## Isolation, Egress-Allowlist & Selbstheilung

- **Projektbezogene Egress-Allowlist:** Beschränkt ausgehende Ziele pro Projekt bei aktivem Default-Deny-Egress durch Substrate.
- **OOM Auto-Step-Up:** Erkennt Out-of-Memory-Abbrüche automatisch und hebt die Actor-Ressourcen sauber an.
- **Yjs-Kollaboration & Schreibhoheit:** Persönliche Workspaces sind standardmäßig privat und lassen sich gezielt für Yjs-Echtzeit-Kollaboration freigeben. Ticket-Workspaces sichern eindeutige Schreibhoheit zwischen Mensch und Agent (`workspace({ action: "takeOver" })` / `workspace({ action: "release" })`).

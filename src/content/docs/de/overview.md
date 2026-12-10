---
title: "Überblick & Architektur"
description: "Systemarchitektur, Software-Factory-Grenze, warum Substrate als separater Cluster-Operator läuft und die 6 Kabiro-Apps."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/llms.txt für den vollständigen Kabiro-Doku-Index und hilf mir danach beim Evaluieren, Deployen oder Verbinden mit Kabiro."
---

Kabiro ist eine selbst gehostete, **anforderungsgetriebene Open-Source Software Factory** (Apache-2.0, null Telemetrie) für Kubernetes (`linux/arm64` und `linux/amd64`). Teams planen Anforderungen, delegieren die Umsetzung an Coding-Agenten in isolierten Sandboxes, prüfen exakte Git-Commits, bauen eigene KI-Agenten und deployen sicher in ihre eigene Cloud.

<figure>
  <img src="/diagrams/kabiro-architecture-de.svg" alt="Kabiro Systemarchitektur: Team und lokale IDEs, Kabiro Helm Chart, separater Substrate gVisor Runtime-Pool und eigene Produktions-Cloud" loading="eager" />
  <figcaption>Kabiro bündelt Control Plane, Traefik v3 Edge, PostgreSQL, Forgejo, OpenBao, Garage S3, Offline-Diktat und Pulumi Runner in einem Helm-Chart, während Substrate v1.0.1 separat auf dedizierten gVisor-Worker-Nodes läuft.</figcaption>
</figure>

## Warum Substrate als separater Cluster-Operator läuft

Substrate (`ate-system`) ist bewusst **nicht** im Kabiro-Helm-Chart gebündelt, aus demselben Grund wie `cert-manager` oder `kata-containers` einmalig auf Cluster-Ebene installiert werden:

1. **Null Cluster-RBAC für Kabiro:** Substrate verwaltet clusterweite CRDs, Node-Taints und gVisor-(`runsc`)-Runtimes. Durch diese Trennung läuft Kabiros eigenes Helm-Chart **strikt namespace-gescopet mit null Cluster-RBAC, null CRDs und Non-Root/Read-Only-Containern**.
2. **Unabhängige Lifecycles:** Plattform-Teams installieren und aktualisieren Substrate einmal pro Cluster auf dedizierten Worker-Nodes, während Kabiro-Releases unabhängig ohne Eingriff in Worker-Pools upgegradet werden.

## Die Software-Factory-Grenze

Kabiro zieht eine strikte Linie zwischen **Softwareentwicklung** und **Produktivbetrieb**:

- **Kabiro verantwortet:** Planung, Spezifikationen, Wiki, isolierte Coding-Workspaces, autonome Agenten, Verifikation am exakten Commit, unabhängiges QA-Review, Agents Studio, unveränderliche Release-Artefakte und prüfbare IaC-Deployment-Pläne.
- **Kabiro verantwortet niemals:** produktiven Kunden-Traffic, 24/7-Produktiv-SLAs, kundeneigene Produktiv-Domains oder hochvolumige APM-Log-Lakes.

> Wird Kabiro gestoppt, aktualisiert oder neu gestartet, laufen alle deployten Produktiv-Anwendungen und KI-Agenten ungestört in Ihrer eigenen Cloud oder Ihrem Cluster weiter.

## Komponenten auf einen Blick

| Komponente | Aufgabe |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Web-UI (Solid 2 + TanStack Start), authentifizierte Server-Functions, PostgreSQL `LISTEN/NOTIFY` Live-Sync, Orchestrator, Agents Studio und System Studio. |
| **Traefik v3 Edge** | Namespace-gescopeter Reverse-Proxy (null Cluster-RBAC) für HTTPS, automatisches Let's Encrypt DNS-01 Wildcard-TLS und natives TCP-SSH auf Port `2222`. |
| **PostgreSQL + Forgejo** | Transaktionale Datenbank (`packages/db`) und interne Git-Autorität mit optionalen externen Mirrors. Externes verwaltetes PostgreSQL wird unterstützt. |
| **OpenBao + Garage S3** | Nach Zweck getrennter verschlüsselter Secret-Tresor (Write-Only nach Speichern) und Object-Store für Anhänge, Artefakte und verschlüsselten Pulumi-State. Externes S3 wird unterstützt. |
| **Substrate & Runtime Connector** | Isolierte gVisor-/microVM-*Actors* mit dauerhaftem `MEMORY`- / `ROOTFS`-Pause & Resume plus schlanker Go-Connector für Dateien, Terminals, Yjs und Pure-Go-SSH über SPIFFE-mTLS. |

## Die sechs Top-Level-Apps im Dock

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro Projekt-Board mit Epics, Tickets und Orchestrator" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro Projekt-Board im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Kabiro Projekt-Board: Epics, Tickets, Anforderungs-Freigaben und der Orchestrator-Assistent auf einer Oberfläche.</figcaption>
</figure>

1. **Home:** Kanban-Board, Epics, Tickets, Anforderungs-Freigabe und Orchestrator-Assistent.
2. **Agents:** Natives Mastra Agents Studio mit Prompt-Historie, Evals, Live-Test-Chat und horizontalem Workflow-Canvas.
3. **System:** Einheitlicher 2D-Architektur-Canvas, Releases, OTLP-Signale/Incidents und Direct Cloud Connect Deploy-Targets.
4. **Wiki:** Mitwachsende Projekt-Dokumentation und gegliederte Skills.
5. **IDE:** Browser-Theia-IDE, integriertes Terminal, Remote-Desktop VNC und Yjs-Kollaboration.
6. **Preview:** Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit angehefteten Multi-User-App-QA-Kommentaren.

---
title: "Überblick & Architektur"
description: "Wie Kabiro Planung, isolierte KI-Ausführung, Verifikation und produktive Infrastruktur-Grenzen sauber voneinander trennt."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
---

Kabiro ist eine selbst gehostete, **anforderungsgetriebene Open-Source Software Factory** unter Apache-2.0-Lizenz mit null Telemetrie. Sie läuft auf Kubernetes (`linux/arm64` und `linux/amd64`) und nutzt **gepinntes offizielles Substrate** (gVisor + native ActorTemplates) als einzige Laufzeitumgebung.

## Die Software-Factory-Grenze

Kabiro zieht eine harte Grenze zwischen **Softwareentwicklung** und **Produktiv-Hosting**:

- **Kabiro verantwortet:** Planung, Spezifikationen, Wiki, isolierte Workspaces, autonome Coding-Agenten, Verifikation am exakten Commit, unabhängiges QA-Review, Agents Studio, Release-Artefakte und IaC-Deployment-Pläne.
- **Kabiro verantwortet niemals:** produktiven Kunden-Traffic, 24/7-Produktiv-SLAs, kundeneigene Produktiv-Domains oder hochvolumige APM-Log-Lakes.

> Wird Kabiro gestoppt, aktualisiert oder neu gestartet, laufen alle deployten Produktiv-Anwendungen und KI-Agenten ungestört in Ihrer eigenen Cloud oder Ihrem Cluster weiter.

## Zentrale System-Komponenten

Standardmäßig installiert sich Kabiro als eigenständige Helm-Appliance mit optionalen Overrides für verwaltetes PostgreSQL und S3:

| Komponente | Aufgabe |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Solid 2 + TanStack Start Web-UI, authentifizierte Server-Functions, PostgreSQL `LISTEN/NOTIFY` SSE-Sync, Orchestrator, Agents Studio und System Studio. |
| **Substrate Runtime** | Dedizierter gVisor-Worker-Pool für native Project-Actor-Container mit dauerhaftem `MEMORY`- / `ROOTFS`-Suspend & Resume. |
| **Traefik v3 Edge** | Namespace-gescopeter Edge-Proxy ohne Cluster-RBAC oder CRDs, automatisches Let's Encrypt DNS-01 TLS und TCP-SSH-Passthrough auf Port `2222`. |
| **PostgreSQL + Forgejo** | Transaktionaler Planungs- und Release-Zustand (`packages/db`) kombiniert mit internem Git-Hosting und optionalen Repository-Mirrors. |
| **OpenBao + Garage S3** | Nach Zweck getrennte verschlüsselte Secrets und Content-adressierter Object-Store (Artefakte, Anhänge, verschlüsselter Pulumi-State). |
| **Runtime Connector** | Go-Service im Actor für Dateizugriffe, Yjs-Sync, eingebetteten Pure-Go-SSH-Server (ohne `sshd`) und SPIFFE-mTLS-Kommunikation. |

## Die sechs Top-Level-Apps im Dock

In jedem Kabiro-Projekt vereint das schwebende Top-Dock alle Arbeitsbereiche:

1. **Home:** Kanban-Board, Epics, Tickets, Anforderungs-Freigabe und der Orchestrator-Assistent.
2. **Agents:** Natives Mastra Agents Studio mit Prompt-Historie, Evals, Live-Chat und horizontalem Workflow-Canvas.
3. **System:** Einheitlicher 2D-Topologie-Canvas, Releases, OTLP-Signale/Incidents und Direct Cloud Connect Deploy-Targets.
4. **Wiki:** Mitwachsende Projekt-Dokumentation und versionierte Skills.
5. **IDE:** Browser-Theia-IDE, Terminal und Yjs-Echtzeit-Kollaboration in isolierten Substrate-Workspaces.
6. **Preview:** Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit angehefteten Multi-User-App-QA-Kommentaren.

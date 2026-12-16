---
title: "Überblick & Architektur"
description: "Systemarchitektur, Software-Factory- und GitOps-Grenze, warum Substrate separat mit microVMs läuft und die 6 Kabiro-Apps."
section: "start"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/llms.txt für den vollständigen Kabiro-Doku-Index und hilf mir danach beim Evaluieren, Deployen oder Verbinden mit Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Schnellstart (Lokal & Cluster)"
    reason: "In wenigen Minuten zu einem laufenden Cluster und geprüftem /health/ready."
  - slug: "import-repo"
    title: "Bestands-Repo übernehmen"
    reason: "Mit 3 deklarativen Dateien starten, ohne Anwendungscode anzufassen."
---

Kabiro ist eine selbst gehostete, **anforderungsgetriebene Open-Source Software Factory** (Apache-2.0, null Telemetrie) für Kubernetes (`linux/arm64` und `linux/amd64`). Teams planen Anforderungen, delegieren Umsetzung an Coding-Agenten in isolierten microVM-Sandboxes, prüfen exakte Git-Commits, testen framework-unabhängige KI-Agenten und übergeben saubere GitOps-Pull-Requests an ihre eigene Produktions-Cloud.

<figure>
  <img src="/diagrams/kabiro-architecture-de.svg" alt="Kabiro Systemarchitektur: Team und lokale IDEs, namespace-gescopetes Kabiro Helm Chart, separater Substrate v1.0.1 microVM-Pool und Kunden-GitOps/Produktion" loading="eager" />
  <figcaption>Kabiro bündelt Control Plane, Traefik v3 Edge, geteilte stateless IDE, PostgreSQL 19, Forgejo, OpenBao, Garage S3 und Offline-Diktat in einem Helm-Chart. Substrate v1.0.1 läuft separat auf dedizierten microVM- (oder Fallback-gVisor-)Worker-Nodes.</figcaption>
</figure>

## Die Software-Factory- & GitOps-Grenze

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">HARTE ARCHITEKTURGRENZE</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals Produktions-Cloud-Credentials, hostet keinen Cloud-Deploy-OIDC-Issuer und betreibt niemals produktiven Kunden-Traffic.</p>
</div>

- **Kabiro verantwortet:** Planung, Anforderungs-Freigabe, Wiki, isolierte Substrate-Workspaces, autonome Coding-Agenten, Verifikation am exakten Commit, Focus Review Video QA, framework-unabhängiges Agents Studio, unveränderliche Release-Artefakte und GitOps-IaC/CI-Übergabe-PRs.
- **Ihre Cloud & Ihr CI verantworten:** Produktiv-Applies (Terraform, OpenTofu, ArgoCD, Flux, GitHub Actions, GitLab CI), Produktiv-Secrets, eigene Domains und 24/7-SLAs.

Wird Kabiro gestoppt, aktualisiert oder neu gestartet, laufen alle deployten Produktiv-Anwendungen und KI-Agenten ungestört in Ihrer eigenen Cloud weiter.

## Warum Substrate als separater Cluster-Operator läuft

Substrate (`ate-system`) wird bewusst außerhalb des Kabiro-Helm-Charts installiert, aus demselben Grund wie `cert-manager` oder `kata-containers` auf Cluster-Ebene leben:

1. **Null Cluster-RBAC für Kabiro:** Substrate verwaltet clusterweite CRDs, Node-Taints und KVM-`microvm`- (oder `gvisor`-)Worker-Pools. Durch diese Trennung läuft Kabiros Helm-Chart **strikt namespace-gescopet mit null Cluster-RBAC, null CRDs und Non-Root/Read-Only-Containern**.
2. **Unabhängige Lifecycles:** Plattform-Teams installieren und aktualisieren Substrate einmal pro Cluster auf dedizierten Runtime-Nodes, während Kabiro-Releases unabhängig aktualisiert werden, ohne laufende Worker-Pools anzufassen.

## Kernkomponenten auf einen Blick

| Komponente | Aufgabe |
| :--- | :--- |
| **Kabiro Control Plane** (`apps/kabiro`) | Solid 2 + TanStack Start Web-App, authentifizierte Server-Functions, SSE-Live-Sync, Orchestrator, framework-unabhängiges Agents Studio und GitOps System Studio. |
| **Traefik v3 Edge** | Namespace-gescopeter Reverse-Proxy (null Cluster-RBAC) für HTTPS (`443`), automatisches Let's Encrypt DNS-01 Wildcard-TLS und natives TCP-SSH auf Port `2222`. |
| **Shared Stateless IDE** | Geteiltes, zustandsloses Browser-Theia-IDE-Deployment (niemals Per-User-K8s-Pods). Build-Fehler blockieren niemals Code-Einsicht oder Terminal. |
| **PostgreSQL 19 + Forgejo** | Schlankes, triggerfreies Drizzle- + PostgreSQL-19-Schema (`packages/db`) und interne Git-Autorität mit optionalen externen Mirrors. Externes verwaltetes PostgreSQL wird unterstützt. |
| **OpenBao + Garage S3 + Voice** | Nach Zweck getrennter Write-Only-Secret-Tresor, S3-Object-Store für Anhänge und unveränderliche Releases (externes S3 unterstützt) sowie cluster-lokales Offline-Diktat. |
| **Substrate v1.0.1 & Connectors** | Isolierte `microvm`- (empfohlen auf KVM + NVMe) oder `gvisor`-*Actors* mit dauerhaftem `MEMORY`/`ROOTFS`-Suspend & Resume plus schlanke Go-Connectors über SPIFFE-mTLS. |

## Die sechs Top-Level-Apps im Dock

1. **Home:** Kanban-Board, Epics, Tickets, manuelle Anforderungs-Freigabe und Orchestrator-Assistent.
2. **Agents:** Framework-unabhängige, repo-first Agents-Studio-Workbench (`.kabiro/agents.json`) mit Live-Chat, Eval-Suites, Suggestion-PRs und OTel-Trace-Replay.
3. **System:** Beobachtete 2D-Topologie (Repo-Services, Datenbanken, Agenten, MCPs, OTLP-Signale), unveränderliche Releases und GitOps-IaC/CI-Übergabe.
4. **Wiki:** Mitwachsende Projekt-Dokumentation, gegliederte Skills und OpenCode Learning Repo-Audits.
5. **IDE:** Geteilte stateless Browser-Theia-IDE, integriertes Terminal und Yjs-Echtzeit-Kollaboration.
6. **Preview:** Live-Vorschau (`*.runtime.<domain>`) mit Focus Review Video und blockierenden Multi-User-App-QA-Threads.

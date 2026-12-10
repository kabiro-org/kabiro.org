---
title: "Überblick & Architektur"
description: "Mentales Modell, verständliches Glossar, Software-Factory-Grenze und die 6 Top-Level-Apps von Kabiro."
section: "getting-started"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
---

Kabiro ist eine selbst gehostete, **anforderungsgetriebene Open-Source Software Factory** (Apache-2.0, null Telemetrie) für Kubernetes (`linux/arm64` und `linux/amd64`). Teams planen Anforderungen, delegieren die Umsetzung an Coding-Agenten in isolierten Sandboxes, prüfen exakte Git-Commits, bauen eigene KI-Agenten und deployen sicher in ihre eigene Cloud.

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro Projekt-Board mit Epics, Tickets und Orchestrator" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro Projekt-Board im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Kabiro Projekt-Board: Epics, Tickets, Anforderungs-Freigaben und der Orchestrator-Assistent auf einer Oberfläche.</figcaption>
</figure>

## Systemarchitektur auf einen Blick

<figure>
  <img src="/diagrams/kabiro-architecture-de.svg" alt="Kabiro Systemarchitektur: Team und lokale IDEs, Kabiro Helm Chart, separater Substrate gVisor Runtime-Pool und eigene Produktions-Cloud" loading="lazy" />
  <figcaption>Was im Kabiro-Helm-Chart gebündelt ist (Control Plane, Traefik Edge, PostgreSQL, Forgejo, OpenBao, Garage S3, Offline-Diktat, Pulumi Runner) versus dem separaten Substrate-gVisor-Pool und Ihrer unabhängigen Produktions-Cloud.</figcaption>
</figure>

## Die Software-Factory-Grenze

Kabiro zieht eine strikte architektonische Trennlinie zwischen **Softwareentwicklung** und **Produktivbetrieb**:

- **Kabiro verantwortet:** Planung, Spezifikationen, Wiki, isolierte Coding-Workspaces, autonome Agenten, Verifikation am exakten Commit, unabhängiges QA-Review, Agents Studio, unveränderliche Release-Artefakte und prüfbare IaC-Deployment-Pläne.
- **Kabiro verantwortet niemals:** produktiven Kunden-Traffic, 24/7-Produktiv-SLAs, kundeneigene Produktiv-Domains oder hochvolumige APM-Log-Lakes.

> Wird Kabiro gestoppt, aktualisiert oder neu gestartet, laufen alle deployten Produktiv-Anwendungen und KI-Agenten ungestört in Ihrer eigenen Cloud oder Ihrem Cluster weiter.

## Komponenten-Glossar in Klartext

Alle Bausteine werden gemeinsam über ein einziges Helm-Chart installiert (mit optionalen Overrides für verwaltetes PostgreSQL und S3):

| Komponente | Verständliche Aufgabe |
| :--- | :--- |
| **Kabiro App** (`apps/kabiro`) | Web-UI (Solid 2 + TanStack Start), authentifizierte Server-Functions, PostgreSQL `LISTEN/NOTIFY` Live-Sync, Orchestrator, Agents Studio und System Studio. |
| **Substrate & Actors** | Gepinnte offizielle Runtime (`v1.0.1`) auf dedizierten **gVisor**- (oder Cloud-Hypervisor-)Nodes. Jeder Workspace ist ein isolierter *Actor*-Container mit dauerhaftem `MEMORY`- / `ROOTFS`-Suspend & Resume ohne nested Docker. |
| **Traefik v3 Edge** | Namespace-gescopeter Reverse-Proxy (ohne Cluster-RBAC, ohne CRDs) für HTTPS, automatisches Let's Encrypt DNS-01 Wildcard-TLS und natives TCP-SSH auf Port `2222`. |
| **Forgejo + PostgreSQL** | Interne Git-Repository-Autorität (optional mit externen Mirrors) und transaktionale Datenbank (`packages/db`). |
| **OpenBao + Garage S3** | Nach Zweck getrennter verschlüsselter Secret-Tresor (Write-Only nach Speichern) und Content-adressierter Object-Store (Anhänge, Release-Artefakte, verschlüsselter Pulumi-State). |
| **Runtime Connector** | Schlanker Go-Prozess in jedem Actor für Dateizugriffe, Terminals, Live-App-Previews, Yjs-Buffer und eingebettetes Pure-Go-SSH (ohne `sshd`) über SPIFFE-mTLS. |

## Die sechs Top-Level-Apps im Dock

Jedes Kabiro-Projekt bietet sechs Apps im schwebenden Top-Dock:

1. **Home:** Kanban-Board, Epics, Tickets, Anforderungs-Freigabe und Orchestrator-Assistent.
2. **Agents:** Natives Mastra Agents Studio mit Prompt-Historie, Evals, Live-Test-Chat und horizontalem Workflow-Canvas.
3. **System:** Einheitlicher 2D-Architektur-Canvas, Releases, OTLP-Signale/Incidents und Direct Cloud Connect Deploy-Targets.
4. **Wiki:** Mitwachsende Projekt-Dokumentation und gegliederte Skills.
5. **IDE:** Browser-Theia-IDE, integriertes Terminal, Remote-Desktop VNC und Yjs-Kollaboration.
6. **Preview:** Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit angehefteten Multi-User-App-QA-Kommentaren.

## Für KI-Coding-Agenten

Richten Sie OpenCode, Claude Code, Codex oder Cursor direkt auf unsere maschinenlesbaren Endpunkte:

- Kompakter Index: `https://kabiro.org/de/llms.txt` (Englisch: `https://kabiro.org/llms.txt`)
- Gesamte Doku in einer Datei: `https://kabiro.org/de/llms-full.txt`
- Jede Einzelseite als reines Markdown: `.md` anhängen (z. B. `https://kabiro.org/de/docs/factory-mcp.md`)

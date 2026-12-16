---
title: "Überblick & Architektur"
description: "Wie Kabiro freigegebene Spezifikationen in isolierten Substrate-microVMs zu verifiziertem Code und GitOps-Releases macht."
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
    reason: "Die 3 Zod-validierten Dateien ergänzen, ohne Anwendungscode anzufassen."
---

Kabiro ist eine selbst gehostete, **anforderungsgetriebene Open-Source Software Factory** (Apache-2.0, null Telemetrie) für Kubernetes (`linux/arm64` und `linux/amd64`). Teams erstellen und genehmigen Spezifikationen, delegieren die Umsetzung in isolierte microVM-Sandboxes, prüfen exakte Git-Commits, testen framework-unabhängige KI-Agenten und übergeben saubere GitOps-Pull-Requests an ihre eigene Produktions-Cloud.

## Wählen Sie Ihren Einstieg

<div class="docs-goal-grid">
  <a href="/de/docs/quickstart/" class="docs-goal-card">
    <span class="docs-goal-kicker">DEPLOYEN</span>
    <span class="docs-goal-title">Auf Kubernetes starten</span>
    <span class="docs-goal-desc">Mit mise lokal starten oder das Helm-Chart mit Substrate-microVMs deployen.</span>
  </a>
  <a href="/de/docs/import-repo/" class="docs-goal-card">
    <span class="docs-goal-kicker">ÜBERNEHMEN</span>
    <span class="docs-goal-title">Bestands-Repo einbinden</span>
    <span class="docs-goal-desc">actor-template.json, system.json und kabiro-verification.yml in 5 Minuten anlegen.</span>
  </a>
  <a href="/de/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-goal-kicker">VERBINDEN</span>
    <span class="docs-goal-title">Lokale IDE &amp; Agenten</span>
    <span class="docs-goal-desc">OpenCode, Claude Code, Cursor oder VS Code per 10-Tool-MCP und SSH :2222 anbinden.</span>
  </a>
</div>

## Wie eine Änderung End-to-End durchläuft

Jede Änderung folgt einem klaren Ablauf von der Idee bis zum unveränderlichen Release:

1. **Planen & Freigeben (`Home`):** Fachbereich und Entwicklung pflegen Tickets manuell (null ungefragte KI-Läufe) oder schärfen Akzeptanzkriterien im optionalen KI-Interview. Ein Klick auf **Implement** pinnt exakt diese Spezifikations-Revision.
2. **Isoliert umsetzen (`Workspaces` & `IDE`):** Substrate startet oder forkt blitzschnell einen Projekt-microVM-Actor (`SourceTag`). Coding-Agenten implementieren die Spec, während Entwickler Quellcode und Terminal in der geteilten stateless Browser-IDE oder per nativem SSH `:2222` nutzen.
3. **Exakten Commit verifizieren (`Verification` & `Focus Review`):** Forgejo führt `.forgejo/workflows/kabiro-verification.yml` auf dem exakten Pull-Request-SHA aus, gefolgt vom Read-Only Auto-Reviewer (0 Shell, 0 Secrets) und einem automatischen **Focus Review Video** neben der Live-Preview (`*.runtime.<domain>`).
4. **KI-Agenten testen (`Agents`):** Enthält das Repository eigene KI-Agenten, testen und bewerten Sie diese direkt aus `.kabiro/agents.json` über HTTP/SSE-, Voice-WS- oder CLI-Adapter mit nicht-destruktiver `evals.json`.
5. **Per GitOps übergeben (`System`):** Veröffentlichen Sie ein unveränderliches Release-Artefakt und übergeben Sie Produktiv-IaC/CI-Änderungen als prüfbare Pull-Requests an Ihr eigenes ArgoCD, Flux, Terraform oder CI.

## Systemarchitektur

<figure>
  <img src="/diagrams/kabiro-architecture-de.svg" alt="Kabiro 4-Zonen-Systemarchitektur: Team und lokale Tools, namespace-gescopetes Kabiro Helm Chart, separater Substrate v1.0.1 microVM-Operator und Kunden-GitOps-Cloud" loading="eager" />
  <figcaption>Kabiro bündelt Control Plane, Traefik v3 Edge, geteilte stateless IDE, PostgreSQL 19, Forgejo, OpenBao, Garage S3 und Offline-Diktat in einem namespace-gescopeten Chart. Substrate v1.0.1 läuft separat auf dedizierten microVM- (oder Fallback-gVisor-)Worker-Nodes.</figcaption>
</figure>

## Zwei harte Architekturgrenzen

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">1. SOFTWARE-FACTORY- &amp; GITOPS-GRENZE</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals Produktions-Cloud-Credentials, hostet keinen Cloud-Deploy-OIDC-Issuer und betreibt niemals produktiven Kunden-Traffic. Stopp oder Upgrade von Kabiro unterbricht niemals Ihre laufenden Produktiv-Apps oder KI-Agenten.</p>
</div>

<div class="docs-callout">
  <div class="docs-callout-title">2. WARUM SUBSTRATE ALS SEPARATER OPERATOR LÄUFT</div>
  <p>Substrate (<code>ate-system</code>) verwaltet clusterweite CRDs, Node-Taints und KVM-<code>microvm</code>-Worker-Pools, genauso wie <code>cert-manager</code> oder <code>kata-containers</code>. Durch diese Trennung läuft Kabiros Helm-Chart strikt namespace-gescopet mit <strong>null Cluster-RBAC und null CRDs</strong>.</p>
</div>

## Die sechs Top-Level-Apps im Dock

| App | Aufgabe im Team |
| :--- | :--- |
| `Home` | Kanban-Board, Epics, Tickets, manuelle Spec-Freigabe und kontextbezogener Orchestrator-Assistent. |
| `Agents` | Framework-unabhängiges, repo-first Agents Studio (`.kabiro/agents.json`) mit Live-Chat, Evals, Suggestion-PRs und OTel-Replay. |
| `System` | Beobachtete 2D-Topologie (Repo-Services, Datenbanken, Agenten, MCPs, OTLP-Signale), Releases und GitOps-IaC/CI-Übergabe. |
| `Wiki` | Mitwachsende Projekt-Dokumentation, gegliederte Skills und OpenCode Learning Repo-Audits. |
| `IDE` | Geteilte stateless Browser-Theia-IDE und integriertes Terminal direkt auf dem aktiven Substrate-Actor. |
| `Preview` | Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit Focus Review Video und blockierenden App-QA-Threads. |

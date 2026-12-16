---
title: "Überblick & Mentales Modell"
description: "Welches Problem Kabiro löst, wie eine Änderung in fünf Schritten durchläuft, Systemarchitektur und klare Betriebsgrenzen."
section: "start"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/llms.txt für den vollständigen Kabiro-Doku-Index und hilf mir danach beim Evaluieren, Deployen oder Verbinden mit Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Installation & erstes Ticket (0 -> 1)"
    reason: "Substrate + Kabiro auf Kubernetes installieren und das erste Ticket durchlaufen."
  - slug: "import-repo"
    title: "Walkthrough: Bestands-Repo übernehmen"
    reason: "Node- oder Python-Repo containerisieren, 3 Dateien anlegen und zu GitHub/GitLab spiegeln."
---

Lokale Coding-Agenten sind für eine einzelne Person schnell, brechen aber im Team-Maßstab auseinander: Spezifikationen verstreuen sich in Chats, Secrets liegen auf Laptops und Reviewer haben vor dem Merge keinen schnellen visuellen Nachweis. **Kabiro** ist eine selbst gehostete, Apache-2.0 **Software Factory** für Kubernetes (`arm64` und `amd64`, null Telemetrie), die freigegebene Spezifikationen in isolierte Sandbox-Läufe, exakte Commit-Verifikation und saubere GitOps-Pull-Requests übersetzt.

## Wählen Sie Ihren Einstieg

<div class="docs-goal-grid">
  <a href="/de/docs/quickstart/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
    <span class="docs-goal-kicker">Deployen</span>
    <span class="docs-goal-title">Erste Cluster-Installation</span>
    <span class="docs-goal-desc">Substrate einrichten, Kabiro per Helm installieren, einloggen und das erste Ticket starten.</span>
  </a>
  <a href="/de/docs/import-repo/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg></span>
    <span class="docs-goal-kicker">Walkthrough</span>
    <span class="docs-goal-title">Bestands-Repo übernehmen</span>
    <span class="docs-goal-desc">Pre-baked work-Image bauen, 3 Dateien ergänzen und zu GitHub oder GitLab spiegeln.</span>
  </a>
  <a href="/de/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg></span>
    <span class="docs-goal-kicker">Lokale Tools</span>
    <span class="docs-goal-title">Lokale IDE &amp; Agenten</span>
    <span class="docs-goal-desc">OpenCode, Claude Code, Cursor oder VS Code über 10-Tool-MCP und SSH :2222 verbinden.</span>
  </a>
</div>

## Fünf Kernbegriffe

Jede Aufgabe durchläuft fünf klare Schritte von der Idee bis zum Release:

<div class="docs-flow-grid">
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
      <span class="docs-flow-num">01</span>
    </div>
    <div class="docs-flow-title">Projekt</div>
    <div class="docs-flow-desc">Repo im internen Forgejo mit optionalen Push-Mirrors zu GitHub/GitLab.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
      <span class="docs-flow-num">02</span>
    </div>
    <div class="docs-flow-title">Gepinnte Spec</div>
    <div class="docs-flow-desc">Manuelle Anforderungen + optionales KI-Interview, fixiert vor dem Start.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>
      <span class="docs-flow-num">03</span>
    </div>
    <div class="docs-flow-title">Workspace</div>
    <div class="docs-flow-desc">Isolierte microVM-Sandbox mit Pause/Resume und geteilter Browser-IDE.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
      <span class="docs-flow-num">04</span>
    </div>
    <div class="docs-flow-title">Verifikation</div>
    <div class="docs-flow-desc">Exakt-SHA-CI, blinder Read-Only-Reviewer, Focus Video &amp; Live-Preview.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
      <span class="docs-flow-num">05</span>
    </div>
    <div class="docs-flow-title">GitOps-Release</div>
    <div class="docs-flow-desc">Unveränderliches Artefakt für Ihr eigenes ArgoCD, Flux oder CI/CD.</div>
  </div>
</div>

## Systemarchitektur

<div class="arch-diagram" role="region" aria-label="Kabiro Systemarchitektur">
  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">1. Team &amp; Lokale Tools</span>
      <span class="arch-layer-meta">Lokale Konten oder optionales OIDC &amp; SCIM</span>
    </div>
    <div class="arch-grid-3">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span class="arch-node-name">Kabiro Web-Desktop</span></div>
        <div class="arch-node-sub">6 integrierte Apps, null lokale Repos</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg><span class="arch-node-name">Lokale Coding-Agenten</span></div>
        <div class="arch-node-sub">10-Tool Factory MCP per OAuth PKCE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span class="arch-node-name">Lokale IDE Remote-SSH</span></div>
        <div class="arch-node-sub">VS Code, Cursor oder Zed auf TCP :2222</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ HTTPS :443 · TCP SSH :2222</span>
  </div>

  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">2. Kabiro Helm Chart</span>
      <span class="arch-layer-meta">Strikt namespace-gescopet · 0 Cluster-RBAC · 0 CRDs</span>
    </div>
    <div class="arch-grid-4">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span class="arch-node-name">Traefik v3 Edge</span></div>
        <div class="arch-node-sub">Ein LoadBalancer, ACME DNS-01 TLS, SSH</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg><span class="arch-node-name">Control Plane &amp; IDE</span></div>
        <div class="arch-node-sub">Solid 2 + TanStack, Shared Stateless IDE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg><span class="arch-node-name">PostgreSQL 19 &amp; Forgejo</span></div>
        <div class="arch-node-sub">0 PG-Trigger, internes Git + Push-Mirrors</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span class="arch-node-name">OpenBao, S3 &amp; Voice</span></div>
        <div class="arch-node-sub">Write-Only Secrets, Releases, Offline-STT</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ SPIFFE mTLS (Workspaces)</span>
    <span class="arch-connector-pill">↕ GitOps PR &amp; OTLP (Ihre Cloud)</span>
  </div>

  <div class="arch-grid-2">
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">3. Substrate v1.0.1 Pool</span>
        <span class="arch-layer-meta">Separater Cluster-Operator</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg><span class="arch-node-name">microVM empfohlen (Fallback: gVisor)</span></div>
        <div class="arch-node-sub">KVM + NVMe Warm-Resume (~1-3 s), virtio-fs, Projekt-Egress-Allowlist, blinder Read-Only-Reviewer</div>
      </div>
    </div>
    <div class="arch-layer" data-boundary="dashed">
      <div class="arch-layer-head">
        <span class="arch-layer-title">4. Ihr CI &amp; Produktions-Cloud</span>
        <span class="arch-layer-meta">0 Prod-Credentials in Kabiro</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span class="arch-node-name">GitOps &amp; Produktiv-Apps</span></div>
        <div class="arch-node-sub">ArgoCD, Flux, Terraform, GitHub Actions; PII-bereinigte OTLP-Traces zurück an Kabiro</div>
      </div>
    </div>
  </div>

  <div class="arch-footnote">Stopp oder Upgrade von Kabiro unterbricht niemals Ihre laufenden Produktiv-Apps oder KI-Agenten.</div>
</div>

## Harte Grenzen & explizite Limits

<div class="docs-callout">
  <div class="docs-callout-title">Software-Factory- &amp; GitOps-Grenze</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals Produktions-Cloud-Credentials und betreibt niemals Kunden-Traffic. Weil Substrate (<code>ate-system</code>) separat läuft, bleibt Kabiros Helm-Chart strikt namespace-gescopet mit <strong>null Cluster-RBAC und null CRDs</strong>.</p>
</div>

| Grenze / Voraussetzung | Architektur-Grund |
| :--- | :--- |
| `Kubernetes >= 1.37` auf AKS *(oder 1.35/1.36 Feature-Gates)* | Nutzt natives `PodCertificateRequest` und `ClusterTrustBundle` für kubelet-rotierte SPIFFE-mTLS-Zertifikate statt statischer Tokens. |
| `64 KiB` Limit pro `.kabiro/*`-Manifest | Hält Repository-Verträge prüfbar, schnell parsbar und resistent gegen Missbrauch. |
| `512 KiB` Limit pro OTLP/HTTP-JSON-Batch | Gebaut für Incident-Diagnose und Agenten-Eval-Replay, niemals als hochvolumiger APM-Log-Lake. |
| Kein Produktiv-Deploy-Runner | Eliminiert den größten Blast Radius (Produktiv-Cloud-Keys in einer Entwicklungsplattform). |

## Die sechs Workspace-Apps

| App | Rolle im Team |
| :--- | :--- |
| `Home` | Kanban-Board, Epics, Tickets, manuelle Spec-Freigabe und kontextbezogener Orchestrator-Assistent. |
| `Agents` | Framework-unabhängiges Agents Studio (`.kabiro/agents.json`) zum Testen, Bewerten und Pflegen beliebiger KI-Agenten in Git. |
| `System` | Beobachtete 2D-Topologie (Repo-Services, Datenbanken, Agenten, MCPs, OTLP-Signale), Releases und GitOps-Übergabe. |
| `Wiki` | Mitwachsende Projekt-Dokumentation, schreibgeschützte Skills und OpenCode Learning Repo-Audits. |
| `IDE` | Geteilte stateless Browser-Theia-IDE und integriertes Terminal direkt auf der aktiven Workspace-Sandbox. |
| `Preview` | Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit Focus Review Video und blockierenden App-QA-Threads. |

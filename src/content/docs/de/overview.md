---
title: "Überblick & Mentales Modell"
description: "Welches Problem Kabiro löst, die fünf Kernbegriffe, Systemarchitektur und ehrliche Betriebsgrenzen."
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

Lokale Coding-Agenten sind für eine einzelne Person am Laptop extrem schnell, brechen aber im Team-Maßstab an vier Stellen auseinander: Anforderungen stecken in privaten Chats, Secrets liegen auf Entwickler-Laptops, Reviewer können UI-Änderungen ohne lokales Auschecken kaum prüfen, und ungeprüfte Diffs laufen am Fachbereich vorbei.

**Kabiro** löst genau dieses Problem als selbst gehostete, Apache-2.0 **Software Factory** auf Kubernetes (`linux/arm64` und `linux/amd64`, null Telemetrie). Freigegebene Spezifikationen werden in isolierten Sandboxes umgesetzt, am exakten Git-Commit verifiziert, visuell geprüft und als saubere GitOps-Pull-Requests an Ihre eigene Infrastruktur übergeben.

## Wählen Sie Ihren Einstieg

<div class="docs-goal-grid">
  <a href="/de/docs/quickstart/" class="docs-goal-card">
    <span class="docs-goal-kicker">Deployen</span>
    <span class="docs-goal-title">Erste Cluster-Installation</span>
    <span class="docs-goal-desc">Substrate einrichten, Kabiro per Helm installieren, einloggen und das erste Ticket starten.</span>
  </a>
  <a href="/de/docs/import-repo/" class="docs-goal-card">
    <span class="docs-goal-kicker">Walkthrough</span>
    <span class="docs-goal-title">Bestands-Repo übernehmen</span>
    <span class="docs-goal-desc">Pre-baked work-Image bauen, 3 Dateien ergänzen und zu GitHub oder GitLab spiegeln.</span>
  </a>
  <a href="/de/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-goal-kicker">Lokale Tools</span>
    <span class="docs-goal-title">Lokale IDE &amp; Agenten</span>
    <span class="docs-goal-desc">OpenCode, Claude Code, Cursor oder VS Code über 10-Tool-MCP und SSH :2222 verbinden.</span>
  </a>
</div>

## Fünf Kernbegriffe

Bevor wir in Konfigurationsdateien einsteigen, bildet Kabiro jeden Arbeitsablauf auf fünf klare Bausteine ab:

1. **Projekt:** Ein von Kabiro verwaltetes Repository (gehostet im internen Forgejo, mit optionalen automatischen Push-Mirrors zu GitHub oder GitLab, sodass Ihre bestehenden CI/CD-Pipelines unverändert weiterlaufen).
2. **Ticket & gepinnte Spec:** Anforderungen werden manuell von Menschen gepflegt (null ungefragte KI-Läufe) und optional über ein strukturiertes KI-Interview geschärft. Ein Klick auf **Implement** friert exakt diese gespeicherte Revision als verbindlichen Auftrag ein.
3. **Workspace:** Eine isolierte Sandbox auf Substrate mit den echten Containern Ihres Repositories (`microVM` in Produktion empfohlen; `gVisor`-Fallback auf Non-KVM/Kind). Workspaces pausieren dauerhaft auf Disk und wachen in Sekunden ohne ungefragte Inferenz wieder auf.
4. **Verifikation & Focus Review:** Jeder Kandidaten-Commit durchläuft die Pull-Request-Checks Ihres Repositories, einen blinden Read-Only-Auto-Reviewer (0 Shell, 0 Secrets) sowie menschliches Review mit Live-Preview-URL und automatischem Focus Review Video der sichtbaren UI-Änderungen.
5. **Release & GitOps-Übergabe:** Veröffentlichen erzeugt ein unveränderliches Release-Artefakt für den geprüften Commit-SHA. Produktiv-Deployments bleiben vollständig in Ihrer eigenen GitOps- oder CI-Pipeline (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform).

## Systemarchitektur

<div class="arch-diagram" role="region" aria-label="Kabiro Systemarchitektur">
  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">1. Team &amp; Lokale Tools</span>
      <span class="arch-layer-meta">Lokale Konten oder optionales OIDC &amp; SCIM</span>
    </div>
    <div class="arch-grid-3">
      <div class="arch-node">
        <div class="arch-node-name">Kabiro Web-Desktop</div>
        <div class="arch-node-sub">6 integrierte Apps, null lokale Repos</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">Lokale Coding-Agenten</div>
        <div class="arch-node-sub">10-Tool Factory MCP per OAuth PKCE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">Lokale IDE Remote-SSH</div>
        <div class="arch-node-sub">VS Code, Cursor oder Zed auf TCP :2222</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">↓ HTTPS :443 &amp; TCP SSH :2222</div>

  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">2. Kabiro Helm Chart</span>
      <span class="arch-layer-meta">Strikt namespace-gescopet, 0 Cluster-RBAC, 0 CRDs</span>
    </div>
    <div class="arch-grid-4">
      <div class="arch-node">
        <div class="arch-node-name">Traefik v3 Edge</div>
        <div class="arch-node-sub">Ein LoadBalancer, ACME DNS-01 TLS, SSH</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">Control Plane &amp; IDE</div>
        <div class="arch-node-sub">Solid 2 + TanStack, Shared Stateless IDE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">PostgreSQL 19 &amp; Forgejo</div>
        <div class="arch-node-sub">0 PG-Trigger, internes Git + Push-Mirrors</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">OpenBao, S3 &amp; Voice</div>
        <div class="arch-node-sub">Write-Only Secrets, Releases, Offline-STT</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">↓ SPIFFE mTLS (links) &nbsp;·&nbsp; GitOps PR / OTLP (rechts) ↓</div>

  <div class="arch-grid-2">
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">3. Substrate v1.0.1 Pool</span>
        <span class="arch-layer-meta">Separater Cluster-Operator</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">microVM empfohlen (Fallback: gVisor)</div>
        <div class="arch-node-sub">KVM + NVMe Warm-Resume (~1-3 s), virtio-fs, Projekt-Egress-Allowlist, blinder Read-Only-Reviewer</div>
      </div>
    </div>
    <div class="arch-layer" data-boundary="dashed">
      <div class="arch-layer-head">
        <span class="arch-layer-title">4. Ihr CI &amp; Produktions-Cloud</span>
        <span class="arch-layer-meta">0 Prod-Credentials in Kabiro</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-name">GitOps &amp; Produktiv-Apps</div>
        <div class="arch-node-sub">ArgoCD, Flux, Terraform, GitHub Actions; PII-bereinigte OTLP-Traces zurück an Kabiro</div>
      </div>
    </div>
  </div>

  <div class="arch-footnote">Stopp oder Upgrade von Kabiro unterbricht niemals Ihre laufenden Produktiv-Apps oder KI-Agenten.</div>
</div>

## Zwei harte Grenzen & ehrliche Trade-Offs

<div class="docs-callout">
  <div class="docs-callout-title">Software-Factory- &amp; GitOps-Grenze</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals Produktions-Cloud-Credentials und betreibt niemals produktiven Kunden-Traffic. Selbst wenn Sie Kabiro stoppen, aktualisieren oder neu aufsetzen, laufen alle deployten Produktiv-Apps und KI-Agenten ungestört in Ihrer Cloud weiter.</p>
</div>

<div class="docs-callout">
  <div class="docs-callout-title">Warum Substrate als separater Operator läuft</div>
  <p>Sandbox-Runtimes benötigen clusterweite CRDs, Node-Taints und KVM-Virtualisierung, genau wie <code>cert-manager</code> oder <code>kata-containers</code>. Weil Substrate isoliert in <code>ate-system</code> läuft, kommt Kabiros eigenes Helm-Chart strikt namespace-gescopet mit <strong>null Cluster-RBAC und null CRDs</strong> aus.</p>
</div>

### Explizite Betriebsgrenzen von Anfang an

| Grenze / Voraussetzung | Bewusster Architektur-Grund |
| :--- | :--- |
| **Kubernetes >= 1.37 auf AKS** (oder Feature-Gates auf 1.35/1.36) | Nutzt natives `PodCertificateRequest` und `ClusterTrustBundle` für automatische kubelet-rotierte SPIFFE-mTLS-Zertifikate statt statischer Cluster-Tokens. |
| **64 KiB Limit pro `.kabiro/*`-Manifest** | Hält deklarative Repository-Verträge prüfbar, blitzschnell parsbar und resistent gegen Missbrauch. |
| **512 KiB Limit pro OTLP/HTTP-JSON-Batch** | Monitoring-Intake dient gezielt Incident-Diagnose und Agenten-Eval-Replay, niemals als hochvolumiger APM-Log-Lake. |
| **Kein Produktiv-Hosting oder Cloud-Deploy-Runner** | Eliminiert den größten Blast Radius (Produktiv-Cloud-Keys in einer Entwicklungsplattform). |

## Die sechs Workspace-Apps

| App | Rolle im Team |
| :--- | :--- |
| `Home` | Kanban-Board, Epics, Tickets, manuelle Spec-Freigabe und kontextbezogener Orchestrator-Assistent. |
| `Agents` | Framework-unabhängiges Agents Studio (`.kabiro/agents.json`) zum Testen, Bewerten und Pflegen beliebiger KI-Agenten in Git. |
| `System` | Beobachtete 2D-Topologie (Repo-Services, Datenbanken, Agenten, MCPs, OTLP-Signale), Releases und GitOps-Übergabe. |
| `Wiki` | Mitwachsende Projekt-Dokumentation, schreibgeschützte Skills und OpenCode Learning Repo-Audits. |
| `IDE` | Geteilte stateless Browser-Theia-IDE und integriertes Terminal direkt auf der aktiven Workspace-Sandbox. |
| `Preview` | Live laufende Anwendungs-Vorschau (`*.runtime.<domain>`) mit Focus Review Video und blockierenden App-QA-Threads. |

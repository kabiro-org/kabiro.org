---
title: "Überblick & Architektur"
description: "Warum Kabiro existiert, wie eine Änderung in fünf Stufen läuft, Systemarchitektur und klare Betriebsgrenzen."
section: "start"
sectionOrder: 1
order: 1
lang: "de"
slugKey: "overview"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/llms.txt für den vollständigen Kabiro-Doku-Index und hilf mir beim Bewerten, Deployen oder Anbinden von Kabiro."
nextSteps:
  - slug: "quickstart"
    title: "Deploy & erstes Ticket"
    reason: "Substrate + Kabiro auf Kubernetes installieren, My Sandbox starten oder ein Repo importieren."
  - slug: "import-repo"
    title: "Repository importieren & einrichten"
    reason: "GitHub, GitLab, Azure DevOps, Bitbucket oder Self-Hosted Git per URL-Import und Kaniko anbinden."
---

Lokale Coding-Agenten sind für eine einzelne Entwicklerin am Laptop schnell, stoßen aber im Enterprise-Team an Grenzen: Spezifikationen verstreuen sich in Chats, Secrets liegen auf Endgeräten und Prüfern fehlt vor dem Merge ein schneller visueller Nachweis samt Audit-Spur. **Kabiro** ist **die souveräne, selbst gehostete Software Factory für Enterprise-Teams** (Apache-2.0, Kubernetes `arm64` &amp; `amd64`, null Telemetrie) — mit freigegebenen Anforderungen, isolierten **Substrate-microVM-Workspaces**, verifizierten Coding-Agenten, screenshot-basierten **Evidence Decks** und auditierbarer **DORA-Governance**.

<figure>
  <img src="/screens/board-light.jpg" alt="Kabiro Projekt-Board mit fünf Spalten, vertikaler Left-Rail, Liquid Glass Satellite Pill und Single Companion" class="dark:hidden" loading="lazy" />
  <img src="/screens/board-dark.jpg" alt="Kabiro Projekt-Board im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Fünf Board-Spalten, ruhige Left-Rail und ein durchgängiger Single Companion mit Liquid Glass Satellite Pill. Zum Vergrößern klicken.</figcaption>
</figure>

## Wählen Sie Ihren Einstieg

<div class="docs-goal-grid">
  <a href="/de/docs/quickstart/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
    <span class="docs-goal-kicker">Deploy</span>
    <span class="docs-goal-title">Erster Cluster-Install</span>
    <span class="docs-goal-desc">Substrate v1.0.1 installieren, Kabiro per Helm deployen und My Sandbox oder ein Repo starten.</span>
  </a>
  <a href="/de/docs/import-repo/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg></span>
    <span class="docs-goal-kicker">Onboarding</span>
    <span class="docs-goal-title">Bestehendes Repo importieren</span>
    <span class="docs-goal-desc">URL-first PAT-Import, automatischer Kaniko-Work-Image-Bau und Push-Mirrors zu GitHub/GitLab.</span>
  </a>
  <a href="/de/docs/factory-mcp/" class="docs-goal-card">
    <span class="docs-icon-box" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg></span>
    <span class="docs-goal-kicker">Lokale Tools</span>
    <span class="docs-goal-title">Lokale IDE &amp; Agenten verbinden</span>
    <span class="docs-goal-desc">OpenCode, Claude Code, Codex, Cursor oder VS Code per 9-Tool-MCP und SSH :2222 anbinden.</span>
  </a>
</div>

## Fünf Stufen vom Auftrag zum Release

<div class="docs-flow-grid">
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>
      <span class="docs-flow-num">01</span>
    </div>
    <div class="docs-flow-title">Projekt</div>
    <div class="docs-flow-desc">Importiertes Repo in internem Forgejo mit Push-Mirrors und Kaniko-Work-Images.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
      <span class="docs-flow-num">02</span>
    </div>
    <div class="docs-flow-title">Gepinnte Spec</div>
    <div class="docs-flow-desc">Manuelle Anforderungen + optionales KI-Interview, beim Klick auf Implement fixiert.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>
      <span class="docs-flow-num">03</span>
    </div>
    <div class="docs-flow-title">microVM ADE</div>
    <div class="docs-flow-desc">Isolierte microVM-Sandbox mit nativer Solid-2-+-Monaco-ADE, Live Steering &amp; Checkpoints.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
      <span class="docs-flow-num">04</span>
    </div>
    <div class="docs-flow-title">Evidence Deck</div>
    <div class="docs-flow-desc">Exact-SHA-CI, Safety Proof (L1–5), Vorher/Nachher-Screenshots, Run Receipt &amp; Carried Approval.</div>
  </div>
  <div class="docs-flow-step">
    <div class="docs-flow-head">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
      <span class="docs-flow-num">05</span>
    </div>
    <div class="docs-flow-title">Merge Queue &amp; GitOps</div>
    <div class="docs-flow-desc">Serielle FIFO Merge Queue, Four-Eyes-Delivery-Policy und SLSA-Provenance-Bundles.</div>
  </div>
</div>

## Systemarchitektur

<div class="arch-diagram" role="region" aria-label="Kabiro Systemarchitektur">
  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">1. Team &amp; lokale Tools</span>
      <span class="arch-layer-meta">Eingebaute Konten oder optionales OIDC SSO</span>
    </div>
    <div class="arch-grid-3">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span class="arch-node-name">Kabiro Web Desktop</span></div>
        <div class="arch-node-sub">5 Left-Rail-Spaces, Single Companion &amp; native ADE</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg><span class="arch-node-name">Lokale Coding-Agenten</span></div>
        <div class="arch-node-sub">9-Tool Factory MCP per OAuth 2.1 PKCE / PAT</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span class="arch-node-name">Lokale IDE Remote-SSH</span></div>
        <div class="arch-node-sub">VS Code, Cursor oder Zed über TCP :2222</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ HTTPS :443 · TCP SSH :2222</span>
  </div>

  <div class="arch-layer">
    <div class="arch-layer-head">
      <span class="arch-layer-title">2. Kabiro Helm-Chart</span>
      <span class="arch-layer-meta">Strikt namespace-gescopet · 0 Cluster-RBAC · 0 CRDs</span>
    </div>
    <div class="arch-grid-4">
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span class="arch-node-name">Traefik v3 Edge</span></div>
        <div class="arch-node-sub">Ein LoadBalancer, ACME DNS-01 TLS, SSH :2222</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg><span class="arch-node-name">Control Plane &amp; Native ADE</span></div>
        <div class="arch-node-sub">Solid 2 + TanStack + Monaco SPA, Go doc-convert</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg><span class="arch-node-name">PostgreSQL 19 &amp; Forgejo</span></div>
        <div class="arch-node-sub">0 PG-Trigger, internes Git + OCI-Registry + Mirrors</div>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span class="arch-node-name">OpenBao, S3 &amp; Voice</span></div>
        <div class="arch-node-sub">Write-only Secrets, Evidence &amp; Releases, Offline-STT</div>
      </div>
    </div>
  </div>

  <div class="arch-connector">
    <span class="arch-connector-pill">↓ SPIFFE mTLS (Workspaces &amp; Kaniko)</span>
    <span class="arch-connector-pill">↕ GitOps-PR &amp; OTLP (Ihre Cloud)</span>
  </div>

  <div class="arch-grid-2">
    <div class="arch-layer">
      <div class="arch-layer-head">
        <span class="arch-layer-title">3. Substrate v1.0.1 Pool</span>
        <span class="arch-layer-meta">Separater Cluster-Operator</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg><span class="arch-node-name">microVM empfohlen (Fallback: gVisor)</span></div>
        <div class="arch-node-sub">KVM + NVMe Warm-Resume (~1–3 s), virtio-fs, Per-Project Egress Allowlist, Verification-Sandbox</div>
      </div>
    </div>
    <div class="arch-layer" data-boundary="dashed">
      <div class="arch-layer-head">
        <span class="arch-layer-title">4. Ihre CI &amp; Produktions-Cloud</span>
        <span class="arch-layer-meta">0 Prod-Credentials in Kabiro</span>
      </div>
      <div class="arch-node">
        <div class="arch-node-head"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span class="arch-node-name">GitOps &amp; Produktiv-Apps</span></div>
        <div class="arch-node-sub">ArgoCD, Flux, Terraform, GitHub Actions; begrenzte PII-bereinigte OTLP-Signale zurück an Kabiro</div>
      </div>
    </div>
  </div>

  <div class="arch-footnote">Ein Stopp oder Upgrade von Kabiro unterbricht niemals Ihre laufenden Produktiv-Anwendungen.</div>
</div>

## Harte Grenzen & bewusste Limits

<div class="docs-callout">
  <div class="docs-callout-title">Software-Factory- &amp; GitOps-Grenze</div>
  <p>Kabiro führt niemals Produktiv-Cloud-Applies aus, speichert niemals Produktiv-Cloud-Credentials und hostet keinen Kunden-Traffic. Das Sandbox-Management bleibt isoliert in Substrate (<code>ate-system</code>), sodass Kabiros Helm-Chart strikt namespace-gescopet mit <strong>0 Cluster-RBAC und 0 CRDs</strong> läuft.</p>
</div>

| Grenze / Vorgabe | Architektur-Grund |
| :--- | :--- |
| `Kubernetes >= 1.37` auf AKS *(oder 1.35/1.36 Feature-Gates)* | Nutzt natives `PodCertificateRequest` &amp; `ClusterTrustBundle` für kubelet-rotierte SPIFFE-mTLS-Zertifikate statt statischer Tokens. |
| `64 KiB` Limit pro `.kabiro/system.json` | Hält Repository-Verträge prüfbar, schnell zu parsen und resistent gegen Missbrauch. |
| `512 KiB` Limit pro OTLP/HTTP-JSON-Batch | Gebaut für Incident-Diagnose und System-Studio-Topologie, nicht als generischer Log-Lake. |
| Kein Produktiv-Deploy-Runner | Beseitigt den größten Blast-Radius (Produktiv-Cloud-Credentials in einer Entwicklungsplattform). |

## Fünf Left-Rail-Bereiche & Single Companion

Kabiro strukturiert jedes Projekt über eine 3-Zonen-Left-Rail und einen durchgängigen **Single Companion** (schwebend als **Island** mit **Liquid Glass Satellite Pill** auf Planungsflächen oder angedockt als **Sidebar** in Tickets und der **ADE**):

| Bereich | Aufgabe im Team |
| :--- | :--- |
| `Board` | Fünf Spalten (`Ideen`, `Konzepte`, `In Arbeit`, `Review`, `Erledigt`), Epics, Epic Runs in Waves und manuell-first Ticket-Specs. |
| `System` | Beobachtete 2D-Topologie (Repo-Services, Datastores, IaC, OTLP-Signale), Releases, Provenance Bundles und GitOps-Übergabe. |
| `Wiki` | Manuell-first Projekt-Dokumentation und Runbooks — bearbeitbar in der UI, im Companion oder per MCP. |
| `IDE (ADE)` | Native Browser-only Solid-2-+-Monaco-+-LSP-+-xterm.js Agentic Development Environment mit Live Steering, Checkpoints und Handover. |
| `Vorschau` | Interaktive Live-App (`*.runtime.<domain>`) mit Cross-Tab-Element-Picker und Click-to-Pin Artifact Feedback. |

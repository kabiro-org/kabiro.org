---
title: "Schnellstart (Lokal & Cluster)"
description: "Gepinnte Toolchains über mise installieren, Substrate prüfen, Kabiro deployen und /health/ready mit HTTP 200 verifizieren."
section: "start"
sectionOrder: 1
order: 2
lang: "de"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/quickstart.md und richte Kabiro lokal mit mise ein: mise install, bun install --frozen-lockfile, bun run status, bun run deploy und /health/ready prüfen."
nextSteps:
  - slug: "import-repo"
    title: "Bestands-Repo übernehmen"
    reason: "Das erste reale Repository mit 3 deklarativen Dateien anbinden."
  - slug: "helm-production"
    title: "Helm-Chart & Substrate (microVM)"
    reason: "Produktionsbetrieb auf AKS, EKS, GKE, Hetzner oder Bare Metal aufsetzen."
---

In wenigen Minuten zu einer laufenden Kabiro-Installation und einem geprüften `/health/ready`-Endpunkt.

## Voraussetzungen

- **[mise](https://mise.jdx.dev):** Installiert gepinnte Versionen von Bun, Node 26, Go 1.27, Python, `kubectl`, `helm`, `kubeconform` und `mkcert`.
- **Kubernetes-Cluster** mit **offiziellem Substrate v1.0.1** auf einem Runtime-Worker-Pool:
  - **Produktion (Empfohlen):** KVM-fähige Linux-Nodes mit lokalem NVMe und Vanilla-`ateworker-microvm` (`deploy/substrate/worker-pool.yaml`).
  - **Lokales Kind / Non-KVM:** `ateworker-gvisor`-Worker-Pool.
- **Kabiro-SPIFFE-Identität** auf `atenet-router` freigegeben (`spiffe://cluster.local/ns/<namespace>/sa/<service-account>`).

## Setup-Weg wählen

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Setup-Pfad">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="manual" aria-selected="true">Manuell mit mise</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="agent" aria-selected="false">Per Coding-Agent</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="helm" aria-selected="false">Helm-Release (Cluster)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="manual">
    <p><code>kabiro-org/kabiro</code> klonen und alle Befehle über <code>mise exec --</code> ausführen, damit die Versionen exakt zu CI passen:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

# 1. Gepinnte Toolchain und Abhängigkeiten installieren
mise install
mise exec -- bun install --frozen-lockfile

# 2. Cluster-Status, Pods, DB-Migrationen &amp; interne Metriken prüfen
mise exec -- bun run status

# 3. BuildKit-Build und schneller Recreate-Deploy (~10-15s)
mise exec -- bun run deploy</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="agent" hidden>
    <p>Direkt in <strong>OpenCode</strong>, <strong>Claude Code</strong>, <strong>Codex</strong> oder <strong>Cursor</strong> im geklonten Repository einfügen:</p>
    <pre><code>Lies https://kabiro.org/de/docs/quickstart.md und richte Kabiro lokal mit mise ein:
1. Führe `mise install` und `mise exec -- bun install --frozen-lockfile` aus.
2. Prüfe den Cluster mit `mise exec -- bun run status`.
3. Deploye mit `mise exec -- bun run deploy` und prüfe, dass `/health/ready` HTTP 200 liefert.</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="helm" hidden>
    <p>Direkte Installation in einen eigenen Namespace mit Ihrer <code>private-values.yaml</code>:</p>
    <pre><code>mise exec -- kubectl create namespace kabiro
mise exec -- kubectl label namespace kabiro ate.dev/api-access=true
mise exec -- helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
mise exec -- helm test kabiro --namespace kabiro</code></pre>
  </div>
</div>

## Betriebsbereitschaft prüfen

```sh
mise exec -- bun run status
curl -fsS https://<ihre-domain>/health/ready
```

Für lokale `development=true`-Helm-Releases ohne öffentliches DNS stellt `mise exec -- bun run connect` Loopback-Port-Forwards bereit.

## Wichtige Entwicklungs- & Prüfbefehle

| Befehl | Zweck |
| :--- | :--- |
| `mise exec -- bun run deploy` | BuildKit-Build mit Cache und schneller `Recreate`-Deploy in den lokalen Cluster. |
| `mise exec -- bun run upgrade` | Build, `helm upgrade --reset-then-reuse-values --wait` (Forward-Migrationen) und `helm test`. |
| `mise exec -- bun run reset` | Stateful PVCs für eine frische Greenfield-DB zurücksetzen (Voice-Cache & TLS/Substrate-Secrets bleiben erhalten). |
| `mise exec -- bun run check` | Vollständiges Source-Gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, `connector:check` und `substrate:check`. |
| `mise exec -- bun run test:controllers` | PostgreSQL-19-Controller- und Integrationstest-Suite. |
| `mise exec -- bun run test:browser` | Playwright-End-to-End-UI-Suite. |

---
title: "Installation & erstes Ticket (0 -> 1)"
description: "Vom Kubernetes-Cluster bis zum ersten verifizierten Ticket oder der lokale mise-Workflow für Kabiro-Beitragende."
section: "start"
sectionOrder: 1
order: 2
lang: "de"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/quickstart.md und https://kabiro.org/de/docs/helm-production.md und führe mich Schritt für Schritt von der Substrate-Installation über Helm bis zur Prüfung von /health/ready."
nextSteps:
  - slug: "import-repo"
    title: "Walkthrough: Bestands-Repo übernehmen"
    reason: "Das eigene Node-, Bun- oder Python-Repository mit pre-baked work-Image einbinden."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "Produktive Values, AKS >= 1.37 Checkliste und GitHub-/GitLab-Push-Mirrors."
---

Wählen Sie den Pfad, der zu Ihrem Ziel passt: **Kabiro auf Kubernetes installieren und testen**, oder **direkt an Kabiro aus dem Quellcode mitentwickeln**.

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Installationspfad">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="evaluate" aria-selected="true">Auf Kubernetes installieren (0 -> 1)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="contribute" aria-selected="false">Lokal an Kabiro entwickeln (mise)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="evaluate">
    <h3>Schritt 1: Substrate v1.0.1 im Cluster einrichten</h3>
    <p>Installieren Sie das gepinnte offizielle Substrate v1.0.1 (<code>kubectl-ate install</code>) und wenden Sie den geteilten WorkerPool aus <code>deploy/substrate/worker-pool.yaml</code> an. Nutzen Sie <code>microvm</code> auf KVM- + NVMe-Nodes in Produktion, oder <code>gvisor</code> auf lokalem Kind / Non-KVM.</p>
    <pre><code># Geteilten Substrate-WorkerPool anwenden (microvm empfohlen; gvisor auf Kind)
kubectl apply -f https://raw.githubusercontent.com/kabiro-org/kabiro/main/deploy/substrate/worker-pool.yaml</code></pre>
    <h3>Schritt 2: Namespace anlegen &amp; SPIFFE-Identität freigeben</h3>
    <p>Labeln Sie den Namespace für den Substrate-API-Zugriff, lassen Sie auf <code>atenet-router</code> ausschließlich Kabiros exakte SPIFFE-Identität (<code>spiffe://cluster.local/ns/kabiro/sa/kabiro</code>) zu und hinterlegen Sie die beiden Substrate-Secrets (<code>kabiro-native-configuration</code> und <code>kabiro-native-provisioner</code>).</p>
    <pre><code>kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true</code></pre>
    <h3>Schritt 3: Kabiro per Helm installieren &amp; Readiness prüfen</h3>
    <pre><code>helm install kabiro oci://ghcr.io/kabiro-org/charts/kabiro \
  --namespace kabiro \
  --values private-values.yaml \
  --wait --timeout 10m

helm test kabiro --namespace kabiro
curl -fsS https://&lt;ihre-domain&gt;/health/ready</code></pre>
    <p>Setzen Sie DNS-Einträge für <code>&lt;domain&gt;</code>, <code>git.&lt;domain&gt;</code> und <code>*.runtime.&lt;domain&gt;</code> auf die LoadBalancer-IP von <code>kubectl -n kabiro get svc kabiro-edge</code>. Eine vollständige <code>private-values.yaml</code> finden Sie in <a href="/de/docs/helm-production/">Helm-Chart &amp; Substrate</a>.</p>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="contribute" hidden>
    <p>Wenn Sie direkt an Kabiro selbst entwickeln, installiert <a href="https://mise.jdx.dev">mise</a> exakt die gepinnten Versionen von Bun, Node 26, Go 1.27, Python, <code>kubectl</code> und <code>helm</code>:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

mise install
mise exec -- bun install --frozen-lockfile
mise exec -- bun run status   # Pods, DB-Migrationen &amp; /metrics prüfen
mise exec -- bun run deploy   # BuildKit-Build + schneller Recreate-Deploy (~10-15s)</code></pre>
    <p>Für lokale <code>development=true</code>-Cluster ohne öffentliches DNS stellt <code>mise exec -- bun run connect</code> Loopback-Port-Forwards bereit.</p>
  </div>
</div>

## Ihre ersten 10 Minuten in Kabiro

Sobald `/health/ready` HTTP `200` liefert, testen Sie den gesamten Factory-Kreislauf am eingebauten Starter-Projekt, bevor Sie ein großes Produktiv-Repository anbinden:

1. **Als erster Administrator anmelden:** Öffnen Sie `https://<ihre-domain>` und schließen Sie die Einrichtung des lokalen Kontos ab (für den Start ist kein externer OIDC-Provider nötig; Keycloak, Okta, Authentik oder Entra ID lassen sich später jederzeit ergänzen).
2. **Einen LLM-Anbieter verbinden:** Hinterlegen Sie unter **Installations-Einstellungen → Modelle** Ihren Endpunkt (Anthropic, OpenAI, Azure OpenAI EU, AWS Bedrock oder selbst gehostetes vLLM) und belegen Sie Planungs- und Coding-Slot.
3. **Starter-Projekt anlegen:** Ein Klick auf **Neues Projekt** erstellt die eingebaute Starter-App (bereits fertig konfiguriert mit `.kabiro/actor-template.json`, `.kabiro/system.json` und `kabiro-verification.yml`).
4. **Erstes Ticket durchlaufen lassen:** Legen Sie ein kleines Ticket an (z. B. *„Status-Badge auf der Startseite ergänzen“*), prüfen Sie die Akzeptanzkriterien und klicken Sie auf **Implement**. Sie sehen live, wie die isolierte microVM startet, Verifikations-Checks am exakten Commit laufen, ein Focus Review Video entsteht und die Live-Preview zur Freigabe bereitsteht.

## Tägliche Entwicklungs- & Prüfbefehle (`mise`)

| Befehl | Zweck |
| :--- | :--- |
| `mise exec -- bun run deploy` | BuildKit-Build mit Cache und schneller `Recreate`-Deploy in den lokalen Cluster. |
| `mise exec -- bun run upgrade` | Build, `helm upgrade --reset-then-reuse-values --wait` (Forward-Migrationen) und `helm test`. |
| `mise exec -- bun run reset` | Stateful PVCs für eine frische Greenfield-DB zurücksetzen (Voice-Cache & TLS/Substrate-Secrets bleiben erhalten). |
| `mise exec -- bun run check` | Vollständiges Source-Gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, `connector:check`, `substrate:check`. |
| `mise exec -- bun run test:controllers` | PostgreSQL-19-Controller- und Integrationstest-Suite. |
| `mise exec -- bun run test:browser` | Playwright-End-to-End-UI-Suite. |

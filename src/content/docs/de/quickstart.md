---
title: "Deploy & erstes Ticket"
description: "Vom Kubernetes-Cluster zum ersten verifizierten Ticket mit My Sandbox oder URL-first Repo-Import — oder lokal mit mise entwickeln."
section: "start"
sectionOrder: 1
order: 2
lang: "de"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/quickstart.md und https://kabiro.org/de/docs/helm-production.md und führe mich Schritt für Schritt von der Substrate-Installation über Helm Install bis zu /health/ready."
nextSteps:
  - slug: "import-repo"
    title: "Repository importieren & einrichten"
    reason: "Beliebiges privates Git-Repo per URL + PAT-Deep-Link und Kaniko Work-Image-Bau anbinden."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "Vollständige Produktions-Values, AKS >= 1.37 Checkliste und GitHub/GitLab Push-Mirrors."
---

Wählen Sie den Weg, der zu Ihrer aktuellen Aufgabe passt: **Kabiro auf Kubernetes für Ihr Team deployen** oder **Kabiro lokal mit `mise` weiterentwickeln**.

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Deployment-Modus">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="evaluate" aria-selected="true">Auf Kubernetes deployen (0 -&gt; 1)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="contribute" aria-selected="false">Kabiro lokal entwickeln (mise)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="evaluate">
    <h3>Schritt 1: Substrate v1.0.1 im Cluster in Betrieb nehmen</h3>
    <p>Installieren Sie das gepinnte offizielle Substrate v1.0.1 (<code>kubectl-ate install</code>) und wenden Sie den geteilten WorkerPool aus <code>deploy/substrate/worker-pool.yaml</code> an. Nutzen Sie <code>microvm</code> auf KVM-+-NVMe-Nodes in Produktion (Empfehlung) oder <code>gvisor</code> auf lokalem Kind / Non-KVM-Nodes.</p>
    <pre><code># Geteilten Substrate WorkerPool anlegen (microvm empfohlen; gvisor auf Kind)
kubectl apply -f https://raw.githubusercontent.com/kabiro-org/kabiro/main/deploy/substrate/worker-pool.yaml</code></pre>
    <h3>Schritt 2: Namespace anlegen &amp; SPIFFE-Identität freigeben</h3>
    <p>Labeln Sie den Namespace für den Substrate-API-Zugriff, erlauben Sie ausschließlich Kabiros exakte SPIFFE-Identität (<code>spiffe://cluster.local/ns/kabiro/sa/kabiro</code>) auf <code>atenet-router</code> und legen Sie die beiden Substrate-Secrets (<code>kabiro-native-configuration</code> und <code>kabiro-native-provisioner</code>) an.</p>
    <pre><code>kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true</code></pre>
    <h3>Schritt 3: Chart klonen &amp; Kabiro per Helm installieren</h3>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro \
  --values private-values.yaml \
  --wait --timeout 10m

curl -fsS https://&lt;ihre-domain&gt;/health/ready</code></pre>
    <p>Setzen Sie DNS-Einträge für <code>&lt;domain&gt;</code>, <code>git.&lt;domain&gt;</code> und <code>*.runtime.&lt;domain&gt;</code> auf die LoadBalancer-IP von <code>kubectl -n kabiro get svc kabiro-edge</code>. Eine vollständige <code>private-values.yaml</code> finden Sie unter <a href="/de/docs/helm-production/">Helm-Chart &amp; Substrate</a>.</p>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="contribute" hidden>
    <p>Wenn Sie an Kabiro selbst entwickeln, installieren Sie <a href="https://mise.jdx.dev">mise</a>, damit Bun, Node, Go, Python, <code>kubectl</code> und <code>helm</code> exakt zur CI passen:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

mise install
mise exec -- bun install --frozen-lockfile
mise exec -- bun run status   # Pods, DB-Migrationen &amp; /metrics prüfen
mise exec -- bun run deploy   # BuildKit-Cache-Build + schnelles Recreate-Deploy (~10-15s)</code></pre>
    <p>Für Live-Cluster-Smoke-Checks gegen Ihren explizit gewählten Cluster führen Sie <code>mise exec -- bun run test:cluster</code> aus.</p>
  </div>
</div>

## Ihre ersten 10 Minuten in Kabiro

Sobald `/health/ready` HTTP `200` liefert, prüfen Sie den kompletten Factory-Kreislauf in wenigen Minuten:

1. **Als erster Administrator anmelden:** Öffnen Sie `https://<ihre-domain>` und richten Sie das eingebaute Admin-Konto ein (kein externer OIDC-Provider zum Start erforderlich; OIDC SSO lässt sich jederzeit ergänzen).
2. **Einen LLM-Provider anbinden:** Unter **Einstellungen → Modelle** verbinden Sie Ihren Endpunkt (Anthropic, OpenAI, Azure OpenAI EU, AWS Bedrock oder Self-Hosted vLLM), sperren optional **Model Connection Allowlists** und weisen Planungs- und Coding-Slots zu.
3. **`My Sandbox` starten oder Repo importieren:**
   - Klicken Sie im Projekt-Switcher auf **My Sandbox**, um sofort eine lauffähige Full-Stack-Starter-App (*Team Hub*) mit drei vorbereiteten Tickets zu starten — ganz ohne Repo-Konfiguration.
   - Oder importieren Sie ein privates oder öffentliches Git-Repository von **GitHub, GitLab, Azure DevOps, Bitbucket, Codeberg oder Self-Hosted Git** per URL + PAT-Deep-Link (null OAuth-App-Setup).
4. **Erstes Ticket durchführen:** Ticket öffnen, Akzeptanzkriterien manuell oder per **Companion**-Interview schärfen und auf **Umsetzen** klicken. Die isolierte microVM führt exakte Commit-CI aus, öffnet das screenshot-basierte **Evidence Deck** mit **Safety Proof (L1–5)** sowie **Run Receipt** und übergibt per **Veröffentlichen** in die serielle **FIFO Merge Queue**.

## Wichtige Entwickler- & Prüfkommandos (`mise`)

| Befehl | Zweck |
| :--- | :--- |
| `mise exec -- bun run status` | Live Helm-Revision, Pods, `/health/ready`, DB &amp; Metriken. |
| `mise exec -- bun run deploy` | BuildKit-gecachter Build und schnelles `Recreate`-Deploy (~10–15 s). |
| `mise exec -- bun run upgrade` | Build + `helm upgrade --reset-then-reuse-values` + Readiness-Checks. |
| `mise exec -- bun run reset` | Frischer Greenfield-PVC-Reset (behält Voice-Cache &amp; TLS-/Substrate-Secrets). |
| `mise exec -- bun run test:unit` | Schnelle Domain-, Schema- und Utility-Unit-Tests. |
| `mise exec -- bun run test:controllers` | Echte PostgreSQL-19-Controller- und Integrations-Testsuiten. |
| `mise exec -- bun run test:browser` | Vollständige Playwright-Browser-E2E-Journeys. |

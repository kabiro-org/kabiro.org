---
title: "Helm-Chart, Substrate & Git-Mirrors"
description: "Produktives Kubernetes-Deployment mit Substrate v1.0.1 microVM WorkerPool YAML, AKS >= 1.37 Checkliste, Traefik v3 ACME DNS-01 TLS und GitHub/GitLab Push-Mirrors."
section: "reference"
sectionOrder: 3
order: 4
lang: "de"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/helm-production.md und hilf mir, private-values.yaml zu erstellen, einen Substrate-microVM-WorkerPool zu konfigurieren, die SPIFFE-Identität auf atenet-router freizugeben und Kabiro per Helm zu installieren."
nextSteps:
  - slug: "security-and-ops"
    title: "Identität, DORA-Governance & Backups"
    reason: "Optionales OIDC SSO, Model Allowlists, Four-Eyes-Delivery-Policies und Backups konfigurieren."
  - slug: "troubleshooting"
    title: "Troubleshooting-Runbook"
    reason: "SPIFFE-Identität, ACME DNS-01 oder WorkerPool-Probleme gezielt beheben."
---

Kabiro wird als eigenständiges, anbieterunabhängiges Helm-Chart ausgeliefert und unterstützt **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner** sowie **Bare-Metal-Kubernetes** auf `linux/arm64` und `linux/amd64`.

<div class="docs-callout">
  <div class="docs-callout-title">Warum Substrate separat läuft</div>
  <p>Substrate v1.0.1 ist ein clusterweiter Sandbox-Operator, der einmal pro Cluster auf dedizierten Runtime-Worker-Nodes läuft. Durch diese Trennung bleibt Kabiros eigenes Helm-Chart strikt namespace-gescopet mit <strong>0 Cluster-RBAC und 0 CRDs</strong>.</p>
</div>

## Voraussetzungen

1. **Kubernetes >= 1.35 Cluster** (`linux/arm64` oder `linux/amd64`) mit dynamischer RWO-`StorageClass` (POSIX-Rechte) und nativen `PodCertificateRequest` + `ClusterTrustBundle` APIs (auf **Azure AKS** bitte **Kubernetes >= 1.37** nutzen; bei selbst verwalteten 1.35/1.36-Clustern beide Feature-Gates aktivieren).
2. **Offizielles Substrate v1.0.1** auf einem dedizierten Runtime-Worker-Pool (`kabiro.dev/role=runtime:NoSchedule`): **`microvm` empfohlen** auf KVM-+-NVMe-Nodes, `gvisor`-Fallback auf Kind / Non-KVM-Nodes.
3. **Router-SPIFFE-Vertrauen:** Ausschließlich Kabiros exakte SPIFFE-Identität auf `atenet-router` zulassen: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
4. **DNS:** `<domain>`, `git.<domain>` und `*.runtime.<domain>` auf die LoadBalancer-IP des `<release>-edge`-Service zeigen lassen. Kein separater Ingress Controller und kein `cert-manager` erforderlich.

## Vollständiges Substrate WorkerPool Manifest (`microvm` vs. `gvisor`)

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate WorkerPool Laufzeit">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Empfohlen für Produktion)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Lokales Kind / Non-KVM)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="microvm">
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>deploy/substrate/worker-pool.yaml</span><span>YAML</span></div>
      <pre><code>apiVersion: ate.dev/v1
kind: WorkerPool
metadata:
  name: kabiro-workers
  namespace: ate-system
spec:
  replicas: 2
  workerImage: ghcr.io/agent-substrate/substrate/ateworker-microvm@sha256:c424bf0ca945bf0b4328d40b2709030f56195e90d7a7599a92b74423769111ab
  sandboxClasses:
    - name: microvm
  template:
    nodeSelector:
      kubernetes.io/os: linux
      kubernetes.io/arch: amd64
      kabiro.dev/role: runtime
    tolerations:
      - key: kabiro.dev/role
        operator: Equal
        value: runtime
        effect: NoSchedule
    resources:
      requests: { cpu: "6", memory: "24Gi" }
      limits: { cpu: "6", memory: "24Gi" }</code></pre>
    </div>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="gvisor" hidden>
    <p>Auf lokalem Kind oder Nodes ohne <code>/dev/kvm</code> einfach <code>workerImage</code> und <code>sandboxClasses</code> umschalten:</p>
    <pre><code>workerImage: ghcr.io/agent-substrate/substrate/ateworker-gvisor@sha256:fd0c6a46d6c69d485856171e632906e774594bea9d00011a4d7038be3e084a2a
sandboxClasses:
  - name: gvisor</code></pre>
  </div>
</div>

## Produktive `private-values.yaml`

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>private-values.yaml</span><span>YAML</span></div>
  <pre><code>image: "myregistry.azurecr.io/kabiro@sha256:..."
domain: "factory.example.com"
tls:
  mode: acme
  acme:
    email: "ops@example.com"
    dnsProvider: "azuredns"        # cloudflare, hetzner, route53, gcloud
    credentialsSecret: "dns-creds" # bei Workload Identity weglassen
edge:
  serviceType: LoadBalancer        # ein LoadBalancer für :80, :443, SSH :2222
substrate:
  workspaceConfigurationSecret: "kabiro-native-configuration"
  provisionerTokenSecret: "kabiro-native-provisioner"</code></pre>
</div>

## Installieren & prüfen

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
curl -fsS https://<ihre-domain>/health/ready
```

## Wichtige Helm-Values

| Value | Standard / Zweck |
| :--- | :--- |
| `image` | Pflicht: unveränderliches `@sha256` Kabiro-Applikations-Image. |
| `domain` | Single Source of Truth für `https://<domain>`, `https://git.<domain>`, `*.runtime.<domain>` und SSH `<domain>:2222`. |
| `edge.enabled` / `edge.serviceType` | Eingebauter Traefik-v3-Edge-Proxy (`true`, `LoadBalancer` für Cloud; `ClusterIP` + `edge.hostPorts=true` für Kind). |
| `tls.mode` | `local`, `acme` (öffentliches Let's Encrypt DNS-01 Wildcard) oder `secret` (Operator-TLS-Secret). |
| `ssh.enabled` / `ssh.port` | Natives TCP-SSH-Gateway (`true`, Port `2222` über denselben LoadBalancer). |
| `postgres.enabled=false` | Externes Managed PostgreSQL (`externalDatabase.existingSecret`). Bündelt standardmäßig PostgreSQL 19. |
| `objectStorage.enabled=false` | Externes Managed S3 statt gebündeltem Garage (`externalObjectStorage.*`). |
| `metrics.serviceMonitor.enabled` | Prometheus Operator `ServiceMonitor` für internes `/metrics` (`404` am öffentlichen Edge). |
| `voice.enabled` | Cluster-lokales Speech-to-Text (`kabiro-voice`) für Offline-Spracheingabe (`voice.replicas <= 1`). |

## Azure AKS Produktions-Checkliste

1. AKS mit **Kubernetes >= 1.37** und **Azure CNI Powered by Cilium** (für `NetworkPolicy`-Durchsetzung) bereitstellen.
2. Zwei Linux-Node-Pools anlegen: einen Control-Pool für Kabiro + Datendienste und einen dedizierten **microVM**-Runtime-Pool (`Standard_D8ds_v5` oder `D16ds_v5`, Taint `kabiro.dev/role=runtime:NoSchedule`, lokales NVMe unter `/var/lib/ate/snapshots`).
3. Vanilla Substrate v1.0.1 installieren (`kubectl-ate install`), `deploy/substrate/worker-pool.yaml` anwenden und Kabiros SPIFFE-Identität auf `atenet-router` zulassen.
4. Kabiro per Helm mit `tls.mode: acme` installieren und `<domain>`, `git.<domain>` sowie `*.runtime.<domain>` auf `kubectl -n kabiro get svc kabiro-edge` routen.

## Externe GitHub- / GitLab-Push-Mirrors

Um GitHub, GitLab, Azure DevOps oder Bitbucket als zentralen Git-Hub im Unternehmen zu behalten, richten Sie unter **Einstellungen → Repository-Spiegel** Push-Mirrors ein. Kabiro verschlüsselt das Mirror-Token in OpenBao und überträgt verifizierte Commits und Tags automatisch, sodass bestehende CI/CD- und GitOps-Pipelines unverändert weiterlaufen.

## Stateless Upgrades & Forward-DB-Migrationen

`deploy/kabiro` läuft zustandslos mit `Recreate` (damit genau eine aktive Instanz Hintergrund-Sweeps ohne Split-Brain führt) und einem `preStop`-Readiness-Drain (`rm -f /tmp/kabiro-ready.json && sleep 5`). `packages/db/src/migrate.ts` initialisiert frische Installationen aus der Drizzle-Baseline und führt additive Upgrades transaktional durch. `helm uninstall` behält PVCs und Secrets bewusst bei.

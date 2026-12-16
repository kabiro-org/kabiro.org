---
title: "Helm-Chart, Substrate & Git-Mirrors"
description: "Produktiver Kubernetes-Betrieb mit Substrate microVM WorkerPool YAML, AKS >= 1.37 Checkliste, Traefik v3 ACME DNS-01 TLS und GitHub-/GitLab-Push-Mirrors."
section: "reference"
sectionOrder: 3
order: 4
lang: "de"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/helm-production.md und hilf mir beim Erstellen von private-values.yaml, der Einrichtung des Substrate-microVM-Worker-Pools, der SPIFFE-Freigabe auf atenet-router und der Helm-Installation."
nextSteps:
  - slug: "security-and-ops"
    title: "Identität, Sicherheit & Backups"
    reason: "Optionales OIDC/SCIM, 4-Rollen-Grenzen und Kubernetes-native Backups konfigurieren."
  - slug: "troubleshooting"
    title: "Fehlerbehebung (Runbook)"
    reason: "SPIFFE-Identität, ACME DNS-01 oder Worker-Pool-Probleme beheben."
---

Kabiro wird als eigenständiges, anbieterunabhängiges Helm-Chart ausgeliefert und unterstützt **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner** und **Bare-Metal-Kubernetes** auf `linux/arm64` und `linux/amd64`.

<div class="docs-callout">
  <div class="docs-callout-title">WARUM SUBSTRATE SEPARAT LÄUFT</div>
  <p>Substrate v1.0.1 ist ein clusterweiter Sandbox-Operator, der einmalig pro Cluster auf dedizierten Runtime-Worker-Nodes installiert wird. Dadurch läuft Kabiros Helm-Chart selbst strikt namespace-gescopet mit <strong>null Cluster-RBAC und null CRDs</strong>.</p>
</div>

## Voraussetzungen

1. **Kubernetes-Cluster** (`linux/arm64` oder `linux/amd64`) mit dynamischer RWO-`StorageClass` (POSIX-Rechte) sowie nativen `PodCertificateRequest`- & `ClusterTrustBundle`-APIs (auf **Azure AKS**: **Kubernetes >= 1.37**; auf selbst verwalteten 1.35/1.36-Clustern beide Feature-Gates aktivieren).
2. **Offizielles Substrate v1.0.1** auf einem dedizierten Runtime-Worker-Pool (`kabiro.dev/role=runtime:NoSchedule`): `microvm` empfohlen auf KVM- + NVMe-Nodes, `gvisor`-Fallback auf Kind / Non-KVM.
3. **Router-SPIFFE-Trust:** Auf `atenet-router` ausschließlich Kabiros exakte SPIFFE-Identität zulassen: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
4. **DNS:** `<domain>`, `git.<domain>` und `*.runtime.<domain>` auf die LoadBalancer-IP von `<release>-edge` zeigen lassen. Kein separater Ingress-Controller und kein `cert-manager` erforderlich.

## Vollständiges Substrate-WorkerPool-Manifest (`microvm` vs. `gvisor`)

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate Worker-Pool Runtime">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Empfehlung Produktion)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Kind / Non-KVM)</button>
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
    <p>Wechseln Sie <code>workerImage</code> und <code>sandboxClasses</code> für Kind oder Nodes ohne <code>/dev/kvm</code>:</p>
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

## Installation & Prüfung

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro oci://ghcr.io/kabiro-org/charts/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
helm test kabiro --namespace kabiro
```

## Wichtige Helm-Values

| Wert | Standard / Aufgabe |
| :--- | :--- |
| `image` | Erforderliches unveränderliches `@sha256`-Kabiro-Image. |
| `domain` | Zentrale Basis-Domain für `https://<domain>`, `https://git.<domain>`, `*.runtime.<domain>` und SSH `<domain>:2222`. |
| `edge.enabled` / `edge.serviceType` | Integrierter Traefik-v3-Edge-Proxy (`true`, `LoadBalancer` in der Cloud; `ClusterIP` + `edge.hostPorts=true` für Kind). |
| `tls.mode` | `local`, `acme` (öffentliches Let's Encrypt DNS-01 Wildcard) oder `secret` (eigenes TLS-Secret). |
| `ssh.enabled` / `ssh.port` | Natives TCP-SSH-Gateway (`true`, Port `2222` über denselben LoadBalancer). |
| `postgres.enabled=false` | Externes verwaltetes PostgreSQL anbinden (`externalDatabase.existingSecret`). Bündelt standardmäßig PostgreSQL 19. |
| `objectStorage.enabled=false` | Externes verwaltetes S3 statt gebündeltem Garage nutzen (`externalObjectStorage.*`). |
| `metrics.serviceMonitor.enabled` | Erzeugt ein Prometheus-Operator-`ServiceMonitor` auf internem `/metrics` (`404` am öffentlichen Edge). |
| `voice.enabled` | Integriertes Offline-Speech-to-Text (`kabiro-voice`) im Cluster. |

## Azure-AKS-Produktions-Checkliste

1. AKS mit **Kubernetes >= 1.37** und **Azure CNI Powered by Cilium** (für `NetworkPolicy`) anlegen.
2. Zwei Linux-Node-Pools erstellen: Control-Pool für Kabiro + Datendienste und einen dedizierten **microVM**-Runtime-Pool (`Standard_D8ds_v5` oder `D16ds_v5`, Taint `kabiro.dev/role=runtime:NoSchedule`, lokales NVMe unter `/var/lib/ate/snapshots`).
3. Vanilla Substrate v1.0.1 installieren (`kubectl-ate install`), `deploy/substrate/worker-pool.yaml` anwenden und Kabiros SPIFFE-Identität auf `atenet-router` freigeben.
4. Kabiro per Helm mit `tls.mode: acme` installieren und `<domain>`, `git.<domain>` sowie `*.runtime.<domain>` auf `kubectl -n kabiro get svc kabiro-edge` zeigen lassen.

## Externe GitHub- / GitLab-Push-Mirrors

Um GitHub, GitLab oder Bitbucket als zentralen Downstream-Git-Hub Ihrer Organisation beizubehalten, richten Sie unter **Projekt-Einstellungen → Repository-Mirrors** Push-Mirrors ein. Kabiro verschlüsselt das Mirror-Token in OpenBao und pusht geprüfte Commits und Tags automatisch aus dem internen Forgejo, sodass bestehende GitHub-Actions-, GitLab-CI-, ArgoCD- oder Flux-Pipelines unverändert weiterlaufen.

## RWO-sichere Upgrades & Forward-Migrationen

`deploy/kabiro` nutzt `Recreate` mit `preStop`-Readiness-Drain, damit der alte Pod die RWO-PVC `kabiro-state` sauber freigibt, bevor der neue Pod startet. Forward-SQL-Migrationen (`0002_*.sql` ff.) laufen transaktional unter einem PostgreSQL-Advisory-Lock mit SHA-256-Prüfung. `helm uninstall` behält PVCs und Secrets bewusst bei.

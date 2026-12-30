---
title: "Helm Chart, Substrate & Git Mirrors"
description: "Production Kubernetes deployment with Substrate v1.0.1 microVM WorkerPool YAML, AKS >= 1.37 checklist, Traefik v3 ACME DNS-01 TLS, and GitHub/GitLab push mirrors."
section: "reference"
sectionOrder: 3
order: 4
lang: "en"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Read https://kabiro.org/docs/helm-production.md and help me draft private-values.yaml, configure a Substrate microVM worker pool, commission SPIFFE identity on atenet-router, and install Kabiro via Helm."
nextSteps:
  - slug: "security-and-ops"
    title: "Identity, DORA Governance & Backups"
    reason: "Configure optional OIDC SSO, Model Allowlists, Four-eyes Delivery Policies, and backups."
  - slug: "troubleshooting"
    title: "Troubleshooting Runbook"
    reason: "Diagnose SPIFFE identity, ACME DNS-01, or worker pool issues."
---

Kabiro ships as one self-contained, provider-agnostic Helm chart supporting **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner**, and **bare-metal Kubernetes** on `linux/arm64` and `linux/amd64`.

<div class="docs-callout">
  <div class="docs-callout-title">Why Substrate runs separately</div>
  <p>Substrate v1.0.1 is a cluster-wide sandbox operator installed once per cluster on dedicated runtime worker nodes. Keeping it outside Kabiro's Helm chart allows Kabiro itself to run strictly namespace-scoped with <strong>zero cluster-wide RBAC and zero CRDs</strong>.</p>
</div>

## Prerequisites

1. **Kubernetes >= 1.35 cluster** (`linux/arm64` or `linux/amd64`) with a dynamic RWO `StorageClass` supporting POSIX permissions and native `PodCertificateRequest` + `ClusterTrustBundle` APIs (on **Azure AKS**, use **Kubernetes >= 1.37**; on self-managed 1.35/1.36 clusters, enable both feature gates).
2. **Official Substrate v1.0.1** installed on a dedicated runtime worker pool (`kabiro.dev/role=runtime:NoSchedule`): **`microvm` recommended** on KVM + local NVMe nodes, `gvisor` fallback on Kind / non-KVM nodes.
3. **Router SPIFFE trust:** Allow only Kabiro Pod's exact SPIFFE identity on `atenet-router`: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
4. **DNS:** Point `<domain>`, `git.<domain>`, and `*.runtime.<domain>` to the `<release>-edge` Service LoadBalancer IP. No separate Ingress Controller or `cert-manager` is required.

## Complete Substrate WorkerPool Manifest (`microvm` vs. `gvisor`)

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate worker pool runtime">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Recommended Production)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Local Kind / Non-KVM)</button>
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
    <p>Switch <code>workerImage</code> and <code>sandboxClasses</code> when running on Kind or nodes without <code>/dev/kvm</code>:</p>
    <pre><code>workerImage: ghcr.io/agent-substrate/substrate/ateworker-gvisor@sha256:fd0c6a46d6c69d485856171e632906e774594bea9d00011a4d7038be3e084a2a
sandboxClasses:
  - name: gvisor</code></pre>
  </div>
</div>

## Production `private-values.yaml`

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>private-values.yaml</span><span>YAML</span></div>
  <pre><code>image: "myregistry.azurecr.io/kabiro@sha256:..."
domain: "factory.example.com"
tls:
  mode: acme
  acme:
    email: "ops@example.com"
    dnsProvider: "azuredns"        # cloudflare, hetzner, route53, gcloud
    credentialsSecret: "dns-creds" # omit when using Workload Identity
edge:
  serviceType: LoadBalancer        # single LoadBalancer for :80, :443, SSH :2222
substrate:
  workspaceConfigurationSecret: "kabiro-native-configuration"
  provisionerTokenSecret: "kabiro-native-provisioner"</code></pre>
</div>

## Install & Verify

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
curl -fsS https://<your-domain>/health/ready
```

## Key Helm Values

| Value | Default / Purpose |
| :--- | :--- |
| `image` | Required immutable `@sha256` Kabiro application image. |
| `domain` | Single source of truth deriving `https://<domain>`, `https://git.<domain>`, `*.runtime.<domain>`, and SSH `<domain>:2222`. |
| `edge.enabled` / `edge.serviceType` | Built-in Traefik v3 edge proxy (`true`, `LoadBalancer` for cloud; `ClusterIP` + `edge.hostPorts=true` for Kind). |
| `tls.mode` | `local`, `acme` (public Let's Encrypt DNS-01 wildcard), or `secret` (operator TLS Secret). |
| `ssh.enabled` / `ssh.port` | Native TCP SSH gateway (`true`, port `2222` on the same LoadBalancer). |
| `postgres.enabled=false` | Point at external managed PostgreSQL (`externalDatabase.existingSecret`). Bundled default runs PostgreSQL 19. |
| `objectStorage.enabled=false` | Point at external managed S3 instead of bundled Garage (`externalObjectStorage.*`). |
| `metrics.serviceMonitor.enabled` | Render Prometheus Operator `ServiceMonitor` scraping internal `/metrics` (`404` on public Edge). |
| `voice.enabled` | Built-in cluster Speech-to-Text (`kabiro-voice`) for offline voice dictation (`voice.replicas <= 1`). |

## Azure AKS Production Checklist

1. Provision AKS with **Kubernetes >= 1.37** and **Azure CNI Powered by Cilium** (for `NetworkPolicy` enforcement).
2. Create two Linux node pools: a control pool for Kabiro + data services, and a dedicated **microVM** runtime pool (`Standard_D8ds_v5` or `D16ds_v5`, tainted `kabiro.dev/role=runtime:NoSchedule`, local NVMe at `/var/lib/ate/snapshots`).
3. Install vanilla Substrate v1.0.1 (`kubectl-ate install`), apply `deploy/substrate/worker-pool.yaml`, and commission Kabiro's SPIFFE identity on `atenet-router`.
4. Install Kabiro via Helm with `tls.mode: acme` and point `<domain>`, `git.<domain>`, and `*.runtime.<domain>` at `kubectl -n kabiro get svc kabiro-edge`.

## External GitHub / GitLab Push Mirrors

To keep GitHub, GitLab, Azure DevOps, or Bitbucket as your organization's downstream Git hub, configure push mirrors under **Settings → Repository mirrors**. Kabiro encrypts mirror tokens in OpenBao and pushes verified commits and tags from internal Forgejo automatically so existing CI/CD and GitOps pipelines run unchanged.

## Stateless Upgrades & Forward DB Migrations

`deploy/kabiro` runs statelessly with `Recreate` (so one active instance owns background sweeps without split-brain) and a `preStop` readiness drain (`rm -f /tmp/kabiro-ready.json && sleep 5`). `packages/db/src/migrate.ts` initializes fresh installations from the Drizzle baseline and reconciles additive upgrades in place. `helm uninstall` retains PVCs and Secrets by design.

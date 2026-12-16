---
title: "Helm Chart & Substrate (microVM)"
description: "Production deployment on AKS, EKS, GKE, Hetzner, or bare metal with recommended Substrate microVM worker pools, Traefik v3 ACME DNS-01 TLS, and RWO-safe upgrades."
section: "reference"
sectionOrder: 3
order: 4
lang: "en"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Read https://kabiro.org/docs/helm-production.md and help me draft private-values.yaml, configure a Substrate microVM worker pool, commission SPIFFE identity on atenet-router, and install Kabiro via Helm."
nextSteps:
  - slug: "security-and-ops"
    title: "Identity, Governance & Backups"
    reason: "Configure optional OIDC/SCIM, 4-role boundaries, and Kubernetes-native backups."
  - slug: "troubleshooting"
    title: "Troubleshooting Runbook"
    reason: "Diagnose SPIFFE identity, ACME DNS-01, or worker pool issues."
---

Kabiro ships as one self-contained, provider-agnostic Helm chart supporting **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner**, and **bare-metal Kubernetes** on `linux/arm64` and `linux/amd64`.

<div class="docs-callout">
  <div class="docs-callout-title">WHY SUBSTRATE RUNS SEPARATELY</div>
  <p>Substrate v1.0.1 is a cluster-wide sandbox operator installed once per cluster on dedicated runtime worker nodes. Keeping it outside Kabiro's Helm chart allows Kabiro itself to run strictly namespace-scoped with <strong>zero cluster-wide RBAC and zero CRDs</strong>.</p>
</div>

## Prerequisites

1. **Kubernetes cluster** (`linux/arm64` or `linux/amd64`) with a dynamic RWO `StorageClass` supporting POSIX permissions and native `PodCertificateRequest` + `ClusterTrustBundle` APIs (on **Azure AKS**, use **Kubernetes >= 1.37**; on self-managed 1.35/1.36 clusters, enable both feature gates).
2. **Official Substrate v1.0.1** installed on a dedicated runtime worker pool (`kabiro.dev/role=runtime:NoSchedule`):
   - **Production Recommended:** Vanilla **`microvm` (`ateworker-microvm`)** on KVM-enabled Linux nodes with local NVMe mounted at `/var/lib/ate/snapshots` (provides `userfaultfd` ~1-3 s warm resume and 3-5x faster `virtio-fs` I/O).
   - **Local / Non-KVM Fallback:** Vanilla **`gvisor` (`ateworker-gvisor`)** when `/dev/kvm` is unavailable.
3. **Router SPIFFE trust:** Allow only Kabiro Pod's exact SPIFFE identity on `atenet-router`: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
4. **DNS:** Point `<domain>`, `git.<domain>`, and `*.runtime.<domain>` to the `<release>-edge` Service LoadBalancer IP. No separate Ingress Controller or `cert-manager` is required.

## Worker Pool Profile (`microvm` vs. `gvisor`)

<div class="docs-tabs" data-tabs data-tab-sync="runtime">
  <div class="docs-tabs-bar" role="tablist" aria-label="Substrate worker pool runtime">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="microvm" aria-selected="true">microVM (Recommended Production)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="gvisor" aria-selected="false">gVisor (Local Kind / Non-KVM)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="microvm">
    <p>Use pinned official <code>ateworker-microvm</code> directly from <code>deploy/substrate/worker-pool.yaml</code> on KVM + local NVMe nodes (e.g. AKS <code>Standard_D8ds_v5</code> / <code>D16ds_v5</code>) with zero custom worker image build required:</p>
    <pre><code>image: ghcr.io/agent-substrate/substrate/ateworker-microvm@sha256:c424bf0ca945bf0b4328d40b2709030f56195e90d7a7599a92b74423769111ab
# Mount local NVMe at /var/lib/ate/snapshots and run shared multi-replica WorkerPools</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="gvisor" hidden>
    <p>Use pinned official <code>ateworker-gvisor</code> with <code>sandboxClasses: [{ name: "gvisor" }]</code> on non-KVM / local Kind clusters:</p>
    <pre><code>image: ghcr.io/agent-substrate/substrate/ateworker-gvisor@sha256:fd0c6a46d6c69d485856171e632906e774594bea9d00011a4d7038be3e084a2a</code></pre>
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
    dnsProvider: "azuredns"        # cloudflare, hetzner, route53, gcloud, ...
    credentialsSecret: "dns-creds" # omit when using Workload Identity
edge:
  serviceType: LoadBalancer        # single LoadBalancer for :80, :443, and SSH :2222
substrate:
  workspaceConfigurationSecret: "kabiro-native-configuration"
  provisionerTokenSecret: "kabiro-native-provisioner"</code></pre>
</div>

## Install & Verify

```sh
mise exec -- kubectl create namespace kabiro
mise exec -- kubectl label namespace kabiro ate.dev/api-access=true
mise exec -- helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
mise exec -- helm test kabiro --namespace kabiro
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
| `voice.enabled` | Built-in cluster Speech-to-Text (`kabiro-voice`) for offline voice dictation. |

## Azure AKS Checklist

1. Provision AKS with **Kubernetes >= 1.37** and **Azure CNI Powered by Cilium** (for `NetworkPolicy` enforcement).
2. Create two Linux node pools: a control pool for Kabiro + data services, and a dedicated **microVM** runtime pool (`Standard_D8ds_v5` or `D16ds_v5`, tainted `kabiro.dev/role=runtime:NoSchedule`, local NVMe at `/var/lib/ate/snapshots`).
3. Install vanilla Substrate v1.0.1 (`kubectl-ate install`), apply `deploy/substrate/worker-pool.yaml`, and commission Kabiro's SPIFFE identity on `atenet-router`.
4. Install Kabiro via Helm with `tls.mode: acme` and point `<domain>`, `git.<domain>`, and `*.runtime.<domain>` at `kubectl -n kabiro get svc kabiro-edge`.

## RWO-Safe Upgrades & Forward DB Migrations

`deploy/kabiro` uses `Recreate` with a `preStop` readiness drain so the old Pod releases the RWO `kabiro-state` claim cleanly before the replacement attaches it. Forward SQL migrations (`0002_*.sql` ff.) execute transactionally under a PostgreSQL advisory lock with SHA-256 verification. `helm uninstall` retains PVCs and Secrets by design.

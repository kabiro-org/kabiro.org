---
title: "Production Helm Chart & Azure AKS"
description: "Deploy Kabiro in production with built-in Traefik v3 edge, Let's Encrypt DNS-01 TLS, Substrate SPIFFE commissioning, and AKS >= 1.37."
section: "operations"
sectionOrder: 4
order: 1
lang: "en"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Read https://kabiro.org/docs/helm-production.md and help me draft private-values.yaml, commission Substrate SPIFFE identity on atenet-router, and install Kabiro via Helm."
---

Kabiro ships as one self-contained, provider-agnostic Helm chart supporting **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner**, and **bare-metal Kubernetes** on `linux/arm64` and `linux/amd64`.

> **Why Substrate runs separately:** Substrate v1.0.1 is a cluster-wide sandbox runtime operator (installed once per cluster on dedicated gVisor worker nodes). Keeping it outside Kabiro's Helm chart allows Kabiro itself to run strictly namespace-scoped with **zero cluster-wide RBAC and zero CRDs** (see [Overview & Architecture](/docs/)).

## Prerequisites & Substrate Commissioning

1. **Kubernetes Cluster:** Linux `arm64` or `amd64` control-plane nodes with a dynamic RWO `StorageClass` supporting POSIX permissions.
2. **Projected Identity APIs:** Cluster support for `PodCertificateRequest` and `ClusterTrustBundle`. On **Azure AKS**, use **Kubernetes >= 1.37** (both APIs are enabled by default).
3. **Official Substrate v1.0.1:** Installed on a dedicated **gVisor** runtime worker pool (`kabiro.dev/role=runtime:NoSchedule`, see `deploy/substrate/worker-pool.yaml`).
4. **Commission Kabiro's SPIFFE Identity on `atenet-router`:**
   - Allow **only** Kabiro Pod's exact SPIFFE identity on the Substrate Router:
     `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`
   - Never admit Project/Workspace identities or borrow `ate-system/atenet-client` credentials.
   - Supply two Kubernetes Secrets in the Kabiro namespace:
     - `substrate.workspaceConfigurationSecret` (holding Substrate API/Atespace `configuration.json`)
     - `substrate.provisionerTokenSecret` (holding the separately rotated global Owner token)
5. **DNS Records:** Point three DNS records at the `<release>-edge` Service LoadBalancer IP: `<domain>`, `git.<domain>`, and `*.runtime.<domain>`. No separate Ingress Controller or `cert-manager` is required.

## Production `private-values.yaml`

```yaml
image: "myregistry.azurecr.io/kabiro@sha256:..."
domain: "factory.example.com"
tls:
  mode: acme
  acme:
    email: "ops@example.com"
    dnsProvider: "azuredns"        # cloudflare, hetzner, route53, gcloud, ...
    credentialsSecret: "dns-creds" # omit when using Workload Identity
edge:
  serviceType: LoadBalancer        # single LoadBalancer for 80, 443, and SSH 2222
substrate:
  workspaceConfigurationSecret: "kabiro-native-configuration"
  provisionerTokenSecret: "kabiro-native-provisioner"
```

With `tls.mode: acme`, the built-in namespace-scoped **Traefik v3** edge (zero cluster RBAC, zero CRDs) issues and renews public Let's Encrypt wildcard certificates (`<domain>`, `git.<domain>`, `*.runtime.<domain>`) automatically via DNS-01.

## Install & Verify

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
helm test kabiro --namespace kabiro
```

## Key Helm Values Reference

| Value | Default / Purpose |
| :--- | :--- |
| `image` | Required immutable `@sha256` Kabiro application image. |
| `domain` | Single source of truth deriving `https://<domain>`, `https://git.<domain>`, `*.runtime.<domain>`, and SSH `<domain>:2222`. |
| `edge.enabled` / `edge.serviceType` | Built-in Traefik v3 edge proxy (`true`, `LoadBalancer` for cloud; `ClusterIP` + `edge.hostPorts=true` for Kind). |
| `tls.mode` | `local` (installation CA), `acme` (Let's Encrypt DNS-01 wildcard), or `secret` (operator TLS Secret). |
| `ssh.enabled` / `ssh.port` | Native TCP SSH gateway (default `true`, port `2222`, automatically fronted by `edge`). |
| `substrate.workspaceConfigurationSecret` | Secret holding Substrate API/Atespace configuration. |
| `substrate.provisionerTokenSecret` | Secret holding the separately rotated global Owner token. |
| `postgres.enabled=false` + `externalDatabase.existingSecret` | Point at managed PostgreSQL (Azure Flexible Server, RDS, Cloud SQL). |
| `objectStorage.enabled=false` + `externalObjectStorage.*` | Point at managed S3 instead of bundled Garage S3. |
| `metrics.serviceMonitor.enabled` | Render a Prometheus Operator `ServiceMonitor` scraping `<release>-internal:3000/metrics` (`404` on public edge). |
| `voice.enabled` | Built-in cluster Speech-to-Text (`kabiro-voice`) for offline browser dictation. |

## Azure AKS (>= 1.37) Checklist

1. Provision AKS on **Kubernetes >= 1.37** with Azure CNI Powered by Cilium (for `NetworkPolicy` enforcement).
2. Create two Linux node pools: a control pool for Kabiro + data services, and a dedicated **gVisor** runtime worker pool.
3. Install Substrate v1.0.1 (`kubectl-ate install`, gVisor profile) and allow `spiffe://cluster.local/ns/kabiro/sa/kabiro` on `atenet-router`.
4. Install Kabiro with `domain`, `tls.mode: acme`, and `edge.serviceType: LoadBalancer`, then point DNS at `kubectl -n kabiro get svc kabiro-edge`.

## RWO-Safe Upgrades & Migrations

- `deploy/kabiro` uses `Recreate` with a `preStop` readiness drain (`rm -f /tmp/kabiro-ready.json && sleep 3`) so `kabiro-state` releases cleanly without Multi-Attach deadlocks.
- Forward database migrations (`packages/db/migrations/`) execute transactionally under a PostgreSQL advisory lock with SHA-256 verification.

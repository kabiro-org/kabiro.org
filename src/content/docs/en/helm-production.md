---
title: "Production Helm Chart & Azure AKS"
description: "Deploy Kabiro in production with built-in Traefik v3 edge, automatic Let's Encrypt DNS-01 wildcard TLS, TCP SSH, and AKS >= 1.37 guidance."
section: "operations"
sectionOrder: 4
order: 1
lang: "en"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
---

Kabiro ships as one self-contained, provider-agnostic Helm chart supporting **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner**, and **bare-metal Kubernetes** on `linux/arm64` and `linux/amd64`.

## Prerequisites

- **Kubernetes cluster** with Linux `arm64` or `amd64` control-plane nodes and a dynamic RWO `StorageClass` supporting POSIX permissions.
- **Official Substrate v1.0.1** installed on a dedicated **gVisor** runtime worker pool (`kabiro.dev/role=runtime:NoSchedule`, see `deploy/substrate/worker-pool.yaml`).
- **Projected Identities (`PodCertificateRequest` & `ClusterTrustBundle`):** On **Azure AKS**, use **Kubernetes >= 1.37** where both APIs are enabled by default. Commission Kabiro's exact SPIFFE identity on `atenet-router`.
- **DNS:** Point three records at the `<release>-edge` LoadBalancer IP: `<domain>`, `git.<domain>`, and `*.runtime.<domain>`. No separate Ingress Controller or `cert-manager` is required.

## Production `private-values.yaml` Example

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

With `tls.mode: acme`, the built-in namespace-scoped **Traefik v3** edge automatically issues and renews public Let's Encrypt wildcard certificates (`<domain>`, `git.<domain>`, `*.runtime.<domain>`).

## Install & Verify

```sh
mise exec -- kubectl create namespace kabiro
mise exec -- kubectl label namespace kabiro ate.dev/api-access=true
mise exec -- helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
mise exec -- helm test kabiro --namespace kabiro
```

## Azure AKS (>= 1.37) Checklist

1. Provision AKS on **Kubernetes >= 1.37** with Azure CNI Powered by Cilium (for `NetworkPolicy` enforcement).
2. Create two Linux node pools: a control pool for Kabiro + data services and a dedicated **gVisor** runtime pool.
3. Install Substrate v1.0.1 (`kubectl-ate install`, gVisor profile) and commission Kabiro's SPIFFE identity on `atenet-router`.
4. Install Kabiro with `domain`, `tls.mode: acme`, and `edge.serviceType: LoadBalancer`, then point DNS at `kubectl -n kabiro get svc kabiro-edge`.

## Upgrades & External Data Services

- **External PostgreSQL / S3:** Set `postgres.enabled=false` + `externalDatabase.existingSecret` or `objectStorage.enabled=false` + `externalObjectStorage.*` to use managed cloud databases or buckets.
- **RWO-Safe Upgrades:** `deploy/kabiro` uses `Recreate` with a `preStop` readiness drain so `kabiro-state` releases cleanly without multi-attach deadlocks. Forward database migrations (`packages/db/migrations/`) execute transactionally under a PostgreSQL advisory lock with SHA-256 checks.
- **Prometheus Metrics:** Enable `metrics.serviceMonitor.enabled=true` to scrape internal `<release>-internal:3000/metrics` (`404` on public edge).

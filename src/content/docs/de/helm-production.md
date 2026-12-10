---
title: "Production Helm Chart & Azure AKS"
description: "Kabiro produktiv deployen mit integriertem Traefik v3 Edge, automatischem Let's Encrypt DNS-01 Wildcard-TLS, TCP-SSH und AKS-≥1.37-Checkliste."
section: "operations"
sectionOrder: 4
order: 1
lang: "de"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
---

Kabiro erscheint als eigenständiges, anbieterunabhängiges Helm-Chart für **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner** und **Bare-Metal-Kubernetes** auf `linux/arm64` und `linux/amd64`.

## Voraussetzungen

- **Kubernetes-Cluster** mit Linux-`arm64`- oder `amd64`-Control-Plane-Nodes und dynamischer RWO-`StorageClass` mit POSIX-Rechten.
- **Offizielles Substrate v1.0.1** auf einem dedizierten **gVisor**-Runtime-Worker-Pool (`kabiro.dev/role=runtime:NoSchedule`, siehe `deploy/substrate/worker-pool.yaml`).
- **Projected Identities (`PodCertificateRequest` & `ClusterTrustBundle`):** Nutzen Sie auf **Azure AKS** **Kubernetes >= 1.37**, wo beide APIs standardmäßig aktiv sind. Geben Sie Kabiros exakte SPIFFE-Identität auf dem `atenet-router` frei.
- **DNS:** Richten Sie drei DNS-Einträge auf die LoadBalancer-IP von `<release>-edge` ein: `<domain>`, `git.<domain>` und `*.runtime.<domain>`. Ein separater Ingress-Controller oder `cert-manager` ist nicht erforderlich.

## Beispiel für `private-values.yaml` in Produktion

```yaml
image: "myregistry.azurecr.io/kabiro@sha256:..."
domain: "factory.example.com"
tls:
  mode: acme
  acme:
    email: "ops@example.com"
    dnsProvider: "azuredns"        # cloudflare, hetzner, route53, gcloud, ...
    credentialsSecret: "dns-creds" # bei Workload Identity weglassen
edge:
  serviceType: LoadBalancer        # ein LoadBalancer für 80, 443 und SSH 2222
substrate:
  workspaceConfigurationSecret: "kabiro-native-configuration"
  provisionerTokenSecret: "kabiro-native-provisioner"
```

Mit `tls.mode: acme` stellt der integrierte, namespace-gescopete **Traefik-v3**-Edge automatisch öffentliche Let's-Encrypt-Wildcard-Zertifikate (`<domain>`, `git.<domain>`, `*.runtime.<domain>`) aus und erneuert sie selbstständig.

## Installation & Prüfung

```sh
mise exec -- kubectl create namespace kabiro
mise exec -- kubectl label namespace kabiro ate.dev/api-access=true
mise exec -- helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
mise exec -- helm test kabiro --namespace kabiro
```

## Azure-AKS-Checkliste (>= 1.37)

1. AKS mit **Kubernetes >= 1.37** und Azure CNI Powered by Cilium (für `NetworkPolicy`-Durchsetzung) bereitstellen.
2. Zwei Linux-Node-Pools anlegen: einen Control-Pool für Kabiro + Datendienste und einen dedizierten **gVisor**-Runtime-Pool.
3. Substrate v1.0.1 (`kubectl-ate install`, gVisor-Profil) installieren und Kabiros SPIFFE-Identität auf dem `atenet-router` freigeben.
4. Kabiro mit `domain`, `tls.mode: acme` und `edge.serviceType: LoadBalancer` installieren und DNS auf `kubectl -n kabiro get svc kabiro-edge` zeigen lassen.

## Upgrades & externe Datendienste

- **Externes PostgreSQL / S3:** Über `postgres.enabled=false` + `externalDatabase.existingSecret` bzw. `objectStorage.enabled=false` + `externalObjectStorage.*` binden Sie verwaltete Cloud-Datenbanken oder Buckets an.
- **RWO-sichere Upgrades:** `deploy/kabiro` nutzt `Recreate` mit `preStop`-Drain, sodass `kabiro-state` ohne Multi-Attach-Deadlocks übergeben wird. Forward-Migrationen (`packages/db/migrations/`) laufen transaktional unter einem PostgreSQL-Advisory-Lock mit SHA-256-Prüfung.
- **Prometheus-Metriken:** Aktivieren Sie `metrics.serviceMonitor.enabled=true` für das interne Scraping von `<release>-internal:3000/metrics` (`404` am öffentlichen Edge).

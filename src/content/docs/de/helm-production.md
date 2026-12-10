---
title: "Production Helm Chart & Azure AKS"
description: "Kabiro produktiv deployen mit integriertem Traefik v3 Edge, Let's Encrypt DNS-01 TLS, Substrate-SPIFFE-Freigabe und AKS >= 1.37."
section: "operations"
sectionOrder: 4
order: 1
lang: "de"
slugKey: "helm-production"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/helm-production.md und hilf mir beim Erstellen von private-values.yaml, der SPIFFE-Freigabe auf atenet-router und der Helm-Installation."
---

Kabiro wird als eigenständiges, anbieterunabhängiges Helm-Chart ausgeliefert und unterstützt **Azure AKS**, **AWS EKS**, **Google GKE**, **Hetzner** und **Bare-Metal-Kubernetes** auf `linux/arm64` und `linux/amd64`.

> **Warum Substrate separat läuft:** Substrate v1.0.1 ist ein clusterweiter Sandbox-Runtime-Operator (einmalig pro Cluster auf dedizierten gVisor-Worker-Nodes installiert). Dadurch bleibt Kabiros eigenes Helm-Chart strikt namespace-gescopet mit **null Cluster-RBAC und null CRDs** (siehe [Überblick & Architektur](/de/docs/)).

## Voraussetzungen & Substrate-Einrichtung

1. **Kubernetes-Cluster:** Linux-`arm64`- oder `amd64`-Control-Plane-Nodes mit dynamischer RWO-`StorageClass` und POSIX-Rechten.
2. **Projected-Identity-APIs:** Cluster-Unterstützung für `PodCertificateRequest` und `ClusterTrustBundle`. Nutzen Sie auf **Azure AKS** **Kubernetes >= 1.37** (beide APIs standardmäßig aktiv).
3. **Offizielles Substrate v1.0.1:** Installiert auf einem dedizierten **gVisor**-Runtime-Worker-Pool (`kabiro.dev/role=runtime:NoSchedule`, siehe `deploy/substrate/worker-pool.yaml`).
4. **Kabiro-SPIFFE-Identität auf `atenet-router` freigeben:**
   - Erlauben Sie **ausschließlich** die exakte SPIFFE-Identität des Kabiro-Pods auf dem Substrate-Router:
     `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`
   - Lassen Sie niemals Projekt-/Workspace-Identitäten zu und teilen Sie keine `ate-system/atenet-client`-Credentials.
   - Stellen Sie zwei Kubernetes-Secrets im Kabiro-Namespace bereit:
     - `substrate.workspaceConfigurationSecret` (enthält Substrate-API/Atespace `configuration.json`)
     - `substrate.provisionerTokenSecret` (enthält den separat rotierten globalen Owner-Token)
5. **DNS-Einträge:** Richten Sie drei DNS-Einträge auf die LoadBalancer-IP von `<release>-edge` ein: `<domain>`, `git.<domain>` und `*.runtime.<domain>`. Ein separater Ingress-Controller oder `cert-manager` ist nicht erforderlich.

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

Mit `tls.mode: acme` stellt der eingebaute, namespace-gescopete **Traefik-v3**-Edge (null Cluster-RBAC, null CRDs) automatisch öffentliche Let's-Encrypt-Wildcard-Zertifikate (`<domain>`, `git.<domain>`, `*.runtime.<domain>`) über DNS-01 aus und erneuert sie selbstständig.

## Installation & Prüfung

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
helm test kabiro --namespace kabiro
```

## Wichtige Helm-Values im Überblick

| Value | Standard / Zweck |
| :--- | :--- |
| `image` | Erforderliches unveränderliches `@sha256`-Kabiro-Image. |
| `domain` | Zentrale Quelle für `https://<domain>`, `https://git.<domain>`, `*.runtime.<domain>` und SSH `<domain>:2222`. |
| `edge.enabled` / `edge.serviceType` | Integrierter Traefik-v3-Edge-Proxy (`true`, `LoadBalancer` für Cloud; `ClusterIP` + `edge.hostPorts=true` für Kind). |
| `tls.mode` | `local` (Installations-CA), `acme` (Let's Encrypt DNS-01 Wildcard) oder `secret` (eigenes TLS-Secret). |
| `ssh.enabled` / `ssh.port` | Natives TCP-SSH-Gateway (Standard `true`, Port `2222`, automatisch hinter `edge`). |
| `substrate.workspaceConfigurationSecret` | Secret mit Substrate-API/Atespace-Konfiguration. |
| `substrate.provisionerTokenSecret` | Secret mit separat rotiertem globalem Owner-Token. |
| `postgres.enabled=false` + `externalDatabase.existingSecret` | Anbindung an verwaltetes PostgreSQL (Azure Flexible Server, RDS, Cloud SQL). |
| `objectStorage.enabled=false` + `externalObjectStorage.*` | Anbindung an verwaltetes S3 statt gebündeltem Garage S3. |
| `metrics.serviceMonitor.enabled` | Erstellt einen Prometheus-Operator-`ServiceMonitor` für `<release>-internal:3000/metrics` (`404` am öffentlichen Edge). |
| `voice.enabled` | Eingebautes cluster-lokales Speech-to-Text (`kabiro-voice`) für Offline-Diktat im Browser. |

## Azure-AKS-Checkliste (>= 1.37)

1. AKS mit **Kubernetes >= 1.37** und Azure CNI Powered by Cilium (für `NetworkPolicy`-Durchsetzung) bereitstellen.
2. Zwei Linux-Node-Pools anlegen: einen Control-Pool für Kabiro + Datendienste und einen dedizierten **gVisor**-Runtime-Worker-Pool.
3. Substrate v1.0.1 (`kubectl-ate install`, gVisor-Profil) installieren und `spiffe://cluster.local/ns/kabiro/sa/kabiro` auf dem `atenet-router` freigeben.
4. Kabiro mit `domain`, `tls.mode: acme` und `edge.serviceType: LoadBalancer` installieren und DNS auf `kubectl -n kabiro get svc kabiro-edge` setzen.

## RWO-sichere Upgrades & Migrationen

- `deploy/kabiro` nutzt `Recreate` mit `preStop`-Readiness-Drain (`rm -f /tmp/kabiro-ready.json && sleep 3`), damit `kabiro-state` ohne Multi-Attach-Deadlocks übergeben wird.
- Forward-Datenbankmigrationen (`packages/db/migrations/`) laufen transaktional unter einem PostgreSQL-Advisory-Lock mit SHA-256-Prüfung.

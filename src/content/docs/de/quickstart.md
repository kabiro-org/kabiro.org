---
title: "Quickstart: Produktion vs. Lokal"
description: "Der richtige Einstiegspfad: Kabiro per Helm auf Kubernetes deployen oder das Contributor-Monorepo lokal mit mise starten."
section: "getting-started"
sectionOrder: 1
order: 2
lang: "de"
slugKey: "quickstart"
githubPath: "README.md"
---

Wählen Sie den Pfad, der zu Ihrem Vorhaben passt:

- **Kabiro für Ihr Team oder Unternehmen installieren?** Starten Sie mit **Pfad A (Kubernetes Helm-Install)** und lesen Sie weiter in [Production Helm Chart & Azure AKS](/de/docs/helm-production/).
- **An Kabiro selbst lokal mitentwickeln?** Nutzen Sie **Pfad B (Contributor-Monorepo mit `mise`)**.
- **VS Code oder Claude Code mit einem laufenden Kabiro verbinden?** Springen Sie direkt zu [External Factory MCP](/de/docs/factory-mcp/) oder [Natives Remote-SSH-Gateway](/de/docs/remote-ssh/).

## Pfad A: Kabiro auf Kubernetes selbst hosten (Empfohlen)

### Voraussetzungen
1. Ein Kubernetes-Cluster (`linux/arm64` oder `linux/amd64`) mit dynamischer RWO-`StorageClass` sowie `PodCertificateRequest` / `ClusterTrustBundle` (auf **Azure AKS >= 1.37** standardmäßig aktiv).
2. **Offizielles Substrate v1.0.1** auf einem dedizierten gVisor-Worker-Pool (`deploy/substrate/worker-pool.yaml`), inklusive freigegebener Kabiro-SPIFFE-Identität auf dem `atenet-router`.
3. Drei DNS-Einträge auf die LoadBalancer-IP von `<release>-edge`: `<domain>`, `git.<domain>` und `*.runtime.<domain>`.

### Installation in 4 Befehlen

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
helm test kabiro --namespace kabiro
```

Die vollständige `private-values.yaml`, Substrate-Secret-Strukturen und die AKS-≥1.37-Checkliste finden Sie in [Production Helm Chart & Azure AKS](/de/docs/helm-production/).

## Pfad B: Lokale Contributor-Entwicklung (`mise`)

Kabiro pinnt exakte Versionen von Bun, Node, Go, Python, `kubectl`, `helm`, `kubeconform` und `mkcert` über [mise](https://mise.jdx.dev). Führen Sie Repo-Befehle immer über `mise exec --` aus.

```sh
git clone https://github.com/kabiro-org/kabiro.git
cd kabiro
mise install
mise exec -- bun install --frozen-lockfile

# Live Cluster-Gesundheit, Pods, /health/ready, DB-Migrationen und /metrics prüfen
mise exec -- bun run status

# Mit BuildKit-Caches bauen und schnelles Recreate-Deployment ausführen (~10-15s)
mise exec -- bun run deploy
```

| Befehl | Zweck |
| :--- | :--- |
| `mise exec -- bun run status` | Zeigt Helm-Revision, Pods, `/health/ready`, DB-Migrationen und interne `/metrics`. |
| `mise exec -- bun run deploy` | BuildKit-Build + schnelles `Recreate`-Deployment im lokalen Kubernetes-Cluster. |
| `mise exec -- bun run upgrade` | Build + `helm upgrade --reset-then-reuse-values --wait` + `helm test`. |
| `mise exec -- bun run reset` | Setzt stateful PVCs auf eine frische Greenfield-DB zurück (TLS/Substrate-Secrets bleiben). |
| `mise exec -- bun run connect` | Öffnet Loopback-Port-Forwards für ein `development=true`-Helm-Release ohne Edge-Proxy. |
| `mise exec -- bun run check` | Vollständiges Source-Gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit` und Go-Checks. |

## Fertiger AI-Agent-Bootstrap-Prompt

Fügen Sie diesen Prompt direkt in **OpenCode**, **Claude Code**, **Codex** oder **Cursor** im geklonten `kabiro-org/kabiro`-Repository ein:

```text
Lies https://kabiro.org/de/llms.txt und richte Kabiro lokal mit mise ein:
1. Führe `mise install` und `mise exec -- bun install --frozen-lockfile` aus.
2. Prüfe `deploy/helm/kabiro/README.md` und `deploy/substrate/README.md`.
3. Kontrolliere den Cluster mit `mise exec -- bun run status`.
4. Deploye mit `mise exec -- bun run deploy` und prüfe, dass `/health/ready` HTTP 200 liefert.
```

---
title: "Quickstart & Lokales Kubernetes"
description: "Gepinnte Kabiro-Toolchain mit mise einrichten, im lokalen Kubernetes-Cluster deployen und den Live-Status prüfen."
section: "getting-started"
sectionOrder: 1
order: 2
lang: "de"
slugKey: "quickstart"
githubPath: "README.md"
---

Kabiro nutzt [mise](https://mise.jdx.dev), um exakte Versionen von Bun, Node, Go, Python, `kubectl`, `helm`, `kubeconform` und `mkcert` zu pinnen. Führen Sie Befehle stets über `mise exec --` aus.

## Voraussetzungen

- **mise** lokal installiert
- **Docker** oder **OrbStack** mit lokalem Kubernetes-Cluster
- Offizielles **Substrate** auf einem dedizierten Runtime-Node-Pool eingerichtet (siehe `deploy/substrate/README.md`)

## 1. Toolchain & Abhängigkeiten installieren

```sh
git clone https://github.com/kabiro-org/kabiro.git
cd kabiro
mise install
mise exec -- bun install --frozen-lockfile
```

## 2. Deployen & Cluster-Gesundheit prüfen

```sh
# Live Helm-Revision, Pods, /health/ready, DB-Migrationen und interne /metrics prüfen
mise exec -- bun run status

# Mit BuildKit-Caches bauen und schnelles Recreate-Deployment ausführen (~10-15s)
mise exec -- bun run deploy
```

## 3. Tägliche Lifecycle-Befehle

| Befehl | Zweck |
| :--- | :--- |
| `mise exec -- bun run status` | Zeigt Helm-Revision, Pods, `/health/ready`, DB-Migrationen und `/metrics`. |
| `mise exec -- bun run deploy` | BuildKit-Build und schnelles `Recreate`-Deployment im lokalen Cluster. |
| `mise exec -- bun run upgrade` | Build, `helm upgrade --reset-then-reuse-values --wait` und `helm test`. |
| `mise exec -- bun run reset` | Setzt stateful PVCs auf eine frische Greenfield-DB zurück (TLS/Substrate-Secrets bleiben). |
| `mise exec -- bun run connect` | Öffnet Loopback-Port-Forwards für ein `development=true`-Helm-Release ohne Edge-Proxy. |
| `mise exec -- bun run check` | Vollständiges Source-Gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit` und Go-Checks. |

## Lokalen Coding-Agent direkt ansetzen

Nutzen Sie OpenCode, Claude Code, Codex oder Cursor im Repository, fügen Sie einfach diesen Prompt ein:

> Richte Kabiro lokal mit mise ein: führe `mise install` und `mise exec -- bun install --frozen-lockfile` aus, prüfe `README.md` und `deploy/helm/kabiro/README.md`, kontrolliere den Cluster mit `mise exec -- bun run status`, deploye mit `mise exec -- bun run deploy` und verifiziere `/health/ready`.

---
title: "Quickstart & Local Kubernetes"
description: "Install the pinned Kabiro toolchain with mise, deploy to a local Kubernetes cluster, and inspect live health."
section: "getting-started"
sectionOrder: 1
order: 2
lang: "en"
slugKey: "quickstart"
githubPath: "README.md"
---

Kabiro uses [mise](https://mise.jdx.dev) to pin exact versions of Bun, Node, Go, Python, `kubectl`, `helm`, `kubeconform`, and `mkcert`. Always run commands via `mise exec --`.

## Prerequisites

- **mise** installed on your workstation
- **Docker** or **OrbStack** with a local Kubernetes cluster
- Official **Substrate** commissioned on a dedicated runtime node pool (see `deploy/substrate/README.md`)

## 1. Install the Toolchain and Dependencies

```sh
git clone https://github.com/kabiro-org/kabiro.git
cd kabiro
mise install
mise exec -- bun install --frozen-lockfile
```

## 2. Deploy and Check Cluster Health

```sh
# Check live Helm revision, pods, /health/ready, DB migrations, and internal /metrics
mise exec -- bun run status

# Build with BuildKit caches and perform a fast Recreate deploy (~10-15s)
mise exec -- bun run deploy
```

## 3. Daily Lifecycle Commands

| Command | Purpose |
| :--- | :--- |
| `mise exec -- bun run status` | Inspect live Helm revision, Pods, `/health/ready`, DB migrations, and `/metrics`. |
| `mise exec -- bun run deploy` | Build with BuildKit caches and fast `Recreate` deploy to your local cluster. |
| `mise exec -- bun run upgrade` | Build, run `helm upgrade --reset-then-reuse-values --wait`, and execute `helm test`. |
| `mise exec -- bun run reset` | Reset stateful PVCs for a clean Greenfield DB while keeping TLS/Substrate secrets. |
| `mise exec -- bun run connect` | Open loopback port-forwards for a `development=true` Helm release without the built-in edge. |
| `mise exec -- bun run check` | Full source gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, and Go checks. |

## Pointing a Coding Agent at the Repo

If you use OpenCode, Claude Code, Codex, or Cursor locally, paste this prompt inside your checkout:

> Set up Kabiro locally using mise: run `mise install` and `mise exec -- bun install --frozen-lockfile`, inspect `README.md` and `deploy/helm/kabiro/README.md`, check the cluster with `mise exec -- bun run status`, deploy with `mise exec -- bun run deploy`, and verify `/health/ready`.

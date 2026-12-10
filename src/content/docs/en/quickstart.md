---
title: "Quickstart: Production vs. Local Dev"
description: "Choose the right starting path: deploy Kabiro on Kubernetes with Helm, or run the contributor monorepo locally with mise."
section: "getting-started"
sectionOrder: 1
order: 2
lang: "en"
slugKey: "quickstart"
githubPath: "README.md"
---

Choose the path that matches what you are doing right now:

- **Installing Kabiro for your team or company?** Start with **Path A (Kubernetes Helm Install)** below and continue to [Production Helm Chart & Azure AKS](/docs/helm-production/).
- **Developing Kabiro itself locally?** Use **Path B (Contributor Monorepo with `mise`)**.
- **Connecting VS Code or Claude Code to an existing Kabiro installation?** Jump straight to [External Factory MCP](/docs/factory-mcp/) or [Native Remote-SSH Gateway](/docs/remote-ssh/).

## Path A: Self-Host Kabiro on Kubernetes (Recommended)

### Prerequisites
1. A Kubernetes cluster (`linux/arm64` or `linux/amd64`) with a dynamic RWO `StorageClass` and `PodCertificateRequest` / `ClusterTrustBundle` support (enabled by default on **Azure AKS >= 1.37**).
2. **Official Substrate v1.0.1** installed on a dedicated gVisor worker pool (`deploy/substrate/worker-pool.yaml`), with Kabiro's SPIFFE identity commissioned on `atenet-router`.
3. Three DNS records pointing to the `<release>-edge` LoadBalancer IP: `<domain>`, `git.<domain>`, and `*.runtime.<domain>`.

### Install in 4 Commands

```sh
kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true
helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
helm test kabiro --namespace kabiro
```

See [Production Helm Chart & Azure AKS](/docs/helm-production/) for the exact `private-values.yaml`, Substrate secret structures, and AKS >= 1.37 commissioning steps.

## Path B: Local Contributor Development (`mise`)

Kabiro pins exact versions of Bun, Node, Go, Python, `kubectl`, `helm`, `kubeconform`, and `mkcert` via [mise](https://mise.jdx.dev). Always invoke repo commands through `mise exec --`.

```sh
git clone https://github.com/kabiro-org/kabiro.git
cd kabiro
mise install
mise exec -- bun install --frozen-lockfile

# Check live local cluster health, pods, /health/ready, DB migrations, and /metrics
mise exec -- bun run status

# Build with BuildKit caches and perform a fast Recreate deploy (~10-15s)
mise exec -- bun run deploy
```

| Command | Purpose |
| :--- | :--- |
| `mise exec -- bun run status` | Print live Helm revision, Pods, `/health/ready`, DB migration status, and internal `/metrics`. |
| `mise exec -- bun run deploy` | BuildKit cached build + fast `Recreate` deploy to your local Kubernetes cluster. |
| `mise exec -- bun run upgrade` | Build + `helm upgrade --reset-then-reuse-values --wait` + `helm test`. |
| `mise exec -- bun run reset` | Reset stateful PVCs for a fresh Greenfield DB while keeping TLS/Substrate secrets. |
| `mise exec -- bun run connect` | Keep loopback port-forwards open for a `development=true` Helm release without edge proxy. |
| `mise exec -- bun run check` | Full source gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, and Go checks. |

## Ready-to-Paste AI-Agent Bootstrap Prompt

Paste this directly into **OpenCode**, **Claude Code**, **Codex**, or **Cursor** inside a clone of `kabiro-org/kabiro`:

```text
Read https://kabiro.org/llms.txt and deploy Kabiro locally using mise:
1. Run `mise install` and `mise exec -- bun install --frozen-lockfile`.
2. Inspect `deploy/helm/kabiro/README.md` and `deploy/substrate/README.md`.
3. Check the cluster with `mise exec -- bun run status`.
4. Deploy with `mise exec -- bun run deploy` and verify `/health/ready` returns 200.
```

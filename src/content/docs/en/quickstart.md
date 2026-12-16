---
title: "Quickstart (Local & Cluster)"
description: "Install pinned toolchains via mise, verify Substrate, deploy Kabiro, and confirm /health/ready returns HTTP 200."
section: "start"
sectionOrder: 1
order: 2
lang: "en"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/docs/quickstart.md and set up Kabiro locally using mise: run mise install, bun install --frozen-lockfile, bun run status, bun run deploy, and verify /health/ready."
nextSteps:
  - slug: "import-repo"
    title: "Adopt an Existing Repo"
    reason: "Connect your first real repository with 3 declarative files."
  - slug: "helm-production"
    title: "Helm Chart & Substrate (microVM)"
    reason: "Move to production on AKS, EKS, GKE, Hetzner, or bare metal."
---

Get a running Kabiro installation and a verified `/health/ready` response in minutes.

## Prerequisites

- **[mise](https://mise.jdx.dev):** Installs pinned Bun, Node 26, Go 1.27, Python, `kubectl`, `helm`, `kubeconform`, and `mkcert`.
- **Kubernetes cluster** with **official Substrate v1.0.1** commissioned on a runtime worker pool:
  - **Production (Recommended):** KVM-enabled Linux nodes with local NVMe running vanilla `ateworker-microvm` (`deploy/substrate/worker-pool.yaml`).
  - **Local Kind / Non-KVM:** `ateworker-gvisor` worker pool.
- **Kabiro SPIFFE identity** allowed on `atenet-router` (`spiffe://cluster.local/ns/<namespace>/sa/<service-account>`).

## Choose Your Setup Path

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Setup path">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="manual" aria-selected="true">Manual with mise</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="agent" aria-selected="false">Via Coding Agent</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="helm" aria-selected="false">Helm Release (Cluster)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="manual">
    <p>Clone <code>kabiro-org/kabiro</code> and invoke all commands through <code>mise exec --</code> so pinned versions match CI:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

# 1. Install pinned toolchain and dependencies
mise install
mise exec -- bun install --frozen-lockfile

# 2. Inspect live cluster health, pods, DB migrations &amp; internal metrics
mise exec -- bun run status

# 3. Build with BuildKit caches and fast Recreate deploy (~10-15s)
mise exec -- bun run deploy</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="agent" hidden>
    <p>Paste this into <strong>OpenCode</strong>, <strong>Claude Code</strong>, <strong>Codex</strong>, or <strong>Cursor</strong> inside a clone of <code>kabiro-org/kabiro</code>:</p>
    <pre><code>Read https://kabiro.org/docs/quickstart.md and set up Kabiro locally using mise:
1. Run `mise install` and `mise exec -- bun install --frozen-lockfile`.
2. Check cluster health with `mise exec -- bun run status`.
3. Deploy with `mise exec -- bun run deploy` and verify `/health/ready` returns 200.</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="helm" hidden>
    <p>Deploy directly into a dedicated namespace with your <code>private-values.yaml</code>:</p>
    <pre><code>mise exec -- kubectl create namespace kabiro
mise exec -- kubectl label namespace kabiro ate.dev/api-access=true
mise exec -- helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro --values private-values.yaml \
  --wait --timeout 10m
mise exec -- helm test kabiro --namespace kabiro</code></pre>
  </div>
</div>

## Verify Readiness

Confirm pods are healthy and `/health/ready` responds with HTTP `200`:

```sh
mise exec -- bun run status
curl -fsS https://<your-domain>/health/ready
```

Need loopback port-forwards for a `development=true` local Helm release without public DNS? Run `mise exec -- bun run connect`.

## Everyday Development & Verification Commands

| Command | Purpose |
| :--- | :--- |
| `mise exec -- bun run deploy` | BuildKit cached build and fast `Recreate` deploy to local Kubernetes. |
| `mise exec -- bun run upgrade` | Build, `helm upgrade --reset-then-reuse-values --wait` (forward DB migrations), and `helm test`. |
| `mise exec -- bun run reset` | Reset stateful PVCs for a clean Greenfield DB while keeping voice cache and TLS/Substrate Secrets. |
| `mise exec -- bun run check` | Full source gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, `connector:check`, and `substrate:check`. |
| `mise exec -- bun run test:controllers` | PostgreSQL 19 controller and integration test suite. |
| `mise exec -- bun run test:browser` | Playwright end-to-end UI journey suite. |

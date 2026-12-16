---
title: "Deploy & First Ticket (0 -> 1)"
description: "Go from a Kubernetes cluster to your first verified Ticket, or run the local mise contributor workflow."
section: "start"
sectionOrder: 1
order: 2
lang: "en"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/docs/quickstart.md and https://kabiro.org/docs/helm-production.md, then guide me step-by-step from Substrate install through Helm install and /health/ready verification."
nextSteps:
  - slug: "import-repo"
    title: "Walkthrough: Adopt an Existing Repo"
    reason: "Connect your own Node, Bun, or Python repository with a pre-baked work image."
  - slug: "helm-production"
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Full production values, AKS >= 1.37 checklist, and GitHub/GitLab push mirrors."
---

Choose the path that matches what you are doing right now: **deploying Kabiro to evaluate or run for your team**, or **developing Kabiro itself from source**.

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Deployment mode">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="evaluate" aria-selected="true">Deploy on Kubernetes (0 -> 1)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="contribute" aria-selected="false">Develop Kabiro Locally (mise)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="evaluate">
    <h3>Step 1: Commission Substrate v1.0.1 on Your Cluster</h3>
    <p>Install pinned official Substrate v1.0.1 (<code>kubectl-ate install</code>) and apply the shared WorkerPool from <code>deploy/substrate/worker-pool.yaml</code>. Use <code>microvm</code> on KVM + NVMe nodes in production, or <code>gvisor</code> on local Kind / non-KVM nodes.</p>
    <pre><code># Apply the shared Substrate WorkerPool (microvm recommended; gvisor on Kind)
kubectl apply -f https://raw.githubusercontent.com/kabiro-org/kabiro/main/deploy/substrate/worker-pool.yaml</code></pre>
    <h3>Step 2: Create the Namespace &amp; Allow Kabiro's SPIFFE Identity</h3>
    <p>Label the namespace for Substrate API access, allow only Kabiro's exact SPIFFE identity (<code>spiffe://cluster.local/ns/kabiro/sa/kabiro</code>) on <code>atenet-router</code>, and supply the two Substrate Secrets (<code>kabiro-native-configuration</code> and <code>kabiro-native-provisioner</code>).</p>
    <pre><code>kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true</code></pre>
    <h3>Step 3: Install Kabiro via Helm &amp; Verify Readiness</h3>
    <pre><code>helm install kabiro oci://ghcr.io/kabiro-org/charts/kabiro \
  --namespace kabiro \
  --values private-values.yaml \
  --wait --timeout 10m

helm test kabiro --namespace kabiro
curl -fsS https://&lt;your-domain&gt;/health/ready</code></pre>
    <p>Point DNS records for <code>&lt;domain&gt;</code>, <code>git.&lt;domain&gt;</code>, and <code>*.runtime.&lt;domain&gt;</code> at the LoadBalancer IP of <code>kubectl -n kabiro get svc kabiro-edge</code>. See <a href="/docs/helm-production/">Helm Chart &amp; Substrate</a> for a complete <code>private-values.yaml</code> template.</p>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="contribute" hidden>
    <p>If you are hacking on Kabiro itself, install <a href="https://mise.jdx.dev">mise</a> so Bun, Node 26, Go 1.27, Python, <code>kubectl</code>, and <code>helm</code> match CI exactly:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

mise install
mise exec -- bun install --frozen-lockfile
mise exec -- bun run status   # Check pods, DB migrations &amp; /metrics
mise exec -- bun run deploy   # BuildKit cached build + fast Recreate deploy (~10-15s)</code></pre>
    <p>Need loopback port-forwards to a <code>development=true</code> local cluster without public DNS? Run <code>mise exec -- bun run connect</code>.</p>
  </div>
</div>

## Your First 10 Minutes Inside Kabiro

Once `/health/ready` returns HTTP `200`, verify the full factory loop on the built-in Starter App before onboarding a large production repository:

1. **Sign in as the initial Administrator:** Open `https://<your-domain>` and complete the built-in account setup (no external OIDC provider is required to start; you can connect Keycloak, Okta, Authentik, or Entra ID later).
2. **Connect one LLM provider:** Under **Installation Settings → Models**, add your preferred endpoint (Anthropic, OpenAI, Azure OpenAI EU, AWS Bedrock, or self-hosted vLLM) and assign Planning and Coding slots.
3. **Create a Starter Project:** Click **New Project** to spin up the built-in Starter App (already wired with `.kabiro/actor-template.json`, `.kabiro/system.json`, and `kabiro-verification.yml`).
4. **Run your first Ticket:** Create a small Ticket (for example: *"Add a status badge to the homepage"*), review the acceptance criteria, and click **Implement**. Watch the isolated microVM boot, run verification checks on the exact commit, record a Focus Review Video, and surface a live preview URL for your approval.

## Everyday Contributor & Verification Commands (`mise`)

| Command | Purpose |
| :--- | :--- |
| `mise exec -- bun run deploy` | BuildKit cached build and fast `Recreate` deploy to local Kubernetes. |
| `mise exec -- bun run upgrade` | Build, `helm upgrade --reset-then-reuse-values --wait` (forward DB migrations), and `helm test`. |
| `mise exec -- bun run reset` | Reset stateful PVCs for a fresh Greenfield DB while keeping voice cache and TLS/Substrate Secrets. |
| `mise exec -- bun run check` | Full source gate: `check:docs`, `db:check`, `format:check`, `lint`, `typecheck`, `test:unit`, `connector:check`, `substrate:check`. |
| `mise exec -- bun run test:controllers` | PostgreSQL 19 controller and integration test suite. |
| `mise exec -- bun run test:browser` | Playwright end-to-end UI journey suite. |

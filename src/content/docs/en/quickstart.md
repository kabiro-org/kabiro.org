---
title: "Deploy & First Ticket"
description: "Go from a Kubernetes cluster to your first verified Ticket with My Sandbox or URL-first repo import, or run the local mise contributor workflow."
section: "start"
sectionOrder: 1
order: 2
lang: "en"
slugKey: "quickstart"
githubPath: "README.md"
agentPrompt: "Read https://kabiro.org/docs/quickstart.md and https://kabiro.org/docs/helm-production.md, then guide me step-by-step from Substrate install through Helm install and /health/ready verification."
nextSteps:
  - slug: "import-repo"
    title: "Import & Configure a Repository"
    reason: "Import any private Git repository with a single URL + PAT deep-link and Kaniko work-image builds."
  - slug: "helm-production"
    title: "Helm Chart, Substrate & Git Mirrors"
    reason: "Full production values, AKS >= 1.37 checklist, and GitHub/GitLab push mirrors."
---

Choose the path that matches what you are doing right now: **deploying Kabiro on Kubernetes for your team**, or **developing Kabiro locally with `mise`**.

<div class="docs-tabs" data-tabs data-tab-sync="quickstart">
  <div class="docs-tabs-bar" role="tablist" aria-label="Deployment mode">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="evaluate" aria-selected="true">Deploy on Kubernetes (0 -&gt; 1)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="contribute" aria-selected="false">Develop Kabiro Locally (mise)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="evaluate">
    <h3>Step 1: Commission Substrate v1.0.1 on Your Cluster</h3>
    <p>Install pinned official Substrate v1.0.1 (<code>kubectl-ate install</code>) and apply the shared WorkerPool from <code>deploy/substrate/worker-pool.yaml</code>. Use <code>microvm</code> on KVM + NVMe nodes in production (recommended), or <code>gvisor</code> on local Kind / non-KVM nodes.</p>
    <pre><code># Apply the shared Substrate WorkerPool (microvm recommended; gvisor on Kind)
kubectl apply -f https://raw.githubusercontent.com/kabiro-org/kabiro/main/deploy/substrate/worker-pool.yaml</code></pre>
    <h3>Step 2: Create the Namespace &amp; Allow Kabiro's SPIFFE Identity</h3>
    <p>Label the namespace for Substrate API access, allow only Kabiro's exact SPIFFE identity (<code>spiffe://cluster.local/ns/kabiro/sa/kabiro</code>) on <code>atenet-router</code>, and supply the two Substrate Secrets (<code>kabiro-native-configuration</code> and <code>kabiro-native-provisioner</code>).</p>
    <pre><code>kubectl create namespace kabiro
kubectl label namespace kabiro ate.dev/api-access=true</code></pre>
    <h3>Step 3: Clone Chart &amp; Install Kabiro via Helm</h3>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

helm install kabiro ./deploy/helm/kabiro \
  --namespace kabiro \
  --values private-values.yaml \
  --wait --timeout 10m

curl -fsS https://&lt;your-domain&gt;/health/ready</code></pre>
    <p>Point DNS records for <code>&lt;domain&gt;</code>, <code>git.&lt;domain&gt;</code>, and <code>*.runtime.&lt;domain&gt;</code> at the LoadBalancer IP of <code>kubectl -n kabiro get svc kabiro-edge</code>. See <a href="/docs/helm-production/">Helm Chart &amp; Substrate</a> for a complete <code>private-values.yaml</code> template.</p>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="contribute" hidden>
    <p>If you are hacking on Kabiro itself, install <a href="https://mise.jdx.dev">mise</a> so Bun, Node, Go, Python, <code>kubectl</code>, and <code>helm</code> match CI exactly:</p>
    <pre><code>git clone https://github.com/kabiro-org/kabiro.git
cd kabiro

mise install
mise exec -- bun install --frozen-lockfile
mise exec -- bun run status   # Check pods, DB migrations &amp; /metrics
mise exec -- bun run deploy   # BuildKit cached build + fast Recreate deploy (~10-15s)</code></pre>
    <p>To verify against your explicitly selected live cluster, run <code>mise exec -- bun run test:cluster</code>.</p>
  </div>
</div>

## Your First 10 Minutes Inside Kabiro

Once `/health/ready` returns HTTP `200`, you can validate the complete software factory loop in minutes:

1. **Sign in as the initial Administrator:** Open `https://<your-domain>` and complete the built-in account setup (no external OIDC provider is required to start; you can configure OIDC SSO later).
2. **Connect one LLM provider:** Under **Settings → Models**, add your preferred endpoint (Anthropic, OpenAI, Azure OpenAI EU, AWS Bedrock, or self-hosted vLLM), optionally lock **Model Connection Allowlists**, and assign Planning and Coding slots.
3. **Launch `My Sandbox` or import a repo:**
   - Click **My Sandbox** from the project switcher to spin up a live full-stack starter app (*Team Hub*) pre-seeded with three buildable tickets — zero repo configuration required.
   - Or import any private or public Git repository from **GitHub, GitLab, Azure DevOps, Bitbucket, or self-hosted Git** using a single URL + scoped PAT deep-link (zero OAuth-app setup).
4. **Run your first Ticket:** Open a Ticket, refine acceptance criteria manually or via the **Companion** interview, and click **Implement**. Watch the isolated microVM run exact-commit CI, open the screenshot-first **Evidence Deck** with **Safety Proof (L1–5)** and **Run Receipt**, and click **Publish** to queue it through the serial **FIFO Merge Queue**.

## Everyday Contributor & Verification Commands (`mise`)

| Command | Purpose |
| :--- | :--- |
| `mise exec -- bun run status` | Live Helm revision, pods, `/health/ready`, DB &amp; metrics. |
| `mise exec -- bun run deploy` | BuildKit cached build and fast `Recreate` deploy (~10–15 s). |
| `mise exec -- bun run upgrade` | Build + `helm upgrade --reset-then-reuse-values` + readiness checks. |
| `mise exec -- bun run reset` | Fresh Greenfield PVC reset (keeps voice cache &amp; TLS/Substrate Secrets). |
| `mise exec -- bun run test:unit` | Fast domain, schema, and utility unit tests. |
| `mise exec -- bun run test:controllers` | Real PostgreSQL 19 controller and integration test suites. |
| `mise exec -- bun run test:browser` | Full-stack Playwright browser E2E journeys. |

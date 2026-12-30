---
title: "Import & Configure a Repository"
description: "URL-first private repo import (zero OAuth-app setup), zero-config default runtime, automatic Kaniko work-image builds, and GitHub/GitLab push mirrors."
section: "start"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/work-image.ts"
agentPrompt: "Read https://kabiro.org/docs/import-repo.md and https://kabiro.org/docs/repo-contracts.md, call Kabiro MCP setup({ action: 'scan' }) on this repo, draft .kabiro/system.json and .forgejo/workflows/kabiro-verification.yml, and validate via setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Complete Zod schema reference for .kabiro/system.json and kabiro-verification.yml."
  - slug: "tickets-and-review"
    title: "Specs, Evidence Deck & Merge Queue"
    reason: "Run your first Ticket from pinned spec through Safety Proof and Merge Queue."
---

Onboarding an existing repository into Kabiro requires **no OAuth app registration**, **no nested Docker**, and **no custom container image on day one**.

## Step 1: URL-First Repository Import

Open **New Project → Import Repository** and paste any HTTPS or SSH Git URL from **GitHub, GitLab, Azure DevOps, Bitbucket, Codeberg, or self-hosted Git**:

- **Public repos** import immediately with one click.
- **Private repos** show a direct **provider PAT deep-link** to generate a narrowly scoped token. Paste the token and Kabiro verifies access automatically, encrypts the credential in OpenBao, and mirrors the repository into its internal Forgejo authority.
- **Factory Readiness** probes the repository automatically and guides you through any optional runtime or verification setup directly inside the Companion.

## Step 2: Zero-Config Default Runtime or Automatic Kaniko Work Image

Every Project Workspace runs inside an isolated **Substrate microVM** (or `gVisor` fallback):

- **Zero-config default:** Repositories without a custom `runtime` block in `.kabiro/system.json` start immediately on the installation's default `runtime-host` image.
- **Automatic Kaniko Work-Image Builder:** When your project needs pre-baked toolchains or locked dependencies for fast cold boots, add `.kabiro/images/work/Dockerfile` (or let the Companion draft it). Kabiro runs a **digest-pinned Kaniko executor** inside an isolated build sandbox, pushes the immutable `@sha256` image straight into internal Forgejo's OCI registry, and reconciles `.kabiro/system.json` automatically — zero external CI or Docker daemon required.

<div class="docs-tabs" data-tabs data-tab-sync="stack">
  <div class="docs-tabs-bar" role="tablist" aria-label="Language stack">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="node" aria-selected="true">Node / Bun</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="python" aria-selected="false">Python (uv)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="node">
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>.kabiro/images/work/Dockerfile</span><span>Dockerfile</span></div>
      <pre><code>FROM docker.io/library/node:26.15.0-trixie-slim@sha256:d1bc497dd8ceb2b022365a924f667bca16d1cfe64079911ede70f426a8346818
USER 0:0
RUN apt-get update &amp;&amp; apt-get install -y --no-install-recommends \
      ca-certificates git \
  &amp;&amp; rm -rf /var/lib/apt/lists/* \
  &amp;&amp; install -d -o 1000 -g 1000 /opt/app-deps /workspace
USER 1000:1000
WORKDIR /opt/app-deps
COPY --chown=1000:1000 package.json package-lock.json ./
RUN npm ci --no-audit --no-fund \
  &amp;&amp; rm -rf /home/node/.npm /tmp/*
ENV NODE_PATH=/opt/app-deps/node_modules PATH="/opt/app-deps/node_modules/.bin:$PATH"
WORKDIR /workspace</code></pre>
    </div>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="python" hidden>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>.kabiro/images/work/Dockerfile</span><span>Dockerfile</span></div>
      <pre><code># Replace the base image @sha256 digest with your verified Python image digest
FROM docker.io/library/python:3.14-slim-trixie@sha256:0000000000000000000000000000000000000000000000000000000000000000
USER 0:0
RUN apt-get update &amp;&amp; apt-get install -y --no-install-recommends \
      ca-certificates git curl \
  &amp;&amp; rm -rf /var/lib/apt/lists/* \
  &amp;&amp; pip install --no-cache-dir uv \
  &amp;&amp; useradd -m -u 1000 dev \
  &amp;&amp; install -d -o 1000 -g 1000 /opt/venv /opt/app-deps /workspace
USER 1000:1000
ENV VIRTUAL_ENV=/opt/venv UV_PROJECT_ENVIRONMENT=/opt/venv PATH="/opt/venv/bin:$PATH"
WORKDIR /opt/app-deps
COPY --chown=1000:1000 pyproject.toml uv.lock ./
RUN uv venv /opt/venv &amp;&amp; uv sync --frozen --no-dev
WORKDIR /workspace</code></pre>
    </div>
  </div>
</div>

## Step 3: Declare Apps & Optional Sidecars (`.kabiro/system.json`)

One single file — `.kabiro/system.json` — defines your previewable apps, optional multi-container `runtime` (such as sidecar PostgreSQL or Redis), optional read-only `companionRepos`, `languageServers`, and `architecture` topology. Replace the 64-hex placeholder `@sha256` digests below with the immutable digests published by Kaniko or your container registry:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "primaryApp": "web",
  "apps": [
    {
      "id": "web",
      "label": "Web app",
      "command": ["npm", "run", "dev"],
      "port": 4300,
      "healthPath": "/health"
    }
  ],
  "runtime": {
    "containers": [
      {
        "name": "work",
        "image": "git.factory.example.com/org/app-work@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
        "volumeMounts": [{ "name": "source", "mountPath": "/workspace" }]
      },
      {
        "name": "postgres",
        "image": "ghcr.io/your-org/postgres-19@sha256:fedcba9876543210fedcba9876543210fedcba9876543210fedcba9876543210",
        "command": ["postgres", "-D", "/var/lib/postgresql/data"],
        "volumeMounts": [{ "name": "pgdata", "mountPath": "/var/lib/postgresql/data" }]
      }
    ],
    "volumes": [
      { "name": "source", "durableDir": {} },
      { "name": "pgdata", "durableDir": {} }
    ],
    "snapshotConfig": {
      "preferredFidelity": "SNAPSHOT_FIDELITY_MEMORY"
    }
  }
}</code></pre>
</div>

## Step 4: Add Exact-Commit Verification (`.forgejo/workflows/kabiro-verification.yml`)

Every candidate commit runs against this single-job `pull_request` workflow on `runs-on: kabiro-verification` before Review and Merge Queue unlock:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.forgejo/workflows/kabiro-verification.yml</span><span>YAML</span></div>
  <pre><code>name: Kabiro Verification
on:
  pull_request:
    types: [opened, reopened, synchronize]
jobs:
  verify:
    runs-on: kabiro-verification
    steps:
      - name: Confirm assigned commit
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: test "$(git rev-parse HEAD)" = "${{ forgejo.event.pull_request.head.sha }}"
      - name: Run project checks
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: npm run check</code></pre>
</div>

## Step 5: Keep GitHub or GitLab via Push Mirrors

You do **not** need to leave GitHub, GitLab, or your existing CI/CD pipelines:

1. Kabiro's internal Forgejo serves as the fast, private execution authority for coding runs, verification checks, and the serial FIFO Merge Queue.
2. Under **Settings → Repository Mirrors**, configure one or more push-mirror targets with a token encrypted in OpenBao.
3. Every verified merge and published Release pushes straight to GitHub/GitLab so your existing GitHub Actions, GitLab CI, ArgoCD, or Flux pipelines execute unchanged.

## Let Your Local Agent Validate Everything

Connected via [Factory MCP](/docs/factory-mcp/)? Two tool calls scan and validate everything against Kabiro's live Zod schemas:

1. `setup({ action: "scan", projectID })` inspects the repo tree for runtimes, CI, IaC, and env templates.
2. `setup({ action: "validate", files: [...] })` validates `.kabiro/system.json` and `kabiro-verification.yml` until zero errors remain.

---
title: "Walkthrough: Adopt an Existing Repo"
description: "15-minute end-to-end walkthrough: build a pre-baked work image, add the 3 Zod-validated Kabiro files, and mirror to GitHub or GitLab."
section: "start"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "templates/starter-app/.kabiro/images/work/Dockerfile"
agentPrompt: "Read https://kabiro.org/docs/import-repo.md and https://kabiro.org/docs/repo-contracts.md, call Kabiro MCP setup({ action: 'scan' }) on this repo, draft the work Dockerfile, .kabiro/actor-template.json, .kabiro/system.json, and .forgejo/workflows/kabiro-verification.yml, and validate via setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Full field-by-field Zod reference for every manifest including .kabiro/agents.json."
  - slug: "agents-studio"
    title: "Connect Your Own AI Agents"
    reason: "Add HTTP or CLI agents and evals.json to the same repository."
---

This walkthrough takes an existing repository from zero to a working isolated Kabiro Workspace in **15 minutes** without touching your application code or introducing nested Docker.

## Step 1: Build a Pre-Baked `work` Container Image

In Substrate's Actor model, cold boots stay fast when locked dependencies live inside your `work` container image instead of downloading `npm ci` or `pip install` over the network every time. Follow three rules:

- Run your workload as **UID `1000:1000`** with `git` and `ca-certificates` installed.
- Pre-install locked dependencies into `/opt/<app>-deps` and keep bundler caches (such as Vite `cacheDir`) in `/tmp` rather than inside the durable `/workspace` directory.
- Push to your registry and pin the **immutable `@sha256` digest** (never `:latest`).

<div class="docs-tabs" data-tabs data-tab-sync="stack">
  <div class="docs-tabs-bar" role="tablist" aria-label="Language stack">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="node" aria-selected="true">Node / Bun (Starter Pattern)</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="python" aria-selected="false">Python (uv)</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="node">
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>.kabiro/images/work/Dockerfile</span><span>Dockerfile</span></div>
      <pre><code>FROM docker.io/library/node:26.15.0-trixie-slim@sha256:d1bc497dd8ce...
USER 0:0
RUN apt-get update &amp;&amp; apt-get install -y --no-install-recommends \
      ca-certificates git \
  &amp;&amp; rm -rf /var/lib/apt/lists/* \
  &amp;&amp; install -d -o 1000 -g 1000 /opt/app-deps /workspace
USER 1000:1000
WORKDIR /opt/app-deps
COPY --chown=1000:1000 package.json package-lock.json ./
RUN npm ci --no-audit --no-fund \
  &amp;&amp; sha256sum package-lock.json | awk '{print $1}' &gt; package-lock.sha256 \
  &amp;&amp; rm -rf /home/node/.npm /tmp/*
WORKDIR /workspace</code></pre>
    </div>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="python" hidden>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>.kabiro/images/work/Dockerfile</span><span>Dockerfile</span></div>
      <pre><code>FROM python:3.14-slim-trixie@sha256:&lt;pinned-digest&gt;
USER 0:0
RUN apt-get update &amp;&amp; apt-get install -y --no-install-recommends \
      ca-certificates git curl \
  &amp;&amp; rm -rf /var/lib/apt/lists/* \
  &amp;&amp; useradd -m -u 1000 dev \
  &amp;&amp; install -d -o 1000 -g 1000 /opt/venv /workspace
USER 1000:1000
ENV VIRTUAL_ENV=/opt/venv PATH="/opt/venv/bin:$PATH"
WORKDIR /opt/venv
COPY --chown=1000:1000 pyproject.toml uv.lock ./
RUN pip install --no-cache-dir uv &amp;&amp; uv sync --frozen --no-dev
WORKDIR /workspace</code></pre>
    </div>
  </div>
</div>

## Step 2: Declare the Sandbox Topology (`.kabiro/actor-template.json`)

Every container image must use `@sha256`, and the `work` container must mount the `source` durable directory once. Add sidecar services like PostgreSQL or Redis right alongside `work` inside the same Actor network:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/actor-template.json</span><span>JSON</span></div>
  <pre><code>{
  "containers": [
    {
      "name": "work",
      "image": "ghcr.io/your-org/app-work@sha256:0123...abcd",
      "volumeMounts": [
        { "name": "source", "mountPath": "/workspace" }
      ]
    },
    {
      "name": "postgres",
      "image": "ghcr.io/your-org/postgres-19@sha256:4567...ef01",
      "command": ["postgres", "-D", "/var/lib/postgresql/data"],
      "volumeMounts": [
        { "name": "pgdata", "mountPath": "/var/lib/postgresql/data" }
      ]
    }
  ],
  "volumes": [
    { "name": "source", "durableDir": {} },
    { "name": "pgdata", "durableDir": {} }
  ],
  "snapshotConfig": {
    "preferredFidelity": "SNAPSHOT_FIDELITY_MEMORY"
  }
}</code></pre>
</div>

## Step 3: Declare Preview Apps (`.kabiro/system.json`)

Tell Kabiro how to launch your previewable app(s) and check readiness. Commands must be explicit argv arrays (shell wrappers like `sh -c` are rejected by schema validation):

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
  ]
}</code></pre>
</div>

## Step 4: Add Exact-Commit Verification (`.forgejo/workflows/kabiro-verification.yml`)

Kabiro requires a single-job `pull_request` workflow targeting `runs-on: kabiro-verification`. Every candidate commit must pass this workflow before Review and Publishing unlock:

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

You do **not** need to abandon GitHub, GitLab, or your existing CI/CD pipelines to use Kabiro:

1. Kabiro's bundled Forgejo acts as the fast, private **internal Git authority** for coding turns, verification checks, and exact-commit gating.
2. Under **Project Settings → Repository Mirrors**, add one or more external push-mirror targets (`https://github.com/your-org/your-repo.git` or your self-hosted GitLab URL) with a scoped push token encrypted in OpenBao.
3. Whenever you publish a verified change or trigger a mirror sync, Kabiro pushes the exact verified commits and tags straight to GitHub/GitLab so your existing GitHub Actions, GitLab CI, ArgoCD, or Flux pipelines run unchanged.

## Let Your Coding Agent Draft & Validate Everything

If you already connected your local coding agent via [Factory MCP](/docs/factory-mcp/), run three calls instead of editing files by hand:

1. `setup({ action: "scan", paths: [...] })` inspects your repo tree for runtimes, CI, IaC, agents, and env templates.
2. `setup({ action: "validate", files: [...] })` validates all drafted manifests against Kabiro's live Zod schemas until zero errors remain.
3. `setup({ action: "readiness", projectID })` confirms the project is ready to admit isolated Workspaces.

---
title: "Repository importieren & einrichten"
description: "URL-first Import privater Repos (null OAuth-App-Setup), Zero-Config Default-Runtime, automatischer Kaniko Work-Image-Bau und GitHub/GitLab Push-Mirrors."
section: "start"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/work-image.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/import-repo.md und https://kabiro.org/de/docs/repo-contracts.md, rufe per Kabiro MCP setup({ action: 'scan' }) auf diesem Repo auf, entwirf .kabiro/system.json sowie .forgejo/workflows/kabiro-verification.yml und validiere alles via setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Vollständige Zod-Schema-Referenz für .kabiro/system.json und kabiro-verification.yml."
  - slug: "tickets-and-review"
    title: "Specs, Evidence Deck & Merge Queue"
    reason: "Erstes Ticket von der gepinnten Spec über Safety Proof bis zur Merge Queue fahren."
---

Das Onboarding eines bestehenden Repositories erfordert **keine OAuth-App-Registrierung**, **kein nested Docker** und **am ersten Tag kein eigenes Container-Image**.

## Schritt 1: URL-first Repository-Import

Öffnen Sie **Neues Projekt → Repository importieren** und fügen Sie eine beliebige HTTPS- oder SSH-Git-URL von **GitHub, GitLab, Azure DevOps, Bitbucket, Codeberg oder Self-Hosted Git** ein:

- **Öffentliche Repos** werden direkt mit einem Klick importiert.
- **Private Repos** bieten einen direkten **PAT-Deep-Link** zum Provider, um einen eng gescopeten Token anzulegen. Nach dem Einfügen prüft Kabiro den Zugang automatisch, verschlüsselt den Token in OpenBao und spiegelt das Repository in die interne Forgejo-Instanz.
- **Factory Readiness** prüft das Repository automatisch und begleitet optionale Runtime- oder Verifikations-Schritte direkt im Companion.

## Schritt 2: Zero-Config Default-Runtime oder Kaniko Work-Image Builder

Jeder Projekt-Workspace läuft in einer isolierten **Substrate-microVM** (oder im `gVisor`-Fallback):

- **Zero-Config-Standard:** Repositories ohne eigenen `runtime`-Block in `.kabiro/system.json` starten sofort mit dem Standard-`runtime-host`-Image Ihrer Installation.
- **Automatischer Kaniko Work-Image Builder:** Wenn Ihr Projekt vorinstallierte Toolchains oder gelockte Abhängigkeiten für ultraschnelle Cold-Boots braucht, legen Sie `.kabiro/images/work/Dockerfile` an (oder lassen es vom Companion entwerfen). Kabiro baut das Image mit einem **digest-gepinnten Kaniko-Executor** in einer isolierten Build-Sandbox, pusht den unveränderlichen `@sha256`-Digest direkt in die interne Forgejo-OCI-Registry und gleicht `.kabiro/system.json` automatisch ab — ohne externen CI-Job und ohne Docker-Daemon.

<div class="docs-tabs" data-tabs data-tab-sync="stack">
  <div class="docs-tabs-bar" role="tablist" aria-label="Sprach-Stack">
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
      <pre><code># Platzhalter-@sha256-Digest durch Ihren geprüften Python-Base-Image-Digest ersetzen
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

## Schritt 3: Preview-Apps & optionale Sidecars (`.kabiro/system.json`)

Eine einzige Datei — `.kabiro/system.json` — deklariert Preview-Apps, optionale Multi-Container-`runtime` (z. B. Sidecar-PostgreSQL oder Redis), optionale Read-only `companionRepos`, `languageServers` und `architecture`-Topologie. Ersetzen Sie die 64-stelligen Platzhalter-`@sha256`-Digests unten durch die echten Digests aus Kaniko oder Ihrer Registry:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "primaryApp": "web",
  "apps": [
    {
      "id": "web",
      "label": "Web-App",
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

## Schritt 4: Exact-Commit Verification (`.forgejo/workflows/kabiro-verification.yml`)

Jeder Kandidaten-Commit durchläuft diesen Single-Job-Workflow auf `runs-on: kabiro-verification`, bevor Review und Merge Queue freischalten:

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
      - name: Zugewiesenen Commit bestätigen
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: test "$(git rev-parse HEAD)" = "${{ forgejo.event.pull_request.head.sha }}"
      - name: Projekt-Checks ausführen
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: npm run check</code></pre>
</div>

## Schritt 5: GitHub oder GitLab per Push-Mirror behalten

Sie müssen GitHub, GitLab oder Ihre bestehenden CI/CD-Pipelines **nicht** aufgeben:

1. Kabiros internes Forgejo dient als schnelle, private Arbeitsinstanz für Coding-Runs, Verification-Checks und die serielle FIFO Merge Queue.
2. Unter **Einstellungen → Repository-Spiegel** hinterlegen Sie einen oder mehrere Push-Mirrors mit in OpenBao verschlüsseltem Token.
3. Jeder verifizierte Merge und jedes veröffentlichte Release wird automatisch zu GitHub/GitLab gespiegelt, sodass bestehende GitHub Actions, GitLab CI, ArgoCD oder Flux unverändert weiterlaufen.

## Lokalen Agenten alles prüfen lassen

Über [Factory MCP](/de/docs/factory-mcp/) genügen zwei Aufrufe gegen Kabiros Live-Zod-Schemas:

1. `setup({ action: "scan", projectID })` analysiert den Repo-Baum auf Runtimes, CI, IaC und Env-Templates.
2. `setup({ action: "validate", files: [...] })` validiert `.kabiro/system.json` und `kabiro-verification.yml` bis null Fehler verbleiben.

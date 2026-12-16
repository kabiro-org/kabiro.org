---
title: "Walkthrough: Bestands-Repo übernehmen"
description: "15-Minuten-End-to-End-Walkthrough: pre-baked work-Image bauen, 3 Zod-validierte Kabiro-Dateien anlegen und zu GitHub oder GitLab spiegeln."
section: "start"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "templates/starter-app/.kabiro/images/work/Dockerfile"
agentPrompt: "Lies https://kabiro.org/de/docs/import-repo.md und https://kabiro.org/de/docs/repo-contracts.md, rufe über Kabiro MCP setup({ action: 'scan' }) auf diesem Repo auf, erstelle das work-Dockerfile, .kabiro/actor-template.json, .kabiro/system.json und .forgejo/workflows/kabiro-verification.yml und validiere per setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Vollständige Feld-für-Feld-Zod-Referenz inklusive .kabiro/agents.json."
  - slug: "agents-studio"
    title: "Eigene KI-Agenten anbinden"
    reason: "HTTP- oder CLI-Agenten und evals.json im selben Repository verdrahten."
---

Dieser Walkthrough bringt ein bestehendes Repository in **15 Minuten** in einen funktionierenden, isolierten Kabiro-Workspace, ohne Eingriff in Ihren Anwendungscode und ohne verschachteltes Docker.

## Schritt 1: Ein pre-baked `work`-Container-Image bauen

Im Substrate-Actor-Modell bleiben Kaltstarts blitzschnell, wenn gelockte Abhängigkeiten bereits im `work`-Image stecken, statt bei jedem Start `npm ci` oder `pip install` übers Netz zu ziehen. Drei Regeln:

- Führen Sie den Container als **UID `1000:1000`** mit installiertem `git` und `ca-certificates` aus.
- Installieren Sie gelockte Abhängigkeiten vorab nach `/opt/<app>-deps` und legen Sie Bundler-Caches (z. B. Vite `cacheDir`) unter `/tmp` statt im dauerhaften `/workspace`-Verzeichnis ab.
- Pushen Sie das Image in Ihre Registry und pinnen Sie den **unveränderlichen `@sha256`-Digest** (niemals `:latest`).

<div class="docs-tabs" data-tabs data-tab-sync="stack">
  <div class="docs-tabs-bar" role="tablist" aria-label="Sprach-Stack">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="node" aria-selected="true">Node / Bun (Starter-Muster)</button>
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
      <pre><code>FROM python:3.14-slim-trixie@sha256:&lt;gepinnter-digest&gt;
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

## Schritt 2: Sandbox-Topologie deklarieren (`.kabiro/actor-template.json`)

Jedes Container-Image benötigt einen `@sha256`-Digest, und der `work`-Container muss das `source`-Volume exakt einmal mounten. Nebenservices wie PostgreSQL oder Redis laufen direkt im selben Actor-Netzwerk neben `work`:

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

## Schritt 3: Preview-Apps deklarieren (`.kabiro/system.json`)

Legen Sie fest, wie Kabiro Ihre Preview-Apps startet und die Bereitschaft prüft. Befehle müssen explizite Argv-Arrays sein (Shell-Wrapper wie `sh -c` werden abgewiesen):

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

## Schritt 4: Verifikation am exakten Commit (`.forgejo/workflows/kabiro-verification.yml`)

Kabiro erwartet genau einen `pull_request`-Job mit `runs-on: kabiro-verification`. Jeder Kandidaten-Commit muss diesen Workflow bestehen, bevor Review und Publish freigeschaltet werden:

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

## Schritt 5: GitHub oder GitLab über Push-Mirrors behalten

Sie müssen GitHub, GitLab oder Ihre bestehenden CI/CD-Pipelines **nicht** aufgeben:

1. Kabiros gebündeltes Forgejo dient als schnelle, private **interne Git-Autorität** für Coding-Läufe, Verifikation und exakte Commit-Prüfung.
2. Unter **Projekt-Einstellungen → Repository-Mirrors** tragen Sie ein oder mehrere externe Push-Mirror-Ziele ein (`https://github.com/your-org/your-repo.git` oder Ihr selbst gehostetes GitLab) samt gescopetem Push-Token, verschlüsselt in OpenBao.
3. Nach jedem Publish (oder manuellem Mirror-Sync) pusht Kabiro exakt die geprüften Commits und Tags an GitHub/GitLab, sodass Ihre bestehenden GitHub-Actions-, GitLab-CI-, ArgoCD- oder Flux-Pipelines nahtlos weiterlaufen.

## Alles vom Coding-Agenten entwerfen & validieren lassen

Mit verbundenem [Factory MCP](/de/docs/factory-mcp/) genügen drei Aufrufe statt Handarbeit:

1. `setup({ action: "scan", paths: [...] })` analysiert das Repo auf Runtimes, CI, IaC, Agenten und Env-Vorlagen.
2. `setup({ action: "validate", files: [...] })` prüft alle erstellten Dateien gegen Kabiros Live-Zod-Schemas bis null Fehler verbleiben.
3. `setup({ action: "readiness", projectID })` bestätigt, dass das Projekt startklar für isolierte Workspaces ist.

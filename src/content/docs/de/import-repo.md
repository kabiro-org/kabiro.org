---
title: "Bestands-Repo übernehmen"
description: "Jedes bestehende Repository mit 3 Zod-validierten deklarativen Dateien und Live-Prüfung per MCP setup() in Kabiro aufnehmen."
section: "start"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/import-repo.md und https://kabiro.org/de/docs/repo-contracts.md, rufe über Kabiro MCP setup({ action: 'scan' }) auf diesem Repo auf, erstelle .kabiro/actor-template.json, .kabiro/system.json und .forgejo/workflows/kabiro-verification.yml und validiere alle 3 per setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Jede Zod-Feldregel, Volume-Typen und .kabiro/agents.json nachschlagen."
  - slug: "tickets-and-review"
    title: "Tickets, Verifikation & Focus Review"
    reason: "Das erste freigegebene Ticket durch exakte Commit-Verifikation schicken."
---

Kabiro läuft direkt auf bestehenden Repositories ohne verschachteltes Docker, Dev Containers oder Umbau Ihrer Anwendungslogik. Für die Aufnahme genügen drei deklarative Dateien (plus eine optionale vierte Datei für KI-Agenten).

## Die drei Pflichtdateien im Repository

| Datei | Aufgabe |
| :--- | :--- |
| `.kabiro/actor-template.json` | Definiert digest-gepinnte `@sha256`-Container (`work` + optionale native Services) und Volumes (`source` durableDir oder Read-Only-OCI-Image-Volumes). |
| `.kabiro/system.json` | Deklariert Preview-Apps, Start-Befehle, Ports und Health-Pfade für `*.runtime.<domain>` und System Studio. |
| `.forgejo/workflows/kabiro-verification.yml` | Ein-Job-`pull_request`-Workflow (`runs-on: kabiro-verification`), der vor Review und Publish Pflicht ist. |
| `.kabiro/agents.json` *(optional)* | Bindet framework-unabhängige KI-Agenten (HTTP/SSE, Voice WS oder CLI) und Eval-Suites in Agents Studio ein. |

## Schritt 1: Native Container definieren (`.kabiro/actor-template.json`)

Jede Image-Referenz muss per `@sha256`-Digest gepinnt sein, und der `work`-Container muss das `source`-Volume exakt einmal mounten. Backen Sie gelockte Abhängigkeiten direkt in das `work`-Image vor, statt sie bei jedem Kaltstart herunterzuladen:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/actor-template.json</span><span>Zod-validiertes JSON</span></div>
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

## Schritt 2: Preview-Apps deklarieren (`.kabiro/system.json`)

Befehle sind explizite Argv-Arrays (ohne Shell-`-c`-Wrapper), und `primaryApp` muss einer deklarierten App-ID entsprechen:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>Zod-validiertes JSON</span></div>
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

## Schritt 3: Verifikation am exakten Commit (`.forgejo/workflows/kabiro-verification.yml`)

Kabiro prüft, dass der Verifikations-Workflow auf `pull_request` auslöst und exakt einen Job für `runs-on: kabiro-verification` enthält:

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

## Automatische Übernahme über Factory MCP

Lassen Sie Ihren lokalen Coding-Agenten (OpenCode, Claude Code, Codex oder Cursor) automatisch scannen und gegen Kabiros Live-Schemas prüfen:

1. `setup({ action: "scan", paths: [...] })`: analysiert das Repository auf Runtimes, CI, IaC, Agenten und Env-Vorlagen.
2. `setup({ action: "validate", files: [...] })`: prüft erstellte `.kabiro/*`-Dateien und den Verifikations-Workflow bis null Fehler verbleiben.
3. `setup({ action: "readiness", projectID })`: prüft, ob das Projekt bereit für isolierte Workspaces ist.

Alle Schema-Regeln im Detail stehen in [Repository-Verträge](/de/docs/repo-contracts/).

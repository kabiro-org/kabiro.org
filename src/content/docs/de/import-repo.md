---
title: "Bestands-Repo übernehmen"
description: "Jedes bestehende Repository mit 3 deklarativen Dateien und Live-Schema-Validierung per MCP setup() in Kabiro aufnehmen."
section: "start"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/import-repo.md, rufe über Kabiro MCP setup({ action: 'scan' }) auf diesem Repo auf, erstelle .kabiro/actor-template.json, .kabiro/system.json und .forgejo/workflows/kabiro-verification.yml und validiere alle 3 per setup({ action: 'validate' })."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Vollständige Feld-Referenz inklusive .kabiro/agents.json."
  - slug: "tickets-and-review"
    title: "Tickets, Verifikation & Focus Review"
    reason: "Die erste freigegebene Spec durch exakte Commit-Verifikation laufen lassen."
---

Kabiro arbeitet direkt auf bestehenden Repositories, ohne verschachteltes Docker, Dev Containers oder Eingriffe in Ihre Anwendungslogik. Für den Start genügen drei deklarative Dateien (plus eine optionale vierte Datei für KI-Agenten).

## Die drei Pflichtdateien im Repository

| Datei | Aufgabe |
| :--- | :--- |
| `.kabiro/actor-template.json` | Definiert digest-gepinnte `@sha256`-Container-Images, Vorbereitungsbefehle und native Services für Substrate. |
| `.kabiro/system.json` | Deklariert Preview-Apps, Ports und Health-Pfade für `*.runtime.<domain>` und die System-Studio-Topologie. |
| `.forgejo/workflows/kabiro-verification.yml` | Führt Verifikations-Checks (`runs-on: kabiro-verification`) am exakten Commit vor Review und Publish aus. |
| `.kabiro/agents.json` *(optional)* | Bindet framework-unabhängige KI-Agenten (HTTP/SSE, Voice WS oder CLI) und Evals in das Agents Studio ein. |

## Schritt 1: Native Container definieren (`.kabiro/actor-template.json`)

Verwenden Sie unveränderliche `@sha256`-Image-Digests für Fail-Closed-Lieferketten-Vertrauen:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/actor-template.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "containers": {
    "work": {
      "image": "ghcr.io/your-org/app-dev@sha256:...",
      "workdir": "/workspace"
    },
    "postgres": {
      "image": "ghcr.io/your-org/postgres-19@sha256:..."
    }
  },
  "prepare": [
    { "container": "work", "command": ["bun", "install", "--frozen-lockfile"] }
  ],
  "services": [
    { "id": "web", "container": "work", "command": ["bun", "run", "dev"], "port": 3000 }
  ]
}</code></pre>
</div>

## Schritt 2: Preview-Apps deklarieren (`.kabiro/system.json`)

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>JSON</span></div>
  <pre><code>{
  "version": 1,
  "apps": [
    {
      "id": "web",
      "name": "Kundenportal",
      "port": 3000,
      "healthPath": "/health",
      "service": "web"
    }
  ]
}</code></pre>
</div>

## Schritt 3: Verifikation am exakten Commit (`.forgejo/workflows/kabiro-verification.yml`)

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.forgejo/workflows/kabiro-verification.yml</span><span>YAML</span></div>
  <pre><code>name: Kabiro Verification
on:
  push:
jobs:
  verify:
    runs-on: kabiro-verification
    steps:
      - name: Typecheck &amp; Unit Tests
        run: bun run check</code></pre>
</div>

## Automatische Übernahme über Factory MCP

Statt die Dateien von Hand zu schreiben, scannt und validiert Ihr lokaler Coding-Agent (OpenCode, Claude Code, Codex oder Cursor) direkt gegen Kabiros Live-Zod-Schemas:

1. `setup({ action: "scan", paths: [...] })`: analysiert das Repository auf Runtimes, CI-Workflows, IaC, Agenten und Env-Muster.
2. `setup({ action: "validate", files: [...] })`: validiert erstellte `.kabiro/*`-Dateien und den Verifikations-Workflow bis null Fehler verbleiben.
3. `setup({ action: "readiness", projectID })`: prüft, ob das Projekt bereit für isolierte Workspaces ist.

Alle Schema-Details (inklusive `.kabiro/agents.json`) stehen in [Repository-Verträge](/de/docs/repo-contracts/).

---
title: "Bestands-Repositories übernehmen"
description: "Die exakt 3 erforderlichen Dateien (.kabiro/actor-template.json, .kabiro/system.json, kabiro-verification.yml) und der Repo Adoption Scanner."
section: "getting-started"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
---

Um ein bestehendes Repository ohne nested Docker oder Dev Containers in Kabiro aufzunehmen, benötigt das Repository **drei deklarative Dateien** in Git:

1. `.kabiro/actor-template.json`: definiert die Substrate-Container und dauerhaften Volumes.
2. `.kabiro/system.json`: definiert startbare Preview-Apps, Ports und Health-Check-Pfade.
3. `.forgejo/workflows/kabiro-verification.yml`: definiert deterministische Verifikations-Befehle am exakten Commit.

## 1. `.kabiro/actor-template.json` (Substrate-Container)

Jedes Image muss per unveränderlichem `@sha256`-Digest gepinnt sein. Umgebungsvariablen in `actor-template.json` sind **strikte Literale** (`${...}`- und `$(...)`-Interpolation wird abgelehnt; hinterlegen Sie Secrets stattdessen in **Project Environments / OpenBao**).

```json
{
  "containers": [
    {
      "name": "work",
      "image": "registry.example.com/project-dev@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "volumeMounts": [
        { "name": "source", "mountPath": "/workspaces/monorepo" }
      ]
    },
    {
      "name": "database",
      "image": "registry.example.com/postgres@sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      "command": ["/usr/local/bin/docker-entrypoint.sh", "postgres"],
      "env": [{ "name": "PGDATA", "value": "/data/pgdata" }],
      "volumeMounts": [
        { "name": "database", "mountPath": "/data" }
      ]
    }
  ],
  "volumes": [
    { "name": "source", "durableDir": {} },
    { "name": "database", "durableDir": {} }
  ]
}
```

## 2. `.kabiro/system.json` (Live App Previews)

Deklariert 1 bis 4 startbare Preview-Apps (`version: 1`). Shell-Wrapper wie `["sh", "-c", "..."]` werden aus Sicherheitsgründen abgelehnt; übergeben Sie direkte Argument-Arrays.

```json
{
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
}
```

## 3. `.forgejo/workflows/kabiro-verification.yml` (Exact-Commit-Verifikation)

Verifikations-Jobs müssen `runs-on: kabiro-verification` nutzen und im Verzeichnis `${{ env.KABIRO_CHECKOUT_ROOT }}` laufen:

```yaml
name: Kabiro Verification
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
      - name: Checks ausführen
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: npm run check
```

## Automatische Übernahme per MCP (`setup`)

Sie müssen diese Dateien nicht von Hand schreiben. Verbinden Sie einen lokalen Coding-Agenten über [External Factory MCP](/de/docs/factory-mcp/) und nutzen Sie das eingebaute `setup`-Tool:

- `setup({ action: "scan", paths: [...] })`: analysiert den Dateibaum auf Runtimes, CI, IaC, Mastra-Agenten und Env-Muster.
- `setup({ action: "validate", files: [{ path, content }, ...] })`: prüft alle drei Dateien vor dem Commit gegen Kabiros Live-Zod-Schemas.
- `setup({ action: "readiness", projectID })`: prüft, ob das Projekt bereit für Workspaces ist.

## Fertiger AI-Agent-Übernahme-Prompt

```text
Lies https://kabiro.org/de/docs/import-repo.md und richte dieses Repository für Kabiro ein:
1. Rufe über Kabiro MCP setup({ action: "scan", paths: [...] }) auf den Repo-Pfaden auf.
2. Erstelle .kabiro/actor-template.json, .kabiro/system.json und .forgejo/workflows/kabiro-verification.yml ohne Anwendungscode zu verändern.
3. Validiere alle drei Dateien mit setup({ action: "validate", files: [...] }), bis null Schema-Fehler verbleiben.
```

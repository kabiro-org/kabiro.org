---
title: "Adopting Existing Repositories"
description: "The exact 3 required files (.kabiro/actor-template.json, .kabiro/system.json, kabiro-verification.yml) and the Repo Adoption Scanner."
section: "getting-started"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "apps/kabiro/src/platform/setup/configuration.ts"
---

To admit an existing repository onto Kabiro without nested Docker or Dev Containers, a repository needs **three declarative files** checked into Git:

1. `.kabiro/actor-template.json`: defines the Substrate container(s) and durable volumes.
2. `.kabiro/system.json`: defines runnable preview App(s), ports, and health check paths.
3. `.forgejo/workflows/kabiro-verification.yml`: defines deterministic exact-commit verification commands.

## 1. `.kabiro/actor-template.json` (Substrate Containers)

Every image must be pinned by immutable `@sha256` digest. Environment values in `actor-template.json` are **strict literals** (`${...}` and `$(...)` interpolation is rejected; store secrets in **Project Environments / OpenBao** instead).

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

Declares 1 to 4 runnable preview Apps (`version: 1`). Shell wrapper invocations like `["sh", "-c", "..."]` are rejected for safety; pass direct argv arrays instead.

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

## 3. `.forgejo/workflows/kabiro-verification.yml` (Exact-Commit Verification)

Verification jobs must target `runs-on: kabiro-verification` and run inside `${{ env.KABIRO_CHECKOUT_ROOT }}`:

```yaml
name: Kabiro Verification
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
      - name: Run checks
        working-directory: ${{ env.KABIRO_CHECKOUT_ROOT }}
        run: npm run check
```

## Automatic Adoption via MCP (`setup`)

You do not have to hand-write these files from scratch. Connect a local coding agent via [External Factory MCP](/docs/factory-mcp/) and use the built-in `setup` tool:

- `setup({ action: "scan", paths: [...] })`: inspects your repository tree for runtimes, CI, IaC, Mastra agents, and env patterns.
- `setup({ action: "validate", files: [{ path, content }, ...] })`: validates all three files against Kabiro's live Zod schemas before committing.
- `setup({ action: "readiness", projectID })`: checks whether the project is ready to admit Workspaces.

## Ready-to-Paste AI-Agent Adoption Prompt

```text
Fetch https://kabiro.org/docs/import-repo.md and adopt this repository for Kabiro:
1. Call Kabiro MCP setup({ action: "scan", paths: [...] }) on the repository paths.
2. Draft .kabiro/actor-template.json, .kabiro/system.json, and .forgejo/workflows/kabiro-verification.yml without altering application logic.
3. Validate all three files via setup({ action: "validate", files: [...] }) until zero schema errors remain.
```

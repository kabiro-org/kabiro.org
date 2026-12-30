---
title: "Repository-Verträge (.kabiro/*)"
description: "Verbindliche Zod-Schema-Referenz für .kabiro/system.json (apps, runtime, architecture, companionRepos, languageServers) und kabiro-verification.yml."
section: "reference"
sectionOrder: 3
order: 1
lang: "de"
slugKey: "repo-contracts"
githubPath: "packages/domain/src/system-contract.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/repo-contracts.md und validiere .kabiro/system.json sowie .forgejo/workflows/kabiro-verification.yml in meinem Repository."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Manifeste programmatisch über MCP setup({ action: 'validate' }) prüfen."
  - slug: "import-repo"
    title: "Repository importieren & einrichten"
    reason: "Mit dem Kaniko Work-Image Builder automatisch gepinnte @sha256 Work-Images bauen."
---

Kabiro speichert optionale Runtime-, Preview-, Architektur-, Companion-Repo- und Verifikations-Metadaten in genau **zwei** Repository-Dateien — streng validiert durch Zod-Schemas (jedes JSON-Manifest begrenzt auf `64 KiB`).

## 1. `.kabiro/system.json`

Ein einziger deklarativer Vertrag (`packages/domain/src/system-contract.ts`). Jeder Abschnitt außer `version: 1` ist optional, solange mindestens ein Abschnitt (`runtime`, `apps`, `architecture`, `release`, `languageServers` oder `companionRepos`) gesetzt ist. Repositories ohne `.kabiro/system.json` starten trotzdem sofort mit Kabiros Standard-`runtime-host`-Image.

### Preview-Apps (`apps` &amp; `primaryApp`)

| Feld | Pflicht | Regeln |
| :--- | :--- | :--- |
| `version` | Ja | Muss `1` sein. |
| `primaryApp` | Wenn `apps` nicht leer | Muss der `id` einer deklarierten App in `apps` entsprechen. |
| `apps[].id` | Ja | Kleinbuchstaben kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Reservierte IDs: `agent`, `ide`, `terminal`, `verification`. |
| `apps[].label` | Ja | Anzeigename in Vorschau und System Studio (max. 64 Zeichen). |
| `apps[].command` | Ja | Explizites argv-Array (`string[]`, 1 bis 32 Einträge, keine Null-Bytes). |
| `apps[].port` | Ja | Eindeutiger TCP-Port (`1024` bis `65535`). |
| `apps[].healthPath` | Ja | Absoluter Pfad ohne Query/Fragment (z. B. `/health`) für ~100 ms `app_ready`-Checks. |
| `apps[].autoStart` | Nein | Optionales Boolean (`false` startet schwere optionale Prozesse erst bei Bedarf). |

### Optionale Multi-Container-Runtime (`runtime`)

Definiert native Substrate-Container und Volumes direkt in `.kabiro/system.json` (kein nested Docker, keine Dev Containers).

| Feld | Pflicht | Regeln &amp; Best Practices |
| :--- | :--- | :--- |
| `runtime.containers` | Ja | 1 bis 8 Container. Muss `name: "work"` mit genau einem `source`-Mount enthalten. Jedes `image` muss per unveränderlichem `@sha256`-Digest gepinnt sein. |
| `runtime.containers[].env` | Nein | Bis zu 32 literale `{ name, value }`-Paare (`ATE_*` und Transport-Variablen werden abgewiesen; Secrets gehören in OpenBao Project Environments). |
| `runtime.containers[].wakeupProbe` | Nein | Optional `{ httpGet: { path, port }, timeoutSeconds? }` für native Sidecar-Services (nicht auf `work` zulässig). |
| `runtime.volumes` | Ja | 1 bis 8 Volumes. Muss `{ name: "source", durableDir: {} }` deklarieren. Unterstützt auch Read-only-OCI-Image-Volumes: `{ name, image: { reference } }`. |
| `runtime.snapshotConfig` | Nein | Optional `{ preferredFidelity: "SNAPSHOT_FIDELITY_MEMORY" \| "SNAPSHOT_FIDELITY_ROOTFS", goldenSnapshotMode? }`. |

### Optionale Abschnitte (`architecture`, `companionRepos`, `languageServers`, `release`)

- **`architecture`:** Optionale explizite Komponenten (`app`, `service`, `worker`, `datastore`, `external`, `pipeline`) und Verbindungen, die im System Studio zusammen mit der Repo-Discovery gerendert werden.
- **`companionRepos`:** Bis zu 8 Read-only-Nachbarprojekte (`{ alias, projectSlug, branch?, readOnly: true }`), die im Explorer der nativen ADE als Cross-Repo-Kontext eingeblendet werden.
- **`languageServers`:** Bis zu 16 eigene LSP-Kommando-/Extension-Overrides (oder `{ disabled: true }`) für die native Monaco-ADE.
- **`release`:** Optionaler Vertrag für unveränderliche Release-Artefakte zur GitOps-Übergabe.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/system.json</span><span>Vollständiges Beispiel</span></div>
  <pre><code>{
  "version": 1,
  "primaryApp": "web",
  "apps": [
    {
      "id": "web",
      "label": "Team Hub",
      "command": ["bun", "run", "dev"],
      "port": 4300,
      "healthPath": "/health"
    }
  ],
  "companionRepos": [
    { "alias": "shared-ui", "projectSlug": "design-system", "readOnly": true }
  ],
  "languageServers": {
    "go": { "command": ["gopls"], "extensions": [".go"] }
  }
}</code></pre>
</div>

## 2. `.forgejo/workflows/kabiro-verification.yml`

Muss auf `pull_request` triggern und genau einen Job für `runs-on: kabiro-verification` definieren. Alle Schritte laufen in `${{ env.KABIRO_CHECKOUT_ROOT }}` exakt gegen den Pull-Request-Commit-SHA, bevor Review und Merge Queue freischalten.

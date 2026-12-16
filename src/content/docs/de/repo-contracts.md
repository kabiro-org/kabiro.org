---
title: "Repository-Verträge (.kabiro/*)"
description: "Verbindliche Zod-Schema-Referenz für .kabiro/actor-template.json, .kabiro/system.json, .kabiro/agents.json und kabiro-verification.yml."
section: "reference"
sectionOrder: 3
order: 1
lang: "de"
slugKey: "repo-contracts"
githubPath: "packages/domain/src/agents-contract.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/repo-contracts.md und validiere alle .kabiro/*-Manifeste sowie .forgejo/workflows/kabiro-verification.yml in meinem Repository."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (10 Tools) & Auth"
    reason: "Manifeste programmatisch über MCP setup({ action: 'validate' }) prüfen."
  - slug: "agents-studio"
    title: "Agents Studio (Framework-unabhängig)"
    reason: "Wie Agents Studio .kabiro/agents.json darstellt und testet."
---

Kabiro speichert Runtime-, Preview-, Verifikations- und Agenten-Metadaten als strikt Zod-validierte JSON- und YAML-Dateien direkt in Ihrem Git-Repository (jeweils max. `64 KiB`).

## 1. `.kabiro/actor-template.json`

Projekt-Subset von Substrates `ActorTemplate`-Format (`packages/runtime-kubernetes/src/substrate-project-template.ts`). Kein verschachteltes Docker, keine Dev Containers.

| Feld | Pflicht | Regeln & Best Practices |
| :--- | :--- | :--- |
| `containers` | Ja | Array aus 1 bis 8 Containern. Muss `name: "work"` mit einmaligem `source`-Mount enthalten. Jedes `image` braucht einen `@sha256`-Digest. |
| `containers[].env` | Nein | Bis zu 32 literale `{ name, value }`-Paare (`${...}` und `$(...)` werden abgelehnt; für Secrets Projekt-Environments nutzen). |
| `containers[].wakeupProbe` | Nein | Optionales `{ httpGet: { path, port }, timeoutSeconds? }` für native Service-Container (nicht auf `work`). |
| `volumes` | Ja | Array aus 1 bis 8 Volumes. Muss `{ name: "source", durableDir: {} }` deklarieren. Unterstützt zudem Read-Only-OCI-Volumes `{ name, image: { reference } }`. |
| `snapshotConfig` | Nein | Optional `{ preferredFidelity: "SNAPSHOT_FIDELITY_MEMORY" \| "SNAPSHOT_FIDELITY_ROOTFS", goldenSnapshotMode? }`. |

<div class="docs-callout">
  <div class="docs-callout-title">Abhängigkeiten für schnelle Kaltstarts vorbacken</div>
  <p>Backen Sie gelockte Projekt-Abhängigkeiten im <code>work</code>-Image vor (oder mounten Sie Toolchains per Read-Only-OCI-Volume <code>volumes[].image.reference</code>), führen Sie beim Kaltstart kein uncached <code>npm ci</code> aus und legen Sie Bundler-Caches (wie Vite <code>cacheDir</code>) unter <code>/tmp</code> statt in <code>durableDir</code> ab.</p>
</div>

## 2. `.kabiro/system.json`

Verbindet Preview-Apps (`packages/domain/src/system-contract.ts`) mit `*.runtime.<domain>`-Routen und der System-Studio-Topologie.

| Feld | Pflicht | Regeln |
| :--- | :--- | :--- |
| `version` | Ja | Muss `1` sein. |
| `primaryApp` | Ja | Muss der `id` einer deklarierten App in `apps` entsprechen. |
| `apps[].id` | Ja | Kleingeschriebenes kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Reserviert: `agent`, `ide`, `terminal`, `verification`. |
| `apps[].label` | Ja | Anzeigename in Preview und System Studio (max. 64 Zeichen). |
| `apps[].command` | Ja | Argv-Array (`string[]`, 1 bis 32 Einträge). Shell-`-c`-Wrapper (`sh -c`, `bash -c`) werden abgewiesen. |
| `apps[].port` | Ja | Eindeutiger TCP-Port (`1024` bis `65535`). |
| `apps[].healthPath` | Ja | Absoluter Pfad ohne Query/Fragment (z. B. `/health`) für ~100 ms `app_ready`-Prüfung. |
| `apps[].autoStart` | Nein | Optionales Boolean (`false` startet optionale schwere Prozesse erst bei Bedarf). |

## 3. `.kabiro/agents.json`

Bindet jedes KI-Agenten-Framework oder CLI in Agents Studio ein (`packages/domain/src/agents-contract.ts`). Inhaltspfade (`instructionsPath`, `knowledgeDir`, `evalsPath`) dürfen niemals traversieren (`..`) oder auf `.git/`, `.forgejo/` oder `.kabiro/` zeigen.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/agents.json</span><span>Zod v1 Schema</span></div>
  <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "support-triage",
      "name": "Support Triage",
      "description": "Klassifiziert Anfragen und entwirft Antworten.",
      "model": "gpt-5.2",
      "reasoningEffort": "medium",
      "instructionsPath": "agents/triage/instructions.md",
      "knowledgeDir": "agents/triage/knowledge",
      "evalsPath": "agents/triage/evals.json",
      "subAgents": ["billing-lookup"],
      "capabilities": {
        "tools": ["lookupCustomer", "createRefundDraft"],
        "mcpServers": [
          {
            "id": "crm",
            "name": "Interner CRM-MCP",
            "url": "https://crm-mcp.internal/mcp",
            "authEnvVar": "CRM_MCP_TOKEN",
            "enabled": true
          }
        ],
        "memory": true,
        "guardrails": ["pii-redaction"],
        "scorers": ["groundedness"],
        "voice": { "enabled": true, "language": "de" },
        "channels": ["web", "api"],
        "workflows": ["refund-escalation"]
      },
      "runtime": {
        "kind": "http",
        "app": "web",
        "chatPath": "/api/agents/support-triage/chat",
        "voiceWsPath": "/api/agents/support-triage/voice",
        "authHeaderEnv": "AGENT_API_TOKEN",
        "authHeaderName": "Authorization"
      },
      "evalCommand": ["bun", "run", "eval:triage"]
    }
  ],
  "workflows": [
    {
      "id": "refund-escalation",
      "name": "Erstattungs-Eskalation",
      "path": "agents/workflows/refund-escalation.ts"
    }
  ]
}</code></pre>
</div>

### Runtime-Adapter-Varianten

- **`kind: "http"`:** Benötigt `app` (passend zu `.kabiro/system.json`), `chatPath` (absoluter Pfad ohne Query/Fragment), optional `voiceWsPath` (dünnes Voice-WebSocket-Relay) sowie optional `authHeaderEnv` / `authHeaderName` (unsichere Header wie `host`, `cookie`, `x-kabiro-*` werden abgewiesen).
- **`kind: "command"`:** Benötigt `command` (`string[]`, 1 bis 32 Argumente, ohne Null-Bytes), das direkt im isolierten Workspace ausgeführt wird.

## 4. `.forgejo/workflows/kabiro-verification.yml`

Muss auf `pull_request` auslösen und exakt einen Job mit `runs-on: kabiro-verification` enthalten. Schritte laufen unter `${{ env.KABIRO_CHECKOUT_ROOT }}` auf dem exakten Pull-Request-Commit-SHA.

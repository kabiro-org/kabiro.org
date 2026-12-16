---
title: "Repository-Verträge (.kabiro/*)"
description: "Vollständige Schema-Referenz für .kabiro/actor-template.json, .kabiro/system.json, .kabiro/agents.json, evals.json und kabiro-verification.yml."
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

Kabiro speichert Runtime-, Preview-, Verifikations- und Agenten-Metadaten als klare, Zod-validierte JSON-/YAML-Dateien direkt in Ihrem Git-Repository.

## 1. `.kabiro/actor-template.json`

Definiert die native Container-Topologie, die Substrate für jeden Workspace und jede Preview ausführt (kein verschachteltes Docker, keine Dev Containers).

| Feld | Pflicht | Hinweise |
| :--- | :--- | :--- |
| `version` | Ja | Muss `1` sein. |
| `containers` | Ja | Map von Containernamen auf `{ image, workdir? }`. Images müssen unveränderliche `@sha256`-Digests nutzen. |
| `prepare` | Nein | Geordnete Befehle in benannten Containern beim Aufbau des Projekt-Basis-Tags (`SourceTag`). Best Practice: Abhängigkeiten und Toolchains im `work`-Image vorbacken (oder Read-Only-OCI-Volumes per `volumes[].image.reference` mounten), Build-Caches in `/tmp` statt `durableDir` halten und optionale Prozesse lazy (`autoStart: false`) starten. |
| `services` | Nein | Langlaufende Dev-Services (`{ id, container, command, port }`) für Preview und `.kabiro/system.json`. |

## 2. `.kabiro/system.json`

Verbindet deklarierte Services mit Live-Preview-Endpunkten (`*.runtime.<domain>`) und System-Studio-Knoten.

| Feld | Pflicht | Hinweise |
| :--- | :--- | :--- |
| `version` | Ja | Muss `1` sein. |
| `apps[].id` | Ja | Kleingeschriebenes kebab-case (`^[a-z][a-z0-9-]{0,26}$`). Wird von HTTP-Adaptern in `.kabiro/agents.json` referenziert. |
| `apps[].name` | Ja | Anzeigename in Preview und System Studio. |
| `apps[].port` | Ja | Container-Port für Kabiros Runtime-Routing. |
| `apps[].healthPath` | Nein | HTTP-Health-Pfad (z. B. `/health`) für ~100 ms `app_ready`-Erkennung. |
| `apps[].service` | Ja | Entspricht einer Service-ID in `.kabiro/actor-template.json`. |

## 3. `.kabiro/agents.json` (Framework-unabhängiger Agenten-Vertrag)

Bindet jedes KI-Agenten-Framework oder CLI in Agents Studio ein (striktes Zod-Schema, max. 64 KiB). Inhaltspfade (`instructionsPath`, `knowledgeDir`, `evalsPath`) dürfen niemals traveriseren (`..`) oder auf `.git/`, `.forgejo/` oder `.kabiro/` zeigen.

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>.kabiro/agents.json</span><span>Zod v1 Schema</span></div>
  <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "support-triage",
      "name": "Support Triage",
      "description": "Klassifiziert Anfragen und entwirft richtliniengeprüfte Antworten.",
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

Standard-Forgejo-Actions-YAML mit `runs-on: kabiro-verification`. Jeder Kandidaten-Commit muss diesen Workflow bestehen, bevor Review und Publish freigeschaltet werden.

---
title: "Eigene KI-Agenten anbinden (Agents Studio)"
description: "Framework-unabhängige HTTP/SSE- und CLI-Wire-Protokolle, evals.json-Schema, Suggestion-PRs und OTel-Trace-Replay für beliebige KI-Agenten."
section: "guides"
sectionOrder: 2
order: 3
lang: "de"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agent-workspace-exec.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/agents-studio.md und https://kabiro.org/de/docs/repo-contracts.md und verdrahte danach .kabiro/agents.json, den HTTP- oder CLI-Adapter und evals.json für die KI-Agenten in meinem Repository."
nextSteps:
  - slug: "system-studio"
    title: "System Studio, OTLP & GitOps"
    reason: "Produktive gen_ai.*-Traces für Offline-Replay ins Agents Studio zurückleiten."
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Vollständige Zod-Schema-Referenz für .kabiro/agents.json."
---

**Agents Studio** (`Agents` im Top-Dock) ist eine **framework-unabhängige, Git-basierte Workbench** zum Testen, Bewerten und Pflegen der eigenen KI-Agenten Ihres Teams. Bleiben Sie bei jedem SDK oder jeder Sprache Ihrer Wahl (Vercel AI SDK, LangGraph, CrewAI, PydanticAI, reines Python, Go oder TypeScript) und binden Sie Agenten über `.kabiro/agents.json` an.

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio zweispaltiger Agenten-Editor und Live-Test-Chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Prompts, Wissensdateien und Evals direkt gegen Git bearbeiten, inklusive Live-Test-Chat und Trace-Inspektion.</figcaption>
</figure>

## Wie Bearbeiten über Rollen hinweg funktioniert

Git ist die alleinige Wahrheitsquelle für Prompts, Wissensordner und Eval-Dateien:

- **Entwicklung mit wachem Personal Workspace:** Änderungen an Instruktionen, Wissensdateien oder `evals.json` schreiben direkt in Ihren Workspace für sofortiges Live-Testen vor dem Commit.
- **Fachbereich (oder pausierter Workspace):** Änderungen öffnen automatisch saubere, nicht-destruktive **Suggestion-Pull-Requests**, sodass Fachexperten Prompts und Testfälle ohne Shell oder IDE verbessern können.
- **Code- & Tool-Änderungen:** Neue Tools oder Umbauten an der Agenten-Logik werden sauber an Kabiros Orchestrator übergeben und durchlaufen den normalen Verifikations-Flow.

## Exakte Wire-Contracts (`http` vs. `command`)

Wählen Sie entweder einen HTTP-Endpunkt in einer Ihrer `.kabiro/system.json`-Apps oder ein CLI-Kommando direkt im Workspace:

<div class="docs-tabs" data-tabs data-tab-sync="agent-adapter">
  <div class="docs-tabs-bar" role="tablist" aria-label="Agent-Adapter Wire-Protokoll">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="http" aria-selected="true">HTTP / SSE Wire-Contract</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cli" aria-selected="false">CLI-Command Wire-Contract</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="http">
    <p>Kabiro sendet <code>POST http://kabiro.internal&lt;chatPath&gt;</code> mit <code>Content-Type: application/json</code> und <code>Accept: text/event-stream, application/json</code> (plus optionalem <code>authHeaderName</code> aus OpenBao <code>authHeaderEnv</code>):</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Request-Body (Kabiro -> Ihr Agent)</span><span>JSON</span></div>
      <pre><code>{
  "agentId": "schaden-triage",
  "sessionId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Kann ich Vertrag #402918 nach 20 Tagen widerrufen?",
  "history": [
    { "role": "user", "content": "Hallo, ich habe eine Frage." },
    { "role": "assistant", "content": "Wobei kann ich helfen?" }
  ]
}</code></pre>
    </div>
    <p>Antworten Sie entweder mit einem einzelnen <code>application/json</code>-Objekt mit <code>text</code> <strong>oder</strong> streamen Sie <code>text/event-stream</code>-Frames (<code>delta</code>, <code>step</code>, <code>done</code>, <code>error</code>):</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Option A: Einzelne JSON-Antwort</span><span>application/json</span></div>
      <pre><code>{
  "text": "Ja, Vertrag #402918 liegt innerhalb der 30-Tage-Frist.",
  "sources": ["knowledge/widerruf-policy.md"],
  "blocked": false
}</code></pre>
    </div>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Option B: Streaming SSE-Antwort</span><span>text/event-stream</span></div>
      <pre><code>data: {"type":"step","step":{"name":"lookupPolicy","status":"ok"}}

data: {"type":"delta","text":"Ja, Vertrag #402918 liegt "}

data: {"type":"delta","text":"innerhalb der 30-Tage-Frist."}

data: {"type":"done","sources":["knowledge/widerruf-policy.md"]}</code></pre>
    </div>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cli" hidden>
    <p>Bei <code>kind: "command"</code> piped Kabiro exakt dasselbe Request-JSON über <code>stdin</code> in Ihren Prozess (und setzt zusätzlich <code>$KABIRO_AGENT_REQUEST</code>).</p>
    <p>Geben Sie entweder zeilenweise JSON-Events (<code>delta</code> / <code>step</code> / <code>done</code> / <code>error</code>) auf <code>stdout</code> für Live-Streaming aus oder ein abschließendes JSON-Objekt <code>{"text": "..."}</code>:</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>agents/policy_cli.py</span><span>Python-Beispiel</span></div>
      <pre><code>import json, sys

req = json.loads(sys.stdin.read())
answer = f"Policy geprüft für: {req['message']}"

print(json.dumps({"type": "delta", "text": answer}), flush=True)
print(json.dumps({"type": "done", "blocked": False}), flush=True)</code></pre>
    </div>
  </div>
</div>

## Deterministische & Multi-Turn `evals.json`-Suites

Verweisen Sie über `evalsPath` in `.kabiro/agents.json` auf ein JSON-Array in Ihrem Repository. Kabiro patcht `evals.json` nicht-destruktiv (eigene Zusatzfelder bleiben erhalten) und prüft deterministische Checks zusätzlich zur erwarteten Antwort:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>agents/claims/evals.json</span><span>JSON</span></div>
  <pre><code>[
  {
    "id": "widerruf-innerhalb-30-tage",
    "category": "policy",
    "name": "Erlaubt Widerruf innerhalb der 30-Tage-Frist",
    "prompt": "Kann ich Vertrag #402918 nach 20 Tagen widerrufen?",
    "followUps": [
      "Wie lange dauert die Erstattung?"
    ],
    "expected": "Bestätigt 30-Tage-Frist und nennt 5 Werktage.",
    "checks": {
      "expectedTools": ["lookupPolicy"],
      "forbiddenTools": ["issueRefundDirect"],
      "mustMatch": ["30"],
      "mustNotMatch": ["sofort garantiert"],
      "minSources": 1,
      "maxLatencyMs": 8000,
      "expectBlocked": false
    }
  }
]</code></pre>
</div>

Eigene Scoring-Logik in pytest, Vitest oder Go? Hinterlegen Sie `"evalCommand": ["uv", "run", "pytest", "tests/evals/"]` direkt am Agenten-Eintrag in `.kabiro/agents.json`.

## Produktions-Trace-Replay

Sobald Produktiv-Agenten OpenTelemetry-`gen_ai.*`-Traces an Kabiro senden (siehe [System Studio, OTLP & GitOps](/de/docs/system-studio/)), erscheinen fehlerhafte oder niedrig bewertete Läufe unter **Tests & Traces**. Dort lassen sie sich offline gegen Prompt-Entwürfe wiederholen und mit einem Klick in `evals.json` übernehmen.

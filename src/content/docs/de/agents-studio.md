---
title: "Agents Studio (Framework-unabhängig)"
description: "Repo-first Test-, Eval-, Observe- und Content-Workbench für beliebige KI-Agenten-Frameworks über .kabiro/agents.json."
section: "guides"
sectionOrder: 2
order: 3
lang: "de"
slugKey: "agents-studio"
githubPath: "packages/domain/src/agents-contract.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/agents-studio.md und https://kabiro.org/de/docs/repo-contracts.md und erstelle danach .kabiro/agents.json und evals.json für die KI-Agenten in meinem Repository."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Das vollständige Zod-Schema für .kabiro/agents.json und evals.json prüfen."
  - slug: "system-studio"
    title: "System Studio & GitOps-Übergabe"
    reason: "Produktive gen_ai.*-Traces beobachten und Agenten in der Topologie abbilden."
---

**Agents Studio** (`Agents` im Top-Dock) ist eine **framework-unabhängige, repo-first Workbench** zum Testen, Evaluieren, Beobachten und Bearbeiten von KI-Agenten direkt gegen Ihr Git-Repository.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">KEIN FRAMEWORK-LOCK-IN</div>
  <p>Kabiro zwingt kein proprietäres Agenten-SDK auf. Entwickeln Sie Agenten mit Vercel AI SDK, LangGraph, CrewAI, PydanticAI, reinem Python, Go oder TypeScript und binden Sie sie über eine einzige <code>.kabiro/agents.json</code>-Datei an.</p>
</div>

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio zweispaltiger Agenten-Editor und Live-Test-Chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Repo-first Workbench: Instruktionen, Fähigkeiten, Eval-Suites und Live-Test-Chat direkt aus Ihrem Git-Repository.</figcaption>
</figure>

## Git als einzige Quelle der Wahrheit

Ihr Repository ist die alleinige Wahrheitsquelle für Prompts, Wissensordner und Eval-Definitionen:

- **Entwicklung (wacher Personal Workspace):** Änderungen an Instruktionen, Wissensdateien oder `evals.json` schreiben direkt in Ihren wachen Personal Workspace für sofortiges Live-Testen.
- **Fachbereich oder pausierter Workspace:** Änderungen öffnen automatisch saubere, nicht-destruktive **Suggestion-Pull-Requests**, sodass Fachexperten Prompts und Wissen ohne Shell oder IDE verbessern können.
- **Kein konkurrierendes Inline-KI-Feld:** Architekturelle Änderungen an Agenten-Code oder Tools werden über einen kontextbezogenen `StudioFocusChip` sauber an Kabiros Orchestrator übergeben.

## Runtime-Adapter (`http` oder `command`)

Binden Sie beliebige Agenten-Laufzeiten in `.kabiro/agents.json` ein (Zod-validiert, 64-KiB-Limit):

<div class="docs-tabs" data-tabs data-tab-sync="agent-adapter">
  <div class="docs-tabs-bar" role="tablist" aria-label="Agent Runtime-Adapter">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="http" aria-selected="true">HTTP / SSE + Voice WS</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cli" aria-selected="false">CLI-Command-Adapter</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="http">
    <p>Leitet den Studio-Live-Chat und optionale Echtzeit-Voice-WebSockets direkt an einen in <code>.kabiro/system.json</code> deklarierten Service weiter:</p>
    <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "schaden-triage",
      "name": "Schaden-Triage-Agent",
      "instructionsPath": "agents/triage/instructions.md",
      "knowledgeDir": "agents/triage/knowledge",
      "evalsPath": "agents/triage/evals.json",
      "runtime": {
        "kind": "http",
        "app": "web",
        "chatPath": "/api/agents/schaden-triage/chat",
        "voiceWsPath": "/api/agents/schaden-triage/voice",
        "authHeaderEnv": "AGENT_INTERNAL_TOKEN"
      }
    }
  ]
}</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cli" hidden>
    <p>Ruft beliebige Python-, Go-, Rust- oder TypeScript-CLI-Agenten direkt im isolierten Workspace auf:</p>
    <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "policy-checker",
      "name": "Policy Checker",
      "instructionsPath": "agents/policy/prompt.md",
      "evalsPath": "agents/policy/evals.json",
      "runtime": {
        "kind": "command",
        "command": ["uv", "run", "python", "-m", "agents.policy_cli"]
      },
      "evalCommand": ["uv", "run", "pytest", "tests/evals/test_policy.py"]
    }
  ]
}</code></pre>
  </div>
</div>

## Nicht-destruktive Evals & Produktions-OTel-Replay

- **Strukturiertes `evals.json`-Patching:** Testfälle ergänzen oder entfernen, ohne eigene Zusatzfelder zu überschreiben. Unterstützt Multi-Turn-`followUps`, deterministische Checks und eigene `evalCommand`-Runner.
- **3-Tab-Studio-Navigation:** Klare Trennung zwischen **Agents**, **Tools & Flows** (visuelle Topologie deklarierter Workflows und Sub-Agenten) sowie **Tests & Traces**.
- **Begrenztes OTel-Replay:** Produktive Agenten senden Standard-OpenTelemetry-`gen_ai.*`-Traces mit automatischer PII-Schwärzung an `/v1/traces`. Fehlerhafte oder schlecht bewertete Traces lassen sich offline wiederholen und mit einem Klick als dauerhafte Regressions-Evals sichern.

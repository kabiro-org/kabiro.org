---
title: "Agents Studio (Framework-Agnostic)"
description: "Repo-first Test, Eval, Observe, and Content Workbench for any AI agent framework via .kabiro/agents.json."
section: "guides"
sectionOrder: 2
order: 3
lang: "en"
slugKey: "agents-studio"
githubPath: "packages/domain/src/agents-contract.ts"
agentPrompt: "Read https://kabiro.org/docs/agents-studio.md and https://kabiro.org/docs/repo-contracts.md, then author .kabiro/agents.json and evals.json for the AI agents in my repository."
nextSteps:
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Inspect the full Zod schema for .kabiro/agents.json and evals.json."
  - slug: "system-studio"
    title: "System Studio & GitOps Handover"
    reason: "Observe production gen_ai.* traces and wire agents into system topology."
---

**Agents Studio** (`Agents` in the top dock) is a **framework-agnostic, repo-first workbench** for testing, evaluating, observing, and editing AI agents directly against your Git repository.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">ZERO FRAMEWORK LOCK-IN</div>
  <p>Kabiro never forces a proprietary agent SDK. Build your agents with Vercel AI SDK, LangGraph, CrewAI, PydanticAI, plain Python, Go, or TypeScript. Connect them through one <code>.kabiro/agents.json</code> manifest.</p>
</div>

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio two-column agent document editor and live test chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio agent document editor in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Repo-first Workbench: inspect instructions, capabilities, eval suites, and live test chat backed directly by your Git repository.</figcaption>
</figure>

## Single Source of Truth in Git

Your repository is the only source of truth for agent prompts, knowledge directories, and eval definitions:

- **Developers (awake Personal Workspace):** Edits to instructions, knowledge files, or `evals.json` write directly into your awake Personal Workspace for immediate live testing.
- **Contributors or paused compute:** Edits automatically open clean, non-destructive **Suggestion Pull Requests** so subject-matter experts can improve prompts and knowledge without needing shell access or an IDE.
- **No competing inline AI boxes:** Architectural changes to agent code or tools hand off cleanly to Kabiro's Orchestrator with a scoped `StudioFocusChip` context.

## Runtime Adapters (`http` or `command`)

Connect any agent runtime inside `.kabiro/agents.json` (Zod-validated, 64 KiB cap):

<div class="docs-tabs" data-tabs data-tab-sync="agent-adapter">
  <div class="docs-tabs-bar" role="tablist" aria-label="Agent runtime adapter">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="http" aria-selected="true">HTTP / SSE + Voice WS</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cli" aria-selected="false">CLI Command Adapter</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="http">
    <p>Route live Studio chat and optional real-time voice WebSockets directly to a service declared in <code>.kabiro/system.json</code>:</p>
    <pre><code>{
  "version": 1,
  "agents": [
    {
      "id": "claims-triage",
      "name": "Claims Triage Agent",
      "instructionsPath": "agents/claims/instructions.md",
      "knowledgeDir": "agents/claims/knowledge",
      "evalsPath": "agents/claims/evals.json",
      "runtime": {
        "kind": "http",
        "app": "web",
        "chatPath": "/api/agents/claims-triage/chat",
        "voiceWsPath": "/api/agents/claims-triage/voice",
        "authHeaderEnv": "AGENT_INTERNAL_TOKEN"
      }
    }
  ]
}</code></pre>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cli" hidden>
    <p>Invoke any Python, Go, Rust, or TypeScript CLI agent directly inside the isolated Workspace:</p>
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

## Non-Destructive Evals & Production OTel Replay

- **Structured `evals.json` Patching:** Upsert, batch-upsert, or delete test cases without clobbering custom fields. Supports multi-turn `followUps`, deterministic checks, and repository-owned `evalCommand` runners.
- **3-Tab Studio Chrome:** Navigate cleanly across **Agents**, **Tools & Flows** (visual topology of declared workflows and sub-agents), and **Tests & Traces**.
- **Bounded OTel Replay:** Production agents emit standard OpenTelemetry `gen_ai.*` traces to Kabiro's `/v1/traces` endpoint with automatic PII redaction. Failing or low-rated production traces can be replayed offline and converted into permanent regression evals in one click.

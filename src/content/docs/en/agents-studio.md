---
title: "Connect Your Own AI Agents (Agents Studio)"
description: "Framework-agnostic HTTP/SSE and CLI wire protocols, evals.json schema, suggestion PRs, and OTel trace replay for any AI agent."
section: "guides"
sectionOrder: 2
order: 3
lang: "en"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agent-workspace-exec.ts"
agentPrompt: "Read https://kabiro.org/docs/agents-studio.md and https://kabiro.org/docs/repo-contracts.md, then wire .kabiro/agents.json, the HTTP or CLI adapter handler, and evals.json for the AI agents in my repository."
nextSteps:
  - slug: "system-studio"
    title: "System Studio, OTLP & GitOps"
    reason: "Stream production gen_ai.* traces back into Agents Studio for offline replay."
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Complete Zod schema reference for .kabiro/agents.json."
---

**Agents Studio** (`Agents` in the top dock) is a **framework-agnostic, Git-backed workbench** for testing, scoring, and editing your team's production AI agents. Keep whatever SDK or language you already prefer (Vercel AI SDK, LangGraph, CrewAI, PydanticAI, plain Python, Go, or TypeScript) and connect it through `.kabiro/agents.json`.

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio two-column agent document editor and live test chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio agent document editor in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Edit prompts, grounded knowledge, and evals directly against Git alongside live test chat and trace inspection.</figcaption>
</figure>

## How Editing Works Across Roles

Git is the single source of truth for agent prompts, knowledge folders, and eval files:

- **Developers with an awake Personal Workspace:** Edits to instructions, knowledge files, or `evals.json` write directly into your Workspace so you can test changes live before committing.
- **Product Contributors (or paused compute):** Edits automatically open clean, non-destructive **Suggestion Pull Requests**, allowing domain experts to improve prompts and test cases without shell access or an IDE.
- **Code & Tool Changes:** Adding tools or refactoring agent orchestration hands off cleanly to Kabiro's Orchestrator so coding agents produce normal, verified diffs.

## Exact Wire Contracts (`http` vs. `command`)

Choose either an HTTP endpoint inside one of your `.kabiro/system.json` apps or a CLI command executed directly inside the Workspace:

<div class="docs-tabs" data-tabs data-tab-sync="agent-adapter">
  <div class="docs-tabs-bar" role="tablist" aria-label="Agent adapter wire protocol">
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="http" aria-selected="true">HTTP / SSE Wire Contract</button>
    <button type="button" role="tab" class="docs-tab-btn" data-tab-key="cli" aria-selected="false">CLI Command Wire Contract</button>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="http">
    <p>Kabiro sends <code>POST http://kabiro.internal&lt;chatPath&gt;</code> with <code>Content-Type: application/json</code> and <code>Accept: text/event-stream, application/json</code> (plus your optional <code>authHeaderName</code> resolved from OpenBao <code>authHeaderEnv</code>):</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Request Body (Kabiro -> Your Agent)</span><span>JSON</span></div>
      <pre><code>{
  "agentId": "claims-triage",
  "sessionId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Can I cancel policy #402918 after 20 days?",
  "history": [
    { "role": "user", "content": "Hi, I have a question." },
    { "role": "assistant", "content": "How can I help?" }
  ]
}</code></pre>
    </div>
    <p>Respond either with a single <code>application/json</code> object containing <code>text</code>, <strong>or</strong> stream <code>text/event-stream</code> frames (<code>delta</code>, <code>step</code>, <code>done</code>, <code>error</code>):</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Option A: Single JSON Response</span><span>application/json</span></div>
      <pre><code>{
  "text": "Yes, policy #402918 is within the 30-day cancellation window.",
  "sources": ["knowledge/cancellation-policy.md"],
  "blocked": false
}</code></pre>
    </div>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>Option B: Streaming SSE Response</span><span>text/event-stream</span></div>
      <pre><code>data: {"type":"step","step":{"name":"lookupPolicy","status":"ok"}}

data: {"type":"delta","text":"Yes, policy #402918 is within "}

data: {"type":"delta","text":"the 30-day cancellation window."}

data: {"type":"done","sources":["knowledge/cancellation-policy.md"]}</code></pre>
    </div>
  </div>
  <div class="docs-tab-panel" role="tabpanel" data-tab-panel="cli" hidden>
    <p>For <code>kind: "command"</code>, Kabiro pipes the exact same JSON request object into your process on <code>stdin</code> (and exposes it in <code>$KABIRO_AGENT_REQUEST</code>).</p>
    <p>Emit either newline-delimited JSON events (<code>delta</code> / <code>step</code> / <code>done</code> / <code>error</code>) to <code>stdout</code> for live streaming, or print one final JSON object <code>{"text": "..."}</code> on exit:</p>
    <div class="docs-code-file">
      <div class="docs-code-file-bar"><span>agents/policy_cli.py</span><span>Python Example</span></div>
      <pre><code>import json, sys

req = json.loads(sys.stdin.read())
answer = f"Checked policy for: {req['message']}"

print(json.dumps({"type": "delta", "text": answer}), flush=True)
print(json.dumps({"type": "done", "blocked": False}), flush=True)</code></pre>
    </div>
  </div>
</div>

## Writing Deterministic & Multi-Turn `evals.json` Suites

Point `evalsPath` in `.kabiro/agents.json` at a JSON array in your repository. Kabiro patches `evals.json` non-destructively (preserving any custom keys you add) and evaluates deterministic checks alongside expected answers:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>agents/claims/evals.json</span><span>JSON</span></div>
  <pre><code>[
  {
    "id": "refund-within-30-days",
    "category": "policy",
    "name": "Allows cancellation within 30-day window",
    "prompt": "Can I cancel policy #402918 after 20 days?",
    "followUps": [
      "How long does the refund take to arrive?"
    ],
    "expected": "Confirms eligibility within 30 days and states 5 business days.",
    "checks": {
      "expectedTools": ["lookupPolicy"],
      "forbiddenTools": ["issueRefundDirect"],
      "mustMatch": ["30"],
      "mustNotMatch": ["guaranteed immediately"],
      "minSources": 1,
      "maxLatencyMs": 8000,
      "expectBlocked": false
    }
  }
]</code></pre>
</div>

Need custom scoring logic in pytest, Vitest, or Go? Set `"evalCommand": ["uv", "run", "pytest", "tests/evals/"]` on the agent entry in `.kabiro/agents.json`.

## Production Trace Replay

When production agents emit OpenTelemetry `gen_ai.*` traces to Kabiro (see [System Studio, OTLP & GitOps](/docs/system-studio/)), failing or low-rated runs appear under **Tests & Traces**. You can replay any trace offline against a draft prompt and promote it into `evals.json` in one click.

---
title: "Agents Studio & Workflow Canvas"
description: "Build, evaluate, and version Mastra AI agents and branching workflows with interactive suspend() approval gates and OTel trace replay."
section: "product"
sectionOrder: 2
order: 3
lang: "en"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agents-workspace.tsx"
---

**Agents Studio** is a native Apache-2.0 workbench in the top dock (`Agents`) for building production AI agents and multi-step workflows right alongside your application code.

## Two-Column Agent Document Editor

Author Mastra agents directly in your project with full Git traceability:

- **System Instructions & Prompt History:** Edit instructions with versioned snapshots (`v1`, `v2`, ...) and prompt comparison.
- **Knowledge, Tools & Skills:** Attach knowledge documents, scoped Skills, MCP tools, or custom code tools.
- **Model & Parameters:** Inherit project model defaults or select an allowed model and temperature.
- **Live Test Chat & Evals:** Test instructions immediately in the right-hand pane, generate evaluation suites, and track pass rates across prompt snapshots.
- **Bidirectional Repo Sync:** Click **Integrate in repo** (`publishToRepo` / `syncFromRepo`) to keep Agents Studio synchronized with TypeScript source files in Git.

## Horizontal Branching Workflow Canvas

Build deterministic multi-agent workflows visually on a horizontal graph canvas (`src/mastra/workflows/*.ts`):

- Combine triggers, TypeScript functions, specialized agents, parallel branches, and conditional routers.
- Insert interactive **`suspend()` Human Approval Gates** anywhere in a workflow. During a live test run, execution pauses cleanly at the gate so a reviewer can inspect inputs, add a note, and click **Reject** or **Approve & resume**.
- Inspect step-by-step latencies and payloads in the right-hand execution trace, or replay real production `gen_ai.*` OpenTelemetry traces captured via Kabiro's OTLP intake.

---
title: "Agents Studio & Workflow Canvas"
description: "Build, evaluate, and version Mastra AI agents and branching workflows with interactive suspend() human approval gates and OTel replay."
section: "product"
sectionOrder: 2
order: 3
lang: "en"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agents-workspace.tsx"
---

**Agents Studio** (`Agents` in the top dock) is a native Apache-2.0 workbench (`@mastra/core`) for designing, evaluating, and shipping production AI agents and branching workflows right inside your project repository.

<figure>
  <img src="/screens/agents-workflow-light.jpg" alt="Kabiro Agents Studio horizontal workflow canvas with branching paths and live approval gate" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-workflow-dark.jpg" alt="Kabiro Agents Studio horizontal workflow canvas in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Horizontal Workflow Canvas: inspect conditional branches, parallel steps, and interactive suspend() approval gates during live runs.</figcaption>
</figure>

## Two-Column Agent Editor & Evals

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio two-column agent document editor and live test chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio agent document editor in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Agent Document Editor: system instructions with snapshot history, knowledge, Skills, MCP tools, and live test chat side by side.</figcaption>
</figure>

- **Prompt History & A/B Comparison:** Version system instructions as snapshots (`v1`, `v2`, ...) and diff draft prompts side by side against `main`.
- **Knowledge, Tools & Skills:** Attach grounded knowledge files, scoped Skills, approved MCP tools, or custom TypeScript tools.
- **Evals & Delivery Gates:** Generate eval suites from real prompts or production traces, run regressions, and surface pass rates directly inside Ticket verification checks.
- **1-Click Repo Sync:** Sync existing Mastra files from Git (`agents({ action: "syncRepo" })`) or publish edits as a clean Pull Request (`agents({ action: "publishToRepo" })`).

## Horizontal Workflow Canvas & `suspend()` Human Gates

Workflows live as standard TypeScript in your repository (e.g. `src/mastra/workflows/triage.ts`). Any step can call `suspend()` to pause execution until a human reviewer approves or rejects:

```ts
import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const billingApproval = createStep({
  id: "billing-approval",
  inputSchema: z.object({ ticketId: z.string(), refundEur: z.number() }),
  resumeSchema: z.object({ approved: z.boolean(), reviewerNote: z.string().optional() }),
  outputSchema: z.object({ status: z.enum(["approved", "rejected"]) }),
  execute: async ({ inputData, resumeData, suspend }) => {
    if (!resumeData) {
      return await suspend({
        reason: `Refund of €${inputData.refundEur} requires billing sign-off`,
      });
    }
    return { status: resumeData.approved ? "approved" : "rejected" };
  },
});
```

During a live test run in Agents Studio, execution pauses cleanly at `billing-approval` so a reviewer can inspect payloads, add a note, and click **Reject** or **Approve & resume**.

## Production OTel Trace Replay

Production agents emit standard OpenTelemetry `gen_ai.*` traces via `KABIRO_OTEL_ENDPOINT` (`/v1/traces` with automatic PII redaction). Failing or low-rated production traces flow back into **Agents Studio** so teams can replay them offline and turn them into permanent regression evals in one click.

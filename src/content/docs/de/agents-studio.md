---
title: "Agents Studio & Workflow-Canvas"
description: "Mastra-KI-Agenten und verzweigte Workflows mit Prompt-Historie, Evals, interaktiven suspend()-Freigaben und OTel-Replay bauen."
section: "product"
sectionOrder: 2
order: 3
lang: "de"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agents-workspace.tsx"
---

**Agents Studio** (`Agents` im Top-Dock) ist die native Apache-2.0-Workbench (`@mastra/core`), mit der Teams produktive KI-Agenten und verzweigte Workflows direkt im Projekt-Repository entwerfen, prüfen und ausliefern.

<figure>
  <img src="/screens/agents-workflow-light.jpg" alt="Kabiro Agents Studio horizontaler Workflow-Canvas mit Verzweigungen und Freigabe-Gate" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-workflow-dark.jpg" alt="Kabiro Agents Studio horizontaler Workflow-Canvas im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Horizontaler Workflow-Canvas: Bedingungen, parallele Pfade und interaktive suspend()-Freigabe-Gates im Live-Testlauf prüfen.</figcaption>
</figure>

## Zweispaltiger Agent-Editor & Evals

<figure>
  <img src="/screens/agents-studio-light.jpg" alt="Kabiro Agents Studio zweispaltiger Agent-Editor mit Live-Test-Chat" class="dark:hidden" loading="lazy" />
  <img src="/screens/agents-studio-dark.jpg" alt="Kabiro Agents Studio Agent-Editor im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Agent-Editor: System-Instruktionen mit Snapshot-Historie, Wissen, Skills, MCP-Tools und Live-Test-Chat nebeneinander.</figcaption>
</figure>

- **Prompt-Historie & A/B-Vergleich:** Versionieren Sie System-Instruktionen als Snapshots (`v1`, `v2`, ...) und vergleichen Sie Entwürfe direkt gegen `main`.
- **Wissen, Tools & Skills:** Binden Sie Wissensdokumente, gegliederte Skills, freigegebene MCP-Tools oder eigene TypeScript-Tools an.
- **Evals & Delivery-Gates:** Erzeugen Sie Eval-Suites aus Prompts oder echten Produktions-Traces, führen Sie Regressionstests aus und zeigen Sie Bestehensquoten direkt in den Ticket-Checks an.
- **1-Klick-Repo-Sync:** Synchronisieren Sie vorhandene Mastra-Dateien aus Git (`agents({ action: "syncRepo" })`) oder veröffentlichen Sie Änderungen als sauberen Pull Request (`agents({ action: "publishToRepo" })`).

## Horizontaler Workflow-Canvas & `suspend()`-Gates

Workflows liegen als normales TypeScript im Repository (z. B. `src/mastra/workflows/triage.ts`). Jeder Schritt kann über `suspend()` pausieren, bis ein Mensch freigibt oder ablehnt:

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
        reason: `Erstattung über €${inputData.refundEur} erfordert Freigabe`,
      });
    }
    return { status: resumeData.approved ? "approved" : "rejected" };
  },
});
```

Im Live-Testlauf im Agents Studio pausiert der Workflow exakt bei `billing-approval`, sodass ein Prüfer Payloads kontrollieren, eine Notiz ergänzen und **Reject** oder **Approve & resume** wählen kann.

## Produktions-OTel-Trace-Replay

Produktive Agenten senden Standard-OpenTelemetry-`gen_ai.*`-Traces an `KABIRO_OTEL_ENDPOINT` (`/v1/traces` mit automatischer PII-Schwärzung). Fehlerhafte oder schlecht bewertete Spuren fließen zurück ins **Agents Studio**, wo Teams sie offline abspielen und mit einem Klick in dauerhafte Regression-Evals verwandeln.

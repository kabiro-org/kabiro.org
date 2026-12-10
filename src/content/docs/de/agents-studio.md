---
title: "Agents Studio & Workflow-Canvas"
description: "Mastra-KI-Agenten und verzweigte Workflows mit Prompt-Historie, Evals, suspend()-Freigaben und OTel-Trace-Replay bauen."
section: "product"
sectionOrder: 2
order: 3
lang: "de"
slugKey: "agents-studio"
githubPath: "apps/kabiro/src/agents/studio/agents-workspace.tsx"
---

**Agents Studio** ist die native Apache-2.0-Entwicklungsumgebung im Top-Dock (`Agents`), mit der Teams produktive KI-Agenten und mehrstufige Workflows direkt neben ihrem Anwendungscode bauen und testen.

## Zweispaltiger Agent-Editor

Entwerfen und versionieren Sie Mastra-Agenten mit voller Git-Nachvollziehbarkeit:

- **System-Instruktionen & Prompt-Historie:** Bearbeiten Sie Instruktionen mit Snapshots (`v1`, `v2`, ...) und direktem Prompt-Vergleich.
- **Wissen, Tools & Skills:** Binden Sie Wissensdokumente, freigegebene Skills, MCP-Tools oder eigene Code-Tools an.
- **Modell & Parameter:** Übernehmen Sie Projekt-Standardmodelle oder wählen Sie freigegebene Modelle und Temperatur.
- **Live-Test-Chat & Evals:** Testen Sie Änderungen sofort rechts im Live-Chat, generieren Sie Eval-Suites und vergleichen Sie Bestehensquoten über Prompt-Versionen hinweg.
- **Bidirektionaler Repo-Sync:** Über **Integrate in repo** (`publishToRepo` / `syncFromRepo`) bleiben Agents Studio und TypeScript-Quelldateien in Git synchron.

## Horizontaler Workflow-Canvas

Modellieren Sie deterministische Multi-Agenten-Workflows visuell auf einem horizontalen Graphen (`src/mastra/workflows/*.ts`):

- Kombinieren Sie Trigger, TypeScript-Funktionen, spezialisierte Agenten, parallele Zweige und Bedingungen.
- Setzen Sie interaktive **`suspend()` Human-Approval-Gates** an jeder beliebigen Stelle im Workflow. Im Live-Testlauf pausiert die Ausführung exakt am Gate, sodass ein Prüfer Eingaben kontrollieren, eine Notiz ergänzen und auf **Reject** oder **Approve & resume** klicken kann.
- Prüfen Sie Latenzen und Payloads Schritt für Schritt im Execution-Trace rechts oder spielen Sie echte produktive `gen_ai.*`-OpenTelemetry-Traces aus Kabiros OTLP-Intake erneut ab.

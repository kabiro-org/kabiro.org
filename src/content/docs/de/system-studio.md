---
title: "System Studio & GitOps-Übergabe"
description: "Beobachtete 2D-Architektur-Topologie, unveränderliche Releases, begrenzte OTLP-Signale und GitOps-IaC/CI-Übergabe ohne Produktiv-Credentials."
section: "guides"
sectionOrder: 2
order: 4
lang: "de"
slugKey: "system-studio"
githubPath: "packages/domain/src/system-topology.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/system-studio.md und prüfe mein Repository, um .kabiro/system.json, OTLP-Signale und GitOps-IaC/CI-Workflows einzurichten."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning-Audits"
    reason: "Wiederkehrende Signale und Repo-Audits mit Guardrail-Tickets verknüpfen."
  - slug: "security-and-ops"
    title: "Identität, Sicherheit & Backups"
    reason: "Das 4-Zonen-Vertrauensmodell und die Backup-Strategie prüfen."
---

**System Studio** (`System` im Top-Dock) bündelt **Beobachtete Topologie**, **Releases**, **OTLP-Signale** und **GitOps-Übergabe** für Web-Services, Background-Worker, Datenbanken, MCP-Integrationen und KI-Agenten.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">NULL PRODUKTIONS-CREDENTIALS IN KABIRO</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals AWS-/Azure-/GCP-Deploy-Keys und hostet keinen Cloud-Deploy-OIDC-Issuer. Produktions-Deployments verbleiben vollständig in Ihrem eigenen CI/CD- oder GitOps-Controller (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Beobachtete 2D-Architektur-Topologie

System Studio funktioniert sofort auf jedem Bestands-Repository mit **null Cloud-Credentials**, indem vier Quellen auf einem interaktiven Canvas zusammengeführt werden:

- **Repository-Erkennung:** Services, Datenbanken, IaC-Dateien (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`) und CI/CD-Pipelines direkt aus Git.
- **Lokale & Staging-Ausführung:** Deklarierte Apps und Health-Pfade aus `.kabiro/system.json` und `.kabiro/actor-template.json`.
- **Agenten- & MCP-Kanten:** Agenten, Workflows und verbundene MCP-Server aus `.kabiro/agents.json` und Projektkonfiguration.
- **Live-OpenTelemetry-Signale:** Echte Service-Namen, Versionen, Umgebungen, Fehlerraten, Latenzen und offene Incidents über begrenzten OTLP/HTTP-JSON-Intake.

## 2. GitOps-Übergabe für IaC & CI/CD

Wenn Ihr Team einen neuen Service, eine Datenbank oder eine Queue aus dem System-Studio-Katalog ergänzt:

1. System Studio übergibt den strukturierten Kontext an **Kabiros Orchestrator** (kein konkurrierendes Inline-KI-Feld).
2. Ein Coding-Agent aktualisiert `.kabiro/actor-template.json` / `.kabiro/system.json` für die lokale Substrate-Ausführung **und** erstellt prüfbare Produktiv-IaC- sowie CI/CD-Workflow-Diffs in Git.
3. Die Änderung durchläuft Kabiros reguläre Verifikation am exakten Commit und die menschliche Freigabe.
4. Nach dem Merge oder der Veröffentlichung als **unveränderliches Release-Artefakt** (mit Commit-SHA und Prüfsummen) rollt Ihre eigene GitOps-Pipeline das Artefakt in Produktion aus.

## 3. Begrenzte OTLP-Signale & Incident-Diagnose

Kabiro nimmt begrenzte OTLP/HTTP-JSON-Payloads über `monitoring/` entgegen (gebaut für Incident-Diagnose und Agenten-Evals, niemals als hochvolumiger APM-Log-Lake):

- **Anwendungs-Incidents:** Fehler-Spitzen erscheinen direkt an den betroffenen Knoten im System Studio mit Diagnose-Kontext und 1-Klick-Ticket-Erstellung.
- **GenAI-Traces (`gen_ai.*`):** Werden automatisch PII-bereinigt und direkt mit dem **Agents Studio** für Offline-Replay und Regressions-Evals verknüpft.

---
title: "System Studio, OTLP & GitOps"
description: "Beobachtete 2D-Topologie, exakter OTLP/HTTP-JSON-Trace-Intake und GitOps-Übergabe ohne Produktiv-Credentials an ArgoCD, Flux oder CI/CD."
section: "guides"
sectionOrder: 2
order: 4
lang: "de"
slugKey: "system-studio"
githubPath: "apps/kabiro/src/integrations/monitoring/routes.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/system-studio.md und hilf mir beim Einrichten von OTLP/HTTP-JSON-Tracing und GitOps-IaC/CI-Übergabe für mein Repository."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Wiki, Skills & Learning-Audits"
    reason: "Wiederkehrende Produktions-Signale und Repo-Audits mit Guardrail-Tickets verknüpfen."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "Geprüfte Releases automatisch zu GitHub oder GitLab spiegeln."
---

**System Studio** (`System` im Top-Dock) gibt Teams eine zentrale Live-Ansicht über **beobachtete Architektur-Topologie**, **unveränderliche Releases**, **begrenzte OTLP-Signale** und **GitOps-Übergabe**, ohne jemals Produktions-Cloud-Credentials in Kabiro zu speichern.

<div class="docs-callout" data-tone="boundary">
  <div class="docs-callout-title">NULL PRODUKTIONS-CREDENTIALS IN KABIRO</div>
  <p>Kabiro führt niemals Produktions-Cloud-Applies aus, speichert niemals AWS-/Azure-/GCP-Deploy-Keys und hostet keinen Cloud-Deploy-OIDC-Issuer. Produktions-Rollouts laufen strikt in Ihrem eigenen CI/CD- oder GitOps-Controller (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Beobachtete 2D-Architektur-Topologie

System Studio funktioniert vom ersten Tag an mit null Cloud-Credentials, indem es vier Quellen auf einem Canvas vereint:

- **Repository-Erkennung:** Services, Datenbanken, IaC-Dateien (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`) und CI/CD-Pipelines aus Git.
- **Lokale & Staging-Verträge:** Deklarierte Preview-Apps und Health-Pfade aus `.kabiro/system.json` und `.kabiro/actor-template.json`.
- **Agenten- & MCP-Kanten:** Agenten, Workflows und verbundene MCP-Server aus `.kabiro/agents.json`.
- **Live-OpenTelemetry-Signale:** Service-Versionen, Umgebungen, Fehlerraten, Latenzen und offene Incidents per OTLP/HTTP-JSON.

## 2. Exakter OTLP/HTTP-JSON-Intake-Contract

Legen Sie unter **Projekt-Einstellungen → Monitoring** einen Eingangs-Hook an, um Ihre gescopete Endpunkt-URL zu erzeugen:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>Umgebung Ihrer Produktiv-App</span><span>env</span></div>
  <pre><code>OTEL_EXPORTER_OTLP_ENDPOINT="https://&lt;ihr-kabiro&gt;/hooks/inputs/&lt;hookId&gt;/&lt;credential&gt;"
OTEL_EXPORTER_OTLP_PROTOCOL="http/json"</code></pre>
</div>

Standard-OpenTelemetry-HTTP/JSON-Exporter hängen automatisch `/v1/traces` an und senden `POST`-Payloads an diese URL. Die wichtigsten Regeln:

- **Protokoll & Limits:** `POST` mit `Content-Type: application/json`, maximal **512 KiB** pro OTLP-Batch (Browser-Requests mit `Origin`-Header werden abgewiesen; Intake ist rein Server-to-Server).
- **Automatische PII-Schwärzung:** Prompts und Antworten auf `gen_ai.*`-Spans werden vor dem Speichern bereinigt.
- **Erkannte Resource- & Span-Attribute:**

| Attribut | Wirkung in Kabiro |
| :--- | :--- |
| `service.name`, `service.version`, `deployment.environment.name` | Ordnet Spans dem passenden Knoten, der Release-Version und Umgebung in der System-Topologie zu. |
| `http.route` + Fehlerstatus | Sammelt Incidents am betroffenen Service-Knoten inkl. 1-Klick-Ticket-Erstellung. |
| `gen_ai.agent.name`, `gen_ai.request.model`, `gen_ai.prompt.version` | Verknüpft Traces direkt mit dem passenden Agenten im Agents Studio (**Tests & Traces**). |
| `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`, `feedback.score` | Liefert Laufzeiten, Token-Metriken und Low-Score-Filter für Offline-Eval-Replay. |

## 3. So läuft die GitOps-Übergabe End-to-End ab

Wenn Sie im System Studio einen neuen Service, eine Datenbank oder eine Queue ergänzen (oder Infrastruktur anpassen):

1. System Studio übergibt den strukturierten Kontext an **Kabiros Orchestrator**, der einen Coding-Lauf in einem isolierten Workspace startet.
2. Der Coding-Agent aktualisiert `.kabiro/actor-template.json` / `.kabiro/system.json` für die lokale Substrate-Ausführung **und** erstellt prüfbare IaC- sowie CI-Workflow-Diffs in Git (z. B. Terraform-Module, Helm-Values oder `.github/workflows/deploy.yml`).
3. Der Diff durchläuft Kabiros reguläre Verifikation am exakten Commit, Read-Only Auto-Review und menschliche Freigabe.
4. Ein Klick auf **Publish** erzeugt ein unveränderliches Release-Artefakt und spiegelt den geprüften Commit/Tag per Push-Mirror zu GitHub oder GitLab, wo Ihr bestehendes **GitHub Actions, GitLab CI, ArgoCD oder Flux** den Rollout mit Ihrer eigenen Cloud-IAM ausführt.

---
title: "System Studio, OTLP & GitOps"
description: "Beobachtete 2D-Architektur-Topologie, begrenzter OTLP/HTTP-JSON-Signal-Ingest, unveränderliche Releases mit Provenance Bundles und GitOps-Übergabe ohne Cloud-Credentials."
section: "guides"
sectionOrder: 2
order: 3
lang: "de"
slugKey: "system-studio"
githubPath: "apps/kabiro/src/integrations/monitoring/routes.ts"
agentPrompt: "Lies https://kabiro.org/de/docs/system-studio.md und hilf mir, OTLP/HTTP-JSON-Signale und die GitOps-IaC/CI-Übergabe für mein Repository anzubinden."
nextSteps:
  - slug: "wiki-and-skills"
    title: "Projekt-Wiki, Skills & MCP-Bibliothek"
    reason: "Architektur-Runbooks, Skills und externe MCP-Verbindungen strukturiert pflegen."
  - slug: "helm-production"
    title: "Helm-Chart, Substrate & Git-Mirrors"
    reason: "Verifizierte Releases direkt zu GitHub oder GitLab spiegeln."
---

**System Studio** (`System` in der Left-Rail) liefert Engineering-Teams eine gemeinsame Live-Ansicht aus **beobachteter Architektur-Topologie**, **unveränderlichen Releases &amp; Provenance Bundles**, **begrenzten OTLP-Signalen** und **GitOps-Übergabe** — ohne jemals Produktiv-Cloud-Credentials in Kabiro zu speichern.

<div class="docs-callout">
  <div class="docs-callout-title">Null Produktiv-Credentials in Kabiro</div>
  <p>Kabiro führt niemals Produktiv-Cloud-Applies aus, speichert keine AWS-/Azure-/GCP-Deploy-Keys und hostet keinen Cloud-Deploy-OIDC-Issuer. Produktiv-Rollouts laufen strikt in Ihrer eigenen CI/CD- oder GitOps-Steuerung (ArgoCD, Flux, GitHub Actions, GitLab CI, Terraform, OpenTofu).</p>
</div>

## 1. Beobachtete 2D-Architektur-Topologie

System Studio funktioniert ab Tag eins ohne Cloud-Zugangsdaten, indem es drei autoritative Quellen auf einer Fläche vereint:

- **Repository-Discovery:** Services, Datastores, IaC-Dateien (`terraform`, `opentofu`, `pulumi`, `helm`, `compose`) und CI/CD-Pipelines direkt aus Git.
- **System-Vertrag:** Deklarierte Preview-Apps, `runtime`-Container sowie optionale explizite `architecture`-Komponenten und Verbindungen aus `.kabiro/system.json`.
- **Live-OpenTelemetry-Signale:** Service-Versionen, Umgebungen, Fehlerraten, Latenzen und offene Incidents via OTLP/HTTP-JSON.

## 2. Begrenzter OTLP/HTTP-JSON-Signal-Ingest

Legen Sie unter **Einstellungen → Signale &amp; Monitoring** einen Monitoring-Input-Hook an, um Ihre gescopete Endpunkt-URL zu erhalten:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>Produktiv-App Environment</span><span>env</span></div>
  <pre><code>OTEL_EXPORTER_OTLP_ENDPOINT="https://&lt;ihr-kabiro&gt;/hooks/inputs/&lt;hookId&gt;/&lt;credential&gt;"
OTEL_EXPORTER_OTLP_PROTOCOL="http/json"</code></pre>
</div>

Standard-OpenTelemetry-HTTP/JSON-Exporter hängen automatisch `/v1/traces` an und senden JSON-Payloads per `POST`:

- **Protokoll &amp; Limits:** `POST` mit `Content-Type: application/json`, maximal **512 KiB** pro Batch (Browser-Requests mit `Origin`-Header werden abgewiesen; rein Server-zu-Server).
- **Automatische PII-Schwärzung:** Sensible Prompt-/Payload-Attribute werden vor der Speicherung bereinigt.
- **Erkannte Attribute:**

| Attribut | Wirkung in Kabiro |
| :--- | :--- |
| `service.name`, `service.version`, `deployment.environment.name` | Ordnet Spans dem passenden Knoten, der Release-Version und der Umgebung in der Topologie zu. |
| `http.route` + Fehlerstatus | Aggregiert Incidents am betroffenen Service mit 1-Klick-Ticket-Erstellung. |

## 3. Releases, Provenance Bundles & GitOps-Übergabe

Wenn Sie aus dem System Studio heraus Infrastruktur weiterentwickeln oder ein Release schnüren:

1. System Studio übergibt den strukturierten Kontext an den **Single Companion** (Orchestrator-Thread), der ein Ticket anlegt und einen verifizierten Coding-Run in einer isolierten microVM startet.
2. Der Coding-Agent aktualisiert `.kabiro/system.json` für lokale Substrate-Ausführung **und** schreibt prüfbare IaC- und CI-Workflow-Diffs direkt in Git (z. B. Terraform-Module, Helm-Values oder `.github/workflows/deploy.yml`).
3. Der Change durchläuft Exact-Commit-Verification, **Evidence Deck** / **Safety Proof** und Ihre **Delivery Policy** (`Standard`, `Human approval` oder `Four-eyes`).
4. Beim Veröffentlichen entsteht ein unveränderliches **Release** samt 1-Klick-Export als **SLSA-/in-toto-Provenance-Bundle (`.json`)**, und der Push-Mirror überträgt Commit/Tag zu GitHub oder GitLab, wo Ihr **ArgoCD, Flux, GitHub Actions oder GitLab CI** mit Ihrer eigenen Cloud-IAM ausrollt.

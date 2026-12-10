---
title: "System Studio & Direct Cloud Connect"
description: "Einheitlicher 2D-Architektur-Canvas, Pulumi-TypeScript-Pläne, kurzlebige OIDC-Federation und Live-OTLP-Signale."
section: "product"
sectionOrder: 2
order: 4
lang: "de"
slugKey: "system-studio"
githubPath: "docs/architecture/deploy-targets.md"
---

**System Studio** (`System` im Top-Dock) vereint **Topologie**, **Releases**, **Signale** und **Deploy-Targets** auf einer durchgängigen Betriebsoberfläche für klassische Anwendungen und KI-Agenten.

## Observed vs. Managed auf einem Canvas

Der 2D-Architektur-Canvas modelliert Web-Services, Serverless-Funktionen, Datenbanken, Queues und Mastra-Agenten einheitlich:

1. **Observed (Brownfield, ohne Cloud-Credentials):** Funktioniert sofort für jedes Projekt durch Analyse von Repo-Services, `infra/*.ts`, angebundenen MCPs, bestätigten Releases und Live-OpenTelemetry (`service.name`, `service.version`, `deployment.environment.name`, Fehlerraten, Latenzen und Incidents).
2. **Managed (Pulumi TypeScript `refresh → plan → approve → apply`):** Blendet strukturierte `+ / ~ / -` Plan-Diffs, Freigabe-Gates, Apply-Status und Live-URLs direkt an den Knoten ein. Visuelle Änderungen werden sauber an den Kabiro-Orchestrator übergeben, sodass Coding-Agenten prüfbare IaC-Diffs in Git erzeugen statt Zustand in einer proprietären GUI-Datenbank einzusperren.

## Direct Cloud Connect (Kurzlebiges OIDC)

Deploy-Targets geben niemals Cloud-Zugangsdaten an Coding-Workspaces, KI-Agenten oder Staging-Previews weiter:

- **AWS / GCP / Azure:** Kurzlebige **OIDC-Workload-Identity-Federation**. Kabiro stellt signierte RS256-OIDC-Discovery- und JWKS-Endpunkte (`/api/deploy-oidc/.well-known/openid-configuration` & `/api/deploy-oidc/jwks.json`) bereit, sodass jeder Job automatisch kurzlebige Tokens erzeugt.
- **Cloudflare / Hetzner / Kubernetes:** Geltungsbereich-beschränkte API-Tokens oder Kubeconfigs, verschlüsselt in einem isolierten OpenBao-Namespace (`deploy-targets/<project>/<target>`).
- **Zero-Privilege-Ephemeral-Runner-Pods:** Pulumi läuft in kurzlebigen Kubernetes-Pods (`automountServiceAccountToken: false`), speichert verschlüsselten State in Kabiros Garage S3 (oder optionalem externem S3/GCS/Azure Blob) und filtert Secrets strikt aus Logs.

## Sicherheit, Rollback & Closed-Loop OTel

- Jeder `Plan` führt zunächst ein `refresh` gegen den Live-Cloud-Zustand aus und friert einen `plan_hash` für exakt den freigegebenen Release-Commit ein.
- Produktives `Apply` erfordert stets eine explizite Freigabe durch die **Projektleitung**.
- Unterbrochene oder mehrdeutige Applies wechseln ehrlich in den Status `uncertain` mit einem 1-Klick-Pfad für `Refresh / Plan` (kein blindes Auto-Rollback).
- Deployte Targets erhalten automatisch `KABIRO_OTEL_ENDPOINT`, sodass Anwendungsfehler ins **Monitoring** und `gen_ai.*`-Traces ins **Agents Studio** zurückfließen.

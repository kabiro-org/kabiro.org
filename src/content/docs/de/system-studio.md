---
title: "System Studio & Direct Cloud Connect"
description: "Einheitlicher 2D-Topologie-Canvas, Pulumi-TypeScript-Pläne, kurzlebige OIDC-Federation und Live-OTLP-Monitoring."
section: "product"
sectionOrder: 2
order: 4
lang: "de"
slugKey: "system-studio"
githubPath: "docs/architecture/deploy-targets.md"
---

**System Studio** (`System` im Top-Dock) vereint **Topologie**, **Releases**, **Signale** und **Deploy-Targets** auf einer durchgängigen Betriebsoberfläche für Web-Apps, Serverless-Funktionen, Datenbanken, Queues und KI-Agenten.

## Zwei Modi auf einem 2D-Architektur-Canvas

1. **Observed-Modus (Brownfield, ohne Cloud-Credentials):** Funktioniert sofort für jedes Repository durch Analyse von Repo-Services, `infra/*.ts`-Pulumi-Ressourcen, angebundenen MCPs, unveränderlichen Releases und Live-OpenTelemetry (`service.name`, `service.version`, `deployment.environment.name`, Fehlerraten, Latenzen und offenen Incidents).
2. **Managed-Modus (Pulumi TypeScript `refresh → plan → approve → apply`):** Blendet strukturierte `+ / ~ / -` Plan-Diff-Badges, Freigabe-Gates, Apply-Status und Live-URLs direkt an den Knoten ein. Visuelle Änderungen werden sauber an den Orchestrator übergeben, sodass Coding-Agenten prüfbare IaC-Diffs in Git erzeugen statt Infrastruktur in einer proprietären GUI-Datenbank einzusperren.

## Beispiel `infra/index.ts` (Pulumi TypeScript)

```ts
import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

const env = pulumi.getStack(); // z. B. "staging" oder "production"

export const bucket = new aws.s3.BucketV2(`portal-assets-${env}`, {
  forceDestroy: env !== "production",
});

export const serviceUrl = pulumi.interpolate`https://${env}.portal.example.com`;
```

## Direct Cloud Connect (Kurzlebiges OIDC)

Deploy-Target-Zugangsdaten sind für Coding-Workspaces, Coding-Agenten und Staging-Previews **strikt unsichtbar**:

- **AWS / GCP / Azure:** Kurzlebige **OIDC-Workload-Identity-Federation**. Kabiro stellt signierte RS256-Discovery- und JWKS-Endpunkte bereit:
  - `https://<your-kabiro>/api/deploy-oidc/.well-known/openid-configuration`
  - `https://<your-kabiro>/api/deploy-oidc/jwks.json`
- **Cloudflare / Hetzner / Kubernetes:** Scoped API-Token oder Kubeconfig, verschlüsselt in einem isolierten OpenBao-Namespace (`deploy-targets/<project>/<target>`).
- **Zero-Privilege-Ephemeral-Runner-Pods:** Pulumi läuft in kurzlebigen Kubernetes-Pods (`automountServiceAccountToken: false`), speichert verschlüsselten State in Kabiros Garage S3 (mit per-Target-HMAC-Passphrase oder optionalem externem S3/GCS/Azure Blob) und filtert Secrets strikt aus allen Logs.

## Sicherheitsgarantien & Produktions-Freigabe-Gate

- Jeder `Plan` führt ein Pre-Plan-`refresh` gegen den Live-Cloud-Zustand aus und friert einen unveränderlichen `plan_hash` für exakt den Release-Commit ein.
- Nicht-produktive Ziele (`development` / `staging`) können durch Entwickler oder per MCP `deploy({ action: "promote" })` ausgerollt werden. **Produktive Applies erfordern immer eine explizite Freigabe durch die Projektleitung in der Kabiro-UI.**
- Unterbrochene oder mehrdeutige Applies wechseln ehrlich in den Status `uncertain` mit einem 1-Klick-Pfad für `Refresh / Plan` (kein blindes Auto-Rollback).
- Deployte Targets erhalten automatisch `KABIRO_OTEL_ENDPOINT`, `service.version` und `deployment.environment.name`, sodass Fehler in **Signale** und `gen_ai.*`-Traces im **Agents Studio** ankommen.

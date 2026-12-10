---
title: "Identität, FinOps, Monitoring & Backups"
description: "Entra ID OIDC & SCIM v2, 4-Rollen-Governance, Modell-Budgets mit Abschlussreserve, OTLP-Monitoring und 5-Komponenten-Backups."
section: "operations"
sectionOrder: 4
order: 2
lang: "de"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
---

Alle Enterprise-Kontrollen für Identität, Sicherheit und Betrieb liegen direkt im offenen Apache-2.0-Code. Im [Trust Center](/de/trust/) finden Sie zusätzlich das 4-Zonen-Architekturdiagramm und die filterbare Kontrollmatrix.

## Microsoft Entra ID (OIDC) & SCIM v2

- **Mandantenspezifischer Issuer:** Kabiro erzwingt eine eindeutige Tenant-Issuer-URL (kein `common` oder `organizations`) und revalidiert aktive Sitzungen täglich.
- **Verifiziertes `oid`-Binding:** SCIM-v2-Provisionierung bindet Konten an verifizierte Verzeichnis-`oid`-Claims und schützt einen Notfall-Administrator.
- **Keine impliziten Rollen:** Anmeldung oder Verzeichnis-Sync vergeben **niemals** automatisch Projektmitgliedschaften. Projektleitungen weisen Fachbereich, Entwicklung oder Projektleitung explizit pro Projekt zu.

## 3-stufige Modell-Governance & FinOps-Budgets

Kabiro steuert Modell-Endpunkte und Kostenlimits über drei klare Ebenen (**Installation → Projekt → Persönlich**):

- Binden Sie eigene **EU-Cloud- oder On-Premises-Endpunkte** (Azure OpenAI EU, AWS Bedrock, selbst gehostetes vLLM) mit getrennten Planungs- und Coding-Modell-Slots sowie sperrbaren Vorgaben an.
- Definieren Sie monatliche USD-Budgets mit eigenen Vertragspreis-Tabellen, gleichzeitigen Sandbox-/CPU-/RAM-Quotas und einer **Abschlussreserve**, damit laufende Coding-Läufe sauber zu Ende geführt werden statt mitten im Commit abzubrechen.

## Begrenztes OTLP-Monitoring & Incident-Diagnose

Kabiro nimmt begrenzte OTLP/HTTP-JSON-Traces und Fehler-Payloads über `monitoring/` entgegen (auf verwalteten Deploy-Targets automatisch per `KABIRO_OTEL_ENDPOINT` verdrahtet):

- Anwendungsfehler erscheinen in **System Studio → Signale** inklusive automatischer Ursachen-Diagnosevorschläge.
- `gen_ai.*`-Traces verlinken direkt ins **Agents Studio** für Offline-Evals und Workflow-Replay.

## Geprüfte 5-Komponenten-Backups

Mit `backup.enabled=true` sichert ein täglicher CronJob (`17 2 * * *`) fünf Komponenten atomar mit Integritätsprüfung und optionalem Offsite-`rclone`-Sync:

```sh
# Sofortiges verifiziertes Backup auslösen
kubectl -n kabiro create job "manual-backup-$(date +%s)" --from=cronjob/kabiro-backup
```

1. **PostgreSQL:** `pg_dump --format=custom`, geprüft per `pg_restore --list`.
2. **Forgejo:** Konsistentes SQLite-Online-Backup + Git-Repositories & Konfiguration.
3. **Garage S3:** Artefakte, Anhänge und verschlüsselter Pulumi-State.
4. **OpenBao Raft:** Verschlüsselter Raft-Snapshot aller Secrets.
5. **Factory State:** Persistenter Control-Plane-Zustand vor dem Schreiben von `COMPLETE`.

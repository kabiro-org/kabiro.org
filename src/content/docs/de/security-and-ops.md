---
title: "Identität, FinOps, Monitoring & Backups"
description: "Eingebaute Konten oder optionales OIDC SSO (Keycloak, Okta, Authentik, Entra ID), optionales SCIM v2, 4-Rollen-Governance, FinOps-Budgets und 5-Komponenten-Backups."
section: "operations"
sectionOrder: 4
order: 2
lang: "de"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
---

Alle Enterprise-Kontrollen für Identität, Sicherheit und FinOps liegen direkt im offenen Apache-2.0-Code. Im [Trust Center](/de/trust/) finden Sie das 4-Zonen-Architekturdiagramm, die 4-Rollen-Rechtematrix und den filterbaren Kontrollkatalog.

## Eingebaute Accounts oder optionales OIDC SSO & SCIM v2

Kabiro startet sofort out of the box mit **eingebauten lokalen Konten** (E-Mail + Passwort-Policy, 12 bis 128 Zeichen). Ein externer Identity Provider ist für den Einstieg nicht erforderlich.

Wenn Sie zentrales Firmen-SSO wünschen, unterstützt Kabiro **jeden standardkonformen OIDC-Provider** mit PKCE (`/.well-known/openid-configuration`), z. B. **Keycloak**, **Okta**, **Authentik**, **Google Workspace** oder **Microsoft Entra ID**:

1. **OIDC verbinden (optional):** Hinterlegen Sie unter **Installations-Einstellungen → Firmen-Anmeldung** die HTTPS-Issuer-URL, Client-ID, Client-Secret und E-Mail-Domain Ihres Providers. Bei Nutzung von Microsoft Entra ID verwenden Sie einen mandantenspezifischen Issuer (`https://login.microsoftonline.com/<tenant-id>/v2.0`; Mehr-Mandanten-Issuer `common`/`organizations` werden abgelehnt).
2. **SCIM-v2-Provisionierung (optional):** Erzeugen Sie ein SCIM-Bearer-Token und binden Sie Konten an den unveränderlichen Subject-Claim Ihres Providers (`sub` bzw. `oid` bei Entra ID).
3. **Keine impliziten Projektrollen:** Anmeldung oder Verzeichnis-Sync vergeben niemals automatisch Projektmitgliedschaften. Projektleitungen weisen **Fachbereich**, **Entwicklung** oder **Projektleitung** explizit pro Projekt zu; Administratoren behalten einen geschützten Notfall-Zugang.

## 3-stufige Modell-Governance & FinOps-Budgets

Kabiro trennt Modell-Endpunkte und Ausgabengrenzen über drei Ebenen (**Installation → Projekt → Persönlich**):

- **EU-Cloud- & On-Prem-Endpunkte:** Binden Sie Azure OpenAI EU, AWS Bedrock oder selbst gehostetes vLLM mit getrennten Planungs- und Coding-Modell-Slots sowie sperrbaren Vorgaben an.
- **Monatsbudgets & Abschlussreserve:** Setzen Sie monatliche USD-Coding-Obergrenzen, eigene Vertragspreis-Tabellen und gleichzeitige Sandbox-/CPU-/RAM-Quotas. Die **Abschlussreserve** stellt sicher, dass laufende Coding-Läufe sauber abschließen und committen statt mitten im Edit abzubrechen.

## Begrenztes OTLP-Monitoring & Incident-Diagnose

Kabiro nimmt begrenzte OTLP/HTTP-JSON-Traces und Fehler-Payloads über `monitoring/` entgegen (auf verwalteten Deploy-Targets automatisch per `KABIRO_OTEL_ENDPOINT` verdrahtet):

- Anwendungsfehler erscheinen in **System Studio → Signale** inklusive automatischer Ursachen-Diagnosevorschläge.
- `gen_ai.*`-Traces werden automatisch PII-bereinigt und verlinken direkt ins **Agents Studio** für Offline-Replay und Eval-Generierung.

## Verifizierte 5-Komponenten-Backups & Restore-Prüfung

Mit `backup.enabled=true` läuft `<release>-backup` täglich (`17 2 * * *`), hält ein Non-Blocking-Lock unter `/backup/.lock` und sichert fünf verifizierte Artefakte vor dem Schreiben von `COMPLETE` und optionalem Offsite-`rclone`-Sync:

```sh
# Sofortiges verifiziertes Backup auslösen
kubectl -n kabiro create job "manual-backup-$(date +%s)" --from=cronjob/kabiro-backup
```

| Schritt | Artefakt | Prüfmethode |
| :--- | :--- | :--- |
| 1. PostgreSQL | `postgres.dump` | `pg_dump --format=custom`, geprüft per `pg_restore --list` |
| 2. Forgejo | `forgejo.tar.gz` | Konsistentes SQLite-Online-Backup (Integrität + FK geprüft) + Repos/Config |
| 3. Garage S3 | `garage.tar.gz` | Content-adressierte Artefakte, Anhänge und verschlüsselter Pulumi-State |
| 4. OpenBao Raft | `openbao.snap` | Verschlüsselter Raft-Snapshot aller Projekt- und Integrations-Secrets |
| 5. Factory State | `state.tar.gz` | Control-Plane-Zustandsarchiv vor dem Schreiben von `COMPLETE` |

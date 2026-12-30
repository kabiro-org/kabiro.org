---
title: "Identität, DORA-Governance & Backups"
description: "Eingebaute Konten oder optionales OIDC SSO, FinOps Usage & Budget Caps, Model Connection Allowlists, Four-Eyes-Delivery-Policies, SLSA-Provenance-Bundles und Kubernetes-native Backups."
section: "operations"
sectionOrder: 4
order: 1
lang: "de"
slugKey: "security-and-ops"
githubPath: "docs/adr/0006-dora-compliance-and-enterprise-governance.md"
agentPrompt: "Lies https://kabiro.org/de/docs/security-and-ops.md und hilf mir, OIDC SSO, Model Connection Allowlists, Budget Caps, Four-Eyes-Delivery-Policies und das Kubernetes-Backup-Setup für unseren Cluster zu prüfen."
nextSteps:
  - slug: "troubleshooting"
    title: "Troubleshooting-Runbook"
    reason: "Runtime-, TLS-, SSH- oder Repo-Setup-Probleme gezielt diagnostizieren."
  - slug: "helm-production"
    title: "Helm-Chart & Substrate (microVM)"
    reason: "NetworkPolicies, Non-Root-Hardening und externes Postgres/S3 prüfen."
---

Sämtliche Enterprise-Sicherheits-, FinOps- und DORA-Compliance-Kontrollen sind direkt im offenen Apache-2.0-Code enthalten — ohne Enterprise-Paywall. Das 4-Zonen-Diagramm, die 4-Rollen-Matrix und den filterbaren Kontrollkatalog finden Sie im [Trust Center](/de/trust/).

<figure>
  <img src="/screens/governance-light.jpg" alt="Kabiro Usage- und FinOps-Governance-Ansicht mit Est. spend, Kosten pro Ticket, First-Pass-Rate, aktiven Sandboxes und Modell-Aufschlüsselung" class="dark:hidden" loading="lazy" />
  <img src="/screens/governance-dark.jpg" alt="Kabiro Usage- und FinOps-Governance-Ansicht im Dunkelmodus" class="hidden dark:block" loading="lazy" />
  <figcaption>Beobachtete FinOps- &amp; DORA-Governance: Geschätzte Kosten, Kosten / geliefertes Ticket, First-Pass-Rate, Cache-Reads, aktive Workspaces und Limits &amp; Policies. Zum Vergrößern klicken.</figcaption>
</figure>

## Eingebaute Konten oder optionales OIDC SSO

Kabiro startet sofort mit **eingebauten Konten** (E-Mail + Passwort-Richtlinie), sodass zum Loslegen kein externer Identity Provider erforderlich ist.

Für zentrale Unternehmens-Anmeldung binden Sie jeden standardkonformen **OIDC-Provider** mit PKCE (`/.well-known/openid-configuration`) wie **Keycloak**, **Okta**, **Authentik**, **Google Workspace** oder **Microsoft Entra ID** über die Helm-Values `auth.oidc` (`issuer`, `clientId`, `domain`, `existingSecret`, `clientSecretKey`) an:

- **Explizite Issuer-Bindung:** Multi-Tenant-Wildcard-Issuer werden abgewiesen; System Manager behalten ein geschütztes Notfall-Admin-Konto.
- **Explizite Projektrollen + Manage-Flag:** Eine Anmeldung vergibt niemals automatisch Projektrechte. Projekte vergeben **Contributor** oder **Developer** plus ein unabhängiges **Manage-project**-Flag (ein Contributor mit Manage-Flag erhält niemals Code- oder Delivery-Zugriff).

## FinOps, harte Budget Caps & Model Connection Allowlists

Kabiro steuert Governance sauber über die drei Ebenen **Installation → Projekt → Persönlich** (ADR-0006):

- **Fail-closed Model Connection Allowlists:** Begrenzen Sie Inferenz strikt auf freigegebene Provider und Endpunkte (z. B. ausschließlich EU-Azure-OpenAI, AWS Bedrock oder Self-Hosted vLLM). Projekte können Installations-Grenzen nur weiter verschärfen, niemals lockern.
- **Harte monatliche &amp; Per-Run Budget Caps:** Überwachen Sie reale `Est. spend`, **Kosten / geliefertes Ticket**, **First-Pass-Rate** und **Cache-Read-Effizienz** pro Projekt oder installationsweit und erzwingen Sie harte monatliche sowie Per-Run USD-/Token-Circuit-Breaker.
- **Tighter-only Compute- &amp; Egress-Quotas:** Begrenzen Sie gleichzeitige aktive Sandboxes, Compute-Tiers (`small`, `medium`, `large`) sowie projektbezogene `egressHosts`.
- **Kein Leak persönlicher Credentials:** Hintergrund-Coding-Runs, Merge-Queue-Re-Verification und ephemere Verification-Sandboxes erben niemals private API-Keys einzelner Nutzer.

## Delivery Policies, Delivery Records & SLSA Provenance Bundles

- **3-stufige Delivery Policy:** Installationsweite Freigaberegel (pro Projekt verschärfbar):
  - `Standard` — verifizierte Low-Risk-Changes dürfen sauber automatisch einreihen.
  - `Human approval` — explizite menschliche Freigabe vor dem Einreihen.
  - `Four-eyes` — technische Funktionstrennung, die verhindert, dass der Change-Autor seine eigene Auslieferung freigibt.
- **Unveränderliche Delivery Records:** Jedes ausgelieferte Ticket friert einen manipulationssicheren Schnappschuss ein (freigegebene Spec-Revision, eingesetztes Modell &amp; Skills, unabhängige Verification und Delivery-Sign-off).
- **1-Klick SLSA-/in-toto-Provenance-Bundles (`.json`):** Exportieren Sie pro Release ein vollständiges JSON-Nachweispaket aus Release-Metadaten, Artefakt-Digests und allen enthaltenen Delivery Records — bereit für DORA-, ISO-27001- oder Revisionsprüfungen.

## Kubernetes-native Backups & Restore

Statt eines fragilen proprietären Backup-Daemons im Helm-Chart setzt Kabiro bewusst auf **standardisierte Kubernetes- und Cloud-Backup-Mechanismen**:

| Komponente | Empfohlener Backup-Mechanismus |
| :--- | :--- |
| **PostgreSQL 19** | Automatisierte Managed-DB-Backups (`postgres.enabled=false`) oder CloudNativePG / geplantes `pg_dump --format=custom`, verifiziert per `pg_restore --list`. |
| **OpenBao Vault** | Geplante verschlüsselte OpenBao-Raft-Snapshots (`bao operator raft snapshot save`). |
| **Garage S3 / Object Storage** | Managed-S3-Bucket-Versionierung + Aufbewahrungsregeln (`objectStorage.enabled=false`) oder Velero VolumeSnapshots für gebündelte Garage-PVCs. |
| **Forgejo &amp; Factory State** | Velero VolumeSnapshots der Namespace-PVCs plus Push-Mirrors zu Ihrem Corporate-Git-Host. |

Da `helm uninstall` PVCs und Secrets bewusst beibehält, löscht ein versehentliches Chart-Uninstall niemals stillschweigend Quellcode oder verschlüsselte Zugangsdaten.

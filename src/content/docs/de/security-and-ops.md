---
title: "Identität, Sicherheit & Backups"
description: "Lokale Konten oder optionales OIDC SSO (Keycloak, Okta, Authentik, Entra ID), optionales SCIM v2, 4-Rollen-Grenzen, Modell-Scopes und Kubernetes-native Backups."
section: "operations"
sectionOrder: 4
order: 1
lang: "de"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
agentPrompt: "Lies https://kabiro.org/de/docs/security-and-ops.md und hilf mir beim Prüfen von OIDC/SCIM, 4-Rollen-Governance, Modell-Scopes und Kubernetes-Backups für unseren Cluster."
nextSteps:
  - slug: "troubleshooting"
    title: "Fehlerbehebung (Runbook)"
    reason: "Runtime-, TLS-, SSH- oder Repository-Fehler schnell eingrenzen."
  - slug: "helm-production"
    title: "Helm-Chart & Substrate (microVM)"
    reason: "NetworkPolicies, Non-Root-Härtung und externe Postgres-/S3-Overrides prüfen."
---

Jede Enterprise-Sicherheits- und Governance-Kontrolle liegt direkt im offenen Apache-2.0-Code ohne Enterprise-Paywall. Das [Trust Center](/de/trust/) zeigt das 4-Zonen-Vertrauensdiagramm, die 4-Rollen-Matrix und den filterbaren Kontrollkatalog.

## Lokale Konten oder optionales OIDC SSO & SCIM v2

Kabiro startet sofort out of the box mit **eingebauten lokalen Konten** (E-Mail + Passwort-Policy, 12 bis 128 Zeichen), sodass kein externer Identity Provider nötig ist.

Für zentrale Firmen-Anmeldung verbindet sich Kabiro mit **jedem standardkonformen OIDC-Provider** mit PKCE (`/.well-known/openid-configuration`) wie **Keycloak**, **Okta**, **Authentik**, **Google Workspace** oder **Microsoft Entra ID**:

1. **OIDC verbinden (optional):** Hinterlegen Sie unter **Installations-Einstellungen → Firmen-Anmeldung** die eindeutige HTTPS-Issuer-URL, Client-ID, Client-Secret und freigegebene E-Mail-Domain Ihres Providers. Wildcard-Issuer werden abgewiesen.
2. **SCIM-v2-Provisionierung (optional):** Erzeugen Sie ein SCIM-Bearer-Token und binden Sie synchronisierte Konten an den unveränderlichen Subject-Claim (`sub`, bzw. `oid` bei Microsoft Entra ID).
3. **Null implizite Projektrollen:** Anmeldung oder Verzeichnis-Sync vergeben niemals automatisch Projektmitgliedschaften. Projektleitungen weisen **Fachbereich**, **Entwicklung** oder **Projektleitung** pro Projekt explizit zu, während die Administration ein geschütztes Notfall-Konto behält.

## Dreistufige Modell-Governance, Verbrauchs-Ledger & Compute-Quotas

Kabiro trennt LLM-Zugänge, Token-Transparenz und Sandbox-Quotas sauber entlang **Installation → Projekt → Persönlich**:

- **Sperrbare Modell-Defaults:** Verbinden Sie Azure OpenAI EU, AWS Bedrock, Anthropic, OpenAI-kompatible Gateways oder selbst gehostetes vLLM mit getrennten Planungs- und Coding-Slots. Administratoren können Installations-Defaults sperren, damit regulierte Projekte niemals auf ungenehmigte Modelle wechseln.
- **Monatliches Token- & Step-Ledger:** Erfasst `input`-, `output`-, `cacheRead`- und `cacheWrite`-Tokens sowie Schrittzahlen pro Provider, Modell und Zweck (`coding`, `research`, `requirements`, `wiki`, `learning`) für transparente interne Kostenkontrolle.
- **Tighter-Only Compute- & Egress-Policies:** Legen Sie clusterweite Obergrenzen für parallele Sandboxes (`sandboxes`), Compute-Tiers (`small`, `medium`, `large`), `cpuMilli`, `memoryMiB`, Overcommit-Prozent und `egressHosts` fest. Projektleitungen können Limits nur enger ziehen, niemals aufweichen.
- **Kein Leak persönlicher Zugangsdaten:** Hintergrund-Coding, Read-Only-Auto-Review und Learning-Repo-Audits erben niemals persönliche API-Keys oder Nutzer-Tokens.

## Team-Skill-Bibliothek & ausgehende MCP-Bibliothek

- **Geteilte Skill-Bibliothek (`System · Projekt · Persönlich`):** Pflegen Sie versionierte Markdown-Skills zentral im Team und pinnen Sie geprüfte Revisionen pro Projekt. Build-Workspaces mounten gepinnte Skills schreibgeschützt (`0555`, root-owned), während Read-Only-Auto-Review bewusst isoliert bleibt.
- **Kuratierte MCP-Bibliothek:** Administration und Projektleitung geben externe MCP-Server einmalig frei, verschlüsseln Zugangsdaten in OpenBao und schalten Zugriffe gezielt pro Projekt frei (`projectGrants`), statt API-Keys lokal auf Laptops zu verteilen.

## Kubernetes-native Backups & Wiederherstellung

Statt eines fragilen Custom-Backup-Daemons im Helm-Chart setzt Kabiro bewusst auf **etablierte Kubernetes- und Cloud-Backup-Primitive**:

| Komponente | Empfohlenes Backup-Verfahren |
| :--- | :--- |
| **PostgreSQL 19** | Automatisierte Backups von verwaltetem PostgreSQL (`postgres.enabled=false`) oder CloudNativePG / geplanter `pg_dump --format=custom`, geprüft per `pg_restore --list`. |
| **OpenBao Vault** | Regelmäßige verschlüsselte OpenBao-Raft-Snapshots (`bao operator raft snapshot save`). |
| **Garage S3 / Object Storage** | Managed-S3-Bucket-Versionierung + Lifecycle-Regeln (`objectStorage.enabled=false`) oder Velero VolumeSnapshots der Garage-PVCs. |
| **Forgejo & Factory State** | Velero VolumeSnapshots der Namespace-PVCs plus optionales Git-Mirroring auf Ihren zentralen Git-Server. |

Da `helm uninstall` PVCs und Secrets gezielt bestehen lässt, löscht ein versehentliches Chart-Entfernen niemals stillschweigend Quellcode oder verschlüsselte Secrets.

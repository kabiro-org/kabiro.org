---
title: "Identity, DORA Governance & Backups"
description: "Built-in accounts or optional OIDC SSO, FinOps Usage & Budget Caps, Model Connection Allowlists, Four-eyes Delivery Policies, SLSA Provenance Bundles, and Kubernetes-native backups."
section: "operations"
sectionOrder: 4
order: 1
lang: "en"
slugKey: "security-and-ops"
githubPath: "docs/adr/0006-dora-compliance-and-enterprise-governance.md"
agentPrompt: "Read https://kabiro.org/docs/security-and-ops.md and help me review OIDC SSO, Model Connection Allowlists, Budget Caps, Four-eyes Delivery Policies, and Kubernetes backup setup for our cluster."
nextSteps:
  - slug: "troubleshooting"
    title: "Troubleshooting Runbook"
    reason: "Diagnose runtime, TLS, SSH, or repository setup issues."
  - slug: "helm-production"
    title: "Helm Chart & Substrate (microVM)"
    reason: "Inspect NetworkPolicies, non-root hardening, and external Postgres/S3 overrides."
---

Every enterprise security, FinOps, and DORA compliance control ships directly in the open Apache-2.0 codebase without an Enterprise paywall. See the [Trust Center](/trust/) for the 4-zone trust diagram, 4-role authority matrix, and filterable control catalog.

<figure>
  <img src="/screens/governance-light.jpg" alt="Kabiro Usage and FinOps governance view showing Est. spend, Cost per delivered ticket, First-pass rate, active sandboxes, and model usage breakdown" class="dark:hidden" loading="lazy" />
  <img src="/screens/governance-dark.jpg" alt="Kabiro Usage and FinOps governance view in dark mode" class="hidden dark:block" loading="lazy" />
  <figcaption>Observed FinOps &amp; DORA governance: Est. spend, Cost / delivered ticket, First-pass rate, Cache reads, live Workspaces, and Limits &amp; policies. Click to expand.</figcaption>
</figure>

## Built-In Accounts or Optional OIDC SSO

Kabiro works immediately out of the box with **built-in accounts** (email + password policy) so no external Identity Provider is required to start.

When centralized company sign-in is desired, configure any standards-compliant **OIDC provider** with PKCE (`/.well-known/openid-configuration`) such as **Keycloak**, **Okta**, **Authentik**, **Google Workspace**, or **Microsoft Entra ID** via Helm `auth.oidc` values (`issuer`, `clientId`, `domain`, `existingSecret`, `clientSecretKey`):

- **Explicit Issuer Binding:** Multi-tenant wildcard issuers are rejected; System Managers keep a protected break-glass emergency account.
- **Explicit Project Roles + Manage Flag:** Signing in never grants automatic project membership. Projects assign **Contributor** or **Developer**, plus an independent **Manage project** flag (a Contributor with Manage enabled never gains code or delivery access).

## FinOps, Hard Budget Caps & Model Connection Allowlists

Kabiro enforces governance across **Installation → Project → Personal** scopes (ADR-0006):

- **Fail-Closed Model Connection Allowlists:** Restrict inference to approved providers and endpoints (for example EU-only Azure OpenAI, AWS Bedrock, or self-hosted vLLM). Projects can only tighten installation ceilings, never loosen them.
- **Hard Monthly &amp; Per-Run Budget Caps:** Track observed `Est. spend`, **Cost / delivered ticket**, **First-pass rate**, and **Cache-read efficiency** per Project or across the installation, and enforce hard monthly and per-run USD/token circuit breakers before runaway spend occurs.
- **Tighter-Only Compute &amp; Egress Quotas:** Cap concurrent active sandboxes, compute tiers (`small`, `medium`, `large`), and per-project outbound `egressHosts`.
- **No Personal Credential Leakage:** Background coding turns, Merge Queue re-verification, and ephemeral Verification Sandboxes never inherit personal API keys or individual user tokens.

## Delivery Policies, Delivery Records & SLSA Provenance Bundles

- **3-Way Delivery Policy:** Configure installation-level approval rules (tightenable per Project):
  - `Standard` — verified low-risk changes may auto-queue cleanly.
  - `Human approval` — explicit human sign-off required before queueing.
  - `Four-eyes` — technical separation of duties preventing the change author from self-approving delivery.
- **Immutable Delivery Records:** Every delivered Ticket freezes a tamper-evident snapshot recording requirement revision approval, execution model and skills, independent verification result, and delivery sign-off.
- **1-Click SLSA / in-toto Provenance Bundles (`.json`):** Export a complete JSON evidence package per Release combining release metadata, artifact digests, and every Delivery Record included in that Release — ready for DORA, ISO 27001, or internal audit sign-off.

## Kubernetes-Native Backups & Restore

Rather than shipping a fragile custom backup daemon inside the Helm chart, Kabiro is designed for **standard Kubernetes and cloud-native backup primitives**:

| Component | Recommended Backup Primitive |
| :--- | :--- |
| **PostgreSQL 19** | Managed database automated backups (`postgres.enabled=false`) or CloudNativePG / scheduled `pg_dump --format=custom` verified with `pg_restore --list`. |
| **OpenBao Vault** | Scheduled encrypted OpenBao Raft snapshots (`bao operator raft snapshot save`). |
| **Garage S3 / Object Storage** | Managed S3 bucket versioning + lifecycle retention (`objectStorage.enabled=false`) or Velero VolumeSnapshots for bundled Garage PVCs. |
| **Forgejo &amp; Factory State** | Velero VolumeSnapshots on the namespace PVCs plus push mirrors to your corporate Git host. |

Because `helm uninstall` intentionally retains PVCs and Secrets, accidental chart removal never silently destroys project source or encrypted credentials.

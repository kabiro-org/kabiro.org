---
title: "Identity, Governance & Backups"
description: "Built-in accounts or optional OIDC SSO (Keycloak, Okta, Authentik, Entra ID), optional SCIM v2, 4-role boundaries, model scopes, and Kubernetes-native backups."
section: "operations"
sectionOrder: 4
order: 1
lang: "en"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
agentPrompt: "Read https://kabiro.org/docs/security-and-ops.md and help me review OIDC/SCIM settings, 4-role governance, model scopes, and Kubernetes backup setup for our cluster."
nextSteps:
  - slug: "troubleshooting"
    title: "Troubleshooting Runbook"
    reason: "Diagnose runtime, TLS, SSH, or repository setup issues."
  - slug: "helm-production"
    title: "Helm Chart & Substrate (microVM)"
    reason: "Inspect NetworkPolicies, non-root hardening, and external Postgres/S3 overrides."
---

Every enterprise security and governance control ships directly in the open Apache-2.0 codebase without an Enterprise paywall. See the [Trust Center](/trust/) for the 4-zone trust diagram, 4-role authority matrix, and filterable control catalog.

## Built-In Accounts or Optional OIDC SSO & SCIM v2

Kabiro works immediately out of the box with **built-in accounts** (email + password policy, 12 to 128 characters) so no external Identity Provider is required to start.

When centralized company sign-in is desired, Kabiro connects to **any standards-compliant OIDC provider** with PKCE (`/.well-known/openid-configuration`) such as **Keycloak**, **Okta**, **Authentik**, **Google Workspace**, or **Microsoft Entra ID**:

1. **Configure OIDC (Optional):** Under **Installation Settings → Company Sign-In**, enter your provider's explicit HTTPS issuer URL, client ID, client secret, and approved email domain. Multi-tenant wildcard issuers are rejected.
2. **Enable SCIM v2 Provisioning (Optional):** Generate a scoped SCIM bearer token and bind synced accounts to your provider's immutable subject claim (`sub`, or `oid` on Microsoft Entra ID).
3. **Zero Implicit Project Roles:** Signing in or syncing directory groups never grants automatic project membership. Project Managers explicitly assign **Contributor**, **Developer**, or **Project Manager** per project while Administrators keep a protected break-glass emergency account.

## Three-Tier Model Governance, Usage Tracking & Compute Quotas

Kabiro separates model access, token visibility, and sandbox quotas cleanly across **Installation → Project → Personal**:

- **Lockable Model Defaults:** Connect Azure OpenAI EU, AWS Bedrock, Anthropic, OpenAI-compatible gateways, or self-hosted vLLM with separate Planning and Coding slots. Administrators can lock installation defaults so regulated projects cannot route code to unapproved models.
- **Monthly Token & Step Ledger:** Tracks `input`, `output`, `cacheRead`, and `cacheWrite` tokens plus step counts per provider, model, and purpose (`coding`, `research`, `requirements`, `wiki`, `learning`) for transparent team cost attribution.
- **Tighter-Only Compute & Egress Policies:** Set installation-wide ceilings for concurrent sandboxes (`sandboxes`), compute tiers (`small`, `medium`, `large`), `cpuMilli`, `memoryMiB`, overcommit percentage, and `egressHosts`. Project Managers can only tighten policies below installation ceilings, never loosen them.
- **No Personal Credential Leakage:** Background coding turns, Read-Only Auto-Review, and Learning Repo Audits never inherit personal API keys or individual user tokens.

## Team Skill Library & Outbound MCP Library

- **Shared Skill Library (`System · Project · Personal`):** Curate versioned Markdown skills centrally and pin approved revisions per project. Build Workspaces mount pinned skills read-only (`0555`, root-owned), while Read-Only Auto-Review stays completely isolated from Build skills.
- **Curated Outbound MCP Library:** Administrators and Project Managers approve external MCP servers once, encrypt credentials in OpenBao, and grant access per project (`projectGrants`) instead of letting developers paste raw API keys onto laptops.

## Kubernetes-Native Backups & Restore

Rather than shipping a fragile custom backup daemon inside the Helm chart, Kabiro is designed for **standard Kubernetes and cloud-native backup primitives**:

| Component | Recommended Backup Primitive |
| :--- | :--- |
| **PostgreSQL 19** | Managed database automated backups (`postgres.enabled=false`) or CloudNativePG / scheduled `pg_dump --format=custom` verified with `pg_restore --list`. |
| **OpenBao Vault** | Scheduled encrypted OpenBao Raft snapshots (`bao operator raft snapshot save`). |
| **Garage S3 / Object Storage** | Managed S3 bucket versioning + lifecycle retention (`objectStorage.enabled=false`) or Velero VolumeSnapshots for bundled Garage PVCs. |
| **Forgejo & Factory State** | Velero VolumeSnapshots on the namespace PVCs plus optional Git mirror push to your corporate Git host. |

Because `helm uninstall` intentionally retains PVCs and Secrets, accidental chart removal never silently destroys project source or encrypted credentials.

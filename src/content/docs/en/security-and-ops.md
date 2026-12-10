---
title: "Identity, FinOps, Monitoring & Backups"
description: "Built-in accounts or optional OIDC SSO (Keycloak, Okta, Authentik, Entra ID), optional SCIM v2, 4-role governance, FinOps budgets, and 5-component backups."
section: "operations"
sectionOrder: 4
order: 2
lang: "en"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
---

Every enterprise security, identity, and FinOps control ships directly in the open Apache-2.0 codebase. See the [Trust Center](/trust/) for the 4-zone trust diagram, 4-role authority matrix, and filterable control catalog.

## Built-In Accounts or Optional OIDC SSO & SCIM v2

Kabiro works immediately out of the box with **built-in accounts** (email + password policy, 12 to 128 characters) so no external Identity Provider is required to start.

When you want centralized company sign-in, Kabiro connects to **any standards-compliant OIDC provider** with PKCE (`/.well-known/openid-configuration`) such as **Keycloak**, **Okta**, **Authentik**, **Google Workspace**, or **Microsoft Entra ID**:

1. **Configure OIDC (Optional):** Under **Installation Settings → Company Sign-In**, enter your provider's HTTPS issuer URL, client ID, client secret, and approved email domain. When using Microsoft Entra ID, use a tenant-specific issuer (`https://login.microsoftonline.com/<tenant-id>/v2.0`; multi-tenant `common`/`organizations` issuers are rejected).
2. **Enable SCIM v2 Provisioning (Optional):** Generate a scoped SCIM bearer token and bind synced accounts to your provider's immutable subject claim (`sub`, or `oid` for Entra ID).
3. **Zero Implicit Project Roles:** Signing in or syncing directory groups never assigns project membership automatically. Project Managers explicitly assign **Contributor**, **Developer**, or **Project Manager** per project while Administrators retain a protected break-glass emergency account.

## Three-Tier Model Governance & FinOps Budgets

Kabiro separates model access and spending guardrails across three scopes (**Installation → Project → Personal**):

- **EU Cloud & On-Prem Endpoints:** Connect Azure OpenAI EU, AWS Bedrock, or self-hosted vLLM with separate Planning and Coding model slots and lockable installation defaults.
- **Monthly Budgets & Completion Reserve:** Configure monthly USD coding caps, custom enterprise contract pricing tables, and concurrent sandbox/CPU/RAM quotas. The **completion reserve** ensures in-flight coding runs finish cleanly and commit their work rather than aborting mid-edit.

## Bounded OTLP Monitoring & Incident Diagnosis

Kabiro ingests bounded OTLP/HTTP-JSON traces and error payloads via `monitoring/` (automatically injected into managed Deploy Targets via `KABIRO_OTEL_ENDPOINT`):

- Application exceptions appear in **System Studio → Signals** with automated root-cause diagnosis proposals.
- `gen_ai.*` traces carry automatic PII redaction and link directly into **Agents Studio** for offline replay and eval generation.

## Verified 5-Component Backups & Restore Checks

With `backup.enabled=true`, `<release>-backup` runs daily (`17 2 * * *` by default), holds a non-blocking lock at `/backup/.lock`, and captures five verified artifacts before writing `COMPLETE` and running optional offsite `rclone` sync:

```sh
# Trigger an on-demand verified backup
kubectl -n kabiro create job "manual-backup-$(date +%s)" --from=cronjob/kabiro-backup
```

| Step | Artifact | Verification Method |
| :--- | :--- | :--- |
| 1. PostgreSQL | `postgres.dump` | `pg_dump --format=custom` verified via `pg_restore --list` |
| 2. Forgejo | `forgejo.tar.gz` | Consistent SQLite online backup (integrity + FK checked) + repos/config |
| 3. Garage S3 | `garage.tar.gz` | Content-addressed artifacts, attachments, and encrypted Pulumi state |
| 4. OpenBao Raft | `openbao.snap` | Encrypted Raft snapshot of all project and integration secrets |
| 5. Factory State | `state.tar.gz` | Control-plane state archive before writing `COMPLETE` |

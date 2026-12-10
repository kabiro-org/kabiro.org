---
title: "Identity, FinOps, Monitoring & Backups"
description: "Configure Entra ID OIDC and SCIM v2, 4-role governance, FinOps budgets with completion reserve, OTLP monitoring, and 5-component backups."
section: "operations"
sectionOrder: 4
order: 2
lang: "en"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
---

Every enterprise security, identity, and FinOps control ships directly in the open Apache-2.0 codebase. See the [Trust Center](/trust/) for the 4-zone trust diagram, 4-role authority matrix, and filterable control catalog.

## Microsoft Entra ID (OIDC) & SCIM v2

1. **Register an Enterprise App in Entra ID:** Configure the OIDC redirect URI `https://<domain>/api/auth/oauth2/callback/entra` and issue a tenant-specific issuer (`https://login.microsoftonline.com/<tenant-id>/v2.0`). Kabiro rejects multi-tenant `common` or `organizations` issuers.
2. **Enable SCIM v2 Provisioning:** Generate a scoped SCIM bearer token inside **Installation Settings → Company Sign-In** and bind accounts to verified directory `oid` claims.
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

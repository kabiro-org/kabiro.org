---
title: "Identity, FinOps, Monitoring & Backups"
description: "Configure Entra ID OIDC and SCIM v2, 4-role governance, model budgets with completion reserve, bounded OTLP monitoring, and 5-component backups."
section: "operations"
sectionOrder: 4
order: 2
lang: "en"
slugKey: "security-and-ops"
githubPath: "SECURITY.md"
---

Every enterprise security, identity, and operational control ships directly in the open Apache-2.0 codebase. See the [Trust Center](/trust/) for the full 4-zone trust diagram and auditable control matrix.

## Microsoft Entra ID (OIDC) & SCIM v2

- **Tenant-Specific Issuer:** Kabiro requires an explicit tenant issuer URL (rejecting `common` or `organizations`) and revalidates active sessions daily.
- **Verified `oid` Binding:** SCIM v2 user provisioning binds accounts to verified directory `oid` claims while preserving a protected break-glass emergency administrator.
- **Zero Implicit Roles:** Signing in or syncing directory groups **never** grants project membership automatically. Project Managers assign Contributor, Developer, or Project Manager roles explicitly per project.

## Three-Tier Model Governance & FinOps Budgets

Kabiro enforces model endpoints and spend limits across three explicit scopes (**Installation → Project → Personal**):

- Connect your own **EU cloud or on-premises endpoints** (Azure OpenAI EU, AWS Bedrock, self-hosted vLLM) with separate planning and coding model slots and lockable installation defaults.
- Set monthly USD coding budgets with custom contract pricing tables, concurrent sandbox/CPU/RAM quotas, and a **completion reserve** so in-flight coding runs finish cleanly rather than aborting mid-commit.

## Bounded OTLP Monitoring & Incident Diagnosis

Kabiro accepts bounded OTLP/HTTP-JSON traces and error payloads via `monitoring/` (configured automatically on managed Deploy Targets via `KABIRO_OTEL_ENDPOINT`):

- Application errors surface in **System Studio → Signals** with automated root-cause diagnosis proposals.
- `gen_ai.*` traces link back into **Agents Studio** for offline eval generation and workflow replay.

## Verified 5-Component Backups

`backup.enabled=true` runs a daily CronJob (`17 2 * * *` by default) capturing five components atomically with integrity checks and optional offsite `rclone` sync:

```sh
# Trigger an on-demand verified backup
kubectl -n kabiro create job "manual-backup-$(date +%s)" --from=cronjob/kabiro-backup
```

1. **PostgreSQL:** `pg_dump --format=custom` verified via `pg_restore --list`.
2. **Forgejo:** Consistent SQLite online backup + Git repositories & config.
3. **Garage S3:** Artifacts, attachments, and encrypted Pulumi state.
4. **OpenBao Raft:** Encrypted Raft snapshot of all secrets.
5. **Factory State:** Control-plane state archive before writing `COMPLETE`.

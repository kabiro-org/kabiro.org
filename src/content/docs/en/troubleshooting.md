---
title: "Troubleshooting Runbook"
description: "Symptom -> Cause -> Fix runbook for Substrate microVM/SPIFFE, Traefik ACME DNS-01 TLS, Remote-SSH (:2222), .kabiro/* contracts, and Workspaces."
section: "operations"
sectionOrder: 4
order: 2
lang: "en"
slugKey: "troubleshooting"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Read https://kabiro.org/docs/troubleshooting.md and diagnose the issue I am seeing in my Kabiro Kubernetes cluster or Workspace."
nextSteps:
  - slug: "helm-production"
    title: "Helm Chart & Substrate (microVM)"
    reason: "Double-check cluster prerequisites and Helm values."
  - slug: "repo-contracts"
    title: "Repository Contracts (.kabiro/*)"
    reason: "Verify exact Zod field rules for .kabiro/* manifests."
---

Every entry follows the **Symptom → Cause → Fix** structure for fast incident recovery.

## 1. Pod Ready Fails or Substrate Router Rejects mTLS

- **Symptom:** `/health/ready` fails or Workspace admission logs `router rejected identity` / `x509` errors.
- **Cause:** Kabiro's namespace is missing the `ate.dev/api-access=true` label, the cluster lacks `PodCertificateRequest` / `ClusterTrustBundle` APIs (AKS `< 1.37`), or `atenet-router` does not allow Kabiro's exact SPIFFE identity.
- **Fix:**
  1. Verify namespace label: `kubectl get ns kabiro --show-labels` (must include `ate.dev/api-access=true`).
  2. Allow only `spiffe://cluster.local/ns/<namespace>/sa/<service-account>` on `atenet-router`.
  3. Confirm whole-volume read-only mount at `/run/kabiro/substrate-control/credential-bundle.pem` (never `subPath` copies, which break kubelet auto-rotation).

## 2. `ateworker-microvm` Pods Crash on Local Kind or Non-KVM Nodes

- **Symptom:** Substrate worker pods fail to start with `/dev/kvm: no such file or directory`.
- **Cause:** The node pool does not expose hardware KVM virtualization.
- **Fix:** For production cloud clusters, use KVM-enabled VM SKUs (e.g. Azure `Standard_D8ds_v5` / `D16ds_v5` with local NVMe at `/var/lib/ate/snapshots`). For local Kind or nested non-KVM clusters, switch the WorkerPool to the pinned `ateworker-gvisor` digest with `sandboxClasses: [{ name: "gvisor" }]`.

## 3. Let's Encrypt ACME DNS-01 Wildcard Certificate Not Issued

- **Symptom:** HTTPS returns a default Traefik self-signed certificate on `<domain>` or `*.runtime.<domain>`.
- **Cause:** Missing DNS provider credentials in `tls.acme.credentialsSecret`, slow DNS propagation, or missing wildcard A/CNAME record.
- **Fix:**
  1. Inspect edge logs: `kubectl -n kabiro logs deploy/kabiro-edge --tail=120`.
  2. Confirm `<domain>`, `git.<domain>`, and `*.runtime.<domain>` resolve to `kubectl -n kabiro get svc kabiro-edge`.
  3. Verify your DNS provider token has write permissions on the exact zone (`azuredns`, `cloudflare`, `hetzner`, `route53`, etc.).

## 4. Remote-SSH (`:2222`) Returns `Permission denied (publickey)`

- **Symptom:** `ssh -p 2222 ws-<uuid>@<domain>` fails immediately with `Permission denied`.
- **Cause:** SSH public key not registered in Kabiro Security Settings, wrong `User` format, or missing `IdentitiesOnly yes` causing SSH agent to exhaust key attempts.
- **Fix:**
  1. Add your public key under **Account → Security Settings** in Kabiro.
  2. Verify `User` is the exact `ws-<workspace-uuid>` string from **Connect Local IDE** or MCP `workspace({ action: "ssh" })`.
  3. Add `IdentitiesOnly yes` and explicit `IdentityFile` to `~/.ssh/config`.

## 5. `.kabiro/agents.json` or `.kabiro/actor-template.json` Fails Validation

- **Symptom:** Agents Studio shows a contract error or Workspace admission refuses to start.
- **Cause:** Path traversal (`..`), content paths pointing into `.kabiro/` / `.git/`, non-`@sha256` container image references, or `app` ID mismatch between `.kabiro/agents.json` and `.kabiro/system.json`.
- **Fix:** Run `setup({ action: "validate", files: [...] })` via Factory MCP to print exact Zod field diagnostics, and cross-check against [Repository Contracts](/docs/repo-contracts/).

## 6. Workspace OOM Kill or Egress Blocked During Package Install

- **Symptom:** Build commands exit with code `137` (OOM) or fail to fetch a private registry / package host.
- **Cause:** Default Actor RAM reservation (`3072 MiB`) was exceeded on a large build, or the destination hostname is not listed in the project's Egress Allowlist.
- **Fix:** Allow Kabiro's OOM auto-step-up to retry with higher compute reservation (or raise default Actor reservation in installation settings), and add required package registries explicitly to the project's **Egress Allowlist**.

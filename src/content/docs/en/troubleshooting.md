---
title: "Troubleshooting & FAQ"
description: "Diagnose the most common Kubernetes, Substrate SPIFFE, ACME DNS-01, Remote-SSH, repo adoption, and Pulumi apply issues."
section: "operations"
sectionOrder: 4
order: 3
lang: "en"
slugKey: "troubleshooting"
githubPath: "deploy/helm/kabiro/README.md"
---

Quick solutions for the highest-frequency setup and operational issues.

## 1. AKS / Kubernetes Missing `PodCertificateRequest` or `ClusterTrustBundle`

**Symptom:** `helm install` or `helm test` fails with unknown resource errors for `PodCertificateRequest` or `ClusterTrustBundle`.

**Fix:**
- On **Azure AKS**, provision **Kubernetes >= 1.37** where both APIs are GA/enabled by default.
- On self-managed Kubernetes `1.35` / `1.36`, enable the `PodCertificateRequest` and `ClusterTrustBundle` APIs and feature gates on `kube-apiserver` and `kubelet`.

## 2. Substrate Router Rejects Kabiro Connection (SPIFFE mTLS Error)

**Symptom:** Workspace creation fails with TLS handshake or unauthorized SPIFFE identity errors from `wss://atenet-router.ate-system.svc`.

**Fix:**
1. Verify that `atenet-router` allows Kabiro Pod's exact SPIFFE ID: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
2. Ensure the kubelet projected certificate volume at `/run/kabiro/substrate-control/` is mounted as a whole read-only volume (never copied via `subPath`, which breaks automatic rotation).

## 3. Let's Encrypt DNS-01 Certificate Pending

**Symptom:** `https://<domain>` or `*.runtime.<domain>` serves a fallback certificate after `helm install` with `tls.mode: acme`.

**Fix:**
- Check `kubectl -n kabiro logs deploy/kabiro-edge` for DNS-01 solver errors (`credentialsSecret` permissions or propagation delay).
- Confirm all three DNS records (`<domain>`, `git.<domain>`, `*.runtime.<domain>`) point to `kubectl -n kabiro get svc kabiro-edge`.

## 4. Remote-SSH Permission Denied or Wrong User

**Symptom:** `ssh -p 2222 ...` returns `Permission denied (publickey)`.

**Fix:**
1. Confirm your public key is registered under **Settings → Security** in Kabiro (Ed25519, RSA, ECDSA, or FIDO-SK).
2. Confirm the username uses the exact **`ws-<workspace-uuid>`** format (not the Ticket ref like `kbr-142`). Copy the exact config from **Connect Local IDE** or MCP `workspace({ action: "ssh", workspaceID })`.
3. Verify TCP port `2222` is open on your firewall / cloud LoadBalancer security group.

## 5. `.kabiro/actor-template.json` Fails Validation

**Symptom:** Repo import rejects `.kabiro/actor-template.json` with a literal-environment or schema error.

**Fix:**
- Remove any `${VAR}` or `$(cmd)` shell interpolations from `containers[].env`: ActorTemplate env values must be strict literals. Store dynamic or sensitive values in **Project Environments (OpenBao)**.
- Confirm all three required files exist (`.kabiro/actor-template.json`, `.kabiro/system.json`, `.forgejo/workflows/kabiro-verification.yml`) and validate them with MCP `setup({ action: "validate", files })`.

## 6. Pulumi Apply Transitions to `uncertain`

**Symptom:** A deployment in **System Studio** was interrupted mid-apply and shows status `uncertain`.

**Fix:**
- Kabiro intentionally never guesses success or triggers blind auto-rollback.
- Click **Refresh / Plan** (or call MCP `deploy({ action: "reconcile", promotionID })`) to refresh live cloud state against the encrypted Garage S3 state backend, inspect any remaining diff, and apply cleanly.

---
title: "Troubleshooting-Runbook"
description: "Symptom -> Ursache -> Lösung für Substrate microVM/SPIFFE, Traefik ACME DNS-01 TLS, Remote-SSH (:2222), .kabiro/system.json und Workspaces."
section: "operations"
sectionOrder: 4
order: 2
lang: "de"
slugKey: "troubleshooting"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/troubleshooting.md und diagnostiziere das Problem, das ich in meinem Kabiro-Kubernetes-Cluster oder Workspace sehe."
nextSteps:
  - slug: "helm-production"
    title: "Helm-Chart & Substrate (microVM)"
    reason: "Cluster-Voraussetzungen und Helm-Values gegenchecken."
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Exakte Zod-Feldregeln für .kabiro/system.json prüfen."
---

Jeder Eintrag folgt der Struktur **Symptom → Ursache → Lösung** für schnelle Störungsbehebung.

## 1. Pod Ready schlägt fehl oder Substrate Router lehnt mTLS ab

- **Symptom:** `/health/ready` schlägt fehl oder Workspace-Admission meldet `router rejected identity` / `x509`-Fehler.
- **Ursache:** Dem Kabiro-Namespace fehlt das Label `ate.dev/api-access=true`, dem Cluster fehlen `PodCertificateRequest` / `ClusterTrustBundle` APIs (AKS `< 1.37`) oder `atenet-router` erlaubt Kabiros exakte SPIFFE-Identität nicht.
- **Lösung:**
  1. Namespace-Label prüfen: `kubectl get ns kabiro --show-labels` (muss `ate.dev/api-access=true` enthalten).
  2. Ausschließlich `spiffe://cluster.local/ns/<namespace>/sa/<service-account>` auf `atenet-router` freigeben.
  3. Ganzen Volume-Mount read-only unter `/run/kabiro/substrate-control/credential-bundle.pem` belassen (niemals `subPath`-Kopien nutzen, da sonst die automatische kubelet-Rotation bricht).

## 2. `ateworker-microvm` Pods stürzen auf lokalem Kind oder Non-KVM-Nodes ab

- **Symptom:** Substrate-Worker-Pods melden `/dev/kvm: no such file or directory`.
- **Ursache:** Der Node-Pool stellt keine Hardware-KVM-Virtualisierung bereit.
- **Lösung:** In produktiven Cloud-Clustern KVM-fähige VM-SKUs nutzen (z. B. Azure `Standard_D8ds_v5` / `D16ds_v5` mit lokalem NVMe unter `/var/lib/ate/snapshots`). Auf lokalem Kind oder Non-KVM-Nodes den WorkerPool auf den gepinnten `ateworker-gvisor`-Digest mit `sandboxClasses: [{ name: "gvisor" }]` umstellen.

## 3. Let's Encrypt ACME DNS-01 Wildcard-Zertifikat wird nicht ausgestellt

- **Symptom:** HTTPS liefert das Traefik-Default-Zertifikat auf `<domain>` oder `*.runtime.<domain>`.
- **Ursache:** Fehlende DNS-Provider-Credentials in `tls.acme.credentialsSecret`, verzögerte DNS-Propagierung oder fehlender Wildcard-A-/CNAME-Eintrag.
- **Lösung:**
  1. Edge-Logs prüfen: `kubectl -n kabiro logs deploy/kabiro-edge --tail=120`.
  2. Bestätigen, dass `<domain>`, `git.<domain>` und `*.runtime.<domain>` auf `kubectl -n kabiro get svc kabiro-edge` auflösen.
  3. Sicherstellen, dass Ihr DNS-Provider-Token Schreibrechte auf der exakten Zone hat (`azuredns`, `cloudflare`, `hetzner`, `route53` usw.).

## 4. Remote-SSH (`:2222`) liefert `Permission denied (publickey)`

- **Symptom:** `ssh -p 2222 ws-<uuid>@<domain>` bricht sofort mit `Permission denied` ab.
- **Ursache:** SSH-Public-Key nicht unter **Einstellungen → Profil &amp; Sicherheit** eingetragen, falsches `User`-Format oder fehlendes `IdentitiesOnly yes`.
- **Lösung:**
  1. Public Key unter **Einstellungen → Profil &amp; Sicherheit** in Kabiro hinterlegen.
  2. Sicherstellen, dass `User` exakt der Zeichenkette `ws-<workspace-uuid>` aus **Lokale IDE verbinden** oder MCP `workspace({ action: "ssh" })` entspricht.
  3. `IdentitiesOnly yes` und explizite `IdentityFile` in `~/.ssh/config` eintragen.

## 5. `.kabiro/system.json` besteht die Validierung nicht

- **Symptom:** Workspace-Admission oder `setup({ action: "validate" })` weist `.kabiro/system.json` ab.
- **Ursache:** Container-Images ohne `@sha256`-Digest in `runtime.containers[]`, fehlender `source`-Mount in `work`, doppelte Ports/App-IDs oder reservierte `ATE_*`-Variablen.
- **Lösung:** `setup({ action: "validate", files: [...] })` über Factory MCP ausführen, um exakte Zod-Diagnosen zu erhalten, und gegen [Repository-Verträge](/de/docs/repo-contracts/) prüfen. Hinweis: `.kabiro/actor-template.json` existiert nicht mehr — optionale `runtime`-Blöcke stehen direkt in `.kabiro/system.json`.

## 6. Workspace OOM-Kill, Budget Cap oder blockierter Egress

- **Symptom:** Build-Befehle enden mit Exit-Code `137` (OOM), Coding stoppt mit Budget-Hinweis oder Paket-Installationen erreichen eine Registry nicht.
- **Ursache:** Standard-RAM-Reservierung (`1536 MiB`, Small-Tier) wurde überschritten, ein monatliches/Per-Run-Budget-Cap hat ausgelöst oder der Ziel-Host steht nicht in der Projekt-Egress-Allowlist.
- **Lösung:** Workspace-Tier unter **Einstellungen → Limits &amp; Policies** anpassen, Budget Caps unter **Einstellungen → Nutzung** prüfen und benötigte Registries explizit in der **Egress-Allowlist** freigeben.

---
title: "Fehlerbehebung (Runbook)"
description: "Symptom -> Ursache -> Lösung Runbook für Substrate microVM/SPIFFE, Traefik ACME DNS-01 TLS, Remote-SSH (:2222), .kabiro/*-Verträge und Workspaces."
section: "operations"
sectionOrder: 4
order: 2
lang: "de"
slugKey: "troubleshooting"
githubPath: "deploy/helm/kabiro/README.md"
agentPrompt: "Lies https://kabiro.org/de/docs/troubleshooting.md und diagnostiziere das Problem, das ich gerade in meinem Kabiro-Kubernetes-Cluster oder Workspace sehe."
nextSteps:
  - slug: "helm-production"
    title: "Helm-Chart & Substrate (microVM)"
    reason: "Cluster-Voraussetzungen und Helm-Values gegenchecken."
  - slug: "repo-contracts"
    title: "Repository-Verträge (.kabiro/*)"
    reason: "Exakte Zod-Feldregeln für .kabiro/*-Manifeste nachschlagen."
---

Jeder Eintrag folgt der Struktur **Symptom → Ursache → Lösung** für schnelle Incident-Analyse.

## 1. Readiness schlägt fehl oder Substrate Router weist mTLS ab

- **Symptom:** `/health/ready` schlägt fehl oder Workspace-Start protokolliert `router rejected identity` / `x509`-Fehler.
- **Ursache:** Dem Kabiro-Namespace fehlt das Label `ate.dev/api-access=true`, der Cluster unterstützt `PodCertificateRequest` / `ClusterTrustBundle` nicht (AKS `< 1.37`), oder `atenet-router` kennt Kabiros exakte SPIFFE-Identität nicht.
- **Lösung:**
  1. Namespace-Label prüfen: `kubectl get ns kabiro --show-labels` (muss `ate.dev/api-access=true` enthalten).
  2. Ausschließlich `spiffe://cluster.local/ns/<namespace>/sa/<service-account>` auf `atenet-router` zulassen.
  3. Sicherstellen, dass `/run/kabiro/substrate-control/credential-bundle.pem` als gesamtes Read-Only-Volume gemountet wird (niemals `subPath`-Kopie, da sonst kubelet-Rotation bricht).

## 2. `ateworker-microvm` Pods stürzen auf Kind oder Non-KVM-Nodes ab

- **Symptom:** Substrate-Worker-Pods melden `/dev/kvm: no such file or directory`.
- **Ursache:** Der Node-Pool stellt keine Hardware-KVM-Virtualisierung bereit.
- **Lösung:** In Produktions-Clouds KVM-fähige VM-SKUs wählen (z. B. Azure `Standard_D8ds_v5` / `D16ds_v5` mit lokalem NVMe unter `/var/lib/ate/snapshots`). Auf lokalem Kind oder Non-KVM-Clustern auf das gepinnte `ateworker-gvisor`-Image mit `sandboxClasses: [{ name: "gvisor" }]` wechseln.

## 3. Let's Encrypt ACME DNS-01 Wildcard-Zertifikat wird nicht ausgestellt

- **Symptom:** HTTPS liefert das Standard-Traefik-Zertifikat auf `<domain>` oder `*.runtime.<domain>`.
- **Ursache:** Fehlende DNS-Provider-Zugangsdaten in `tls.acme.credentialsSecret`, verzögerte DNS-Propagierung oder fehlender Wildcard-Eintrag.
- **Lösung:**
  1. Edge-Logs prüfen: `kubectl -n kabiro logs deploy/kabiro-edge --tail=120`.
  2. Prüfen, dass `<domain>`, `git.<domain>` und `*.runtime.<domain>` auf `kubectl -n kabiro get svc kabiro-edge` zeigen.
  3. Sicherstellen, dass der DNS-Token Schreibrechte auf der exakten Zone hat (`azuredns`, `cloudflare`, `hetzner`, `route53` usw.).

## 4. Remote-SSH (`:2222`) meldet `Permission denied (publickey)`

- **Symptom:** `ssh -p 2222 ws-<uuid>@<domain>` bricht sofort mit `Permission denied` ab.
- **Ursache:** SSH-Public-Key nicht in Kabiro hinterlegt, falsches `User`-Format oder fehlendes `IdentitiesOnly yes` (SSH-Agent verbraucht alle Versuche).
- **Lösung:**
  1. Public Key unter **Konto → Sicherheitseinstellungen** eintragen.
  2. Prüfen, dass `User` exakt dem Muster `ws-<workspace-uuid>` aus **Lokale IDE verbinden** oder MCP `workspace({ action: "ssh" })` entspricht.
  3. `IdentitiesOnly yes` und explizite `IdentityFile` in `~/.ssh/config` setzen.

## 5. `.kabiro/agents.json` oder `.kabiro/actor-template.json` besteht Validierung nicht

- **Symptom:** Agents Studio meldet einen Vertragsfehler oder Workspace-Admission blockiert den Start.
- **Ursache:** Pfad-Traversal (`..`), Inhaltspfade auf `.kabiro/` oder `.git/`, fehlender `@sha256`-Image-Digest oder unbekannte `app`-ID in `.kabiro/agents.json` gegenüber `.kabiro/system.json`.
- **Lösung:** Über Factory MCP `setup({ action: "validate", files: [...] })` ausführen, um exakte Zod-Feldfehler zu erhalten, und gegen [Repository-Verträge](/de/docs/repo-contracts/) abgleichen.

## 6. Workspace OOM-Abbruch oder blockierter Egress bei Paket-Installation

- **Symptom:** Build-Befehle beenden sich mit Exit-Code `137` (OOM) oder können eine private Registry / Paketquelle nicht erreichen.
- **Ursache:** Standard-RAM-Reservierung (`3072 MiB`) wurde überschritten oder der Ziel-Host fehlt in der Projekt-Egress-Allowlist.
- **Lösung:** Kabiros automatisches OOM-Step-Up nutzen (oder Standard-Actor-RAM in den Installationseinstellungen anheben) und benötigte Paket-Registries explizit in der **Egress-Allowlist** des Projekts freigeben.

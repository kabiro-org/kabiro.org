---
title: "Troubleshooting & FAQ"
description: "Schnelle Lösungen für die häufigsten Probleme bei Kubernetes, Substrate SPIFFE, ACME DNS-01, Remote-SSH, Repo-Übernahme und Pulumi."
section: "operations"
sectionOrder: 4
order: 3
lang: "de"
slugKey: "troubleshooting"
githubPath: "deploy/helm/kabiro/README.md"
---

Konkrete Lösungen für die häufigsten Hürden bei Installation und Betrieb.

## 1. AKS / Kubernetes meldet fehlendes `PodCertificateRequest` oder `ClusterTrustBundle`

**Symptom:** `helm install` oder `helm test` scheitert wegen unbekannter Ressourcen `PodCertificateRequest` oder `ClusterTrustBundle`.

**Lösung:**
- Nutzen Sie auf **Azure AKS** mindestens **Kubernetes >= 1.37**, wo beide APIs standardmäßig aktiv sind.
- Aktivieren Sie auf selbst betriebenen Clustern (`1.35` / `1.36`) die APIs und Feature-Gates für `PodCertificateRequest` und `ClusterTrustBundle` auf `kube-apiserver` und `kubelet`.

## 2. Substrate-Router lehnt Kabiro-Verbindung ab (SPIFFE-mTLS-Fehler)

**Symptom:** Workspace-Erstellung schlägt mit TLS-Handshake- oder SPIFFE-Autorisierungsfehler von `wss://atenet-router.ate-system.svc` fehl.

**Lösung:**
1. Prüfen Sie, ob `atenet-router` exakt die SPIFFE-ID des Kabiro-Pods erlaubt: `spiffe://cluster.local/ns/<namespace>/sa/<service-account>`.
2. Stellen Sie sicher, dass das projizierte Zertifikats-Volume unter `/run/kabiro/substrate-control/` als ganzes Read-Only-Volume gemountet wird (niemals per `subPath`, da dies die automatische Rotation unterbricht).

## 3. Let's-Encrypt-DNS-01-Zertifikat bleibt ausstehend

**Symptom:** `https://<domain>` oder `*.runtime.<domain>` liefert nach `helm install` mit `tls.mode: acme` ein Fallback-Zertifikat aus.

**Lösung:**
- Prüfen Sie `kubectl -n kabiro logs deploy/kabiro-edge` auf DNS-01-Solver-Meldungen (`credentialsSecret`-Rechte oder DNS-Propagierung).
- Verifizieren Sie, dass alle drei Einträge (`<domain>`, `git.<domain>`, `*.runtime.<domain>`) auf `kubectl -n kabiro get svc kabiro-edge` zeigen.

## 4. Remote-SSH meldet `Permission denied` oder falschen Benutzer

**Symptom:** `ssh -p 2222 ...` bricht mit `Permission denied (publickey)` ab.

**Lösung:**
1. Prüfen Sie unter **Einstellungen → Sicherheit** in Kabiro, ob Ihr Public-Key (Ed25519, RSA, ECDSA oder FIDO-SK) hinterlegt ist.
2. Nutzen Sie exakt das Benutzer-Format **`ws-<workspace-uuid>`** (nicht die Ticket-Referenz wie `kbr-142`). Kopieren Sie die Konfiguration aus **Connect Local IDE** oder MCP `workspace({ action: "ssh", workspaceID })`.
3. Prüfen Sie, ob TCP-Port `2222` in Firewall bzw. Cloud-LoadBalancer-Security-Group geöffnet ist.

## 5. `.kabiro/actor-template.json` scheitert bei der Validierung

**Symptom:** Der Repo-Import lehnt `.kabiro/actor-template.json` wegen Env-Interpolation oder Schema-Fehlern ab.

**Lösung:**
- Entfernen Sie jede `${VAR}`- oder `$(cmd)`-Shell-Interpolation aus `containers[].env`: ActorTemplate-Werte müssen strikte Literale sein. Hinterlegen Sie dynamische oder sensible Werte in **Project Environments (OpenBao)**.
- Stellen Sie sicher, dass alle drei Pflichtdateien existieren (`.kabiro/actor-template.json`, `.kabiro/system.json`, `.forgejo/workflows/kabiro-verification.yml`) und prüfen Sie sie vorab mit MCP `setup({ action: "validate", files })`.

## 6. Pulumi Apply wechselt in den Status `uncertain`

**Symptom:** Ein Deployment im **System Studio** wurde während des Apply unterbrochen und steht auf `uncertain`.

**Lösung:**
- Kabiro rät bewusst niemals Erfolg und führt kein blindes Auto-Rollback aus.
- Klicken Sie auf **Refresh / Plan** (oder rufen Sie MCP `deploy({ action: "reconcile", promotionID })` auf), um den Live-Cloud-Zustand gegen den verschlüsselten Garage-S3-State abzugleichen, den verbleibenden Diff zu prüfen und sauber neu auszuführen.

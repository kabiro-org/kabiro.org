---
title: "Natives Remote-SSH (:2222)"
description: "Jeden isolierten Substrate-Workspace direkt in VS Code, Cursor, Zed oder OpenSSH über Traefik TCP-Port 2222 ohne lokale Repo-Kopie öffnen."
section: "reference"
sectionOrder: 3
order: 3
lang: "de"
slugKey: "remote-ssh"
githubPath: "services/runtime-connector/"
agentPrompt: "Lies https://kabiro.org/de/docs/remote-ssh.md, rufe über Kabiro MCP workspace({ action: 'ssh', workspaceID }) auf und richte meinen ~/.ssh/config-Eintrag für Remote-SSH ein."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (10 Tools) & Auth"
    reason: "Aktuelle SSH-Koordinaten direkt über den Coding-Agenten abrufen."
  - slug: "troubleshooting"
    title: "Fehlerbehebung (Runbook)"
    reason: "Typische Public-Key- oder Port-2222-Fehler schnell lösen."
---

Kabiro bringt ein natives TCP-SSH-Gateway auf Port `2222` mit (automatisch über den integrierten Traefik-v3-Edge-LoadBalancer bereitgestellt, ohne proprietäre CLI).

## Sicherheitsmerkmale

- **Eingebetteter Pure-Go-SSH-Server in `runtime-connector`:** Projekt-Container-Images benötigen **kein `sshd`** und öffnen **keinen einzigen lauschenden TCP-Port** in der Sandbox.
- **Nur Public-Key-Authentifizierung:** Hinterlegen Sie Ihren Ed25519-/RSA-SSH-Public-Key unter **Sicherheitseinstellungen** in Kabiro. Passwort-Login ist deaktiviert.
- **Automatisches Aufwecken bei Verbindung:** Eine SSH-Verbindung weckt pausierte Substrate-microVM-/gVisor-Actors automatisch auf, ohne KI-Inferenz auszulösen.
- **Striktes Loopback-Forwarding:** Port-Forwarding bindet ausschließlich an Loopback; Quellcode und OpenBao-Secrets verlassen niemals den Cluster.

## Einrichtung in 3 Schritten

1. **SSH-Public-Key hinterlegen** unter **Konto → Sicherheitseinstellungen** in Kabiro.
2. **Generierten SSH-Block kopieren** aus dem Workspace-Dialog **Lokale IDE verbinden** (oder über MCP `workspace({ action: "ssh", workspaceID })`).
3. **In `~/.ssh/config` eintragen** und den Host in VS Code Remote-SSH, Cursor, Zed oder im Terminal öffnen:

<div class="docs-code-file">
  <div class="docs-code-file-bar"><span>~/.ssh/config</span><span>OpenSSH</span></div>
  <pre><code>Host kabiro-ws-4c8f
  HostName factory.example.com
  Port 2222
  User ws-4c8f91d0-7e2b-4a31-9c12-8b3d1e5f7012
  IdentityFile ~/.ssh/id_ed25519
  IdentitiesOnly yes
  ServerAliveInterval 30</code></pre>
</div>

Das `User`-Format `ws-<workspace-uuid>` routet Ihre Session nach Prüfung von Public Key und Projektmitgliedschaft direkt in den autorisierten Substrate Actor dieses Workspaces.

## Direkt aus dem Terminal öffnen

```sh
ssh kabiro-ws-4c8f
# Oder direkt in VS Code / Cursor öffnen:
code --remote ssh-remote+kabiro-ws-4c8f /workspace
```

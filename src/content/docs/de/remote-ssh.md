---
title: "Natives Remote-SSH (:2222)"
description: "Jeden isolierten Substrate-microVM-Workspace direkt in VS Code, Cursor, Zed, Neovim oder OpenSSH über Traefik TCP-Port 2222 öffnen — ganz ohne lokale Repo-Kopien."
section: "reference"
sectionOrder: 3
order: 3
lang: "de"
slugKey: "remote-ssh"
githubPath: "services/runtime-connector/"
agentPrompt: "Lies https://kabiro.org/de/docs/remote-ssh.md, rufe per Kabiro MCP workspace({ action: 'ssh', workspaceID }) auf und konfiguriere meinen ~/.ssh/config-Eintrag für Remote-SSH."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Live-SSH-Koordinaten direkt über Ihren lokalen Coding-Agenten abrufen."
  - slug: "troubleshooting"
    title: "Troubleshooting-Runbook"
    reason: "Häufige Fragen zu SSH-Public-Keys oder Port 2222 schnell lösen."
---

Kabiro enthält ein natives TCP-SSH-Gateway auf Port `2222`, automatisch geschaltet über den eingebauten Traefik-v3-Edge-LoadBalancer — ohne proprietäre CLI.

## Sicherheits-Eigenschaften

- **Eingebetteter Pure-Go-SSH-Server im `runtime-connector`:** Projekt-Container benötigen **kein `sshd`** und öffnen **keinen einzigen lauschenden TCP-Port** innerhalb der Sandbox.
- **Ausschließlich Public-Key-Auth:** Hinterlegen Sie Ihren Ed25519-/RSA-SSH-Public-Key unter **Einstellungen → Profil &amp; Sicherheit**. Passwort-Login ist deaktiviert.
- **Automatisches Aufwecken bei Verbindung:** Ein SSH-Connect weckt einen pausierten Substrate-microVM-/gVisor-Actor automatisch auf, ohne jemals KI-Inferenz zu starten.
- **Sauberer Handover &amp; `git blame`:** Commits über Remote-SSH behalten Ihre persönliche Git-Autorschaft sauber getrennt bei der Übergabe zurück an den Coding-Agenten.
- **Reines Loopback-Forwarding:** Port-Forwarding bindet strikt an Loopback; Quellcode und OpenBao-Secrets verlassen niemals den Cluster.

## Einrichtung in 3 Schritten

1. **SSH-Public-Key hinterlegen** unter **Einstellungen → Profil &amp; Sicherheit** in der Kabiro-Oberfläche.
2. **Generierten SSH-Block kopieren** im Workspace-Dialog **Lokale IDE verbinden** (oder per MCP `workspace({ action: "ssh", workspaceID })`).
3. **In `~/.ssh/config` eintragen** und direkt in VS Code Remote-SSH, Cursor, Zed, Neovim oder im Terminal öffnen:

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

Das `User`-Format `ws-<workspace-uuid>` routet Ihre SSH-Sitzung nach Prüfung Ihres Schlüssels und Ihrer Projektberechtigung direkt in den autorisierten Substrate Actor.

## Direkt im Terminal oder Editor öffnen

```sh
ssh kabiro-ws-4c8f
# Oder direkt in VS Code / Cursor öffnen:
code --remote ssh-remote+kabiro-ws-4c8f /workspace
```

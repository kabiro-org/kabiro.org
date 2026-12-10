---
title: "Natives Remote-SSH-Gateway (:2222)"
description: "VS Code, Cursor, Zed oder Neovim direkt per OpenSSH und 1-Klick-IDE-Deep-Links mit isolierten Substrate-Workspaces verbinden."
section: "remote-dev"
sectionOrder: 3
order: 2
lang: "de"
slugKey: "remote-ssh"
githubPath: "packages/domain/src/workspace.ts"
---

Kabiro bietet ein natives TCP-**Remote-SSH-Gateway** auf Port `2222`, damit Entwickler jeden autorisierten Substrate-Workspace direkt in **VS Code**, **Cursor**, **Zed** oder **Neovim** öffnen können, ganz ohne proprietären CLI-Wrapper.

## Sicherheitsarchitektur

- **Kein `sshd` in Projekt-Images:** Verbindungen authentifizieren am Kabiro-SSH-Gateway und tunneln in einen eingebetteten Pure-Go-SSH-Server im `runtime-connector`. Projekt-Container öffnen keinen lauschenden TCP-SSH-Port.
- **Ausschließlich Public-Key-Auth:** Hinterlegen Sie Ihren **Ed25519**-, **RSA**-, **ECDSA**- oder Hardware-**FIDO-SK**-Public-Key unter **Einstellungen → Sicherheit**. Passwörter und geteilte Schlüssel werden nicht akzeptiert.
- **Integriertes Traefik-TCP-Passthrough:** Kabiros Helm-Chart routet TCP-Port `2222` automatisch über den eingebauten Traefik-v3-Edge-LoadBalancer neben HTTP/HTTPS (`80`/`443`).
- **Loopback-only Port-Forwarding & Auto-Wake:** Eine SSH-Verbindung weckt pausierte Workspace-Rechenleistung automatisch auf, ohne KI-Inferenz zu starten.

## Einrichtung in 3 Schritten

1. Öffnen Sie **Einstellungen → Sicherheit** in Kabiro und registrieren Sie Ihren OpenSSH-Public-Key (z. B. `~/.ssh/id_ed25519.pub`).
2. Öffnen Sie einen Workspace in Kabiro und klicken Sie auf **Connect Local IDE** (oder rufen Sie MCP `workspace({ action: "ssh", workspaceID })` auf), um Ihre exakten Zugangsdaten zu erhalten:
   - **Host-Alias:** `kabiro-<erste-12-hex-zeichen-der-workspace-uuid>`
   - **Benutzername:** `ws-<workspace-uuid>`
   - **Standard-Projektordner:** `/var/lib/kabiro/source/project`
3. Fügen Sie den generierten Block in `~/.ssh/config` ein:

```text
# kabiro-managed-start:kabiro-a1b2c3d4e5f6
Host kabiro-a1b2c3d4e5f6
  HostName factory.example.com
  User ws-a1b2c3d4-e5f6-4789-9abc-def012345678
  Port 2222
  ServerAliveInterval 15
  ServerAliveCountMax 3
# kabiro-managed-end:kabiro-a1b2c3d4e5f6
```

Verbindung per Terminal:

```sh
ssh -p 2222 ws-a1b2c3d4-e5f6-4789-9abc-def012345678@factory.example.com
# oder über den Host-Alias:
ssh kabiro-a1b2c3d4e5f6
```

## 1-Klick-Deep-Links für lokale IDEs

Der Dialog **Connect Local IDE** erzeugt zusätzlich native Deep-Links, die `/var/lib/kabiro/source/project` direkt in Ihrem Editor öffnen:

| Editor | Deep-Link-Format |
| :--- | :--- |
| **VS Code** | `vscode://vscode-remote/ssh-remote+ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |
| **Cursor** | `cursor://vscode-remote/ssh-remote+ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |
| **Zed** | `zed://ssh/ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |

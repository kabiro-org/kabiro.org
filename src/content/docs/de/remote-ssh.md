---
title: "Natives Remote-SSH-Gateway (:2222)"
description: "VS Code, Cursor, Zed oder Neovim direkt per OpenSSH mit isolierten Substrate-Workspaces verbinden, ganz ohne sshd im Projekt-Image."
section: "remote-dev"
sectionOrder: 3
order: 2
lang: "de"
slugKey: "remote-ssh"
githubPath: "README.md"
---

Kabiro bringt ein natives TCP-**Remote-SSH-Gateway** auf Port `2222` mit, sodass Entwickler jeden autorisierten Substrate-Workspace direkt in **VS Code**, **Cursor**, **Zed** oder **Neovim** öffnen können, ganz ohne eigene CLI-Wrapper.

## Sicherheitsarchitektur

- **Kein `sshd` in Projekt-Images:** Die Authentifizierung terminiert am Kabiro-SSH-Gateway und tunnelt in einen eingebetteten Pure-Go-SSH-Server im `runtime-connector`. Projekt-Container öffnen keinen lauschenden TCP-SSH-Port.
- **Ausschließlich Public-Key-Auth:** Hinterlegen Sie Ihren Ed25519- oder RSA-Public-Key unter **Einstellungen → Sicherheit**. Passwörter und geteilte Schlüssel werden nicht akzeptiert.
- **Integriertes Traefik-TCP-Passthrough:** Der im Helm-Chart eingebaute Traefik-v3-Edge-LoadBalancer routet TCP-Port `2222` automatisch neben HTTP/HTTPS (`80`/`443`).
- **Loopback-only Port-Forwarding & Auto-Wake:** Eine SSH-Verbindung weckt pausierte Workspace-Rechenleistung automatisch auf, ohne KI-Inferenz zu starten.

## Einrichtung in 3 Schritten

1. Öffnen Sie **Einstellungen → Sicherheit** in Kabiro und fügen Sie Ihren SSH-Public-Key (`~/.ssh/id_ed25519.pub`) hinzu.
2. Öffnen Sie einen Workspace und klicken Sie auf **Connect Local IDE**, um den generierten `~/.ssh/config`-Block zu kopieren:

```text
Host kabiro-kbr-142
  HostName factory.example.com
  Port 2222
  User kbr-142
  IdentityFile ~/.ssh/id_ed25519
  ForwardAgent no
```

3. Verbinden Sie sich über Ihr Terminal oder die Remote-SSH-Erweiterung Ihrer IDE:

```sh
ssh kabiro-kbr-142
```

Wählen Sie in VS Code, Cursor oder Zed **Remote-SSH: Connect to Host → `kabiro-kbr-142`** und öffnen Sie `/workspace`.

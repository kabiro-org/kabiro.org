---
title: "Native Remote-SSH Gateway (:2222)"
description: "Connect VS Code, Cursor, Zed, or Neovim directly to isolated Substrate Workspaces via OpenSSH and 1-click IDE deep links."
section: "remote-dev"
sectionOrder: 3
order: 2
lang: "en"
slugKey: "remote-ssh"
githubPath: "packages/domain/src/workspace.ts"
---

Kabiro includes a native TCP **Remote-SSH Gateway** on port `2222` so developers can open any authorized Substrate Workspace directly in **VS Code**, **Cursor**, **Zed**, or **Neovim** without installing a proprietary CLI wrapper.

## Security Architecture

- **Zero `sshd` in Project Images:** Connections authenticate at Kabiro's SSH gateway and tunnel into an embedded pure-Go SSH server inside `runtime-connector`. Project containers expose zero listening TCP SSH ports.
- **Public-Key Auth Only:** Register your **Ed25519**, **RSA**, **ECDSA**, or hardware **FIDO-SK** public key under **Settings → Security**. Passwords and shared keys are never accepted.
- **Built-in Traefik TCP Passthrough:** Kabiro's Helm chart routes TCP port `2222` automatically through the built-in Traefik v3 edge LoadBalancer alongside HTTP/HTTPS (`80`/`443`).
- **Loopback-Only Forwarding & Auto-Wake:** Attaching over SSH wakes paused Workspace compute automatically without starting AI inference.

## Setup in 3 Steps

1. Open **Settings → Security** in Kabiro and register your OpenSSH public key (for example `~/.ssh/id_ed25519.pub`).
2. Open any Workspace in Kabiro and click **Connect Local IDE** (or call MCP `workspace({ action: "ssh", workspaceID })`) to retrieve your exact coordinates:
   - **Host alias:** `kabiro-<first-12-hex-of-workspace-uuid>`
   - **Username:** `ws-<workspace-uuid>`
   - **Default project folder:** `/var/lib/kabiro/source/project`
3. Add the generated config block to `~/.ssh/config`:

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

Connect from any terminal:

```sh
ssh -p 2222 ws-a1b2c3d4-e5f6-4789-9abc-def012345678@factory.example.com
# or using the Host alias:
ssh kabiro-a1b2c3d4e5f6
```

## 1-Click Local IDE Deep Links

The **Connect Local IDE** dialog also generates native deep links that open `/var/lib/kabiro/source/project` directly in your editor:

| Editor | Deep-Link Format |
| :--- | :--- |
| **VS Code** | `vscode://vscode-remote/ssh-remote+ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |
| **Cursor** | `cursor://vscode-remote/ssh-remote+ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |
| **Zed** | `zed://ssh/ws-<workspace-uuid>@<host>:2222/var/lib/kabiro/source/project` |

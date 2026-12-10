---
title: "Native Remote-SSH Gateway (:2222)"
description: "Attach VS Code, Cursor, Zed, or Neovim directly to isolated Substrate Workspaces over OpenSSH with zero sshd inside project images."
section: "remote-dev"
sectionOrder: 3
order: 2
lang: "en"
slugKey: "remote-ssh"
githubPath: "README.md"
---

Kabiro includes a native TCP **Remote-SSH Gateway** on port `2222` so developers can open any authorized Substrate Workspace directly in **VS Code**, **Cursor**, **Zed**, or **Neovim** with zero custom CLI wrappers.

## Security Architecture

- **Zero `sshd` in Project Images:** Authentication terminates at Kabiro's SSH gateway and tunnels into an embedded pure-Go SSH server inside `runtime-connector`. Project containers expose zero listening TCP SSH ports.
- **Public-Key Authentication Only:** Register your Ed25519 or RSA SSH public key under **Security** settings. Passwords and shared keys are never accepted.
- **Built-in Traefik TCP Passthrough:** The Helm chart's built-in Traefik v3 edge LoadBalancer routes TCP port `2222` automatically alongside HTTP/HTTPS (`80`/`443`).
- **Loopback-Only Port Forwarding & Auto-Wake:** Connecting over SSH wakes paused Workspace compute automatically without starting AI inference.

## Setup in 3 Steps

1. Open **Settings → Security** in Kabiro and add your SSH public key (`~/.ssh/id_ed25519.pub`).
2. Open any Workspace and click **Connect Local IDE** to copy the generated `~/.ssh/config` block:

```text
Host kabiro-kbr-142
  HostName factory.example.com
  Port 2222
  User kbr-142
  IdentityFile ~/.ssh/id_ed25519
  ForwardAgent no
```

3. Connect from your terminal or IDE Remote-SSH extension:

```sh
ssh kabiro-kbr-142
```

In VS Code, Cursor, or Zed, select **Remote-SSH: Connect to Host → `kabiro-kbr-142`** and open `/workspace`.

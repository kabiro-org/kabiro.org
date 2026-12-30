---
title: "Native Remote-SSH (:2222)"
description: "Open any isolated Substrate microVM Workspace directly in VS Code, Cursor, Zed, Neovim, or OpenSSH over Traefik TCP port 2222 with zero local repo copies."
section: "reference"
sectionOrder: 3
order: 3
lang: "en"
slugKey: "remote-ssh"
githubPath: "services/runtime-connector/"
agentPrompt: "Read https://kabiro.org/docs/remote-ssh.md, call Kabiro MCP workspace({ action: 'ssh', workspaceID }), and configure my ~/.ssh/config entry for Remote-SSH."
nextSteps:
  - slug: "factory-mcp"
    title: "Factory MCP (9 Tools) & Auth"
    reason: "Retrieve live SSH coordinates directly from your local coding agent."
  - slug: "troubleshooting"
    title: "Troubleshooting Runbook"
    reason: "Fix common SSH public key or port 2222 connection issues."
---

Kabiro includes a native TCP SSH gateway on port `2222` fronted automatically by the built-in Traefik v3 Edge LoadBalancer — no proprietary CLI required.

## Security Properties

- **Pure-Go embedded SSH server in `runtime-connector`:** Project container images do **not** need `sshd` installed and expose **zero listening TCP ports** inside the sandbox.
- **Public-key authentication only:** Register your Ed25519/RSA SSH public key under **Settings → Profile &amp; security** in Kabiro. Password authentication is disabled.
- **Automatic wake on connect:** Connecting over SSH automatically resumes a paused Substrate microVM/gVisor Actor without starting AI inference.
- **Clean Handover &amp; `git blame`:** Edits committed over Remote-SSH preserve your personal Git author identity cleanly when handing back to a coding agent.
- **Loopback-only forwarding:** Port forwarding binds strictly to loopback; source files and OpenBao secrets never leave the cluster.

## Setup in 3 Steps

1. **Add your SSH public key** under **Settings → Profile &amp; security** in the Kabiro UI.
2. **Copy the generated SSH block** from the Workspace **Connect Local IDE** dialog (or fetch it via MCP `workspace({ action: "ssh", workspaceID })`).
3. **Add it to `~/.ssh/config`** and open the host in VS Code Remote-SSH, Cursor, Zed, Neovim, or your terminal:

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

Notice the `User` format: `ws-<workspace-uuid>` routes your SSH session straight into the authorized Substrate Actor for that Workspace after verifying your key and project membership.

## Open Directly from Terminal

```sh
ssh kabiro-ws-4c8f
# Or open directly in VS Code / Cursor:
code --remote ssh-remote+kabiro-ws-4c8f /workspace
```

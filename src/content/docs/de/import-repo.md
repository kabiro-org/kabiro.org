---
title: "Bestands-Repositories übernehmen"
description: "Bestehende Repositories mit .kabiro/actor-template.json, Repo Adoption Scanner und Repository-Mirrors einbinden."
section: "getting-started"
sectionOrder: 1
order: 3
lang: "de"
slugKey: "import-repo"
githubPath: "deploy/substrate/README.md"
---

Kabiro arbeitet nahtlos mit bestehenden Unternehmens-Repositories zusammen, ohne Neuschreiben und ohne unsicheres Docker-in-Docker.

## Native Projekt-Container (`.kabiro/actor-template.json`)

Jedes Projekt definiert seinen Laufzeit-Container, Build-Befehle, Preview-Port und Verifikations-Schritte direkt in `.kabiro/actor-template.json`. Weil Substrate native Projekt-Container auf gVisor ausführt, starten Workspaces blitzschnell, pausieren dauerhaft und benötigen keinen Host-Docker-Socket.

```json
{
  "image": "ghcr.io/your-org/project-runtime@sha256:...",
  "workdir": "/workspace",
  "ports": [
    { "name": "app", "containerPort": 3000 }
  ],
  "verify": [
    "bun run typecheck",
    "bun test"
  ]
}
```

## Repo Adoption Scanner

Beim Import eines bestehenden Git-Repositories analysiert der **Repo Adoption Scanner** die Projektstruktur ohne Eingriff in den Anwendungscode:

- Erkennt Paketmanager, Build-Tools, Test-Suites und Infrastruktur-Dateien (`infra/*.ts`, Terraform, Dockerfiles).
- Erkennt vorhandene KI-Agenten und Workflows (`src/mastra/...`) und bietet deren Synchronisation ins **Agents Studio** an.
- Erzeugt valide `.kabiro/actor-template.json`- und optionale `.kabiro/system.json`-Verträge zur Prüfung vor der Freigabe.

## Repository-Mirrors & bestehendes GitOps

- **Spiegelung:** Synchronisiert bestehende GitHub-, GitLab-, Azure-DevOps- oder Forgejo-Repositories fortlaufend, während internes Forgejo als schnelle Git-Autorität für Workspaces dient.
- **Kein Rip-and-Replace:** Veröffentlichen liefert geprüfte Staging-Stände und formale Release-Artefakte mit Checksums. Ihr bestehendes Produktiv-GitOps/CD bleibt unangetastet, oder Sie nutzen optional verwaltete Pulumi-Deployments im **System Studio**.

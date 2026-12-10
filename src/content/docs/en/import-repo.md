---
title: "Adopting Existing Repositories"
description: "Import brownfield repositories with .kabiro/actor-template.json, the Repo Adoption Scanner, and repository mirrors."
section: "getting-started"
sectionOrder: 1
order: 3
lang: "en"
slugKey: "import-repo"
githubPath: "deploy/substrate/README.md"
---

Kabiro works with existing enterprise repositories without requiring a rewrite or nested Docker-in-Docker setups.

## Native Project Containers (`.kabiro/actor-template.json`)

Every admitted project defines its runtime container, build commands, preview port, and verification checks directly inside `.kabiro/actor-template.json`. Because Substrate runs native Project containers on gVisor, Workspaces start fast, pause durably, and require zero host Docker socket access.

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

When importing an existing Git repository, Kabiro's **Repo Adoption Scanner** inspects the file tree without modifying application logic:

- Detects package managers, build tools, test suites, and infrastructure files (`infra/*.ts`, Terraform, Dockerfiles).
- Detects existing AI agent and workflow definitions (`src/mastra/...`) and offers to sync them into **Agents Studio**.
- Generates valid `.kabiro/actor-template.json` and optional `.kabiro/system.json` contracts for review before admission.

## Repository Mirrors & Brownfield GitOps

- **Mirroring:** Synchronize existing GitHub, GitLab, Azure DevOps, or Forgejo repositories continuously while keeping internal Forgejo as the fast Workspace Git authority.
- **No Rip-and-Replace:** Publishing a verified change produces signed staging builds and formal release artifacts with checksums. Your existing production GitOps/CD pipeline can stay in place, or you can opt into managed Pulumi deployments inside **System Studio**.

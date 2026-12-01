export type Locale = "en" | "de";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  links?: { title: string; url: string }[];
}

export interface LegalPageContent {
  title: string;
  description: string;
  eyebrow: string;
  updated?: string;
  sections: LegalSection[];
}

export interface FactoryStageSlide {
  id: "requirements" | "workspace" | "delivery";
  step: string;
  label: string;
  badge: string;
  title: string;
  caption: string;
}

export interface LandingContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    factory: string;
    lifecycle: string;
    capabilities: string;
    governance: string;
    selfHosting: string;
    github: string;
    switchLabel: string;
    switchHref: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    foundationLabel: string;
    foundationItems: string[];
    runtimeLabel: string;
    runtimeItems: string[];
    scrollHint: string;
    projectTitle: string;
    stages: FactoryStageSlide[];
    artCreditDefault: string;
  };
  manifesto: {
    lines: [string, string, string];
  };
  lifecycleStrip: {
    eyebrow: string;
    title: string;
    subtitle: string;
    loopLabel: string;
    legendHuman: string;
    legendAgent: string;
    humanTag: string;
    agentTag: string;
    prevLabel: string;
    nextLabel: string;
    steps: {
      name: string;
      kind: "human" | "agent";
      humanAction?: string;
      owner: string;
      summary: string;
      gate?: string;
    }[];
  };
  bento: {
    headingMuted: string;
    headingStrong: string;
    cards: {
      multiHuman: {
        title: string;
        body: string;
        callouts: string[];
      };
      context: {
        title: string;
        body: string;
        chips: string[];
        typedPrompt: string;
        voiceLabel: string;
        specSnippetTitle: string;
        specSnippetMeta: string;
      };
      parallel: {
        title: string;
        body: string;
        footerLabel: string;
        items: { ref: string; name: string; status: string; tone: "green" | "teal" | "amber" | "muted" }[];
      };
      durable: {
        title: string;
        body: string;
        tabName: string;
        diffHeader: string;
        snapshotBadge: string;
        statusFooter: string;
      };
      gates: {
        title: string;
        body: string;
        primaryTitle: string;
        primarySub: string;
        primaryEvidence: string;
        reject: string;
        changes: string;
        approve: string;
        approvedNote: string;
        secondaryTitle: string;
        secondarySub: string;
        tertiaryTitle: string;
        tertiarySub: string;
      };
      verifyMcp: {
        title: string;
        body: string;
        mcpEyebrow: string;
        mcpPoints: string[];
      };
    };
  };
  modules: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      tag: string;
      title: string;
      body: string;
    }[];
  };
  governance: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rolesTitle: string;
    roles: {
      role: string;
      scope: string;
      can: string[];
      boundary: string;
    }[];
    topologyTitle: string;
    topologyLayers: {
      step: string;
      name: string;
      components: string;
      guarantee: string;
    }[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    quickstartLabel: string;
    copyLabel: string;
    copiedLabel: string;
    pillars: {
      eyebrow: string;
      title: string;
      body: string;
    }[];
    aeaBridge: {
      eyebrow: string;
      title: string;
      body: string;
      cta: string;
      href: string;
    };
    origin: {
      eyebrow: string;
      title: string;
      body: string;
    };
  };
  finale: {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    artCredit: string;
  };
  footer: {
    tagline: string;
    subtagline: string;
    cta: string;
    copyright: string;
    columns: {
      heading: string;
      links: { label: string; href: string; external?: boolean }[];
    }[];
  };
}

export const LANDING_CONTENT: Record<Locale, LandingContent> = {
  en: {
    meta: {
      title: "Kabiro — Sovereign Open-Source Software Factory on Kubernetes",
      description:
        "Self-hosted, requirements-first Software Factory for regulated enterprises. Govern AI coding agents in isolated Kubernetes Workspaces. Apache-2.0, zero telemetry.",
    },
    nav: {
      factory: "Factory",
      lifecycle: "Lifecycle",
      capabilities: "Modules",
      governance: "Governance",
      selfHosting: "Self-Hosting",
      github: "GitHub",
      switchLabel: "DE",
      switchHref: "/de/",
    },
    hero: {
      headline: "The Sovereign Software Factory for Regulated Enterprises.",
      subtitle:
        "One self-hosted platform where business, compliance, engineering, and AI coding agents take software from signed-off specification to verified release — on your own Kubernetes cluster.",
      primaryCta: "Explore on GitHub",
      secondaryCta: "Deploy with Helm",
      foundationLabel: "Compliance, supply chain & sovereignty",
      foundationItems: [
        "Apache-2.0",
        "100% Self-Hosted",
        "gVisor + Substrate",
        "Cosign & SBOM",
        "Zero Telemetry",
      ],
      runtimeLabel: "Enterprise-grade SDLC primitives",
      runtimeItems: [
        "Four-Eyes Governance",
        "Controlled Delegation",
        "OpenBao + Forgejo",
        "Browser Theia IDE + Yjs",
        "OAuth 2.1 PKCE MCP",
        "Offline Cluster Voice",
      ],
      scrollHint: "Scroll to enter the Kabiro Factory",
      projectTitle: "Core Banking API",
      stages: [
        {
          id: "requirements",
          step: "01",
          label: "Requirements & Spec Gate",
          badge: "Human-in-the-Loop",
          title: "Business, compliance & engineering ratify requirements before code is written",
          caption:
            "Manual editing by default — reading or saving never triggers inference. Confirming a product spec pins the exact approved revision.",
        },
        {
          id: "workspace",
          step: "02",
          label: "Isolated Workspace & IDE",
          badge: "gVisor + Substrate",
          title: "Developers and coding agents pair inside hardened, non-root Kubernetes Workspaces",
          caption:
            "Native Project containers via .kabiro/actor-template.json, browser Theia IDE, live App Previews, Yjs collaboration, and durable MEMORY Suspend / Resume.",
        },
        {
          id: "delivery",
          step: "03",
          label: "Exact-Commit QA & Delivery",
          badge: "Governance & Delegation",
          title: "Commit-bound checks & chaptered App QA recordings gate every Staging promotion",
          caption:
            "Independent verification and browser QA evidence bind cryptographically to the exact commit SHA before human Delivery approval or policy-governed delegation.",
        },
      ],
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "One developer. One local IDE.",
        "That model breaks when autonomous agents enter regulated enterprises.",
        "Teams and AI need one governed Software Factory.",
      ],
    },
    lifecycleStrip: {
      eyebrow: "Software Factory Development Lifecycle",
      title: "One continuous cycle — with Human-in-the-Loop at every critical gate.",
      subtitle:
        "Agents execute autonomously inside hardened sandboxes, while humans define business boundaries, ratify requirements, verify changes, and approve every release.",
      loopLabel: "Continuous loop · Monitor feeds insights back into Triage",
      legendHuman: "Human-in-the-Loop Gate",
      legendAgent: "Autonomous Agent inside Boundaries",
      humanTag: "Human-in-the-Loop",
      agentTag: "Isolated Agent",
      prevLabel: "Previous stage",
      nextLabel: "Next stage",
      steps: [
        {
          name: "Triage",
          kind: "human",
          humanAction: "Define business goal & boundaries",
          owner: "Business & Product",
          summary:
            "Humans set priorities, compliance scope, and explicit out-of-scope boundaries in shared Epics and Tickets — without triggering unintended AI calls.",
          gate: "Human · Goal & Scope",
        },
        {
          name: "Spec",
          kind: "human",
          humanAction: "Review & ratify requirements",
          owner: "Human × AI",
          summary:
            "Optional AI interviews surface edge cases grounded in your verified Wiki. Humans review and ratify the exact specification revision before build starts.",
          gate: "Human · Spec Sign-Off",
        },
        {
          name: "Implement",
          kind: "agent",
          owner: "gVisor Sandbox",
          summary:
            "Autonomous coding agents and developers implement inside isolated, non-root Kubernetes Workspaces with browser IDE, live previews, and MEMORY Suspend.",
          gate: "Isolated Sandbox",
        },
        {
          name: "Verify",
          kind: "human",
          humanAction: "Inspect change & QA evidence",
          owner: "Human × Independent QA",
          summary:
            "Automated suites and chaptered App QA recordings bind cryptographically to the exact commit SHA so humans inspect real evidence, never stale logs.",
          gate: "Human · Change Review",
        },
        {
          name: "Ship",
          kind: "human",
          humanAction: "Approve release or delegation",
          owner: "Human / Policy Gate",
          summary:
            "Humans approve every promotion to Staging by default, or Project Managers grant explicit policy-bound delegation for eligible low-risk scopes.",
          gate: "Human · Release Approval",
        },
        {
          name: "Monitor",
          kind: "agent",
          owner: "Observability & Learning",
          summary:
            "Delivered changes update the citation-checked Project Wiki, propose reusable compliance Skills, and feed operational signals back into Triage.",
          gate: "Wiki & Skill Loop",
        },
      ],
    },
    bento: {
      headingMuted: "Built for real teams,",
      headingStrong: "engineered for regulated enterprise governance.",
      cards: {
        multiHuman: {
          title: "Business, engineering, and AI in one auditable workflow.",
          body: "Product Contributors author and version requirements, Developers collaborate with agents inside isolated Workspaces, and Project Managers enforce pinned policies and delegation rules — with full revision provenance.",
          callouts: [
            "Manual-first specifications — zero unintended model calls",
            "Shared Tickets, Epics, self-updating Wiki & unified Inbox",
            "Separation of duties aligned with enterprise audit controls",
          ],
        },
        context: {
          title: "Grounded in your Wiki — with offline cluster dictation.",
          body: "Ground every specification and agent turn in real Tickets, citation-checked Wiki pages, and manager-pinned Skills. Dictate directly via built-in cluster Speech-to-Text (kabiro-voice) — zero third-party audio APIs.",
          chips: ["TCK-64A8ED", "Wiki: Egress Policy", "Skill: dora-controls"],
          typedPrompt: "Add audit log assertions for OAuth PKCE rejections and update the Wiki",
          voiceLabel: "kabiro-voice · In-cluster offline STT",
          specSnippetTitle: "Wiki · Network & Egress Boundaries (Rev 12)",
          specSnippetMeta: "6 source files verified · Human edits preserved",
        },
        parallel: {
          title: "Run dozens of isolated changes in parallel.",
          body: "Every Ticket executes inside its own retained Substrate Actor with strict network isolation. Teams track real SDLC states across all Workspaces without cross-project data leakage.",
          footerLabel: "+ New isolated Workspace",
          items: [
            { ref: "TCK-64A8ED", name: "OAuth 2.1 PKCE MCP", status: "Independent review", tone: "amber" },
            { ref: "TCK-64A912", name: "Audit trail export", status: "Implementation", tone: "teal" },
            { ref: "TCK-64A7C0", name: "Helm NetworkPolicy", status: "Verified", tone: "green" },
            { ref: "TCK-64A931", name: "Wiki egress guide", status: "Requirements", tone: "teal" },
            { ref: "TCK-64A61B", name: "OpenBao key rotation", status: "Implementation paused", tone: "muted" },
            { ref: "TCK-64A504", name: "5-part backup check", status: "Delivered", tone: "green" },
          ],
        },
        durable: {
          title: "Multiplayer Yjs IDE & durable MEMORY Suspend.",
          body: "Inspect live code and App Previews together in the browser Theia IDE over Yjs, or suspend idle compute with native Substrate MEMORY snapshots (clean ROOTFS fallback) — zero source transfer, zero inference on file read.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Following agent · L. Klein & M. Weber editing via Yjs",
          snapshotBadge: "MEMORY snapshot · 0s source copy",
          statusFooter: "Non-root read-only rootfs · File access wakes compute, never inference",
        },
        gates: {
          title: "Explicit Delivery Gates & policy-bound Delegation.",
          body: "Agents verify exact commits and record App QA walkthroughs inside gVisor — then pause. Humans approve every promotion by default, or Project Managers enable explicit delegation for eligible low-risk scopes.",
          primaryTitle: "Confirm delivery to Staging",
          primarySub: "TCK-64A8ED · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 checks passed · QA video 00:42",
          reject: "Reject",
          changes: "Request changes",
          approve: "Approve delivery",
          approvedNote: "Promoted to Staging · Commit provenance recorded",
          secondaryTitle: "Delegation policy evaluation",
          secondarySub: "Low-risk documentation change eligible under Manager Policy #4",
          tertiaryTitle: "Learning proposal awaiting review",
          tertiarySub: "Reusable compliance Skill drafted from delivered change TCK-64A504",
        },
        verifyMcp: {
          title: "Independent App QA video & OAuth 2.1 PKCE MCP.",
          body: "Review chaptered browser QA recordings and passed checks tied to the exact commit before promoting to Staging — or connect local agents (OpenCode, Claude Code, Codex) to remote Substrate compute without credential sync.",
          mcpEyebrow: "ENTERPRISE REMOTE MCP",
          mcpPoints: [
            "User OAuth 2.1 with PKCE at /api/mcp — zero static token sharing",
            "Never imports personal browser sessions or local API credentials",
            "Inherits exact Project role permissions and restricted TLS egress",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Complete Factory Architecture",
      title: "Every capability required to govern agentic software delivery.",
      subtitle:
        "Kabiro replaces fragmented scripts and unmonitored agent wrappers with one cohesive, self-hosted Kubernetes platform.",
      items: [
        {
          tag: "01 · Specification",
          title: "Requirements, Epics & Revision Lock",
          body: "Manual-first authoring with revision diffs, explicit out-of-scope boundaries, optional AI Interviews, and pinned Implement sign-off.",
        },
        {
          tag: "02 · Knowledge",
          title: "Citation-Checked Project Wiki",
          body: "Multi-agent planner, investigator, writer, and citation verifier keep architecture documentation synchronized while preserving human edits.",
        },
        {
          tag: "03 · Workspaces",
          title: "Browser Theia IDE & Yjs Collaboration",
          body: "Zero-setup browser IDE with live App Previews, integrated Run/Git/Terminal panels, and real-time multiplayer Yjs sessions.",
        },
        {
          tag: "04 · Compute",
          title: "Durable MEMORY Suspend & Resume",
          body: "Workspaces retain canonical files and native Actors across Pause/Resume. File access wakes compute without starting inference.",
        },
        {
          tag: "05 · Governance",
          title: "Delegation, Scoped Skills & MCP",
          body: "Strict separation between personal and manager-pinned Project/System Skills. Govern external MCP servers and Delivery delegation policies.",
        },
        {
          tag: "06 · Assurance",
          title: "Exact-Commit Checks & App QA Video",
          body: "Independent verification runs automated suites and records chaptered browser QA walkthroughs cryptographically bound to one commit.",
        },
        {
          tag: "07 · Voice",
          title: "In-Cluster Offline Voice Dictation",
          body: "Built-in streaming Speech-to-Text (kabiro-voice) executes strictly inside your own cluster — zero audio leaves your network perimeter.",
        },
        {
          tag: "08 · Operations",
          title: "OpenBao, Releases, Backups & Inbox",
          body: "OpenBao-encrypted Environments, Argo/Helm release hooks, verified 5-component backups, Learning proposals, and unified Inbox.",
        },
      ],
    },
    governance: {
      eyebrow: "Enterprise Architecture & Governance",
      title: "Segregation of duties and fail-closed isolation by design.",
      subtitle:
        "Built to meet the operational discipline of banking, insurance, mobility, and critical infrastructure — while staying effortless for small teams to adopt.",
      rolesTitle: "Four-role Enterprise Authority Model",
      roles: [
        {
          role: "Contributor",
          scope: "Business & Risk",
          can: [
            "Author & version Tickets, Epics and Requirements",
            "Run optional AI Interviews & Wiki research",
            "Review App QA recordings and sign off in Inbox",
          ],
          boundary: "No direct source writes, workspace shells, or coding execution.",
        },
        {
          role: "Developer",
          scope: "Engineering & Workspaces",
          can: [
            "Operate isolated Workspaces, Theia IDE & live Previews",
            "Steer Coding agents and attach local agents via PKCE MCP",
            "Verify exact commits and collaborate in real time via Yjs",
          ],
          boundary: "Scoped to assigned Projects; cannot alter org policies or system secrets.",
        },
        {
          role: "Project Manager",
          scope: "Governance & Delegation",
          can: [
            "Admit repositories & .kabiro/actor-template.json contracts",
            "Pin approved Skills, Models, MCP servers & Environments",
            "Govern access and explicit Delivery delegation boundaries",
          ],
          boundary: "Distinct from Developer rights; background jobs never inherit personal keys.",
        },
        {
          role: "Administrator",
          scope: "Platform & Compliance",
          can: [
            "Configure SSO / OIDC / SCIM & installation-wide guardrails",
            "Operate Kubernetes, Substrate pools, TLS & OpenBao",
            "Audit 5-component backups, image digests and supply-chain pins",
          ],
          boundary: "Complete infrastructure sovereignty with zero external telemetry.",
        },
      ],
      topologyTitle: "Defense-in-Depth Runtime Architecture",
      topologyLayers: [
        {
          step: "Layer 01",
          name: "Factory UI & Local MCP Clients",
          components: "Liquid Glass Factory (Solid 2) · Offline Voice · OAuth 2.1 PKCE /api/mcp",
          guarantee: "Managed HTTPS TLS, strict origin isolation, zero cookie leakage to App Previews.",
        },
        {
          step: "Layer 02",
          name: "Kabiro Control Plane",
          components: "PostgreSQL + Zero Realtime Sync · Forgejo Git · OpenBao Secrets · Garage S3",
          guarantee: "Non-root read-only containers, persisted intent before external creates, 5-part backups.",
        },
        {
          step: "Layer 03",
          name: "Isolated Execution Plane",
          components: "Pinned Official Substrate v1.0 · gVisor Sandboxes · Direct Native ActorTemplates",
          guarantee: "No nested Docker, no host sockets, default-deny NetworkPolicy, restricted TLS egress.",
        },
        {
          step: "Layer 04",
          name: "Verified Supply Chain & Delivery",
          components: "Exact-commit Verification · App QA Video · Cosign + SBOM + SLSA Multi-Arch",
          guarantee: "Human Delivery sign-off (or explicit Manager delegation policy) gates every promotion.",
        },
      ],
    },
    architecture: {
      eyebrow: "Sovereign Self-Hosting",
      title: "One signed Helm chart. Zero vendor lock-in.",
      subtitle:
        "Deploy Kabiro on your own on-premises or EU cloud Kubernetes cluster in minutes — or integrate your existing managed PostgreSQL, S3, and enterprise IdP.",
      quickstartLabel: "Install signed OCI Helm chart (Linux arm64 & amd64)",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      pillars: [
        {
          eyebrow: "01 · Supply Chain",
          title: "Cosign, SBOM & SLSA Provenance",
          body: "Every multi-arch container image and OCI Helm chart is keyless-signed with Cosign, SBOM-attested, and gated by Trivy CRITICAL scans.",
        },
        {
          eyebrow: "02 · Multi-Space Freedom",
          title: "Independent of any single host",
          body: "Primary development on GitHub with automated EU Codeberg mirror, OCI distribution on GHCR, Artifact Hub metadata, and zero telemetry.",
        },
        {
          eyebrow: "03 · Backup & Recovery",
          title: "Verified 5-component backups",
          body: "Scheduled CronJob snapshots PostgreSQL, Forgejo SQLite, Garage S3, OpenBao Raft, and state — with integrity verification before completion.",
        },
        {
          eyebrow: "04 · Open Standards",
          title: "Auditable down to every line",
          body: "Bring your own LLM endpoints, connect OpenCode/Claude/Codex over MCP, and inspect 100% Apache-2.0 source code with your security team.",
        },
      ],
      aeaBridge: {
        eyebrow: "Enterprise Architecture & Advisory",
        title: "Pairing the Factory with board-level Enterprise Architecture",
        body: "Kabiro is built alongside Agentic Enterprise Architecture — uniting open-source Software Factory engineering with regulatory AI governance, operating models, and independent research.",
        cta: "Visit Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/en/",
      },
      origin: {
        eyebrow: "Etymology · Kabeirô & the Kabeiroi",
        title: "Why “Kabiro”?",
        body: "Named after Kabeirô — sea nymph and consort of Hephaestus, god of the forge — and their children, the Kabeiroi of Greek antiquity: divine master smiths and protectors of seafarers. Kabiro unites both archetypes for modern engineering: disciplined craft inside isolated build environments, and safe navigation through clear governance and human approval gates.",
      },
    },
    finale: {
      headline: "Own your software factory.",
      subtitle:
        "Audit the Apache-2.0 source, deploy the signed Helm chart in your own cluster, and retain full authority over every requirement, workspace, and release.",
      primaryCta: "Explore on GitHub",
      secondaryCta: "Enterprise Advisory (AEA)",
      artCredit: "Canaletto, Entrance to the Grand Canal, Venice (c. 1730) · Public Domain",
    },
    footer: {
      tagline: "The Sovereign Software Factory for Regulated Enterprises.",
      subtagline: "Self-hosted on Kubernetes. Apache-2.0. Zero telemetry.",
      cta: "Get started on GitHub",
      copyright: "© 2026 Kabiro Contributors · Apache-2.0 License",
      columns: [
        {
          heading: "Factory",
          links: [
            { label: "Kabiro Factory", href: "#overview" },
            { label: "Development Lifecycle", href: "#lifecycle" },
            { label: "Enterprise Governance", href: "#governance" },
            { label: "Sovereign Self-Hosting", href: "#architecture" },
          ],
        },
        {
          heading: "Distribution",
          links: [
            { label: "GitHub Repository", href: "https://github.com/kabiro-org/kabiro", external: true },
            { label: "Codeberg Mirror (EU)", href: "https://codeberg.org/kabiro/kabiro", external: true },
            { label: "OCI Images & Chart", href: "https://github.com/orgs/kabiro-org/packages", external: true },
            { label: "Releases & Changelog", href: "https://github.com/kabiro-org/kabiro/releases", external: true },
          ],
        },
        {
          heading: "Governance",
          links: [
            { label: "Contributing (DCO)", href: "https://github.com/kabiro-org/kabiro/blob/main/CONTRIBUTING.md", external: true },
            { label: "Security Policy", href: "https://github.com/kabiro-org/kabiro/blob/main/SECURITY.md", external: true },
            { label: "Project Governance", href: "https://github.com/kabiro-org/kabiro/blob/main/GOVERNANCE.md", external: true },
            { label: "Discussions", href: "https://github.com/kabiro-org/kabiro/discussions", external: true },
          ],
        },
        {
          heading: "Ecosystem & Legal",
          links: [
            { label: "Agentic Enterprise Architecture", href: "https://agentic-enterprise-architecture.com/en/", external: true },
            { label: "Imprint", href: "/imprint/" },
            { label: "Privacy Policy", href: "/privacy/" },
            { label: "hello@kabiro.org", href: "mailto:hello@kabiro.org" },
          ],
        },
      ],
    },
  },
  de: {
    meta: {
      title: "Kabiro — Souveräne Open-Source Software Factory auf Kubernetes",
      description:
        "Self-hosted, anforderungsgetriebene Software Factory für regulierte Unternehmen. KI-Coding-Agenten sicher in isolierten Kubernetes-Workspaces steuern. Apache-2.0.",
    },
    nav: {
      factory: "Factory",
      lifecycle: "Lifecycle",
      capabilities: "Module",
      governance: "Governance",
      selfHosting: "Self-Hosting",
      github: "GitHub",
      switchLabel: "EN",
      switchHref: "/",
    },
    hero: {
      headline: "Die souveräne Software Factory für regulierte Unternehmen.",
      subtitle:
        "Eine selbstgehostete Plattform, auf der Fachbereich, Compliance, Engineering und KI-Coding-Agenten Software von der freigegebenen Spezifikation bis zum geprüften Release liefern — auf Ihrem Kubernetes-Cluster.",
      primaryCta: "Auf GitHub ansehen",
      secondaryCta: "Mit Helm deployen",
      foundationLabel: "Compliance, Supply Chain & Souveränität",
      foundationItems: [
        "Apache-2.0",
        "100 % Self-Hosted",
        "gVisor + Substrate",
        "Cosign & SBOM",
        "Null Telemetrie",
      ],
      runtimeLabel: "Enterprise-SDLC-Fundament",
      runtimeItems: [
        "Vier-Augen-Governance",
        "Kontrollierte Delegation",
        "OpenBao + Forgejo",
        "Browser-Theia-IDE + Yjs",
        "OAuth 2.1 PKCE MCP",
        "Offline Cluster-Voice",
      ],
      scrollHint: "Scrollen, um die Kabiro Factory zu öffnen",
      projectTitle: "Core Banking API",
      stages: [
        {
          id: "requirements",
          step: "01",
          label: "Anforderungen & Spec-Gate",
          badge: "Human-in-the-Loop",
          title: "Fachbereich, Compliance & Engineering bestätigen Anforderungen vor der ersten Zeile Code",
          caption:
            "Manuell als Standard — Lesen und Speichern starten niemals Inferenz. Die Bestätigung fixiert exakt die geprüfte Revision.",
        },
        {
          id: "workspace",
          step: "02",
          label: "Isolierter Workspace & IDE",
          badge: "gVisor + Substrate",
          title: "Entwickler und Coding-Agenten arbeiten in gehärteten Non-Root-Kubernetes-Workspaces",
          caption:
            "Native Projekt-Container via .kabiro/actor-template.json, Browser-Theia-IDE, Live-Previews, Yjs-Kollaboration und dauerhaftes MEMORY Suspend / Resume.",
        },
        {
          id: "delivery",
          step: "03",
          label: "Commit-genaue QA & Delivery",
          badge: "Governance & Delegation",
          title: "Commit-gebundene Checks & kapitelbasierte App-QA-Videos sichern jede Staging-Freigabe",
          caption:
            "Unabhängige Verifikation und Browser-QA-Nachweise binden kryptografisch an exakt den Commit-SHA vor menschlicher Freigabe oder regelbasierter Delegation.",
        },
      ],
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "Ein Entwickler. Eine lokale IDE.",
        "Dieses Modell bricht, sobald autonome Agenten regulierte Unternehmen betreten.",
        "Teams und KI brauchen eine gesteuerte Software Factory.",
      ],
    },
    lifecycleStrip: {
      eyebrow: "Der KI-gestützte SDLC",
      title: "Ein geschlossener Zyklus — mit Human-in-the-Loop an jedem Gate.",
      subtitle:
        "Agenten arbeiten autonom in isolierten Sandboxes, während Menschen Geschäftsziele und Grenzen festlegen, Anforderungen prüfen, Änderungen abnehmen und Releases freigeben.",
      loopLabel: "Geschlossener Zyklus · Monitor speist Erkenntnisse zurück in Triage",
      legendHuman: "Human-in-the-Loop Gate",
      legendAgent: "Autonomer Agent in Grenzen",
      humanTag: "Human-in-the-Loop",
      agentTag: "Isolierter Agent",
      prevLabel: "Vorherige Phase",
      nextLabel: "Nächste Phase",
      steps: [
        {
          name: "Triage",
          kind: "human",
          humanAction: "Geschäftsziel & Grenzen festlegen",
          owner: "Fachbereich & Produkt",
          summary:
            "Menschen legen Prioritäten, Compliance-Rahmen und klare Out-of-Scope-Grenzen in gemeinsamen Epics und Tickets fest — ohne ungewollte KI-Aufrufe.",
          gate: "Mensch · Ziel & Grenzen",
        },
        {
          name: "Spec",
          kind: "human",
          humanAction: "Anforderungen prüfen",
          owner: "Mensch × KI",
          summary:
            "Optionale KI-Interviews klären Randfälle auf Basis Ihres verifizierten Wikis. Menschen prüfen und fixieren exakt die freigegebene Spezifikation vor dem Bau.",
          gate: "Mensch · Spec-Freigabe",
        },
        {
          name: "Implement",
          kind: "agent",
          owner: "gVisor-Sandbox",
          summary:
            "Autonome Coding-Agenten und Entwickler implementieren in gehärteten Non-Root-Kubernetes-Workspaces mit Browser-IDE, Live-Previews und MEMORY Suspend.",
          gate: "Isolierte Sandbox",
        },
        {
          name: "Verify",
          kind: "human",
          humanAction: "Änderung prüfen",
          owner: "Mensch × Unabhängige QA",
          summary:
            "Automatisierte Checks und kapitelbasierte App-QA-Aufnahmen binden kryptografisch an exakt den Commit-SHA — Menschen prüfen echte Nachweise statt veralteter Logs.",
          gate: "Mensch · Änderungsprüfung",
        },
        {
          name: "Ship",
          kind: "human",
          humanAction: "Ergebnis freigeben",
          owner: "Mensch / Policy-Gate",
          summary:
            "Standardmäßig geben Menschen jede Staging-Übergabe frei; optional erlauben Project Managers explizite, regelbasierte Delegation für Low-Risk-Änderungen.",
          gate: "Mensch · Release-Freigabe",
        },
        {
          name: "Monitor",
          kind: "agent",
          owner: "Observability & Lernen",
          summary:
            "Ausgelieferte Änderungen aktualisieren das zitatgeprüfte Projekt-Wiki, schlagen wiederverwendbare Skills vor und liefern Signale zurück in Triage.",
          gate: "Wiki- & Skill-Loop",
        },
      ],
    },
    bento: {
      headingMuted: "Gemacht für echte Teams,",
      headingStrong: "architektonisch gebaut für regulierte Unternehmen.",
      cards: {
        multiHuman: {
          title: "Fachbereich, Engineering und KI in einem auditierbaren Ablauf.",
          body: "Contributors schärfen und versionieren Anforderungen, Developers arbeiten mit Agenten in isolierten Workspaces, und Project Managers steuern gepinnte Richtlinien und Delegationsgrenzen — lückenlos nachvollziehbar.",
          callouts: [
            "Manuelle Spezifikationen als Standard — null ungewollte Modellaufrufe",
            "Gemeinsame Tickets, Epics, selbstaktualisierendes Wiki & zentrale Inbox",
            "Funktionstrennung passend zu Enterprise-Kontroll- und Auditprozessen",
          ],
        },
        context: {
          title: "Verankert im eigenen Wiki — mit Offline-Cluster-Diktat.",
          body: "Verknüpfen Sie Tickets, zitatgeprüfte Wiki-Seiten und vom Management gepinnte Skills in einem Kontext. Diktieren Sie direkt über cluster-lokales Speech-to-Text (kabiro-voice) — null externe Audio-Clouds.",
          chips: ["TCK-64A8ED", "Wiki: Egress-Policy", "Skill: dora-controls"],
          typedPrompt: "Audit-Log-Assertions für OAuth-PKCE-Ablehnungen ergänzen und Wiki aktualisieren",
          voiceLabel: "kabiro-voice · Cluster-lokales Offline-STT",
          specSnippetTitle: "Wiki · Netzwerk- & Egress-Grenzen (Rev 12)",
          specSnippetMeta: "6 Quelldateien verifiziert · Menschliche Edits erhalten",
        },
        parallel: {
          title: "Dutzende isolierte Änderungen parallel betreiben.",
          body: "Jedes Ticket läuft in seinem eigenen Substrate-Actor mit strikter Netzwerktrennung. Teams verfolgen reale SDLC-Zustände über alle Workspaces hinweg — ohne Datenvermischung zwischen Projekten.",
          footerLabel: "+ Neuer isolierter Workspace",
          items: [
            { ref: "TCK-64A8ED", name: "OAuth 2.1 PKCE MCP", status: "Independent review", tone: "amber" },
            { ref: "TCK-64A912", name: "Audit-Trail-Export", status: "Implementation", tone: "teal" },
            { ref: "TCK-64A7C0", name: "Helm NetworkPolicy", status: "Verified", tone: "green" },
            { ref: "TCK-64A931", name: "Wiki Egress-Leitfaden", status: "Requirements", tone: "teal" },
            { ref: "TCK-64A61B", name: "OpenBao Key-Rotation", status: "Implementation paused", tone: "muted" },
            { ref: "TCK-64A504", name: "5-Teile Backup-Check", status: "Delivered", tone: "green" },
          ],
        },
        durable: {
          title: "Multiplayer-Yjs-IDE & dauerhaftes MEMORY Suspend.",
          body: "Prüfen Sie Code und App-Previews gemeinsam im Browser per Theia IDE & Yjs — oder pausieren Sie inaktiven Compute per nativem Substrate-MEMORY-Snapshot (mit ROOTFS-Fallback) ohne Quellcode-Kopie und ohne Inferenz beim Lesen.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Following agent · L. Klein & M. Weber bearbeiten per Yjs",
          snapshotBadge: "MEMORY-Snapshot · 0s Quellcode-Kopie",
          statusFooter: "Non-Root Read-Only Rootfs · Dateizugriff weckt Compute, niemals Inferenz",
        },
        gates: {
          title: "Explizite Delivery-Gates & regelbasierte Delegation.",
          body: "Agenten verifizieren exakte Commits und zeichnen App-QA-Walkthroughs in gVisor auf — dann stoppen sie. Standardmäßig geben Menschen jede Übergabe frei; optional definieren Project Managers klare Delegationsregeln.",
          primaryTitle: "Übergabe an Staging bestätigen",
          primarySub: "TCK-64A8ED · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 Checks bestanden · QA-Video 00:42",
          reject: "Ablehnen",
          changes: "Änderungen anfordern",
          approve: "Delivery freigeben",
          approvedNote: "An Staging übergeben · Commit-Nachweis protokolliert",
          secondaryTitle: "Delegations-Policy greift",
          secondarySub: "Low-Risk-Doku-Änderung zulässig unter Manager-Policy #4",
          tertiaryTitle: "Learning-Vorschlag zur Prüfung",
          tertiarySub: "Wiederverwendbarer Compliance-Skill aus TCK-64A504 abgeleitet",
        },
        verifyMcp: {
          title: "Unabhängige App-QA-Videos & OAuth 2.1 PKCE MCP.",
          body: "Prüfen Sie kapitelbasierte Browser-QA-Videos und bestandene Tests exakt für denselben Commit vor Staging — oder verbinden Sie lokale Agenten (OpenCode, Claude Code, Codex) per OAuth PKCE ohne Credential-Sync.",
          mcpEyebrow: "ENTERPRISE REMOTE MCP",
          mcpPoints: [
            "Nutzer-OAuth-2.1 mit PKCE unter /api/mcp — keine statischen Shared-Tokens",
            "Importiert niemals lokale Browser-Sessions oder persönliche API-Keys",
            "Erbt exakt Projekt-Rollenrechte und eingeschränkte TLS-Egress-Regeln",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Vollständige Factory-Architektur",
      title: "Alle Bausteine für eine steuerbare agentische Softwareentwicklung.",
      subtitle:
        "Kabiro ersetzt unkontrollierte Skripte und isolierte Agenten-Wrapper durch eine durchgängige, selbstgehostete Kubernetes-Plattform.",
      items: [
        {
          tag: "01 · Spezifikation",
          title: "Anforderungen, Epics & Revisions-Lock",
          body: "Manuelles Schreiben als Standard mit Revisions-Diffs, klaren Out-of-Scope-Grenzen, optionalem KI-Interview und fixierter Implement-Freigabe.",
        },
        {
          tag: "02 · Wissen",
          title: "Zitatgeprüftes Projekt-Wiki",
          body: "Multi-Agenten-Planer, Investigator, Writer und Zitat-Prüfer halten Architektur-Doku aktuell, während menschliche Edits geschützt bleiben.",
        },
        {
          tag: "03 · Workspaces",
          title: "Browser-Theia-IDE & Yjs-Kollaboration",
          body: "Sofort startklare Browser-IDE mit Live-App-Previews, Run-/Git-/Terminal-Panels und Echtzeit-Yjs-Multiplayer-Sessions.",
        },
        {
          tag: "04 · Compute",
          title: "Dauerhaftes MEMORY Suspend & Resume",
          body: "Workspaces behalten kanonische Dateien und native Actors über Pause/Resume hinweg. Dateizugriff weckt Compute, niemals Inferenz.",
        },
        {
          tag: "05 · Governance",
          title: "Delegation, Scoped Skills & MCP",
          body: "Strikte Trennung zwischen persönlichen und vom Management gepinnten Projekt-/System-Skills sowie expliziten Delivery-Delegationsregeln.",
        },
        {
          tag: "06 · Prüfung",
          title: "Commit-genaue Checks & App-QA-Video",
          body: "Unabhängige Verifikation führt Testsuiten aus und zeichnet kapitelbasierte Browser-QA-Videos kryptografisch für exakt einen Commit auf.",
        },
        {
          tag: "07 · Sprache",
          title: "Cluster-lokale Offline-Spracheingabe",
          body: "Integriertes Streaming-Speech-to-Text (kabiro-voice) läuft strikt im eigenen Cluster — kein Audio verlässt Ihren Netzwerkperimeter.",
        },
        {
          tag: "08 · Betrieb",
          title: "OpenBao, Releases, Backups & Inbox",
          body: "OpenBao-verschlüsselte Environments, Argo/Helm-Release-Hooks, geprüfte 5-Komponenten-Backups, Learning-Vorschläge und zentrale Inbox.",
        },
      ],
    },
    governance: {
      eyebrow: "Enterprise Architecture & Governance",
      title: "Funktionstrennung und Fail-Closed-Isolation ab Werk.",
      subtitle:
        "Entwickelt für die betriebliche Strenge von Banken, Versicherungen, Mobilität und kritischer Infrastruktur — und gleichzeitig in Minuten startklar für kleine Teams.",
      rolesTitle: "Vier-Rollen-Autoritätsmodell für Unternehmen",
      roles: [
        {
          role: "Contributor",
          scope: "Fachbereich & Risiko",
          can: [
            "Tickets, Epics und Anforderungen definieren & versionieren",
            "Optionale KI-Interviews und Wiki-Recherchen starten",
            "App-QA-Videos prüfen und in der Inbox freigeben",
          ],
          boundary: "Kein direkter Schreibzugriff auf Quellcode, Workspaces oder Coding-Ausführung.",
        },
        {
          role: "Developer",
          scope: "Engineering & Workspaces",
          can: [
            "Isolierte Workspaces, Theia-IDE & Live-Previews bedienen",
            "Coding-Agenten steuern und lokale Agenten per PKCE-MCP verbinden",
            "Exakte Commits prüfen und in Echtzeit via Yjs zusammenarbeiten",
          ],
          boundary: "Auf zugewiesene Projekte begrenzt; ändert keine Org-Policies oder System-Secrets.",
        },
        {
          role: "Project Manager",
          scope: "Governance & Delegation",
          can: [
            "Repositories & .kabiro/actor-template.json Verträge zulassen",
            "Freigegebene Skills, Modelle, MCP-Server & Environments pinnen",
            "Zugriffe und explizite Delivery-Delegationsgrenzen definieren",
          ],
          boundary: "Getrennt vom Developer-Status; Hintergrundjobs erben nie persönliche Keys.",
        },
        {
          role: "Administrator",
          scope: "Plattform & Compliance",
          can: [
            "SSO / OIDC / SCIM und globale Leitplanken konfigurieren",
            "Kubernetes, Substrate-Worker-Pools, TLS & OpenBao betreiben",
            "5-Komponenten-Backups, Image-Digests und Supply-Chain-Pins prüfen",
          ],
          boundary: "Volle Infrastrukturhoheit ohne externe Telemetrie oder Hersteller-Lock-in.",
        },
      ],
      topologyTitle: "Defense-in-Depth Laufzeit-Architektur",
      topologyLayers: [
        {
          step: "Ebene 01",
          name: "Factory UI & Lokale MCP-Clients",
          components: "Liquid Glass Factory (Solid 2) · Offline Voice · OAuth 2.1 PKCE /api/mcp",
          guarantee: "Managed HTTPS TLS, strikte Origin-Trennung, kein Cookie-Leak in App-Previews.",
        },
        {
          step: "Ebene 02",
          name: "Kabiro Control Plane",
          components: "PostgreSQL + Zero Realtime Sync · Forgejo Git · OpenBao Secrets · Garage S3",
          guarantee: "Non-Root Read-Only-Container, Intent-Persistenz vor externen Creates, 5-Teile-Backups.",
        },
        {
          step: "Ebene 03",
          name: "Isolierte Execution Plane",
          components: "Gepinntes offizielles Substrate v1.0 · gVisor-Sandboxes · Native ActorTemplates",
          guarantee: "Kein verschachteltes Docker, keine Host-Sockets, Default-Deny NetworkPolicy, TLS-Egress-Grenze.",
        },
        {
          step: "Ebene 04",
          name: "Verifizierte Supply Chain & Delivery",
          components: "Commit-genaue Verifikation · App-QA-Video · Cosign + SBOM + SLSA Multi-Arch",
          guarantee: "Menschliche Delivery-Freigabe (oder explizite Delegations-Policy) sichert jede Promotion.",
        },
      ],
    },
    architecture: {
      eyebrow: "Souveränes Self-Hosting",
      title: "Ein signiertes Helm-Chart. Null Vendor-Lock-in.",
      subtitle:
        "Deployen Sie Kabiro in Minuten auf Ihrem eigenen On-Premises- oder EU-Cloud-Kubernetes-Cluster — oder binden Sie Managed PostgreSQL, S3 und Ihren Enterprise-IdP an.",
      quickstartLabel: "Signiertes OCI-Helm-Chart installieren (Linux arm64 & amd64)",
      copyLabel: "Kopieren",
      copiedLabel: "Kopiert",
      pillars: [
        {
          eyebrow: "01 · Supply Chain",
          title: "Cosign, SBOM & SLSA-Provenance",
          body: "Jedes Multi-Arch-Container-Image und OCI-Helm-Chart wird keyless mit Cosign signiert, mit SBOM attestiert und per Trivy-CRITICAL-Gate geprüft.",
        },
        {
          eyebrow: "02 · Multi-Space-Freiheit",
          title: "Unabhängig von einem einzelnen Anbieter",
          body: "Primäre Entwicklung auf GitHub plus automatischer EU-Codeberg-Mirror, OCI-Distribution auf GHCR, Artifact-Hub-Metadaten und null Telemetrie.",
        },
        {
          eyebrow: "03 · Backup & Restore",
          title: "Geprüfte 5-Komponenten-Backups",
          body: "Geplanter CronJob sichert PostgreSQL, Forgejo SQLite, Garage S3, OpenBao Raft und State — inklusive Integritätsprüfung vor Abschluss.",
        },
        {
          eyebrow: "04 · Offene Standards",
          title: "Zeile für Zeile prüfbar",
          body: "Eigene LLM-Endpunkte, OpenCode/Claude/Codex per MCP und 100 % Apache-2.0-Quellcode für interne Sicherheits- und Architektur-Audits.",
        },
      ],
      aeaBridge: {
        eyebrow: "Enterprise Architecture & Begleitung",
        title: "Factory und Enterprise Architecture auf Management-Ebene verbinden",
        body: "Kabiro entsteht parallel zu Agentic Enterprise Architecture — und verbindet konkrete Open-Source-Plattformtechnik mit regulatorischer KI-Governance, Betriebsmodellen und unabhängiger Forschung.",
        cta: "Zu Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/de/",
      },
      origin: {
        eyebrow: "Namensherkunft · Kabeirô & die Kabeiroi",
        title: "Warum „Kabiro“?",
        body: "Benannt nach Kabeirô — Meeresnymphe und Gefährtin des Hephaistos, des Gottes der Schmiedekunst — sowie den Kabeiroi der griechischen Antike: göttlichen Meisterschmieden und Beschützern der Seefahrer. Kabiro vereint beide Prinzipien für regulierte Softwareentwicklung: präzises Handwerk in isolierten Workspaces und sichere Navigation durch klare Governance und menschliche Freigabe-Gates.",
      },
    },
    finale: {
      headline: "Ihre Software Factory. In eigener Hand.",
      subtitle:
        "Prüfen Sie den Apache-2.0-Quellcode, deployen Sie das signierte Helm-Chart im eigenen Cluster und behalten Sie volle Hoheit über jede Anforderung, jeden Workspace und jedes Release.",
      primaryCta: "Auf GitHub ansehen",
      secondaryCta: "Enterprise-Begleitung (AEA)",
      artCredit: "Canaletto, Eingang zum Canal Grande, Venedig (um 1730) · Public Domain",
    },
    footer: {
      tagline: "Die souveräne Software Factory für regulierte Unternehmen.",
      subtagline: "Self-hosted auf Kubernetes. Apache-2.0. Null Telemetrie.",
      cta: "Auf GitHub starten",
      copyright: "© 2026 Kabiro Contributors · Apache-2.0-Lizenz",
      columns: [
        {
          heading: "Factory",
          links: [
            { label: "Kabiro Factory", href: "#overview" },
            { label: "Development Lifecycle", href: "#lifecycle" },
            { label: "Enterprise-Governance", href: "#governance" },
            { label: "Self-Hosting & Helm", href: "#architecture" },
          ],
        },
        {
          heading: "Distribution",
          links: [
            { label: "GitHub Repository", href: "https://github.com/kabiro-org/kabiro", external: true },
            { label: "Codeberg-Mirror (EU)", href: "https://codeberg.org/kabiro/kabiro", external: true },
            { label: "OCI-Images & Chart", href: "https://github.com/orgs/kabiro-org/packages", external: true },
            { label: "Releases & Changelog", href: "https://github.com/kabiro-org/kabiro/releases", external: true },
          ],
        },
        {
          heading: "Governance",
          links: [
            { label: "Mitwirken (DCO)", href: "https://github.com/kabiro-org/kabiro/blob/main/CONTRIBUTING.md", external: true },
            { label: "Sicherheitsrichtlinie", href: "https://github.com/kabiro-org/kabiro/blob/main/SECURITY.md", external: true },
            { label: "Projekt-Governance", href: "https://github.com/kabiro-org/kabiro/blob/main/GOVERNANCE.md", external: true },
            { label: "Discussions", href: "https://github.com/kabiro-org/kabiro/discussions", external: true },
          ],
        },
        {
          heading: "Ökosystem & Rechtliches",
          links: [
            { label: "Agentic Enterprise Architecture", href: "https://agentic-enterprise-architecture.com/de/", external: true },
            { label: "Impressum", href: "/de/impressum/" },
            { label: "Datenschutz", href: "/de/datenschutz/" },
            { label: "hello@kabiro.org", href: "mailto:hello@kabiro.org" },
          ],
        },
      ],
    },
  },
};

export const LEGAL_CONTENT: Record<Locale, { imprint: LegalPageContent; privacy: LegalPageContent }> = {
  en: {
    imprint: {
      title: "Imprint",
      description: "Provider information for kabiro.org.",
      eyebrow: "Legal Information",
      sections: [
        {
          title: "Provider information under section 5 DDG",
          paragraphs: [
            "Max Heichling · Kabiro Project",
            "Glaspalast 1 · 86152 Augsburg · Germany",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "General inquiries: hello@kabiro.org",
            "Security disclosures: security@kabiro.org",
          ],
        },
        {
          title: "VAT identification number",
          paragraphs: [
            "VAT identification number under section 27a of the German VAT Act: DE370116890",
          ],
        },
        {
          title: "Editorial responsibility",
          paragraphs: [
            "Responsible for journalistic and editorial content under section 18(2) of the German Interstate Media Treaty (MStV): Max Heichling, Glaspalast 1, 86152 Augsburg, Germany.",
          ],
        },
        {
          title: "Open-source license & public-domain artworks",
          paragraphs: [
            "The Kabiro software and this website are released under the Apache License, Version 2.0. Featured classical landscape and maritime paintings are in the public domain (Open Access collections of the National Gallery of Art, The Metropolitan Museum of Art, and the National Gallery London).",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      description: "Privacy information for kabiro.org — zero cookies, zero tracking.",
      eyebrow: "Privacy",
      updated: "Last updated: 1 December 2026",
      sections: [
        {
          title: "Controller",
          paragraphs: [
            "Max Heichling · Kabiro Project",
            "Glaspalast 1 · 86152 Augsburg · Germany",
            "Email: hello@kabiro.org",
          ],
        },
        {
          title: "Zero cookies and zero tracking",
          paragraphs: [
            "This website does not set tracking cookies, does not run third-party analytics scripts, does not load external font CDNs at runtime, and does not build user profiles. All fonts and media assets are served directly from this domain.",
          ],
        },
        {
          title: "Hosting and delivery (Cloudflare)",
          paragraphs: [
            "This website is delivered via Cloudflare. Cloudflare processes technically necessary connection data (IP address, requested URL, timestamp, browser and device headers) solely to deliver the website securely and reliably under Article 6(1)(f) GDPR.",
            "Cloudflare may process technical network traffic in the United States based on the EU-US Data Privacy Framework and Standard Contractual Clauses.",
          ],
          links: [
            { title: "Cloudflare Privacy Policy", url: "https://www.cloudflare.com/privacypolicy/" },
          ],
        },
        {
          title: "External links and email",
          paragraphs: [
            "External websites such as GitHub, Codeberg, Artifact Hub, or Agentic Enterprise Architecture are only contacted when you actively follow a link. If you contact us by email, we process your message solely to respond to your inquiry (Article 6(1)(b) / (f) GDPR).",
          ],
        },
        {
          title: "Your GDPR rights",
          paragraphs: [
            "You have the right to access, rectification, erasure, restriction of processing, data portability, and objection under the GDPR, as well as the right to lodge a complaint with a supervisory authority (in Bavaria: Bayerisches Landesamt für Datenschutzaufsicht).",
          ],
          links: [
            { title: "Bavarian State Office for Data Protection Supervision", url: "https://www.lda.bayern.de/" },
          ],
        },
      ],
    },
  },
  de: {
    imprint: {
      title: "Impressum",
      description: "Anbieterkennzeichnung von kabiro.org.",
      eyebrow: "Rechtliche Angaben",
      sections: [
        {
          title: "Angaben gemäß § 5 DDG",
          paragraphs: [
            "Max Heichling · Kabiro-Projekt",
            "Glaspalast 1 · 86152 Augsburg · Deutschland",
          ],
        },
        {
          title: "Kontakt",
          paragraphs: [
            "Allgemeine Anfragen: hello@kabiro.org",
            "Sicherheitsmeldungen: security@kabiro.org",
          ],
        },
        {
          title: "Umsatzsteuer-ID",
          paragraphs: [
            "Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE370116890",
          ],
        },
        {
          title: "Redaktionell verantwortlich",
          paragraphs: [
            "Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 18 Abs. 2 MStV: Max Heichling, Glaspalast 1, 86152 Augsburg, Deutschland.",
          ],
        },
        {
          title: "Open-Source-Lizenz & gemeinfreie Kunstwerke",
          paragraphs: [
            "Die Software Kabiro und diese Website stehen unter der Apache-Lizenz, Version 2.0. Die verwendeten historischen Gemälde sind gemeinfrei (Open-Access-Sammlungen der National Gallery of Art, des Metropolitan Museum of Art und der National Gallery London).",
          ],
        },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Datenschutzhinweise für kabiro.org — keine Cookies, kein Tracking.",
      eyebrow: "Datenschutz",
      updated: "Stand: 1. Dezember 2026",
      sections: [
        {
          title: "Verantwortlicher",
          paragraphs: [
            "Max Heichling · Kabiro-Projekt",
            "Glaspalast 1 · 86152 Augsburg · Deutschland",
            "E-Mail: hello@kabiro.org",
          ],
        },
        {
          title: "Keine Cookies und kein Tracking",
          paragraphs: [
            "Diese Website setzt keine Tracking-Cookies, bindet keine Analyse-Skripte von Drittanbietern ein, lädt zur Laufzeit keine externen Schriftarten-CDNs und erstellt keine Nutzungsprofile. Alle Schriften und Medien werden direkt über diese Domain ausgeliefert.",
          ],
        },
        {
          title: "Hosting und Bereitstellung (Cloudflare)",
          paragraphs: [
            "Diese Website wird über Cloudflare bereitgestellt. Dabei verarbeitet Cloudflare technisch erforderliche Verbindungsdaten (IP-Adresse, angeforderte URL, Zeitpunkt, Browser- und Geräteinformationen) ausschließlich für die sichere und stabile Auslieferung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.",
            "Cloudflare kann technische Verbindungsdaten auf Basis des EU-US Data Privacy Framework und von Standardvertragsklauseln auch in den USA verarbeiten.",
          ],
          links: [
            { title: "Datenschutzhinweise von Cloudflare", url: "https://www.cloudflare.com/privacypolicy/" },
          ],
        },
        {
          title: "Externe Links und E-Mail-Kontakt",
          paragraphs: [
            "Externe Websites (wie GitHub, Codeberg, Artifact Hub oder Agentic Enterprise Architecture) werden erst aufgerufen, wenn Sie aktiv einen Link öffnen. Bei einer Kontaktaufnahme per E-Mail verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).",
          ],
        },
        {
          title: "Ihre Rechte",
          paragraphs: [
            "Sie haben nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde (in Bayern: Bayerisches Landesamt für Datenschutzaufsicht).",
          ],
          links: [
            { title: "Bayerisches Landesamt für Datenschutzaufsicht", url: "https://www.lda.bayern.de/" },
          ],
        },
      ],
    },
  },
};

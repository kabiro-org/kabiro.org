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

export interface LandingContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    platform: string;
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
    dockTabs: {
      id: "live" | "spec" | "ide" | "review";
      label: string;
      badge: string;
      title: string;
      caption: string;
      src?: string;
      alt?: string;
    }[];
    liveDesktop: {
      projectTitle: string;
      workspaceBadge: string;
      ticketsTitle: string;
      tickets: { id: string; title: string; stage: string; active?: boolean }[];
      specEyebrow: string;
      specTitle: string;
      specCriteria: string[];
      specApproved: string;
      agentLabel: string;
      agentPrompt: string;
      agentStatus: string;
      agentStep: string;
      composerPlaceholder: string;
    };
    artCreditDefault: string;
  };
  manifesto: {
    lines: [string, string, string];
  };
  bento: {
    headingMuted: string;
    headingStrong: string;
    cards: {
      everything: {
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
        items: { name: string; status: string; tone: "green" | "teal" | "amber" | "muted" }[];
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
        mcpHeadline: string;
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
      title: "Kabiro — The Sovereign Open Software Factory",
      description:
        "Self-hosted, requirements-first software development with autonomous coding agents inside isolated Kubernetes Workspaces. Enterprise governance, gVisor isolation, Apache-2.0, zero telemetry.",
    },
    nav: {
      platform: "Platform",
      capabilities: "Capabilities",
      governance: "Governance",
      selfHosting: "Self-Hosting",
      github: "GitHub",
      switchLabel: "DE",
      switchHref: "/de/",
    },
    hero: {
      headline: "The Sovereign Open Software Factory.",
      subtitle:
        "A self-hosted software factory on Kubernetes that you share with autonomous coding agents. Define specs, isolate execution in gVisor sandboxes, and approve every release.",
      primaryCta: "Explore on GitHub",
      secondaryCta: "Deploy with Helm",
      foundationLabel: "Open standards & supply chain",
      foundationItems: [
        "Apache-2.0",
        "Kubernetes 1.33+",
        "gVisor + Substrate",
        "Cosign & SBOM",
        "Zero Telemetry",
      ],
      runtimeLabel: "Built-in sovereign stack",
      runtimeItems: [
        "Solid 2 + Zero Sync",
        "Forgejo Git",
        "OpenBao Secrets",
        "Browser Theia IDE",
        "MCP + OAuth PKCE",
        "Offline Voice STT",
      ],
      dockTabs: [
        {
          id: "live",
          label: "Live Desktop",
          badge: "Interactive SDLC Desktop",
          title: "One governed Liquid Glass desktop for tickets, agents, IDE & delivery",
          caption:
            "Switch tabs to inspect real screenshots captured directly from Kabiro running on Kubernetes.",
        },
        {
          id: "spec",
          label: "01 · Requirements",
          badge: "Real Kabiro UI · Spec Gate",
          title: "Manual-first specifications with optional AI Interview",
          caption:
            "Reading or saving never starts inference. Clicking Implement pins and approves the exact saved revision.",
          src: "/screens/spec.jpg",
          alt: "Real Kabiro requirements and specification approval interface",
        },
        {
          id: "ide",
          label: "02 · Workspace & IDE",
          badge: "Real Kabiro UI · Theia IDE",
          title: "Browser Theia IDE & live preview inside isolated gVisor Actors",
          caption:
            "Direct native Project containers via .kabiro/actor-template.json, real-time Yjs collaboration, and durable Suspend / Resume.",
          src: "/screens/ide.jpg",
          alt: "Real Kabiro isolated Kubernetes Workspace with browser Theia IDE and live preview",
        },
        {
          id: "review",
          label: "03 · Verify & QA",
          badge: "Real Kabiro UI · Delivery Gate",
          title: "Exact-commit verification checks & App QA video before human Delivery",
          caption:
            "Automated checks and independent QA recordings bind to the exact commit SHA before explicit approval promotes to Staging.",
          src: "/screens/review.jpg",
          alt: "Real Kabiro verification checks and App QA recording awaiting human delivery approval",
        },
      ],
      liveDesktop: {
        projectTitle: "Mobility Core Platform",
        workspaceBadge: "gVisor · MEMORY Resume",
        ticketsTitle: "Active Changes",
        tickets: [
          { id: "#142", title: "OAuth PKCE remote MCP", stage: "Review ready", active: true },
          { id: "#145", title: "Zero sync reconnect", stage: "Coding · 2m" },
          { id: "#148", title: "Helm NetworkPolicy", stage: "Verified · 4/4" },
          { id: "#151", title: "Wiki architecture diff", stage: "Spec draft" },
        ],
        specEyebrow: "APPROVED SPECIFICATION · REV 3",
        specTitle: "Remote MCP authentication over OAuth 2.1 PKCE",
        specCriteria: [
          "Authenticate local agents without importing browser cookies or personal API keys",
          "Enforce exact project role boundaries across kabiro:read and kabiro:work scopes",
          "Bind every workspace action to an auditable user-owned Actor session",
        ],
        specApproved: "Pinned revision · Approved by M. Heichling",
        agentLabel: "Coding Agent · Isolated Actor",
        agentPrompt: "Implement PKCE verifier check and run exact-commit integration suite.",
        agentStatus: "4/4 checks passed · Commit 9f4c2a1",
        agentStep: "App QA video recorded (00:42) · Waiting for human Delivery approval",
        composerPlaceholder: "Ask Kabiro or dictate offline…",
      },
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "One developer. One local IDE.",
        "That was software engineering for 30 years.",
        "Now coding agents arrived — without governance.",
      ],
    },
    bento: {
      headingMuted: "So we built",
      headingStrong: "a software factory you control.",
      cards: {
        everything: {
          title: "Everything in the SDLC, governed in one place.",
          body: "Requirements, optional AI Interviews, technical design, isolated coding Workspaces, self-updating Wiki, exact-commit verification, and human Delivery — unified in one self-hosted desktop.",
          callouts: [
            "Manual editing by default — zero silent inference",
            "Implement pins exact approved revision",
            "Every check binds to exact commit SHA",
          ],
        },
        context: {
          title: "Context-aware Specs, Wiki & Offline Voice.",
          body: "Reference tickets, Wiki pages, and manager-pinned Skills right in the composer — or speak directly using Kabiro's built-in cluster Speech-to-Text (`kabiro-voice`) with zero cloud audio.",
          chips: ["#142 OAuth PKCE", "Wiki: Security Model", "Skill: helm-hardening"],
          typedPrompt: "Draft acceptance criteria for egress pinning and update the Wiki",
          voiceLabel: "kabiro-voice · Offline cluster STT active",
          specSnippetTitle: "Wiki · Security Boundaries (Rev 12)",
          specSnippetMeta: "Cited 6 source files · Human edit preserved",
        },
        parallel: {
          title: "Dozens of Workspaces in parallel.",
          body: "Run isolated coding, verification, and preview Actors side by side. Each Workspace retains its native Actor and canonical files across Pause and Resume.",
          footerLabel: "+ New isolated Workspace",
          items: [
            { name: "OAuth PKCE remote MCP", status: "Review ready", tone: "amber" },
            { name: "Zero sync reconnect", status: "Coding · gVisor", tone: "teal" },
            { name: "Helm NetworkPolicy", status: "Verified · 4/4", tone: "green" },
            { name: "Wiki revision citations", status: "Spec approved", tone: "teal" },
            { name: "App QA recording", status: "QA ready", tone: "amber" },
            { name: "OpenBao rotation", status: "Suspended (MEM)", tone: "muted" },
            { name: "Backup restore check", status: "Delivered", tone: "green" },
          ],
        },
        durable: {
          title: "It suspends durably — and wakes without inference.",
          body: "Pause compute with native Substrate MEMORY snapshots (clean ROOTFS fallback) without copying canonical source. Inspecting files or opening the browser Theia IDE wakes compute, never inference.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Update(packages/auth/src/oidc-mcp.ts) · Yjs 2 devs live",
          snapshotBadge: "MEMORY snapshot · 0s source transfer",
          statusFooter: "Theia IDE + Live Preview · Non-root read-only rootfs",
        },
        gates: {
          title: "Agents stop at explicit human Governance Gates.",
          body: "Give agents responsibilities inside strict sandbox bounds. They verify their commit, record an App QA walkthrough, and come back when they need your call.",
          primaryTitle: "Delivery approval required",
          primarySub: "Ticket #142 · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 checks passed · QA video 00:42",
          reject: "Reject",
          changes: "Request changes",
          approve: "Approve delivery",
          approvedNote: "Promoted to Staging · Exact-commit audit trail stored",
          secondaryTitle: "AI Interview asks a question",
          secondarySub: "Ticket #148 · Should staging promotion require manager sign-off?",
          tertiaryTitle: "Learning proposal captured",
          tertiarySub: "Reusable Skill drafted from verified delivery #139",
        },
        verifyMcp: {
          title: "Exact-commit QA recordings & Remote MCP.",
          body: "Inspect passed checks and real browser QA video recordings before promoting to Staging — or attach your own local agent (OpenCode, Claude Code, Codex) to Kabiro's remote compute over OAuth PKCE.",
          mcpEyebrow: "LOCAL AGENT · REMOTE COMPUTE",
          mcpHeadline: "No custom IDE plugin. No credential sync.",
          mcpPoints: [
            "User OAuth 2.1 with PKCE at /api/mcp",
            "Never imports local browser sessions or personal API keys",
            "Inherits exact Project role boundaries and sandbox egress rules",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Complete Platform Modules",
      title: "Every building block of an enterprise Software Factory.",
      subtitle:
        "Kabiro is not a thin chat wrapper. It ships the full governed SDLC stack as one coherent, self-hosted Kubernetes appliance.",
      items: [
        {
          tag: "01 · Planning",
          title: "Requirements, Epics & Revisions",
          body: "Manual-first authoring with full revision diffs, non-goals, optional AI Interviews, technical design documents, and pinned Implement approval.",
        },
        {
          tag: "02 · Knowledge",
          title: "Self-Updating Project Wiki",
          body: "Multi-agent planner, investigator, writer, and citation checker keep architecture docs in sync with source while preserving human edits.",
        },
        {
          tag: "03 · Workspaces",
          title: "Browser Theia IDE & Yjs Sharing",
          body: "Open any isolated Workspace in a full browser IDE with live App Previews, terminal, git view, and real-time multiplayer Yjs collaboration.",
        },
        {
          tag: "04 · Compute",
          title: "Durable MEMORY Suspend & Resume",
          body: "Retain canonical files and native Actors across Pause/Resume. File browsing wakes compute without triggering unintended AI inference.",
        },
        {
          tag: "05 · Governance",
          title: "Scoped Skills & MCP Library",
          body: "Keep private personal Skills separate from manager-pinned Project and System Skills. Govern external MCP servers with OAuth and monitoring.",
        },
        {
          tag: "06 · Verification",
          title: "Exact-Commit Checks & App QA Video",
          body: "Independent review runs automated checks and records chaptered browser QA videos tied strictly to the exact commit before Delivery.",
        },
        {
          tag: "07 · Voice",
          title: "Offline Cluster Voice Dictation",
          body: "Built-in streaming Speech-to-Text (kabiro-voice) runs directly inside your cluster — dictate specs and prompts without third-party audio clouds.",
        },
        {
          tag: "08 · Operations",
          title: "OpenBao, Releases, Backups & Inbox",
          body: "Encrypted Project Environments in OpenBao, Argo/Helm release hooks, automated 5-component backups, Learning proposals, and unified Inbox.",
        },
      ],
    },
    governance: {
      eyebrow: "Enterprise Architecture & Governance",
      title: "Clear authority boundaries from day one.",
      subtitle:
        "Designed for regulated enterprises and sovereign engineering teams: human accountability, strict role separation, and fail-closed runtime isolation.",
      rolesTitle: "Four-role Enterprise Authority Model",
      roles: [
        {
          role: "Contributor",
          scope: "Product & Knowledge",
          can: [
            "Author & refine Tickets, Epics and Requirements",
            "Run optional AI Interviews & Wiki research",
            "Review App QA recordings and comment in Inbox",
          ],
          boundary: "No direct source writes, workspace shells, or coding execution.",
        },
        {
          role: "Developer",
          scope: "Source & Workspaces",
          can: [
            "Open isolated Workspaces, Theia IDE & live Previews",
            "Launch Coding agents and attach local agents via MCP",
            "Run exact-commit verification and share Workspaces via Yjs",
          ],
          boundary: "Scoped to assigned Projects; cannot alter system policy or org secrets.",
        },
        {
          role: "Project Manager",
          scope: "Project Governance",
          can: [
            "Admit repositories & .kabiro/actor-template.json contracts",
            "Pin approved Skills, Models, MCP servers & Environments",
            "Control access and explicit Delivery delegation policies",
          ],
          boundary: "Separate from Developer status; background work never inherits personal keys.",
        },
        {
          role: "Administrator",
          scope: "Installation & Security",
          can: [
            "Configure SSO / OIDC / SCIM & system-wide defaults",
            "Operate Kubernetes, Substrate pools, TLS & OpenBao",
            "Verify backups, supply-chain pins and audit readiness",
          ],
          boundary: "Full infrastructure authority with zero external telemetry or vendor backdoors.",
        },
      ],
      topologyTitle: "Defense-in-Depth Runtime Architecture",
      topologyLayers: [
        {
          step: "Layer 01",
          name: "Browser & Local MCP Clients",
          components: "Liquid Glass Desktop (Solid 2) · Offline Voice · OAuth 2.1 PKCE /api/mcp",
          guarantee: "Managed HTTPS TLS, strict origin separation, zero cookie leakage to previews.",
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
          guarantee: "Human Delivery approval (or explicit policy) gates every Staging & Release promotion.",
        },
      ],
    },
    architecture: {
      eyebrow: "Sovereign Self-Hosting",
      title: "One signed Helm chart. Zero vendor lock-in.",
      subtitle:
        "Install Kabiro as a self-contained Kubernetes appliance in minutes — or connect your existing managed PostgreSQL, S3, and enterprise identity provider.",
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
          title: "Built on open primitives",
          body: "Bring your own models, OpenCode/Claude/Codex over MCP, standard Kubernetes NetworkPolicies, and Apache-2.0 source you can audit line by line.",
        },
      ],
      aeaBridge: {
        eyebrow: "Enterprise Architecture & Research",
        title: "Pairing the platform with Enterprise Architecture governance",
        body: "Kabiro is developed alongside Agentic Enterprise Architecture — connecting hands-on open-source software engineering with board-level AI governance, SDLC operating models, and independent research.",
        cta: "Visit Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/en/",
      },
    },
    finale: {
      headline: "Own your software factory.",
      subtitle:
        "Audit the Apache-2.0 source, deploy the signed Helm chart in your own cluster, and keep complete authority over every requirement, workspace, and release.",
      primaryCta: "Explore on GitHub",
      secondaryCta: "Enterprise Advisory (AEA)",
      artCredit: "Canaletto, Entrance to the Grand Canal, Venice (c. 1730) · Public Domain",
    },
    footer: {
      tagline: "The Sovereign Open Software Factory.",
      subtagline: "Self-hosted on Kubernetes. Apache-2.0. Zero telemetry.",
      cta: "Get started on GitHub",
      copyright: "© 2026 Kabiro Contributors · Apache-2.0 License",
      columns: [
        {
          heading: "Platform",
          links: [
            { label: "Live Desktop", href: "#overview" },
            { label: "SDLC & Workspaces", href: "#lifecycle" },
            { label: "Platform Modules", href: "#capabilities" },
            { label: "Enterprise Governance", href: "#governance" },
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
      title: "Kabiro — Die souveräne Open Software Factory",
      description:
        "Self-hosted, anforderungsgetriebene Softwareentwicklung mit autonomen Coding-Agenten in isolierten Kubernetes-Workspaces. Enterprise-Governance, gVisor-Isolation, Apache-2.0, null Telemetrie.",
    },
    nav: {
      platform: "Plattform",
      capabilities: "Module",
      governance: "Governance",
      selfHosting: "Self-Hosting",
      github: "GitHub",
      switchLabel: "EN",
      switchHref: "/",
    },
    hero: {
      headline: "Die souveräne Open Software Factory.",
      subtitle:
        "Eine selbstgehostete Software Factory auf Kubernetes, die Sie mit autonomen Coding-Agenten teilen. Anforderungen schärfen, Code in gVisor-Sandboxes isolieren und jedes Release kontrolliert freigeben.",
      primaryCta: "Auf GitHub ansehen",
      secondaryCta: "Mit Helm deployen",
      foundationLabel: "Offene Standards & Supply Chain",
      foundationItems: [
        "Apache-2.0",
        "Kubernetes 1.33+",
        "gVisor + Substrate",
        "Cosign & SBOM",
        "Null Telemetrie",
      ],
      runtimeLabel: "Integrierter souveräner Stack",
      runtimeItems: [
        "Solid 2 + Zero Sync",
        "Forgejo Git",
        "OpenBao Secrets",
        "Browser-Theia-IDE",
        "MCP + OAuth PKCE",
        "Offline Voice STT",
      ],
      dockTabs: [
        {
          id: "live",
          label: "Live-Desktop",
          badge: "Interaktiver SDLC-Desktop",
          title: "Ein kontrollierter Liquid-Glass-Desktop für Tickets, Agenten, IDE & Delivery",
          caption:
            "Schalten Sie die Tabs um, um echte Screenshots direkt aus Kabiro auf Kubernetes anzusehen.",
        },
        {
          id: "spec",
          label: "01 · Anforderungen",
          badge: "Echte Kabiro UI · Spec-Gate",
          title: "Manuelle Spezifikationen mit optionalem KI-Interview",
          caption:
            "Lesen und Speichern starten niemals Inferenz. „Implementieren“ friert die exakte gespeicherte Revision verbindlich ein.",
          src: "/screens/spec.jpg",
          alt: "Echte Kabiro Anforderungs- und Spezifikationsfreigabe",
        },
        {
          id: "ide",
          label: "02 · Workspace & IDE",
          badge: "Echte Kabiro UI · Theia IDE",
          title: "Browser-Theia-IDE & Live-Preview in isolierten gVisor-Actors",
          caption:
            "Direkte native Projekt-Container über .kabiro/actor-template.json, Echtzeit-Yjs-Kollaboration und dauerhaftes Suspend / Resume.",
          src: "/screens/ide.jpg",
          alt: "Echter Kabiro Kubernetes-Workspace mit Browser-Theia-IDE und Live-Preview",
        },
        {
          id: "review",
          label: "03 · Verifikation & QA",
          badge: "Echte Kabiro UI · Delivery-Gate",
          title: "Commit-genaue Checks & App-QA-Video vor menschlicher Freigabe",
          caption:
            "Automatisierte Prüfungen und unabhängige QA-Aufzeichnungen binden exakt an den Commit-SHA, bevor Staging freigegeben wird.",
          src: "/screens/review.jpg",
          alt: "Echte Kabiro Verifikations-Checks und App-QA-Aufzeichnung vor der menschlichen Delivery-Freigabe",
        },
      ],
      liveDesktop: {
        projectTitle: "Mobility Core Platform",
        workspaceBadge: "gVisor · MEMORY Resume",
        ticketsTitle: "Aktive Änderungen",
        tickets: [
          { id: "#142", title: "OAuth PKCE Remote-MCP", stage: "Review bereit", active: true },
          { id: "#145", title: "Zero Sync Reconnect", stage: "Coding · 2m" },
          { id: "#148", title: "Helm NetworkPolicy", stage: "Verifiziert · 4/4" },
          { id: "#151", title: "Wiki Architektur-Diff", stage: "Spec-Entwurf" },
        ],
        specEyebrow: "FREIGEGEBENE SPEZIFIKATION · REV 3",
        specTitle: "Remote-MCP-Authentifizierung über OAuth 2.1 PKCE",
        specCriteria: [
          "Lokale Agenten authentifizieren ohne Browser-Cookies oder persönliche API-Keys zu importieren",
          "Exakte Projekt-Rollengrenzen über kabiro:read und kabiro:work Scopes durchsetzen",
          "Jede Workspace-Aktion an eine auditierbare, nutzergebundene Actor-Session binden",
        ],
        specApproved: "Fixierte Revision · Freigegeben durch M. Heichling",
        agentLabel: "Coding-Agent · Isolierter Actor",
        agentPrompt: "PKCE-Verifier-Prüfung umsetzen und Commit-genaue Integrationstests ausführen.",
        agentStatus: "4/4 Checks bestanden · Commit 9f4c2a1",
        agentStep: "App-QA-Video aufgezeichnet (00:42) · Wartet auf menschliche Delivery-Freigabe",
        composerPlaceholder: "Kabiro fragen oder offline diktieren…",
      },
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "Ein Entwickler. Eine lokale IDE.",
        "So entstand Software seit 30 Jahren.",
        "Jetzt sind Coding-Agenten da — ohne Governance.",
      ],
    },
    bento: {
      headingMuted: "Deshalb bauen wir",
      headingStrong: "eine Software Factory unter Ihrer Kontrolle.",
      cards: {
        everything: {
          title: "Der gesamte SDLC — kontrolliert an einem Ort.",
          body: "Anforderungen, optionale KI-Interviews, technisches Design, isolierte Coding-Workspaces, selbstaktualisierendes Wiki, Commit-genaue Verifikation und menschliche Delivery — vereint in einem selbstgehosteten Desktop.",
          callouts: [
            "Manuell als Standard — null stille Inferenz",
            "„Implementieren“ fixiert exakt geprüfte Revision",
            "Jeder Check bindet an den exakten Commit-SHA",
          ],
        },
        context: {
          title: "Kontextstarke Specs, Wiki & Offline-Spracheingabe.",
          body: "Referenzieren Sie Tickets, Wiki-Seiten und vom Management gepinnte Skills direkt im Composer — oder diktieren Sie über Kabiros cluster-lokale Spracherkennung (`kabiro-voice`) ganz ohne Audio-Cloud.",
          chips: ["#142 OAuth PKCE", "Wiki: Sicherheitsmodell", "Skill: helm-hardening"],
          typedPrompt: "Akzeptanzkriterien für Egress-Pinning entwerfen und Wiki aktualisieren",
          voiceLabel: "kabiro-voice · Offline Cluster-STT aktiv",
          specSnippetTitle: "Wiki · Sicherheitsgrenzen (Rev 12)",
          specSnippetMeta: "6 Quelldateien zitiert · Menschliche Edits erhalten",
        },
        parallel: {
          title: "Dutzende Workspaces parallel.",
          body: "Betreiben Sie isolierte Coding-, Verifikations- und Preview-Actors nebeneinander. Jeder Workspace behält seinen nativen Actor und kanonische Dateien über Pause und Resume hinweg.",
          footerLabel: "+ Neuer isolierter Workspace",
          items: [
            { name: "OAuth PKCE Remote-MCP", status: "Review bereit", tone: "amber" },
            { name: "Zero Sync Reconnect", status: "Coding · gVisor", tone: "teal" },
            { name: "Helm NetworkPolicy", status: "Verifiziert · 4/4", tone: "green" },
            { name: "Wiki Revisions-Zitate", status: "Spec freigegeben", tone: "teal" },
            { name: "App-QA-Aufzeichnung", status: "QA bereit", tone: "amber" },
            { name: "OpenBao Rotation", status: "Pausiert (MEM)", tone: "muted" },
            { name: "Backup Restore-Check", status: "Ausgeliefert", tone: "green" },
          ],
        },
        durable: {
          title: "Pausiert dauerhaft — weckt ohne Inferenz.",
          body: "Compute per nativem Substrate-MEMORY-Snapshot (mit sauberem ROOTFS-Fallback) pausieren, ohne Quellcode zu kopieren. Dateizugriff oder Theia IDE wecken Compute, niemals ungewollte KI-Inferenz.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Update(packages/auth/src/oidc-mcp.ts) · Yjs 2 Devs live",
          snapshotBadge: "MEMORY-Snapshot · 0s Quellcode-Kopie",
          statusFooter: "Theia IDE + Live-Preview · Non-Root Read-Only Rootfs",
        },
        gates: {
          title: "Agenten stoppen an expliziten Governance-Gates.",
          body: "Übergeben Sie Verantwortung innerhalb harter Sandbox-Grenzen. Agenten verifizieren ihren Commit, nehmen ein App-QA-Video auf und melden sich zurück, sobald Ihre Entscheidung nötig ist.",
          primaryTitle: "Delivery-Freigabe erforderlich",
          primarySub: "Ticket #142 · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 Checks bestanden · QA-Video 00:42",
          reject: "Ablehnen",
          changes: "Änderungen anfordern",
          approve: "Delivery freigeben",
          approvedNote: "An Staging übergeben · Commit-genauer Audit-Trail gespeichert",
          secondaryTitle: "KI-Interview stellt Rückfrage",
          secondarySub: "Ticket #148 · Soll Staging-Promotion eine Manager-Freigabe erfordern?",
          tertiaryTitle: "Learning-Vorschlag erfasst",
          tertiarySub: "Wiederverwendbarer Skill aus verifiziertem Release #139 abgeleitet",
        },
        verifyMcp: {
          title: "Commit-genaue QA-Videos & Remote-MCP.",
          body: "Prüfen Sie bestandene Checks und echte Browser-QA-Aufzeichnungen vor Staging — oder verbinden Sie Ihren lokalen Agenten (OpenCode, Claude Code, Codex) per OAuth PKCE direkt mit Kabiros Remote-Compute.",
          mcpEyebrow: "LOKALER AGENT · REMOTE-COMPUTE",
          mcpHeadline: "Kein eigenes IDE-Plugin. Kein Credential-Import.",
          mcpPoints: [
            "Nutzer-OAuth-2.1 mit PKCE unter /api/mcp",
            "Importiert niemals lokale Browser-Sessions oder persönliche API-Keys",
            "Erbt exakt Projekt-Rollengrenzen und Sandbox-Egress-Regeln",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Alle Plattform-Bausteine",
      title: "Jedes Modul einer Enterprise Software Factory — aus einem Guss.",
      subtitle:
        "Kabiro ist kein dünner Chat-Wrapper, sondern liefert den gesamten governierten SDLC als konsistente, selbstgehostete Kubernetes-Plattform.",
      items: [
        {
          tag: "01 · Planung",
          title: "Anforderungen, Epics & Revisionen",
          body: "Manuelles Schreiben als Standard mit Revisions-Diffs, Non-Goals, optionalem KI-Interview, technischem Design und fixierter Implement-Freigabe.",
        },
        {
          tag: "02 · Wissen",
          title: "Selbstaktualisierendes Projekt-Wiki",
          body: "Multi-Agenten-Planer, Investigator, Writer und Zitat-Prüfer halten Architektur-Doku synchron zum Code — menschliche Edits bleiben erhalten.",
        },
        {
          tag: "03 · Workspaces",
          title: "Browser-Theia-IDE & Yjs-Sharing",
          body: "Jeden isolierten Workspace direkt im Browser öffnen — mit Live-App-Previews, Terminal, Git-Ansicht und Echtzeit-Yjs-Zusammenarbeit.",
        },
        {
          tag: "04 · Compute",
          title: "Dauerhaftes MEMORY Suspend & Resume",
          body: "Kanonische Dateien und native Actors bleiben über Pause/Resume erhalten. Dateizugriff weckt Compute, startet aber niemals Inferenz.",
        },
        {
          tag: "05 · Governance",
          title: "Gekapselte Skills & MCP-Bibliothek",
          body: "Persönliche Skills sauber getrennt von vom Management gepinnten Projekt- und System-Skills. Externe MCP-Server mit OAuth & Monitoring.",
        },
        {
          tag: "06 · Verifikation",
          title: "Commit-genaue Checks & App-QA-Video",
          body: "Unabhängiges Review führt Tests aus und zeichnet kapitelbasierte Browser-QA-Videos exakt für denselben Commit vor Delivery auf.",
        },
        {
          tag: "07 · Sprache",
          title: "Offline Cluster-Spracheingabe",
          body: "Integriertes Streaming-Speech-to-Text (kabiro-voice) läuft direkt im eigenen Cluster — Spezifikationen diktieren ohne Drittanbieter-Cloud.",
        },
        {
          tag: "08 · Betrieb",
          title: "OpenBao, Releases, Backups & Inbox",
          body: "Verschlüsselte Projekt-Environments in OpenBao, Argo/Helm-Release-Hooks, automatisierte 5-Komponenten-Backups, Learning und zentrale Inbox.",
        },
      ],
    },
    governance: {
      eyebrow: "Enterprise Architecture & Governance",
      title: "Klare Verantwortlichkeiten ab Tag eins.",
      subtitle:
        "Entwickelt für regulierte Unternehmen und souveräne Engineering-Organisationen: menschliche Verantwortung, strikte Rollentrennung und Fail-Closed-Isolation.",
      rolesTitle: "Vier-Rollen-Autoritätsmodell für Unternehmen",
      roles: [
        {
          role: "Contributor",
          scope: "Produkt & Wissen",
          can: [
            "Tickets, Epics und Anforderungen definieren & schärfen",
            "Optionale KI-Interviews und Wiki-Recherchen starten",
            "App-QA-Videos prüfen und in der Inbox kommentieren",
          ],
          boundary: "Kein direkter Schreibzugriff auf Quellcode, Workspaces oder Coding-Ausführung.",
        },
        {
          role: "Developer",
          scope: "Quellcode & Workspaces",
          can: [
            "Isolierte Workspaces, Theia-IDE & Live-Previews öffnen",
            "Coding-Agenten steuern und lokale Agenten per MCP verbinden",
            "Commit-genaue Verifikation starten und Workspaces via Yjs teilen",
          ],
          boundary: "Auf zugewiesene Projekte begrenzt; ändert keine System-Policies oder Org-Secrets.",
        },
        {
          role: "Project Manager",
          scope: "Projekt-Governance",
          can: [
            "Repositories & .kabiro/actor-template.json Verträge zulassen",
            "Freigegebene Skills, Modelle, MCP-Server & Environments pinnen",
            "Zugriffe und explizite Delivery-Delegation steuern",
          ],
          boundary: "Getrennt vom Developer-Status; Hintergrundjobs erben nie persönliche Keys.",
        },
        {
          role: "Administrator",
          scope: "Installation & Sicherheit",
          can: [
            "SSO / OIDC / SCIM und globale System-Defaults konfigurieren",
            "Kubernetes, Substrate-Worker-Pools, TLS & OpenBao betreiben",
            "Backups, Supply-Chain-Pins und Audit-Readiness überwachen",
          ],
          boundary: "Volle Infrastrukturhoheit ohne Telemetrie oder Hersteller-Hintertüren.",
        },
      ],
      topologyTitle: "Defense-in-Depth Laufzeit-Architektur",
      topologyLayers: [
        {
          step: "Ebene 01",
          name: "Browser & Lokale MCP-Clients",
          components: "Liquid Glass Desktop (Solid 2) · Offline Voice · OAuth 2.1 PKCE /api/mcp",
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
          guarantee: "Menschliche Delivery-Freigabe (oder explizite Policy) schützt jede Staging- & Release-Stufe.",
        },
      ],
    },
    architecture: {
      eyebrow: "Souveränes Self-Hosting",
      title: "Ein signiertes Helm-Chart. Null Vendor-Lock-in.",
      subtitle:
        "Installieren Sie Kabiro in Minuten als in sich geschlossene Kubernetes-Appliance — oder binden Sie Managed PostgreSQL, S3 und Ihren Enterprise Identity Provider an.",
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
          title: "Auf offenen Bausteinen gebaut",
          body: "Eigene Modelle, OpenCode/Claude/Codex per MCP, Standard-Kubernetes-NetworkPolicies und Apache-2.0-Quellcode, Zeile für Zeile prüfbar.",
        },
      ],
      aeaBridge: {
        eyebrow: "Enterprise Architecture & Forschung",
        title: "Plattform und Enterprise-Architecture-Governance zusammengedacht",
        body: "Kabiro entsteht parallel zu Agentic Enterprise Architecture — und verbindet konkrete Open-Source-Plattformtechnik mit KI-Governance auf Management-Ebene, SDLC-Betriebsmodellen und unabhängiger Forschung.",
        cta: "Zu Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/de/",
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
      tagline: "Die souveräne Open Software Factory.",
      subtagline: "Self-hosted auf Kubernetes. Apache-2.0. Null Telemetrie.",
      cta: "Auf GitHub starten",
      copyright: "© 2026 Kabiro Contributors · Apache-2.0-Lizenz",
      columns: [
        {
          heading: "Plattform",
          links: [
            { label: "Live-Desktop", href: "#overview" },
            { label: "SDLC & Workspaces", href: "#lifecycle" },
            { label: "Plattform-Module", href: "#capabilities" },
            { label: "Enterprise-Governance", href: "#governance" },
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
      updated: "Last updated: 30 November 2026",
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
      updated: "Stand: 30. November 2026",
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

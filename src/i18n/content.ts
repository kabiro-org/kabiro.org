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
    steps: { name: string; gate?: string }[];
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
        "Self-hosted, requirements-first Software Factory on Kubernetes where multiple humans and autonomous coding agents collaborate under clear Governance, Delegation, and gVisor isolation. Apache-2.0. Zero telemetry.",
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
      headline: "The Sovereign Open Software Factory.",
      subtitle:
        "Built for teams of every size — architected for enterprise governance. Multiple humans and autonomous coding agents share one governed SDLC inside isolated Kubernetes sandboxes.",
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
        "Multi-Human × AI SDLC",
        "Delegation & Governance",
        "Forgejo + OpenBao",
        "Browser Theia IDE + Yjs",
        "MCP + OAuth PKCE",
        "Offline Voice STT",
      ],
      scrollHint: "Scroll to enter the Kabiro Factory",
      projectTitle: "Mobility Core Platform",
      stages: [
        {
          id: "requirements",
          step: "01",
          label: "Board & Requirements",
          badge: "Human Spec Gate",
          title: "Contributors & Developers align on specs before an agent writes a line",
          caption:
            "Manual by default — reading and saving never trigger inference. Clicking Implement pins the exact approved revision.",
        },
        {
          id: "workspace",
          step: "02",
          label: "Workspace, IDE & Yjs",
          badge: "gVisor + Substrate",
          title: "Multiple humans & coding agents collaborate inside isolated Workspaces",
          caption:
            "Native Project containers via .kabiro/actor-template.json, browser Theia IDE, live App Preview, Yjs multiplayer editing, and durable MEMORY Suspend / Resume.",
        },
        {
          id: "delivery",
          step: "03",
          label: "Verify, QA & Delivery",
          badge: "Governance & Delegation",
          title: "Exact-commit verification & App QA video before human Delivery or explicit delegation",
          caption:
            "Automated checks and independent browser QA recordings bind to the exact commit SHA before promoting to Staging.",
        },
      ],
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "One developer. One local IDE.",
        "That was software engineering for 30 years.",
        "Now teams and agents build together — and need Governance.",
      ],
    },
    lifecycleStrip: {
      eyebrow: "Software Factory Development Lifecycle",
      title: "Human authority and explicit delegation at every critical boundary.",
      subtitle:
        "Agents accelerate execution across the SDLC, while explicit human gates and policy-backed delegation preserve accountability from idea to release.",
      steps: [
        { name: "Idea" },
        { name: "Interview" },
        { name: "Requirements", gate: "Human Approval" },
        { name: "Design" },
        { name: "Build", gate: "gVisor Sandbox" },
        { name: "Review", gate: "Exact-Commit QA" },
        { name: "Deliver", gate: "Approval / Delegation" },
        { name: "Learn" },
      ],
    },
    bento: {
      headingMuted: "So we built",
      headingStrong: "a Software Factory built for humans and AI together.",
      cards: {
        multiHuman: {
          title: "Multi-human × AI collaboration, governed end to end.",
          body: "Product Contributors refine requirements, Developers pair with agents inside isolated Workspaces, and Project Managers govern policies and delegation — all in one coherent Factory.",
          callouts: [
            "Manual authoring by default — zero silent inference",
            "Shared Tickets, Epics, Wiki revisions & unified Inbox",
            "Explicit delegation rules without handing away accountability",
          ],
        },
        context: {
          title: "Context-aware Specs, Wiki & Offline Voice.",
          body: "Reference tickets, self-updating Wiki pages, and manager-pinned Skills in one composer — or dictate directly with built-in cluster Speech-to-Text (kabiro-voice) and zero cloud audio.",
          chips: ["#142 OAuth PKCE", "Wiki: Governance Model", "Skill: helm-hardening"],
          typedPrompt: "Draft acceptance criteria for egress pinning and update the Wiki",
          voiceLabel: "kabiro-voice · Offline cluster STT active",
          specSnippetTitle: "Wiki · Enterprise Boundaries (Rev 12)",
          specSnippetMeta: "Cited 6 source files · Human edits preserved",
        },
        parallel: {
          title: "Dozens of isolated Workspaces in parallel.",
          body: "Run isolated coding, verification, and preview Actors side by side across your team. Each Workspace retains its native Actor and canonical files across Pause and Resume.",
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
          title: "Multiplayer Yjs IDE & durable MEMORY Suspend.",
          body: "Jump into the same isolated Workspace with teammates over Yjs, or suspend compute with native Substrate MEMORY snapshots (clean ROOTFS fallback) — zero source copying, zero unwanted inference on wake.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Update(packages/auth/src/oidc-mcp.ts) · 2 humans + 1 agent live",
          snapshotBadge: "MEMORY snapshot · 0s source copy",
          statusFooter: "Theia IDE + Live Preview · Non-root read-only rootfs",
        },
        gates: {
          title: "Controlled Delegation & explicit Governance Gates.",
          body: "Give agents real autonomy inside strict sandbox bounds — never blind trust. They verify their commit, record an App QA walkthrough, and pause for human approval or policy-verified delegation.",
          primaryTitle: "Delivery approval required",
          primarySub: "Ticket #142 · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 checks passed · QA video 00:42",
          reject: "Reject",
          changes: "Request changes",
          approve: "Approve delivery",
          approvedNote: "Promoted to Staging · Exact-commit audit trail stored",
          secondaryTitle: "Delegation policy check",
          secondarySub: "Low-risk docs change eligible under Manager policy #4",
          tertiaryTitle: "Learning proposal captured",
          tertiarySub: "Reusable Skill drafted from verified delivery #139",
        },
        verifyMcp: {
          title: "Exact-commit App QA video & Remote MCP.",
          body: "Inspect passed checks and real chaptered browser QA recordings before promoting to Staging — or attach local agents (OpenCode, Claude Code, Codex) to Kabiro's remote compute over OAuth PKCE.",
          mcpEyebrow: "LOCAL AGENT · REMOTE COMPUTE",
          mcpPoints: [
            "User OAuth 2.1 with PKCE at /api/mcp",
            "Never imports local browser sessions or personal API keys",
            "Inherits exact Project role boundaries and sandbox egress rules",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Complete Factory Modules",
      title: "Every building block of an enterprise Software Factory.",
      subtitle:
        "Kabiro is not a thin chat wrapper. It delivers the complete governed SDLC as one coherent, self-hosted Kubernetes platform.",
      items: [
        {
          tag: "01 · Planning",
          title: "Requirements, Epics & Revisions",
          body: "Manual-first authoring with revision diffs, non-goals, optional AI Interviews, technical design docs, and pinned Implement approval.",
        },
        {
          tag: "02 · Knowledge",
          title: "Self-Updating Project Wiki",
          body: "Multi-agent planner, investigator, writer, and citation checker keep architecture docs synchronized with code while preserving human edits.",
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
          title: "Delegation, Skills & MCP Library",
          body: "Separate private personal Skills from manager-pinned Project and System Skills. Govern external MCP servers and explicit Delivery delegation.",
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
      title: "Clear authority boundaries for humans and AI.",
      subtitle:
        "Built for small teams to start in minutes and architected for regulated enterprises: role separation, controlled delegation, and fail-closed runtime isolation.",
      rolesTitle: "Four-role Enterprise Authority Model",
      roles: [
        {
          role: "Contributor",
          scope: "Product & Knowledge",
          can: [
            "Author & refine Tickets, Epics and Requirements",
            "Run optional AI Interviews & Wiki research",
            "Review App QA recordings and collaborate in Inbox",
          ],
          boundary: "No direct source writes, workspace shells, or coding execution.",
        },
        {
          role: "Developer",
          scope: "Source & Workspaces",
          can: [
            "Open isolated Workspaces, Theia IDE & live Previews",
            "Steer Coding agents and attach local agents via MCP",
            "Run exact-commit verification and pair in real time via Yjs",
          ],
          boundary: "Scoped to assigned Projects; cannot alter system policy or org secrets.",
        },
        {
          role: "Project Manager",
          scope: "Governance & Delegation",
          can: [
            "Admit repositories & .kabiro/actor-template.json contracts",
            "Pin approved Skills, Models, MCP servers & Environments",
            "Define access and explicit Delivery delegation boundaries",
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
          boundary: "Full infrastructure sovereignty with zero telemetry or vendor lock-in.",
        },
      ],
      topologyTitle: "Defense-in-Depth Runtime Architecture",
      topologyLayers: [
        {
          step: "Layer 01",
          name: "Factory UI & Local MCP Clients",
          components: "Liquid Glass Factory (Solid 2) · Offline Voice · OAuth 2.1 PKCE /api/mcp",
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
          guarantee: "Human Delivery approval (or explicit delegation policy) gates every Staging promotion.",
        },
      ],
    },
    architecture: {
      eyebrow: "Sovereign Self-Hosting",
      title: "One signed Helm chart. Zero vendor lock-in.",
      subtitle:
        "Install Kabiro as a self-contained Kubernetes appliance in minutes — or wire it to your managed PostgreSQL, S3, and enterprise identity provider.",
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
        title: "Pairing the Factory with Enterprise Architecture governance",
        body: "Kabiro is built alongside Agentic Enterprise Architecture — uniting open-source Software Factory engineering with board-level AI governance, delegation frameworks, and independent research.",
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
          heading: "Factory",
          links: [
            { label: "Kabiro Factory", href: "#overview" },
            { label: "Development Lifecycle", href: "#lifecycle" },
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
        "Self-hosted, anforderungsgetriebene Software Factory auf Kubernetes, in der mehrere Menschen und autonome Coding-Agenten mit klarer Governance, Delegation und gVisor-Isolation zusammenarbeiten. Apache-2.0. Null Telemetrie.",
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
      headline: "Die souveräne Open Software Factory.",
      subtitle:
        "Für Teams jeder Größe — gebaut für Enterprise-Governance. Mehrere Menschen und autonome Coding-Agenten teilen einen gesteuerten SDLC in isolierten Kubernetes-Sandboxes.",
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
        "Mehrere Menschen × KI",
        "Delegation & Governance",
        "Forgejo + OpenBao",
        "Browser-Theia-IDE + Yjs",
        "MCP + OAuth PKCE",
        "Offline Voice STT",
      ],
      scrollHint: "Scrollen, um die Kabiro Factory zu öffnen",
      projectTitle: "Mobility Core Platform",
      stages: [
        {
          id: "requirements",
          step: "01",
          label: "Board & Anforderungen",
          badge: "Menschliches Spec-Gate",
          title: "Fachbereich & Entwicklung schärfen Anforderungen, bevor ein Agent Code schreibt",
          caption:
            "Manuell als Standard — Lesen und Speichern starten niemals Inferenz. Erst „Implementieren“ friert die exakte Revision ein.",
        },
        {
          id: "workspace",
          step: "02",
          label: "Workspace, IDE & Yjs",
          badge: "gVisor + Substrate",
          title: "Mehrere Menschen & Coding-Agenten arbeiten gemeinsam in isolierten Workspaces",
          caption:
            "Native Projekt-Container via .kabiro/actor-template.json, Browser-Theia-IDE, Live-Preview, Yjs-Multiplayer und dauerhaftes MEMORY Suspend / Resume.",
        },
        {
          id: "delivery",
          step: "03",
          label: "Verifikation, QA & Delivery",
          badge: "Governance & Delegation",
          title: "Commit-genaue Checks & App-QA-Video vor menschlicher Freigabe oder expliziter Delegation",
          caption:
            "Automatisierte Prüfungen und unabhängige Browser-QA-Videos binden exakt an den Commit-SHA vor der Staging-Übergabe.",
        },
      ],
      artCreditDefault: "Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
    },
    manifesto: {
      lines: [
        "Ein Entwickler. Eine lokale IDE.",
        "So entstand Software seit 30 Jahren.",
        "Jetzt bauen Teams und KI gemeinsam — und brauchen Governance.",
      ],
    },
    lifecycleStrip: {
      eyebrow: "Software Factory Development Lifecycle",
      title: "Menschliche Verantwortung und kontrollierte Delegation an jeder kritischen Grenze.",
      subtitle:
        "Agenten beschleunigen die Umsetzung über den gesamten SDLC, während explizite Freigabe-Gates und regelbasierte Delegation die Verantwortung von der Idee bis zum Release sichern.",
      steps: [
        { name: "Idea" },
        { name: "Interview" },
        { name: "Requirements", gate: "Freigabe-Gate" },
        { name: "Design" },
        { name: "Build", gate: "gVisor-Sandbox" },
        { name: "Review", gate: "Commit-genaue QA" },
        { name: "Deliver", gate: "Freigabe / Delegation" },
        { name: "Learn" },
      ],
    },
    bento: {
      headingMuted: "Deshalb bauen wir",
      headingStrong: "eine Software Factory für Menschen und KI gemeinsam.",
      cards: {
        multiHuman: {
          title: "Zusammenspiel mehrerer Menschen & KI — durchgängig gesteuert.",
          body: "Contributors schärfen Anforderungen, Developers arbeiten mit Agenten in isolierten Workspaces, und Project Managers steuern Richtlinien und Delegation — vereint in einer Factory.",
          callouts: [
            "Manuelles Schreiben als Standard — null stille Inferenz",
            "Gemeinsame Tickets, Epics, Wiki-Revisionen & zentrale Inbox",
            "Explizite Delegationsregeln ohne Kontrollverlust",
          ],
        },
        context: {
          title: "Kontextstarke Specs, Wiki & Offline-Spracheingabe.",
          body: "Referenzieren Sie Tickets, selbstaktualisierende Wiki-Seiten und gepinnte Skills in einem Composer — oder diktieren Sie über cluster-lokale Spracherkennung (kabiro-voice) ohne Audio-Cloud.",
          chips: ["#142 OAuth PKCE", "Wiki: Governance-Modell", "Skill: helm-hardening"],
          typedPrompt: "Akzeptanzkriterien für Egress-Pinning entwerfen und Wiki aktualisieren",
          voiceLabel: "kabiro-voice · Offline Cluster-STT aktiv",
          specSnippetTitle: "Wiki · Enterprise-Grenzen (Rev 12)",
          specSnippetMeta: "6 Quelldateien zitiert · Menschliche Edits erhalten",
        },
        parallel: {
          title: "Dutzende isolierte Workspaces parallel.",
          body: "Betreiben Sie Coding-, Verifikations- und Preview-Actors für Ihr ganzes Team parallel. Jeder Workspace behält seinen nativen Actor und kanonische Dateien über Pause und Resume hinweg.",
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
          title: "Multiplayer-Yjs-IDE & dauerhaftes MEMORY Suspend.",
          body: "Springen Sie per Yjs gemeinsam mit Kollegen in denselben isolierten Workspace — oder pausieren Sie Compute per nativem Substrate-MEMORY-Snapshot (mit ROOTFS-Fallback) ohne Quellcode-Kopie und ohne Inferenz beim Aufwecken.",
          tabName: "packages/auth/src/oidc-mcp.ts",
          diffHeader: "Update(packages/auth/src/oidc-mcp.ts) · 2 Menschen + 1 Agent live",
          snapshotBadge: "MEMORY-Snapshot · 0s Quellcode-Kopie",
          statusFooter: "Theia IDE + Live-Preview · Non-Root Read-Only Rootfs",
        },
        gates: {
          title: "Kontrollierte Delegation & explizite Governance-Gates.",
          body: "Übergeben Sie echte Autonomie innerhalb harter Sandbox-Grenzen — niemals blindes Vertrauen. Agenten verifizieren ihren Commit, nehmen ein App-QA-Video auf und stoppen an Ihrer Freigabe oder Delegations-Policy.",
          primaryTitle: "Delivery-Freigabe erforderlich",
          primarySub: "Ticket #142 · feat/remote-mcp-pkce",
          primaryEvidence: "Commit 9f4c2a1 · 4/4 Checks bestanden · QA-Video 00:42",
          reject: "Ablehnen",
          changes: "Änderungen anfordern",
          approve: "Delivery freigeben",
          approvedNote: "An Staging übergeben · Commit-genauer Audit-Trail gespeichert",
          secondaryTitle: "Delegations-Policy greift",
          secondarySub: "Low-Risk-Doku-Änderung zulässig unter Manager-Policy #4",
          tertiaryTitle: "Learning-Vorschlag erfasst",
          tertiarySub: "Wiederverwendbarer Skill aus verifiziertem Release #139 abgeleitet",
        },
        verifyMcp: {
          title: "Commit-genaue App-QA-Videos & Remote-MCP.",
          body: "Prüfen Sie bestandene Checks und echte kapitelbasierte Browser-QA-Aufzeichnungen vor Staging — oder verbinden Sie lokale Agenten (OpenCode, Claude Code, Codex) per OAuth PKCE mit Kabiros Remote-Compute.",
          mcpEyebrow: "LOKALER AGENT · REMOTE-COMPUTE",
          mcpPoints: [
            "Nutzer-OAuth-2.1 mit PKCE unter /api/mcp",
            "Importiert niemals lokale Browser-Sessions oder persönliche API-Keys",
            "Erbt exakt Projekt-Rollengrenzen und Sandbox-Egress-Regeln",
          ],
        },
      },
    },
    modules: {
      eyebrow: "Alle Factory-Bausteine",
      title: "Jedes Modul einer Enterprise Software Factory — aus einem Guss.",
      subtitle:
        "Kabiro ist kein dünner Chat-Wrapper, sondern liefert den gesamten gesteuerten SDLC als konsistente, selbstgehostete Kubernetes-Plattform.",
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
          title: "Delegation, Skills & MCP-Bibliothek",
          body: "Persönliche Skills sauber getrennt von gepinnten Projekt- und System-Skills. Externe MCP-Server und explizite Delivery-Delegation steuern.",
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
      title: "Klare Verantwortlichkeiten für Menschen und KI.",
      subtitle:
        "In Minuten einsatzbereit für kleine Teams — architektonisch gebaut für regulierte Unternehmen: Rollentrennung, kontrollierte Delegation und Fail-Closed-Isolation.",
      rolesTitle: "Vier-Rollen-Autoritätsmodell für Unternehmen",
      roles: [
        {
          role: "Contributor",
          scope: "Produkt & Wissen",
          can: [
            "Tickets, Epics und Anforderungen definieren & schärfen",
            "Optionale KI-Interviews und Wiki-Recherchen starten",
            "App-QA-Videos prüfen und in der Inbox zusammenarbeiten",
          ],
          boundary: "Kein direkter Schreibzugriff auf Quellcode, Workspaces oder Coding-Ausführung.",
        },
        {
          role: "Developer",
          scope: "Quellcode & Workspaces",
          can: [
            "Isolierte Workspaces, Theia-IDE & Live-Previews öffnen",
            "Coding-Agenten steuern und lokale Agenten per MCP verbinden",
            "Commit-genaue Verifikation starten und live via Yjs pairen",
          ],
          boundary: "Auf zugewiesene Projekte begrenzt; ändert keine System-Policies oder Org-Secrets.",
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
          scope: "Installation & Sicherheit",
          can: [
            "SSO / OIDC / SCIM und globale System-Defaults konfigurieren",
            "Kubernetes, Substrate-Worker-Pools, TLS & OpenBao betreiben",
            "Backups, Supply-Chain-Pins und Audit-Readiness überwachen",
          ],
          boundary: "Volle Infrastrukturhoheit ohne Telemetrie oder Hersteller-Lock-in.",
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
          guarantee: "Menschliche Delivery-Freigabe (oder explizite Delegations-Policy) schützt jede Staging-Stufe.",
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
        title: "Factory und Enterprise-Architecture-Governance zusammengedacht",
        body: "Kabiro entsteht parallel zu Agentic Enterprise Architecture — und verbindet konkrete Open-Source-Plattformtechnik mit KI-Governance auf Management-Ebene, Delegationsmodellen und unabhängiger Forschung.",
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
          heading: "Factory",
          links: [
            { label: "Kabiro Factory", href: "#overview" },
            { label: "Development Lifecycle", href: "#lifecycle" },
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

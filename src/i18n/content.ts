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
    overview: string;
    lifecycle: string;
    architecture: string;
    enterprise: string;
    github: string;
    switchLabel: string;
    switchHref: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    facts: string[];
    stageCaption: string;
    tabs: {
      id: "spec" | "ide" | "review";
      label: string;
      badge: string;
      title: string;
      caption: string;
      src: string;
      alt: string;
    }[];
    artLabel: string;
  };
  manifesto: {
    lines: [string, string, string];
  };
  bento: {
    headingMuted: string;
    headingStrong: string;
    cards: {
      requirements: {
        title: string;
        body: string;
        badge: string;
      };
      workspaces: {
        title: string;
        body: string;
        badge: string;
      };
      parallel: {
        title: string;
        body: string;
        footerLabel: string;
        items: { name: string; status: string; tone: "green" | "teal" | "amber" | "muted" }[];
      };
      verification: {
        title: string;
        body: string;
        badge: string;
      };
      mcp: {
        title: string;
        body: string;
        gateTitle: string;
        gateSub: string;
        commitLabel: string;
        checksLabel: string;
        reject: string;
        changes: string;
        approve: string;
        approvedNote: string;
      };
    };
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
        "Self-hosted, requirements-first software development with autonomous coding agents inside isolated Kubernetes Workspaces. Apache-2.0. Zero telemetry.",
    },
    nav: {
      overview: "Overview",
      lifecycle: "Lifecycle",
      architecture: "Self-Hosting",
      enterprise: "Enterprise",
      github: "GitHub",
      switchLabel: "DE",
      switchHref: "/de/",
    },
    hero: {
      eyebrow: "Apache-2.0 · Self-hosted on Kubernetes · Zero Telemetry",
      headline: "The Sovereign Open Software Factory.",
      subtitle:
        "Requirements-first software development with autonomous coding agents inside isolated Kubernetes sandboxes. People approve specs and delivery.",
      primaryCta: "Explore on GitHub",
      secondaryCta: "Deploy with Helm",
      facts: [
        "Apache-2.0 License",
        "Kubernetes + gVisor",
        "Substrate Native Actors",
        "Cosign & SBOM Signed",
        "Linux ARM64 & AMD64",
        "Zero Telemetry",
      ],
      stageCaption: "Real Kabiro Workspace running on Kubernetes — switch views below",
      tabs: [
        {
          id: "spec",
          label: "01 · Requirements",
          badge: "Human approval gate",
          title: "Manual-first specs with optional AI Interview",
          caption:
            "Reading or saving never starts inference. Clicking Implement pins and approves the exact requirement revision.",
          src: "/screens/spec.jpg",
          alt: "Kabiro requirements and specification approval interface",
        },
        {
          id: "ide",
          label: "02 · Workspace & IDE",
          badge: "gVisor + Substrate",
          title: "Browser Theia IDE & live preview inside isolated Actors",
          caption:
            "Direct native Project containers defined in .kabiro/actor-template.json, with Yjs sharing and durable Suspend / Resume.",
          src: "/screens/ide.jpg",
          alt: "Kabiro isolated Kubernetes Workspace with browser Theia IDE and live preview",
        },
        {
          id: "review",
          label: "03 · Verify & Deliver",
          badge: "Exact-commit gate",
          title: "Automated checks & App QA video before human Delivery",
          caption:
            "Verification and independent review bind to the exact commit SHA before explicit approval promotes to Staging.",
          src: "/screens/review.jpg",
          alt: "Kabiro verification checks and App QA recording awaiting human delivery approval",
        },
      ],
      artLabel: "Backdrop: Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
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
        requirements: {
          title: "Requirements before code.",
          body: "Author specifications manually or run an optional AI Interview and technical design. Full revision history; Implement locks the exact approved revision before any agent writes a line.",
          badge: "Spec Gate · Manual by default",
        },
        workspaces: {
          title: "Isolated Kubernetes Workspaces.",
          body: "Native Project containers via pinned official Substrate and gVisor — no nested Docker or host sockets. Browser Theia IDE, live App previews, and real-time Yjs collaboration.",
          badge: "Substrate + gVisor",
        },
        parallel: {
          title: "Dozens of tickets in parallel.",
          body: "Each change runs inside its own retained Actor with durable MEMORY/ROOTFS Suspend & Resume. File access wakes paused compute without waking inference.",
          footerLabel: "+ New isolated Workspace",
          items: [
            { name: "OAuth PKCE remote MCP", status: "Review ready", tone: "amber" },
            { name: "Zero sync reconnect", status: "Coding", tone: "teal" },
            { name: "Helm NetworkPolicy", status: "Verified", tone: "green" },
            { name: "Wiki revision diff", status: "Spec approved", tone: "teal" },
            { name: "Backup restore check", status: "Delivered", tone: "green" },
            { name: "OpenBao secret rotation", status: "Suspended (MEM)", tone: "muted" },
          ],
        },
        verification: {
          title: "Exact-commit verification & QA.",
          body: "Automated build, unit, integration, and independent App QA recordings bind cryptographically to the exact commit before explicit human Delivery approval.",
          badge: "Commit-bound Review",
        },
        mcp: {
          title: "Your local agent, connected via MCP.",
          body: "Point OpenCode, Claude Code, or Codex at Kabiro's remote /api/mcp over user OAuth PKCE — zero personal credential imports, strict role boundaries.",
          gateTitle: "Delivery approval required",
          gateSub: "Ticket #142 · feat/substrate-memory-resume",
          commitLabel: "Commit 9f4c2a1 · 4/4 checks passed · QA video ready",
          checksLabel: "Exact-commit evidence verified",
          reject: "Reject",
          changes: "Request changes",
          approve: "Approve delivery",
          approvedNote: "Promoted to Staging · Audit trail recorded",
        },
      },
    },
    architecture: {
      eyebrow: "Sovereign Infrastructure",
      title: "Self-hosted from day one. Zero vendor lock-in.",
      subtitle:
        "Deploy Kabiro as one hardened Helm release on your own Kubernetes cluster — or wire it to your managed PostgreSQL, S3, and identity provider.",
      quickstartLabel: "Install signed OCI Helm chart",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      pillars: [
        {
          eyebrow: "01 · Isolation & Security",
          title: "Hardened boundaries by default",
          body: "Non-root read-only containers, gVisor sandboxes, default-deny NetworkPolicy, restricted TLS egress, and OpenBao-encrypted secrets.",
        },
        {
          eyebrow: "02 · Supply Chain",
          title: "Signed multi-arch releases",
          body: "Every Linux arm64 and amd64 image and OCI Helm chart is published with Cosign keyless signatures, SBOMs, SLSA provenance, and Trivy gates.",
        },
        {
          eyebrow: "03 · Durable Compute",
          title: "Native Suspend & Resume",
          body: "Workspaces retain their Actor and canonical files across Pause/Resume — preferring MEMORY snapshots with clean ROOTFS cold fallback.",
        },
        {
          eyebrow: "04 · Open Distribution",
          title: "Independent of any single host",
          body: "Primary development on GitHub with an EU Codeberg mirror, OCI distribution on GHCR, Artifact Hub indexing, and zero phone-home telemetry.",
        },
      ],
      aeaBridge: {
        eyebrow: "Methodology & Enterprise Advisory",
        title: "Need architecture governance alongside the platform?",
        body: "Kabiro is the open-source reference platform built alongside Agentic Enterprise Architecture — covering AI governance, enterprise SDLC transformation, and sovereign adoption.",
        cta: "Visit Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/en/",
      },
    },
    finale: {
      headline: "Own your software factory.",
      subtitle:
        "Inspect the code, deploy the signed Helm chart in your own cluster, and keep full authority over every requirement, workspace, and release.",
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
            { label: "Overview", href: "#overview" },
            { label: "SDLC Lifecycle", href: "#lifecycle" },
            { label: "Self-Hosting & Helm", href: "#architecture" },
            { label: "Remote MCP", href: "#mcp" },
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
            { label: "Contributing", href: "https://github.com/kabiro-org/kabiro/blob/main/CONTRIBUTING.md", external: true },
            { label: "Security Policy", href: "https://github.com/kabiro-org/kabiro/blob/main/SECURITY.md", external: true },
            { label: "Governance", href: "https://github.com/kabiro-org/kabiro/blob/main/GOVERNANCE.md", external: true },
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
        "Self-hosted, anforderungsgetriebene Softwareentwicklung mit autonomen Coding-Agenten in isolierten Kubernetes-Workspaces. Apache-2.0. Null Telemetrie.",
    },
    nav: {
      overview: "Überblick",
      lifecycle: "SDLC",
      architecture: "Self-Hosting",
      enterprise: "Enterprise",
      github: "GitHub",
      switchLabel: "EN",
      switchHref: "/",
    },
    hero: {
      eyebrow: "Apache-2.0 · Self-hosted auf Kubernetes · Null Telemetrie",
      headline: "Die souveräne Open Software Factory.",
      subtitle:
        "Anforderungsgetriebene Softwareentwicklung mit autonomen Coding-Agenten in isolierten Kubernetes-Sandboxes. Menschen geben Spezifikationen und Releases frei.",
      primaryCta: "Auf GitHub ansehen",
      secondaryCta: "Mit Helm deployen",
      facts: [
        "Apache-2.0-Lizenz",
        "Kubernetes + gVisor",
        "Native Substrate Actors",
        "Cosign- & SBOM-signiert",
        "Linux ARM64 & AMD64",
        "Null Telemetrie",
      ],
      stageCaption: "Echter Kabiro-Workspace auf Kubernetes — Ansichten unten umschalten",
      tabs: [
        {
          id: "spec",
          label: "01 · Anforderungen",
          badge: "Freigabe-Gate",
          title: "Manuelle Spezifikation mit optionalem KI-Interview",
          caption:
            "Lesen und Speichern starten niemals Inferenz. „Implementieren“ friert die exakte Anforderungs-Revision verbindlich ein.",
          src: "/screens/spec.jpg",
          alt: "Kabiro Anforderungs- und Spezifikationsfreigabe",
        },
        {
          id: "ide",
          label: "02 · Workspace & IDE",
          badge: "gVisor + Substrate",
          title: "Browser-Theia-IDE & Live-Preview in isolierten Actors",
          caption:
            "Direkte native Projekt-Container per .kabiro/actor-template.json, inklusive Yjs-Sharing und dauerhaftem Suspend / Resume.",
          src: "/screens/ide.jpg",
          alt: "Kabiro isolierter Kubernetes-Workspace mit Browser-Theia-IDE und Live-Preview",
        },
        {
          id: "review",
          label: "03 · Verifikation & Delivery",
          badge: "Commit-genaues Gate",
          title: "Automatisierte Checks & App-QA-Video vor der Freigabe",
          caption:
            "Verifikation und unabhängiges Review binden exakt an den Commit-SHA, bevor ein Mensch die Übergabe an Staging freigibt.",
          src: "/screens/review.jpg",
          alt: "Kabiro Verifikations-Checks und App-QA-Aufzeichnung vor der menschlichen Delivery-Freigabe",
        },
      ],
      artLabel: "Hintergrund: Claude Lorrain, Seaport at Sunrise (1674) · Public Domain",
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
        requirements: {
          title: "Anforderungen vor Code.",
          body: "Spezifikationen manuell schreiben oder optional ein KI-Interview und technisches Design anfordern. Lückenlose Revisionshistorie; erst „Implementieren“ gibt eine exakte Revision für Agenten frei.",
          badge: "Spec-Gate · Manuell als Standard",
        },
        workspaces: {
          title: "Isolierte Kubernetes-Workspaces.",
          body: "Native Projekt-Container über gepinntes offizielles Substrate und gVisor — kein verschachteltes Docker oder Host-Socket. Browser-Theia-IDE, Live-Previews und Yjs-Kollaboration.",
          badge: "Substrate + gVisor",
        },
        parallel: {
          title: "Dutzende Tickets parallel.",
          body: "Jede Änderung läuft in ihrem eigenen Actor mit dauerhaftem MEMORY-/ROOTFS-Suspend & Resume. Dateizugriff weckt Compute, niemals ungewollte KI-Inferenz.",
          footerLabel: "+ Neuer isolierter Workspace",
          items: [
            { name: "OAuth PKCE Remote-MCP", status: "Review bereit", tone: "amber" },
            { name: "Zero Sync Reconnect", status: "Coding aktiv", tone: "teal" },
            { name: "Helm NetworkPolicy", status: "Verifiziert", tone: "green" },
            { name: "Wiki Revisions-Diff", status: "Spec freigegeben", tone: "teal" },
            { name: "Backup Restore-Check", status: "Ausgeliefert", tone: "green" },
            { name: "OpenBao Secret-Rotation", status: "Pausiert (MEM)", tone: "muted" },
          ],
        },
        verification: {
          title: "Commit-genaue Verifikation & QA.",
          body: "Automatisierte Builds, Tests und unabhängige App-QA-Aufzeichnungen binden kryptografisch an exakt denselben Commit, bevor die menschliche Delivery-Freigabe erfolgt.",
          badge: "Commit-gebundenes Review",
        },
        mcp: {
          title: "Ihr lokaler Agent, verbunden per MCP.",
          body: "Verbinden Sie OpenCode, Claude Code oder Codex per OAuth PKCE direkt mit Kabiros Remote-Compute unter /api/mcp — ohne persönliche Credentials zu importieren.",
          gateTitle: "Delivery-Freigabe erforderlich",
          gateSub: "Ticket #142 · feat/substrate-memory-resume",
          commitLabel: "Commit 9f4c2a1 · 4/4 Checks bestanden · QA-Video bereit",
          checksLabel: "Commit-genaue Nachweise geprüft",
          reject: "Ablehnen",
          changes: "Änderungen anfordern",
          approve: "Delivery freigeben",
          approvedNote: "An Staging übergeben · Audit-Trail protokolliert",
        },
      },
    },
    architecture: {
      eyebrow: "Souveräne Infrastruktur",
      title: "Self-hosted ab Tag eins. Ohne Vendor-Lock-in.",
      subtitle:
        "Betreiben Sie Kabiro als ein gehärtetes Helm-Release im eigenen Kubernetes-Cluster — oder binden Sie Managed PostgreSQL, S3 und Ihren Identity Provider an.",
      quickstartLabel: "Signiertes OCI-Helm-Chart installieren",
      copyLabel: "Kopieren",
      copiedLabel: "Kopiert",
      pillars: [
        {
          eyebrow: "01 · Isolation & Sicherheit",
          title: "Gehärtete Grenzen als Standard",
          body: "Non-Root Read-Only-Container, gVisor-Sandboxes, Default-Deny NetworkPolicy, eingeschränkter TLS-Egress und OpenBao-Verschlüsselung.",
        },
        {
          eyebrow: "02 · Supply Chain",
          title: "Signierte Multi-Arch-Releases",
          body: "Jedes Linux-arm64/amd64-Image und OCI-Helm-Chart wird mit Cosign Keyless Signatures, SBOM, SLSA-Provenance und Trivy-Gate veröffentlicht.",
        },
        {
          eyebrow: "03 · Dauerhafter Compute",
          title: "Natives Suspend & Resume",
          body: "Workspaces behalten ihren Actor und die kanonischen Dateien über Pause/Resume hinweg — bevorzugt per MEMORY-Snapshot mit sauberem ROOTFS-Fallback.",
        },
        {
          eyebrow: "04 · Offene Distribution",
          title: "Unabhängig von einem einzelnen Anbieter",
          body: "Primäre Entwicklung auf GitHub plus EU-Mirror auf Codeberg, OCI-Distribution über GHCR, Artifact-Hub-Indexierung und null Telemetrie.",
        },
      ],
      aeaBridge: {
        eyebrow: "Methodik & Enterprise-Begleitung",
        title: "Architektur-Governance zusätzlich zur Plattform?",
        body: "Kabiro entsteht als offene Referenzplattform parallel zu Agentic Enterprise Architecture — mit Fokus auf KI-Governance, Enterprise-SDLC-Transformation und souveräne Einführung.",
        cta: "Zu Agentic Enterprise Architecture",
        href: "https://agentic-enterprise-architecture.com/de/",
      },
    },
    finale: {
      headline: "Ihre Software Factory. In eigener Hand.",
      subtitle:
        "Prüfen Sie den offenen Quellcode, deployen Sie das signierte Helm-Chart im eigenen Cluster und behalten Sie volle Hoheit über Anforderungen, Workspaces und Releases.",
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
            { label: "Überblick", href: "#overview" },
            { label: "SDLC-Lebenszyklus", href: "#lifecycle" },
            { label: "Self-Hosting & Helm", href: "#architecture" },
            { label: "Remote MCP", href: "#mcp" },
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
            { label: "Mitwirken (Contributing)", href: "https://github.com/kabiro-org/kabiro/blob/main/CONTRIBUTING.md", external: true },
            { label: "Sicherheitsrichtlinie", href: "https://github.com/kabiro-org/kabiro/blob/main/SECURITY.md", external: true },
            { label: "Governance", href: "https://github.com/kabiro-org/kabiro/blob/main/GOVERNANCE.md", external: true },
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

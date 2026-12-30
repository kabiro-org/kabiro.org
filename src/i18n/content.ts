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
    github: string;
    switchLabel: string;
    switchHref: string;
  };
  footer: {
    copyright: string;
  };
}

export const LANDING_CONTENT: Record<Locale, LandingContent> = {
  en: {
    meta: {
      title: "Kabiro — The sovereign software factory for enterprise teams",
      description:
        "Self-hosted software factory for enterprise engineering — approved requirements, isolated Substrate microVM workspaces, verified coding agents, Evidence Decks, and auditable DORA governance. Apache-2.0, zero telemetry.",
    },
    nav: {
      github: "GitHub",
      switchLabel: "DE",
      switchHref: "/de/",
    },
    footer: {
      copyright: "© 2026 Kabiro Contributors · Apache-2.0 License",
    },
  },
  de: {
    meta: {
      title: "Kabiro — Die souveräne Software Factory für Enterprise-Teams",
      description:
        "Selbst gehostete Software Factory für Enterprise-Engineering — freigegebene Anforderungen, isolierte Substrate-microVM-Workspaces, verifizierte Coding-Agenten, Evidence Decks und auditierbare DORA-Governance. Apache-2.0, null Telemetrie.",
    },
    nav: {
      github: "GitHub",
      switchLabel: "EN",
      switchHref: "/",
    },
    footer: {
      copyright: "© 2026 Kabiro Contributors · Apache-2.0-Lizenz",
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
      description: "Privacy information for kabiro.org - zero cookies, zero tracking.",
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
      description: "Datenschutzhinweise für kabiro.org - keine Cookies, kein Tracking.",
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

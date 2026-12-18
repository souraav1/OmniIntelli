import type { CmsDatabase } from "@/lib/cms/types";

export const INITIAL_CMS_DATA: CmsDatabase = {
  updatedAt: "2026-12-18T00:00:00.000Z",
  site: {
    brandName: "OmniIntelli",
    domainStatusNote: {
      en: "omniintelli.ai or omni-intelli.com [Domain TBC]",
      de: "omniintelli.ai oder omni-intelli.com [Domain TBC]",
    },
    activeTaglineKey: "people_ai",
    taglines: {
      people_ai: {
        en: "Where people and AI work together.",
        de: "Wo Mensch und KI zusammenarbeiten.",
      },
      intelligence_connected: {
        en: "Intelligence, connected.",
        de: "Intelligenz, vernetzt.",
      },
      research_build: {
        en: "Research. Build. Enable. Grow.",
        de: "Forschen. Entwickeln. Befähigen. Wachsen.",
      },
      human_results: {
        en: "Intelligent technology, human results.",
        de: "Intelligente Technologie, menschliche Ergebnisse.",
      },
    },
    heroHeadline: {
      en: "Where people and intelligent technology work together.",
      de: "Wo Menschen und intelligente Technologie zusammenarbeiten.",
    },
    heroBody: {
      en: "We research human–technology interaction, build AI products and help organisations adopt them safely.",
      de: "Wir erforschen die Interaktion zwischen Mensch und Technologie, entwickeln KI-Produkte und helfen Organisationen bei der sicheren Einführung.",
    },
    positioning: {
      en: "OmniIntelli is the bridge between people and intelligent technology. We research how people and technology work together, build the software that delivers it, and help organisations adopt it safely.",
      de: "OmniIntelli ist die Brücke zwischen Menschen und intelligenter Technologie. Wir erforschen, wie Mensch und Technik zusammenwirken, entwickeln die Software dafür und helfen Organisationen bei der sicheren Einführung.",
    },
    mission: {
      en: "To make advanced technology and AI useful, safe and accessible for organisations and the people who work in them.",
      de: "Fortschrittliche Technologie und KI für Organisationen und die Menschen darin nützlich, sicher und zugänglich zu machen.",
    },
    vision: {
      en: "A world where every organisation can adopt intelligent technology with confidence, backed by trusted research and skilled people.",
      de: "Eine Welt, in der jede Organisation intelligente Technologie voller Vertrauen einsetzen kann — gestützt auf verlässliche Forschung und qualifizierte Fachkräfte.",
    },
    esdstSchoolUrl: "https://esdst.eu",
    esdstTrainingLine: {
      en: "Courses, degrees and corporate training from our education partner, the European School of Data Science & Technology.",
      de: "Kurse, Studiengänge und Unternehmenstrainings unseres Bildungspartners, der European School of Data Science & Technology.",
    },
    address: {
      en: "[Office Address]",
      de: "[Büroanschrift]",
    },
    email: "info@omniintelli.ai",
    phone: "[Phone Number]",
    replyTimeEnquiry: {
      en: "Tell us what you need and the right team will reply within two working days.",
      de: "Schildern Sie uns Ihr Anliegen — das passende Team meldet sich innerhalb von zwei Arbeitstagen.",
    },
    replyTimeSupport: {
      en: "Product support replies within one working day.",
      de: "Der Produktsupport antwortet innerhalb eines Arbeitstages.",
    },
    euFundingAcknowledgement: {
      en: "[EU funding acknowledgement & grant reference]",
      de: "[EU-Förderhinweis & Förderkennzeichen]",
    },
    whyOmniStats: [
      {
        id: "research",
        figurePlaceholder: "[Real figure TBC]",
        label: {
          en: "People-centred research",
          de: "Menschzentrierte Forschung",
        },
        detail: {
          en: "[Proof point summary]",
          de: "[Zusammenfassung Nachweis]",
        },
      },
      {
        id: "experts",
        figurePlaceholder: "[Real figure TBC]",
        label: {
          en: "Interdisciplinary experts",
          de: "Interdisziplinäre Experten",
        },
        detail: {
          en: "[Proof point summary]",
          de: "[Zusammenfassung Nachweis]",
        },
      },
      {
        id: "responsible-ai",
        figurePlaceholder: "[Real figure TBC]",
        label: {
          en: "Secure and responsible AI",
          de: "Sichere und verantwortungsvolle KI",
        },
        detail: {
          en: "[Proof point summary]",
          de: "[Zusammenfassung Nachweis]",
        },
      },
      {
        id: "esdst-network",
        figurePlaceholder: "[Real figure TBC]",
        label: {
          en: "Backed by ESDST's education network",
          de: "Gestützt auf das ESDST-Bildungsnetzwerk",
        },
        detail: {
          en: "[Proof point summary]",
          de: "[Zusammenfassung Nachweis]",
        },
      },
    ],
    values: [
      {
        id: "trust-first",
        title: { en: "Trust first", de: "Vertrauen zuerst" },
        description: {
          en: "Secure, transparent and responsible AI in everything we build.",
          de: "Sichere, transparente und verantwortungsvolle KI in allem, was wir entwickeln.",
        },
      },
      {
        id: "people-centred",
        title: { en: "People-centred", de: "Menschzentriert" },
        description: {
          en: "Technology designed around the humans who use it.",
          de: "Technologie gestaltet rund um die Menschen, die sie nutzen.",
        },
      },
      {
        id: "evidence-based",
        title: { en: "Evidence-based", de: "Evidenzbasiert" },
        description: {
          en: "Decisions grounded in research and measurable results.",
          de: "Entscheidungen auf Basis von Forschung und messbaren Ergebnissen.",
        },
      },
      {
        id: "interdisciplinary",
        title: { en: "Interdisciplinary", de: "Interdisziplinär" },
        description: {
          en: "AI, cyber security, education, automation and engineering experts working as one team.",
          de: "Experten aus KI, Cybersicherheit, Bildung, Automatisierung und Engineering als ein Team.",
        },
      },
      {
        id: "partnership",
        title: { en: "Partnership", de: "Partnerschaft" },
        description: {
          en: "Long-term collaboration with clients, universities and EU consortia.",
          de: "Langfristige Zusammenarbeit mit Kunden, Hochschulen und EU-Konsortien.",
        },
      },
    ],
  },

  products: [
    {
      slug: "knowledge-assistant",
      categorySlug: "ai-assistants-agents",
      category: {
        en: "AI assistants & agents",
        de: "KI-Assistenten & Agenten",
      },
      name: {
        en: "[Product Name — AI Assistants & Agents]",
        de: "[Produktname — KI-Assistenten & Agenten]",
      },
      placeholderBadge: {
        en: "[Product name placeholder]",
        de: "[Platzhalter Produktname]",
      },
      tagline: {
        en: "Automate questions, documents and routine workflows (e.g. knowledge assistant for staff and citizens).",
        de: "Fragen, Dokumente und Routineabläufe automatisieren (z. B. Wissensassistent für Mitarbeitende und Bürger).",
      },
      problemSolved: {
        en: "[Problem this product solves]",
        de: "[Welches Problem dieses Produkt löst]",
      },
      keyFeatures: {
        en: [
          "[Key feature 1]",
          "[Key feature 2]",
          "[Key feature 3]",
          "[Key feature 4]",
        ],
        de: [
          "[Kernfunktion 1]",
          "[Kernfunktion 2]",
          "[Kernfunktion 3]",
          "[Kernfunktion 4]",
        ],
      },
      whoItIsFor: {
        en: "[Who this product is for]",
        de: "[Zielgruppe für dieses Produkt]",
      },
      integrations: {
        en: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
        de: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
      },
      securityAndProtection: {
        en: "[Security and data protection details]",
        de: "[Angaben zu Sicherheit und Datenschutz]",
      },
      pricingModel: {
        en: "On request",
        de: "Auf Anfrage",
      },
      mediaPlaceholderCaption: {
        en: "[Screenshots / short video]",
        de: "[Screenshots / kurzes Video]",
      },
      relatedIndustries: ["public-sector", "education", "telecom-it"],
      relatedServices: ["software-ai-engineering", "ai-strategy-advisory"],
    },
    {
      slug: "adaptive-training-platform",
      categorySlug: "learning-platforms-edtech",
      category: {
        en: "Learning platforms (EdTech)",
        de: "Lernplattformen (EdTech)",
      },
      name: {
        en: "[Product Name — Learning Platforms]",
        de: "[Produktname — Lernplattformen]",
      },
      placeholderBadge: {
        en: "[Product name placeholder]",
        de: "[Platzhalter Produktname]",
      },
      tagline: {
        en: "Personalised, AI-supported learning and assessment (e.g. adaptive training platform).",
        de: "Personalisiertes, KI-gestütztes Lernen und Prüfen (z. B. adaptive Trainingsplattform).",
      },
      problemSolved: {
        en: "[Problem this product solves]",
        de: "[Welches Problem dieses Produkt löst]",
      },
      keyFeatures: {
        en: [
          "[Key feature 1]",
          "[Key feature 2]",
          "[Key feature 3]",
          "[Key feature 4]",
        ],
        de: [
          "[Kernfunktion 1]",
          "[Kernfunktion 2]",
          "[Kernfunktion 3]",
          "[Kernfunktion 4]",
        ],
      },
      whoItIsFor: {
        en: "[Who this product is for]",
        de: "[Zielgruppe für dieses Produkt]",
      },
      integrations: {
        en: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
        de: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
      },
      securityAndProtection: {
        en: "[Security and data protection details]",
        de: "[Angaben zu Sicherheit und Datenschutz]",
      },
      pricingModel: {
        en: "On request",
        de: "Auf Anfrage",
      },
      mediaPlaceholderCaption: {
        en: "[Screenshots / short video]",
        de: "[Screenshots / kurzes Video]",
      },
      relatedIndustries: ["education", "public-sector", "healthcare"],
      relatedServices: ["digital-learning-edtech", "data-services"],
    },
    {
      slug: "ai-risk-compliance-dashboard",
      categorySlug: "security-compliance",
      category: {
        en: "Security & compliance",
        de: "Sicherheit & Compliance",
      },
      name: {
        en: "[Product Name — Security & Compliance]",
        de: "[Produktname — Sicherheit & Compliance]",
      },
      placeholderBadge: {
        en: "[Product name placeholder]",
        de: "[Platzhalter Produktname]",
      },
      tagline: {
        en: "Monitor risks and support EU AI Act and GDPR compliance (e.g. AI risk and compliance dashboard).",
        de: "Risiken überwachen und EU AI Act sowie DSGVO-Compliance unterstützen (z. B. KI-Risiko- & Compliance-Dashboard).",
      },
      problemSolved: {
        en: "[Problem this product solves]",
        de: "[Welches Problem dieses Produkt löst]",
      },
      keyFeatures: {
        en: [
          "[Key feature 1]",
          "[Key feature 2]",
          "[Key feature 3]",
          "[Key feature 4]",
        ],
        de: [
          "[Kernfunktion 1]",
          "[Kernfunktion 2]",
          "[Kernfunktion 3]",
          "[Kernfunktion 4]",
        ],
      },
      whoItIsFor: {
        en: "[Who this product is for]",
        de: "[Zielgruppe für dieses Produkt]",
      },
      integrations: {
        en: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
        de: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
      },
      securityAndProtection: {
        en: "[Security and data protection details]",
        de: "[Angaben zu Sicherheit und Datenschutz]",
      },
      pricingModel: {
        en: "On request",
        de: "Auf Anfrage",
      },
      mediaPlaceholderCaption: {
        en: "[Screenshots / short video]",
        de: "[Screenshots / kurzes Video]",
      },
      relatedIndustries: ["finance", "healthcare", "public-sector"],
      relatedServices: ["cyber-security", "ai-strategy-advisory"],
    },
    {
      slug: "process-automation-suite",
      categorySlug: "automation-tools",
      category: {
        en: "Automation tools",
        de: "Automatisierungstools",
      },
      name: {
        en: "[Product Name — Automation Tools]",
        de: "[Produktname — Automatisierungstools]",
      },
      placeholderBadge: {
        en: "[Product name placeholder]",
        de: "[Platzhalter Produktname]",
      },
      tagline: {
        en: "Connect systems and remove manual steps (e.g. process automation suite).",
        de: "Systeme verbinden und manuelle Schritte abbauen (z. B. Prozessautomatisierungs-Suite).",
      },
      problemSolved: {
        en: "[Problem this product solves]",
        de: "[Welches Problem dieses Produkt löst]",
      },
      keyFeatures: {
        en: [
          "[Key feature 1]",
          "[Key feature 2]",
          "[Key feature 3]",
          "[Key feature 4]",
        ],
        de: [
          "[Kernfunktion 1]",
          "[Kernfunktion 2]",
          "[Kernfunktion 3]",
          "[Kernfunktion 4]",
        ],
      },
      whoItIsFor: {
        en: "[Who this product is for]",
        de: "[Zielgruppe für dieses Produkt]",
      },
      integrations: {
        en: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
        de: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
      },
      securityAndProtection: {
        en: "[Security and data protection details]",
        de: "[Angaben zu Sicherheit und Datenschutz]",
      },
      pricingModel: {
        en: "On request",
        de: "Auf Anfrage",
      },
      mediaPlaceholderCaption: {
        en: "[Screenshots / short video]",
        de: "[Screenshots / kurzes Video]",
      },
      relatedIndustries: ["manufacturing", "finance", "energy-mobility"],
      relatedServices: ["automation-integration", "software-ai-engineering"],
    },
    {
      slug: "insight-reporting-platform",
      categorySlug: "data-analytics",
      category: {
        en: "Data & analytics",
        de: "Daten & Analytik",
      },
      name: {
        en: "[Product Name — Data & Analytics]",
        de: "[Produktname — Daten & Analytik]",
      },
      placeholderBadge: {
        en: "[Product name placeholder]",
        de: "[Platzhalter Produktname]",
      },
      tagline: {
        en: "Turn data into dashboards and forecasts (e.g. insight and reporting platform).",
        de: "Daten in Dashboards und Prognosen umwandeln (z. B. Analyse- & Reporting-Plattform).",
      },
      problemSolved: {
        en: "[Problem this product solves]",
        de: "[Welches Problem dieses Produkt löst]",
      },
      keyFeatures: {
        en: [
          "[Key feature 1]",
          "[Key feature 2]",
          "[Key feature 3]",
          "[Key feature 4]",
        ],
        de: [
          "[Kernfunktion 1]",
          "[Kernfunktion 2]",
          "[Kernfunktion 3]",
          "[Kernfunktion 4]",
        ],
      },
      whoItIsFor: {
        en: "[Who this product is for]",
        de: "[Zielgruppe für dieses Produkt]",
      },
      integrations: {
        en: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
        de: ["[Integration 1]", "[Integration 2]", "[Integration 3]"],
      },
      securityAndProtection: {
        en: "[Security and data protection details]",
        de: "[Angaben zu Sicherheit und Datenschutz]",
      },
      pricingModel: {
        en: "On request",
        de: "Auf Anfrage",
      },
      mediaPlaceholderCaption: {
        en: "[Screenshots / short video]",
        de: "[Screenshots / kurzes Video]",
      },
      relatedIndustries: ["energy-mobility", "manufacturing", "finance"],
      relatedServices: ["data-services", "software-ai-engineering"],
    },
  ],

  services: [
    {
      slug: "ai-strategy-advisory",
      number: "01",
      title: { en: "AI strategy & advisory", de: "KI-Strategie & Beratung" },
      shortSummary: {
        en: "AI readiness assessment, use-case selection, roadmap, EU AI Act readiness.",
        de: "KI-Reifegradanalyse, Use-Case-Auswahl, Roadmap und EU-AI-Act-Vorbereitung.",
      },
      overview: {
        en: "AI readiness assessment, use-case selection, roadmap, EU AI Act readiness.",
        de: "KI-Reifegradanalyse, Use-Case-Auswahl, Roadmap und EU-AI-Act-Vorbereitung.",
      },
      whatClientsGet: {
        en: [
          "AI readiness assessment",
          "Use-case selection",
          "Implementation roadmap",
          "EU AI Act readiness",
        ],
        de: [
          "KI-Reifegradanalyse",
          "Use-Case-Auswahl",
          "Umsetzungs-Roadmap",
          "EU-AI-Act-Vorbereitung",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["ai-risk-compliance-dashboard"],
      relatedIndustries: ["public-sector", "finance", "healthcare"],
    },
    {
      slug: "software-ai-engineering",
      number: "02",
      title: {
        en: "Software & AI engineering",
        de: "Software- & KI-Engineering",
      },
      shortSummary: {
        en: "Custom software, AI models, agents and integrations, from prototype to production.",
        de: "Individuelle Software, KI-Modelle, Agenten und Integrationen vom Prototyp bis in die Produktion.",
      },
      overview: {
        en: "Custom software, AI models, agents and integrations, from prototype to production.",
        de: "Individuelle Software, KI-Modelle, Agenten und Integrationen vom Prototyp bis in die Produktion.",
      },
      whatClientsGet: {
        en: [
          "Custom software engineering",
          "AI models and agents",
          "System integrations",
          "Prototype to production delivery",
        ],
        de: [
          "Individuelle Softwareentwicklung",
          "KI-Modelle und Agenten",
          "Systemintegrationen",
          "Vom Prototyp bis in die Produktion",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["knowledge-assistant", "insight-reporting-platform"],
      relatedIndustries: ["telecom-it", "manufacturing", "finance"],
    },
    {
      slug: "cyber-security",
      number: "03",
      title: { en: "Cyber security", de: "Cybersicherheit" },
      shortSummary: {
        en: "Security assessments, penetration testing, secure AI, incident readiness.",
        de: "Sicherheitsanalysen, Penetrationstests, sichere KI und Vorfallsvorsorge.",
      },
      overview: {
        en: "Security assessments, penetration testing, secure AI, incident readiness.",
        de: "Sicherheitsanalysen, Penetrationstests, sichere KI und Vorfallsvorsorge.",
      },
      whatClientsGet: {
        en: [
          "Security assessments",
          "Penetration testing",
          "Secure AI systems",
          "Incident readiness",
        ],
        de: [
          "Sicherheitsanalysen",
          "Penetrationstests",
          "Sichere KI-Systeme",
          "Vorfallsvorsorge",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["ai-risk-compliance-dashboard"],
      relatedIndustries: ["finance", "telecom-it", "healthcare", "public-sector"],
    },
    {
      slug: "automation-integration",
      number: "04",
      title: {
        en: "Automation & integration",
        de: "Automatisierung & Integration",
      },
      shortSummary: {
        en: "Process automation, system integration, cloud and DevOps.",
        de: "Prozessautomatisierung, Systemintegration, Cloud und DevOps.",
      },
      overview: {
        en: "Process automation, system integration, cloud and DevOps.",
        de: "Prozessautomatisierung, Systemintegration, Cloud und DevOps.",
      },
      whatClientsGet: {
        en: [
          "Process automation",
          "System integration",
          "Cloud architecture",
          "DevOps pipelines",
        ],
        de: [
          "Prozessautomatisierung",
          "Systemintegration",
          "Cloud-Architektur",
          "DevOps-Pipelines",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["process-automation-suite"],
      relatedIndustries: ["manufacturing", "energy-mobility", "telecom-it"],
    },
    {
      slug: "data-services",
      number: "05",
      title: { en: "Data services", de: "Datendienste" },
      shortSummary: {
        en: "Data platforms, analytics, data governance and quality.",
        de: "Datenplattformen, Analytik, Data Governance und Datenqualität.",
      },
      overview: {
        en: "Data platforms, analytics, data governance and quality.",
        de: "Datenplattformen, Analytik, Data Governance und Datenqualität.",
      },
      whatClientsGet: {
        en: [
          "Data platforms",
          "Analytics & reporting",
          "Data governance",
          "Data quality",
        ],
        de: [
          "Datenplattformen",
          "Analytik & Reporting",
          "Data Governance",
          "Datenqualität",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["insight-reporting-platform"],
      relatedIndustries: ["energy-mobility", "finance", "manufacturing"],
    },
    {
      slug: "digital-learning-edtech",
      number: "06",
      title: {
        en: "Digital learning (EdTech) services",
        de: "Digitales Lernen (EdTech)",
      },
      shortSummary: {
        en: "E-learning design, learning platforms, AI tutors for organisations and schools.",
        de: "E-Learning-Design, Lernplattformen, KI-Tutoren für Organisationen und Schulen.",
      },
      overview: {
        en: "E-learning design, learning platforms, AI tutors for organisations and schools.",
        de: "E-Learning-Design, Lernplattformen, KI-Tutoren für Organisationen und Schulen.",
      },
      whatClientsGet: {
        en: [
          "E-learning design",
          "Learning platforms",
          "AI tutors for organisations and schools",
        ],
        de: [
          "E-Learning-Design",
          "Lernplattformen",
          "KI-Tutoren für Organisationen und Schulen",
        ],
      },
      deliverables: {
        en: ["[Deliverable 1]", "[Deliverable 2]", "[Deliverable 3]"],
        de: ["[Lieferergebnis 1]", "[Lieferergebnis 2]", "[Lieferergebnis 3]"],
      },
      typicalEngagement: {
        en: "[Engagement scope & timeline]",
        de: "[Projektumfang & Zeitrahmen]",
      },
      relatedProducts: ["adaptive-training-platform"],
      relatedIndustries: ["education", "public-sector"],
    },
  ],

  expertiseAreas: [
    {
      slug: "ai-machine-learning",
      title: {
        en: "Artificial Intelligence & ML",
        de: "Künstliche Intelligenz & ML",
      },
      shortSummary: {
        en: "Generative AI, agents, computer vision, NLP, explainable and trustworthy AI.",
        de: "Generative KI, Agenten, Computer Vision, NLP, erklärbare und vertrauenswürdige KI.",
      },
      whatWeCover: {
        en: [
          "Generative AI",
          "AI agents",
          "Computer vision",
          "Natural language processing (NLP)",
          "Explainable and trustworthy AI",
        ],
        de: [
          "Generative KI",
          "KI-Agenten",
          "Computer Vision",
          "Natural Language Processing (NLP)",
          "Erklärbare und vertrauenswürdige KI",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["knowledge-assistant", "ai-risk-compliance-dashboard"],
      relatedServiceSlugs: ["ai-strategy-advisory", "software-ai-engineering"],
      relatedIndustrySlugs: ["public-sector", "healthcare", "finance"],
    },
    {
      slug: "cyber-security",
      title: { en: "Cyber Security", de: "Cybersicherheit" },
      shortSummary: {
        en: "Security assessment, secure AI, threat detection, compliance (NIS2, GDPR).",
        de: "Sicherheitsanalyse, sichere KI, Bedrohungserkennung, Compliance (NIS2, DSGVO).",
      },
      whatWeCover: {
        en: [
          "Security assessment",
          "Secure AI",
          "Threat detection",
          "Compliance (NIS2, GDPR)",
        ],
        de: [
          "Sicherheitsanalyse",
          "Sichere KI",
          "Bedrohungserkennung",
          "Compliance (NIS2, DSGVO)",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["ai-risk-compliance-dashboard"],
      relatedServiceSlugs: ["cyber-security"],
      relatedIndustrySlugs: ["finance", "telecom-it", "public-sector"],
    },
    {
      slug: "edtech",
      title: { en: "EdTech", de: "EdTech" },
      shortSummary: {
        en: "Digital learning platforms, AI tutors, learning analytics, content design.",
        de: "Digitale Lernplattformen, KI-Tutoren, Learning Analytics, Content-Design.",
      },
      whatWeCover: {
        en: [
          "Digital learning platforms",
          "AI tutors",
          "Learning analytics",
          "Content design",
        ],
        de: [
          "Digitale Lernplattformen",
          "KI-Tutoren",
          "Learning Analytics",
          "Content-Design",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["adaptive-training-platform"],
      relatedServiceSlugs: ["digital-learning-edtech"],
      relatedIndustrySlugs: ["education", "public-sector"],
    },
    {
      slug: "automation",
      title: { en: "Automation", de: "Automatisierung" },
      shortSummary: {
        en: "Process automation, robotic process automation, workflow and system integration.",
        de: "Prozessautomatisierung, Robotic Process Automation, Workflow- und Systemintegration.",
      },
      whatWeCover: {
        en: [
          "Process automation",
          "Robotic process automation (RPA)",
          "Workflow integration",
          "System integration",
        ],
        de: [
          "Prozessautomatisierung",
          "Robotic Process Automation (RPA)",
          "Workflow-Integration",
          "Systemintegration",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["process-automation-suite"],
      relatedServiceSlugs: ["automation-integration"],
      relatedIndustrySlugs: ["manufacturing", "healthcare", "finance"],
    },
    {
      slug: "data-cloud",
      title: { en: "Data & Cloud", de: "Daten & Cloud" },
      shortSummary: {
        en: "Data platforms, analytics, cloud migration, data governance.",
        de: "Datenplattformen, Analytik, Cloud-Migration, Data Governance.",
      },
      whatWeCover: {
        en: [
          "Data platforms",
          "Analytics",
          "Cloud migration",
          "Data governance",
        ],
        de: [
          "Datenplattformen",
          "Analytik",
          "Cloud-Migration",
          "Data Governance",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["insight-reporting-platform"],
      relatedServiceSlugs: ["data-services", "automation-integration"],
      relatedIndustrySlugs: ["energy-mobility", "manufacturing", "finance"],
    },
    {
      slug: "software-engineering",
      title: { en: "Software Engineering", de: "Softwareentwicklung" },
      shortSummary: {
        en: "Web and mobile apps, platforms, APIs, DevOps and quality assurance.",
        de: "Web- und Mobil-Apps, Plattformen, APIs, DevOps und Qualitätssicherung.",
      },
      whatWeCover: {
        en: [
          "Web and mobile apps",
          "Platforms",
          "APIs",
          "DevOps and quality assurance",
        ],
        de: [
          "Web- und Mobil-Apps",
          "Plattformen",
          "APIs",
          "DevOps und Qualitätssicherung",
        ],
      },
      keyCapabilities: {
        en: ["[Capability 1]", "[Capability 2]", "[Capability 3]"],
        de: ["[Schwerpunkt 1]", "[Schwerpunkt 2]", "[Schwerpunkt 3]"],
      },
      relatedProductSlugs: ["knowledge-assistant", "process-automation-suite"],
      relatedServiceSlugs: ["software-ai-engineering", "automation-integration"],
      relatedIndustrySlugs: ["telecom-it", "public-sector", "education"],
    },
  ],

  industries: [
    {
      slug: "public-sector",
      title: {
        en: "Public sector & government",
        de: "Öffentlicher Sektor & Verwaltung",
      },
      shortNeeds: {
        en: "Citizen services, secure digital administration, EU-funded innovation.",
        de: "Bürgerservices, sichere digitale Verwaltung, EU-geförderte Innovation.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["knowledge-assistant", "ai-risk-compliance-dashboard"],
      linkedServiceSlugs: ["ai-strategy-advisory", "cyber-security", "software-ai-engineering"],
      linkedExpertiseSlugs: ["ai-machine-learning", "cyber-security", "software-engineering"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: true,
        euGrantPlaceholder: "[EU Grant ID]",
      },
    },
    {
      slug: "education",
      title: { en: "Education", de: "Bildung & Hochschulen" },
      shortNeeds: {
        en: "Digital classrooms, learning platforms, teacher training.",
        de: "Digitale Lernräume, Lernplattformen, Weiterbildung für Lehrende.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["adaptive-training-platform", "knowledge-assistant"],
      linkedServiceSlugs: ["digital-learning-edtech", "software-ai-engineering"],
      linkedExpertiseSlugs: ["edtech", "ai-machine-learning", "software-engineering"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
    {
      slug: "healthcare",
      title: { en: "Healthcare", de: "Gesundheitswesen" },
      shortNeeds: {
        en: "Data protection, clinical workflow automation, decision support.",
        de: "Datenschutz, Automatisierung klinischer Abläufe, Entscheidungsunterstützung.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["ai-risk-compliance-dashboard", "process-automation-suite"],
      linkedServiceSlugs: ["cyber-security", "ai-strategy-advisory", "automation-integration"],
      linkedExpertiseSlugs: ["cyber-security", "ai-machine-learning", "automation"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
    {
      slug: "manufacturing",
      title: {
        en: "Manufacturing & industry",
        de: "Produktion & Industrie",
      },
      shortNeeds: {
        en: "Predictive maintenance, quality control, automation.",
        de: "Vorausschauende Wartung, Qualitätskontrolle, Automatisierung.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["insight-reporting-platform", "process-automation-suite"],
      linkedServiceSlugs: ["data-services", "automation-integration", "software-ai-engineering"],
      linkedExpertiseSlugs: ["data-cloud", "automation", "ai-machine-learning"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
    {
      slug: "finance",
      title: { en: "Finance & insurance", de: "Finanzen & Versicherungen" },
      shortNeeds: {
        en: "Fraud detection, compliance, customer service automation.",
        de: "Betrugserkennung, Compliance, Automatisierung im Kundenservice.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["ai-risk-compliance-dashboard", "process-automation-suite"],
      linkedServiceSlugs: ["cyber-security", "ai-strategy-advisory", "data-services"],
      linkedExpertiseSlugs: ["cyber-security", "ai-machine-learning", "data-cloud"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
    {
      slug: "energy-mobility",
      title: { en: "Energy & mobility", de: "Energie & Mobilität" },
      shortNeeds: {
        en: "Forecasting, smart infrastructure, safety systems.",
        de: "Prognosen, intelligente Infrastruktur, Sicherheitssysteme.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["insight-reporting-platform", "process-automation-suite"],
      linkedServiceSlugs: ["data-services", "automation-integration", "cyber-security"],
      linkedExpertiseSlugs: ["data-cloud", "automation", "cyber-security"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
    {
      slug: "telecom-it",
      title: { en: "Telecom & IT", de: "Telekommunikation & IT" },
      shortNeeds: {
        en: "Network security, service automation, AI operations.",
        de: "Netzsicherheit, Service-Automatisierung, AI Operations.",
      },
      challenges: {
        en: [
          "[Industry challenge 1]",
          "[Industry challenge 2]",
          "[Industry challenge 3]",
        ],
        de: [
          "[Branchenherausforderung 1]",
          "[Branchenherausforderung 2]",
          "[Branchenherausforderung 3]",
        ],
      },
      howWeHelp: {
        en: "[How OmniIntelli helps in this industry]",
        de: "[Wie OmniIntelli in dieser Branche hilft]",
      },
      linkedProductSlugs: ["knowledge-assistant", "ai-risk-compliance-dashboard"],
      linkedServiceSlugs: ["software-ai-engineering", "cyber-security", "automation-integration"],
      linkedExpertiseSlugs: ["software-engineering", "cyber-security", "ai-machine-learning"],
      caseStudy: {
        title: { en: "[Case Study Title]", de: "[Titel Fallstudie]" },
        clientPlaceholder: { en: "[Client / Partner Name]", de: "[Kunden- / Partnername]" },
        challenge: { en: "[Challenge]", de: "[Herausforderung]" },
        approach: { en: "[Solution]", de: "[Lösung]" },
        outcomePlaceholder: { en: "[Measured Outcome]", de: "[Messbares Ergebnis]" },
        isEuFunded: false,
      },
    },
  ],

  experts: [
    {
      id: "exp-ai-01",
      slug: "placeholder-expert-ai",
      displayName: "[Expert Name — AI & ML]",
      roleTitle: "Senior Expert",
      domain: { en: "Artificial Intelligence & ML", de: "Künstliche Intelligenz & ML" },
      domainKey: "ai-machine-learning",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]", "[Key achievement 2]"],
        de: ["[Erfolg 1]", "[Erfolg 2]"],
      },
      publications: {
        en: ["[Publication 1]", "[Publication 2]"],
        de: ["[Publikation 1]", "[Publikation 2]"],
      },
      languages: ["[Languages]"],
      externalLinks: [{ label: "[External link]", url: "#" }],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-hf-02",
      slug: "placeholder-expert-human-factors",
      displayName: "[Expert Name — Human Factors]",
      roleTitle: "Senior Expert",
      domain: { en: "Human Factors & Research", de: "Human Factors & Forschung" },
      domainKey: "human-factors",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]", "[Key achievement 2]"],
        de: ["[Erfolg 1]", "[Erfolg 2]"],
      },
      publications: {
        en: ["[Publication 1]"],
        de: ["[Publikation 1]"],
      },
      languages: ["[Languages]"],
      externalLinks: [{ label: "[External link]", url: "#" }],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-sec-03",
      slug: "placeholder-expert-cyber-security",
      displayName: "[Expert Name — Cyber Security]",
      roleTitle: "Senior Expert",
      domain: { en: "Cyber Security", de: "Cybersicherheit" },
      domainKey: "cyber-security",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]", "[Key achievement 2]"],
        de: ["[Erfolg 1]", "[Erfolg 2]"],
      },
      publications: {
        en: ["[Publication 1]"],
        de: ["[Publikation 1]"],
      },
      languages: ["[Languages]"],
      externalLinks: [],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-ed-04",
      slug: "placeholder-expert-edtech",
      displayName: "[Expert Name — EdTech]",
      roleTitle: "Associate Expert",
      domain: { en: "EdTech", de: "EdTech" },
      domainKey: "edtech",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]"],
        de: ["[Erfolg 1]"],
      },
      publications: {
        en: ["[Publication 1]"],
        de: ["[Publikation 1]"],
      },
      languages: ["[Languages]"],
      externalLinks: [],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-auto-05",
      slug: "placeholder-expert-automation",
      displayName: "[Expert Name — Automation]",
      roleTitle: "Senior Expert",
      domain: { en: "Automation", de: "Automatisierung" },
      domainKey: "automation",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]"],
        de: ["[Erfolg 1]"],
      },
      publications: {
        en: ["[Publication 1]"],
        de: ["[Publikation 1]"],
      },
      languages: ["[Languages]"],
      externalLinks: [],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-data-06",
      slug: "placeholder-expert-data-cloud",
      displayName: "[Expert Name — Data & Cloud]",
      roleTitle: "Associate Expert",
      domain: { en: "Data & Cloud", de: "Daten & Cloud" },
      domainKey: "data-cloud",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag 1]", "[Expertise tag 2]"],
      bio: {
        en: "[Expert biography — Annex A]",
        de: "[Experten-Biografie — Anhang A]",
      },
      pastProjects: [
        {
          title: { en: "[Past Project 1]", de: "[Referenzprojekt 1]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 2]", de: "[Referenzprojekt 2]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
        {
          title: { en: "[Past Project 3]", de: "[Referenzprojekt 3]" },
          sector: { en: "[Sector]", de: "[Branche]" },
          summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
        },
      ],
      keyAchievements: {
        en: ["[Key achievement 1]"],
        de: ["[Erfolg 1]"],
      },
      publications: {
        en: ["[Publication 1]"],
        de: ["[Publikation 1]"],
      },
      languages: ["[Languages]"],
      externalLinks: [],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "approved_published",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: true,
    },
    {
      id: "exp-draft-07",
      slug: "placeholder-expert-unapproved-draft",
      displayName: "[Draft Expert — Unapproved]",
      roleTitle: "Associate Expert",
      domain: { en: "Software Engineering", de: "Softwareentwicklung" },
      domainKey: "software-engineering",
      headline: {
        en: "[One-line headline]",
        de: "[Einzeilige Profil-Überschrift]",
      },
      expertiseTags: ["[Expertise tag]"],
      bio: {
        en: "[Unapproved draft profile]",
        de: "[Nicht freigegebenes Entwurfsprofil]",
      },
      pastProjects: [],
      keyAchievements: { en: [], de: [] },
      publications: { en: [], de: [] },
      languages: [],
      externalLinks: [],
      photoPlaceholderLabel: {
        en: "[Expert photo]",
        de: "[Expertenfoto]",
      },
      status: "profile_submitted",
      agreementSigned: true,
      officialEmailCreated: true,
      annexASubmitted: true,
      profileTextApproved: false,
      internalNotes: "Pending written profile approval.",
    },
  ],

  coreTeam: [
    {
      id: "core-1",
      namePlaceholder: "[Team Member 1 Name]",
      role: { en: "[Role]", de: "[Rolle]" },
      focus: { en: "[One-line focus]", de: "[Schwerpunkt]" },
      photoLabel: { en: "[Photo]", de: "[Foto]" },
    },
    {
      id: "core-2",
      namePlaceholder: "[Team Member 2 Name]",
      role: { en: "[Role]", de: "[Rolle]" },
      focus: { en: "[One-line focus]", de: "[Schwerpunkt]" },
      photoLabel: { en: "[Photo]", de: "[Foto]" },
    },
    {
      id: "core-3",
      namePlaceholder: "[Team Member 3 Name]",
      role: { en: "[Role]", de: "[Rolle]" },
      focus: { en: "[One-line focus]", de: "[Schwerpunkt]" },
      photoLabel: { en: "[Photo]", de: "[Foto]" },
    },
    {
      id: "core-4",
      namePlaceholder: "[Team Member 4 Name]",
      role: { en: "[Role]", de: "[Rolle]" },
      focus: { en: "[One-line focus]", de: "[Schwerpunkt]" },
      photoLabel: { en: "[Photo]", de: "[Foto]" },
    },
  ],

  partners: [
    {
      id: "p1",
      group: "university",
      namePlaceholder: { en: "[University Partner Logo]", de: "[Logo Hochschule]" },
    },
    {
      id: "p2",
      group: "university",
      namePlaceholder: { en: "[Research Partner Logo]", de: "[Logo Forschungspartner]" },
    },
    {
      id: "p3",
      group: "eu-consortium",
      namePlaceholder: { en: "[EU Consortium Logo]", de: "[Logo EU-Konsortium]" },
    },
    {
      id: "p4",
      group: "eu-consortium",
      namePlaceholder: { en: "[EU Consortium Logo]", de: "[Logo EU-Konsortium]" },
    },
    {
      id: "p5",
      group: "technology",
      namePlaceholder: { en: "[Technology Partner Logo]", de: "[Logo Technologiepartner]" },
    },
    {
      id: "p6",
      group: "technology",
      namePlaceholder: { en: "[Technology Partner Logo]", de: "[Logo Technologiepartner]" },
    },
    {
      id: "p7",
      group: "association",
      namePlaceholder: { en: "[Association Logo]", de: "[Logo Verband]" },
    },
    {
      id: "p8",
      group: "association",
      namePlaceholder: { en: "ESDST — Education Partner", de: "ESDST — Bildungspartner" },
    },
  ],

  insights: [
    {
      slug: "industry-report-placeholder",
      type: "report",
      title: { en: "[Industry Report Title]", de: "[Titel Branchenbericht]" },
      summary: { en: "[Report summary]", de: "[Zusammenfassung Bericht]" },
      body: {
        en: ["[Industry report overview]"],
        de: ["[Überblick Branchenbericht]"],
      },
      topic: { en: "[Topic]", de: "[Thema]" },
      topicSlug: "human-factors",
      industrySlug: "public-sector",
      publishedPlaceholder: "[Date]",
      authorPlaceholder: "[Author]",
      isGatedReport: true,
      isEuFunded: false,
      featuredOnHome: true,
      downloadLabel: {
        en: "[Report PDF]",
        de: "[Bericht PDF]",
      },
    },
    {
      slug: "expert-article-1-placeholder",
      type: "article",
      title: { en: "[Expert Article 1 Title]", de: "[Titel Fachartikel 1]" },
      summary: { en: "[Article summary]", de: "[Artikel-Zusammenfassung]" },
      body: {
        en: ["[Article content]"],
        de: ["[Artikelinhalt]"],
      },
      topic: { en: "[Topic]", de: "[Thema]" },
      topicSlug: "ai-machine-learning",
      industrySlug: "finance",
      publishedPlaceholder: "[Date]",
      authorPlaceholder: "[Expert Author]",
      isGatedReport: false,
      isEuFunded: false,
      featuredOnHome: true,
    },
    {
      slug: "expert-article-2-placeholder",
      type: "article",
      title: { en: "[Expert Article 2 Title]", de: "[Titel Fachartikel 2]" },
      summary: { en: "[Article summary]", de: "[Artikel-Zusammenfassung]" },
      body: {
        en: ["[Article content]"],
        de: ["[Artikelinhalt]"],
      },
      topic: { en: "[Topic]", de: "[Thema]" },
      topicSlug: "cyber-security",
      industrySlug: "telecom-it",
      publishedPlaceholder: "[Date]",
      authorPlaceholder: "[Expert Author]",
      isGatedReport: false,
      isEuFunded: false,
      featuredOnHome: true,
    },
    {
      slug: "research-eu-project-placeholder",
      type: "project-news",
      title: {
        en: "[Research / EU Project Title]",
        de: "[Titel Forschungs- / EU-Projekt]",
      },
      summary: { en: "[Project summary]", de: "[Projektzusammenfassung]" },
      body: {
        en: ["[Project details]"],
        de: ["[Projektdetails]"],
      },
      topic: { en: "[Topic]", de: "[Thema]" },
      topicSlug: "human-factors",
      industrySlug: "public-sector",
      publishedPlaceholder: "[Date]",
      authorPlaceholder: "[Author]",
      isGatedReport: false,
      isEuFunded: true,
      euGrantPlaceholder: "[EU Grant ID]",
      featuredOnHome: true,
    },
    {
      slug: "client-case-study-placeholder",
      type: "case-study",
      title: {
        en: "[Client Case Study Title]",
        de: "[Titel Kunden-Fallstudie]",
      },
      summary: {
        en: "[Case study summary]",
        de: "[Fallstudien-Zusammenfassung]",
      },
      body: {
        en: ["[Case study details]"],
        de: ["[Fallstudiendetails]"],
      },
      topic: { en: "[Topic]", de: "[Thema]" },
      topicSlug: "automation",
      industrySlug: "manufacturing",
      publishedPlaceholder: "[Date]",
      authorPlaceholder: "[Author]",
      isGatedReport: false,
      isEuFunded: false,
      featuredOnHome: true,
    },
  ],

  researchServices: [
    {
      id: "hf-research",
      number: "01",
      title: { en: "Human factors research", de: "Human-Factors-Forschung" },
      description: {
        en: "User studies, usability testing, workload and safety analysis, acceptance of AI and automation, from study design to results.",
        de: "Nutzerstudien, Usability-Tests, Belastungs- und Sicherheitsanalysen sowie Akzeptanzstudien zu KI und Automatisierung — vom Studiendesign bis zu den Ergebnissen.",
      },
      whatClientsGet: {
        en: "User studies, usability testing, workload and safety analysis, acceptance of AI and automation, from study design to results.",
        de: "Nutzerstudien, Usability-Tests, Belastungs- und Sicherheitsanalysen, Akzeptanz von KI und Automatisierung.",
      },
      referenceProject: {
        title: { en: "[Reference Project]", de: "[Referenzprojekt]" },
        summary: { en: "[Reference project summary]", de: "[Zusammenfassung Referenzprojekt]" },
        isEuFunded: false,
      },
      clientQuote: {
        quote: { en: "[Client quote]", de: "[Kundenzitat]" },
        attribution: { en: "[Client name & organisation]", de: "[Name & Organisation]" },
      },
    },
    {
      id: "concepts-prototypes",
      number: "02",
      title: {
        en: "Concepts, demonstrators & prototypes",
        de: "Konzepte, Demonstratoren & Prototypen",
      },
      description: {
        en: "User-centred designs, interactive prototypes and AI demonstrators that test ideas before full development.",
        de: "Nutzerzentrierte Konzepte, interaktive Prototypen und KI-Demonstratoren zum Testen von Ideen vor der Vollentwicklung.",
      },
      whatClientsGet: {
        en: "User-centred designs, interactive prototypes and AI demonstrators that test ideas before full development.",
        de: "Nutzerzentrierte Designs, interaktive Prototypen und KI-Demonstratoren.",
      },
      referenceProject: {
        title: { en: "[Reference Project]", de: "[Referenzprojekt]" },
        summary: { en: "[Reference project summary]", de: "[Zusammenfassung Referenzprojekt]" },
        isEuFunded: false,
      },
      clientQuote: {
        quote: { en: "[Client quote]", de: "[Kundenzitat]" },
        attribution: { en: "[Client name & organisation]", de: "[Name & Organisation]" },
      },
    },
    {
      id: "eu-knowledge-transfer",
      number: "03",
      title: {
        en: "Research projects & knowledge transfer",
        de: "Forschungsprojekte & Wissenstransfer",
      },
      description: {
        en: "EU-funded projects (as coordinator or partner), industry reports, consortium support, and moving research into practice.",
        de: "EU-geförderte Projekte (als Koordinator oder Partner), Branchenberichte, Konsortialunterstützung und Praxistransfer.",
      },
      whatClientsGet: {
        en: "EU-funded projects (as coordinator or partner), industry reports, consortium support, and moving research into practice.",
        de: "EU-geförderte Projekte (Koordinator oder Partner), Branchenberichte, Konsortialunterstützung und Praxistransfer.",
      },
      referenceProject: {
        title: { en: "[EU Reference Project]", de: "[EU-Referenzprojekt]" },
        summary: { en: "[Reference project summary]", de: "[Zusammenfassung Referenzprojekt]" },
        isEuFunded: true,
        euGrantPlaceholder: "[EU Grant ID]",
      },
      clientQuote: {
        quote: { en: "[Client quote]", de: "[Kundenzitat]" },
        attribution: { en: "[Partner name & organisation]", de: "[Partnername & Organisation]" },
      },
    },
  ],

  jobs: [
    {
      id: "job-1",
      slug: "open-role-1",
      title: { en: "[Open Role 1 Title]", de: "[Offene Stelle 1 Titel]" },
      location: { en: "[Location / Remote]", de: "[Standort / Remote]" },
      contractType: { en: "[Contract type]", de: "[Vertragsart]" },
      department: { en: "[Department]", de: "[Bereich]" },
      summary: { en: "[Short role summary]", de: "[Kurze Stellenbeschreibung]" },
      responsibilities: {
        en: ["[Responsibility 1]", "[Responsibility 2]"],
        de: ["[Aufgabe 1]", "[Aufgabe 2]"],
      },
      isOpen: true,
    },
    {
      id: "job-2",
      slug: "open-role-2",
      title: { en: "[Open Role 2 Title]", de: "[Offene Stelle 2 Titel]" },
      location: { en: "[Location / Remote]", de: "[Standort / Remote]" },
      contractType: { en: "[Contract type]", de: "[Vertragsart]" },
      department: { en: "[Department]", de: "[Bereich]" },
      summary: { en: "[Short role summary]", de: "[Kurze Stellenbeschreibung]" },
      responsibilities: {
        en: ["[Responsibility 1]", "[Responsibility 2]"],
        de: ["[Aufgabe 1]", "[Aufgabe 2]"],
      },
      isOpen: true,
    },
    {
      id: "job-3",
      slug: "open-role-3",
      title: { en: "[Open Role 3 Title]", de: "[Offene Stelle 3 Titel]" },
      location: { en: "[Location / Remote]", de: "[Standort / Remote]" },
      contractType: { en: "[Contract type]", de: "[Vertragsart]" },
      department: { en: "[Department]", de: "[Bereich]" },
      summary: { en: "[Short role summary]", de: "[Kurze Stellenbeschreibung]" },
      responsibilities: {
        en: ["[Responsibility 1]", "[Responsibility 2]"],
        de: ["[Aufgabe 1]", "[Aufgabe 2]"],
      },
      isOpen: true,
    },
  ],

  legalPages: [
    {
      slug: "impressum",
      title: { en: "Impressum", de: "Impressum" },
      subtitle: {
        en: "[Legal notice placeholder — for lawyer review]",
        de: "[Impressum Platzhalter — zur anwaltlichen Prüfung]",
      },
      reviewNotice: {
        en: "Placeholder legal page for a German company website — requires review by legal counsel before launch.",
        de: "Platzhalter-Rechtsseite für eine deutsche Unternehmenswebsite — vor Livegang anwaltlich prüfen lassen.",
      },
      sections: [
        {
          heading: { en: "Company & Registration", de: "Unternehmensangaben" },
          paragraphs: {
            en: [
              "[Company name & legal form]",
              "[Registered address]",
              "[Represented by]",
              "[Commercial register, court & VAT ID]",
            ],
            de: [
              "[Unternehmensname & Rechtsform]",
              "[Anschrift]",
              "[Vertretungsberechtigte Person(en)]",
              "[Handelsregister, Registergericht & USt-IdNr.]",
            ],
          },
        },
        {
          heading: { en: "Contact & Responsibility", de: "Kontakt & Verantwortlichkeit" },
          paragraphs: {
            en: [
              "[Email & telephone]",
              "[Person responsible for content]",
            ],
            de: [
              "[E-Mail & Telefon]",
              "[Inhaltlich verantwortliche Person]",
            ],
          },
        },
      ],
    },
    {
      slug: "privacy",
      title: { en: "Privacy Policy (GDPR)", de: "Datenschutzerklärung (DSGVO)" },
      subtitle: {
        en: "[GDPR privacy policy placeholder — for lawyer review]",
        de: "[DSGVO-Platzhalter — zur anwaltlichen Prüfung]",
      },
      reviewNotice: {
        en: "Placeholder GDPR policy — requires review by legal counsel before launch.",
        de: "Platzhalter-Datenschutzerklärung — vor Livegang anwaltlich prüfen lassen.",
      },
      sections: [
        {
          heading: { en: "Controller & Contact", de: "Verantwortlicher" },
          paragraphs: {
            en: ["[Controller entity & address]", "[Data Protection Officer contact]"],
            de: ["[Verantwortliche Stelle & Anschrift]", "[Datenschutzbeauftragter Kontakt]"],
          },
        },
        {
          heading: { en: "Data Processing & Retention", de: "Datenverarbeitung & Speicherdauer" },
          paragraphs: {
            en: [
              "[Details on enquiry forms (Forms 1–7, 10) routed to department inboxes and shared CRM]",
              "[Details on HR & Recruitment isolation (Forms 11–12) and 6-month retention]",
              "[Data subject rights under GDPR]",
            ],
            de: [
              "[Hinweise zu Anfrageformularen (Formulare 1–7, 10) und CRM]",
              "[Hinweise zur getrennten HR-Speicherung (Formulare 11–12) und 6-Monats-Löschfrist]",
              "[Betroffenenrechte nach DSGVO]",
            ],
          },
        },
      ],
    },
    {
      slug: "cookies",
      title: { en: "Cookie Settings", de: "Cookie-Einstellungen" },
      subtitle: {
        en: "Necessary, functional, analytics and marketing categories (all off by default except necessary).",
        de: "Notwendig, funktional, Analyse und Marketing (alle außer notwendig standardmäßig deaktiviert).",
      },
      reviewNotice: {
        en: "Placeholder cookie policy text — review with legal counsel alongside final analytics/marketing scripts.",
        de: "Platzhalter-Cookie-Richtlinie — vor Livegang mit finalen Diensten abstimmen.",
      },
      sections: [
        {
          heading: { en: "Cookie Categories", de: "Cookie-Kategorien" },
          paragraphs: {
            en: ["[Detailed cookie inventory for final audit]"],
            de: ["[Detailliertes Cookie-Verzeichnis für den Livegang]"],
          },
        },
      ],
    },
    {
      slug: "terms",
      title: { en: "Terms of Use", de: "Nutzungsbedingungen" },
      subtitle: {
        en: "[Terms of use placeholder — for lawyer review]",
        de: "[Nutzungsbedingungen Platzhalter — zur anwaltlichen Prüfung]",
      },
      reviewNotice: {
        en: "Placeholder Terms of Use — requires review by legal counsel before launch.",
        de: "Platzhalter-Nutzungsbedingungen — vor Livegang anwaltlich prüfen lassen.",
      },
      sections: [
        {
          heading: { en: "Terms", de: "Bedingungen" },
          paragraphs: {
            en: ["[Scope, intellectual property, liability and governing law clauses]"],
            de: ["[Geltungsbereich, Urheberrecht, Haftung und anwendbares Recht]"],
          },
        },
      ],
    },
    {
      slug: "accessibility",
      title: { en: "Accessibility statement", de: "Barrierefreiheitserklärung" },
      subtitle: {
        en: "[Accessibility statement placeholder — WCAG 2.1 AA]",
        de: "[Barrierefreiheitserklärung Platzhalter — WCAG 2.1 AA]",
      },
      reviewNotice: {
        en: "Update audit date and enforcement contact details before launch.",
        de: "Prüfdatum und Durchsetzungsstelle vor Livegang ergänzen.",
      },
      sections: [
        {
          heading: { en: "Compliance & Feedback", de: "Konformität & Feedback" },
          paragraphs: {
            en: [
              "[Accessibility compliance status and audit date]",
              "[Feedback contact and arbitration office]",
            ],
            de: [
              "[Stand der Vereinbarkeit und Prüfdatum]",
              "[Feedback-Kontakt und Schlichtungsstelle]",
            ],
          },
        },
      ],
    },
  ],
};

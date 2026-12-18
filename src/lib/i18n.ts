import type { Locale, LocalizedText } from "@/lib/cms/types";

export const SUPPORTED_LOCALES: Locale[] = ["en", "de"];
export const DEFAULT_LOCALE: Locale = "en";

export function normalizeLocale(input?: string | null): Locale {
  return input === "de" ? "de" : "en";
}

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export function tList(
  list: { en: string[]; de: string[] },
  locale: Locale
): string[] {
  return list[locale]?.length ? list[locale] : list.en;
}

export function localePath(locale: Locale, routePath: string): string {
  const clean = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (locale === "de") {
    return clean === "/" ? "/de" : `/de${clean}`;
  }
  return clean;
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/de") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  if (pathname.startsWith("/de/")) return pathname.slice(3);
  return pathname || "/";
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://omniintelli.ai";
}

export function getUiDictionary(locale: Locale) {
  if (locale === "de") {
    return {
      skipToContent: "Zum Hauptinhalt springen",
      utilityBanner: "OmniIntelli — Ein Venture von ESDST (European Studio of Data Science & Technology)",
      cmsLink: "CMS & CRM",
      supportLink: "Produktsupport",
      talkToExpert: "Mit Experten sprechen",
      talkToExpertAria: "Allgemeines Anfrageformular öffnen: Mit einem Experten sprechen",
      languageLabel: "Sprache wählen",
      navItems: [
        { label: "Startseite", href: "/", external: false },
        { label: "Human Factors & Forschung", href: "/human-factors-research", external: false },
        { label: "Produkte", href: "/products", external: false },
        { label: "Leistungen", href: "/services", external: false },
        { label: "Unsere Experten", href: "/experts", external: false },
        { label: "Karriere", href: "/careers", external: false },
        { label: "Branchen", href: "/industries", external: false },
        { label: "Über uns", href: "/about", external: false },
        { label: "Insights", href: "/insights", external: false },
        { label: "Kontakt", href: "/contact", external: false },
        {
          label: "Weiterbildung",
          href: "https://esdst.eu",
          external: true,
        },
      ],
      externalTrainingNote: "Externer Link zur ESDST School (esdst.eu)",
      home: {
        heroCtaPrimary: "Sprechen wir miteinander",
        heroCtaSecondary: "Unsere Arbeit entdecken",
        pillarsEyebrow: "Unser Portfolio",
        pillarsHeading: "Drei integrierte Säulen für vertrauenswürdige KI-Systeme",
        learnMore: "Mehr erfahren",
        trainingCardTitle: "Weiterbildung durch die ESDST School",
        expertiseEyebrow: "Kompetenzfelder",
        expertiseHeading: "Interdisziplinäre Tiefe aus Forschung und Entwicklung",
        viewAllExpertise: "Alle Kompetenzfelder ansehen",
        industriesEyebrow: "Branchen",
        industriesHeading: "Für regulierte und menschzentrierte Sektoren gebaut",
        viewIndustries: "Branchen ansehen",
        whyEyebrow: "Warum OmniIntelli",
        whyHeading: "Fundierte Forschung trifft produktionsreife Umsetzung",
        featuredEyebrow: "Ausgewählte Arbeiten",
        featuredHeading: "Forschung, Software und Praxiswirkung",
        readCase: "Fallstudie lesen",
        insightsEyebrow: "Aktuelle Insights",
        insightsHeading: "Branchenberichte und Fachbeiträge",
        downloadReport: "Bericht herunterladen",
        finalHeading: "Haben Sie ein Projekt, eine Frage oder eine Idee?",
        finalBody:
          "Schildern Sie uns Ihr Anliegen — das passende Team meldet sich innerhalb von zwei Arbeitstagen.",
        contactUs: "Kontakt aufnehmen",
      },
      footer: {
        ventureBadge: "Ein Venture von ESDST",
        visitEsdst: "ESDST School besuchen",
        navigationHeading: "Navigation",
        capabilitiesHeading: "Kompetenzen & Branchen",
        contactHeading: "Kontakt & Standort",
        legalHeading: "Rechtliches & Barrierefreiheit",
        impressum: "Impressum",
        privacy: "Datenschutzerklärung",
        cookieSettings: "Cookie-Einstellungen",
        terms: "Nutzungsbedingungen",
        accessibility: "Barrierefreiheitserklärung",
        copyright: "© 2026 OmniIntelli. Alle Rechte vorbehalten. Platzhalterangaben vor Livegang prüfen.",
      },
      cookies: {
        bannerTitle: "Cookie- & Datenschutzeinstellungen",
        bannerDescription:
          "Wir verwenden notwendige Cookies für den sicheren Betrieb der Website. Funktionale, Analyse- und Marketing-Cookies sind standardmäßig deaktiviert und werden erst nach Ihrer Einwilligung aktiviert.",
        acceptAll: "Alle akzeptieren",
        rejectAll: "Nur notwendige",
        customize: "Cookie-Einstellungen",
        savePreferences: "Auswahl speichern",
        close: "Schließen",
        alwaysActive: "Immer aktiv",
        categories: {
          necessary: {
            title: "Notwendig",
            description:
              "Erforderlich für Grundfunktionen wie Sprachwahl, Formularsicherheit (Spamschutz) und Speicherung dieser Cookie-Auswahl.",
          },
          functional: {
            title: "Funktional",
            description:
              "Speichert optionale Komfortfunktionen wie zuletzt gewählte Filter in Insights.",
          },
          analytics: {
            title: "Analyse",
            description:
              "Datenschutzfreundliche Reichweitenmessung zur Verbesserung von Seitenstruktur und Barrierefreiheit.",
          },
          marketing: {
            title: "Marketing",
            description:
              "Verfolgt Kampagnen-Referenzen zur Relevanzprüfung von Branchenberichten. Standardmäßig deaktiviert.",
          },
        },
      },
      forms: {
        requiredNote: "Mit * markierte Felder sind Pflichtfelder.",
        firstName: "Vorname",
        lastName: "Nachname",
        email: "E-Mail-Adresse",
        phone: "Telefon",
        organisation: "Organisation / Unternehmen",
        country: "Land",
        gdprConsent:
          "Ich willige in die Verarbeitung meiner Angaben gemäß der Datenschutzerklärung ein, um meine Anfrage zu bearbeiten.",
        newsletterOptIn:
          "Optional: Ich möchte Updates zu Forschungsberichten, Produkten und Insights von OmniIntelli erhalten.",
        extendedCvConsent:
          "Optional (HR/Recruiting): Ich stimme einer längeren Speicherung meiner Bewerbungsunterlagen über die regulären 6 Monate hinaus zu (bis auf Widerruf).",
        spamChallengeLabel: "Datenschutzfreundliche Sicherheitsfrage",
        submit: "Anfrage absenden",
        submitting: "Wird übermittelt...",
        privacyNoteHr:
          "Bewerbungsdaten und Lebensläufe (Formulare 11 & 12) gehen ausschließlich an HR/Recruiting, werden getrennt vom allgemeinen CRM gespeichert und nach 6 Monaten automatisch gelöscht, sofern keine längere Speicherung vereinbart wurde.",
        successTitle: "Anfrage erfolgreich übermittelt",
        referenceId: "Referenz-ID",
        routedTo: "Weitergeleitet an",
        sendAnother: "Weitere Nachricht senden",
      },
    };
  }

  return {
    skipToContent: "Skip to main content",
    utilityBanner: "OmniIntelli — An ESDST Venture (European Studio of Data Science & Technology)",
    cmsLink: "CMS & CRM",
    supportLink: "Product support",
    talkToExpert: "Talk to an expert",
    talkToExpertAria: "Open General Enquiry form to talk to an expert",
    languageLabel: "Choose language",
    navItems: [
      { label: "Home", href: "/", external: false },
      { label: "Human Factors & Research", href: "/human-factors-research", external: false },
      { label: "Products", href: "/products", external: false },
      { label: "Services", href: "/services", external: false },
      { label: "Our Experts", href: "/experts", external: false },
      { label: "Careers", href: "/careers", external: false },
      { label: "Industries", href: "/industries", external: false },
      { label: "About", href: "/about", external: false },
      { label: "Insights", href: "/insights", external: false },
      { label: "Contact", href: "/contact", external: false },
      {
        label: "Training",
        href: "https://esdst.eu",
        external: true,
      },
    ],
    externalTrainingNote: "External link to ESDST School (esdst.eu)",
    home: {
      heroCtaPrimary: "Let's talk",
      heroCtaSecondary: "Explore our work",
      pillarsEyebrow: "Core Pillars",
      pillarsHeading: "Three connected pillars from research to operations",
      learnMore: "Learn more",
      trainingCardTitle: "Training by ESDST School",
      expertiseEyebrow: "Expertise Areas",
      expertiseHeading: "Interdisciplinary specialists working as one team",
      viewAllExpertise: "View all expertise",
      industriesEyebrow: "Industries",
      industriesHeading: "Built for regulated and human-critical sectors",
      viewIndustries: "View industries",
      whyEyebrow: "Why OmniIntelli",
      whyHeading: "Evidence-based design, built for trustworthy deployment",
      featuredEyebrow: "Featured Work",
      featuredHeading: "Research, production software and client delivery",
      readCase: "Read the case",
      insightsEyebrow: "Latest Insights",
      insightsHeading: "Industry reports and specialist articles",
      downloadReport: "Download report",
      finalHeading: "Have a project, a question or an idea?",
      finalBody:
        "Tell us what you need and the right team will reply within two working days.",
      contactUs: "Contact us",
    },
    footer: {
      ventureBadge: "An ESDST venture",
      visitEsdst: "Visit ESDST School",
      navigationHeading: "Navigation",
      capabilitiesHeading: "Expertise & Sectors",
      contactHeading: "Contact & Office",
      legalHeading: "Legal & Compliance",
      impressum: "Impressum",
      privacy: "Privacy Policy",
      cookieSettings: "Cookie Settings",
      terms: "Terms of Use",
      accessibility: "Accessibility statement",
      copyright:
        "© 2026 OmniIntelli. All rights reserved. Placeholder details marked TBC pending pre-launch confirmation.",
    },
    cookies: {
      bannerTitle: "Cookie & privacy preferences",
      bannerDescription:
        "We use strictly necessary cookies so this site works reliably. Functional, analytics and marketing categories stay off by default unless you choose to enable them.",
      acceptAll: "Accept all",
      rejectAll: "Reject non-essential",
      customize: "Cookie settings",
      savePreferences: "Save preferences",
      close: "Close",
      alwaysActive: "Always active",
      categories: {
        necessary: {
          title: "Necessary",
          description:
            "Essential for language routing, form spam protection and remembering your cookie preferences.",
        },
        functional: {
          title: "Functional",
          description:
            "Remembers optional interface preferences such as insight topic filters.",
        },
        analytics: {
          title: "Analytics",
          description:
            "Privacy-friendly usage insights to improve navigation clarity and WCAG accessibility.",
        },
        marketing: {
          title: "Marketing",
          description:
            "Tracks campaign referrals for report downloads and partnership outreach. Off by default.",
        },
      },
    },
    forms: {
      requiredNote: "Fields marked * are required.",
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      organisation: "Organisation",
      country: "Country",
      gdprConsent:
        "I consent to OmniIntelli processing my data in accordance with the Privacy Policy to respond to this enquiry.",
      newsletterOptIn:
        "Optional: send me occasional updates on industry reports, research findings and product releases.",
      extendedCvConsent:
        "Optional (HR / Recruitment): I agree to OmniIntelli keeping my CV and application data beyond the standard 6-month retention period until I withdraw consent.",
      spamChallengeLabel: "Privacy-friendly verification",
      submit: "Submit",
      submitting: "Submitting...",
      privacyNoteHr:
        "CVs and application data (forms 11 & 12) go solely to HR / Recruitment, are stored separately from the commercial CRM, and are automatically deleted after 6 months unless you opt into longer storage.",
      successTitle: "Submission received",
      referenceId: "Reference ID",
      routedTo: "Routed to",
      sendAnother: "Send another enquiry",
    },
  };
}

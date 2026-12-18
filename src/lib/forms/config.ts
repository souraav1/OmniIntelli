import type { Locale, LocalizedText } from "@/lib/cms/types";

export type FormNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 10 | 11 | 12;

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "textarea"
  | "select"
  | "multiselect"
  | "radio"
  | "file"
  | "number"
  | "date"
  | "url";

export interface FieldOption {
  value: string;
  label: LocalizedText;
}

export interface ExtraFieldDef {
  name: string;
  type: FieldType;
  required?: boolean;
  label: LocalizedText;
  placeholder?: LocalizedText;
  options?: FieldOption[];
  accept?: string;
  readOnlyWhenPrefilled?: boolean;
}

export interface FormDefinition {
  formNumber: FormNumber;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  department: string;
  inboxEmail: string;
  replyTimeDays: 1 | 2;
  isHrIsolated: boolean;
  extraFields: ExtraFieldDef[];
}

export const INDUSTRY_OPTIONS: FieldOption[] = [
  { value: "public-sector", label: { en: "Public sector & government", de: "Öffentlicher Sektor & Verwaltung" } },
  { value: "education", label: { en: "Education", de: "Bildung & Hochschulen" } },
  { value: "healthcare", label: { en: "Healthcare", de: "Gesundheitswesen" } },
  { value: "manufacturing", label: { en: "Manufacturing & industry", de: "Produktion & Industrie" } },
  { value: "finance", label: { en: "Finance & insurance", de: "Finanzen & Versicherungen" } },
  { value: "energy-mobility", label: { en: "Energy & mobility", de: "Energie & Mobilität" } },
  { value: "telecom-it", label: { en: "Telecom & IT", de: "Telekommunikation & IT" } },
  { value: "other", label: { en: "Other sector", de: "Sonstige Branche" } },
];

export const PRODUCT_OPTIONS: FieldOption[] = [
  {
    value: "knowledge-assistant",
    label: {
      en: "AI assistants & agents — [Product Name]",
      de: "KI-Assistenten & Agenten — [Produktname]",
    },
  },
  {
    value: "adaptive-training-platform",
    label: {
      en: "Learning platforms (EdTech) — [Product Name]",
      de: "Lernplattformen (EdTech) — [Produktname]",
    },
  },
  {
    value: "ai-risk-compliance-dashboard",
    label: {
      en: "Security & compliance — [Product Name]",
      de: "Sicherheit & Compliance — [Produktname]",
    },
  },
  {
    value: "process-automation-suite",
    label: {
      en: "Automation tools — [Product Name]",
      de: "Automatisierungstools — [Produktname]",
    },
  },
  {
    value: "insight-reporting-platform",
    label: {
      en: "Data & analytics — [Product Name]",
      de: "Daten & Analytik — [Produktname]",
    },
  },
];

export const SERVICE_LINE_OPTIONS: FieldOption[] = [
  { value: "ai-strategy-advisory", label: { en: "AI strategy & advisory", de: "KI-Strategie & Beratung" } },
  { value: "software-ai-engineering", label: { en: "Software & AI engineering", de: "Software- & KI-Engineering" } },
  { value: "cyber-security", label: { en: "Cyber security", de: "Cybersicherheit" } },
  { value: "automation-integration", label: { en: "Automation & integration", de: "Automatisierung & Integration" } },
  { value: "data-services", label: { en: "Data services", de: "Datendienste" } },
  { value: "digital-learning-edtech", label: { en: "Digital learning (EdTech) services", de: "Digitales Lernen (EdTech)" } },
];

export const EXPERTISE_MULTI_OPTIONS: FieldOption[] = [
  { value: "ai-ml", label: { en: "AI & Machine Learning", de: "KI & Maschinelles Lernen" } },
  { value: "human-factors", label: { en: "Human Factors & UX", de: "Human Factors & UX" } },
  { value: "cyber-security", label: { en: "Cyber Security", de: "Cybersicherheit" } },
  { value: "edtech", label: { en: "EdTech", de: "EdTech" } },
  { value: "automation", label: { en: "Automation", de: "Automatisierung" } },
  { value: "data-cloud", label: { en: "Data & Cloud", de: "Daten & Cloud" } },
  { value: "software-engineering", label: { en: "Software Engineering", de: "Softwareentwicklung" } },
];

export const FORM_DEFINITIONS: Record<FormNumber, FormDefinition> = {
  1: {
    formNumber: 1,
    slug: "general-enquiry",
    title: { en: "General enquiry", de: "Allgemeine Anfrage" },
    subtitle: {
      en: "Tell us what you need and the right team will reply within two working days.",
      de: "Schildern Sie uns Ihr Anliegen — das passende Team antwortet innerhalb von zwei Arbeitstagen.",
    },
    department: "Front desk",
    inboxEmail: "info@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "topic",
        type: "select",
        required: true,
        label: { en: "Topic", de: "Thema" },
        options: [
          { value: "R&D", label: { en: "Human Factors & R&D", de: "Human Factors & Forschung" } },
          { value: "Products", label: { en: "Products", de: "Produkte" } },
          { value: "Services", label: { en: "Services", de: "Leistungen" } },
          { value: "Training", label: { en: "Training (ESDST School routing)", de: "Weiterbildung (ESDST School)" } },
          { value: "Recruitment", label: { en: "Recruitment & Experts", de: "Recruiting & Experten" } },
          { value: "Other", label: { en: "Other", de: "Sonstiges" } },
        ],
      },
      {
        name: "message",
        type: "textarea",
        required: true,
        label: { en: "Message", de: "Nachricht" },
        placeholder: {
          en: "How can our team help?",
          de: "Wie können wir Sie unterstützen?",
        },
      },
      {
        name: "referralSource",
        type: "text",
        required: false,
        label: { en: "How did you hear about us?", de: "Wie sind Sie auf uns aufmerksam geworden?" },
      },
    ],
  },
  2: {
    formNumber: 2,
    slug: "research-partnership",
    title: {
      en: "Research partnership enquiry",
      de: "Anfrage Forschungspartnerschaft",
    },
    subtitle: {
      en: "For universities, research institutes and consortium partners planning EU or national proposals.",
      de: "Für Hochschulen, Forschungsinstitute und Konsortialpartner bei EU- oder nationalen Anträgen.",
    },
    department: "R&D",
    inboxEmail: "research@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "organisationType",
        type: "select",
        required: true,
        label: { en: "Organisation type", de: "Organisationstyp" },
        options: [
          { value: "university", label: { en: "University", de: "Hochschule / Universität" } },
          { value: "research-institute", label: { en: "Research institute", de: "Forschungsinstitut" } },
          { value: "company", label: { en: "Company", de: "Unternehmen" } },
          { value: "public-body", label: { en: "Public body", de: "Öffentliche Einrichtung" } },
          { value: "ngo", label: { en: "NGO", de: "NGO / Gemeinnützig" } },
        ],
      },
      {
        name: "fundingProgramme",
        type: "select",
        required: false,
        label: { en: "Funding programme", de: "Förderprogramm" },
        options: [
          { value: "Horizon Europe", label: { en: "Horizon Europe", de: "Horizon Europe" } },
          { value: "Digital Europe", label: { en: "Digital Europe", de: "Digital Europe" } },
          { value: "Erasmus+", label: { en: "Erasmus+", de: "Erasmus+" } },
          { value: "National", label: { en: "National programme", de: "Nationales Förderprogramm" } },
          { value: "Other", label: { en: "Other", de: "Sonstiges" } },
        ],
      },
      {
        name: "callIdDeadline",
        type: "text",
        required: false,
        label: { en: "Call ID / deadline", de: "Call-ID / Einreichungsfrist" },
      },
      {
        name: "proposedRole",
        type: "select",
        required: false,
        label: { en: "Proposed role for OmniIntelli", de: "Vorgesehene Rolle für OmniIntelli" },
        options: [
          { value: "coordinator", label: { en: "Coordinator", de: "Koordinator" } },
          { value: "partner", label: { en: "Consortium partner", de: "Konsortialpartner" } },
          { value: "subcontractor", label: { en: "Subcontractor", de: "Unterauftragnehmer" } },
        ],
      },
      {
        name: "researchTopic",
        type: "text",
        required: true,
        label: { en: "Research topic", de: "Forschungsthema" },
      },
      {
        name: "projectIdea",
        type: "textarea",
        required: true,
        label: { en: "Short project idea", de: "Kurze Projektidee" },
      },
      {
        name: "attachment",
        type: "file",
        required: false,
        label: { en: "Concept note (PDF)", de: "Konzeptpapier (PDF)" },
        accept: ".pdf,.doc,.docx",
      },
    ],
  },
  3: {
    formNumber: 3,
    slug: "report-download",
    title: { en: "Report download", de: "Bericht herunterladen" },
    subtitle: {
      en: "Request access to our industry research brief and related findings.",
      de: "Fordern Sie den Zugang zu unserem Branchenbericht an.",
    },
    department: "R&D / Marketing",
    inboxEmail: "research@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "jobTitle",
        type: "text",
        required: false,
        label: { en: "Job title", de: "Position / Titel" },
      },
      {
        name: "industry",
        type: "select",
        required: true,
        label: { en: "Industry", de: "Branche" },
        options: INDUSTRY_OPTIONS,
      },
      {
        name: "reportSelected",
        type: "text",
        required: true,
        label: { en: "Report selected", de: "Ausgewählter Bericht" },
        readOnlyWhenPrefilled: true,
      },
    ],
  },
  4: {
    formNumber: 4,
    slug: "custom-research",
    title: { en: "Custom research request", de: "Individuelle Forschungsanfrage" },
    subtitle: {
      en: "Commission user studies, usability benchmarks, acceptance research or bespoke reports.",
      de: "Beauftragen Sie Nutzerstudien, Usability-Benchmarks oder maßgeschneiderte Analysen.",
    },
    department: "R&D",
    inboxEmail: "research@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "researchQuestion",
        type: "textarea",
        required: true,
        label: { en: "Research question", de: "Forschungsfrage" },
      },
      {
        name: "industry",
        type: "select",
        required: true,
        label: { en: "Industry", de: "Branche" },
        options: INDUSTRY_OPTIONS,
      },
      {
        name: "deliverable",
        type: "select",
        required: false,
        label: { en: "Deliverable", de: "Gewünschtes Ergebnis" },
        options: [
          { value: "report", label: { en: "Research report", de: "Forschungsbericht" } },
          { value: "study", label: { en: "User / usability study", de: "Nutzer- / Usability-Studie" } },
          { value: "survey", label: { en: "Empirical survey", de: "Empirische Befragung" } },
          { value: "benchmark", label: { en: "System benchmark", de: "System-Benchmark" } },
        ],
      },
      {
        name: "desiredTimeline",
        type: "text",
        required: false,
        label: { en: "Desired timeline", de: "Gewünschter Zeitrahmen" },
      },
      {
        name: "budgetRange",
        type: "select",
        required: false,
        label: { en: "Budget range", de: "Budgetrahmen" },
        options: [
          { value: "under-15k", label: { en: "Under €15,000", de: "Unter 15.000 €" } },
          { value: "15k-40k", label: { en: "€15,000 – €40,000", de: "15.000 € – 40.000 €" } },
          { value: "40k-100k", label: { en: "€40,000 – €100,000", de: "40.000 € – 100.000 €" } },
          { value: "100k-plus", label: { en: "Above €100,000", de: "Über 100.000 €" } },
        ],
      },
    ],
  },
  5: {
    formNumber: 5,
    slug: "demo-request",
    title: { en: "Request a demo", de: "Demo anfordern" },
    subtitle: {
      en: "See how our software integrates safely into your organisation.",
      de: "Erfahren Sie in einer Live-Demo, wie unsere Software sicher in Ihrer Organisation läuft.",
    },
    department: "Products",
    inboxEmail: "sales@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "productOfInterest",
        type: "select",
        required: true,
        label: { en: "Product of interest", de: "Gewünschtes Produkt" },
        options: PRODUCT_OPTIONS,
      },
      {
        name: "jobTitle",
        type: "text",
        required: true,
        label: { en: "Job title", de: "Position / Rolle" },
      },
      {
        name: "companySize",
        type: "select",
        required: false,
        label: { en: "Company size", de: "Organisationsgröße" },
        options: [
          { value: "1-50", label: { en: "1–50 staff", de: "1–50 Mitarbeitende" } },
          { value: "51-250", label: { en: "51–250 staff", de: "51–250 Mitarbeitende" } },
          { value: "251-1000", label: { en: "251–1,000 staff", de: "251–1.000 Mitarbeitende" } },
          { value: "1000+", label: { en: "1,000+ staff", de: "Über 1.000 Mitarbeitende" } },
        ],
      },
      {
        name: "useCase",
        type: "textarea",
        required: true,
        label: { en: "Use case", de: "Anwendungsfall" },
      },
      {
        name: "preferredDemoDateTime",
        type: "text",
        required: false,
        label: {
          en: "Preferred demo date and time",
          de: "Wunschtermin für die Demo",
        },
        placeholder: {
          en: "e.g. Tuesdays 10:00–12:00 CET",
          de: "z. B. dienstags 10:00–12:00 Uhr MEZ",
        },
      },
    ],
  },
  6: {
    formNumber: 6,
    slug: "product-support",
    title: { en: "Product support request", de: "Produktsupport anfragen" },
    subtitle: {
      en: "Client area support — our product support team responds within one working day.",
      de: "Support im Kundenbereich — unser Team antwortet innerhalb eines Arbeitstages.",
    },
    department: "Products",
    inboxEmail: "support@omniintelli.ai",
    replyTimeDays: 1,
    isHrIsolated: false,
    extraFields: [
      {
        name: "product",
        type: "select",
        required: true,
        label: { en: "Product", de: "Produkt" },
        options: PRODUCT_OPTIONS,
      },
      {
        name: "customerId",
        type: "text",
        required: false,
        label: { en: "Licence / customer ID", de: "Lizenz- / Kunden-ID" },
      },
      {
        name: "issueType",
        type: "select",
        required: true,
        label: { en: "Issue type", de: "Anliegen" },
        options: [
          { value: "bug", label: { en: "Bug / technical issue", de: "Fehler / Technisches Problem" } },
          { value: "access", label: { en: "Access & permissions", de: "Zugriff & Berechtigungen" } },
          { value: "billing", label: { en: "Billing & licence", de: "Abrechnung & Lizenz" } },
          { value: "feature-request", label: { en: "Feature request", de: "Funktionswunsch" } },
        ],
      },
      {
        name: "priority",
        type: "select",
        required: false,
        label: { en: "Priority", de: "Priorität" },
        options: [
          { value: "normal", label: { en: "Normal", de: "Normal" } },
          { value: "high", label: { en: "High", de: "Hoch" } },
          { value: "critical", label: { en: "Critical (production blocked)", de: "Kritisch (Betrieb blockiert)" } },
          { value: "low", label: { en: "Low", de: "Niedrig" } },
        ],
      },
      {
        name: "description",
        type: "textarea",
        required: true,
        label: { en: "Description", de: "Beschreibung" },
      },
      {
        name: "screenshot",
        type: "file",
        required: false,
        label: { en: "Screenshot upload", de: "Screenshot hochladen" },
        accept: ".png,.jpg,.jpeg,.webp,.pdf",
      },
    ],
  },
  7: {
    formNumber: 7,
    slug: "project-enquiry",
    title: {
      en: "Project enquiry / request a proposal",
      de: "Projektanfrage / Angebot anfordern",
    },
    subtitle: {
      en: "Outline your scope and we will connect you with the right engineering and advisory leads.",
      de: "Beschreiben Sie Ihr Vorhaben — wir verbinden Sie mit den passenden Fachleitungen.",
    },
    department: "Services",
    inboxEmail: "projects@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "serviceLine",
        type: "multiselect",
        required: true,
        label: { en: "Service line(s)", de: "Leistungsbereich(e)" },
        options: SERVICE_LINE_OPTIONS,
      },
      {
        name: "industry",
        type: "select",
        required: true,
        label: { en: "Industry", de: "Branche" },
        options: INDUSTRY_OPTIONS,
      },
      {
        name: "projectDescription",
        type: "textarea",
        required: true,
        label: { en: "Project description", de: "Projektbeschreibung" },
      },
      {
        name: "currentStage",
        type: "select",
        required: false,
        label: { en: "Current stage", de: "Aktueller Stand" },
        options: [
          { value: "idea", label: { en: "Idea", de: "Idee" } },
          { value: "planning", label: { en: "Planning", de: "Planung" } },
          { value: "in-progress", label: { en: "In progress", de: "Laufendes Projekt" } },
        ],
      },
      {
        name: "timeline",
        type: "text",
        required: false,
        label: { en: "Target timeline", de: "Zeitplan" },
      },
      {
        name: "budgetRange",
        type: "select",
        required: false,
        label: { en: "Budget range", de: "Budgetrahmen" },
        options: [
          { value: "under-25k", label: { en: "Under €25,000", de: "Unter 25.000 €" } },
          { value: "25k-75k", label: { en: "€25,000 – €75,000", de: "25.000 € – 75.000 €" } },
          { value: "75k-200k", label: { en: "€75,000 – €200,000", de: "75.000 € – 200.000 €" } },
          { value: "200k-plus", label: { en: "€200,000+", de: "Über 200.000 €" } },
        ],
      },
      {
        name: "attachments",
        type: "file",
        required: false,
        label: { en: "Attachments (RFP, brief)", de: "Anhänge (Ausschreibung, Briefing)" },
        accept: ".pdf,.doc,.docx,.txt",
      },
    ],
  },
  10: {
    formNumber: 10,
    slug: "talent-request",
    title: {
      en: "Talent request (for employers)",
      de: "Fachkräfte anfragen (für Unternehmen)",
    },
    subtitle: {
      en: "Request vetted specialists for permanent roles, contract mandates or dedicated teams.",
      de: "Finden Sie geprüfte Spezialisten für Festanstellung, Projektverträge oder dedizierte Teams.",
    },
    department: "Recruitment",
    inboxEmail: "talent@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: false,
    extraFields: [
      {
        name: "roleTitle",
        type: "text",
        required: true,
        label: { en: "Role title", de: "Gesuchte Rolle" },
      },
      {
        name: "expertiseArea",
        type: "select",
        required: true,
        label: { en: "Expertise area", de: "Fachgebiet" },
        options: [
          { value: "AI", label: { en: "AI & Machine Learning", de: "KI & ML" } },
          { value: "Cyber Security", label: { en: "Cyber Security", de: "Cybersicherheit" } },
          { value: "EdTech", label: { en: "EdTech", de: "EdTech" } },
          { value: "Automation", label: { en: "Automation", de: "Automatisierung" } },
          { value: "Data", label: { en: "Data & Cloud", de: "Daten & Cloud" } },
          { value: "Software", label: { en: "Software Engineering", de: "Softwareentwicklung" } },
          { value: "Other", label: { en: "Other", de: "Sonstiges" } },
        ],
      },
      {
        name: "engagementType",
        type: "select",
        required: true,
        label: { en: "Engagement type", de: "Einsatzmodell" },
        options: [
          { value: "permanent", label: { en: "Permanent placement", de: "Festanstellung" } },
          { value: "contract", label: { en: "Contract specialist", de: "Befristeter Vertrag" } },
          { value: "freelance", label: { en: "Freelance expert", de: "Freiberuflicher Experte" } },
          { value: "team", label: { en: "Dedicated project team", de: "Dediziertes Projektteam" } },
        ],
      },
      {
        name: "seniority",
        type: "select",
        required: false,
        label: { en: "Seniority", de: "Erfahrungsstufe" },
        options: [
          { value: "mid", label: { en: "Mid-level", de: "Mid-Level" } },
          { value: "senior", label: { en: "Senior", de: "Senior" } },
          { value: "lead", label: { en: "Lead / Principal", de: "Lead / Principal" } },
        ],
      },
      {
        name: "numberOfPositions",
        type: "number",
        required: false,
        label: { en: "Number of positions", de: "Anzahl Positionen" },
      },
      {
        name: "startDate",
        type: "date",
        required: false,
        label: { en: "Target start date", de: "Gewünschtes Startdatum" },
      },
      {
        name: "locationRemote",
        type: "text",
        required: false,
        label: { en: "Location / remote policy", de: "Einsatzort / Remote-Regelung" },
      },
      {
        name: "jobDescriptionFile",
        type: "file",
        required: false,
        label: { en: "Job description upload", de: "Stellenbeschreibung hochladen" },
        accept: ".pdf,.doc,.docx",
      },
    ],
  },
  11: {
    formNumber: 11,
    slug: "expert-network-application",
    title: {
      en: "Expert network application",
      de: "Bewerbung Expertennetzwerk",
    },
    subtitle: {
      en: "Apply to collaborate on research projects, client mandates and ESDST training programmes.",
      de: "Bewerben Sie sich für Forschungsprojekte, Kundenmandate und Trainingsprogramme.",
    },
    department: "HR / Recruitment (Expert Network)",
    inboxEmail: "experts@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: true,
    extraFields: [
      {
        name: "expertiseAreas",
        type: "multiselect",
        required: true,
        label: { en: "Expertise areas", de: "Fachgebiete" },
        options: EXPERTISE_MULTI_OPTIONS,
      },
      {
        name: "yearsExperience",
        type: "number",
        required: true,
        label: { en: "Years of experience", de: "Jahre Berufserfahrung" },
      },
      {
        name: "roleSought",
        type: "select",
        required: false,
        label: { en: "Role sought", de: "Angestrebte Rolle" },
        options: [
          { value: "consultant", label: { en: "Consultant", de: "Berater" } },
          { value: "trainer", label: { en: "Trainer / Lecturer", de: "Trainer / Dozent" } },
          { value: "researcher", label: { en: "Researcher", de: "Forscher" } },
          { value: "developer", label: { en: "Developer / Architect", de: "Entwickler / Architekt" } },
        ],
      },
      {
        name: "availabilityDays",
        type: "text",
        required: false,
        label: { en: "Availability (days per month)", de: "Verfügbarkeit (Tage pro Monat)" },
      },
      {
        name: "dailyRateRange",
        type: "text",
        required: false,
        label: { en: "Daily rate range (EUR)", de: "Tagessatzrahmen (EUR)" },
      },
      {
        name: "linkedinUrl",
        type: "url",
        required: false,
        label: { en: "LinkedIn URL", de: "LinkedIn-Profil" },
      },
      {
        name: "cvUpload",
        type: "file",
        required: true,
        label: { en: "CV upload", de: "Lebenslauf (CV)" },
        accept: ".pdf,.doc,.docx",
      },
      {
        name: "languages",
        type: "text",
        required: false,
        label: { en: "Working languages", de: "Arbeitssprachen" },
      },
      {
        name: "shortBio",
        type: "textarea",
        required: true,
        label: { en: "Short bio", de: "Kurzprofil / Bio" },
      },
    ],
  },
  12: {
    formNumber: 12,
    slug: "job-application",
    title: { en: "Job application", de: "Stellenbewerbung" },
    subtitle: {
      en: "Apply for an open role at OmniIntelli or submit an open application.",
      de: "Bewerben Sie sich auf eine offene Stelle bei OmniIntelli oder initiativ.",
    },
    department: "HR / Careers",
    inboxEmail: "careers@omniintelli.ai",
    replyTimeDays: 2,
    isHrIsolated: true,
    extraFields: [
      {
        name: "position",
        type: "text",
        required: true,
        label: { en: "Position", de: "Position" },
        placeholder: {
          en: "Open application",
          de: "Initiativbewerbung",
        },
      },
      {
        name: "cvUpload",
        type: "file",
        required: true,
        label: { en: "CV upload", de: "Lebenslauf (CV)" },
        accept: ".pdf,.doc,.docx",
      },
      {
        name: "coverLetter",
        type: "textarea",
        required: false,
        label: { en: "Cover letter", de: "Anschreiben" },
      },
      {
        name: "portfolioUrl",
        type: "url",
        required: false,
        label: { en: "LinkedIn / portfolio URL", de: "LinkedIn / Portfolio-URL" },
      },
      {
        name: "earliestStartDate",
        type: "date",
        required: false,
        label: { en: "Earliest start date", de: "Frühestmöglicher Eintritt" },
      },
      {
        name: "salaryExpectation",
        type: "text",
        required: false,
        label: { en: "Salary expectation", de: "Gehaltsvorstellung" },
      },
      {
        name: "euWorkPermit",
        type: "radio",
        required: false,
        label: { en: "Work permit for the EU", de: "Arbeitserlaubnis für die EU" },
        options: [
          { value: "yes", label: { en: "Yes", de: "Ja" } },
          { value: "no", label: { en: "No", de: "Nein" } },
        ],
      },
    ],
  },
};

export function getFormDefinition(formNumber: FormNumber): FormDefinition {
  return FORM_DEFINITIONS[formNumber];
}

export function getReplyPromiseText(
  replyTimeDays: 1 | 2,
  locale: Locale
): string {
  if (locale === "de") {
    return replyTimeDays === 1
      ? "Unser Produktsupport antwortet innerhalb eines Arbeitstages."
      : "Das zuständige Team antwortet innerhalb von zwei Arbeitstagen.";
  }
  return replyTimeDays === 1
    ? "Our product support team will reply within one working day."
    : "The right team will reply within two working days.";
}

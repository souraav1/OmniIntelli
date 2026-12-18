export type Locale = "en" | "de";

export interface LocalizedText {
  en: string;
  de: string;
}

export interface LocalizedList {
  en: string[];
  de: string[];
}

export type TaglineKey =
  | "people_ai"
  | "intelligence_connected"
  | "research_build"
  | "human_results";

export interface WhyStat {
  id: string;
  figurePlaceholder: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ValueCard {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SiteConfig {
  brandName: string;
  domainStatusNote: LocalizedText;
  activeTaglineKey: TaglineKey;
  taglines: Record<TaglineKey, LocalizedText>;
  heroHeadline: LocalizedText;
  heroBody: LocalizedText;
  positioning: LocalizedText;
  mission: LocalizedText;
  vision: LocalizedText;
  esdstSchoolUrl: string;
  esdstTrainingLine: LocalizedText;
  address: LocalizedText;
  email: string;
  phone: string;
  replyTimeEnquiry: LocalizedText;
  replyTimeSupport: LocalizedText;
  euFundingAcknowledgement: LocalizedText;
  whyOmniStats: WhyStat[];
  values: ValueCard[];
}

export interface ProductItem {
  slug: string;
  categorySlug: string;
  category: LocalizedText;
  name: LocalizedText;
  placeholderBadge: LocalizedText;
  tagline: LocalizedText;
  problemSolved: LocalizedText;
  keyFeatures: LocalizedList;
  whoItIsFor: LocalizedText;
  integrations: LocalizedList;
  securityAndProtection: LocalizedText;
  pricingModel: LocalizedText;
  mediaPlaceholderCaption: LocalizedText;
  imageUrl?: string;
  relatedIndustries: string[];
  relatedServices: string[];
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: LocalizedText;
  shortSummary: LocalizedText;
  overview: LocalizedText;
  whatClientsGet: LocalizedList;
  deliverables: LocalizedList;
  typicalEngagement: LocalizedText;
  relatedProducts: string[];
  relatedIndustries: string[];
}

export interface ExpertiseAreaItem {
  slug: string;
  title: LocalizedText;
  shortSummary: LocalizedText;
  whatWeCover: LocalizedList;
  keyCapabilities: LocalizedList;
  relatedProductSlugs: string[];
  relatedServiceSlugs: string[];
  relatedIndustrySlugs: string[];
}

export interface IndustryCaseStudy {
  title: LocalizedText;
  clientPlaceholder: LocalizedText;
  challenge: LocalizedText;
  approach: LocalizedText;
  outcomePlaceholder: LocalizedText;
  isEuFunded: boolean;
  euGrantPlaceholder?: string;
}

export interface IndustryItem {
  slug: string;
  title: LocalizedText;
  shortNeeds: LocalizedText;
  challenges: LocalizedList;
  howWeHelp: LocalizedText;
  linkedProductSlugs: string[];
  linkedServiceSlugs: string[];
  linkedExpertiseSlugs: string[];
  caseStudy: IndustryCaseStudy;
}

export type ExpertOnboardingStatus =
  | "invited"
  | "agreement_signed"
  | "email_provisioned"
  | "profile_submitted"
  | "approved_published";

export interface ExpertPastProject {
  title: LocalizedText;
  sector: LocalizedText;
  summary: LocalizedText;
}

export interface ExpertProfile {
  id: string;
  slug: string;
  displayName: string;
  roleTitle: "Senior Expert" | "Associate Expert";
  domain: LocalizedText;
  domainKey: string;
  headline: LocalizedText;
  expertiseTags: string[];
  bio: LocalizedText;
  pastProjects: ExpertPastProject[];
  keyAchievements: LocalizedList;
  publications: LocalizedList;
  languages: string[];
  externalLinks: { label: string; url: string }[];
  photoPlaceholderLabel: LocalizedText;
  imageUrl?: string;
  status: ExpertOnboardingStatus;
  agreementSigned: boolean;
  officialEmailCreated: boolean;
  annexASubmitted: boolean;
  profileTextApproved: boolean;
  internalNotes?: string;
}

export type PublicExpertProfile = Omit<
  ExpertProfile,
  "internalNotes" | "officialEmailCreated"
>;

export interface CoreTeamMember {
  id: string;
  namePlaceholder: string;
  role: LocalizedText;
  focus: LocalizedText;
  photoLabel: LocalizedText;
  imageUrl?: string;
}

export interface PartnerPlaceholder {
  id: string;
  group: "university" | "eu-consortium" | "technology" | "association";
  namePlaceholder: LocalizedText;
  imageUrl?: string;
}

export type InsightType = "report" | "article" | "project-news" | "case-study";

export interface InsightItem {
  slug: string;
  type: InsightType;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedList;
  topic: LocalizedText;
  topicSlug: string;
  industrySlug: string;
  publishedPlaceholder: string;
  authorPlaceholder: string;
  isGatedReport: boolean;
  isEuFunded: boolean;
  euGrantPlaceholder?: string;
  featuredOnHome: boolean;
  downloadLabel?: LocalizedText;
  imageUrl?: string;
}

export interface ResearchServiceBlock {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  whatClientsGet: LocalizedText;
  referenceProject: {
    title: LocalizedText;
    summary: LocalizedText;
    isEuFunded: boolean;
    euGrantPlaceholder?: string;
  };
  clientQuote: {
    quote: LocalizedText;
    attribution: LocalizedText;
  };
}

export interface JobOpening {
  id: string;
  slug: string;
  title: LocalizedText;
  location: LocalizedText;
  contractType: LocalizedText;
  department: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedList;
  isOpen: boolean;
}

export interface LegalPageContent {
  slug: "impressum" | "privacy" | "cookies" | "terms" | "accessibility";
  title: LocalizedText;
  subtitle: LocalizedText;
  reviewNotice: LocalizedText;
  sections: {
    heading: LocalizedText;
    paragraphs: LocalizedList;
  }[];
}

export interface CmsDatabase {
  updatedAt: string;
  site: SiteConfig;
  products: ProductItem[];
  services: ServiceItem[];
  expertiseAreas: ExpertiseAreaItem[];
  industries: IndustryItem[];
  experts: ExpertProfile[];
  coreTeam: CoreTeamMember[];
  partners: PartnerPlaceholder[];
  insights: InsightItem[];
  researchServices: ResearchServiceBlock[];
  jobs: JobOpening[];
  legalPages: LegalPageContent[];
}

import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Building2,
  CheckCircle2,
  Cloud,
  Cog,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Shield,
  Users,
  Wrench,
} from "lucide-react";
import { TalkTriggerButton } from "@/components/TalkTriggerButton";
import { ClosingCtaSection, EuFundingBanner, JsonLd } from "@/components/Visuals";
import { getActiveTagline, getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { getSiteUrl, getUiDictionary, localePath, normalizeLocale, t } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const tagline = getActiveTagline(cms);
  return buildPageMetadata({
    locale,
    path: "/",
    title: `OmniIntelli — ${t(tagline, locale)}`,
    description: t(cms.site.positioning, locale),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const dict = getUiDictionary(locale);
  const activeTagline = getActiveTagline(cms);

  const featuredEuProject =
    cms.insights.find((i) => i.type === "project-news") ?? cms.insights[3];
  const featuredProduct = cms.products[2] ?? cms.products[0];
  const featuredCase =
    cms.insights.find((i) => i.type === "case-study") ?? cms.insights[4];

  const latestReport =
    cms.insights.find((i) => i.type === "report") ?? cms.insights[0];
  const latestArticles = cms.insights
    .filter((i) => i.type === "article")
    .slice(0, 2);

  const expertiseCards = [
    {
      label:
        locale === "de" ? "Human Factors & UX" : "Human Factors & UX",
      href: "/human-factors-research",
      desc:
        locale === "de"
          ? "Nutzerstudien, kognitive Ergonomie, Akzeptanz & Prototypen"
          : "User studies, workload safety, AI trust & interactive prototypes",
      icon: Users,
    },
    {
      label:
        locale === "de" ? "KI & Maschinelles Lernen" : "AI & Machine Learning",
      href: "/expertise/ai-machine-learning",
      desc: cms.expertiseAreas[0]?.shortSummary[locale] || "",
      icon: Brain,
    },
    {
      label: locale === "de" ? "Cybersicherheit" : "Cyber Security",
      href: "/expertise/cyber-security",
      desc: cms.expertiseAreas[1]?.shortSummary[locale] || "",
      icon: Shield,
    },
    {
      label: "EdTech",
      href: "/expertise/edtech",
      desc: cms.expertiseAreas[2]?.shortSummary[locale] || "",
      icon: GraduationCap,
    },
    {
      label: locale === "de" ? "Automatisierung" : "Automation",
      href: "/expertise/automation",
      desc: cms.expertiseAreas[3]?.shortSummary[locale] || "",
      icon: Cog,
    },
    {
      label: locale === "de" ? "Daten & Cloud" : "Data & Cloud",
      href: "/expertise/data-cloud",
      desc: cms.expertiseAreas[4]?.shortSummary[locale] || "",
      icon: Cloud,
    },
  ];

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "OmniIntelli",
    url: getSiteUrl(),
    inLanguage: locale === "de" ? "de-DE" : "en",
  };

  return (
    <>
      <JsonLd data={websiteSchema} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[#050914] text-white oi-blueprint-grid-dark border-b border-[#1B2845]">
        <div className="oi-container py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5B9BFF]/40 bg-[#0B1224] px-3.5 py-1.5 text-xs font-semibold text-[#5B9BFF]">
              <span className="h-2 w-2 rounded-full bg-[#0B5FFF]" />
              <span>{t(activeTagline, locale)}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight text-white">
              {t(cms.site.heroHeadline, locale)}
            </h1>

            <p className="text-base sm:text-xl text-[#D8E3F8] leading-relaxed max-w-2xl">
              {t(cms.site.heroBody, locale)}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <TalkTriggerButton label={dict.home.heroCtaPrimary} />
              <a
                href="#featured-work"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-[#0B1224] px-5 py-3 text-sm font-semibold text-white hover:border-[#5B9BFF] hover:text-[#5B9BFF] transition-colors"
              >
                {dict.home.heroCtaSecondary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Geometric Bridge Visual (Blue, Black, White) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1B2845] bg-[#0B1224]/90 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-[#5B9BFF] mb-5">
                <span>HUMAN FACTORS ↔ AI SYSTEMS</span>
                <span>EU TRUST FRAMEWORK</span>
              </div>
              <svg
                viewBox="0 0 360 210"
                className="w-full h-auto"
                role="img"
                aria-label="Schematic diagram connecting people, human factors research, AI products and organisational engineering"
              >
                <rect
                  x="8"
                  y="24"
                  width="112"
                  height="162"
                  rx="12"
                  fill="#050914"
                  stroke="#5B9BFF"
                  strokeWidth="1.5"
                />
                <text
                  x="64"
                  y="62"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                >
                  PEOPLE
                </text>
                <text
                  x="64"
                  y="84"
                  textAnchor="middle"
                  fill="#D8E3F8"
                  fontSize="10"
                >
                  Usability &amp; Trust
                </text>
                <circle cx="64" cy="132" r="24" fill="#0B5FFF" fillOpacity="0.2" stroke="#0B5FFF" strokeWidth="1.5" />
                <circle cx="64" cy="126" r="6" fill="#FFFFFF" />
                <path d="M48 148C48 139 80 139 80 148" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

                <path
                  d="M120 75H240"
                  stroke="#0B5FFF"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path
                  d="M120 135H240"
                  stroke="#5B9BFF"
                  strokeWidth="2"
                />
                <rect
                  x="146"
                  y="88"
                  width="68"
                  height="34"
                  rx="8"
                  fill="#0B5FFF"
                />
                <text
                  x="180"
                  y="109"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="700"
                >
                  BRIDGE
                </text>

                <rect
                  x="240"
                  y="24"
                  width="112"
                  height="162"
                  rx="12"
                  fill="#FFFFFF"
                />
                <text
                  x="296"
                  y="62"
                  textAnchor="middle"
                  fill="#050914"
                  fontSize="12"
                  fontWeight="700"
                >
                  SYSTEMS
                </text>
                <text
                  x="296"
                  y="84"
                  textAnchor="middle"
                  fill="#323B4D"
                  fontSize="10"
                >
                  Safe &amp; Explainable AI
                </text>
                <rect x="264" y="106" width="64" height="14" rx="4" fill="#050914" />
                <rect x="264" y="128" width="64" height="14" rx="4" fill="#0B5FFF" />
                <rect x="264" y="150" width="44" height="14" rx="4" fill="#DCE5F2" />
              </svg>
              <p className="mt-4 text-xs text-[#D8E3F8] border-t border-[#1B2845] pt-3">
                {t(cms.site.positioning, locale)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE PILLAR CARDS + ESDST SCHOOL TRAINING LINK */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#DCE5F2]">
        <div className="oi-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
              {dict.home.pillarsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
              {dict.home.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Pillar 1: Human Factors & Research */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-7 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#050914] text-white mb-5">
                  <FlaskConical className="h-5 w-5 text-[#5B9BFF]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#050914]">
                  {locale === "de"
                    ? "Human Factors & Forschung"
                    : "Human Factors & Research"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#323B4D] leading-relaxed">
                  {locale === "de"
                    ? "Nutzerzentrierte Forschung, Usability und Sicherheit, interaktive Prototypen und EU-Forschungsprojekte."
                    : "User-centred research, usability and safety, prototypes and EU projects."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2]">
                <Link
                  href={localePath(locale, "/human-factors-research")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 2: Products */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-7 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B5FFF] text-white mb-5">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#050914]">
                  {locale === "de" ? "Produkte" : "Products"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#323B4D] leading-relaxed">
                  {locale === "de"
                    ? "Einsatzbereite Software- und KI-Produkte für Wissensarbeit, Lernen, Compliance und Automatisierung."
                    : "Software and AI-based products ready to deploy."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2]">
                <Link
                  href={localePath(locale, "/products")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 3: Services */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-7 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#050914] text-white mb-5">
                  <Wrench className="h-5 w-5 text-[#5B9BFF]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#050914]">
                  {locale === "de" ? "Leistungen" : "Services"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#323B4D] leading-relaxed">
                  {locale === "de"
                    ? "Strategische KI-Beratung, individuelles Software-Engineering, Cybersicherheit und Integration."
                    : "Consulting, engineering and implementation."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2]">
                <Link
                  href={localePath(locale, "/services")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Small Fourth Link: Training by ESDST School -> esdst.eu */}
          <div className="mt-6 rounded-xl border border-[#0B5FFF]/25 bg-[#EBF2FF] px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <GraduationCap
                className="h-5 w-5 text-[#0745C4] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <p className="text-sm text-[#050914]">
                <span className="font-bold">{dict.home.trainingCardTitle}:</span>{" "}
                <span className="text-[#2C3649]">
                  {t(cms.site.esdstTrainingLine, locale)}
                </span>
              </p>
            </div>
            <a
              href={cms.site.esdstSchoolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] transition-colors"
            >
              esdst.eu
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE AREAS */}
      <section className="bg-[#F4F7FC] py-16 sm:py-20 border-b border-[#DCE5F2]">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
                {dict.home.expertiseEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
                {dict.home.expertiseHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/expertise")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
            >
              {dict.home.viewAllExpertise}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {expertiseCards.map((area) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.href}
                  href={localePath(locale, area.href)}
                  className="group rounded-xl border border-[#DCE5F2] bg-white p-6 hover:border-[#0B5FFF] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-[#0B5FFF]"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      className="h-4 w-4 text-[#4E5B73] group-hover:text-[#0B5FFF] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                    {area.label}
                  </h3>
                  <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                    {area.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#DCE5F2]">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
                {dict.home.industriesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
                {dict.home.industriesHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/industries")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
            >
              {dict.home.viewIndustries}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cms.industries.map((ind, index) => (
              <Link
                key={ind.slug}
                href={localePath(locale, `/industries/${ind.slug}`)}
                className="group rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 hover:bg-[#050914] hover:border-[#050914] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#0B5FFF] group-hover:text-[#5B9BFF]">
                    0{index + 1}
                  </span>
                  <Building2
                    className="h-4 w-4 text-[#4E5B73] group-hover:text-[#5B9BFF]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#050914] group-hover:text-white">
                  {t(ind.title, locale)}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#323B4D] group-hover:text-[#D8E3F8]">
                  {t(ind.shortNeeds, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY OMNIINTELLI */}
      <section className="bg-[#050914] text-white py-16 sm:py-20 border-b border-[#1B2845]">
        <div className="oi-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5B9BFF]">
              {dict.home.whyEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              {dict.home.whyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cms.site.whyOmniStats.map((point) => (
              <div
                key={point.id}
                className="rounded-xl border border-[#1B2845] bg-[#0B1224] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <CheckCircle2
                      className="h-5 w-5 text-[#5B9BFF]"
                      aria-hidden="true"
                    />
                    <span className="rounded bg-[#141E36] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#5B9BFF]">
                      {point.figurePlaceholder}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {t(point.label, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-[#D8E3F8] leading-relaxed">
                    {t(point.detail, locale)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED WORK */}
      <section
        id="featured-work"
        className="bg-white py-16 sm:py-20 border-b border-[#DCE5F2]"
      >
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
                {dict.home.featuredEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
                {dict.home.featuredHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, `/insights/${featuredCase.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
            >
              {dict.home.readCase}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Card 1: Research or EU Project */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded bg-[#050914] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {locale === "de" ? "EU-Forschungsprojekt" : "EU Research Project"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                  {t(featuredEuProject.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                  {t(featuredEuProject.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#DCE5F2] flex items-center justify-between">
                <span className="text-xs font-medium text-[#0745C4]">
                  {featuredEuProject.euGrantPlaceholder}
                </span>
                <Link
                  href={localePath(locale, `/insights/${featuredEuProject.slug}`)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                >
                  {dict.home.readCase}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Card 2: Product */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded bg-[#0B5FFF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {locale === "de" ? "Produkt" : "Product"} ·{" "}
                  {t(featuredProduct.category, locale)}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                  {t(featuredProduct.name, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                  {t(featuredProduct.tagline, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#DCE5F2] flex items-center justify-between">
                <span className="text-xs text-[#4E5B73]">
                  {t(featuredProduct.placeholderBadge, locale)}
                </span>
                <Link
                  href={localePath(locale, `/products/${featuredProduct.slug}`)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Card 3: Client Case Study */}
            <article className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded border border-[#050914] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#050914]">
                  {locale === "de" ? "Kunden-Fallstudie" : "Client Case Study"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                  {t(featuredCase.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                  {t(featuredCase.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#DCE5F2] flex items-center justify-between">
                <span className="text-xs text-[#4E5B73]">
                  {featuredCase.publishedPlaceholder}
                </span>
                <Link
                  href={localePath(locale, `/insights/${featuredCase.slug}`)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                >
                  {dict.home.readCase}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-6">
            <EuFundingBanner
              text={t(cms.site.euFundingAcknowledgement, locale)}
              grantId={featuredEuProject.euGrantPlaceholder}
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* 7. LATEST INSIGHTS */}
      <section className="bg-[#F4F7FC] py-16 sm:py-20">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
                {dict.home.insightsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
                {dict.home.insightsHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/human-factors-research/reports")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0745C4] transition-colors"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {dict.home.downloadReport}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Industry Report */}
            <article className="rounded-2xl border-2 border-[#0B5FFF] bg-white p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded bg-[#EBF2FF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0745C4]">
                  {locale === "de" ? "Branchenbericht" : "Industry Report"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                  {t(latestReport.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                  {t(latestReport.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#DCE5F2]">
                <Link
                  href={localePath(locale, "/human-factors-research/reports")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {dict.home.downloadReport}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Two Expert Articles */}
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-[#DCE5F2] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded bg-[#F4F7FC] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#323B4D]">
                    {locale === "de" ? "Fachartikel" : "Expert Article"} ·{" "}
                    {t(article.topic, locale)}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#050914]">
                    {t(article.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                    {t(article.summary, locale)}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DCE5F2] flex items-center justify-between">
                  <span className="text-xs text-[#4E5B73]">
                    {article.authorPlaceholder}
                  </span>
                  <Link
                    href={localePath(locale, `/insights/${article.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                  >
                    {dict.home.learnMore}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <ClosingCtaSection
        heading={dict.home.finalHeading}
        body={dict.home.finalBody}
        ctaLabel={dict.home.contactUs}
        ctaHref="/contact"
        locale={locale}
      />
    </>
  );
}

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
  const featuredProduct = cms.products[0];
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

      {/* 1. HERO (Full-bleed editorial photography inspired by esdst.eu) */}
      <section className="relative overflow-hidden bg-[#192f59] text-white border-b-4 border-[#005eab]">
        {/* Background Photo + Institutional Navy Scrim */}
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-collaboration.jpg"
            alt=""
            className="h-full w-full object-cover object-[70%_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#192f59]/95 via-[#192f59]/82 to-[#192f59]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#192f59]/85 via-transparent to-[#192f59]/35" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 oi-container pt-20 pb-14 sm:pt-28 sm:pb-20">
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center border-l-4 border-[#005eab] pl-3 text-xs font-semibold uppercase tracking-widest text-[#e4eaf4]">
              {t(activeTagline, locale)}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] text-white drop-shadow-sm">
              {t(cms.site.heroHeadline, locale)}
            </h1>

            <p className="text-base sm:text-lg text-[#e4eaf4] leading-relaxed max-w-xl">
              {t(cms.site.heroBody, locale)}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <TalkTriggerButton label={dict.home.heroCtaPrimary} />
              <a
                href="#featured-work"
                className="inline-flex items-center gap-2 rounded-sm border border-white/50 bg-[#192f59]/70 backdrop-blur-[2px] px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#192f59] transition-colors"
              >
                {dict.home.heroCtaSecondary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Institutional Quick-Link Bar (inspired by esdst.eu) */}
        <div className="relative z-10 border-t border-white/15 bg-[#122242]/88 backdrop-blur-[2px]">
          <div className="oi-container grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
            <Link
              href={localePath(locale, "/human-factors-research")}
              className="group flex items-start gap-3.5 py-5 md:pr-6 hover:bg-white/5 transition-colors"
            >
              <FlaskConical
                className="h-5 w-5 text-[#94a8d1] shrink-0 mt-0.5 group-hover:text-white transition-colors"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                  {locale === "de"
                    ? "Human Factors & Forschung"
                    : "Human Factors & Research"}
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </p>
                <p className="mt-0.5 text-xs text-[#cfd8ea]">
                  {locale === "de"
                    ? "Nutzerstudien, Prototypen & EU-Projekte"
                    : "User studies, prototypes & EU projects"}
                </p>
              </div>
            </Link>

            <Link
              href={localePath(locale, "/products")}
              className="group flex items-start gap-3.5 py-5 md:px-6 hover:bg-white/5 transition-colors"
            >
              <Layers
                className="h-5 w-5 text-[#94a8d1] shrink-0 mt-0.5 group-hover:text-white transition-colors"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                  {locale === "de" ? "Produkte" : "Products"}
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </p>
                <p className="mt-0.5 text-xs text-[#cfd8ea]">
                  {locale === "de"
                    ? "Bewerbungs-CRM & Dokumentenautomatisierung"
                    : "Admissions CRM & degree automation"}
                </p>
              </div>
            </Link>

            <Link
              href={localePath(locale, "/services")}
              className="group flex items-start gap-3.5 py-5 md:pl-6 hover:bg-white/5 transition-colors"
            >
              <Wrench
                className="h-5 w-5 text-[#94a8d1] shrink-0 mt-0.5 group-hover:text-white transition-colors"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                  {locale === "de" ? "Leistungen" : "Services"}
                  <ArrowRight className="h-3.5 w-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </p>
                <p className="mt-0.5 text-xs text-[#cfd8ea]">
                  {locale === "de"
                    ? "KI-Beratung, Engineering & Sicherheit"
                    : "AI advisory, engineering & security"}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THREE PILLAR CARDS + ESDST SCHOOL TRAINING LINK */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
              {dict.home.pillarsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {dict.home.pillarsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Pillar 1: Human Factors & Research */}
            <article className="rounded-sm border border-[#e6e6e6] border-t-4 border-t-[#192f59] bg-[#f3f3f3] p-7 flex flex-col justify-between hover:border-[#005eab] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#192f59] text-white mb-5">
                  <FlaskConical className="h-5 w-5 text-[#94a8d1]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#192f59]">
                  {locale === "de"
                    ? "Human Factors & Forschung"
                    : "Human Factors & Research"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                  {locale === "de"
                    ? "Nutzerzentrierte Forschung, Usability und Sicherheit, interaktive Prototypen und EU-Forschungsprojekte."
                    : "User-centred research, usability and safety, prototypes and EU projects."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#e6e6e6]">
                <Link
                  href={localePath(locale, "/human-factors-research")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 2: Products */}
            <article className="rounded-sm border border-[#e6e6e6] border-t-4 border-t-[#005eab] bg-[#f3f3f3] p-7 flex flex-col justify-between hover:border-[#005eab] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#005eab] text-white mb-5">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#192f59]">
                  {locale === "de" ? "Produkte" : "Products"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                  {locale === "de"
                    ? "Einsatzbereite Software- und KI-Produkte für Wissensarbeit, Lernen, Compliance und Automatisierung."
                    : "Software and AI-based products ready to deploy."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#e6e6e6]">
                <Link
                  href={localePath(locale, "/products")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 3: Services */}
            <article className="rounded-sm border border-[#e6e6e6] border-t-4 border-t-[#192f59] bg-[#f3f3f3] p-7 flex flex-col justify-between hover:border-[#005eab] transition-colors">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#192f59] text-white mb-5">
                  <Wrench className="h-5 w-5 text-[#94a8d1]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#192f59]">
                  {locale === "de" ? "Leistungen" : "Services"}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                  {locale === "de"
                    ? "Strategische KI-Beratung, individuelles Software-Engineering, Cybersicherheit und Integration."
                    : "Consulting, engineering and implementation."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#e6e6e6]">
                <Link
                  href={localePath(locale, "/services")}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Small Fourth Link: Training by ESDST School -> esdst.eu */}
          <div className="mt-6 rounded-sm border border-[#cfd6e0] border-l-4 border-l-[#005eab] bg-[#eef3f8] px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <GraduationCap
                className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <p className="text-sm text-[#161616]">
                <span className="font-bold">{dict.home.trainingCardTitle}:</span>{" "}
                <span className="text-[#3e3e3e]">
                  {t(cms.site.esdstTrainingLine, locale)}
                </span>
              </p>
            </div>
            <a
              href={cms.site.esdstSchoolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-sm bg-[#192f59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#005eab] transition-colors"
            >
              esdst.eu
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE AREAS */}
      <section className="bg-[#f3f3f3] py-16 sm:py-20 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
                {dict.home.expertiseEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {dict.home.expertiseHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/expertise")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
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
                  className="group rounded-sm border border-[#e6e6e6] bg-white p-6 hover:border-[#005eab] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-[#005eab]"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      className="h-4 w-4 text-[#5e5e5e] group-hover:text-[#005eab] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                    {area.label}
                  </h3>
                  <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                    {area.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
                {dict.home.industriesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {dict.home.industriesHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/industries")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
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
                className="group rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5 hover:bg-[#192f59] hover:border-[#192f59] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#005eab] group-hover:text-[#94a8d1]">
                    0{index + 1}
                  </span>
                  <Building2
                    className="h-4 w-4 text-[#5e5e5e] group-hover:text-[#94a8d1]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#192f59] group-hover:text-white">
                  {t(ind.title, locale)}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#3e3e3e] group-hover:text-[#e4eaf4]">
                  {t(ind.shortNeeds, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY OMNIINTELLI */}
      <section className="bg-[#192f59] text-white py-16 sm:py-20 border-b border-[#2b3d63]">
        <div className="oi-container">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#94a8d1]">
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
                className="rounded-sm border border-[#2b3d63] bg-[#1a2742] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <CheckCircle2
                      className="h-5 w-5 text-[#94a8d1]"
                      aria-hidden="true"
                    />
                    <span className="rounded-sm bg-[#2b3d63] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#e4eaf4]">
                      {point.figurePlaceholder}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {t(point.label, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-[#e4eaf4] leading-relaxed">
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
        className="bg-white py-16 sm:py-20 border-b border-[#e6e6e6]"
      >
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
                {dict.home.featuredEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {dict.home.featuredHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, `/insights/${featuredCase.slug}`)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
            >
              {dict.home.readCase}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Card 1: Research or EU Project */}
            <article className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-sm bg-[#192f59] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {locale === "de" ? "EU-Forschungsprojekt" : "EU Research Project"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                  {t(featuredEuProject.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                  {t(featuredEuProject.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#e6e6e6] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#005eab]">
                  {featuredEuProject.euGrantPlaceholder}
                </span>
                <Link
                  href={localePath(locale, `/insights/${featuredEuProject.slug}`)}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#192f59] hover:text-[#005eab]"
                >
                  {dict.home.readCase}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Card 2: Product */}
            <article className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-sm bg-[#005eab] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {locale === "de" ? "Produkt" : "Product"} ·{" "}
                  {t(featuredProduct.category, locale)}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                  {t(featuredProduct.name, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                  {t(featuredProduct.tagline, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#e6e6e6] flex items-center justify-between gap-2">
                <span className="text-xs text-[#5e5e5e]">
                  {t(featuredProduct.placeholderBadge, locale)}
                </span>
                <Link
                  href={localePath(locale, `/products/${featuredProduct.slug}`)}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#192f59] hover:text-[#005eab]"
                >
                  {dict.home.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Card 3: Client Case Study */}
            <article className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-sm border border-[#192f59] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#192f59]">
                  {locale === "de" ? "Kunden-Fallstudie" : "Client Case Study"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                  {t(featuredCase.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                  {t(featuredCase.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#e6e6e6] flex items-center justify-between gap-2">
                <span className="text-xs text-[#5e5e5e]">
                  {featuredCase.publishedPlaceholder}
                </span>
                <Link
                  href={localePath(locale, `/insights/${featuredCase.slug}`)}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#192f59] hover:text-[#005eab]"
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
      <section className="bg-[#f3f3f3] py-16 sm:py-20">
        <div className="oi-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
                {dict.home.insightsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {dict.home.insightsHeading}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/human-factors-research/reports")}
              className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004b8a] transition-colors"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {dict.home.downloadReport}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Industry Report */}
            <article className="rounded-sm border border-[#005eab] border-t-4 border-t-[#005eab] bg-white p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-sm bg-[#eef3f8] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#005eab]">
                  {locale === "de" ? "Branchenbericht" : "Industry Report"}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                  {t(latestReport.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                  {t(latestReport.summary, locale)}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#e6e6e6]">
                <Link
                  href={localePath(locale, "/human-factors-research/reports")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005eab] hover:text-[#192f59]"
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
                className="rounded-sm border border-[#e6e6e6] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-sm bg-[#f3f3f3] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3e3e3e]">
                    {locale === "de" ? "Fachartikel" : "Expert Article"} ·{" "}
                    {t(article.topic, locale)}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#192f59]">
                    {t(article.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                    {t(article.summary, locale)}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#e6e6e6] flex items-center justify-between">
                  <span className="text-xs text-[#5e5e5e]">
                    {article.authorPlaceholder}
                  </span>
                  <Link
                    href={localePath(locale, `/insights/${article.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#192f59] hover:text-[#005eab]"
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

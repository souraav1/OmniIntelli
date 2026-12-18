import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import {
  ClosingCtaSection,
  EuFundingBanner,
  PageHero,
} from "@/components/Visuals";
import { getCmsData, getPublishedExperts } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { localePath, normalizeLocale, t, tList } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const cms = await getCmsData();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "de"]) {
    for (const ind of cms.industries) {
      params.push({ locale, slug: ind.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const ind = cms.industries.find((i) => i.slug === slug);
  if (!ind) return {};
  return buildPageMetadata({
    locale,
    path: `/industries/${ind.slug}`,
    title: t(ind.title, locale),
    description: t(ind.shortNeeds, locale),
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const [cms, experts] = await Promise.all([
    getCmsData(),
    getPublishedExperts(),
  ]);
  const industry = cms.industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const linkedProducts = cms.products.filter((p) =>
    industry.linkedProductSlugs.includes(p.slug)
  );
  const linkedServices = cms.services.filter((s) =>
    industry.linkedServiceSlugs.includes(s.slug)
  );
  const linkedExperts = experts.filter((e) =>
    industry.linkedExpertiseSlugs.includes(e.domainKey)
  );

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Branche" : "Industry Focus"}
        title={t(industry.title, locale)}
        description={t(industry.shortNeeds, locale)}
      >
        <a
          href="#industry-enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors"
        >
          {locale === "de"
            ? "Branchenprojekt anfragen"
            : "Discuss a project in this sector"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* 1. Challenges in this industry */}
      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#050914]">
              {locale === "de"
                ? "Typische Herausforderungen in dieser Branche"
                : "Challenges in this industry"}
            </h2>
            <ul className="space-y-3">
              {tList(industry.challenges, locale).map((challenge) => (
                <li
                  key={challenge}
                  className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 flex items-start gap-3"
                >
                  <AlertTriangle
                    className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-[#050914]">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. How we help (linked products & services) */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#050914]">
              {locale === "de" ? "Wie wir helfen" : "How we help"}
            </h2>
            <p className="text-sm sm:text-base text-[#323B4D] leading-relaxed">
              {t(industry.howWeHelp, locale)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0745C4]">
                  {locale === "de" ? "Relevante Produkte" : "Linked products"}
                </h3>
                {linkedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(locale, `/products/${p.slug}`)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0B5FFF]" />
                    <span>{t(p.name, locale)}</span>
                  </Link>
                ))}
              </div>

              <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0745C4]">
                  {locale === "de" ? "Relevante Leistungen" : "Linked services"}
                </h3>
                {linkedServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-[#050914] hover:text-[#0B5FFF]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0B5FFF]" />
                    <span>{t(s.title, locale)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. One Case Study + Relevant Experts + ESDST School link */}
      <section className="bg-[#050914] text-white py-16 border-b border-[#1B2845]">
        <div className="oi-container space-y-8">
          <div className="rounded-2xl border border-[#1B2845] bg-[#0B1224] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded bg-[#0B5FFF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                {locale === "de" ? "Branchen-Fallstudie" : "Industry Case Study"}
              </span>
              <span className="text-xs text-[#D8E3F8]">
                {t(industry.caseStudy.clientPlaceholder, locale)}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold text-white">
              {t(industry.caseStudy.title, locale)}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
              <div className="rounded-xl border border-[#1B2845] bg-[#050914] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B9BFF]">
                  {locale === "de" ? "Ausgangslage" : "Challenge"}
                </p>
                <p className="mt-2 text-[#D8E3F8]">
                  {t(industry.caseStudy.challenge, locale)}
                </p>
              </div>
              <div className="rounded-xl border border-[#1B2845] bg-[#050914] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B9BFF]">
                  {locale === "de" ? "Lösungsansatz" : "Approach"}
                </p>
                <p className="mt-2 text-[#D8E3F8]">
                  {t(industry.caseStudy.approach, locale)}
                </p>
              </div>
              <div className="rounded-xl border border-[#1B2845] bg-[#050914] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B9BFF]">
                  {locale === "de" ? "Ergebnis" : "Outcome"}
                </p>
                <p className="mt-2 text-[#D8E3F8]">
                  {t(industry.caseStudy.outcomePlaceholder, locale)}
                </p>
              </div>
            </div>

            {industry.caseStudy.isEuFunded && (
              <EuFundingBanner
                text={t(cms.site.euFundingAcknowledgement, locale)}
                grantId={industry.caseStudy.euGrantPlaceholder}
                locale={locale}
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#1B2845] bg-[#0B1224] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-white">
                {locale === "de"
                  ? "Relevante Experten im Netzwerk"
                  : "Relevant experts in our network"}
              </h3>
              <ul className="space-y-2">
                {linkedExperts.map((exp) => (
                  <li key={exp.id}>
                    <Link
                      href={localePath(locale, `/experts/${exp.slug}`)}
                      className="text-sm font-semibold text-[#5B9BFF] hover:text-white"
                    >
                      {exp.displayName} ({exp.roleTitle}) →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#1B2845] bg-[#0B1224] p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-white">
                {locale === "de"
                  ? "Weiterbildung für Ihre Teams (ESDST School)"
                  : "Upskilling & corporate training (ESDST School)"}
              </h3>
              <p className="text-sm text-[#D8E3F8]">
                {t(cms.site.esdstTrainingLine, locale)}
              </p>
              <a
                href={cms.site.esdstSchoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B9BFF] hover:text-white"
              >
                {locale === "de"
                  ? "Trainingsprogramme bei ESDST School ansehen"
                  : "Explore courses on esdst.eu"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pre-filled Contact / Project Enquiry Form for this Industry */}
      <section id="industry-enquiry" className="bg-[#F4F7FC] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={7}
              locale={locale}
              prefill={{
                industry: industry.slug,
                serviceLine: industry.linkedServiceSlugs.slice(0, 1),
              }}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Alle sieben Schwerpunktbranchen ansehen"
            : "Explore all seven industries OmniIntelli serves"
        }
        body={t(cms.site.positioning, locale)}
        ctaLabel={
          locale === "de" ? "Zur Branchenübersicht" : "View all industries"
        }
        ctaHref="/industries"
        locale={locale}
      />
    </>
  );
}

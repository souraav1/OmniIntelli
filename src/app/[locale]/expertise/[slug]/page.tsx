import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData, getPublishedExperts } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { localePath, normalizeLocale, t, tList } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const cms = await getCmsData();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "de"]) {
    for (const area of cms.expertiseAreas) {
      params.push({ locale, slug: area.slug });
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
  const area = cms.expertiseAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return buildPageMetadata({
    locale,
    path: `/expertise/${area.slug}`,
    title: t(area.title, locale),
    description: t(area.shortSummary, locale),
  });
}

export default async function ExpertiseDetailPage({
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
  const area = cms.expertiseAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  const linkedProducts = cms.products.filter((p) =>
    area.relatedProductSlugs.includes(p.slug)
  );
  const linkedServices = cms.services.filter((s) =>
    area.relatedServiceSlugs.includes(s.slug)
  );
  const linkedIndustries = cms.industries.filter((i) =>
    area.relatedIndustrySlugs.includes(i.slug)
  );
  const relatedExperts = experts.filter(
    (e) =>
      e.domainKey === area.slug ||
      e.expertiseTags.some((tag) =>
        t(area.title, "en").toLowerCase().includes(tag.toLowerCase())
      )
  );

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Kompetenzfeld" : "Expertise Area"}
        title={t(area.title, locale)}
        description={t(area.shortSummary, locale)}
      />

      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#050914] mb-4">
                {locale === "de" ? "Was wir abdecken" : "What we cover"}
              </h2>
              <ul className="space-y-3">
                {tList(area.whatWeCover, locale).map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[#050914]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#050914] mb-4">
                {locale === "de"
                  ? "Methodische Schwerpunkte"
                  : "Applied capabilities"}
              </h2>
              <ul className="space-y-2 text-sm text-[#323B4D] list-disc pl-5">
                {tList(area.keyCapabilities, locale).map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {linkedProducts.length > 0 && (
              <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 space-y-2.5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#0745C4]">
                  {locale === "de" ? "Passende Produkte" : "Related products"}
                </h2>
                {linkedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(locale, `/products/${p.slug}`)}
                    className="flex items-center justify-between rounded-lg bg-white p-3 border border-[#DCE5F2] text-sm font-semibold text-[#050914] hover:border-[#0B5FFF]"
                  >
                    <span>{t(p.name, locale)}</span>
                    <ArrowRight className="h-4 w-4 text-[#0B5FFF]" />
                  </Link>
                ))}
              </div>
            )}

            {linkedServices.length > 0 && (
              <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 space-y-2.5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#0745C4]">
                  {locale === "de" ? "Passende Leistungen" : "Related services"}
                </h2>
                {linkedServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="flex items-center justify-between rounded-lg bg-white p-3 border border-[#DCE5F2] text-sm font-semibold text-[#050914] hover:border-[#0B5FFF]"
                  >
                    <span>{t(s.title, locale)}</span>
                    <ArrowRight className="h-4 w-4 text-[#0B5FFF]" />
                  </Link>
                ))}
              </div>
            )}

            {linkedIndustries.length > 0 && (
              <div className="rounded-xl border border-[#DCE5F2] bg-white p-5 space-y-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#050914]">
                  {locale === "de" ? "Branchen" : "Key sectors"}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {linkedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={localePath(locale, `/industries/${ind.slug}`)}
                      className="rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3 py-1.5 text-xs font-semibold text-[#0745C4] hover:border-[#0B5FFF]"
                    >
                      {t(ind.title, locale)}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedExperts.length > 0 && (
              <div className="rounded-xl border border-[#DCE5F2] bg-white p-5 space-y-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#050914]">
                  {locale === "de" ? "Netzwerk-Experten" : "Approved experts"}
                </h2>
                {relatedExperts.map((exp) => (
                  <Link
                    key={exp.id}
                    href={localePath(locale, `/experts/${exp.slug}`)}
                    className="block text-sm font-semibold text-[#0745C4] hover:underline"
                  >
                    {exp.displayName} →
                  </Link>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-[#1B2845] bg-[#050914] p-5 text-white space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B9BFF]">
                ESDST School
              </p>
              <p className="text-xs text-[#D8E3F8]">
                {t(cms.site.esdstTrainingLine, locale)}
              </p>
              <a
                href={cms.site.esdstSchoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#5B9BFF]"
              >
                {locale === "de"
                  ? "Kurse bei ESDST School entdecken"
                  : "Explore training at esdst.eu"}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Projekt in diesem Kompetenzfeld besprechen?"
            : "Planning a project in this area?"
        }
        body={t(cms.site.replyTimeEnquiry, locale)}
        ctaLabel={
          locale === "de" ? "Projektanfrage stellen" : "Start a project"
        }
        ctaHref="/services#start-project"
        locale={locale}
      />
    </>
  );
}

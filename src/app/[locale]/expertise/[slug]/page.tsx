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
        imageUrl="/images/research-lab.jpg"
      />

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#192f59] mb-4">
                {locale === "de" ? "Was wir abdecken" : "What we cover"}
              </h2>
              <ul className="space-y-3">
                {tList(area.whatWeCover, locale).map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[#192f59]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {tList(area.keyCapabilities, locale).length > 0 && (
              <div>
                <h2 className="font-display text-xl font-bold text-[#192f59] mb-4">
                  {locale === "de"
                    ? "Methodische Schwerpunkte"
                    : "Applied capabilities"}
                </h2>
                <ul className="space-y-2 text-sm text-[#3e3e3e] list-disc pl-5">
                  {tList(area.keyCapabilities, locale).map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            {linkedProducts.length > 0 && (
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5 space-y-2.5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#004b8a]">
                  {locale === "de" ? "Passende Produkte" : "Related products"}
                </h2>
                {linkedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={localePath(locale, `/products/${p.slug}`)}
                    className="flex items-center justify-between rounded-sm bg-white p-3 border border-[#e6e6e6] text-sm font-semibold text-[#192f59] hover:border-[#005eab]"
                  >
                    <span>{t(p.name, locale)}</span>
                    <ArrowRight className="h-4 w-4 text-[#005eab]" />
                  </Link>
                ))}
              </div>
            )}

            {linkedServices.length > 0 && (
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5 space-y-2.5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#004b8a]">
                  {locale === "de" ? "Passende Leistungen" : "Related services"}
                </h2>
                {linkedServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="flex items-center justify-between rounded-sm bg-white p-3 border border-[#e6e6e6] text-sm font-semibold text-[#192f59] hover:border-[#005eab]"
                  >
                    <span>{t(s.title, locale)}</span>
                    <ArrowRight className="h-4 w-4 text-[#005eab]" />
                  </Link>
                ))}
              </div>
            )}

            {linkedIndustries.length > 0 && (
              <div className="rounded-sm border border-[#e6e6e6] bg-white p-5 space-y-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#192f59]">
                  {locale === "de" ? "Branchen" : "Key sectors"}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {linkedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={localePath(locale, `/industries/${ind.slug}`)}
                      className="rounded-md border border-[#e6e6e6] bg-[#f3f3f3] px-3 py-1.5 text-xs font-semibold text-[#004b8a] hover:border-[#005eab]"
                    >
                      {t(ind.title, locale)}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedExperts.length > 0 && (
              <div className="rounded-sm border border-[#e6e6e6] bg-white p-5 space-y-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#192f59]">
                  {locale === "de" ? "Netzwerk-Experten" : "Approved experts"}
                </h2>
                {relatedExperts.map((exp) => (
                  <Link
                    key={exp.id}
                    href={localePath(locale, `/experts/${exp.slug}`)}
                    className="block text-sm font-semibold text-[#004b8a] hover:underline"
                  >
                    {exp.displayName} →
                  </Link>
                ))}
              </div>
            )}

            <div className="rounded-sm border border-[#2b3d63] bg-[#192f59] p-5 text-white space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94a8d1]">
                ESDST School
              </p>
              <p className="text-xs text-[#e4eaf4]">
                {t(cms.site.esdstTrainingLine, locale)}
              </p>
              <a
                href={cms.site.esdstSchoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#94a8d1]"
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

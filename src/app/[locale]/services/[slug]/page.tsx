import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import { ClosingCtaSection, JsonLd, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import {
  getSiteUrl,
  localePath,
  normalizeLocale,
  t,
  tList,
} from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const cms = await getCmsData();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "de"]) {
    for (const service of cms.services) {
      params.push({ locale, slug: service.slug });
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
  const service = cms.services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildPageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: t(service.title, locale),
    description: t(service.shortSummary, locale),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const service = cms.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedProducts = cms.products.filter((p) =>
    service.relatedProducts.includes(p.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t(service.title, locale),
    description: t(service.overview, locale),
    url: `${getSiteUrl()}${localePath(locale, `/services/${service.slug}`)}`,
    provider: {
      "@type": "Organization",
      name: "OmniIntelli",
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <PageHero
        eyebrow={`${locale === "de" ? "Leistung" : "Service Line"} ${service.number}`}
        title={t(service.title, locale)}
        description={t(service.overview, locale)}
      >
        <a
          href="#start-project"
          className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] transition-colors"
        >
          {locale === "de" ? "Projekt starten" : "Start a project"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#192f59]">
              {locale === "de" ? "Was Sie erhalten" : "What clients get"}
            </h2>
            <ul className="space-y-3">
              {tList(service.whatClientsGet, locale).map((item) => (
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

          <div className="lg:col-span-5 space-y-5">
            {(tList(service.deliverables, locale).length > 0 ||
              t(service.typicalEngagement, locale)) && (
              <div className="rounded-sm border border-[#2b3d63] bg-[#192f59] p-6 text-white space-y-3">
                {tList(service.deliverables, locale).length > 0 && (
                  <>
                    <h2 className="font-display text-lg font-bold text-[#94a8d1]">
                      {locale === "de" ? "Typische Lieferergebnisse" : "Deliverables"}
                    </h2>
                    <ul className="space-y-2 text-sm text-[#e4eaf4]">
                      {tList(service.deliverables, locale).map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </>
                )}
                {t(service.typicalEngagement, locale) && (
                  <p className="pt-2 border-t border-[#2b3d63] text-xs text-[#e4eaf4]">
                    <strong className="text-white">
                      {locale === "de" ? "Format:" : "Typical model:"}
                    </strong>{" "}
                    {t(service.typicalEngagement, locale)}
                  </p>
                )}
              </div>
            )}

            {relatedProducts.length > 0 && (
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6 space-y-3">
                <h2 className="font-display text-base font-bold text-[#192f59]">
                  {locale === "de" ? "Verknüpfte Produkte" : "Connected products"}
                </h2>
                <ul className="space-y-2">
                  {relatedProducts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={localePath(locale, `/products/${p.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59]"
                      >
                        {t(p.name, locale)}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="start-project" className="bg-[#f3f3f3] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={7}
              locale={locale}
              prefill={{ serviceLine: [service.slug] }}
              dynamicOptions={{
                serviceLine: cms.services.map((s) => ({
                  value: s.slug,
                  label: s.title,
                })),
              }}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Alle sechs Leistungsbereiche ansehen"
            : "Explore all six OmniIntelli service lines"
        }
        body={
          locale === "de"
            ? "Von Strategie bis Betrieb — alles aus einer Hand."
            : "From strategy and research to engineering, security and managed delivery."
        }
        ctaLabel={
          locale === "de" ? "Zur Leistungsübersicht" : "View all services"
        }
        ctaHref="/services"
        locale={locale}
      />
    </>
  );
}

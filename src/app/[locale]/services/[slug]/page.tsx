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
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors"
        >
          {locale === "de" ? "Projekt starten" : "Start a project"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#050914]">
              {locale === "de" ? "Was Sie erhalten" : "What clients get"}
            </h2>
            <ul className="space-y-3">
              {tList(service.whatClientsGet, locale).map((item) => (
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

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#1B2845] bg-[#050914] p-6 text-white space-y-3">
              <h2 className="font-display text-lg font-bold text-[#5B9BFF]">
                {locale === "de" ? "Typische Lieferergebnisse" : "Deliverables"}
              </h2>
              <ul className="space-y-2 text-sm text-[#D8E3F8]">
                {tList(service.deliverables, locale).map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
              <p className="pt-2 border-t border-[#1B2845] text-xs text-[#D8E3F8]">
                <strong className="text-white">
                  {locale === "de" ? "Format:" : "Typical model:"}
                </strong>{" "}
                {t(service.typicalEngagement, locale)}
              </p>
            </div>

            {relatedProducts.length > 0 && (
              <div className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 space-y-3">
                <h2 className="font-display text-base font-bold text-[#050914]">
                  {locale === "de" ? "Verknüpfte Produkte" : "Connected products"}
                </h2>
                <ul className="space-y-2">
                  {relatedProducts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={localePath(locale, `/products/${p.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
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

      <section id="start-project" className="bg-[#F4F7FC] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm">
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

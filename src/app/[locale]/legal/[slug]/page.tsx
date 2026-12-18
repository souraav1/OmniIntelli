import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { InlineCookieManager } from "@/components/InlineCookieManager";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { normalizeLocale, t, tList } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const cms = await getCmsData();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "de"]) {
    for (const legal of cms.legalPages) {
      params.push({ locale, slug: legal.slug });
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
  const page = cms.legalPages.find((l) => l.slug === slug);
  if (!page) return {};
  return buildPageMetadata({
    locale,
    path: `/legal/${page.slug}`,
    title: t(page.title, locale),
    description: t(page.subtitle, locale),
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const page = cms.legalPages.find((l) => l.slug === slug);
  if (!page) notFound();

  return (
    <>
      <PageHero
        eyebrow={
          locale === "de"
            ? "Rechtliche Hinweise · Deutsches Recht"
            : "Legal & Compliance · German Company Site"
        }
        title={t(page.title, locale)}
        description={t(page.subtitle, locale)}
      />

      <section className="bg-white py-16">
        <div className="oi-container max-w-4xl space-y-8">
          <div className="rounded-xl border border-[#0B5FFF]/40 bg-[#EBF2FF] p-5 flex items-start gap-3">
            <Scale
              className="h-5 w-5 text-[#0745C4] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-[#050914]">
              {t(page.reviewNotice, locale)}
            </p>
          </div>

          {page.slug === "cookies" && <InlineCookieManager />}

          <div className="space-y-8">
            {page.sections.map((section, idx) => (
              <section
                key={idx}
                className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 space-y-3"
              >
                <h2 className="font-display text-xl font-bold text-[#050914]">
                  {t(section.heading, locale)}
                </h2>
                <div className="space-y-2.5 text-sm sm:text-base text-[#2C3649] leading-relaxed">
                  {tList(section.paragraphs, locale).map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Fragen zu Datenschutz, Impressum oder Barrierefreiheit?"
            : "Questions regarding legal notice, GDPR data rights or accessibility?"
        }
        body={t(cms.site.replyTimeEnquiry, locale)}
        ctaLabel={locale === "de" ? "Kontakt aufnehmen" : "Contact us"}
        ctaHref="/contact"
        locale={locale}
      />
    </>
  );
}

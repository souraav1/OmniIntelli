import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Building2 } from "lucide-react";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { localePath, normalizeLocale, t } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  return buildPageMetadata({
    locale,
    path: "/industries",
    title:
      locale === "de"
        ? "Branchen — Sieben Sektoren, praxisnah betreut"
        : "Industries — Seven sectors we serve",
    description:
      locale === "de"
        ? "Öffentlicher Sektor, Bildung, Gesundheit, Industrie, Finanzen, Energie & Mobilität sowie Telekommunikation & IT."
        : "Public sector, Education, Healthcare, Manufacturing, Finance, Energy & Mobility and Telecom & IT.",
  });
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Branchen" : "Industries"}
        title={
          locale === "de"
            ? "Intelligente Technologie für regulierte und menschzentrierte Branchen."
            : "Applied research and trustworthy software across seven European industries."
        }
        description={
          locale === "de"
            ? "Jede Branchenseite zeigt typische Herausforderungen, passende Produkte und Leistungen, eine Fallstudie, Experten und den direkten Kontakt."
            : "Every sector page links sector challenges to tested products, services, a case study, relevant experts and ESDST School training."
        }
      />

      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cms.industries.map((ind, idx) => (
            <article
              key={ind.slug}
              className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#0B5FFF]">
                    0{idx + 1}
                  </span>
                  <Building2
                    className="h-5 w-5 text-[#050914]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-display text-xl font-bold text-[#050914]">
                  {t(ind.title, locale)}
                </h2>
                <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                  {t(ind.shortNeeds, locale)}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5F2]">
                <Link
                  href={localePath(locale, `/industries/${ind.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {locale === "de" ? "Branchenlösungen" : "Explore industry"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Arbeiten Sie in einem anderen Sektor?"
            : "Working across adjacent or multi-sector infrastructure?"
        }
        body={t(cms.site.replyTimeEnquiry, locale)}
        ctaLabel={locale === "de" ? "Kontakt aufnehmen" : "Contact us"}
        ctaHref="/contact"
        locale={locale}
      />
    </>
  );
}

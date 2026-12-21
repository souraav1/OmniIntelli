import React from "react";
import type { Metadata } from "next";
import { InsightsExplorer } from "@/components/InsightsExplorer";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { normalizeLocale } from "@/lib/i18n";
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
    path: "/insights",
    title:
      locale === "de"
        ? "Insights — Berichte, Artikel, Projektnews & Fallstudien"
        : "Insights — Reports, articles, project news & case studies",
    description:
      locale === "de"
        ? "Branchenberichte, Fachbeiträge unserer Experten, EU-Forschungsnews und Fallstudien."
        : "Industry reports, expert articles, EU project news and client case studies.",
  });
}

export default async function InsightsPage({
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
        eyebrow="Insights & Resources"
        title={
          locale === "de"
            ? "Forschung, Analysen und Praxisberichte."
            : "Industry reports, expert articles, project news and case studies."
        }
        description={
          locale === "de"
            ? "Filtern Sie unsere Publikationen nach Themengebiet oder Branche."
            : "Filter publications by research topic and sector."
        }
        imageUrl="/images/research-lab.jpg"
      />

      <section className="bg-white py-16">
        <div className="oi-container">
          <InsightsExplorer
            locale={locale}
            insights={cms.insights}
            industries={cms.industries}
          />
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Direkt zu den Branchenberichten"
            : "Looking for our gated industry report archive?"
        }
        body={
          locale === "de"
            ? "Fordern Sie Studienberichte über unser Forschungsportal an."
            : "Visit our dedicated Reports hub under Human Factors & Research."
        }
        ctaLabel={
          locale === "de" ? "Zum Berichte-Hub" : "Visit Reports Hub"
        }
        ctaHref="/human-factors-research/reports"
        locale={locale}
      />
    </>
  );
}

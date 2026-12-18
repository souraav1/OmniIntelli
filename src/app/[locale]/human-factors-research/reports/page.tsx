import React from "react";
import type { Metadata } from "next";
import { SmartForm } from "@/components/SmartForm";
import { ClosingCtaSection, EuFundingBanner, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { normalizeLocale, t, tList } from "@/lib/i18n";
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
    path: "/human-factors-research/reports",
    title:
      locale === "de"
        ? "Branchenberichte — Human Factors & Forschung"
        : "Industry Reports — Human Factors & Research",
    description:
      locale === "de"
        ? "Laden Sie Branchenberichte und Forschungspublikationen von OmniIntelli herunter."
        : "Downloadable industry reports from OmniIntelli Human Factors & Research.",
  });
}

export default async function ReportsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const reports = cms.insights.filter((i) => i.isGatedReport);
  const primaryReport = reports[0] ?? cms.insights[0];

  return (
    <>
      <PageHero
        eyebrow="Human Factors & Research · Reports"
        title={
          locale === "de"
            ? "Branchenberichte & Studien"
            : "Industry Reports & Research Briefs"
        }
        description={
          locale === "de"
            ? "Evidenzbasierte Berichte über vertrauenswürdige KI, Mensch-Technik-Interaktion und sichere Einführung in Europa."
            : "Evidence-based publications on trustworthy AI, human–technology interaction and safe organisational adoption in Europe."
        }
      />

      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            {reports.map((report) => (
              <article
                key={report.slug}
                className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 sm:p-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[#0B5FFF] px-2.5 py-1 text-[11px] font-semibold uppercase text-white">
                    {locale === "de" ? "Bericht" : "Industry Report"}
                  </span>
                  <span className="text-xs text-[#4E5B73]">
                    {report.publishedPlaceholder}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#050914]">
                  {t(report.title, locale)}
                </h2>
                <p className="text-sm sm:text-base text-[#323B4D] leading-relaxed">
                  {t(report.summary, locale)}
                </p>
                <ul className="space-y-2 text-sm text-[#2C3649] list-disc pl-5">
                  {tList(report.body, locale).map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                {report.isEuFunded && (
                  <EuFundingBanner
                    text={t(cms.site.euFundingAcknowledgement, locale)}
                    grantId={report.euGrantPlaceholder}
                    locale={locale}
                  />
                )}
              </article>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={3}
              locale={locale}
              prefill={{ reportSelected: t(primaryReport.title, locale) }}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Benötigen Sie eine individuelle Untersuchung für Ihre Branche?"
            : "Need bespoke research or benchmarking for your organisation?"
        }
        body={
          locale === "de"
            ? "Stellen Sie über unsere Forschungsseite eine individuelle Studienanfrage."
            : "Submit a custom research request directly to our Human Factors & Research team."
        }
        ctaLabel={
          locale === "de"
            ? "Zurück zu Human Factors & Forschung"
            : "Explore custom research"
        }
        ctaHref="/human-factors-research#collaborate"
        locale={locale}
      />
    </>
  );
}

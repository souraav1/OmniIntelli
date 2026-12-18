import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import {
  ClosingCtaSection,
  EuFundingBanner,
  JsonLd,
  PageHero,
} from "@/components/Visuals";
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
    for (const item of cms.insights) {
      params.push({ locale, slug: item.slug });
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
  const item = cms.insights.find((i) => i.slug === slug);
  if (!item) return {};
  return buildPageMetadata({
    locale,
    path: `/insights/${item.slug}`,
    title: t(item.title, locale),
    description: t(item.summary, locale),
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const item = cms.insights.find((i) => i.slug === slug);
  if (!item) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t(item.title, locale),
    description: t(item.summary, locale),
    author: {
      "@type": "Person",
      name: item.authorPlaceholder,
    },
    publisher: {
      "@type": "Organization",
      name: "OmniIntelli",
    },
    url: `${getSiteUrl()}${localePath(locale, `/insights/${item.slug}`)}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <PageHero
        eyebrow={`${t(item.topic, locale)} · ${item.publishedPlaceholder}`}
        title={t(item.title, locale)}
        description={t(item.summary, locale)}
      />

      <article className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container max-w-4xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5F2] pb-4 text-sm text-[#4E5B73]">
            <span>{item.authorPlaceholder}</span>
            <Link
              href={localePath(locale, "/insights")}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0745C4] hover:text-[#050914]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {locale === "de" ? "Alle Insights" : "All Insights"}
            </Link>
          </div>

          {item.imageUrl && (
            <div className="aspect-[16/9] max-h-96 w-full overflow-hidden rounded-xl border border-[#DCE5F2] bg-[#050914]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={t(item.title, locale)}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-5 text-base text-[#2C3649] leading-relaxed">
            {tList(item.body, locale).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {item.isEuFunded && (
            <EuFundingBanner
              text={t(cms.site.euFundingAcknowledgement, locale)}
              grantId={item.euGrantPlaceholder}
              locale={locale}
            />
          )}

          {item.isGatedReport && (
            <div className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 sm:p-8 mt-8">
              <SmartForm
                formNumber={3}
                locale={locale}
                prefill={{
                  reportSelected: t(item.title, locale),
                  industry: item.industrySlug,
                }}
              />
            </div>
          )}
        </div>
      </article>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Fragen zu dieser Veröffentlichung oder einem Projekt?"
            : "Have questions about this work or want to discuss a pilot?"
        }
        body={t(cms.site.replyTimeEnquiry, locale)}
        ctaLabel={locale === "de" ? "Kontakt aufnehmen" : "Contact us"}
        ctaHref="/contact"
        locale={locale}
      />
    </>
  );
}

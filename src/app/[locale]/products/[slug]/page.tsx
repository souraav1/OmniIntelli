import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, LifeBuoy, Lock, Plug } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import {
  ClosingCtaSection,
  JsonLd,
  PageHero,
  PlaceholderMediaFrame,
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
    for (const product of cms.products) {
      params.push({ locale, slug: product.slug });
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
  const product = cms.products.find((p) => p.slug === slug);
  if (!product) return {};
  return buildPageMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: t(product.name, locale),
    description: t(product.tagline, locale),
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const product = cms.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: t(product.name, locale),
    applicationCategory: t(product.category, locale),
    description: t(product.tagline, locale),
    url: `${getSiteUrl()}${localePath(locale, `/products/${product.slug}`)}`,
    provider: {
      "@type": "Organization",
      name: "OmniIntelli",
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />

      <PageHero
        eyebrow={`${t(product.category, locale)} · ${t(product.placeholderBadge, locale)}`}
        title={t(product.name, locale)}
        description={t(product.tagline, locale)}
        imageUrl={product.imageUrl || "/images/products-workspace.jpg"}
      >
        <a
          href="#request-demo"
          className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] transition-colors"
        >
          {locale === "de" ? "Demo anfordern" : "Request a demo"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link
          href={localePath(locale, `/products/support?product=${product.slug}`)}
          className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#1a2742] px-5 py-3 text-sm font-semibold text-white hover:border-[#94a8d1] transition-colors"
        >
          <LifeBuoy className="h-4 w-4" aria-hidden="true" />
          {locale === "de" ? "Produktsupport" : "Product support"}
        </Link>
      </PageHero>

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6">
              <h2 className="font-display text-xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Welches Problem es löst"
                  : "The problem it solves"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                {t(product.problemSolved, locale)}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#192f59] mb-4">
                {locale === "de" ? "Kernfunktionen" : "Key features"}
              </h2>
              <ul className="grid grid-cols-1 gap-3">
                {tList(product.keyFeatures, locale).map((feat) => (
                  <li
                    key={feat}
                    className="rounded-sm border border-[#e6e6e6] bg-white p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[#192f59]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5">
                <h2 className="font-display text-base font-bold text-[#192f59]">
                  {locale === "de" ? "Für wen geeignet" : "Who it is for"}
                </h2>
                <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                  {t(product.whoItIsFor, locale)}
                </p>
              </div>

              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5">
                <h2 className="font-display text-base font-bold text-[#192f59] flex items-center gap-2">
                  <Plug className="h-4 w-4 text-[#005eab]" aria-hidden="true" />
                  {locale === "de" ? "Integrationen" : "Integrations"}
                </h2>
                <ul className="mt-2 space-y-1.5 text-sm text-[#3e3e3e]">
                  {tList(product.integrations, locale).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-sm border border-[#2b3d63] bg-[#192f59] p-6 text-white">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#94a8d1]" aria-hidden="true" />
                {locale === "de"
                  ? "Sicherheit & Datenschutz"
                  : "Security & data protection"}
              </h2>
              <p className="mt-2 text-sm text-[#e4eaf4] leading-relaxed">
                {t(product.securityAndProtection, locale)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <PlaceholderMediaFrame
              aspect="aspect-video"
              tag={locale === "de" ? "Produktvorschau / Video" : "Screenshots / Demo Video"}
              caption={t(product.mediaPlaceholderCaption, locale)}
              imageUrl={product.imageUrl}
              alt={t(product.name, locale)}
            />

            <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#004b8a]">
                  {locale === "de" ? "Preismodell" : "Pricing model"}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#192f59]">
                  {t(product.pricingModel, locale)}
                </p>
              </div>
              <a
                href="#request-demo"
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004b8a] transition-colors"
              >
                {locale === "de" ? "Demo anfordern" : "Request a demo"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="request-demo" className="bg-[#f3f3f3] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={5}
              locale={locale}
              prefill={{ productOfInterest: product.slug }}
              dynamicOptions={{
                productOfInterest: cms.products.map((p) => ({
                  value: p.slug,
                  label: p.name,
                })),
              }}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Alle weiteren OmniIntelli Produkte entdecken"
            : "Explore all OmniIntelli software categories"
        }
        body={
          locale === "de"
            ? "Vergleichen Sie unsere fünf Produktfamilien für KI-Assistenten, EdTech, Compliance, Automatisierung und Analytik."
            : "Compare our five product categories built from human-factors research."
        }
        ctaLabel={
          locale === "de" ? "Alle Produkte ansehen" : "View all products"
        }
        ctaHref="/products"
        locale={locale}
      />
    </>
  );
}

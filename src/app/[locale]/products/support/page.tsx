import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductSupportClientForm } from "@/components/ProductSupportClientForm";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { normalizeLocale, t } from "@/lib/i18n";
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
    path: "/products/support",
    title:
      locale === "de"
        ? "Produktsupport & Kundenbereich"
        : "Product Support & Client Area",
    description:
      locale === "de"
        ? "Technischer Support für OmniIntelli Produkte — Antwort innerhalb eines Arbeitstages."
        : "Technical support and client area for OmniIntelli products with one-working-day response.",
  });
}

export default async function ProductSupportPage({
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
        eyebrow="Client Area · support@omniintelli.ai"
        title={
          locale === "de"
            ? "Produktsupport & Kundenbereich"
            : "Product Support & Client Area"
        }
        description={t(cms.site.replyTimeSupport, locale)}
        imageUrl="/images/products-workspace.jpg"
      />

      <section className="bg-[#f3f3f3] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <Suspense
              fallback={
                <div className="py-12 text-center text-sm text-[#5e5e5e]">
                  Loading support form...
                </div>
              }
            >
              <ProductSupportClientForm
                locale={locale}
                productOptions={cms.products.map((p) => ({
                  value: p.slug,
                  label: p.name,
                }))}
              />
            </Suspense>
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Neue Module oder Integrationen für Ihre Organisation?"
            : "Looking to expand or integrate additional capabilities?"
        }
        body={
          locale === "de"
            ? "Sehen Sie sich unsere Produkte oder maßgeschneiderten Services an."
            : "Explore our full product suite and demo scheduler."
        }
        ctaLabel={
          locale === "de" ? "Zur Produktübersicht" : "Back to Products"
        }
        ctaHref="/products"
        locale={locale}
      />
    </>
  );
}

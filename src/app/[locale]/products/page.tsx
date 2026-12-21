import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, LifeBuoy, ShieldCheck } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import { ClosingCtaSection, PageHero, PlaceholderMediaFrame } from "@/components/Visuals";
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
    path: "/products",
    title:
      locale === "de"
        ? "Produkte — Intelligente Software, einsatzbereit"
        : "Products — Intelligent software, ready to work",
    description:
      locale === "de"
        ? "KI-Assistenten, adaptive Lernplattformen, EU AI Act Compliance, Prozessautomatisierung und Datenanalytik."
        : "AI assistants, learning platforms, security & compliance dashboards, automation tools and analytics platforms.",
  });
}

export default async function ProductsPage({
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
        eyebrow={locale === "de" ? "Produkte" : "Products"}
        title={
          locale === "de"
            ? "Intelligente Software, einsatzbereit."
            : "Intelligent software, ready to work."
        }
        description={
          locale === "de"
            ? "Unsere Produkte übersetzen Forschung in Werkzeuge für den Produktivbetrieb ab Tag eins: sicher, erklärbar und nahtlos integrierbar."
            : "Our products turn research into tools organisations can use from day one: secure, explainable and built to integrate with the systems you already run."
        }
        imageUrl="/images/products-workspace.jpg"
      >
        <a
          href="#demo-form"
          className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] transition-colors"
        >
          {locale === "de" ? "Demo anfordern" : "Request a demo"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link
          href={localePath(locale, "/products/support")}
          className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#1a2742] px-5 py-3 text-sm font-semibold text-white hover:border-[#94a8d1] hover:text-[#94a8d1] transition-colors"
        >
          <LifeBuoy className="h-4 w-4" aria-hidden="true" />
          {locale === "de"
            ? "Kundenbereich / Produktsupport"
            : "Client area & Product support"}
        </Link>
      </PageHero>

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Fünf Produktkategorien"
                  : "Five product categories"}
              </h2>
              <p className="mt-2 text-sm text-[#5e5e5e]">
                {locale === "de"
                  ? "Hinweis: Produktnamen sind als Platzhalter gekennzeichnet, bis die Markenprüfung abgeschlossen ist."
                  : "Note: Placeholder product names are used pending final brand & trademark confirmation."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cms.products.map((product) => (
              <article
                key={product.slug}
                className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between hover:border-[#005eab] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#192f59] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {t(product.category, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#004b8a]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {t(product.placeholderBadge, locale)}
                    </span>
                  </div>

                  <PlaceholderMediaFrame
                    aspect="aspect-[16/9]"
                    tag={t(product.category, locale)}
                    caption={t(product.mediaPlaceholderCaption, locale)}
                    imageUrl={product.imageUrl}
                    alt={t(product.name, locale)}
                  />

                  <div>
                    <h3 className="font-display text-xl font-bold text-[#192f59]">
                      {t(product.name, locale)}
                    </h3>
                    <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                      {t(product.tagline, locale)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#e6e6e6] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#5e5e5e]">
                    {t(product.pricingModel, locale)}
                  </span>
                  <Link
                    href={localePath(locale, `/products/${product.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59]"
                  >
                    {locale === "de" ? "Details ansehen" : "View product"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="demo-form" className="bg-[#f3f3f3] py-16">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
              Sales &amp; Client Area
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {locale === "de"
                ? "Live-Demo buchen oder Support kontaktieren"
                : "Book a product demo or reach client support"}
            </h2>
            <p className="text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
              {locale === "de"
                ? "Wählen Sie das gewünschte Produkt aus — wir bereiten eine praxisnahe Demonstration passend zu Ihrer Infrastruktur vor."
                : "Choose the product you want to evaluate and our product engineers will run a tailored walkthrough around your systems."}
            </p>
            <div className="rounded-sm border border-[#e6e6e6] bg-white p-5 space-y-2">
              <p className="text-sm font-bold text-[#192f59]">
                {locale === "de"
                  ? "Bestehende Kundinnen & Kunden?"
                  : "Existing client needing technical assistance?"}
              </p>
              <p className="text-xs text-[#3e3e3e]">
                {t(cms.site.replyTimeSupport, locale)}
              </p>
              <Link
                href={localePath(locale, "/products/support")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59] pt-1"
              >
                {locale === "de"
                  ? "Zum Produktsupport (Formular 6)"
                  : "Open Product Support (Form 6)"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={5}
              locale={locale}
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
            ? "Benötigen Sie eine individuelle Integration oder Eigenentwicklung?"
            : "Need custom software or AI integration around our products?"
        }
        body={
          locale === "de"
            ? "Unser Engineering-Team unterstützt Sie von der Architektur bis in den laufenden Betrieb."
            : "Explore our consulting and custom engineering services."
        }
        ctaLabel={
          locale === "de" ? "Leistungen ansehen" : "Explore our services"
        }
        ctaHref="/services"
        locale={locale}
      />
    </>
  );
}

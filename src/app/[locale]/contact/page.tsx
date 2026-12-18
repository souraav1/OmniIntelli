import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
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
    path: "/contact",
    title: locale === "de" ? "Kontakt — OmniIntelli" : "Contact — OmniIntelli",
    description:
      locale === "de"
        ? "Kontaktieren Sie OmniIntelli — Antwort innerhalb von zwei Arbeitstagen."
        : "Contact OmniIntelli — general enquiries answered within two working days.",
  });
}

export default async function ContactPage({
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
        eyebrow="Front Desk · info@omniintelli.ai"
        title={
          locale === "de" ? "Sprechen Sie mit uns." : "Get in touch with us."
        }
        description={t(cms.site.replyTimeEnquiry, locale)}
      />

      <section className="bg-white py-16">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details + Privacy-first Map Schematic */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#050914]">
                {locale === "de" ? "Kontaktinformationen" : "Office & direct channels"}
              </h2>
              <ul className="space-y-4 text-sm text-[#323B4D]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#050914]">
                      {locale === "de" ? "Standort" : "Office Address"}
                    </p>
                    <p>{t(cms.site.address, locale)}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#050914]">Email</p>
                    <a
                      href={`mailto:${cms.site.email}`}
                      className="text-[#0745C4] underline"
                    >
                      {cms.site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#050914]">
                      {locale === "de" ? "Telefon" : "Phone"}
                    </p>
                    <p>{cms.site.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#0B5FFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#050914]">
                      {locale === "de" ? "Antwortzeit" : "Response time"}
                    </p>
                    <p>{t(cms.site.replyTimeEnquiry, locale)}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Privacy-friendly map placeholder (zero third-party cookies/embeds before consent) */}
            <div className="rounded-2xl border border-[#1B2845] bg-[#050914] p-6 text-white oi-blueprint-grid-dark space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[#5B9BFF]">
                <span>LOCATION MAP PLACEHOLDER</span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  GDPR Safe
                </span>
              </div>
              <svg
                viewBox="0 0 320 150"
                className="w-full h-auto"
                role="img"
                aria-label="Placeholder office location map"
              >
                <rect x="2" y="2" width="316" height="146" rx="10" fill="#0B1224" stroke="#1B2845" />
                <path d="M20 110 L110 75 L195 88 L295 36" stroke="#5B9BFF" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                <circle cx="160" cy="75" r="24" fill="#0B5FFF" fillOpacity="0.22" />
                <circle cx="160" cy="75" r="7" fill="#0B5FFF" stroke="#FFFFFF" strokeWidth="2" />
                <text x="160" y="118" textAnchor="middle" fill="#D8E3F8" fontSize="11">
                  [Office Location Map]
                </text>
              </svg>
              <p className="text-xs text-[#D8E3F8]">
                {locale === "de"
                  ? "Datenschutzhinweis: Bis zur Standortbestätigung und Einwilligung werden keine externen Kartendienste geladen."
                  : "Privacy-first notice: external map embeds are omitted until final office location and GDPR consent setup."}
              </p>
            </div>
          </div>

          {/* Form 1: General Enquiry */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm formNumber={1} locale={locale} />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Bereits Kundin oder Kunde mit einer technischen Support-Anfrage?"
            : "Existing client seeking technical product support?"
        }
        body={t(cms.site.replyTimeSupport, locale)}
        ctaLabel={
          locale === "de"
            ? "Zum Produktsupport (1 Arbeitstag)"
            : "Open Product Support (1 working day)"
        }
        ctaHref="/products/support"
        locale={locale}
      />
    </>
  );
}

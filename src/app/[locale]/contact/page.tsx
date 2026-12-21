import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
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
        imageUrl="/images/office-malta.jpg"
      />

      <section className="bg-white py-16">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details + Privacy-first Map Schematic */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#192f59]">
                {locale === "de" ? "Kontaktinformationen" : "Office & direct channels"}
              </h2>
              <ul className="space-y-4 text-sm text-[#3e3e3e]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#192f59]">
                      {locale === "de" ? "Standort" : "Office Address"}
                    </p>
                    <p className="whitespace-pre-line">{t(cms.site.address, locale)}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#192f59]">Email</p>
                    <a
                      href={`mailto:${cms.site.email}`}
                      className="text-[#004b8a] underline"
                    >
                      {cms.site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#005eab] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#192f59]">
                      {locale === "de" ? "Antwortzeit" : "Response time"}
                    </p>
                    <p>{t(cms.site.replyTimeEnquiry, locale)}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Office Visual & GDPR-Safe Location Card */}
            <div className="rounded border border-[#2b3d63] bg-[#192f59] overflow-hidden text-white">
              <div className="aspect-[16/9] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/office-malta.jpg"
                  alt="Contemporary office building in St. Julians, Malta"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-[#94a8d1]">
                  <span>ST. JULIANS, MALTA</span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    GDPR Safe
                  </span>
                </div>
                <p className="text-xs text-[#e4eaf4]">
                  {locale === "de"
                    ? "Datenschutzhinweis: Bis zu Ihrer Einwilligung werden keine externen Kartendienste geladen."
                    : "Privacy-first notice: external map embeds are omitted until GDPR consent is granted."}
                </p>
              </div>
            </div>
          </div>

          {/* Form 1: General Enquiry */}
          <div className="lg:col-span-7 rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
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

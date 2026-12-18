import React from "react";
import { notFound } from "next/navigation";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteProvider } from "@/components/SiteContext";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TalkToExpertWidget } from "@/components/TalkToExpertModal";
import { JsonLd } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { getSiteUrl, SUPPORTED_LOCALES, t } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (rawLocale !== "en" && rawLocale !== "de") {
    notFound();
  }
  const locale: Locale = rawLocale;
  const cms = await getCmsData();
  const baseUrl = getSiteUrl();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: cms.site.brandName,
    url: baseUrl,
    email: cms.site.email,
    description: t(cms.site.positioning, locale),
    parentOrganization: {
      "@type": "Organization",
      name: "ESDST — European Studio of Data Science & Technology",
      url: cms.site.esdstSchoolUrl,
    },
  };

  return (
    <SiteProvider locale={locale}>
      <div lang={locale} className="min-h-screen flex flex-col bg-white text-[#050914]">
        <JsonLd data={orgSchema} />
        <SiteHeader locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} site={cms.site} />
        <TalkToExpertWidget />
        <CookieConsent />
      </div>
    </SiteProvider>
  );
}

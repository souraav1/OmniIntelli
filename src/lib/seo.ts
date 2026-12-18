import type { Metadata } from "next";
import type { Locale } from "@/lib/cms/types";
import { getSiteUrl, localePath } from "@/lib/i18n";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const baseUrl = getSiteUrl();
  const enUrl = `${baseUrl}${localePath("en", path)}`;
  const deUrl = `${baseUrl}${localePath("de", path)}`;
  const canonicalUrl = locale === "de" ? deUrl : enUrl;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        de: deUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: `${title} | OmniIntelli`,
      description,
      url: canonicalUrl,
      siteName: "OmniIntelli",
      locale: locale === "de" ? "de_DE" : "en_GB",
      type: "website",
    },
  };
}

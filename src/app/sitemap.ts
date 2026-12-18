import type { MetadataRoute } from "next";
import { getCmsData, getPublishedExperts } from "@/lib/cms/store";
import { getSiteUrl, localePath } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const [cms, publishedExperts] = await Promise.all([
    getCmsData(),
    getPublishedExperts(),
  ]);

  const staticPaths = [
    "/",
    "/about",
    "/human-factors-research",
    "/human-factors-research/reports",
    "/products",
    "/products/support",
    "/services",
    "/experts",
    "/careers",
    "/expertise",
    "/industries",
    "/insights",
    "/contact",
    "/legal/impressum",
    "/legal/privacy",
    "/legal/cookies",
    "/legal/terms",
    "/legal/accessibility",
  ];

  const dynamicPaths = [
    ...cms.products.map((p) => `/products/${p.slug}`),
    ...cms.services.map((s) => `/services/${s.slug}`),
    ...cms.expertiseAreas.map((e) => `/expertise/${e.slug}`),
    ...cms.industries.map((i) => `/industries/${i.slug}`),
    ...publishedExperts.map((ex) => `/experts/${ex.slug}`),
    ...cms.insights.map((ins) => `/insights/${ins.slug}`),
  ];

  const allRoutes = [...staticPaths, ...dynamicPaths];
  const lastModified = new Date("2026-12-09T09:00:00.000Z");

  return allRoutes.map((route) => ({
    url: `${baseUrl}${localePath("en", route)}`,
    lastModified,
    alternates: {
      languages: {
        en: `${baseUrl}${localePath("en", route)}`,
        de: `${baseUrl}${localePath("de", route)}`,
      },
    },
  }));
}

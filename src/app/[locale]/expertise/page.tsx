import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, FlaskConical } from "lucide-react";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { localePath, normalizeLocale, t, tList } from "@/lib/i18n";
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
    path: "/expertise",
    title:
      locale === "de"
        ? "Kompetenzfelder — Interdisziplinäre Spezialisierung"
        : "Expertise Areas — Interdisciplinary capability",
    description:
      locale === "de"
        ? "KI & ML, Cybersicherheit, EdTech, Automatisierung, Daten & Cloud sowie Softwareentwicklung."
        : "AI & ML, Cyber Security, EdTech, Automation, Data & Cloud, Software Engineering and Human Factors.",
  });
}

export default async function ExpertiseIndexPage({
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
        eyebrow={locale === "de" ? "Kompetenzfelder" : "Expertise Areas"}
        title={
          locale === "de"
            ? "Sechs Kernkompetenzen — vereint durch Human Factors."
            : "Six technical expertise areas anchored in human factors."
        }
        description={
          locale === "de"
            ? "Unsere Fachbereiche verbinden Forschung, Softwareprodukte, Beratung und Expertennetzwerk zu durchgängigen Lösungen."
            : "Each expertise area connects directly to our products, services, vetted specialists and industry programmes."
        }
        imageUrl="/images/research-lab.jpg"
      />

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container space-y-8">
          {/* Human Factors bridge card */}
          <div className="rounded border border-[#005eab]/30 bg-[#eef3f8] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <FlaskConical
                className="h-6 w-6 text-[#004b8a] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-[#192f59]">
                  Human Factors &amp; UX Research
                </h2>
                <p className="mt-1 text-sm text-[#3e3e3e]">
                  {locale === "de"
                    ? "Grundlage all unserer Systeme: Nutzerstudien, kognitive Belastung, Vertrauen und Prototypen."
                    : "Our foundation across every discipline: user studies, workload safety, trust calibration and prototypes."}
                </p>
              </div>
            </div>
            <Link
              href={localePath(locale, "/human-factors-research")}
              className="shrink-0 inline-flex items-center gap-2 rounded-sm bg-[#192f59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005eab] transition-colors"
            >
              {locale === "de" ? "Forschungsbereich" : "Explore Research"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cms.expertiseAreas.map((area) => (
              <article
                key={area.slug}
                className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between hover:border-[#005eab] transition-colors"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-[#192f59]">
                    {t(area.title, locale)}
                  </h2>
                  <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                    {t(area.shortSummary, locale)}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#3e3e3e]">
                    {tList(area.whatWeCover, locale)
                      .slice(0, 4)
                      .map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-[#e6e6e6]">
                  <Link
                    href={localePath(locale, `/expertise/${area.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59]"
                  >
                    {locale === "de" ? "Kompetenzfeld öffnen" : "Explore area"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Sehen Sie, wie diese Kompetenzen in Ihrer Branche wirken"
            : "See how these expertise areas apply to your industry"
        }
        body={
          locale === "de"
            ? "Entdecken Sie unsere sieben Schwerpunktbranchen."
            : "Explore solutions across all seven European sectors we serve."
        }
        ctaLabel={
          locale === "de" ? "Branchen ansehen" : "View industries"
        }
        ctaHref="/industries"
        locale={locale}
      />
    </>
  );
}

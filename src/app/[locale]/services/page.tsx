import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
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
    path: "/services",
    title:
      locale === "de"
        ? "Leistungen — Von der Strategie bis zum laufenden System"
        : "Services — From strategy to running systems",
    description:
      locale === "de"
        ? "KI-Strategie, Software- & KI-Engineering, Cybersicherheit, Automatisierung, Datendienste und digitales Lernen."
        : "AI strategy & advisory, software & AI engineering, cyber security, automation, data services and EdTech services.",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();

  const howWeWork =
    locale === "de"
      ? [
          {
            num: "01",
            title: "Discover",
            text: "Anforderungen, Risiken und reale Arbeitsabläufe verstehen.",
          },
          {
            num: "02",
            title: "Design",
            text: "Architektur, Mensch-System-Interaktion und Sicherheitsgrenzen definieren.",
          },
          {
            num: "03",
            title: "Deliver",
            text: "Software, KI und Integrationen getestet und dokumentiert ausliefern.",
          },
          {
            num: "04",
            title: "Support",
            text: "Wartung, Monitoring, Weiterentwicklung und Team-Befähigung sichern.",
          },
        ]
      : [
          {
            num: "01",
            title: "Discover",
            text: "Understand human needs, technical estate and regulatory requirements.",
          },
          {
            num: "02",
            title: "Design",
            text: "Architect interfaces, data flows and security controls before full build.",
          },
          {
            num: "03",
            title: "Deliver",
            text: "Engineer, test and integrate production systems with clear milestones.",
          },
          {
            num: "04",
            title: "Support",
            text: "Operate, monitor, iterate and transfer knowledge to your internal teams.",
          },
        ];

  const engagementModels =
    locale === "de"
      ? [
          {
            title: "Festpreis-Projekt (Fixed-scope)",
            text: "Klar definierte Lieferergebnisse, Meilensteine und fester Zeit- und Budgetrahmen.",
          },
          {
            title: "Dediziertes Team",
            text: "Interdisziplinäres Pod aus Engineering, Human Factors und Security für Ihren Produktaufbau.",
          },
          {
            title: "Expert on demand",
            text: "Gezielte Unterstützung durch spezialisierte Fachkräfte aus unserem geprüften Expertennetzwerk.",
          },
          {
            title: "Managed Service",
            text: "Laufender Betrieb, Monitoring, Sicherheitsupdates und Weiterentwicklung aus einer Hand.",
          },
        ]
      : [
          {
            title: "Fixed-scope project",
            text: "Defined deliverables, clear milestones and predictable timeline and budget.",
          },
          {
            title: "Dedicated team",
            text: "Cross-functional pod of engineers, human-factors leads and security specialists.",
          },
          {
            title: "Expert on demand",
            text: "Targeted specialist capacity drawn through OmniIntelli from our vetted network.",
          },
          {
            title: "Managed service",
            text: "Ongoing operations, compliance monitoring, security updates and SLA support.",
          },
        ];

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Leistungen" : "Services"}
        title={
          locale === "de"
            ? "Von der Strategie bis zum laufenden System."
            : "From strategy to running systems."
        }
        description={
          locale === "de"
            ? "Wir helfen Organisationen zu entscheiden, was sinnvoll ist, es sauber zu bauen und sicher zu betreiben. Ein Team deckt den gesamten Zyklus ab — ohne Reibungsverluste zwischen Beratung und Umsetzung."
            : "We help organisations decide what to build, build it well and keep it secure. One team covers the full cycle, so nothing gets lost between advice and delivery."
        }
      >
        <a
          href="#start-project"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors"
        >
          {locale === "de" ? "Projekt starten" : "Start a project"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* Six Service Lines */}
      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050914] mb-8">
            {locale === "de" ? "Sechs Leistungsbereiche" : "Six service lines"}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cms.services.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#0B5FFF]">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#050914]">
                    {t(service.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
                    {t(service.shortSummary, locale)}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#DCE5F2] flex items-center justify-between">
                  <span className="text-xs text-[#4E5B73]">
                    {t(service.typicalEngagement, locale)}
                  </span>
                  <Link
                    href={localePath(locale, `/services/${service.slug}`)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                  >
                    {locale === "de" ? "Details" : "Explore"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we work (4 steps) */}
      <section className="bg-[#050914] text-white py-16 border-b border-[#1B2845]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8">
            {locale === "de" ? "Wie wir arbeiten" : "How we work"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#1B2845] bg-[#0B1224] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#5B9BFF]">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#D8E3F8] leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-white py-16 border-b border-[#DCE5F2]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050914] mb-8">
            {locale === "de" ? "Zusammenarbeitsmodelle" : "Engagement models"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <div
                key={model.title}
                className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-6 space-y-2"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#0B5FFF]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-[#050914]">
                  {model.title}
                </h3>
                <p className="text-sm text-[#323B4D] leading-relaxed">
                  {model.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Enquiry Form (Form 7) */}
      <section id="start-project" className="bg-[#F4F7FC] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm
              formNumber={7}
              locale={locale}
              dynamicOptions={{
                serviceLine: cms.services.map((s) => ({
                  value: s.slug,
                  label: s.title,
                })),
              }}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Suchen Sie zusätzlich feste oder projektbezogene Fachkräfte?"
            : "Need dedicated specialists alongside your project?"
        }
        body={
          locale === "de"
            ? "Über unseren Talent-Bereich besetzen wir Schlüsselrollen direkt oder über unser Expertennetzwerk."
            : "Explore our Talent Solutions and Expert Network on the Careers page."
        }
        ctaLabel={
          locale === "de" ? "Zu Karriere & Talente" : "Explore Talent Solutions"
        }
        ctaHref="/careers"
        locale={locale}
      />
    </>
  );
}

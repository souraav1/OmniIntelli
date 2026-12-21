import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { ResearchFormsPanel } from "@/components/ResearchFormsPanel";
import { TalkTriggerButton } from "@/components/TalkTriggerButton";
import { ClosingCtaSection, EuFundingBanner, PageHero } from "@/components/Visuals";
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
    path: "/human-factors-research",
    title:
      locale === "de"
        ? "Human Factors & Forschung — Technologie, die für Menschen funktioniert"
        : "Human Factors & Research — Technology that works for people",
    description:
      locale === "de"
        ? "Nutzerstudien, interaktive Prototypen, EU-Forschungsprojekte und Wissenstransfer."
        : "Human factors research, concepts, demonstrators & prototypes, EU-funded research projects and knowledge transfer.",
  });
}

export default async function HumanFactorsResearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();
  const report =
    cms.insights.find((i) => i.type === "report") ?? cms.insights[0];

  const focusAreas =
    locale === "de"
      ? [
          "Mensch–KI-Interaktion und angemessenes Vertrauen",
          "Erklärbare und verantwortungsvolle KI (XAI)",
          "Usability und digitale Barrierefreiheit",
          "Human Factors in Betriebssicherheit und Cybersicherheit",
          "KI in Lernen, Weiterbildung und Arbeit",
          "Automatisierung und die Zukunft der Arbeit",
        ]
      : [
          "Human–AI interaction and trust",
          "Explainable and responsible AI",
          "Usability and accessibility",
          "Human factors in safety and cyber security",
          "AI in learning and work",
          "Automation and the future of work",
        ];

  const approachSteps =
    locale === "de"
      ? [
          {
            num: "01",
            title: "Menschen und Kontext verstehen",
            desc: "Feldbeobachtung, Interviews und Analyse realer Arbeitsbelastung.",
          },
          {
            num: "02",
            title: "Mit Nutzenden gestalten",
            desc: "Partizipatives Interaktionsdesign und verständliche Systemgrenzen.",
          },
          {
            num: "03",
            title: "Testen und messen",
            desc: "Empirische Usability-, Vertrauens- und Fehlerstudien an Prototypen.",
          },
          {
            num: "04",
            title: "Verbessern und skalieren",
            desc: "Übergabe validierter Spezifikationen in den Produktivbetrieb.",
          },
        ]
      : [
          {
            num: "01",
            title: "Understand people and context",
            desc: "Field observation, stakeholder studies and real workload mapping.",
          },
          {
            num: "02",
            title: "Design with users",
            desc: "Co-designed interfaces, transparent AI states and safety guardrails.",
          },
          {
            num: "03",
            title: "Test and measure",
            desc: "Empirical usability, cognitive workload and trust calibration trials.",
          },
          {
            num: "04",
            title: "Improve and scale",
            desc: "Turn validated prototypes into production systems and open knowledge.",
          },
        ];

  return (
    <>
      <PageHero
        eyebrow={
          locale === "de"
            ? "Human Factors & Forschung"
            : "Human Factors & Research"
        }
        title={
          locale === "de"
            ? "Technologie, die für Menschen funktioniert."
            : "Technology that works for people."
        }
        description={
          locale === "de"
            ? "Wir verbinden Psychologie, Ingenieurwesen, Data Science und KI, um Systeme zu entwickeln, denen Menschen vertrauen und die sie souverän nutzen. Von Nutzerstudien bis zu funktionierenden Prototypen richten wir Technologie an den Menschen aus."
            : "We combine psychology, engineering, data science and AI to design technology people trust and use well. From user studies to working prototypes, we make sure systems fit the people who rely on them."
        }
        imageUrl="/images/research-lab.jpg"
      >
        <TalkTriggerButton
          label={locale === "de" ? "Sprechen wir miteinander" : "Let's talk"}
          topic="R&D"
        />
        <Link
          href={localePath(locale, "/human-factors-research/reports")}
          className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#1a2742] px-5 py-3 text-sm font-semibold text-white hover:border-[#94a8d1] hover:text-[#94a8d1] transition-colors"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          {locale === "de" ? "Branchenberichte" : "Industry Reports"}
        </Link>
      </PageHero>

      {/* Three Service Sections */}
      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Unser Forschungsportfolio"
                  : "Research & Prototyping Portfolio"}
              </h2>
              <p className="text-sm sm:text-base text-[#3e3e3e]">
                {locale === "de"
                  ? "Empirische Nutzerstudien, interaktive Demonstratoren und kooperative EU-Forschungsprojekte."
                  : "Empirical user studies, interactive demonstrators and collaborative EU-funded research projects."}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] w-full overflow-hidden rounded border border-[#e6e6e6] bg-[#192f59]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/research-lab.jpg"
                  alt="Human factors usability research session in a modern design lab"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {cms.researchServices.map((item) => (
              <article
                key={item.id}
                className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-6 space-y-3">
                    <span className="font-mono text-xs font-bold text-[#005eab]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#192f59]">
                      {t(item.title, locale)}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                      {t(item.description, locale)}
                    </p>
                    <div className="rounded-sm border border-[#e6e6e6] bg-white p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#004b8a] mb-1">
                        {locale === "de" ? "Leistungsumfang" : "What clients get"}
                      </p>
                      <p className="text-sm text-[#192f59]">
                        {t(item.whatClientsGet, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="rounded-sm border border-[#e6e6e6] bg-white p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#192f59]">
                        {locale === "de" ? "Referenzprojekt" : "Reference project"}
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#004b8a]">
                        {t(item.referenceProject.title, locale)}
                      </h4>
                      <p className="mt-2 text-sm text-[#3e3e3e]">
                        {t(item.referenceProject.summary, locale)}
                      </p>
                    </div>

                    <blockquote className="rounded-sm border border-[#2b3d63] bg-[#192f59] p-5 text-white">
                      <p className="text-sm italic text-[#e4eaf4]">
                        {t(item.clientQuote.quote, locale)}
                      </p>
                      <footer className="mt-2 text-xs font-semibold text-[#94a8d1]">
                        — {t(item.clientQuote.attribution, locale)}
                      </footer>
                    </blockquote>
                  </div>
                </div>

                {item.referenceProject.isEuFunded && (
                  <EuFundingBanner
                    text={t(cms.site.euFundingAcknowledgement, locale)}
                    grantId={item.referenceProject.euGrantPlaceholder}
                    locale={locale}
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Research Focus Areas */}
      <section className="bg-[#192f59] text-white py-16 border-b border-[#2b3d63]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8">
            {locale === "de"
              ? "Forschungsschwerpunkte"
              : "Research focus areas"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area) => (
              <div
                key={area}
                className="rounded-sm border border-[#2b3d63] bg-[#1a2742] p-5 flex items-start gap-3"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#94a8d1] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm sm:text-base font-medium text-white">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach (4 steps) */}
      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59] mb-8">
            {locale === "de"
              ? "Unser Vorgehen im nutzerzentrierten Design"
              : "Our user-centred research approach"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#005eab]">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#192f59]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#3e3e3e]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* R&D Forms: Form 2, Form 4, Form 3 */}
      <section className="bg-[#f3f3f3] py-16">
        <div className="oi-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
                R&amp;D Desk · research@omniintelli.ai
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Forschungspartnerschaft, Studie oder Bericht anfragen"
                  : "Start a research partnership, custom study or report request"}
              </h2>
            </div>
            <Link
              href={localePath(locale, "/human-factors-research/reports")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59]"
            >
              {locale === "de" ? "Alle Berichte ansehen" : "View Reports hub"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ResearchFormsPanel
            locale={locale}
            defaultReportTitle={t(report.title, locale)}
          />
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Suchen Sie einen Forschungspartner für Ihr Konsortium?"
            : "Seeking a human-factors or AI research partner?"
        }
        body={
          locale === "de"
            ? "Für Universitäten, Forschungsinstitute und Unternehmen in Horizon Europe, Digital Europe, Erasmus+ oder Industrieprojekten."
            : "For universities, research institutes and companies looking for a research or consortium partner."
        }
        ctaLabel={
          locale === "de" ? "Mit uns kooperieren" : "Collaborate with us"
        }
        ctaHref="/human-factors-research#collaborate"
        locale={locale}
      />
    </>
  );
}

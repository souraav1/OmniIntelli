import React from "react";
import type { Metadata } from "next";
import { ArrowRight, Building, CheckCircle2, GraduationCap, Users } from "lucide-react";
import { CareersJobsAndForm } from "@/components/CareersInteractiveSection";
import { SmartForm } from "@/components/SmartForm";
import { ClosingCtaSection, PageHero } from "@/components/Visuals";
import { getCmsData } from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import { normalizeLocale } from "@/lib/i18n";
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
    path: "/careers",
    title:
      locale === "de"
        ? "Karriere & Talente — Die richtigen Experten am richtigen Ort"
        : "Careers & Recruitment — The right experts, in the right place",
    description:
      locale === "de"
        ? "Talentlösungen für Unternehmen, Bewerbung für das Expertennetzwerk und offene Stellen bei OmniIntelli."
        : "Talent solutions for companies, joining the OmniIntelli Expert Network and careers at OmniIntelli.",
  });
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();

  const whyWorkWithUs =
    locale === "de"
      ? [
          {
            title: "Sinnstiftende Projekte",
            desc: "Arbeit an vertrauenswürdiger KI, Sicherheit und EU-Forschung mit realem Nutzen.",
          },
          {
            title: "Interdisziplinäre Teams",
            desc: "Direkte Zusammenarbeit aus Psychologie, Software-Engineering, KI und Cyber Security.",
          },
          {
            title: "Kontinuierliche Weiterbildung",
            desc: "Zugang zu Weiterbildungsprogrammen in Kooperation mit der ESDST School.",
          },
          {
            title: "Flexibel & Remote-freundlich",
            desc: "Vertrauensarbeitszeit und moderne Zusammenarbeit über europäische Standorte hinweg.",
          },
        ]
      : [
          {
            title: "Meaningful projects",
            desc: "Build trustworthy AI, safety-critical interfaces and applied European research.",
          },
          {
            title: "Interdisciplinary teams",
            desc: "Work directly alongside human-factors scientists, engineers, educators and security leads.",
          },
          {
            title: "Continuous learning",
            desc: "Ongoing upskilling and academic exchange backed by ESDST School.",
          },
          {
            title: "Flexible & remote-friendly",
            desc: "Remote-friendly European collaboration with transparent autonomy.",
          },
        ];

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Recruiting & Karriere" : "Recruitment & Careers"}
        title={
          locale === "de"
            ? "Die richtigen Experten am richtigen Ort."
            : "The right experts, in the right place."
        }
        description={
          locale === "de"
            ? "Drei klare Einstiegspunkte: Fachkräfte für Unternehmen, Aufnahme in das OmniIntelli-Expertennetzwerk und offene Positionen in unserem Kernteam."
            : "Three clear pathways: talent solutions for organisations hiring specialists, applying to the OmniIntelli Expert Network, and open roles at OmniIntelli."
        }
        imageUrl="/images/hero-collaboration.jpg"
      />

      {/* Three Entry Point Summary Cards */}
      <section className="bg-white py-14 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between">
            <div>
              <Building className="h-6 w-6 text-[#005eab] mb-4" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#004b8a]">
                1 · {locale === "de" ? "Für Unternehmen" : "For companies"}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#192f59]">
                {locale === "de" ? "Talent-Lösungen" : "Talent solutions"}
              </h2>
              <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                {locale === "de"
                  ? "Wir finden und platzieren Fachkräfte für KI, Cybersicherheit, EdTech, Automatisierung, Daten und Softwareentwicklung — als Festanstellung, Vertrag, Freelance oder Projektteam."
                  : "We find and place specialists in AI, cyber security, EdTech, automation, data and software engineering: permanent placement, contract and freelance experts, and dedicated project teams."}
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#talent-request"
                className="inline-flex items-center gap-2 rounded-sm bg-[#192f59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005eab] transition-colors"
              >
                {locale === "de" ? "Fachkräfte anfragen" : "Request talent"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded border-2 border-[#005eab] bg-white p-6 flex flex-col justify-between">
            <div>
              <Users className="h-6 w-6 text-[#005eab] mb-4" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#004b8a]">
                2 · {locale === "de" ? "Für Experten" : "For experts"}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Expertennetzwerk beitreten"
                  : "Join our experts network"}
              </h2>
              <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                {locale === "de"
                  ? "Arbeiten Sie als Freelancer, Berater, Forscher oder Trainer an Forschungsprojekten, Kundenmandaten und Weiterbildungsprogrammen mit."
                  : "Work on research projects, client engagements and training programmes as a freelancer, consultant or trainer — backed by the Expert Network Membership Agreement."}
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#apply-network"
                className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004b8a] transition-colors"
              >
                {locale === "de"
                  ? "Für das Netzwerk bewerben"
                  : "Apply to the network"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between">
            <div>
              <GraduationCap className="h-6 w-6 text-[#005eab] mb-4" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#004b8a]">
                3 · {locale === "de" ? "Kernteam" : "Core Team"}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Karriere bei OmniIntelli"
                  : "Careers at OmniIntelli"}
              </h2>
              <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                {locale === "de"
                  ? "Offene Festanstellungen und Projektpositionen in Forschung, Entwicklung und Sicherheit — inklusive Initiativbewerbung."
                  : "Open roles across research, engineering and security — plus an open application pathway."}
              </p>
            </div>
            <div className="mt-6">
              <a
                href="#open-roles"
                className="inline-flex items-center gap-2 rounded-sm bg-[#192f59] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005eab] transition-colors"
              >
                {locale === "de" ? "Offene Stellen ansehen" : "View open roles"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-[#192f59] text-white py-14 border-b border-[#2b3d63]">
        <div className="oi-container">
          <h2 className="font-display text-2xl font-bold mb-6">
            {locale === "de"
              ? "Warum mit OmniIntelli arbeiten"
              : "Why work with us"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyWorkWithUs.map((item) => (
              <div
                key={item.title}
                className="rounded-sm border border-[#2b3d63] bg-[#1a2742] p-5 space-y-2"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#94a8d1]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#e4eaf4]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form 10: Talent Request (Employers) */}
      <section
        id="talent-request"
        className="bg-white py-16 border-b border-[#e6e6e6]"
      >
        <div className="oi-container max-w-4xl space-y-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
              1 · For Companies · talent@omniintelli.ai
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {locale === "de"
                ? "Talent-Lösungen für Arbeitgeber"
                : "Talent solutions — Request specialists"}
            </h2>
          </div>
          <div className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 sm:p-8">
            <SmartForm formNumber={10} locale={locale} />
          </div>
        </div>
      </section>

      {/* Form 11: Expert Network Application */}
      <section
        id="apply-network"
        className="bg-[#f3f3f3] py-16 border-b border-[#e6e6e6]"
      >
        <div className="oi-container max-w-4xl space-y-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005eab]">
              2 · For Experts · experts@omniintelli.ai
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {locale === "de"
                ? "Bewerbung für das Expertennetzwerk"
                : "Apply to join the OmniIntelli Expert Network"}
            </h2>
            <p className="mt-2 text-sm text-[#3e3e3e]">
              {locale === "de"
                ? "Nach erfolgreicher Prüfung folgt der Abschluss der Mitgliedsvereinbarung (Expert Network Membership Agreement) sowie die schriftliche Profilfreigabe vor Veröffentlichung."
                : "Selected applicants proceed to sign the Expert Network Membership Agreement, receive an official OmniIntelli email, complete Annex A and approve their final profile text before publication."}
            </p>
          </div>
          <div className="rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm formNumber={11} locale={locale} />
          </div>
        </div>
      </section>

      {/* Form 12: Open Roles + Open Application */}
      <section className="bg-[#f3f3f3] py-16">
        <div className="oi-container max-w-5xl">
          <CareersJobsAndForm locale={locale} jobs={cms.jobs} />
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Lernen Sie unser bestehendes Expertennetzwerk kennen"
            : "Meet the verified specialists already in our network"
        }
        body={
          locale === "de"
            ? "Entdecken Sie die Fachgebiete, in denen unsere Expertinnen und Experten arbeiten."
            : "Browse approved specialist profiles grouped by domain."
        }
        ctaLabel={
          locale === "de" ? "Unsere Experten ansehen" : "Explore Our Experts"
        }
        ctaHref="/experts"
        locale={locale}
      />
    </>
  );
}

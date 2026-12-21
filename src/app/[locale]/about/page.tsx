import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Compass,
  Cpu,
  FlaskConical,
  Mail,
  MapPin,
  TrendingUp,
} from "lucide-react";
import {
  ClosingCtaSection,
  PageHero,
  PlaceholderMediaFrame,
  ValuesRow,
} from "@/components/Visuals";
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
    path: "/about",
    title:
      locale === "de"
        ? "Über uns — Die Brücke zwischen Mensch und Technologie"
        : "About OmniIntelli — The bridge between people and intelligent technology",
    description:
      locale === "de"
        ? "Wer wir sind, unser Ansatz, das Kernteam, unser Expertennetzwerk und unsere Werte."
        : "Who we are, our four-step approach, core team, experts network, values and partners.",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const cms = await getCmsData();

  const approachSteps = [
    {
      num: "01",
      title: locale === "de" ? "Forschen (Research)" : "Research",
      text:
        locale === "de"
          ? "Wir untersuchen zuerst das reale Problem, die Arbeitsabläufe und die empirische Evidenz."
          : "We study the problem and the evidence first.",
      icon: FlaskConical,
    },
    {
      num: "02",
      title: locale === "de" ? "Entwickeln (Build)" : "Build",
      text:
        locale === "de"
          ? "Wir gestalten und entwickeln Software und KI passgenau für die Menschen, die damit arbeiten."
          : "We design and engineer software and AI that fit the people who use it.",
      icon: Cpu,
    },
    {
      num: "03",
      title: locale === "de" ? "Befähigen (Enable)" : "Enable",
      text:
        locale === "de"
          ? "Wir integrieren, testen und sichern Lösungen zuverlässig in realen Organisationen."
          : "We implement, integrate and secure solutions inside real organisations.",
      icon: Compass,
    },
    {
      num: "04",
      title: locale === "de" ? "Wachsen (Grow)" : "Grow",
      text:
        locale === "de"
          ? "Wir qualifizieren Teams und stellen die Experten bereit, die kontinuierliche Weiterentwicklung sichern."
          : "We train teams and supply the experts they need to keep improving.",
      icon: TrendingUp,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={locale === "de" ? "Über OmniIntelli" : "About OmniIntelli"}
        title={
          locale === "de"
            ? "Die Brücke zwischen Menschen und intelligenter Technologie."
            : "The bridge between people and intelligent technology."
        }
        description={t(cms.site.positioning, locale)}
        imageUrl="/images/hero-collaboration.jpg"
      />

      {/* Who we are + Mission & Vision */}
      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {locale === "de" ? "Wer wir sind" : "Who we are"}
            </h2>
            <p className="text-base text-[#3e3e3e] leading-relaxed">
              {locale === "de"
                ? "OmniIntelli ist ein interdisziplinäres Technologie- und KI-Unternehmen. Wir bringen Forschende, Ingenieure, Pädagogen und Sicherheitsspezialisten zusammen, um Organisationen beim Verstehen, Entwickeln und Einführen intelligenter Technologie zu helfen — von EU-geförderter Forschung und Branchenberichten bis zu produktiver Software, Fachberatung und praxisnaher Weiterbildung."
                : "OmniIntelli is an interdisciplinary technology and AI company bringing together researchers, engineers, educators and security specialists to help organisations understand, build and adopt intelligent technology, from EU-funded research and industry reports to production software, expert consulting and practical training."}
            </p>
            <p className="text-sm text-[#5e5e5e]">
              {t(cms.site.domainStatusNote, locale)}
            </p>
          </div>

          <div className="lg:col-span-5 grid gap-4">
            <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#005eab]">
                {locale === "de" ? "Mission" : "Our Mission"}
              </p>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#192f59]">
                {t(cms.site.mission, locale)}
              </p>
            </div>
            <div className="rounded-sm border border-[#2b3d63] bg-[#192f59] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#94a8d1]">
                {locale === "de" ? "Vision" : "Our Vision"}
              </p>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#e4eaf4]">
                {t(cms.site.vision, locale)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our approach (4 icon steps) */}
      <section className="bg-[#f3f3f3] py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59] mb-8">
            {locale === "de" ? "Unser Ansatz" : "Our approach"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-sm border border-[#e6e6e6] bg-white p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#005eab]">
                      {step.num}
                    </span>
                    <Icon className="h-5 w-5 text-[#192f59]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#192f59]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Team & Experts Network */}
      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Unser Kernteam & Expertennetzwerk"
                  : "Our core team & experts network"}
              </h2>
              <p className="mt-2 text-base text-[#3e3e3e]">
                {locale === "de"
                  ? "Unser Kernteam arbeitet eng mit einem spezialisierten Netzwerk aus KI, Cybersicherheit, EdTech, Automatisierung und Engineering zusammen."
                  : "Our core team works with a growing network of specialists in AI, cyber security, EdTech, automation, data and engineering."}
              </p>
            </div>
            <Link
              href={localePath(locale, "/careers#apply-network")}
              className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004b8a] transition-colors shrink-0"
            >
              {locale === "de"
                ? "Dem Expertennetzwerk beitreten"
                : "Join our experts network"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cms.coreTeam.map((member) => {
              const initials = member.namePlaceholder
                .replace(/^(Prof\.|Dr\.)\s*/gi, "")
                .replace(/^(Prof\.|Dr\.)\s*/gi, "")
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() || "")
                .join("");

              return (
                <article
                  key={member.id}
                  className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5 space-y-4"
                >
                  {member.imageUrl ? (
                    <PlaceholderMediaFrame
                      aspect="aspect-[4/3]"
                      tag={t(member.photoLabel, locale)}
                      caption=""
                      imageUrl={member.imageUrl}
                      alt={member.namePlaceholder}
                      portrait
                    />
                  ) : (
                    <div
                      className="rounded-sm border border-[#e6e6e6] bg-[#192f59] aspect-[4/3] flex flex-col items-center justify-center text-white"
                      aria-label={member.namePlaceholder}
                    >
                      <span className="font-display text-4xl font-bold tracking-wide text-[#e4eaf4]">
                        {initials}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-base font-bold text-[#192f59]">
                      {member.namePlaceholder}
                    </h3>
                    <p className="text-xs font-semibold text-[#004b8a] mt-0.5">
                      {t(member.role, locale)}
                    </p>
                    <p className="mt-2 text-sm text-[#3e3e3e]">
                      {t(member.focus, locale)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Row */}
      <section className="bg-[#f3f3f3] py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59] mb-8">
            {locale === "de" ? "Unsere Werte" : "Our values"}
          </h2>
          <ValuesRow values={cms.site.values} locale={locale} />
        </div>
      </section>

      {/* Partners and memberships */}
      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#192f59]">
              {locale === "de"
                ? "Partner & Mitgliedschaften"
                : "Partners and memberships"}
            </h2>
            <p className="mt-2 text-sm text-[#3e3e3e]">
              {locale === "de"
                ? "Akademische und institutionelle Partnerschaften."
                : "Academic and institutional partnerships."}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cms.partners.map((partner) => (
              <div
                key={partner.id}
                className="rounded-sm border border-[#e6e6e6] border-l-4 border-l-[#005eab] bg-[#f3f3f3] p-6 flex flex-col items-start justify-center min-h-[104px] gap-2"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#005eab]">
                  {partner.group}
                </span>
                {partner.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={partner.imageUrl}
                    alt={t(partner.namePlaceholder, locale)}
                    className="max-h-10 w-auto object-contain"
                  />
                ) : null}
                <p className="text-sm font-semibold text-[#192f59]">
                  {t(partner.namePlaceholder, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Block */}
      <section className="bg-[#f3f3f3] py-14">
        <div className="oi-container">
          <div className="rounded border border-[#e6e6e6] bg-white p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#192f59]">
                {locale === "de"
                  ? "Teilen Sie Ihre Idee mit uns. Wir lesen jede Nachricht."
                  : "Share your idea with us. We read every message."}
              </h2>
              <div className="flex flex-wrap gap-6 text-sm text-[#3e3e3e]">
                <span className="inline-flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#005eab] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="whitespace-pre-line">{t(cms.site.address, locale)}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#005eab]" aria-hidden="true" />
                  {cms.site.email}
                </span>
              </div>
            </div>
            <div className="md:text-right">
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex items-center gap-2 rounded-sm bg-[#192f59] px-5 py-3 text-sm font-semibold text-white hover:bg-[#005eab] transition-colors"
              >
                {locale === "de" ? "Zum Anfrageformular" : "Open enquiry form"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Bereit für eine Zusammenarbeit?"
            : "Ready to explore a project or partnership?"
        }
        body={t(cms.site.replyTimeEnquiry, locale)}
        ctaLabel={locale === "de" ? "Kontakt aufnehmen" : "Contact us"}
        ctaHref="/contact"
        locale={locale}
      />
    </>
  );
}

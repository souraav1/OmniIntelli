import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Award, BookOpen, Globe, Lock } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import { TalkTriggerButton } from "@/components/TalkTriggerButton";
import {
  ClosingCtaSection,
  JsonLd,
  PageHero,
  PlaceholderMediaFrame,
} from "@/components/Visuals";
import {
  getPublishedExpertBySlug,
  getPublishedExperts,
} from "@/lib/cms/store";
import type { Locale } from "@/lib/cms/types";
import {
  getSiteUrl,
  localePath,
  normalizeLocale,
  t,
  tList,
} from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const experts = await getPublishedExperts();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "de"]) {
    for (const expert of experts) {
      params.push({ locale, slug: expert.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = normalizeLocale(raw);
  const expert = await getPublishedExpertBySlug(slug);
  if (!expert) return {};
  return buildPageMetadata({
    locale,
    path: `/experts/${expert.slug}`,
    title: `${expert.displayName} — ${expert.roleTitle}`,
    description: t(expert.headline, locale),
  });
}

export default async function ExpertDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = normalizeLocale(raw);
  const expert = await getPublishedExpertBySlug(slug);
  if (!expert) notFound();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: expert.displayName,
    jobTitle: expert.roleTitle,
    description: t(expert.headline, locale),
    url: `${getSiteUrl()}${localePath(locale, `/experts/${expert.slug}`)}`,
    worksFor: {
      "@type": "Organization",
      name: "OmniIntelli Expert Network",
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <PageHero
        eyebrow={`${t(expert.domain, locale)} · ${expert.roleTitle}`}
        title={expert.displayName}
        description={t(expert.headline, locale)}
      >
        <TalkTriggerButton
          label={
            locale === "de"
              ? "Anfrage über OmniIntelli stellen"
              : "Contact via OmniIntelli (Form 1)"
          }
          topic="Services"
        />
        <a
          href="#project-enquiry"
          className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#1a2742] px-5 py-3 text-sm font-semibold text-white hover:border-[#94a8d1] transition-colors"
        >
          {locale === "de"
            ? "Projekt mit diesem Experten anfragen"
            : "Request project proposal (Form 7)"}
        </a>
      </PageHero>

      <section className="bg-white py-16 border-b border-[#e6e6e6]">
        <div className="oi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6">
            <PlaceholderMediaFrame
              aspect="aspect-square"
              tag={expert.roleTitle}
              caption={t(expert.photoPlaceholderLabel, locale)}
              imageUrl={expert.imageUrl}
              alt={expert.displayName}
              portrait
            />

            <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5 space-y-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#004b8a]">
                  {locale === "de" ? "Kompetenzen" : "Expertise tags"}
                </h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {expert.expertiseTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#e6e6e6] bg-white px-2.5 py-1 text-xs font-medium text-[#192f59]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#004b8a] flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  {locale === "de" ? "Sprachen" : "Languages"}
                </h2>
                <p className="mt-1 text-sm text-[#192f59]">
                  {expert.languages.join(", ")}
                </p>
              </div>

              <div className="rounded-sm border border-[#005eab]/30 bg-white p-3 text-xs text-[#3e3e3e] flex items-start gap-2">
                <Lock className="h-4 w-4 text-[#004b8a] shrink-0 mt-0.5" />
                <span>
                  {locale === "de"
                    ? "Aus Compliance-Gründen werden keine persönlichen Kontaktdaten veröffentlicht. Jede Anfrage wird direkt von OmniIntelli koordiniert."
                    : "Per Expert Network rules, personal contact details are never displayed. Every engagement is contracted and delivered through OmniIntelli."}
                </span>
              </div>
            </div>

            <Link
              href={localePath(locale, "/experts")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004b8a] hover:text-[#192f59]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {locale === "de"
                ? "Zurück zur Expertenübersicht"
                : "Back to Our Experts"}
            </Link>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-6">
              <h2 className="font-display text-xl font-bold text-[#192f59]">
                {locale === "de" ? "Profil & Biografie" : "Biography (Annex A)"}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3e3e3e] leading-relaxed">
                {t(expert.bio, locale)}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#192f59] mb-4">
                {locale === "de" ? "Ausgewählte Projekte" : "Past projects"}
              </h2>
              <div className="space-y-4">
                {expert.pastProjects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm border border-[#e6e6e6] bg-white p-5"
                  >
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#005eab]">
                      {t(proj.sector, locale)}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#192f59]">
                      {t(proj.title, locale)}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#3e3e3e]">
                      {t(proj.summary, locale)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5">
                <h2 className="font-display text-base font-bold text-[#192f59] flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#005eab]" aria-hidden="true" />
                  {locale === "de" ? "Wesentliche Erfolge" : "Key achievements"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#3e3e3e]">
                  {tList(expert.keyAchievements, locale).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-5">
                <h2 className="font-display text-base font-bold text-[#192f59] flex items-center gap-2">
                  <BookOpen
                    className="h-4 w-4 text-[#005eab]"
                    aria-hidden="true"
                  />
                  {locale === "de" ? "Publikationen" : "Publications"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#3e3e3e]">
                  {tList(expert.publications, locale).map((pub) => (
                    <li key={pub}>• {pub}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="project-enquiry" className="bg-[#f3f3f3] py-16">
        <div className="oi-container max-w-4xl">
          <div className="rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 shadow-sm">
            <SmartForm formNumber={7} locale={locale} />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Selbst als Spezialist im OmniIntelli-Netzwerk mitwirken?"
            : "Want to join the OmniIntelli Expert Network?"
        }
        body={
          locale === "de"
            ? "Bewerben Sie sich über unser Expertennetzwerk-Formular."
            : "Apply to work on research, consulting and training engagements through OmniIntelli."
        }
        ctaLabel={
          locale === "de"
            ? "Jetzt bewerben (Formular 11)"
            : "Join our experts network"
        }
        ctaHref="/careers#apply-network"
        locale={locale}
      />
    </>
  );
}

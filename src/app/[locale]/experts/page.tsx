import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { TalkTriggerButton } from "@/components/TalkTriggerButton";
import {
  ClosingCtaSection,
  PageHero,
  PlaceholderMediaFrame,
} from "@/components/Visuals";
import { getCmsData, getPublishedExperts } from "@/lib/cms/store";
import type { Locale, PublicExpertProfile } from "@/lib/cms/types";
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
    path: "/experts",
    title:
      locale === "de"
        ? "Unsere Experten — Anerkannte Spezialisten, ein Team"
        : "Our Experts — Recognised experts, one trusted team",
    description:
      locale === "de"
        ? "Das OmniIntelli-Expertennetzwerk nach Fachgebieten — zentrale Beauftragung und Qualitätsverantwortung über OmniIntelli."
        : "The OmniIntelli Expert Network grouped by domain. Every expert works through OmniIntelli with one contract and one accountable team.",
  });
}

export default async function ExpertsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = normalizeLocale(raw);
  const [experts, cms] = await Promise.all([
    getPublishedExperts(),
    getCmsData(),
  ]);

  // Group approved experts by domain
  const domainGroups = new Map<
    string,
    { domainTitle: string; items: PublicExpertProfile[] }
  >();
  for (const exp of experts) {
    const key = exp.domainKey;
    const existing = domainGroups.get(key);
    if (existing) {
      existing.items.push(exp);
    } else {
      domainGroups.set(key, {
        domainTitle: t(exp.domain, locale),
        items: [exp],
      });
    }
  }

  return (
    <>
      <PageHero
        eyebrow={
          locale === "de"
            ? "OmniIntelli Expertennetzwerk"
            : "OmniIntelli Expert Network"
        }
        title={
          locale === "de"
            ? "Anerkannte Experten, ein verlässliches Team."
            : "Recognised experts, one trusted team."
        }
        description={
          locale === "de"
            ? "Unser Kernteam arbeitet mit führenden Spezialistinnen und Spezialisten aus KI, Cybersicherheit, EdTech und Automatisierung zusammen. Jede Fachkraft arbeitet über OmniIntelli — Kunden erhalten einen Partner, einen Vertrag und ein verantwortliches Team."
            : "Our core team works with a network of leading specialists in AI, cyber security, EdTech, automation and more. Every expert works through OmniIntelli, so clients get one partner, one contract and one team responsible from start to finish."
        }
      >
        <TalkTriggerButton
          label={
            locale === "de"
              ? "Experten über OmniIntelli anfragen"
              : "Enquire via OmniIntelli"
          }
          topic="Services"
        />
        <Link
          href={localePath(locale, "/careers#apply-network")}
          className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-[#1a2742] px-5 py-3 text-sm font-semibold text-white hover:border-[#94a8d1] transition-colors"
        >
          {locale === "de"
            ? "Dem Expertennetzwerk beitreten"
            : "Join our experts network"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Governance & Core Team Distinction Notice */}
      <section className="bg-[#f3f3f3] py-8 border-b border-[#e6e6e6]">
        <div className="oi-container flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="h-5 w-5 text-[#004b8a] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-[#3e3e3e]">
              <strong className="text-[#192f59]">
                {locale === "de"
                  ? "Geprüfte Netzwerk-Governance:"
                  : "Network governance & approval rule:"}
              </strong>{" "}
              {locale === "de"
                ? "Unabhängig vom Kernteam (siehe Über uns) erscheint hier ausschließlich, wer die Netzwerk-Vereinbarung unterzeichnet und den finalen Profiltext schriftlich freigegeben hat. Kontaktanfragen laufen stets über OmniIntelli."
                : "Kept visually distinct from the OmniIntelli core team. Only experts who have signed the Expert Network Membership Agreement and approved their Annex A profile text in writing are published here. All enquiries route through OmniIntelli."}
            </p>
          </div>
          <Link
            href={localePath(locale, "/about")}
            className="shrink-0 text-xs font-semibold text-[#004b8a] underline underline-offset-4 hover:text-[#192f59]"
          >
            {locale === "de"
              ? "Kernteam auf „Über uns“ ansehen"
              : "View Core Team on About"}
          </Link>
        </div>
      </section>

      {/* Experts grouped by domain */}
      <section className="bg-white py-16">
        <div className="oi-container space-y-14">
          {Array.from(domainGroups.entries()).map(([domainKey, group]) => (
            <div key={domainKey} className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#e6e6e6] pb-3">
                <h2 className="font-display text-2xl font-bold text-[#192f59]">
                  {group.domainTitle}
                </h2>
                <span className="rounded bg-[#f3f3f3] px-2.5 py-1 text-xs font-semibold text-[#004b8a]">
                  {group.items.length}{" "}
                  {group.items.length === 1 ? "Expert" : "Experts"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((expert) => (
                  <article
                    key={expert.id}
                    className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 flex flex-col justify-between hover:border-[#005eab] transition-colors"
                  >
                    <div className="space-y-4">
                      <PlaceholderMediaFrame
                        aspect="aspect-[4/3]"
                        tag={expert.roleTitle}
                        caption={t(expert.photoPlaceholderLabel, locale)}
                        imageUrl={expert.imageUrl}
                        alt={expert.displayName}
                        portrait
                      />

                      <div>
                        <span className="inline-block rounded bg-[#192f59] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {expert.roleTitle}
                        </span>
                        <h3 className="mt-2 font-display text-lg font-bold text-[#192f59]">
                          {expert.displayName}
                        </h3>
                        <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
                          {t(expert.headline, locale)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {expert.expertiseTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#e6e6e6] bg-white px-2 py-0.5 text-[11px] font-medium text-[#004b8a]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#e6e6e6] flex items-center justify-between gap-3">
                      <Link
                        href={localePath(locale, `/experts/${expert.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#192f59] hover:text-[#005eab]"
                      >
                        {locale === "de" ? "Profil ansehen" : "Full profile"}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#5e5e5e]">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        {locale === "de" ? "Via OmniIntelli" : "Via OmniIntelli"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingCtaSection
        heading={
          locale === "de"
            ? "Möchten Sie Teil unseres Expertennetzwerks werden?"
            : "Are you a specialist interested in joining the OmniIntelli Expert Network?"
        }
        body={
          locale === "de"
            ? `Bewerben Sie sich über unser Karriereportal (Formular 11). ${t(cms.site.replyTimeEnquiry, locale)}`
            : "Collaborate on research consortia, client engagements and ESDST training programmes as a consultant, trainer or researcher."
        }
        ctaLabel={
          locale === "de"
            ? "Dem Expertennetzwerk beitreten"
            : "Join our experts network"
        }
        ctaHref="/careers#apply-network"
        locale={locale}
      />
    </>
  );
}

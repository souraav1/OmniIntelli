"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, SlidersHorizontal } from "lucide-react";
import { BrandMark } from "@/components/Visuals";
import { useSiteContext } from "@/components/SiteContext";
import type { Locale, SiteConfig } from "@/lib/cms/types";
import { getUiDictionary, localePath, t } from "@/lib/i18n";

export function SiteFooter({
  locale,
  site,
}: {
  locale: Locale;
  site: SiteConfig;
}) {
  const dict = getUiDictionary(locale);
  const { openCookieModal, openExpertModal } = useSiteContext();

  return (
    <footer className="bg-[#050914] text-white border-t border-[#1B2845] mt-auto">
      <div className="oi-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & ESDST Venture Link */}
          <div className="space-y-4">
            <BrandMark dark />
            <p className="text-sm text-[#D8E3F8] leading-relaxed">
              {t(site.positioning, locale)}
            </p>
            <div className="inline-flex flex-col gap-1.5 rounded-lg border border-[#1B2845] bg-[#0B1224] p-3 text-xs">
              <span className="font-semibold text-[#5B9BFF]">
                {dict.footer.ventureBadge}
              </span>
              <a
                href={site.esdstSchoolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:text-[#5B9BFF] transition-colors font-medium"
              >
                {dict.footer.visitEsdst} (esdst.eu)
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Main Navigation */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#5B9BFF] mb-4">
              {dict.footer.navigationHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#D8E3F8]">
              {dict.navItems.slice(0, 7).map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary & Capabilities */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#5B9BFF] mb-4">
              {dict.footer.capabilitiesHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#D8E3F8]">
              <li>
                <Link
                  href={localePath(locale, "/expertise")}
                  className="hover:text-white transition-colors"
                >
                  {locale === "de" ? "Kompetenzfelder" : "Expertise areas"}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/human-factors-research/reports")}
                  className="hover:text-white transition-colors"
                >
                  {locale === "de" ? "Branchenberichte" : "Industry reports"}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products/support")}
                  className="hover:text-white transition-colors"
                >
                  {dict.supportLink}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/about")}
                  className="hover:text-white transition-colors"
                >
                  {locale === "de" ? "Über uns" : "About"}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/insights")}
                  className="hover:text-white transition-colors"
                >
                  Insights
                </Link>
              </li>
              <li>
                <a
                  href={site.esdstSchoolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#5B9BFF] hover:text-white transition-colors"
                >
                  {locale === "de" ? "Weiterbildung (ESDST)" : "Training (ESDST School)"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#5B9BFF]">
              {dict.footer.contactHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D8E3F8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#5B9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(site.address, locale)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#5B9BFF] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-white transition-colors"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#5B9BFF] shrink-0" aria-hidden="true" />
                <span>{site.phone}</span>
              </li>
            </ul>
            <div className="pt-1 flex flex-wrap gap-2">
              {["[Social Link 1]", "[Social Link 2]", "[Social Link 3]"].map((social) => (
                <span
                  key={social}
                  className="rounded border border-[#1B2845] bg-[#0B1224] px-2.5 py-1 text-xs text-[#D8E3F8]"
                >
                  {social}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openExpertModal()}
              className="w-full sm:w-auto rounded-lg bg-[#0B5FFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors cursor-pointer"
            >
              {dict.talkToExpert}
            </button>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-12 pt-8 border-t border-[#1B2845] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-[#D8E3F8]">
          <p>{dict.footer.copyright}</p>
          <nav
            aria-label={dict.footer.legalHeading}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <Link
              href={localePath(locale, "/legal/impressum")}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              {dict.footer.impressum}
            </Link>
            <Link
              href={localePath(locale, "/legal/privacy")}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              {dict.footer.privacy}
            </Link>
            <button
              type="button"
              onClick={openCookieModal}
              className="inline-flex items-center gap-1 text-[#5B9BFF] hover:text-white underline-offset-4 hover:underline cursor-pointer"
            >
              <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
              {dict.footer.cookieSettings}
            </button>
            <Link
              href={localePath(locale, "/legal/terms")}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              {dict.footer.terms}
            </Link>
            <Link
              href={localePath(locale, "/legal/accessibility")}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              {dict.footer.accessibility}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

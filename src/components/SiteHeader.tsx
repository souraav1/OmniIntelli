"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, Menu, MessageSquare, X } from "lucide-react";
import { BrandMark } from "@/components/Visuals";
import { useSiteContext } from "@/components/SiteContext";
import type { Locale } from "@/lib/cms/types";
import { getUiDictionary, localePath, stripLocalePrefix } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getUiDictionary(locale);
  const pathname = usePathname() || "/";
  const baseRoute = stripLocalePrefix(pathname);
  const { openExpertModal } = useSiteContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const enHref = localePath("en", baseRoute);
  const deHref = localePath("de", baseRoute);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur border-b border-[#DCE5F2]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#0B5FFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.skipToContent}
      </a>

      {/* Obsidian Utility Strip */}
      <div className="bg-[#050914] text-white text-xs border-b border-[#1B2845]">
        <div className="oi-container flex flex-wrap items-center justify-between gap-2 py-2">
          <p className="text-[#D8E3F8] truncate max-w-[260px] sm:max-w-none">
            {dict.utilityBanner}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={localePath(locale, "/products/support")}
              className="hidden sm:inline text-[#D8E3F8] hover:text-white transition-colors"
            >
              {dict.supportLink}
            </Link>
            <Link
              href="/admin"
              className="hidden sm:inline text-[#5B9BFF] hover:text-white transition-colors font-medium"
            >
              {dict.cmsLink}
            </Link>

            <div
              className="inline-flex items-center gap-1 rounded border border-[#1B2845] bg-[#0B1224] px-1.5 py-0.5"
              role="group"
              aria-label={dict.languageLabel}
            >
              <Globe className="h-3 w-3 text-[#5B9BFF] mr-0.5" aria-hidden="true" />
              <Link
                href={enHref}
                lang="en"
                hrefLang="en"
                className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  locale === "en"
                    ? "bg-[#0B5FFF] text-white"
                    : "text-[#D8E3F8] hover:text-white"
                }`}
              >
                EN
              </Link>
              <Link
                href={deHref}
                lang="de"
                hrefLang="de"
                className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  locale === "de"
                    ? "bg-[#0B5FFF] text-white"
                    : "text-[#D8E3F8] hover:text-white"
                }`}
              >
                DE
              </Link>
            </div>

            <button
              type="button"
              onClick={() => openExpertModal()}
              className="inline-flex items-center gap-1.5 rounded bg-[#0B5FFF] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors cursor-pointer"
            >
              <MessageSquare className="h-3 w-3" aria-hidden="true" />
              {dict.talkToExpert}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Exact 11 items in required order) */}
      <div className="oi-container flex items-center justify-between gap-4 py-3.5">
        <Link
          href={localePath(locale, "/")}
          className="shrink-0"
          aria-label="OmniIntelli Home"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}
          className="hidden xl:flex items-center gap-3.5 2xl:gap-4"
        >
          {dict.navItems.map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} — ${dict.externalTrainingNote}`}
                  className="inline-flex items-center gap-0.5 rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-2.5 py-1 text-[13px] font-semibold text-[#0745C4] hover:border-[#0B5FFF] hover:bg-[#EBF2FF] transition-colors whitespace-nowrap"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            }

            const target = localePath(locale, item.href);
            const active =
              item.href === "/"
                ? baseRoute === "/"
                : baseRoute === item.href ||
                  baseRoute.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={target}
                aria-current={active ? "page" : undefined}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors py-1 border-b-2 ${
                  active
                    ? "border-[#0B5FFF] text-[#050914] font-semibold"
                    : "border-transparent text-[#323B4D] hover:text-[#0B5FFF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="xl:hidden inline-flex items-center gap-2 rounded-lg border border-[#DCE5F2] px-3 py-2 text-sm font-semibold text-[#050914] hover:border-[#0B5FFF] cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
          <span className="sr-only sm:not-sr-only">Menu</span>
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-[#DCE5F2] bg-white"
        >
          <nav
            aria-label={locale === "de" ? "Mobile Navigation" : "Mobile navigation"}
            className="oi-container py-4 flex flex-col gap-1"
          >
            {dict.navItems.map((item) => {
              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 flex items-center justify-between rounded-lg border border-[#0B5FFF]/30 bg-[#F4F7FC] px-3.5 py-2.5 text-sm font-semibold text-[#0745C4]"
                  >
                    <span>{item.label} (ESDST School)</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              }
              const target = localePath(locale, item.href);
              const active =
                item.href === "/"
                  ? baseRoute === "/"
                  : baseRoute === item.href ||
                    baseRoute.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={target}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#EBF2FF] text-[#0745C4] font-semibold"
                      : "text-[#050914] hover:bg-[#F4F7FC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-[#DCE5F2] flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/products/support")}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#323B4D] underline"
              >
                {dict.supportLink}
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-[#0745C4] underline"
              >
                {dict.cmsLink}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

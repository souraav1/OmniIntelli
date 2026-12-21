"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shield, X } from "lucide-react";
import { useSiteContext } from "@/components/SiteContext";
import { getUiDictionary, localePath } from "@/lib/i18n";

export function CookieConsent() {
  const {
    locale,
    cookiePrefs,
    bannerVisible,
    cookieModalOpen,
    openCookieModal,
    closeCookieModal,
    saveCookiePreferences,
    acceptAllCookies,
    rejectOptionalCookies,
  } = useSiteContext();

  const dict = getUiDictionary(locale);
  const [draft, setDraft] = useState<{
    functional?: boolean;
    analytics?: boolean;
    marketing?: boolean;
  }>({});

  const functional = draft.functional ?? cookiePrefs.functional;
  const analytics = draft.analytics ?? cookiePrefs.analytics;
  const marketing = draft.marketing ?? cookiePrefs.marketing;

  function handleOpenModal() {
    setDraft({});
    openCookieModal();
  }

  return (
    <>
      {bannerVisible && !cookieModalOpen && (
        <aside
          aria-label={dict.cookies.bannerTitle}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-lg z-50 rounded-sm border border-[#2b3d63] bg-[#192f59] p-5 text-white shadow-2xl"
        >
          <div className="flex items-start gap-3">
            <Shield
              className="h-5 w-5 text-[#94a8d1] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-3">
              <h2 className="font-display text-sm font-bold">
                {dict.cookies.bannerTitle}
              </h2>
              <p className="text-xs text-[#e4eaf4] leading-relaxed">
                {dict.cookies.bannerDescription}{" "}
                <Link
                  href={localePath(locale, "/legal/privacy")}
                  className="text-[#94a8d1] underline"
                >
                  {dict.footer.privacy}
                </Link>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={rejectOptionalCookies}
                  className="rounded-sm border border-[#94a8d1]/50 bg-[#1a2742] px-3 py-1.5 text-xs font-semibold text-white hover:border-white cursor-pointer"
                >
                  {dict.cookies.rejectAll}
                </button>
                <button
                  type="button"
                  onClick={handleOpenModal}
                  className="rounded-sm border border-[#2b3d63] px-3 py-1.5 text-xs font-medium text-[#e4eaf4] hover:text-white hover:border-[#94a8d1] cursor-pointer"
                >
                  {dict.cookies.customize}
                </button>
                <button
                  type="button"
                  onClick={acceptAllCookies}
                  className="rounded-sm bg-[#005eab] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] cursor-pointer"
                >
                  {dict.cookies.acceptAll}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {cookieModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#192f59]/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-modal-title"
        >
          <div className="w-full max-w-xl rounded border border-[#e6e6e6] bg-white p-6 text-[#192f59] shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-[#e6e6e6] pb-4">
              <div>
                <h2
                  id="cookie-settings-modal-title"
                  className="font-display text-xl font-bold"
                >
                  {dict.cookies.bannerTitle}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#3e3e3e]">
                  {dict.cookies.bannerDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCookieModal}
                aria-label={dict.cookies.close}
                className="rounded-sm p-1.5 text-[#3e3e3e] hover:bg-[#f3f3f3] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3] p-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-[#192f59]">
                    {dict.cookies.categories.necessary.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#3e3e3e]">
                    {dict.cookies.categories.necessary.description}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-[#192f59] px-2.5 py-1 text-[11px] font-semibold text-white">
                  {dict.cookies.alwaysActive}
                </span>
              </div>

              <label className="rounded-sm border border-[#e6e6e6] bg-white p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[#005eab]">
                <div>
                  <span className="block text-sm font-bold text-[#192f59]">
                    {dict.cookies.categories.functional.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#3e3e3e]">
                    {dict.cookies.categories.functional.description}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, functional: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 accent-[#005eab]"
                />
              </label>

              <label className="rounded-sm border border-[#e6e6e6] bg-white p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[#005eab]">
                <div>
                  <span className="block text-sm font-bold text-[#192f59]">
                    {dict.cookies.categories.analytics.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#3e3e3e]">
                    {dict.cookies.categories.analytics.description}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, analytics: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 accent-[#005eab]"
                />
              </label>

              <label className="rounded-sm border border-[#e6e6e6] bg-white p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[#005eab]">
                <div>
                  <span className="block text-sm font-bold text-[#192f59]">
                    {dict.cookies.categories.marketing.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#3e3e3e]">
                    {dict.cookies.categories.marketing.description}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, marketing: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 accent-[#005eab]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#e6e6e6] pt-4">
              <button
                type="button"
                onClick={() => {
                  setDraft({});
                  rejectOptionalCookies();
                }}
                className="rounded-sm border border-[#cfd6e0] px-4 py-2 text-xs font-semibold text-[#192f59] hover:bg-[#f3f3f3] cursor-pointer"
              >
                {dict.cookies.rejectAll}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft({});
                  saveCookiePreferences({ functional, analytics, marketing });
                }}
                className="rounded-sm bg-[#192f59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#005eab] cursor-pointer"
              >
                {dict.cookies.savePreferences}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft({});
                  acceptAllCookies();
                }}
                className="rounded-sm bg-[#005eab] px-4 py-2 text-xs font-semibold text-white hover:bg-[#004b8a] cursor-pointer"
              >
                {dict.cookies.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

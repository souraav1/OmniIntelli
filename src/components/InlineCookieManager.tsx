"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useSiteContext } from "@/components/SiteContext";
import { getUiDictionary } from "@/lib/i18n";

export function InlineCookieManager() {
  const {
    locale,
    cookiePrefs,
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
  const [savedToast, setSavedToast] = useState(false);

  const functional = draft.functional ?? cookiePrefs.functional;
  const analytics = draft.analytics ?? cookiePrefs.analytics;
  const marketing = draft.marketing ?? cookiePrefs.marketing;

  function handleSave() {
    saveCookiePreferences({ functional, analytics, marketing });
    setDraft({});
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  }

  return (
    <div className="rounded border border-[#e6e6e6] bg-[#f3f3f3] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl font-bold text-[#192f59]">
          {dict.cookies.bannerTitle}
        </h2>
        {savedToast && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004b8a]"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {locale === "de" ? "Gespeichert" : "Preferences saved"}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="rounded-sm border border-[#e6e6e6] bg-white p-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#192f59]">
              {dict.cookies.categories.necessary.title}
            </p>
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

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => {
            setDraft({});
            rejectOptionalCookies();
          }}
          className="rounded-sm border border-[#cfd6e0] bg-white px-4 py-2 text-xs font-semibold text-[#192f59] hover:border-[#192f59] cursor-pointer"
        >
          {dict.cookies.rejectAll}
        </button>
        <button
          type="button"
          onClick={handleSave}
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
  );
}

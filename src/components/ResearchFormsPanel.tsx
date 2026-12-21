"use client";

import React, { useState } from "react";
import { SmartForm } from "@/components/SmartForm";
import type { Locale } from "@/lib/cms/types";

export function ResearchFormsPanel({
  locale,
  defaultReportTitle,
}: {
  locale: Locale;
  defaultReportTitle: string;
}) {
  const [activeTab, setActiveTab] = useState<2 | 4 | 3>(2);

  const tabs: { num: 2 | 4 | 3; label: string; desc: string }[] = [
    {
      num: 2,
      label:
        locale === "de"
          ? "Formular 2: Forschungspartnerschaft"
          : "Form 2: Research partnership",
      desc: "Horizon Europe / Digital Europe / Erasmus+",
    },
    {
      num: 4,
      label:
        locale === "de"
          ? "Formular 4: Individuelle Studie"
          : "Form 4: Custom research request",
      desc: "User studies, usability, surveys & benchmarks",
    },
    {
      num: 3,
      label:
        locale === "de"
          ? "Formular 3: Berichtsdownload"
          : "Form 3: Report download",
      desc: "Access latest industry report brief",
    },
  ];

  return (
    <div id="collaborate" className="rounded border border-[#e6e6e6] bg-white shadow-sm overflow-hidden">
      <div
        role="tablist"
        aria-label="Research enquiry forms"
        className="grid grid-cols-1 md:grid-cols-3 border-b border-[#e6e6e6] bg-[#f3f3f3]"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.num;
          return (
            <button
              key={tab.num}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.num)}
              className={`text-left px-5 py-4 border-b-2 md:border-b-0 md:border-r last:border-r-0 border-[#e6e6e6] transition-colors cursor-pointer ${
                active
                  ? "bg-white border-t-2 border-t-[#005eab] text-[#192f59]"
                  : "text-[#3e3e3e] hover:bg-white/60"
              }`}
            >
              <span className="block text-sm font-bold">{tab.label}</span>
              <span className="block text-xs text-[#5e5e5e] mt-0.5">
                {tab.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-8">
        {activeTab === 2 && <SmartForm formNumber={2} locale={locale} />}
        {activeTab === 4 && <SmartForm formNumber={4} locale={locale} />}
        {activeTab === 3 && (
          <SmartForm
            formNumber={3}
            locale={locale}
            prefill={{ reportSelected: defaultReportTitle }}
          />
        )}
      </div>
    </div>
  );
}

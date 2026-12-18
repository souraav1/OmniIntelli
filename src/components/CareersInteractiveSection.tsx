"use client";

import React, { useState } from "react";
import { ArrowRight, Briefcase } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import type { JobOpening, Locale } from "@/lib/cms/types";
import { t, tList } from "@/lib/i18n";

export function CareersJobsAndForm({
  locale,
  jobs,
}: {
  locale: Locale;
  jobs: JobOpening[];
}) {
  const [selectedPosition, setSelectedPosition] = useState<string>(
    locale === "de" ? "Initiativbewerbung" : "Open application"
  );

  function choosePosition(posTitle: string) {
    setSelectedPosition(posTitle);
    const el = document.getElementById("job-application-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div id="open-roles" className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0B5FFF]">
            3 · {locale === "de" ? "Karriere bei OmniIntelli" : "Careers at OmniIntelli"}
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#050914]">
            {locale === "de" ? "Offene Positionen" : "Open roles"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() =>
            choosePosition(
              locale === "de" ? "Initiativbewerbung" : "Open application"
            )
          }
          className="inline-flex items-center gap-2 rounded-lg border border-[#050914] bg-white px-4 py-2.5 text-sm font-semibold text-[#050914] hover:bg-[#050914] hover:text-white transition-colors cursor-pointer"
        >
          {locale === "de" ? "Initiativbewerbung senden" : "Open application"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {jobs
          .filter((j) => j.isOpen)
          .map((job) => {
            const title = t(job.title, locale);
            return (
              <article
                key={job.id}
                className="rounded-2xl border border-[#DCE5F2] bg-white p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0745C4]">
                    <span>{t(job.department, locale)}</span>
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#050914]">
                    {title}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs text-[#4E5B73]">
                    <span className="rounded bg-[#F4F7FC] px-2 py-0.5">
                      {t(job.location, locale)}
                    </span>
                    <span className="rounded bg-[#F4F7FC] px-2 py-0.5">
                      {t(job.contractType, locale)}
                    </span>
                  </div>
                  <p className="text-sm text-[#323B4D] leading-relaxed">
                    {t(job.summary, locale)}
                  </p>
                  <ul className="space-y-1 text-xs text-[#4E5B73]">
                    {tList(job.responsibilities, locale).map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE5F2]">
                  <button
                    type="button"
                    onClick={() => choosePosition(title)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#050914] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B5FFF] transition-colors cursor-pointer"
                  >
                    {locale === "de" ? "Auf diese Stelle bewerben" : "Apply for this role"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
      </div>

      <div
        id="job-application-form"
        className="rounded-2xl border border-[#DCE5F2] bg-white p-6 sm:p-8 shadow-sm"
      >
        <SmartForm
          key={selectedPosition}
          formNumber={12}
          locale={locale}
          prefill={{ position: selectedPosition }}
        />
      </div>
    </div>
  );
}

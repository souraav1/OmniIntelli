"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import type { IndustryItem, InsightItem, Locale } from "@/lib/cms/types";
import { localePath, t } from "@/lib/i18n";

export function InsightsExplorer({
  locale,
  insights,
  industries,
}: {
  locale: Locale;
  insights: InsightItem[];
  industries: IndustryItem[];
}) {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");

  const topics = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of insights) {
      map.set(item.topicSlug, t(item.topic, locale));
    }
    return Array.from(map.entries());
  }, [insights, locale]);

  const filtered = useMemo(() => {
    return insights.filter((item) => {
      const matchTopic =
        selectedTopic === "all" || item.topicSlug === selectedTopic;
      const matchIndustry =
        selectedIndustry === "all" || item.industrySlug === selectedIndustry;
      return matchTopic && matchIndustry;
    });
  }, [insights, selectedTopic, selectedIndustry]);

  const typeLabel = (type: InsightItem["type"]) => {
    if (locale === "de") {
      if (type === "report") return "Branchenbericht";
      if (type === "article") return "Fachartikel";
      if (type === "project-news") return "Projektnews";
      return "Fallstudie";
    }
    if (type === "report") return "Industry Report";
    if (type === "article") return "Expert Article";
    if (type === "project-news") return "Project News";
    return "Case Study";
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#DCE5F2] bg-[#F4F7FC] p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#050914]">
            {locale === "de" ? "Thema:" : "Topic:"}
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="ml-2 rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-sm font-medium text-[#050914]"
            >
              <option value="all">
                {locale === "de" ? "Alle Themen" : "All topics"}
              </option>
              {topics.map(([slug, label]) => (
                <option key={slug} value={slug}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-semibold uppercase tracking-wider text-[#050914]">
            {locale === "de" ? "Branche:" : "Industry:"}
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="ml-2 rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-sm font-medium text-[#050914]"
            >
              <option value="all">
                {locale === "de" ? "Alle Branchen" : "All industries"}
              </option>
              {industries.map((ind) => (
                <option key={ind.slug} value={ind.slug}>
                  {t(ind.title, locale)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <span className="text-xs text-[#4E5B73]">
          {filtered.length}{" "}
          {locale === "de" ? "Einträge angezeigt" : "items shown"}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#DCE5F2] bg-white p-10 text-center space-y-3">
          <p className="text-sm text-[#323B4D]">
            {locale === "de"
              ? "Keine Beiträge für diese Filterkombination gefunden."
              : "No insights match the selected filters."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic("all");
              setSelectedIndustry("all");
            }}
            className="text-sm font-semibold text-[#0745C4] underline cursor-pointer"
          >
            {locale === "de" ? "Filter zurücksetzen" : "Reset filters"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                item.isGatedReport
                  ? "border-2 border-[#0B5FFF] bg-white"
                  : "border-[#DCE5F2] bg-[#F4F7FC] hover:border-[#0B5FFF]"
              }`}
            >
              <div className="space-y-3">
                {item.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#DCE5F2] bg-[#050914]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={t(item.title, locale)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[#050914] px-2.5 py-1 text-[11px] font-semibold uppercase text-white">
                    {typeLabel(item.type)}
                  </span>
                  {item.isEuFunded && (
                    <span className="rounded bg-[#EBF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#0745C4]">
                      EU Project
                    </span>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold text-[#050914]">
                  {t(item.title, locale)}
                </h2>
                <p className="text-sm text-[#323B4D] leading-relaxed">
                  {t(item.summary, locale)}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DCE5F2] flex items-center justify-between gap-3">
                <span className="text-xs text-[#4E5B73]">
                  {t(item.topic, locale)}
                </span>
                <Link
                  href={localePath(locale, `/insights/${item.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0745C4] hover:text-[#050914]"
                >
                  {item.isGatedReport ? (
                    <>
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      {locale === "de" ? "Herunterladen" : "Download report"}
                    </>
                  ) : (
                    <>
                      {locale === "de" ? "Lesen" : "Read more"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

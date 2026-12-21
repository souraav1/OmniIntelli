"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useSiteContext } from "@/components/SiteContext";

export function TalkTriggerButton({
  label,
  topic,
  variant = "primary",
}: {
  label: string;
  topic?: string;
  variant?: "primary" | "outline" | "dark";
}) {
  const { openExpertModal } = useSiteContext();

  const classes =
    variant === "outline"
      ? "inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#192f59] transition-colors cursor-pointer"
      : variant === "dark"
        ? "inline-flex items-center gap-2 rounded-sm bg-[#192f59] px-5 py-3 text-sm font-semibold text-white hover:bg-[#005eab] transition-colors cursor-pointer"
        : "inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-3 text-sm font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] transition-colors cursor-pointer";

  return (
    <button
      type="button"
      onClick={() => openExpertModal(topic)}
      className={classes}
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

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
      ? "inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#050914] transition-colors cursor-pointer"
      : variant === "dark"
        ? "inline-flex items-center gap-2 rounded-lg bg-[#050914] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B5FFF] transition-colors cursor-pointer"
        : "inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors cursor-pointer";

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

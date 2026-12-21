import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/Visuals";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#192f59] text-white flex flex-col items-center justify-center p-6 text-center bg-[#192f59]">
      <div className="max-w-md space-y-6 rounded border border-[#2b3d63] bg-[#1a2742] p-8 shadow-2xl">
        <div className="flex justify-center">
          <BrandMark dark />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#94a8d1]">
            404 · Page not found
          </p>
          <h1 className="font-display text-2xl font-bold">
            This page does not exist or is not published.
          </h1>
          <p className="text-sm text-[#e4eaf4]">
            If you followed a link to an Expert Network profile, it may still be
            awaiting written approval in our CMS.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#94a8d1] hover:text-[#192f59] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-sm border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#94a8d1]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}

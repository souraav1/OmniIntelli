import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/Visuals";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#050914] text-white flex flex-col items-center justify-center p-6 text-center oi-blueprint-grid-dark">
      <div className="max-w-md space-y-6 rounded-2xl border border-[#1B2845] bg-[#0B1224] p-8 shadow-2xl">
        <div className="flex justify-center">
          <BrandMark dark />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#5B9BFF]">
            404 · Page not found
          </p>
          <h1 className="font-display text-2xl font-bold">
            This page does not exist or is not published.
          </h1>
          <p className="text-sm text-[#D8E3F8]">
            If you followed a link to an Expert Network profile, it may still be
            awaiting written approval in our CMS.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#5B9BFF]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}

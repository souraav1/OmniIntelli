import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Locale, ValueCard } from "@/lib/cms/types";
import { localePath, t } from "@/lib/i18n";

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={dark ? "#FFFFFF" : "#050914"}
        />
        <circle cx="10.5" cy="16" r="4" stroke="#0B5FFF" strokeWidth="2.4" />
        <circle
          cx="21.5"
          cy="16"
          r="4"
          stroke={dark ? "#050914" : "#FFFFFF"}
          strokeWidth="2.2"
        />
        <path
          d="M14.2 16H17.8"
          stroke="#0B5FFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          dark ? "text-white" : "text-[#050914]"
        }`}
      >
        Omni<span className="text-[#0B5FFF]">Intelli</span>
      </span>
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  dark = true,
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  dark?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={
        dark
          ? "relative overflow-hidden bg-[#050914] text-white oi-blueprint-grid-dark border-b border-[#1B2845]"
          : "relative overflow-hidden bg-[#F4F7FC] text-[#050914] oi-blueprint-grid border-b border-[#DCE5F2]"
      }
    >
      <div className="oi-container py-16 sm:py-20">
        <div className="max-w-3xl">
          {eyebrow && (
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-3 ${
                dark ? "text-[#5B9BFF]" : "text-[#0745C4]"
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            {title}
          </h1>
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed ${
              dark ? "text-[#D8E3F8]" : "text-[#323B4D]"
            }`}
          >
            {description}
          </p>
          {children && (
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function EuFundingBanner({
  text,
  grantId,
  locale,
}: {
  text: string;
  grantId?: string;
  locale: Locale;
}) {
  return (
    <div className="rounded-xl border border-[#0B5FFF]/30 bg-[#EBF2FF] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div
        className="shrink-0 w-16 h-11 rounded bg-[#0745C4] flex items-center justify-center border border-[#050914]/20"
        aria-hidden="true"
      >
        <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
          <circle cx="18" cy="4" r="1.2" fill="#FFFFFF" />
          <circle cx="22.8" cy="5.3" r="1.2" fill="#FFFFFF" />
          <circle cx="26.1" cy="8.7" r="1.2" fill="#FFFFFF" />
          <circle cx="27" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="26.1" cy="15.3" r="1.2" fill="#FFFFFF" />
          <circle cx="22.8" cy="18.7" r="1.2" fill="#FFFFFF" />
          <circle cx="18" cy="20" r="1.2" fill="#FFFFFF" />
          <circle cx="13.2" cy="18.7" r="1.2" fill="#FFFFFF" />
          <circle cx="9.9" cy="15.3" r="1.2" fill="#FFFFFF" />
          <circle cx="9" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="9.9" cy="8.7" r="1.2" fill="#FFFFFF" />
          <circle cx="13.2" cy="5.3" r="1.2" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="text-xs sm:text-sm text-[#050914] space-y-1">
        <p className="font-semibold text-[#0745C4]">
          {locale === "de"
            ? "Hinweis zur EU-Förderung"
            : "EU Funding Acknowledgement"}
          {grantId ? ` — ${grantId}` : ""}
        </p>
        <p className="text-[#2C3649] leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export function ValuesRow({
  values,
  locale,
}: {
  values: ValueCard[];
  locale: Locale;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {values.map((val, idx) => (
        <div
          key={val.id}
          className="rounded-xl border border-[#DCE5F2] bg-white p-5 flex flex-col justify-between hover:border-[#0B5FFF] transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold text-[#0B5FFF]">
                0{idx + 1}
              </span>
              <ShieldCheck
                className="h-4 w-4 text-[#050914]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-base font-bold text-[#050914]">
              {t(val.title, locale)}
            </h3>
            <p className="mt-2 text-sm text-[#323B4D] leading-relaxed">
              {t(val.description, locale)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PlaceholderMediaFrame({
  caption,
  aspect = "aspect-[16/10]",
  tag = "Placeholder Visual",
  imageUrl,
  alt,
}: {
  caption: string;
  aspect?: string;
  tag?: string;
  imageUrl?: string;
  alt?: string;
}) {
  if (imageUrl) {
    return (
      <figure className="rounded-xl border border-[#DCE5F2] bg-white overflow-hidden flex flex-col">
        <div className={`relative w-full overflow-hidden bg-[#050914] ${aspect}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={alt || caption}
            className="h-full w-full object-cover"
          />
        </div>
        {caption && (
          <figcaption className="px-4 py-2.5 text-xs text-[#323B4D] border-t border-[#DCE5F2] bg-[#F4F7FC]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure
      className={`rounded-xl border border-[#DCE5F2] bg-[#050914] text-white overflow-hidden flex flex-col justify-between ${aspect} p-5 oi-blueprint-grid-dark`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded-md border border-[#5B9BFF]/40 bg-[#0B1224] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5B9BFF]">
          {tag}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#0B5FFF]" />
      </div>
      <div className="my-auto flex items-center justify-center py-4">
        <svg
          width="120"
          height="60"
          viewBox="0 0 120 60"
          fill="none"
          aria-hidden="true"
          className="opacity-80"
        >
          <rect
            x="4"
            y="10"
            width="36"
            height="40"
            rx="6"
            stroke="#5B9BFF"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="30" r="12" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect
            x="80"
            y="10"
            width="36"
            height="40"
            rx="6"
            stroke="#0B5FFF"
            strokeWidth="1.5"
          />
          <path
            d="M40 30H48M72 30H80"
            stroke="#5B9BFF"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
      </div>
      <figcaption className="text-xs text-[#D8E3F8] border-t border-[#1B2845] pt-3">
        {caption}
      </figcaption>
    </figure>
  );
}

export function ClosingCtaSection({
  heading,
  body,
  ctaLabel,
  ctaHref,
  locale,
}: {
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  locale: Locale;
}) {
  const resolvedHref = ctaHref.startsWith("http")
    ? ctaHref
    : localePath(locale, ctaHref);

  return (
    <section className="bg-[#050914] text-white border-t border-[#1B2845]">
      <div className="oi-container py-16 sm:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {heading}
          </h2>
          <p className="mt-3 text-base text-[#D8E3F8] leading-relaxed">
            {body}
          </p>
        </div>
        <div className="shrink-0">
          <Link
            href={resolvedHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

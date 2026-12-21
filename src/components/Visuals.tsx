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
          rx="4"
          fill={dark ? "#FFFFFF" : "#192f59"}
        />
        <circle cx="10.5" cy="16" r="4" stroke="#005eab" strokeWidth="2.4" />
        <circle
          cx="21.5"
          cy="16"
          r="4"
          stroke={dark ? "#192f59" : "#FFFFFF"}
          strokeWidth="2.2"
        />
        <path
          d="M14.2 16H17.8"
          stroke={dark ? "#005eab" : "#94a8d1"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          dark ? "text-white" : "text-[#192f59]"
        }`}
      >
        Omni<span className={dark ? "text-[#94a8d1]" : "text-[#005eab]"}>Intelli</span>
      </span>
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  dark = true,
  imageUrl = "/images/hero-collaboration.jpg",
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  dark?: boolean;
  imageUrl?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={
        dark
          ? "relative overflow-hidden bg-[#192f59] text-white border-b-4 border-[#005eab]"
          : "relative overflow-hidden bg-[#f3f3f3] text-[#161616] border-b border-[#e6e6e6]"
      }
    >
      {dark && imageUrl && (
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full object-cover object-[70%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#192f59]/96 via-[#192f59]/85 to-[#192f59]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#192f59]/80 via-transparent to-[#192f59]/30" />
        </div>
      )}
      <div className="relative z-10 oi-container py-16 sm:py-22">
        <div className="max-w-3xl">
          {eyebrow && (
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-3 ${
                dark
                  ? "inline-flex items-center border-l-4 border-[#005eab] pl-3 text-[#e4eaf4]"
                  : "text-[#005eab]"
              }`}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-display text-3xl sm:text-5xl font-bold leading-tight ${
              dark ? "drop-shadow-sm" : ""
            }`}
          >
            {title}
          </h1>
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed ${
              dark ? "text-[#e4eaf4]" : "text-[#3e3e3e]"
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
    <div className="rounded-sm border border-[#cfd6e0] border-l-4 border-l-[#005eab] bg-[#eef3f8] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div
        className="shrink-0 w-16 h-11 rounded-sm bg-[#003399] flex items-center justify-center border border-[#192f59]/20"
        aria-hidden="true"
      >
        <svg width="36" height="24" viewBox="0 0 36 24" fill="none">
          <circle cx="18" cy="4" r="1.2" fill="#FFCC00" />
          <circle cx="22.8" cy="5.3" r="1.2" fill="#FFCC00" />
          <circle cx="26.1" cy="8.7" r="1.2" fill="#FFCC00" />
          <circle cx="27" cy="12" r="1.2" fill="#FFCC00" />
          <circle cx="26.1" cy="15.3" r="1.2" fill="#FFCC00" />
          <circle cx="22.8" cy="18.7" r="1.2" fill="#FFCC00" />
          <circle cx="18" cy="20" r="1.2" fill="#FFCC00" />
          <circle cx="13.2" cy="18.7" r="1.2" fill="#FFCC00" />
          <circle cx="9.9" cy="15.3" r="1.2" fill="#FFCC00" />
          <circle cx="9" cy="12" r="1.2" fill="#FFCC00" />
          <circle cx="9.9" cy="8.7" r="1.2" fill="#FFCC00" />
          <circle cx="13.2" cy="5.3" r="1.2" fill="#FFCC00" />
        </svg>
      </div>
      <div className="text-xs sm:text-sm text-[#161616] space-y-1">
        <p className="font-semibold text-[#005eab]">
          {locale === "de"
            ? "Hinweis zur EU-Förderung"
            : "EU Funding Acknowledgement"}
          {grantId ? ` — ${grantId}` : ""}
        </p>
        <p className="text-[#3e3e3e] leading-relaxed">{text}</p>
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
          className="rounded-sm border border-[#e6e6e6] border-t-2 border-t-[#005eab] bg-white p-5 flex flex-col justify-between hover:border-[#005eab] transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold text-[#005eab]">
                0{idx + 1}
              </span>
              <ShieldCheck
                className="h-4 w-4 text-[#192f59]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display text-base font-bold text-[#192f59]">
              {t(val.title, locale)}
            </h3>
            <p className="mt-2 text-sm text-[#3e3e3e] leading-relaxed">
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
  portrait = false,
}: {
  caption: string;
  aspect?: string;
  tag?: string;
  imageUrl?: string;
  alt?: string;
  portrait?: boolean;
}) {
  if (imageUrl) {
    return (
      <figure className="rounded-sm border border-[#e6e6e6] bg-white overflow-hidden flex flex-col">
        <div
          className={`relative w-full overflow-hidden ${
            portrait ? "bg-white" : "bg-[#192f59]"
          } ${aspect}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={alt || caption}
            className={
              portrait
                ? "h-full w-full object-contain object-bottom"
                : "h-full w-full object-cover"
            }
          />
        </div>
        {caption && (
          <figcaption className="px-4 py-2.5 text-xs text-[#3e3e3e] border-t border-[#e6e6e6] bg-[#f3f3f3]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure
      className={`rounded-sm border border-[#e6e6e6] bg-[#192f59] text-white overflow-hidden flex flex-col justify-between ${aspect} p-5`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded-sm border border-[#94a8d1]/40 bg-[#1a2742] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94a8d1]">
          {tag}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#94a8d1]" />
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
            rx="4"
            stroke="#94a8d1"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="30" r="12" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect
            x="80"
            y="10"
            width="36"
            height="40"
            rx="4"
            stroke="#94a8d1"
            strokeWidth="1.5"
          />
          <path
            d="M40 30H48M72 30H80"
            stroke="#94a8d1"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
      </div>
      <figcaption className="text-xs text-[#e4eaf4] border-t border-[#2b3d63] pt-3">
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
    <section className="relative overflow-hidden bg-gradient-to-r from-[#192f59] via-[#1a2f56] to-[#122242] text-white border-t-4 border-[#005eab]">
      <div className="oi-container py-16 sm:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {heading}
          </h2>
          <p className="mt-3 text-base text-[#e4eaf4] leading-relaxed">
            {body}
          </p>
        </div>
        <div className="shrink-0">
          <Link
            href={resolvedHref}
            className="inline-flex items-center gap-2 rounded-sm bg-[#005eab] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#004b8a] transition-colors"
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

"use client";

import React, { useId, useMemo, useState } from "react";
import { CheckCircle2, FileDown, ShieldCheck, AlertCircle } from "lucide-react";
import {
  getFormDefinition,
  getReplyPromiseText,
  type FieldOption,
  type FormNumber,
} from "@/lib/forms/config";
import type { Locale } from "@/lib/cms/types";
import { getUiDictionary, t } from "@/lib/i18n";

interface SmartFormProps {
  formNumber: FormNumber;
  locale: Locale;
  prefill?: Record<string, string | string[]>;
  dynamicOptions?: Record<string, FieldOption[]>;
  compact?: boolean;
  onSubmitted?: (result: SubmissionSuccess) => void;
}

export interface SubmissionSuccess {
  id: string;
  formNumber: FormNumber;
  department: string;
  inboxEmail: string;
  replyTimeDays: 1 | 2;
  isHrIsolated: boolean;
}

const COUNTRIES = [
  "Germany",
  "Austria",
  "Switzerland",
  "France",
  "Netherlands",
  "Belgium",
  "Italy",
  "Spain",
  "United Kingdom",
  "European Union (Other)",
  "International (Other)",
];

export function SmartForm({
  formNumber,
  locale,
  prefill = {},
  dynamicOptions,
  compact = false,
  onSubmitted,
}: SmartFormProps) {
  const def = getFormDefinition(formNumber);
  const dict = getUiDictionary(locale);
  const uid = useId();

  const challenge: [number, number] = [
    3 + (formNumber % 5),
    2 + ((formNumber * 2) % 6),
  ];

  const initialExtras = useMemo(() => {
    const map: Record<string, string | string[]> = {};
    for (const f of def.extraFields) {
      const pre = prefill[f.name];
      if (f.type === "multiselect") {
        map[f.name] = Array.isArray(pre) ? pre : pre ? [pre] : [];
      } else {
        map[f.name] = typeof pre === "string" ? pre : "";
      }
    }
    return map;
  }, [def.extraFields, prefill]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [country, setCountry] = useState("Germany");
  const [editedExtras, setEditedExtras] = useState<
    Record<string, string | string[]>
  >({});
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [gdprConsent, setGdprConsent] = useState(false);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [extendedCvConsent, setExtendedCvConsent] = useState(false);
  const [spamAnswer, setSpamAnswer] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const extras = useMemo(
    () => ({ ...initialExtras, ...editedExtras }),
    [initialExtras, editedExtras]
  );

  function handleMultiToggle(fieldName: string, optionVal: string) {
    setEditedExtras((prev) => {
      const base = prev[fieldName] ?? initialExtras[fieldName];
      const cur = Array.isArray(base) ? base : [];
      const next = cur.includes(optionVal)
        ? cur.filter((x) => x !== optionVal)
        : [...cur, optionVal];
      return { ...prev, [fieldName]: next };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const body = new FormData();
      body.set("formNumber", String(formNumber));
      body.set("locale", locale);
      body.set("firstName", firstName);
      body.set("lastName", lastName);
      body.set("email", email);
      body.set("phone", phone);
      body.set("organisation", organisation);
      body.set("country", country);
      body.set("gdprConsent", String(gdprConsent));
      body.set("newsletterOptIn", String(newsletterOptIn));
      body.set("extendedRetentionConsent", String(extendedCvConsent));
      body.set("website_url_hp", honeypot);
      body.set("_challengeA", String(challenge[0]));
      body.set("_challengeB", String(challenge[1]));
      body.set("spamChallenge", spamAnswer);

      for (const field of def.extraFields) {
        if (field.type === "file") {
          const f = files[field.name];
          if (f) body.set(field.name, f);
        } else if (field.type === "multiselect") {
          const vals = Array.isArray(extras[field.name])
            ? (extras[field.name] as string[])
            : [];
          vals.forEach((v) => body.append(field.name, v));
        } else {
          body.set(field.name, String(extras[field.name] ?? ""));
        }
      }

      const res = await fetch("/api/submissions", {
        method: "POST",
        body,
      });
      const json = (await res.json()) as {
        ok: boolean;
        error?: string;
        submission?: SubmissionSuccess;
      };
      if (!res.ok || !json.ok || !json.submission) {
        setErrorMsg(json.error || "Please check your entries and try again.");
      } else {
        setSuccess(json.submission);
        onSubmitted?.(json.submission);
      }
    } catch {
      setErrorMsg("Network error submitting form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSuccess(null);
    setErrorMsg(null);
    setSpamAnswer("");
    setGdprConsent(false);
  }

  if (success) {
    const replyPromise = getReplyPromiseText(success.replyTimeDays, locale);
    const reportName =
      typeof extras.reportSelected === "string"
        ? extras.reportSelected
        : "OmniIntelli Research Brief";
    const reportHref = `data:text/plain;charset=utf-8,${encodeURIComponent(
      `OmniIntelli Industry Report — Placeholder Brief\nReport: ${reportName}\nReference ID: ${success.id}\n\nNote: Final formatted PDF publication will replace this placeholder package once empirical sign-off is complete.`
    )}`;

    return (
      <div
        role="status"
        className="rounded-xl border border-[#0B5FFF]/30 bg-[#F4F7FC] p-6 sm:p-8 text-[#050914]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#0B5FFF] shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-[#050914]">
              {dict.forms.successTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#2C3649]">
              {replyPromise}
            </p>
            <div className="grid gap-2 rounded-lg border border-[#DCE5F2] bg-white p-4 text-xs sm:text-sm text-[#323B4D]">
              <div>
                <span className="font-semibold text-[#050914]">
                  {dict.forms.referenceId}:
                </span>{" "}
                <span className="font-mono">{success.id}</span>
              </div>
              <div>
                <span className="font-semibold text-[#050914]">
                  {dict.forms.routedTo}:
                </span>{" "}
                {success.department} ({success.inboxEmail})
              </div>
              {success.isHrIsolated && (
                <div className="text-[#0745C4] font-medium">
                  {dict.forms.privacyNoteHr}
                </div>
              )}
            </div>

            {formNumber === 3 && (
              <div className="pt-2">
                <a
                  href={reportHref}
                  download={`${reportName
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}-placeholder.txt`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0745C4] transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  {locale === "de"
                    ? "Bericht-Briefing herunterladen (Platzhalter)"
                    : "Download Report Brief (Placeholder Package)"}
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={resetForm}
              className="mt-2 inline-flex items-center text-sm font-semibold text-[#0745C4] underline underline-offset-4 hover:text-[#050914]"
            >
              {dict.forms.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5F2] pb-3">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#0745C4]">
            Form #{def.formNumber} · {def.department}
          </span>
          <h3 className="text-xl font-bold text-[#050914] mt-0.5">
            {t(def.title, locale)}
          </h3>
          <p className="text-sm text-[#323B4D] mt-1">
            {t(def.subtitle, locale)}
          </p>
        </div>
        <span className="text-xs text-[#4E5B73]">{dict.forms.requiredNote}</span>
      </div>

      {/* Honeypot trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-hp`}>Website</label>
        <input
          id={`${uid}-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#050914] bg-[#050914] px-4 py-3 text-sm text-white"
        >
          <AlertCircle className="h-4 w-4 text-[#5B9BFF] shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Shared contact fields */}
      <div
        className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
      >
        <div>
          <label
            htmlFor={`${uid}-firstName`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.firstName} <span className="text-[#0B5FFF]">*</span>
          </label>
          <input
            id={`${uid}-firstName`}
            required
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] placeholder:text-[#4E5B73]/70 focus:border-[#0B5FFF]"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-lastName`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.lastName} <span className="text-[#0B5FFF]">*</span>
          </label>
          <input
            id={`${uid}-lastName`}
            required
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.email} <span className="text-[#0B5FFF]">*</span>
          </label>
          <input
            id={`${uid}-email`}
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.phone}
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-org`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.organisation}
          </label>
          <input
            id={`${uid}-org`}
            type="text"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-country`}
            className="block text-sm font-medium text-[#050914] mb-1.5"
          >
            {dict.forms.country} <span className="text-[#0B5FFF]">*</span>
          </label>
          <select
            id={`${uid}-country`}
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Form-specific fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {def.extraFields.map((field) => {
          const fieldId = `${uid}-${field.name}`;
          const resolvedOptions = dynamicOptions?.[field.name] ?? field.options;
          const isWide =
            field.type === "textarea" ||
            field.type === "multiselect" ||
            field.type === "file";

          if (field.type === "multiselect") {
            const selected = Array.isArray(extras[field.name])
              ? (extras[field.name] as string[])
              : [];
            return (
              <fieldset
                key={field.name}
                className="sm:col-span-2 rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-4"
              >
                <legend className="px-1 text-sm font-semibold text-[#050914]">
                  {t(field.label, locale)}{" "}
                  {field.required && <span className="text-[#0B5FFF]">*</span>}
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {resolvedOptions?.map((opt) => {
                    const checked = selected.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-2.5 rounded-md border px-3 py-2 text-sm cursor-pointer transition-colors ${
                          checked
                            ? "border-[#0B5FFF] bg-white text-[#050914] font-medium"
                            : "border-[#DCE5F2] bg-white/80 text-[#323B4D] hover:border-[#0B5FFF]/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            handleMultiToggle(field.name, opt.value)
                          }
                          className="h-4 w-4 accent-[#0B5FFF]"
                        />
                        <span>{t(opt.label, locale)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            );
          }

          if (field.type === "radio") {
            const val = String(extras[field.name] ?? "");
            return (
              <fieldset key={field.name} className="space-y-1.5">
                <legend className="text-sm font-medium text-[#050914]">
                  {t(field.label, locale)}{" "}
                  {field.required && <span className="text-[#0B5FFF]">*</span>}
                </legend>
                <div className="flex gap-4 pt-1">
                  {resolvedOptions?.map((opt) => (
                    <label
                      key={opt.value}
                      className="inline-flex items-center gap-2 text-sm text-[#050914] cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={fieldId}
                        value={opt.value}
                        checked={val === opt.value}
                        onChange={(e) =>
                          setEditedExtras((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className="h-4 w-4 accent-[#0B5FFF]"
                      />
                      <span>{t(opt.label, locale)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.name} className="sm:col-span-2">
                <label
                  htmlFor={fieldId}
                  className="block text-sm font-medium text-[#050914] mb-1.5"
                >
                  {t(field.label, locale)}{" "}
                  {field.required && <span className="text-[#0B5FFF]">*</span>}
                </label>
                <textarea
                  id={fieldId}
                  required={field.required}
                  rows={4}
                  placeholder={
                    field.placeholder ? t(field.placeholder, locale) : undefined
                  }
                  value={String(extras[field.name] ?? "")}
                  onChange={(e) =>
                    setEditedExtras((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
                />
              </div>
            );
          }

          if (field.type === "select") {
            return (
              <div key={field.name}>
                <label
                  htmlFor={fieldId}
                  className="block text-sm font-medium text-[#050914] mb-1.5"
                >
                  {t(field.label, locale)}{" "}
                  {field.required && <span className="text-[#0B5FFF]">*</span>}
                </label>
                <select
                  id={fieldId}
                  required={field.required}
                  value={String(extras[field.name] ?? "")}
                  onChange={(e) =>
                    setEditedExtras((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] focus:border-[#0B5FFF]"
                >
                  <option value="">
                    {locale === "de" ? "Bitte wählen..." : "Select an option..."}
                  </option>
                  {resolvedOptions?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(opt.label, locale)}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === "file") {
            return (
              <div key={field.name} className="sm:col-span-2">
                <label
                  htmlFor={fieldId}
                  className="block text-sm font-medium text-[#050914] mb-1.5"
                >
                  {t(field.label, locale)}{" "}
                  {field.required && <span className="text-[#0B5FFF]">*</span>}
                </label>
                <input
                  id={fieldId}
                  type="file"
                  required={field.required}
                  accept={field.accept}
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0] ?? null;
                    setFiles((prev) => ({
                      ...prev,
                      [field.name]: selectedFile,
                    }));
                  }}
                  className="block w-full rounded-lg border border-dashed border-[#B8C8E3] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-[#050914] file:mr-4 file:rounded-md file:border-0 file:bg-[#050914] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#0B5FFF]"
                />
                {files[field.name] && (
                  <p className="mt-1 text-xs text-[#0745C4]">
                    {files[field.name]?.name}
                  </p>
                )}
              </div>
            );
          }

          return (
            <div key={field.name} className={isWide ? "sm:col-span-2" : ""}>
              <label
                htmlFor={fieldId}
                className="block text-sm font-medium text-[#050914] mb-1.5"
              >
                {t(field.label, locale)}{" "}
                {field.required && <span className="text-[#0B5FFF]">*</span>}
              </label>
              <input
                id={fieldId}
                type={field.type}
                required={field.required}
                readOnly={Boolean(
                  field.readOnlyWhenPrefilled && prefill[field.name]
                )}
                placeholder={
                  field.placeholder ? t(field.placeholder, locale) : undefined
                }
                value={String(extras[field.name] ?? "")}
                onChange={(e) =>
                  setEditedExtras((prev) => ({
                    ...prev,
                    [field.name]: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3.5 py-2.5 text-sm text-[#050914] read-only:bg-[#F4F7FC] focus:border-[#0B5FFF]"
              />
            </div>
          );
        })}
      </div>

      {/* HR Isolation & Retention notice on Forms 11 & 12 */}
      {def.isHrIsolated && (
        <div className="rounded-lg border border-[#0B5FFF]/30 bg-[#EBF2FF] p-4 text-xs sm:text-sm text-[#050914] space-y-2.5">
          <div className="flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-[#0745C4] shrink-0 mt-0.5" />
            <p>{dict.forms.privacyNoteHr}</p>
          </div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={extendedCvConsent}
              onChange={(e) => setExtendedCvConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#0B5FFF]"
            />
            <span className="text-xs text-[#2C3649]">
              {dict.forms.extendedCvConsent}
            </span>
          </label>
        </div>
      )}

      {/* Privacy-friendly spam verification + consents */}
      <div className="space-y-3 rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <label
            htmlFor={`${uid}-spam`}
            className="text-sm font-medium text-[#050914]"
          >
            {dict.forms.spamChallengeLabel}: What is {challenge[0]} +{" "}
            {challenge[1]}? <span className="text-[#0B5FFF]">*</span>
          </label>
          <input
            id={`${uid}-spam`}
            type="number"
            required
            inputMode="numeric"
            value={spamAnswer}
            onChange={(e) => setSpamAnswer(e.target.value)}
            className="w-28 rounded-md border border-[#B8C8E3] bg-white px-3 py-1.5 text-sm text-[#050914]"
          />
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer pt-1">
          <input
            type="checkbox"
            required
            checked={gdprConsent}
            onChange={(e) => setGdprConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#0B5FFF]"
          />
          <span className="text-xs sm:text-sm text-[#2C3649]">
            {dict.forms.gdprConsent} <span className="text-[#0B5FFF]">*</span>
          </span>
        </label>

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={newsletterOptIn}
            onChange={(e) => setNewsletterOptIn(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#0B5FFF]"
          />
          <span className="text-xs sm:text-sm text-[#4E5B73]">
            {dict.forms.newsletterOptIn}
          </span>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-lg bg-[#0B5FFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0745C4] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? dict.forms.submitting : dict.forms.submit}
        </button>
        <p className="text-xs text-[#4E5B73]">
          {getReplyPromiseText(def.replyTimeDays, locale)}
        </p>
      </div>
    </form>
  );
}

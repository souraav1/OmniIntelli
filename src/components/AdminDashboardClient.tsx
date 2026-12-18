"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  FileWarning,
  Layers,
  Lock,
  LogOut,
  Mail,
  Package,
  Plus,
  Save,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";
import {
  OrgAndCareersEditor,
  ProductsCatalogEditor,
  ServicesAndInsightsEditor,
} from "@/components/admin/CatalogManagers";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { BrandMark } from "@/components/Visuals";
import type {
  CmsDatabase,
  ExpertOnboardingStatus,
  ExpertProfile,
} from "@/lib/cms/types";
import type {
  CrmSubmissionRecord,
  DispatchLogRecord,
  HrVaultSubmissionRecord,
} from "@/lib/forms/store";

const ONBOARDING_STEPS = [
  "1. Send the invitation letter and Expert Network Membership Agreement.",
  "2. Both parties sign the agreement.",
  "3. OmniIntelli creates the expert's official company email address.",
  "4. Expert fills in the profile form (Annex A).",
  "5. Expert approves the final profile text in writing.",
  "6. Profile goes live on /experts and /experts/[slug].",
];

type AdminTab =
  | "products"
  | "catalogues"
  | "org"
  | "experts"
  | "crm"
  | "hr"
  | "checklist";

export function AdminDashboardClient({
  initialAuthenticated,
  localPreviewAllowed,
  initialCms = null,
  initialCrm = [],
  initialHr = [],
  initialDispatches = [],
}: {
  initialAuthenticated: boolean;
  localPreviewAllowed: boolean;
  initialCms?: CmsDatabase | null;
  initialCrm?: CrmSubmissionRecord[];
  initialHr?: HrVaultSubmissionRecord[];
  initialDispatches?: DispatchLogRecord[];
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>("products");
  const [cms, setCms] = useState<CmsDatabase | null>(initialCms);
  const [crmLeads, setCrmLeads] = useState<CrmSubmissionRecord[]>(initialCrm);
  const [hrApps, setHrApps] = useState<HrVaultSubmissionRecord[]>(initialHr);
  const [dispatches, setDispatches] =
    useState<DispatchLogRecord[]>(initialDispatches);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [expandedExpertId, setExpandedExpertId] = useState<string | null>(null);
  const [expandedCrmId, setExpandedCrmId] = useState<string | null>(null);
  const [expandedHrId, setExpandedHrId] = useState<string | null>(null);

  const loadWorkspace = useCallback(async () => {
    const [cmsRes, subRes] = await Promise.all([
      fetch("/api/cms"),
      fetch("/api/admin/submissions"),
    ]);
    if (cmsRes.ok) {
      setCms((await cmsRes.json()) as CmsDatabase);
    }
    if (subRes.ok) {
      const json = (await subRes.json()) as {
        crmLeads: CrmSubmissionRecord[];
        hrApplications: HrVaultSubmissionRecord[];
        dispatches: DispatchLogRecord[];
      };
      setCrmLeads(json.crmLeads);
      setHrApps(json.hrApplications);
      setDispatches(json.dispatches);
    }
  }, []);

  async function handleLogin(previewMode = false) {
    setAuthError(null);
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode, previewMode }),
    });
    if (res.ok) {
      setAuthenticated(true);
      await loadWorkspace();
    } else {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      setAuthError(json.error || "Sign in failed.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setCms(null);
  }

  async function saveCms(updated: CmsDatabase) {
    setSaving(true);
    setToast(null);
    const res = await fetch("/api/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    setSaving(false);
    if (res.ok) {
      const json = (await res.json()) as { data: CmsDatabase };
      setCms(json.data);
      setToast("Changes saved and live pages updated.");
    } else {
      setToast("Failed to save CMS changes.");
    }
  }

  async function handleHrPurge() {
    const res = await fetch("/api/admin/submissions", { method: "POST" });
    if (res.ok) {
      const json = (await res.json()) as {
        purgedCount: number;
        remainingCount: number;
      };
      setToast(
        `HR retention sweep complete: ${json.purgedCount} expired record(s) deleted; ${json.remainingCount} active.`
      );
      await loadWorkspace();
    }
  }

  function addExpert() {
    if (!cms) return;
    const id = `exp-${Date.now().toString().slice(-5)}`;
    const newExpert: ExpertProfile = {
      id,
      slug: `expert-${Date.now().toString().slice(-5)}`,
      displayName: "New Expert (Draft)",
      roleTitle: "Associate Expert",
      domain: {
        en: "Artificial Intelligence & ML",
        de: "Künstliche Intelligenz & ML",
      },
      domainKey: "ai-machine-learning",
      headline: { en: "", de: "" },
      expertiseTags: ["AI"],
      bio: { en: "", de: "" },
      pastProjects: [],
      keyAchievements: { en: [], de: [] },
      publications: { en: [], de: [] },
      languages: ["English"],
      externalLinks: [],
      photoPlaceholderLabel: { en: "Expert portrait", de: "Expertenfoto" },
      status: "invited",
      agreementSigned: false,
      officialEmailCreated: false,
      annexASubmitted: false,
      profileTextApproved: false,
    };
    setCms({ ...cms, experts: [newExpert, ...cms.experts] });
    setExpandedExpertId(id);
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#050914] text-white flex items-center justify-center p-4 oi-blueprint-grid-dark">
        <div className="w-full max-w-md rounded-2xl border border-[#1B2845] bg-[#0B1224] p-8 space-y-6 shadow-2xl">
          <BrandMark dark />
          <div>
            <h1 className="font-display text-2xl font-bold">
              OmniIntelli CMS &amp; CRM Console
            </h1>
            <p className="mt-2 text-sm text-[#D8E3F8]">
              Manage catalogues, products, images, Expert Network approval
              gates, CRM leads and the isolated HR / Recruitment Vault.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-lg border border-red-400 bg-red-950/50 px-3 py-2 text-xs text-red-200"
            >
              {authError}
            </div>
          )}

          {localPreviewAllowed ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#5B9BFF]/30 bg-[#050914] p-4 text-xs text-[#D8E3F8]">
                <strong className="text-[#5B9BFF]">Pre-launch local mode:</strong>{" "}
                No <code>ADMIN_ACCESS_KEY</code> environment variable is set.
              </div>
              <button
                type="button"
                onClick={() => void handleLogin(true)}
                className="w-full rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors cursor-pointer"
              >
                Enter Local CMS Preview
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleLogin(false);
              }}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5B9BFF] mb-2"
                >
                  CMS Access Key
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full rounded-lg border border-[#1B2845] bg-[#050914] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] cursor-pointer"
              >
                Sign in
              </button>
            </form>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#D8E3F8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to public website
          </Link>
        </div>
      </div>
    );
  }

  const isEditingCatalog =
    tab === "products" || tab === "catalogues" || tab === "org" || tab === "experts";

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#050914]">
      <header className="bg-[#050914] text-white border-b border-[#1B2845]">
        <div className="oi-container py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandMark dark />
            <span className="rounded bg-[#0B1224] border border-[#1B2845] px-2.5 py-1 text-xs font-semibold text-[#5B9BFF]">
              CMS &amp; Operations Console
            </span>
          </div>
          <div className="flex items-center gap-3">
            {isEditingCatalog && cms && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveCms(cms)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B5FFF] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#5B9BFF] hover:text-[#050914] transition-colors cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save All Changes"}
              </button>
            )}
            <Link
              href="/"
              className="rounded-lg border border-[#1B2845] px-3 py-1.5 text-xs font-semibold text-[#D8E3F8] hover:text-white"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1224] border border-[#1B2845] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#5B9BFF] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock CMS
            </button>
          </div>
        </div>
      </header>

      <div className="oi-container py-8 space-y-6">
        <nav
          aria-label="CMS sections"
          className="flex flex-wrap gap-2 border-b border-[#DCE5F2] pb-3"
        >
          {[
            { id: "products" as const, label: "Products Catalogue", icon: Package },
            { id: "catalogues" as const, label: "Services & Insights", icon: Layers },
            { id: "org" as const, label: "Team, Partners & Careers", icon: Building2 },
            { id: "experts" as const, label: "Experts Approval Gate", icon: Users },
            { id: "crm" as const, label: `Shared CRM (${crmLeads.length})`, icon: Mail },
            { id: "hr" as const, label: `Isolated HR Vault (${hrApps.length})`, icon: Lock },
            { id: "checklist" as const, label: "Launch Checklist", icon: FileWarning },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0B5FFF] text-white"
                    : "bg-white border border-[#DCE5F2] text-[#323B4D] hover:border-[#0B5FFF]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {toast && (
          <div
            role="status"
            className="rounded-xl border border-[#0B5FFF] bg-white px-4 py-3 text-sm font-medium text-[#050914] flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4 text-[#0B5FFF]" />
            <span>{toast}</span>
          </div>
        )}

        {/* TAB 1: PRODUCTS CATALOGUE CRUD + IMAGES */}
        {tab === "products" && cms && (
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-5">
            <ProductsCatalogEditor cms={cms} onChange={setCms} />
            <div className="flex justify-end pt-2 border-t border-[#DCE5F2]">
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveCms(cms)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0745C4] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Products Catalogue"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES & INSIGHTS CATALOGUES */}
        {tab === "catalogues" && cms && (
          <div className="space-y-5">
            <ServicesAndInsightsEditor cms={cms} onChange={setCms} />
            <div className="flex justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveCms(cms)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0745C4] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Services & Insights"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: CORE TEAM, PARTNERS, CAREERS & CONTACT */}
        {tab === "org" && cms && (
          <div className="space-y-5">
            <OrgAndCareersEditor cms={cms} onChange={setCms} />
            <div className="flex justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveCms(cms)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0745C4] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Team, Partners & Careers"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: EXPERT NETWORK ONBOARDING & APPROVAL GATE */}
        {tab === "experts" && cms && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#0B5FFF]/30 bg-white p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#050914]">
                Six-Step Expert Onboarding &amp; Publishing Rule
              </h2>
              <p className="text-sm text-[#323B4D]">
                No expert appears on <code>/experts</code> until they have
                signed the Expert Network Membership Agreement AND approved
                their Annex A profile text in writing.
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 text-xs text-[#050914]">
                {ONBOARDING_STEPS.map((step) => (
                  <li
                    key={step}
                    className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-3 font-medium"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-lg font-bold">
                  Network Profiles ({cms.experts.length} total)
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={addExpert}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Expert
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void saveCms(cms)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0745C4] cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Saving..." : "Save Experts"}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {cms.experts.map((expert, idx) => {
                  const isLive =
                    expert.status === "approved_published" &&
                    expert.agreementSigned &&
                    expert.profileTextApproved;
                  const isEditing = expandedExpertId === expert.id;
                  return (
                    <div
                      key={expert.id}
                      className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded px-2 py-0.5 text-[11px] font-bold uppercase ${
                                isLive
                                  ? "bg-[#0B5FFF] text-white"
                                  : "bg-[#050914] text-[#5B9BFF]"
                              }`}
                            >
                              {isLive ? "Live on /experts" : "Hidden (Unapproved)"}
                            </span>
                            <span className="text-xs text-[#4E5B73]">
                              {expert.roleTitle} · {expert.domain.en}
                            </span>
                          </div>
                          <p className="font-display text-base font-bold text-[#050914]">
                            {expert.displayName}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <label className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={expert.agreementSigned}
                              onChange={(e) => {
                                const next = [...cms.experts];
                                next[idx] = {
                                  ...expert,
                                  agreementSigned: e.target.checked,
                                };
                                setCms({ ...cms, experts: next });
                              }}
                              className="accent-[#0B5FFF]"
                            />
                            <span>Agreement Signed</span>
                          </label>

                          <label className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={expert.profileTextApproved}
                              onChange={(e) => {
                                const next = [...cms.experts];
                                next[idx] = {
                                  ...expert,
                                  profileTextApproved: e.target.checked,
                                };
                                setCms({ ...cms, experts: next });
                              }}
                              className="accent-[#0B5FFF]"
                            />
                            <span>Written Text Approved</span>
                          </label>

                          <select
                            value={expert.status}
                            onChange={(e) => {
                              const next = [...cms.experts];
                              next[idx] = {
                                ...expert,
                                status: e.target.value as ExpertOnboardingStatus,
                              };
                              setCms({ ...cms, experts: next });
                            }}
                            className="rounded border border-[#B8C8E3] bg-white px-2.5 py-1.5 font-medium"
                          >
                            <option value="invited">1. Invited</option>
                            <option value="agreement_signed">
                              2. Agreement Signed
                            </option>
                            <option value="email_provisioned">
                              3. Official Email Created
                            </option>
                            <option value="profile_submitted">
                              4. Annex A Submitted
                            </option>
                            <option value="approved_published">
                              6. Approved &amp; Published
                            </option>
                          </select>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExpertId(isEditing ? null : expert.id)
                            }
                            className="rounded border border-[#B8C8E3] bg-white px-2.5 py-1.5 font-semibold text-[#0745C4] cursor-pointer"
                          >
                            {isEditing ? "Close" : "Edit / Photo"}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setCms({
                                ...cms,
                                experts: cms.experts.filter(
                                  (_, i) => i !== idx
                                ),
                              })
                            }
                            className="inline-flex items-center gap-1 text-[#050914] hover:text-red-700 font-semibold cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="border-t border-[#DCE5F2] pt-4 space-y-3 text-xs">
                          <ImageUploadField
                            label="Expert Portrait Photo"
                            value={expert.imageUrl}
                            onChange={(url) => {
                              const next = [...cms.experts];
                              next[idx] = { ...expert, imageUrl: url };
                              setCms({ ...cms, experts: next });
                            }}
                          />
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <label className="block font-semibold mb-1">
                                Display Name
                              </label>
                              <input
                                type="text"
                                value={expert.displayName}
                                onChange={(e) => {
                                  const next = [...cms.experts];
                                  next[idx] = {
                                    ...expert,
                                    displayName: e.target.value,
                                  };
                                  setCms({ ...cms, experts: next });
                                }}
                                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold mb-1">
                                Role Title
                              </label>
                              <select
                                value={expert.roleTitle}
                                onChange={(e) => {
                                  const next = [...cms.experts];
                                  next[idx] = {
                                    ...expert,
                                    roleTitle: e.target.value as
                                      | "Senior Expert"
                                      | "Associate Expert",
                                  };
                                  setCms({ ...cms, experts: next });
                                }}
                                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                              >
                                <option value="Senior Expert">
                                  Senior Expert
                                </option>
                                <option value="Associate Expert">
                                  Associate Expert
                                </option>
                              </select>
                            </div>
                            <div>
                              <label className="block font-semibold mb-1">
                                Domain (EN)
                              </label>
                              <input
                                type="text"
                                value={expert.domain.en}
                                onChange={(e) => {
                                  const next = [...cms.experts];
                                  next[idx] = {
                                    ...expert,
                                    domain: {
                                      ...expert.domain,
                                      en: e.target.value,
                                    },
                                  };
                                  setCms({ ...cms, experts: next });
                                }}
                                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block font-semibold mb-1">
                                One-line Headline (EN)
                              </label>
                              <input
                                type="text"
                                value={expert.headline.en}
                                onChange={(e) => {
                                  const next = [...cms.experts];
                                  next[idx] = {
                                    ...expert,
                                    headline: {
                                      ...expert.headline,
                                      en: e.target.value,
                                    },
                                  };
                                  setCms({ ...cms, experts: next });
                                }}
                                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold mb-1">
                                Expertise Tags (comma-separated)
                              </label>
                              <input
                                type="text"
                                value={expert.expertiseTags.join(", ")}
                                onChange={(e) => {
                                  const next = [...cms.experts];
                                  next[idx] = {
                                    ...expert,
                                    expertiseTags: e.target.value
                                      .split(",")
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  };
                                  setCms({ ...cms, experts: next });
                                }}
                                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block font-semibold mb-1">
                              Biography (Annex A — EN)
                            </label>
                            <textarea
                              rows={3}
                              value={expert.bio.en}
                              onChange={(e) => {
                                const next = [...cms.experts];
                                next[idx] = {
                                  ...expert,
                                  bio: { ...expert.bio, en: e.target.value },
                                };
                                setCms({ ...cms, experts: next });
                              }}
                              className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SHARED CRM & INBOX ROUTING */}
        {tab === "crm" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">
                    Shared Commercial &amp; Research CRM (Forms 1–7, 10)
                  </h2>
                  <p className="text-xs text-[#4E5B73]">
                    Tagged with form number, department inbox and industry.
                    Forms 11 and 12 are excluded and isolated in the HR Vault
                    tab.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void loadWorkspace()}
                  className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] px-3 py-1.5 text-xs font-semibold text-[#050914] hover:border-[#0B5FFF] cursor-pointer"
                >
                  Refresh
                </button>
              </div>

              {crmLeads.length === 0 ? (
                <p className="text-sm text-[#4E5B73] py-6">
                  No commercial or research submissions recorded yet. Submit any
                  form on the public site to see live routing here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#DCE5F2] bg-[#F4F7FC] text-[#050914]">
                        <th className="p-3">Ref ID</th>
                        <th className="p-3">Form / Dept Inbox</th>
                        <th className="p-3">Tag / Industry</th>
                        <th className="p-3">Contact</th>
                        <th className="p-3">Status &amp; Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crmLeads.map((lead) => {
                        const isOpen = expandedCrmId === lead.id;
                        return (
                          <React.Fragment key={lead.id}>
                            <tr className="border-b border-[#DCE5F2] align-top">
                              <td className="p-3 font-mono font-semibold text-[#0745C4]">
                                <div>{lead.id}</div>
                                <div className="text-[11px] font-normal text-[#4E5B73]">
                                  {lead.createdAt.slice(0, 16).replace("T", " ")}
                                </div>
                              </td>
                              <td className="p-3">
                                <p className="font-semibold">
                                  Form #{lead.formNumber}: {lead.formName}
                                </p>
                                <p className="text-[#4E5B73]">
                                  {lead.department} · {lead.inboxEmail}
                                </p>
                              </td>
                              <td className="p-3">
                                <div>{lead.industryTag}</div>
                                <div className="text-[11px] text-[#4E5B73]">
                                  SLA: {lead.confirmationPromiseDays} working day(s)
                                </div>
                              </td>
                              <td className="p-3">
                                <p className="font-medium">
                                  {lead.shared.firstName} {lead.shared.lastName}
                                </p>
                                <p className="text-[#4E5B73]">
                                  {lead.shared.email} ·{" "}
                                  {lead.shared.organisation || "—"} ({lead.shared.country})
                                </p>
                              </td>
                              <td className="p-3 space-y-1.5">
                                <select
                                  value={lead.status}
                                  onChange={async (e) => {
                                    const nextStatus = e.target.value;
                                    await fetch("/api/admin/submissions", {
                                      method: "PATCH",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({
                                        vault: "crm",
                                        id: lead.id,
                                        status: nextStatus,
                                      }),
                                    });
                                    await loadWorkspace();
                                  }}
                                  className="rounded border border-[#B8C8E3] bg-white px-2 py-1 text-xs font-medium"
                                >
                                  <option value="new">New</option>
                                  <option value="in_review">In Review</option>
                                  <option value="responded">Responded</option>
                                </select>
                                <div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedCrmId(isOpen ? null : lead.id)
                                    }
                                    className="font-semibold text-[#0745C4] underline cursor-pointer"
                                  >
                                    {isOpen ? "Hide details" : "Inspect fields"}
                                  </button>
                                </div>
                              </td>
                            </tr>
                            {isOpen && (
                              <tr className="border-b border-[#DCE5F2] bg-[#F4F7FC]">
                                <td colSpan={5} className="p-4 space-y-2">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                                    {Object.entries(lead.fields).map(
                                      ([k, v]) => (
                                        <div
                                          key={k}
                                          className="rounded border border-[#DCE5F2] bg-white p-2.5"
                                        >
                                          <span className="block text-[10px] font-bold uppercase text-[#0745C4]">
                                            {k}
                                          </span>
                                          <span className="text-xs text-[#050914] break-words">
                                            {Array.isArray(v)
                                              ? v.join(", ")
                                              : v || "—"}
                                          </span>
                                        </div>
                                      )
                                    )}
                                  </div>
                                  {lead.attachments.length > 0 && (
                                    <div className="pt-1 flex flex-wrap gap-2">
                                      {lead.attachments.map((att) => (
                                        <a
                                          key={att.storedFileName}
                                          href={`/api/admin/attachments?vault=crm&file=${encodeURIComponent(att.storedFileName)}`}
                                          className="inline-flex items-center gap-1 rounded bg-[#050914] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0B5FFF]"
                                        >
                                          Download {att.originalName}
                                        </a>
                                      ))}
                                    </div>
                                  )}
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-bold">
                Department Inbox &amp; Auto-Confirmation Dispatch Log (
                {dispatches.length})
              </h3>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {dispatches.length === 0 ? (
                  <p className="text-xs text-[#4E5B73]">No dispatches yet.</p>
                ) : (
                  dispatches.map((d) => (
                    <div
                      key={d.id}
                      className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-3 text-xs"
                    >
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#050914]">
                        <span>
                          [{d.direction}] → {d.to}
                        </span>
                        <span className="font-mono text-[#0745C4]">
                          {d.transport}
                        </span>
                      </div>
                      <p className="mt-1 font-medium">{d.subject}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ISOLATED HR / RECRUITMENT VAULT */}
        {tab === "hr" && (
          <div className="rounded-2xl border border-[#050914] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE5F2] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0745C4]">
                  <ShieldAlert className="h-4 w-4" />
                  Isolated HR &amp; Recruitment Storage (Forms 11 &amp; 12)
                </span>
                <h2 className="mt-1 font-display text-xl font-bold">
                  Candidate &amp; Expert Application Vault
                </h2>
                <p className="text-xs text-[#323B4D] mt-1">
                  CVs and applicant records are stored separately from CRM leads
                  and marked for automatic deletion after 6 months unless
                  extended storage consent is granted.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void loadWorkspace()}
                  className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] px-3 py-2 text-xs font-semibold text-[#050914] hover:border-[#0B5FFF] cursor-pointer"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => void handleHrPurge()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#050914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Run 6-Month Retention Purge
                </button>
              </div>
            </div>

            {hrApps.length === 0 ? (
              <p className="text-sm text-[#4E5B73] py-6">
                No HR or Expert Network applications stored in the isolated
                vault yet.
              </p>
            ) : (
              <div className="space-y-3">
                {hrApps.map((app) => {
                  const isOpen = expandedHrId === app.id;
                  return (
                    <div
                      key={app.id}
                      className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-3 text-xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1">
                          <p className="font-mono font-bold text-[#0745C4]">
                            {app.id} · Form #{app.formNumber} ({app.inboxEmail})
                          </p>
                          <p className="text-sm font-bold text-[#050914]">
                            {app.applicant.firstName} {app.applicant.lastName} —{" "}
                            {app.applicant.email} ({app.applicant.country})
                          </p>
                          <p className="text-[#323B4D]">
                            {app.retentionPolicyNote}
                          </p>
                        </div>
                        <div className="sm:text-right space-y-1.5">
                          <p className="text-[#4E5B73]">
                            Auto-delete:{" "}
                            {app.autoDeleteAt
                              ? app.autoDeleteAt.slice(0, 10)
                              : "Extended consent granted"}
                          </p>
                          <div className="flex sm:justify-end items-center gap-3">
                            <select
                              value={app.status}
                              onChange={async (e) => {
                                await fetch("/api/admin/submissions", {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({
                                    vault: "hr",
                                    id: app.id,
                                    status: e.target.value,
                                  }),
                                });
                                await loadWorkspace();
                              }}
                              className="rounded border border-[#B8C8E3] bg-white px-2 py-1 font-medium"
                            >
                              <option value="new">New</option>
                              <option value="screening">Screening</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedHrId(isOpen ? null : app.id)
                              }
                              className="font-semibold text-[#0745C4] underline cursor-pointer"
                            >
                              {isOpen ? "Hide CV / Fields" : "Inspect CV / Fields"}
                            </button>
                          </div>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t border-[#DCE5F2] pt-3 space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                            {Object.entries(app.fields).map(([k, v]) => (
                              <div
                                key={k}
                                className="rounded border border-[#DCE5F2] bg-white p-2.5"
                              >
                                <span className="block text-[10px] font-bold uppercase text-[#0745C4]">
                                  {k}
                                </span>
                                <span className="text-xs text-[#050914] break-words">
                                  {Array.isArray(v) ? v.join(", ") : v || "—"}
                                </span>
                              </div>
                            ))}
                          </div>
                          {app.attachments.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {app.attachments.map((att) => (
                                <a
                                  key={att.storedFileName}
                                  href={`/api/admin/attachments?vault=hr&file=${encodeURIComponent(att.storedFileName)}`}
                                  className="inline-flex items-center gap-1 rounded bg-[#050914] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0B5FFF]"
                                >
                                  Download CV: {att.originalName}
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 7: PRE-LAUNCH PLACEHOLDER CHECKLIST */}
        {tab === "checklist" && (
          <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">
              Pre-Launch Content &amp; Legal Placeholder Checklist
            </h2>
            <p className="text-sm text-[#323B4D]">
              All items below are ready to be updated in the CMS or legal
              templates before launch:
            </p>
            <ul className="space-y-2.5 text-sm text-[#050914]">
              {[
                "Company name, trademark search (DPMA, EUIPO) & final domain selection (omniintelli.ai vs omni-intelli.com)",
                "Official German office street address, city, telephone number & commercial register / VAT ID in Impressum",
                "Real names, features, integrations, security details and screenshots for the five Product categories",
                "Verified empirical figures in Home 'Why OmniIntelli' proof points (currently [Real figure TBC])",
                "Core team names, roles, bios & professional photos on About Us",
                "Signed Expert Network Membership Agreements + Annex A written profile sign-offs (replace expert placeholders)",
                "Confirmed partner logos (universities, EU consortia, technology partners, associations)",
                "Verified client case studies, reference projects, client quotes, insights articles/reports and EU Grant IDs",
                "Open job listings on Careers with real role titles, locations, contract types and summaries",
                "Lawyer-reviewed Impressum, GDPR Privacy Policy (Art. 13/14), Terms of Use & Accessibility audit statement",
                "Production SMTP credentials & ADMIN_ACCESS_KEY configured in environment variables",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[#DCE5F2] bg-[#F4F7FC] p-3 flex items-start gap-2.5"
                >
                  <FileWarning className="h-4 w-4 text-[#0B5FFF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

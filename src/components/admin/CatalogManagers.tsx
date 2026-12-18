"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type {
  CmsDatabase,
  CoreTeamMember,
  InsightItem,
  InsightType,
  JobOpening,
  PartnerPlaceholder,
  ProductItem,
  ServiceItem,
} from "@/lib/cms/types";

function slugify(input: string, fallbackPrefix: string): string {
  const s = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || `${fallbackPrefix}-${Date.now().toString().slice(-5)}`;
}

function linesToArray(val: string): string[] {
  return val
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function ProductsCatalogEditor({
  cms,
  onChange,
}: {
  cms: CmsDatabase;
  onChange: (next: CmsDatabase) => void;
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    cms.products[0]?.slug ?? null
  );

  function updateProduct(idx: number, patch: Partial<ProductItem>) {
    const next = [...cms.products];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, products: next });
  }

  function addProduct() {
    const n = cms.products.length + 1;
    const newSlug = `new-product-${Date.now().toString().slice(-5)}`;
    const item: ProductItem = {
      slug: newSlug,
      categorySlug: "ai-assistants-agents",
      category: { en: "AI assistants & agents", de: "KI-Assistenten & Agenten" },
      name: { en: `New Product ${n}`, de: `Neues Produkt ${n}` },
      placeholderBadge: { en: "Catalogue Product", de: "Katalogprodukt" },
      tagline: { en: "", de: "" },
      problemSolved: { en: "", de: "" },
      keyFeatures: { en: ["Feature 1"], de: ["Funktion 1"] },
      whoItIsFor: { en: "", de: "" },
      integrations: { en: [], de: [] },
      securityAndProtection: { en: "", de: "" },
      pricingModel: { en: "On request", de: "Auf Anfrage" },
      mediaPlaceholderCaption: { en: "Product preview", de: "Produktvorschau" },
      relatedIndustries: [],
      relatedServices: [],
    };
    onChange({ ...cms, products: [...cms.products, item] });
    setExpandedSlug(newSlug);
  }

  function deleteProduct(idx: number) {
    const next = cms.products.filter((_, i) => i !== idx);
    onChange({ ...cms, products: next });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-[#050914]">
            Products Catalogue ({cms.products.length})
          </h3>
          <p className="text-xs text-[#4E5B73]">
            Add, edit or delete products and upload screenshots. Changes also
            update product dropdowns in Forms 5 &amp; 6.
          </p>
        </div>
        <button
          type="button"
          onClick={addProduct}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Product
        </button>
      </div>

      <div className="space-y-3">
        {cms.products.map((prod, idx) => {
          const isOpen = expandedSlug === prod.slug;
          return (
            <div
              key={`${prod.slug}-${idx}`}
              className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border-b border-[#DCE5F2]">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedSlug(isOpen ? null : prod.slug)
                  }
                  className="flex items-center gap-2 text-left cursor-pointer"
                >
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#0B5FFF]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#4E5B73]" />
                  )}
                  <span className="font-display text-sm font-bold text-[#050914]">
                    {prod.name.en}
                  </span>
                  <span className="rounded bg-[#EBF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#0745C4]">
                    {prod.category.en}
                  </span>
                  {prod.imageUrl && (
                    <span className="rounded bg-[#050914] px-2 py-0.5 text-[10px] font-semibold text-white">
                      Has Image
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => deleteProduct(idx)}
                  aria-label={`Delete ${prod.name.en}`}
                  className="inline-flex items-center gap-1 rounded-md border border-[#DCE5F2] px-2.5 py-1 text-xs font-semibold text-[#050914] hover:border-red-600 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>

              {isOpen && (
                <div className="p-5 space-y-4">
                  <ImageUploadField
                    label="Product Image / Screenshot"
                    value={prod.imageUrl}
                    onChange={(url) => updateProduct(idx, { imageUrl: url })}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        URL Slug
                      </label>
                      <input
                        type="text"
                        value={prod.slug}
                        onChange={(e) => {
                          const nextSlug = slugify(e.target.value, "product");
                          updateProduct(idx, { slug: nextSlug });
                          setExpandedSlug(nextSlug);
                        }}
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Category (EN)
                      </label>
                      <input
                        type="text"
                        value={prod.category.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            category: { ...prod.category, en: e.target.value },
                            categorySlug: slugify(e.target.value, "cat"),
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Category (DE)
                      </label>
                      <input
                        type="text"
                        value={prod.category.de}
                        onChange={(e) =>
                          updateProduct(idx, {
                            category: { ...prod.category, de: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Product Name (EN)
                      </label>
                      <input
                        type="text"
                        value={prod.name.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            name: { ...prod.name, en: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Product Name (DE)
                      </label>
                      <input
                        type="text"
                        value={prod.name.de}
                        onChange={(e) =>
                          updateProduct(idx, {
                            name: { ...prod.name, de: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Summary / Tagline (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={prod.tagline.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            tagline: { ...prod.tagline, en: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Summary / Tagline (DE)
                      </label>
                      <textarea
                        rows={2}
                        value={prod.tagline.de}
                        onChange={(e) =>
                          updateProduct(idx, {
                            tagline: { ...prod.tagline, de: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Problem It Solves (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={prod.problemSolved.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            problemSolved: {
                              ...prod.problemSolved,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Problem It Solves (DE)
                      </label>
                      <textarea
                        rows={2}
                        value={prod.problemSolved.de}
                        onChange={(e) =>
                          updateProduct(idx, {
                            problemSolved: {
                              ...prod.problemSolved,
                              de: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Key Features (EN — one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={prod.keyFeatures.en.join("\n")}
                        onChange={(e) =>
                          updateProduct(idx, {
                            keyFeatures: {
                              ...prod.keyFeatures,
                              en: linesToArray(e.target.value),
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Key Features (DE — one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={prod.keyFeatures.de.join("\n")}
                        onChange={(e) =>
                          updateProduct(idx, {
                            keyFeatures: {
                              ...prod.keyFeatures,
                              de: linesToArray(e.target.value),
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Integrations (EN — one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={prod.integrations.en.join("\n")}
                        onChange={(e) =>
                          updateProduct(idx, {
                            integrations: {
                              ...prod.integrations,
                              en: linesToArray(e.target.value),
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Pricing Model (EN) / Caption
                      </label>
                      <input
                        type="text"
                        value={prod.pricingModel.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            pricingModel: {
                              ...prod.pricingModel,
                              en: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs mb-2"
                      />
                      <input
                        type="text"
                        value={prod.mediaPlaceholderCaption.en}
                        onChange={(e) =>
                          updateProduct(idx, {
                            mediaPlaceholderCaption: {
                              ...prod.mediaPlaceholderCaption,
                              en: e.target.value,
                            },
                          })
                        }
                        placeholder="Image / video caption"
                        className="w-full rounded-lg border border-[#B8C8E3] bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ServicesAndInsightsEditor({
  cms,
  onChange,
}: {
  cms: CmsDatabase;
  onChange: (next: CmsDatabase) => void;
}) {
  const [openInsight, setOpenInsight] = useState<string | null>(
    cms.insights[0]?.slug ?? null
  );
  const [openService, setOpenService] = useState<string | null>(null);

  function addService() {
    const num = String(cms.services.length + 1).padStart(2, "0");
    const slug = `service-${Date.now().toString().slice(-5)}`;
    const item: ServiceItem = {
      slug,
      number: num,
      title: { en: `New Service ${num}`, de: `Neue Leistung ${num}` },
      shortSummary: { en: "", de: "" },
      overview: { en: "", de: "" },
      whatClientsGet: { en: [], de: [] },
      deliverables: { en: [], de: [] },
      typicalEngagement: { en: "", de: "" },
      relatedProducts: [],
      relatedIndustries: [],
    };
    onChange({ ...cms, services: [...cms.services, item] });
    setOpenService(slug);
  }

  function updateService(idx: number, patch: Partial<ServiceItem>) {
    const next = [...cms.services];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, services: next });
  }

  function deleteService(idx: number) {
    onChange({ ...cms, services: cms.services.filter((_, i) => i !== idx) });
  }

  function addInsight() {
    const slug = `insight-${Date.now().toString().slice(-5)}`;
    const item: InsightItem = {
      slug,
      type: "article",
      title: { en: "New Insight Item", de: "Neuer Beitrag" },
      summary: { en: "", de: "" },
      body: { en: [""], de: [""] },
      topic: { en: "AI & Governance", de: "KI & Governance" },
      topicSlug: "ai-machine-learning",
      industrySlug: "public-sector",
      publishedPlaceholder: "",
      authorPlaceholder: "",
      isGatedReport: false,
      isEuFunded: false,
      featuredOnHome: false,
    };
    onChange({ ...cms, insights: [item, ...cms.insights] });
    setOpenInsight(slug);
  }

  function updateInsight(idx: number, patch: Partial<InsightItem>) {
    const next = [...cms.insights];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, insights: next });
  }

  function deleteInsight(idx: number) {
    onChange({ ...cms, insights: cms.insights.filter((_, i) => i !== idx) });
  }

  return (
    <div className="space-y-8">
      {/* Services Catalogue */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold">
              Services Catalogue ({cms.services.length})
            </h3>
            <p className="text-xs text-[#4E5B73]">
              Add, edit or delete service lines (also updates Form 7 options).
            </p>
          </div>
          <button
            type="button"
            onClick={addService}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Service
          </button>
        </div>

        <div className="space-y-2.5">
          {cms.services.map((srv, idx) => {
            const isOpen = openService === srv.slug;
            return (
              <div
                key={`${srv.slug}-${idx}`}
                className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 bg-white px-4 py-2.5 border-b border-[#DCE5F2]">
                  <button
                    type="button"
                    onClick={() => setOpenService(isOpen ? null : srv.slug)}
                    className="flex items-center gap-2 text-sm font-bold cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#0B5FFF]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#4E5B73]" />
                    )}
                    <span className="font-mono text-xs text-[#0B5FFF]">
                      {srv.number}
                    </span>
                    <span>{srv.title.en}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(idx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#050914] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>

                {isOpen && (
                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">
                        Title (EN)
                      </label>
                      <input
                        type="text"
                        value={srv.title.en}
                        onChange={(e) =>
                          updateService(idx, {
                            title: { ...srv.title, en: e.target.value },
                          })
                        }
                        className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">
                        Title (DE)
                      </label>
                      <input
                        type="text"
                        value={srv.title.de}
                        onChange={(e) =>
                          updateService(idx, {
                            title: { ...srv.title, de: e.target.value },
                          })
                        }
                        className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">
                        Summary (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={srv.shortSummary.en}
                        onChange={(e) =>
                          updateService(idx, {
                            shortSummary: {
                              ...srv.shortSummary,
                              en: e.target.value,
                            },
                            overview: { ...srv.overview, en: e.target.value },
                          })
                        }
                        className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">
                        Deliverables (EN — one per line)
                      </label>
                      <textarea
                        rows={2}
                        value={srv.deliverables.en.join("\n")}
                        onChange={(e) =>
                          updateService(idx, {
                            deliverables: {
                              ...srv.deliverables,
                              en: linesToArray(e.target.value),
                            },
                          })
                        }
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

      {/* Insights, Reports & Case Studies */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold">
              Insights, Reports, EU Projects &amp; Case Studies (
              {cms.insights.length})
            </h3>
            <p className="text-xs text-[#4E5B73]">
              Publish articles, gated industry reports, EU project news and
              client case studies with cover images.
            </p>
          </div>
          <button
            type="button"
            onClick={addInsight}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Insight / Case Study
          </button>
        </div>

        <div className="space-y-2.5">
          {cms.insights.map((ins, idx) => {
            const isOpen = openInsight === ins.slug;
            return (
              <div
                key={`${ins.slug}-${idx}`}
                className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 bg-white px-4 py-2.5 border-b border-[#DCE5F2]">
                  <button
                    type="button"
                    onClick={() => setOpenInsight(isOpen ? null : ins.slug)}
                    className="flex items-center gap-2 text-sm font-bold text-left cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#0B5FFF]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#4E5B73]" />
                    )}
                    <span className="rounded bg-[#EBF2FF] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#0745C4]">
                      {ins.type}
                    </span>
                    <span>{ins.title.en}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteInsight(idx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#050914] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>

                {isOpen && (
                  <div className="p-4 space-y-3 text-xs">
                    <ImageUploadField
                      label="Cover Image"
                      value={ins.imageUrl}
                      onChange={(url) => updateInsight(idx, { imageUrl: url })}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">Type</label>
                        <select
                          value={ins.type}
                          onChange={(e) =>
                            updateInsight(idx, {
                              type: e.target.value as InsightType,
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        >
                          <option value="report">Industry Report</option>
                          <option value="article">Expert Article</option>
                          <option value="project-news">EU / Project News</option>
                          <option value="case-study">Case Study</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Author
                        </label>
                        <input
                          type="text"
                          value={ins.authorPlaceholder}
                          onChange={(e) =>
                            updateInsight(idx, {
                              authorPlaceholder: e.target.value,
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Date</label>
                        <input
                          type="text"
                          value={ins.publishedPlaceholder}
                          onChange={(e) =>
                            updateInsight(idx, {
                              publishedPlaceholder: e.target.value,
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">
                          Title (EN)
                        </label>
                        <input
                          type="text"
                          value={ins.title.en}
                          onChange={(e) =>
                            updateInsight(idx, {
                              title: { ...ins.title, en: e.target.value },
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Title (DE)
                        </label>
                        <input
                          type="text"
                          value={ins.title.de}
                          onChange={(e) =>
                            updateInsight(idx, {
                              title: { ...ins.title, de: e.target.value },
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Summary (EN)
                        </label>
                        <textarea
                          rows={2}
                          value={ins.summary.en}
                          onChange={(e) =>
                            updateInsight(idx, {
                              summary: { ...ins.summary, en: e.target.value },
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Body Paragraphs (EN — blank line / newline separated)
                        </label>
                        <textarea
                          rows={3}
                          value={ins.body.en.join("\n")}
                          onChange={(e) =>
                            updateInsight(idx, {
                              body: {
                                ...ins.body,
                                en: linesToArray(e.target.value),
                              },
                            })
                          }
                          className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-1">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ins.isGatedReport}
                          onChange={(e) =>
                            updateInsight(idx, {
                              isGatedReport: e.target.checked,
                            })
                          }
                          className="accent-[#0B5FFF]"
                        />
                        <span>Gated Report (Form 3)</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ins.isEuFunded}
                          onChange={(e) =>
                            updateInsight(idx, { isEuFunded: e.target.checked })
                          }
                          className="accent-[#0B5FFF]"
                        />
                        <span>Show EU Funding Acknowledgement</span>
                      </label>
                      {ins.isEuFunded && (
                        <input
                          type="text"
                          value={ins.euGrantPlaceholder || ""}
                          onChange={(e) =>
                            updateInsight(idx, {
                              euGrantPlaceholder: e.target.value,
                            })
                          }
                          placeholder="EU Grant ID"
                          className="rounded border border-[#B8C8E3] bg-white px-2.5 py-1"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function OrgAndCareersEditor({
  cms,
  onChange,
}: {
  cms: CmsDatabase;
  onChange: (next: CmsDatabase) => void;
}) {
  function updateCoreMember(idx: number, patch: Partial<CoreTeamMember>) {
    const next = [...cms.coreTeam];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, coreTeam: next });
  }

  function addCoreMember() {
    const member: CoreTeamMember = {
      id: `core-${Date.now().toString().slice(-5)}`,
      namePlaceholder: "New Team Member",
      role: { en: "Role", de: "Rolle" },
      focus: { en: "Focus area", de: "Schwerpunkt" },
      photoLabel: { en: "Team Portrait", de: "Porträt" },
    };
    onChange({ ...cms, coreTeam: [...cms.coreTeam, member] });
  }

  function updatePartner(idx: number, patch: Partial<PartnerPlaceholder>) {
    const next = [...cms.partners];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, partners: next });
  }

  function addPartner() {
    const p: PartnerPlaceholder = {
      id: `p-${Date.now().toString().slice(-5)}`,
      group: "university",
      namePlaceholder: { en: "New Partner", de: "Neuer Partner" },
    };
    onChange({ ...cms, partners: [...cms.partners, p] });
  }

  function updateJob(idx: number, patch: Partial<JobOpening>) {
    const next = [...cms.jobs];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...cms, jobs: next });
  }

  function addJob() {
    const job: JobOpening = {
      id: `job-${Date.now().toString().slice(-5)}`,
      slug: `role-${Date.now().toString().slice(-5)}`,
      title: { en: "New Open Position", de: "Neue offene Stelle" },
      location: { en: "Remote / Germany", de: "Remote / Deutschland" },
      contractType: { en: "Full-time", de: "Vollzeit" },
      department: { en: "Engineering", de: "Engineering" },
      summary: { en: "", de: "" },
      responsibilities: { en: [], de: [] },
      isOpen: true,
    };
    onChange({ ...cms, jobs: [...cms.jobs, job] });
  }

  return (
    <div className="space-y-8">
      {/* Contact & Office Info */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <h3 className="font-display text-lg font-bold">
          Office Contact Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-semibold mb-1">
              Office Address (EN)
            </label>
            <input
              type="text"
              value={cms.site.address.en}
              onChange={(e) =>
                onChange({
                  ...cms,
                  site: {
                    ...cms.site,
                    address: { ...cms.site.address, en: e.target.value },
                  },
                })
              }
              className="w-full rounded border border-[#B8C8E3] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              value={cms.site.email}
              onChange={(e) =>
                onChange({
                  ...cms,
                  site: { ...cms.site, email: e.target.value },
                })
              }
              className="w-full rounded border border-[#B8C8E3] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Phone</label>
            <input
              type="text"
              value={cms.site.phone}
              onChange={(e) =>
                onChange({
                  ...cms,
                  site: { ...cms.site, phone: e.target.value },
                })
              }
              className="w-full rounded border border-[#B8C8E3] px-3 py-2"
            />
          </div>
        </div>
      </div>

      {/* Core Team with Portrait Upload */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold">
            Core Team ({cms.coreTeam.length})
          </h3>
          <button
            type="button"
            onClick={addCoreMember}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Member
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cms.coreTeam.map((member, idx) => (
            <div
              key={member.id}
              className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#050914]">
                  {member.namePlaceholder}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...cms,
                      coreTeam: cms.coreTeam.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs font-semibold text-[#050914] hover:text-red-700 cursor-pointer"
                >
                  Delete
                </button>
              </div>
              <ImageUploadField
                label="Member Photo"
                value={member.imageUrl}
                onChange={(url) => updateCoreMember(idx, { imageUrl: url })}
              />
              <input
                type="text"
                value={member.namePlaceholder}
                onChange={(e) =>
                  updateCoreMember(idx, { namePlaceholder: e.target.value })
                }
                placeholder="Name"
                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
              />
              <input
                type="text"
                value={member.role.en}
                onChange={(e) =>
                  updateCoreMember(idx, {
                    role: { ...member.role, en: e.target.value },
                  })
                }
                placeholder="Role (EN)"
                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
              />
              <input
                type="text"
                value={member.focus.en}
                onChange={(e) =>
                  updateCoreMember(idx, {
                    focus: { ...member.focus, en: e.target.value },
                  })
                }
                placeholder="One-line focus (EN)"
                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Partners with Logo Upload */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold">
            Partners &amp; Memberships ({cms.partners.length})
          </h3>
          <button
            type="button"
            onClick={addPartner}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Partner
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cms.partners.map((partner, idx) => (
            <div
              key={partner.id}
              className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <select
                  value={partner.group}
                  onChange={(e) =>
                    updatePartner(idx, {
                      group: e.target.value as PartnerPlaceholder["group"],
                    })
                  }
                  className="rounded border border-[#B8C8E3] bg-white px-2 py-1 font-semibold"
                >
                  <option value="university">University</option>
                  <option value="eu-consortium">EU Consortium</option>
                  <option value="technology">Technology Partner</option>
                  <option value="association">Association</option>
                </select>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...cms,
                      partners: cms.partners.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs font-semibold text-[#050914] hover:text-red-700 cursor-pointer"
                >
                  Delete
                </button>
              </div>
              <ImageUploadField
                label="Partner Logo"
                value={partner.imageUrl}
                onChange={(url) => updatePartner(idx, { imageUrl: url })}
              />
              <input
                type="text"
                value={partner.namePlaceholder.en}
                onChange={(e) =>
                  updatePartner(idx, {
                    namePlaceholder: {
                      ...partner.namePlaceholder,
                      en: e.target.value,
                    },
                  })
                }
                placeholder="Partner name"
                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Careers Open Roles */}
      <div className="rounded-2xl border border-[#DCE5F2] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold">
            Open Job Roles ({cms.jobs.length})
          </h3>
          <button
            type="button"
            onClick={addJob}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#050914] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B5FFF] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Role
          </button>
        </div>

        <div className="space-y-3">
          {cms.jobs.map((job, idx) => (
            <div
              key={job.id}
              className="rounded-xl border border-[#DCE5F2] bg-[#F4F7FC] p-4 space-y-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={job.isOpen}
                    onChange={(e) =>
                      updateJob(idx, { isOpen: e.target.checked })
                    }
                    className="accent-[#0B5FFF]"
                  />
                  <span>Published on /careers</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...cms,
                      jobs: cms.jobs.filter((_, i) => i !== idx),
                    })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#050914] hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <input
                  type="text"
                  value={job.title.en}
                  onChange={(e) =>
                    updateJob(idx, {
                      title: { ...job.title, en: e.target.value },
                    })
                  }
                  placeholder="Role title (EN)"
                  className="rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                />
                <input
                  type="text"
                  value={job.location.en}
                  onChange={(e) =>
                    updateJob(idx, {
                      location: { ...job.location, en: e.target.value },
                    })
                  }
                  placeholder="Location"
                  className="rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                />
                <input
                  type="text"
                  value={job.contractType.en}
                  onChange={(e) =>
                    updateJob(idx, {
                      contractType: { ...job.contractType, en: e.target.value },
                    })
                  }
                  placeholder="Contract type"
                  className="rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                />
                <input
                  type="text"
                  value={job.department.en}
                  onChange={(e) =>
                    updateJob(idx, {
                      department: { ...job.department, en: e.target.value },
                    })
                  }
                  placeholder="Department"
                  className="rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
                />
              </div>
              <textarea
                rows={2}
                value={job.summary.en}
                onChange={(e) =>
                  updateJob(idx, {
                    summary: { ...job.summary, en: e.target.value },
                  })
                }
                placeholder="Short summary (EN)"
                className="w-full rounded border border-[#B8C8E3] bg-white px-3 py-1.5"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

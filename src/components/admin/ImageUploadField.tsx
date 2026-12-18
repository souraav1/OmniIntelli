"use client";

import React, { useId, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";

export function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange: (nextUrl: string | undefined) => void;
}) {
  const uid = useId();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.set("file", file);
      const res = await fetch("/api/cms/media", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        setError(json.error || "Upload failed.");
      } else {
        onChange(json.url);
      }
    } catch {
      setError("Network error uploading image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="rounded-xl border border-[#DCE5F2] bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0745C4] inline-flex items-center gap-1.5">
          <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </span>
        {value && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#050914] hover:text-[#0B5FFF] cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove image
          </button>
        )}
      </div>

      {value && (
        <div className="aspect-[16/9] max-w-xs overflow-hidden rounded-lg border border-[#DCE5F2] bg-[#050914]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <label
          htmlFor={uid}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#050914] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B5FFF] transition-colors cursor-pointer shrink-0"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          {uploading ? "Uploading..." : value ? "Replace image" : "Upload image"}
        </label>
        <input
          id={uid}
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.gif,.svg"
          onChange={handleFileSelect}
          disabled={uploading}
          className="sr-only"
        />
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value || undefined)}
          placeholder="Or paste image URL (/api/cms/media/... or https://...)"
          className="w-full rounded-lg border border-[#B8C8E3] px-3 py-1.5 text-xs text-[#050914]"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

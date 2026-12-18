"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { SmartForm } from "@/components/SmartForm";
import type { FieldOption } from "@/lib/forms/config";
import type { Locale } from "@/lib/cms/types";

export function ProductSupportClientForm({
  locale,
  productOptions,
}: {
  locale: Locale;
  productOptions?: FieldOption[];
}) {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product") || undefined;

  return (
    <SmartForm
      formNumber={6}
      locale={locale}
      prefill={productSlug ? { product: productSlug } : undefined}
      dynamicOptions={productOptions ? { product: productOptions } : undefined}
    />
  );
}

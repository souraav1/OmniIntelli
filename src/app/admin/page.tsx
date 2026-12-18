import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { isAdminAuthenticated, isLocalPreviewAllowed } from "@/lib/admin-auth";
import { getCmsDataUncached } from "@/lib/cms/store";
import {
  getCrmSubmissions,
  getHrVaultSubmissions,
  getInboxDispatches,
} from "@/lib/forms/store";

export const metadata: Metadata = {
  title: "CMS & CRM Console | OmniIntelli",
  robots: { index: false, follow: false },
};

async function AdminGateLoader() {
  const [authenticated, localPreviewAllowed] = await Promise.all([
    isAdminAuthenticated(),
    Promise.resolve(isLocalPreviewAllowed()),
  ]);

  if (authenticated) {
    const [initialCms, initialCrm, initialHr, initialDispatches] =
      await Promise.all([
        getCmsDataUncached(),
        getCrmSubmissions(),
        getHrVaultSubmissions(),
        getInboxDispatches(),
      ]);

    return (
      <AdminDashboardClient
        initialAuthenticated
        localPreviewAllowed={localPreviewAllowed}
        initialCms={initialCms}
        initialCrm={initialCrm}
        initialHr={initialHr}
        initialDispatches={initialDispatches}
      />
    );
  }

  return (
    <AdminDashboardClient
      initialAuthenticated={false}
      localPreviewAllowed={localPreviewAllowed}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050914] text-white flex items-center justify-center text-sm">
          Loading OmniIntelli CMS Console...
        </div>
      }
    >
      <AdminGateLoader />
    </Suspense>
  );
}

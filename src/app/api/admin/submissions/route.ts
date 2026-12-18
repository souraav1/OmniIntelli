import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getCrmSubmissions,
  getHrVaultSubmissions,
  getInboxDispatches,
  purgeExpiredHrSubmissions,
  updateCrmSubmissionStatus,
  updateHrSubmissionStatus,
  type CrmSubmissionRecord,
  type HrVaultSubmissionRecord,
} from "@/lib/forms/store";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [crmLeads, hrApplications, dispatches] = await Promise.all([
    getCrmSubmissions(),
    getHrVaultSubmissions(),
    getInboxDispatches(),
  ]);
  return NextResponse.json({
    crmLeads,
    hrApplications,
    dispatches,
  });
}

export async function POST() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await purgeExpiredHrSubmissions();
  return NextResponse.json({ ok: true, ...result });
}

export async function PATCH(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as {
    vault?: "crm" | "hr";
    id?: string;
    status?: string;
  };
  if (!body.id || !body.status) {
    return NextResponse.json({ ok: false, error: "Missing id or status" }, { status: 400 });
  }

  if (body.vault === "crm") {
    const ok = await updateCrmSubmissionStatus(
      body.id,
      body.status as CrmSubmissionRecord["status"]
    );
    return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
  }

  if (body.vault === "hr") {
    const ok = await updateHrSubmissionStatus(
      body.id,
      body.status as HrVaultSubmissionRecord["status"]
    );
    return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
  }

  return NextResponse.json({ ok: false, error: "Invalid vault" }, { status: 400 });
}

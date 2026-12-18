import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getCmsDataUncached, saveCmsData } from "@/lib/cms/store";
import type { CmsDatabase } from "@/lib/cms/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const cms = await getCmsDataUncached();
  return NextResponse.json(cms);
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as CmsDatabase;

    // Enforce Expert Network compliance rule server-side:
    // An expert can only have status 'approved_published' if agreementSigned AND profileTextApproved are true.
    const sanitizedExperts = body.experts.map((expert) => {
      if (
        expert.status === "approved_published" &&
        (!expert.agreementSigned || !expert.profileTextApproved)
      ) {
        return {
          ...expert,
          status: "profile_submitted" as const,
        };
      }
      return expert;
    });

    const saved = await saveCmsData({
      ...body,
      experts: sanitizedExperts,
    });
    revalidatePath("/", "layout");
    revalidatePath("/[locale]", "layout");
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true, data: saved });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Invalid CMS payload" },
      { status: 400 }
    );
  }
}

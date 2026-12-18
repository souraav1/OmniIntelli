import { revalidateTag, unstable_cache } from "next/cache";
import { INITIAL_CMS_DATA } from "@/lib/cms/seed";
import type {
  CmsDatabase,
  ExpertProfile,
  PublicExpertProfile,
} from "@/lib/cms/types";
import { readJsonStore, writeJsonStore } from "@/lib/storage";

const CMS_KEY = "cms-store.json";

async function ensureCmsData(): Promise<CmsDatabase> {
  const existing = await readJsonStore<CmsDatabase>("cms", CMS_KEY);
  if (existing) {
    return existing;
  }
  try {
    await writeJsonStore("cms", CMS_KEY, INITIAL_CMS_DATA);
  } catch {
    // Ignore seed write errors in read-only build contexts
  }
  return INITIAL_CMS_DATA;
}

export const getCmsData = unstable_cache(
  async (): Promise<CmsDatabase> => ensureCmsData(),
  ["cms-content"],
  { tags: ["cms-content"] }
);

export async function getCmsDataUncached(): Promise<CmsDatabase> {
  return ensureCmsData();
}

export async function saveCmsData(nextData: CmsDatabase): Promise<CmsDatabase> {
  const updated: CmsDatabase = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await writeJsonStore("cms", CMS_KEY, updated);
  revalidateTag("cms-content", { expire: 0 });
  return updated;
}

export function isExpertEligibleForPublic(expert: ExpertProfile): boolean {
  return (
    expert.status === "approved_published" &&
    expert.agreementSigned === true &&
    expert.profileTextApproved === true
  );
}

export function toPublicExpert(expert: ExpertProfile): PublicExpertProfile {
  const {
    internalNotes: _notes,
    officialEmailCreated: _emailFlag,
    ...publicFields
  } = expert;
  void _notes;
  void _emailFlag;
  return publicFields;
}

export async function getPublishedExperts(): Promise<PublicExpertProfile[]> {
  const cms = await getCmsData();
  return cms.experts.filter(isExpertEligibleForPublic).map(toPublicExpert);
}

export async function getPublishedExpertBySlug(
  slug: string
): Promise<PublicExpertProfile | null> {
  const experts = await getPublishedExperts();
  return experts.find((e) => e.slug === slug) ?? null;
}

export function getActiveTagline(cms: CmsDatabase) {
  return (
    cms.site.taglines[cms.site.activeTaglineKey] || cms.site.taglines.people_ai
  );
}

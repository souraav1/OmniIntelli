import type { Config } from "@netlify/functions";
import {
  deleteBinaryStore,
  readJsonStore,
  writeJsonStore,
} from "../../src/lib/storage";

interface HrRetentionRecord {
  id: string;
  autoDeleteAt: string | null;
  attachments?: { storedFileName: string }[];
}

export default async function hrRetentionPurge(req: Request) {
  const payload = (await req.json().catch(() => ({}))) as {
    next_run?: string;
  };

  const existing = await readJsonStore<HrRetentionRecord[]>("hr", "hr-vault.json");
  if (!Array.isArray(existing) || existing.length === 0) {
    console.log("HR retention purge: no records found.", payload.next_run);
    return;
  }

  const nowMs = Date.now();
  const kept: HrRetentionRecord[] = [];
  let purgedCount = 0;

  for (const record of existing) {
    if (record.autoDeleteAt && Date.parse(record.autoDeleteAt) <= nowMs) {
      purgedCount += 1;
      for (const att of record.attachments ?? []) {
        await deleteBinaryStore("hr", `attachments/${att.storedFileName}`);
      }
    } else {
      kept.push(record);
    }
  }

  if (purgedCount > 0) {
    await writeJsonStore("hr", "hr-vault.json", kept);
  }

  console.log(
    `HR retention purge complete: deleted=${purgedCount}, remaining=${kept.length}, next_run=${payload.next_run}`
  );
}

export const config: Config = {
  schedule: "@daily",
};

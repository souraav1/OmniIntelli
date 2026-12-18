import fs from "node:fs/promises";
import path from "node:path";
import { getStore } from "@netlify/blobs";

export type LogicalStore = "cms" | "cms-media" | "crm" | "hr";

const BLOB_STORE_NAMES: Record<LogicalStore, string> = {
  cms: "omniintelli-cms",
  "cms-media": "omniintelli-cms-media",
  crm: "omniintelli-crm",
  hr: "omniintelli-hr",
};

const DATA_DIR = path.join(process.cwd(), "data");

interface ParsedBlobsContext {
  siteID?: string;
  token?: string;
  edgeURL?: string;
  uncachedEdgeURL?: string;
  apiURL?: string;
}

function getNetlifyContext(): ParsedBlobsContext | null {
  const g = globalThis as unknown as { netlifyBlobsContext?: unknown };
  const raw = g.netlifyBlobsContext ?? process.env.NETLIFY_BLOBS_CONTEXT;
  if (typeof raw === "string" && raw.length > 0) {
    try {
      const decoded = Buffer.from(raw, "base64").toString("utf8");
      const parsed = JSON.parse(decoded) as ParsedBlobsContext;
      if (parsed.siteID && parsed.token) {
        return parsed;
      }
    } catch {
      // Ignore malformed context
    }
  }

  if (process.env.NETLIFY_SITE_ID && process.env.NETLIFY_BLOBS_TOKEN) {
    return {
      siteID: process.env.NETLIFY_SITE_ID,
      token: process.env.NETLIFY_BLOBS_TOKEN,
    };
  }

  return null;
}

export function isUsingNetlifyBlobs(): boolean {
  return getNetlifyContext() !== null;
}

function getBlobStore(logical: LogicalStore) {
  const ctx = getNetlifyContext();
  const storeName = BLOB_STORE_NAMES[logical];
  // Use strong consistency whenever uncachedEdgeURL or direct API mode is active
  const canUseStrong = !ctx?.edgeURL || Boolean(ctx.uncachedEdgeURL);
  const consistency = canUseStrong ? "strong" : "eventual";

  if (process.env.NETLIFY_SITE_ID && process.env.NETLIFY_BLOBS_TOKEN && !process.env.NETLIFY_BLOBS_CONTEXT) {
    return getStore({
      name: storeName,
      consistency,
      region: "eu-central-1",
      siteID: process.env.NETLIFY_SITE_ID,
      token: process.env.NETLIFY_BLOBS_TOKEN,
    });
  }

  return getStore({
    name: storeName,
    consistency,
    region: "eu-central-1",
  });
}

function localFilePath(logical: LogicalStore, key: string): string {
  const cleanKey = key.replace(/^\/+/, "");
  if (logical === "cms") {
    return path.join(DATA_DIR, cleanKey);
  }
  if (logical === "cms-media") {
    return path.join(DATA_DIR, "cms-media", cleanKey);
  }
  if (logical === "crm") {
    if (cleanKey.startsWith("attachments/")) {
      return path.join(DATA_DIR, "uploads", "crm", cleanKey.slice("attachments/".length));
    }
    return path.join(DATA_DIR, cleanKey);
  }
  // isolated hr
  if (cleanKey.startsWith("attachments/")) {
    return path.join(DATA_DIR, "uploads", "hr", cleanKey.slice("attachments/".length));
  }
  return path.join(DATA_DIR, cleanKey);
}

export async function readJsonStore<T>(
  logical: LogicalStore,
  key: string
): Promise<T | null> {
  if (isUsingNetlifyBlobs()) {
    const store = getBlobStore(logical);
    const data = await store.get(key, { type: "json" });
    return (data as T | null) ?? null;
  }

  const filePath = localFilePath(logical, key);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJsonStore<T>(
  logical: LogicalStore,
  key: string,
  value: T
): Promise<void> {
  if (isUsingNetlifyBlobs()) {
    const store = getBlobStore(logical);
    await store.setJSON(key, value);
    return;
  }

  const filePath = localFilePath(logical, key);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, filePath);
}

export async function writeBinaryStore(
  logical: LogicalStore,
  key: string,
  bytes: Uint8Array,
  metadata?: Record<string, string>
): Promise<void> {
  if (isUsingNetlifyBlobs()) {
    const store = getBlobStore(logical);
    const arrayBuffer = bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.byteLength
    ) as ArrayBuffer;
    await store.set(key, arrayBuffer, metadata ? { metadata } : undefined);
    return;
  }

  const filePath = localFilePath(logical, key);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, Buffer.from(bytes));
}

export async function readBinaryStore(
  logical: LogicalStore,
  key: string
): Promise<Buffer | null> {
  if (isUsingNetlifyBlobs()) {
    const store = getBlobStore(logical);
    const ab = await store.get(key, { type: "arrayBuffer" });
    if (!ab) return null;
    return Buffer.from(ab);
  }

  const filePath = localFilePath(logical, key);
  try {
    return await fs.readFile(filePath);
  } catch {
    return null;
  }
}

export async function deleteBinaryStore(
  logical: LogicalStore,
  key: string
): Promise<void> {
  if (isUsingNetlifyBlobs()) {
    const store = getBlobStore(logical);
    await store.delete(key);
    return;
  }

  const filePath = localFilePath(logical, key);
  await fs.unlink(filePath).catch(() => undefined);
}

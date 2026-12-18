import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "oi_cms_session";

function getSigningSecret(): string {
  return (
    process.env.ADMIN_ACCESS_KEY ||
    process.env.NEXTAUTH_SECRET ||
    "omniintelli-local-dev-cms-key"
  );
}

export function isLocalPreviewAllowed(): boolean {
  return (
    process.env.NODE_ENV !== "production" && !process.env.ADMIN_ACCESS_KEY
  );
}

export function verifyAdminPasscode(candidate: string): boolean {
  const configured = process.env.ADMIN_ACCESS_KEY;
  if (!configured) {
    return isLocalPreviewAllowed();
  }
  const a = Buffer.from(candidate);
  const b = Buffer.from(configured);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const payload = `cms:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function isValidAdminToken(token?: string | null): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return isValidAdminToken(token);
}

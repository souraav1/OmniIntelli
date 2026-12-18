import crypto from "node:crypto";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isUsingNetlifyBlobs, writeBinaryStore } from "@/lib/storage";

const ALLOWED_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const entry = formData.get("file");
    if (!(entry instanceof File) || entry.size === 0) {
      return NextResponse.json(
        { ok: false, error: "No image file provided." },
        { status: 400 }
      );
    }

    const isServerless =
      process.env.NETLIFY === "true" || isUsingNetlifyBlobs();
    const maxBytes = isServerless ? 4.5 * 1024 * 1024 : 5 * 1024 * 1024;
    if (entry.size > maxBytes) {
      return NextResponse.json(
        {
          ok: false,
          error: `Image exceeds ${isServerless ? "4.5 MB" : "5 MB"} maximum size.`,
        },
        { status: 400 }
      );
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unsupported image format. Use PNG, JPG, WEBP, GIF, or SVG.",
        },
        { status: 400 }
      );
    }

    const slugBase =
      path
        .basename(entry.name, ext)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "asset";

    const storedName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${slugBase}${ext}`;
    const bytes = new Uint8Array(await entry.arrayBuffer());
    await writeBinaryStore("cms-media", storedName, bytes, {
      originalName: entry.name,
      mimeType: entry.type || "application/octet-stream",
    });

    return NextResponse.json({
      ok: true,
      url: `/api/cms/media/${storedName}`,
      filename: storedName,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Image upload failed.",
      },
      { status: 500 }
    );
  }
}

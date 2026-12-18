import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readBinaryStore } from "@/lib/storage";

export async function GET(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const vault = searchParams.get("vault");
  const file = searchParams.get("file") || "";
  const safeName = path.basename(file);

  if (!safeName || safeName !== file || safeName.includes("..")) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  if (vault !== "hr" && vault !== "crm") {
    return NextResponse.json({ error: "Invalid vault" }, { status: 400 });
  }

  const buf = await readBinaryStore(vault, `attachments/${safeName}`);
  if (!buf) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(buf), {
    status: 200,
    headers: {
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "Content-Type": "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

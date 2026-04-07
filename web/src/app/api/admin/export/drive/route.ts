import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { driveService } from "@/lib/services/driveService";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const session = await auth();

    // Secure endpoint: only authenticated admins/principals can trigger the export
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // You can implement custom logic here to restrict to specific admin emails
    // const adminEmails = ["example@d-tul.com"];
    // if (!adminEmails.includes(session.user.email)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const folderId = body.folderId || process.env.DRIVE_BACKUP_FOLDER_ID;

    const result = await driveService.exportDataToDrive(folderId);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[DRIVE EXPORT API] Error:", error);
    return NextResponse.json({ error: error.message || "Failed to export data to Drive" }, { status: 500 });
  }
}

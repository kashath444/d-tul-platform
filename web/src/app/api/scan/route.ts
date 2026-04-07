import { NextRequest, NextResponse } from "next/server";
import { processComplianceScan } from "@/lib/services/scannerService";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const body = await req.json();
    const { instrument, url, uid, data } = body;
    const responses = data?.responses || {};

    if (!instrument || !url) {
      return NextResponse.json(
        { error: "Missing required fields: instrument or url" },
        { status: 400 }
      );
    }

    const result = await processComplianceScan(
      instrument, 
      url, 
      responses, 
      uid || session?.user?.email || undefined, 
      session?.user?.id,
      data
    );

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Scan API Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "An unexpected error occurred during the scan." },
      { status: 500 }
    );
  }
}

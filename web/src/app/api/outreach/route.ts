import { NextResponse } from "next/server";
import { leadRepository } from "../../../lib/db/leadRepository";
import { outreachService } from "../../../lib/services/outreachService";

export async function GET() {
  try {
    const leads = await leadRepository.getAllLeads();
    
    const vectors = await Promise.all(
      leads.map(async (lead) => {
        return await outreachService.generateOutreachVector(lead.id);
      })
    );

    // Filter out leads with no scan activity
    const activeVectors = vectors.filter(v => v !== null);

    return NextResponse.json({
      status: "nominal",
      count: activeVectors.length,
      queue: activeVectors.sort((a, b) => b!.totalExposure - a!.totalExposure)
    });
  } catch (error) {
    console.error("Outreach API Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

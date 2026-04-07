import { NextResponse } from "next/server";
import { BatchTrackingSchema } from "../../../lib/analytics/schema";
import { interactionRepository } from "../../../lib/db/interactionRepository";
import { leadRepository } from "../../../lib/db/leadRepository";
import crypto from "node:crypto";

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    
    // Validate payload shape
    const result = BatchTrackingSchema.safeParse(raw);
    
    if (!result.success) {
      // Return 202 to avoid client retries on bad data
      return NextResponse.json({ status: "invalid schema" }, { status: 202 });
    }

    const events = result.data.events;

    // Persist all events for behavioral analysis
    await interactionRepository.saveEvents(events.map(e => ({
      id: crypto.randomUUID(),
      ...e
    })));

    // Handle Lead Identification
    for (const event of events) {
      if (event.ev === "fingerprint" && event.meta?.method === "identify" && event.meta?.uid) {
        const email = event.meta.uid as string;
        const org = event.meta.organization as string | undefined;
        await leadRepository.saveLead(email, org);
        console.log(`[LEAD PROMOTED] ${email} (${org || "No Org"})`);
      }
    }

    console.log(`[ANALYTICS POST] Persisted ${events.length} events from ${events[0].sid}`);
    
    return NextResponse.json({ status: "acknowledged" }, { status: 202 });
  } catch (error) {
    console.error("Collect Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}


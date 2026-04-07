import { leadRepository } from '../db/leadRepository';
import { interactionRepository } from '../db/interactionRepository';
import { repository as scanRepository } from '../db/repository';

export interface OutreachVector {
  leadId: string;
  organization?: string;
  totalExposure: number;
  criticalMandates: string[];
  interactionEntropy: "high" | "medium" | "low";
  generatedMandate: string;
}

export const outreachService = {
  async generateOutreachVector(leadId: string): Promise<OutreachVector | null> {
    const lead = await leadRepository.getLead(leadId);
    if (!lead) return null;

    const scans = await scanRepository.getScanResultsByLead(leadId);
    if (scans.length === 0) return null;

    const interactions = await interactionRepository.getEventsByUser(leadId);


    // 1. Calculate Aggregated Exposure
    const totalExposure = scans.reduce((sum, s) => sum + s.exposure, 0);
    const criticalMandates = Array.from(new Set(scans.filter(s => s.exposure > 0).map(s => s.instrument)));

    // 2. Analyze Interaction Entropy (Behavioral Signals)
    const rageClicks = interactions.filter(i => i.ev === "click" && i.meta?.type === "rage").length;
    const scrollDepth = Math.max(...interactions.filter(i => i.ev === "scroll").map(i => (i.meta?.depth as number) || 0), 0);
    
    let interactionEntropy: "high" | "medium" | "low" = "low";
    if (rageClicks > 0 || scrollDepth > 90) interactionEntropy = "high";
    else if (scrollDepth > 50) interactionEntropy = "medium";

    // 3. Generate Clinical Mandate Text
    const mandateHead = `STATUTORY EXPOSURE DETECTED: ${lead.organization || "ORGANIZATION"} - ${new Date().toISOString().split('T')[0]}`;
    const mandateBody = `Diagnostic scanning of protocol ${criticalMandates.join(', ')} indicates a cumulative statutory exposure of $${totalExposure.toLocaleString()}. Interaction entropy is ${interactionEntropy.toUpperCase()} based on behavioral friction metrics.`;
    const mandateFooter = `Deterministic alignment required. Reference: D-TUL Clinical Audit v5.`;

    const generatedMandate = `${mandateHead}\n\n${mandateBody}\n\n${mandateFooter}`;

    return {
      leadId,
      organization: lead.organization,
      totalExposure,
      criticalMandates,
      interactionEntropy,
      generatedMandate
    };
  }
};

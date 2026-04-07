import { repository } from '../db/repository';
import { FLAGS } from '../flags';
import { SCORING_RULES } from '../scoring/rules';

/**
 * Service Layer for Scanning Logic
 * Pure business logic. Completely decoupled from fetch() or Response APIs.
 */

export async function processComplianceScan(
  instrument: string, 
  url: string, 
  responses: Record<string, boolean> = {}, 
  uid?: string, // Lead Email Identification
  userId?: string, // Auth.js UUID
  extraData: Record<string, unknown> = {}
) {

  if (!FLAGS.ENABLE_SCAN_SUBMISSION) {
    throw new Error("Scan submissions are currently disabled for maintenance.");
  }

  // 1. Calculate Deterministic Score (Statutory Exposure)
  const rules = SCORING_RULES[instrument];
  let totalExposure = 0;
  let riskScore = 100;

  if (rules) {
    rules.gates.forEach(gate => {
      // If the gate is NOT met (response is false), add the penalty
      if (responses[gate.id] === false) {
        totalExposure += gate.penalty;
        riskScore -= (gate.weight * 100 * (gate.penalty / 1000)); // Dynamic weighting
      }
    });

    // Ensure score doesn't go below 0
    riskScore = Math.max(0, Math.round(riskScore));
  }

  // 2. Persist to DB purely via Repository — Hybrid JSONB
  const record = await repository.saveScanResult({
    url,
    score: riskScore,
    exposure: totalExposure,
    instrument,
    uid,
    userId,
    data: {
      responses,
      ...extraData,
      calculated_at: new Date().toISOString()
    }
  });





  return {
    ...record,
    totalExposure // Ensure this is returned for the UI as requested ("just final")
  };
}

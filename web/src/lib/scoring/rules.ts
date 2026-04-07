/**
 * D-TUL Deterministic Scoring Rules
 * Maps instrument logic gates to statutory penalties.
 */

export interface ScoringRule {
  id: string;
  weight: number; // 0.0 to 1.0
  penalty: number; // $ value or 0 if non-monetary
  label: string;
}

export interface InstrumentRules {
  basePenalty: number;
  gates: ScoringRule[];
}

export const SCORING_RULES: Record<string, InstrumentRules> = {
  "cancel-score": {
    basePenalty: 51744,
    gates: [
      { id: "q1_click_to_cancel", weight: 0.25, penalty: 51744, label: "Same-Ease Violation" },
      { id: "q2_consent", weight: 0.20, penalty: 51744, label: "Informed Consent Failure" },
      { id: "q3_retention", weight: 0.20, penalty: 51744, label: "Forced Retention Loop" },
      { id: "q4_disclosure_timing", weight: 0.15, penalty: 51744, label: "Conspicuousness Failure" },
      { id: "q5_annual_reminder", weight: 0.20, penalty: 51744, label: "Reminder Protocol Omission" }
    ]
  },
  "review-guard": {
    basePenalty: 1000000,
    gates: [
      { id: "q1_suppression", weight: 0.3, penalty: 1000000, label: "Negative Review Suppression" },
      { id: "q2_incentives", weight: 0.2, penalty: 500000, label: "Misleading Incentives" },
      { id: "q3_verification", weight: 0.2, penalty: 500000, label: "Authenticity Failure" },
      { id: "q4_aggregation", weight: 0.1, penalty: 250000, label: "Aggregation Deception" },
      { id: "q5_third_party", weight: 0.2, penalty: 250000, label: "Selection Bias" }
    ]
  },
  "greenclaim": {
    basePenalty: 250000,
    gates: [
      { id: "q1_generic", weight: 0.25, penalty: 250000, label: "Generic Claim Violation" },
      { id: "q2_future_goals", weight: 0.2, penalty: 200000, label: "Unverifiable Future Claims" },
      { id: "q3_offsetting", weight: 0.25, penalty: 250000, label: "Banned Offsetting Claims" },
      { id: "q4_lifecycle", weight: 0.15, penalty: 150000, label: "Lifecycle Ambiguity" },
      { id: "q5_certification", weight: 0.15, penalty: 150000, label: "Certification Deception" }
    ]
  },
  "subtrap": {
    basePenalty: 50000,
    gates: [
      { id: "q1_renewal", weight: 0.2, penalty: 50000, label: "Renewal Notice Omission" },
      { id: "q2_cooling_off", weight: 0.25, penalty: 50000, label: "Cooling-off Period Failure" },
      { id: "q3_renewal_cooling_off", weight: 0.25, penalty: 50000, label: "Renewal Cooling-off Failure" },
      { id: "q4_pre_contract", weight: 0.15, penalty: 25000, label: "Transparency Omission" },
      { id: "q5_acknowledgement", weight: 0.15, penalty: 25000, label: "Acknowledgement Delay" }
    ]
  },
  "director-check": {
    basePenalty: 15000,
    gates: [
      { id: "q1_idv", weight: 0.3, penalty: 15000, label: "Identity Verification Failure" },
      { id: "q2_psc", weight: 0.2, penalty: 15000, label: "PSC Verification Omission" },
      { id: "q3_method", weight: 0.2, penalty: 15000, label: "Invalid Verification Method" },
      { id: "q4_acsp", weight: 0.1, penalty: 10000, label: "Unauthorized Provider Risk" },
      { id: "q5_incorporation", weight: 0.2, penalty: 15000, label: "Incorporation Block Risk" }
    ]
  }
};

"use client";

import React, { useState, useEffect } from "react";
import { Tool } from "@/data/types";
import { LiquidButton } from "@/components/LiquidButton";
import { analytics } from "@/lib/analytics/tracker";
import { ShieldCheck, ShieldAlert, ArrowRight, RefreshCcw, FileText, ExternalLink } from "lucide-react";
import { repository, ScanResultRow } from "@/lib/db/repository";

type Question = {
  id: string;
  text: string;
  options: { label: string; risk: "high" | "medium" | "low"; citationInfo: string }[];
};

const INSTRUMENT_LOGIC: Record<string, Question[]> = {
  "cancel-score": [
    {
      id: "q1_click_to_cancel",
      text: "Can a user cancel their subscription in the same number of steps it took to sign up?",
      options: [
        { label: "Yes, exactly the same or fewer steps.", risk: "low", citationInfo: "" },
        { label: "No, they must navigate through retention offers.", risk: "high", citationInfo: "16 CFR Part 425: Cancellation mechanisms must be as simple as the signup mechanism (Click-to-Cancel provision)." },
        { label: "They must call us to cancel.", risk: "high", citationInfo: "16 CFR Part 425: If signed up online, they must be able to cancel online." },
      ]
    },
    {
      id: "q2_consent",
      text: "How is express informed consent gathered for auto-renewal?",
      options: [
        { label: "Explicit separate checkbox, unticked by default.", risk: "low", citationInfo: "" },
        { label: "Pre-ticked checkbox.", risk: "high", citationInfo: "16 CFR Part 425: Express informed consent cannot be assumed via pre-ticked boxes or inferred actions." },
        { label: "Hidden in the overarching Terms & Conditions.", risk: "high", citationInfo: "16 CFR Part 425: Material terms must be clearly and conspicuously disclosed separately." },
      ]
    },
    {
      id: "q3_retention",
      text: "Do you present 'save' offers when a user attempts to cancel?",
      options: [
        { label: "No, cancellation is immediate.", risk: "low", citationInfo: "" },
        { label: "Yes, but we ask for explicit consent before showing offers.", risk: "low", citationInfo: "" },
        { label: "Yes, we automatically show them offers before they can cancel.", risk: "high", citationInfo: "16 CFR Part 425: You must obtain unambiguous affirmative consent to present retention offers before presenting them." },
      ]
    },
    {
      id: "q4_disclosure_timing",
      text: "When are the material terms of the offer disclosed?",
      options: [
        { label: "Immediately adjacent to the consent button.", risk: "low", citationInfo: "" },
        { label: "Via a hyperlink attached to a tooltip.", risk: "medium", citationInfo: "16 CFR Part 425: Disclosures must be 'clear and conspicuous' which requires close physical proximity to the consent mechanism." },
        { label: "At the bottom of the checkout page, detached from the button.", risk: "high", citationInfo: "16 CFR Part 425: Material terms cannot be decoupled from the consent action trigger." },
      ]
    },
    {
      id: "q5_annual_reminder",
      text: "Do you send annual reminders for physical goods subscriptions?",
      options: [
        { label: "Yes, through the same medium they signed up on.", risk: "low", citationInfo: "" },
        { label: "No, only for digital services.", risk: "high", citationInfo: "16 CFR Part 425: Requires annual reminders for all negative option features involving anything other than physical goods." },
        { label: "No, we don't send annual reminders.", risk: "high", citationInfo: "16 CFR Part 425: Annual reminders are explicitly mandated." },
      ]
    }
  ],
  "review-guard": [
    {
      id: "q1_suppression",
      text: "Do you automatically suppress or hide reviews below a certain star rating?",
      options: [
        { label: "No, all verified reviews are published irrespective of rating.", risk: "low", citationInfo: "" },
        { label: "Yes, 1-star and 2-star reviews require manual approval.", risk: "high", citationInfo: "DMCCA c.13, Sch 20: Omitting or suppressing negative reviews is an outright banned practice." },
      ]
    },
    {
      id: "q2_incentives",
      text: "Do you offer incentives for leaving reviews?",
      options: [
        { label: "No, we do not incentivize reviews at all.", risk: "low", citationInfo: "" },
        { label: "Yes, but applied universally regardless of rating.", risk: "medium", citationInfo: "DMCCA c.13: Incentivized reviews must be clearly labelled as such so consumers are not misled." },
        { label: "Yes, but we require a positive rating to release the incentive.", risk: "high", citationInfo: "DMCCA c.13, Sch 20: Incentivizing only positive reviews breaches authenticity requirements." },
      ]
    },
    {
      id: "q3_verification",
      text: "How do you verify that a reviewer actually used the product?",
      options: [
        { label: "Accounts must have a verified purchase linked to the review.", risk: "low", citationInfo: "" },
        { label: "Anyone can leave a review without making an account.", risk: "high", citationInfo: "DMCCA c.13, Sch 20: Failing to take reasonable steps to ensure reviews are genuine is an actionable offense." },
      ]
    },
    {
      id: "q4_aggregation",
      text: "Do you aggregate reviews from multiple different products into one score?",
      options: [
        { label: "No, every product has its own distinct score.", risk: "low", citationInfo: "" },
        { label: "Yes, if they are similar products.", risk: "medium", citationInfo: "CMA Guidance: Co-mingling reviews from different products can mislead consumers about a specific item's efficacy." },
      ]
    },
    {
      id: "q5_third_party",
      text: "Who manages your review publishing?",
      options: [
        { label: "A specialized third-party verification platform.", risk: "low", citationInfo: "" },
        { label: "We host them internally, but follow strict open-publishing rules.", risk: "low", citationInfo: "" },
        { label: "We host them internally, and marketing curates the best ones for the homepage.", risk: "high", citationInfo: "DMCCA c.13, Sch 20: Curating only the 'best' reviews without disclosing the selection methodology is misleading." },
      ]
    }
  ],
  "greenclaim": [
    {
      id: "q1_generic",
      text: "Do you use terms like 'Eco-friendly', 'Green', or 'Sustainable' in your marketing?",
      options: [
        { label: "Yes, without specific proof on the same page.", risk: "high", citationInfo: "Directive (EU) 2024/825: Generic environmental claims without recognized excellent environmental performance are prohibited." },
        { label: "Only when backed by an officially recognized EU ecolabel.", risk: "low", citationInfo: "" },
        { label: "No, we use specific metrics (e.g. '30% recylced plastics').", risk: "low", citationInfo: "" }
      ]
    },
    {
      id: "q2_future_goals",
      text: "Do you make claims about future environmental performance (e.g. 'Net-Zero by 2030')?",
      options: [
        { label: "Yes, supported by a verifiable, detailed implementation plan.", risk: "low", citationInfo: "" },
        { label: "Yes, as a general corporate goal, without a public roadmap.", risk: "high", citationInfo: "Directive (EU) 2024/825: Future claims must involve clear commitments, targets, and independent verification." },
        { label: "No.", risk: "low", citationInfo: "" }
      ]
    },
    {
      id: "q3_offsetting",
      text: "Do you claim a product has a neutral or positive environmental impact based on greenhouse gas offsetting?",
      options: [
        { label: "No.", risk: "low", citationInfo: "" },
        { label: "Yes, via purchased carbon credits.", risk: "high", citationInfo: "Directive (EU) 2024/825: Claims based on offsetting greenhouse gas emissions are strictly banned." },
      ]
    },
    {
      id: "q4_lifecycle",
      text: "When making an environmental claim, does it apply to the entire product lifecycle?",
      options: [
        { label: "Yes, we account for production, transport, and disposal.", risk: "low", citationInfo: "" },
        { label: "No, it only applies to the packaging.", risk: "medium", citationInfo: "Directive (EU) 2024/825: If the claim only applies to packaging, it must be stated clearly without implying the entire product is 'green'." },
      ]
    },
    {
      id: "q5_certification",
      text: "Are your sustainability labels self-certified?",
      options: [
        { label: "No, we use recognized public certification schemes.", risk: "low", citationInfo: "" },
        { label: "Yes, we created our own internal 'Green Seal'.", risk: "high", citationInfo: "Directive (EU) 2024/825: Displaying a sustainability label that is not based on a certification scheme or established by public authorities is prohibited." },
      ]
    }
  ],
  "subtrap": [
    {
      id: "q1_renewal",
      text: "When does the user receive a renewal reminder notice?",
      options: [
        { label: "At least 14 days before billing.", risk: "low", citationInfo: "" },
        { label: "We do not send renewal reminders.", risk: "high", citationInfo: "DMCCA c.13, Pt 4 Ch 2: Traders must provide written reminder notices before renewal." },
      ]
    },
    {
      id: "q2_cooling_off",
      text: "Do you provide a cooling-off period after a user subscribes?",
      options: [
        { label: "Yes, a 14-day statutory right to cancel and refund.", risk: "low", citationInfo: "" },
        { label: "No, all sales are final upon click.", risk: "high", citationInfo: "DMCCA c.13, Pt 4 Ch 2: Consumers have a clear initial cooling-off period of 14 days." },
      ]
    },
    {
      id: "q3_renewal_cooling_off",
      text: "Do you offer a secondary cooling-off period after an auto-renewal?",
      options: [
        { label: "Yes, 14 days after the renewal hits.", risk: "low", citationInfo: "" },
        { label: "No.", risk: "high", citationInfo: "DMCCA c.13, Pt 4 Ch 2: Secondary cooling-off periods apply following relevant renewals." },
      ]
    },
    {
      id: "q4_pre_contract",
      text: "Are all costs, minimum durations, and cancellation terms displayed before the final payment button?",
      options: [
        { label: "Yes, clearly grouped together above the button.", risk: "low", citationInfo: "" },
        { label: "The price is visible, but duration is in the footer.", risk: "medium", citationInfo: "DMCCA c.13, Pt 4 Ch 2: Key Pre-contract information must be brought prominently to the consumer's attention." },
      ]
    },
    {
      id: "q5_acknowledgement",
      text: "Do you send an immediate written acknowledgement after sign-up?",
      options: [
        { label: "Yes, an email confirming the terms.", risk: "low", citationInfo: "" },
        { label: "No, just a receipt of payment.", risk: "high", citationInfo: "DMCCA c.13, Pt 4 Ch 2: Written acknowledgement of the subscription contract and its terms must be provided without undue delay." },
      ]
    }
  ],
  "director-check": [
    {
      id: "q1_idv",
      text: "Have all current company directors verified their identity with Companies House?",
      options: [
        { label: "Yes, all verified.", risk: "low", citationInfo: "" },
        { label: "Some have, some haven't.", risk: "medium", citationInfo: "ECCTA 2023: Unverified directors may face civil penalties and incorporation blocks." },
        { label: "No, or we are unsure.", risk: "high", citationInfo: "ECCTA 2023: Identity verification is mandatory; failure carries criminal liability." },
      ]
    },
    {
      id: "q2_psc",
      text: "Have all Persons with Significant Control (PSCs) undergone identity verification?",
      options: [
        { label: "Yes.", risk: "low", citationInfo: "" },
        { label: "No, we thought it only applied to Directors.", risk: "high", citationInfo: "ECCTA 2023: IDV applies to all new and existing Directors AND Persons with Significant Control." },
      ]
    },
    {
      id: "q3_method",
      text: "What verification mechanism was utilized?",
      options: [
        { label: "Directly via the Companies House IDV system or an ACSP.", risk: "low", citationInfo: "" },
        { label: "An internal HR background check.", risk: "high", citationInfo: "ECCTA 2023: Verification must be conducted through Companies House directly or an Authorized Corporate Service Provider (ACSP)." },
      ]
    },
    {
      id: "q4_acsp",
      text: "If using an external agency, are they an Authorized Corporate Service Provider?",
      options: [
        { label: "Yes.", risk: "low", citationInfo: "" },
        { label: "I don't know.", risk: "medium", citationInfo: "Guidance: Using unverified third parties does not fulfill statutory IDV obligations." },
      ]
    },
    {
      id: "q5_incorporation",
      text: "Are you planning to incorporate new entities soon?",
      options: [
        { label: "No.", risk: "low", citationInfo: "" },
        { label: "Yes, but our prospective directors aren't verified yet.", risk: "high", citationInfo: "ECCTA 2023: New incorporations will be rejected if the directors have not already completed ID verification." },
      ]
    }
  ]
};

export function InstrumentEngine({ tool }: { tool: Tool }) {
  const logic = INSTRUMENT_LOGIC[tool.slug] || [];
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);
  const [totalExposure, setTotalExposure] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [errorState, setErrorState] = useState<Error | null>(null);
  const [citationDetails, setCitationDetails] = useState<string[]>([]);

  if (errorState) throw errorState;

  useEffect(() => {
    analytics.track("instrument", { action: "start", tool: tool.slug });
    setStartTime(Date.now());
  }, [tool.slug]);

  const handleSelect = (optionIndex: number) => {
    const q = logic[currentStep];
    setAnswers(prev => ({ ...prev, [q.id]: optionIndex }));
    
    analytics.track("instrument", { 
      action: "select", 
      tool: tool.slug, 
      questionId: q.id, 
      risk: q.options[optionIndex].risk,
      hesitation_ms: Date.now() - startTime
    }, q.id);
  };

  const handleNext = async () => {
    if (currentStep < logic.length - 1) {
      setCurrentStep(prev => prev + 1);
      setStartTime(Date.now());
    } else {
      try {
        // Collect citation details for flagged items
        const flaggedCitations: string[] = [];
        const gateResponses: Record<string, boolean> = {};
        
        Object.entries(answers).forEach(([qId, index]) => {
          const q = logic.find(x => x.id === qId);
          if (q) {
            const isCompliant = q.options[index].risk === "low";
            gateResponses[qId] = isCompliant;
            if (!isCompliant && q.options[index].citationInfo) {
              flaggedCitations.push(q.options[index].citationInfo);
            }
          }
        });

        setCitationDetails(flaggedCitations);

        const scanData: Omit<ScanResultRow, "id" | "timestamp"> = {
          url: window.location.pathname,
          score: Object.values(gateResponses).filter(v => v).length,
          exposure: 0,
          instrument: tool.slug,
          data: {
             responses: gateResponses,
             raw_answers: answers
          }
        };

        const response = await fetch("/api/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...scanData,
            instrumentSlug: tool.slug,
          })
        });

        if (!response.ok) throw new Error("Assessment submission failed.");
        const data = await response.json();
        
        setTotalExposure(data.totalExposure);
        setCompleted(true);

        analytics.track("instrument", { 
          action: "complete", 
          tool: tool.slug, 
          status: data.totalExposure > 0 ? "exposure_detected" : "compliant",
          exposure: data.totalExposure
        });
      } catch (err: unknown) {
        console.error("Assessment error:", err);
        setErrorState(err instanceof Error ? err : new Error(String(err)));
      }
    }
  };


  if (logic.length === 0) return <div className="text-center text-text-muted">Assessment module under review.</div>;

  // --- Results Screen ---
  if (completed) {
    const isCompliant = totalExposure === 0;
    const totalQuestions = logic.length;
    const compliantCount = Object.entries(answers).filter(([qId, index]) => {
      const q = logic.find(x => x.id === qId);
      return q && q.options[index].risk === "low";
    }).length;

    return (
      <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
        {/* Result Header */}
        <div className="flex flex-col items-center text-center p-8 border-b border-border-subtle">
          {isCompliant ? <ShieldCheck className="w-16 h-16 text-status-safe mb-6" /> : <ShieldAlert className="w-16 h-16 text-status-danger mb-6" />}
          <h2 className="text-3xl font-display font-semibold text-white uppercase tracking-widest">
            {isCompliant ? "Assessment Complete" : "Exposure Identified"}
          </h2>
          <p className="text-text-secondary mt-4 max-w-lg">
            {isCompliant 
              ? `Your responses indicate alignment with ${tool.badge} requirements across all ${totalQuestions} assessment criteria.`
              : `Your responses indicate potential non-compliance with ${tool.badge} in ${totalQuestions - compliantCount} of ${totalQuestions} areas assessed.`
            }
          </p>
          {!isCompliant && (
            <div className="mt-6 p-6 bg-status-danger/10 border border-status-danger/20">
              <span className="text-[10px] font-mono text-status-danger uppercase tracking-[0.2em] block mb-2">Maximum Statutory Penalty</span>
              <span className="text-5xl font-mono text-white">${totalExposure?.toLocaleString()}</span>
              <p className="text-xs text-text-muted mt-2">Based on published enforcement guidelines for {tool.badge}.</p>
            </div>
          )}
        </div>

        {/* Flagged Citations */}
        {citationDetails.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono text-text-muted uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-crimson" />
              Regulatory Citations Referenced
            </h3>
            {citationDetails.map((cite, i) => (
              <div key={i} className="p-4 bg-surface-base border-l-2 border-status-warning text-sm text-text-secondary">
                {cite}
              </div>
            ))}
          </div>
        )}

        {/* Disclaimer */}
        <div className="p-4 bg-surface-base border border-border-subtle text-xs text-text-muted">
          <p><strong className="text-text-secondary">Important:</strong> This assessment is based on your self-reported responses and does not constitute legal advice. Penalty figures reflect published statutory maximums. Consult qualified legal counsel before making compliance decisions.</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8 border-t border-border-subtle">
          <button onClick={() => { setCompleted(false); setCurrentStep(0); setAnswers({}); setCitationDetails([]); }} className="flex items-center justify-center gap-2 text-xs text-text-muted hover:text-white uppercase tracking-widest transition-colors px-6 py-3 border border-border-default hover:border-white/20">
            <RefreshCcw className="w-3 h-3" /> Retake Assessment
          </button>
          {tool.citations[0]?.url && (
            <a href={tool.citations[0].url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-xs text-brand-crimson hover:text-white uppercase tracking-widest transition-colors px-6 py-3 border border-brand-crimson/20 hover:border-brand-crimson/50">
              <ExternalLink className="w-3 h-3" /> View Source Regulation
            </a>
          )}
        </div>
      </div>
    );
  }

  // --- Question Flow ---
  const q = logic[currentStep];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-10">
        <span className="text-[10px] font-mono text-text-muted uppercase tracking-[0.2em]">Question {currentStep + 1} of {logic.length}</span>
        <div className="flex gap-1">
          {logic.map((_, i) => <div key={i} className={`h-1 w-6 ${i <= currentStep ? 'bg-brand-crimson' : 'bg-surface-base'}`} />)}
        </div>
      </div>
      <h2 className="text-2xl text-white font-display font-medium mb-10 leading-tight">{q.text}</h2>
      <div className="space-y-4 mb-12">
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => handleSelect(i)} className={`w-full text-left p-5 border transition-all duration-300 cursor-pointer ${answers[q.id] === i ? "bg-brand-crimson/10 border-brand-crimson text-white" : "bg-surface-base border-border-default text-text-secondary hover:border-brand-crimson/40"}`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-light">{opt.label}</span>
              {answers[q.id] === i && <div className="w-2 h-2 bg-brand-crimson rounded-full" />}
            </div>
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center pt-8 border-t border-border-subtle">
        <span className="text-[10px] font-mono text-text-dim uppercase tracking-[0.2em]">Citing: {tool.badge}</span>
        <LiquidButton variant="primary" onClick={handleNext} disabled={answers[q.id] === undefined} className="disabled:opacity-30">
          <span className="flex items-center gap-3">
            {currentStep === logic.length - 1 ? "Complete Assessment" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </span>
        </LiquidButton>
      </div>
    </div>
  );
}

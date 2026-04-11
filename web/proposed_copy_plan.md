# Phase 2 Copy Overhaul: Proposed Content
This plan outlines the exact copy replacements for the D-TUL front-end to elevate the tone strictly to professional business problem-solving and software-engineering trust, eliminating all "hacker/legal-theatre" elements. 

## User Review Required
> [!IMPORTANT]
> Please review the "Proposed New Copy" blocks below. If you approve of the wording, I will proceed to sync these changes directly into the React codebase (`app/page.tsx`, `app/privacy/page.tsx`, etc.). If you want any tone adjustments, please let me know. Note that the visual formatting and interactions will remain identical.

---

## 1. Homepage (`app/page.tsx`)

### Hero Section

**Current Copy:**
> "LAW IS REASON, FREE FROM PASSION."
> ARISTOTLE — INTEGRATING CERTAINTY INTO BUSINESS OPERATIONS.
> Stop sacrificing velocity for compliance. We map regulatory complexity into deterministic protocols, accelerating core operations while eliminating structural legal risk.

**Proposed New Copy:**
> "LAW IS REASON, FREE FROM PASSION."
> CERTAINTY AT SCALE.
> Stop sacrificing business velocity for compliance. We map regulatory complexity into streamlined, deterministic workflows, accelerating your core operations while mitigating structural risks.

### Value Props Section

**Current Copy:**
> The Architecture of Certainty.
> D-TUL is a compliance intelligence platform. We provide the diagnostic instruments to identify risk and the technical playbooks to resolve it.

**Proposed New Copy:**
> The Architecture of Certainty.
> D-TUL is an engineering-first compliance platform. We provide the diagnostic tools to identify exposure and the standard operating procedures to resolve it securely.

**Card 1: Assessments**
> **Current:** Phase 01: Diagnostic. Map your current business practices directly against published regulatory mandates. Each assessment references specific legislation and quantifies your exposure.
> **Proposed:** Phase 01: Diagnostic. Identify risk across your operational footprint instantly. Our diagnostic engine evaluates your workflows against current mandates, delivering actionable exposure reports.

**Card 2: Resources**
> **Current:** Phase 02: Implementation. Premium Resources. Acquire the exact technical specifications, code snippets, and legal templates required to resolve identified vulnerabilities. Professional-grade implementation assets.
> **Proposed:** Phase 02: Resolution. Standardized Frameworks. Deploy operational fixes. From technical configurations to policy frameworks, access professional-grade assets designed to securely resolve identified vulnerabilities.

**Waitlist (Agents) Section**
> **Current:** Phase 03: Autonomous. Automated Compliance Agents. Beyond static assessments. We are building autonomous monitors that sit inside your stack and flag regulatory drift in real-time. Join the waitlist for priority access.
> **Proposed:** Phase 03: Automation. Autonomous Compliance Agents. Beyond static monitoring. We are engineering intelligent agents designed to securely integrate with your infrastructure to detect regulatory drift in real-time. Join the waitlist for priority access.

### Bottom 3-Column Features

**1. Deterministic Logic -> Deterministic Workflows**
> **Current:** Every question maps directly to a statutory citation. No assumptions, no estimates — each assessment output references the specific regulation that creates the liability.
> **Proposed:** Every assessment maps to specific statutory requirements. No estimates, no black-box AI algorithms—just clear, logic-based regulatory mapping.

**2. Verified Citations -> Verifiable Citations**
> **Current:** Every risk flag traces back to a published law. We reference official government sources — ecfr.gov, legislation.gov.uk, eur-lex.europa.eu — so you can verify independently.
> **Proposed:** Every identified risk traces back directly to published legislation, allowing your engineering and operational teams to verify exposure independently.

**3. Clinical Precision -> Operational Precision**
> **Current:** Every generated risk exposure correlates to a specific legal penalty cap, giving you exact structural awareness.
> **Proposed:** Streamlined diagnostic outputs provide exact structural awareness, allowing you to prioritize workflows and deploy remedies efficiently.

---

## 2. Privacy Page (`app/privacy/page.tsx`)

*Note: The general layout and "Manifesto" style scroll will be preserved, but the aggressive language will be heavily professionalized.*

### Header

**Current Copy:**
> Privacy Manifesto.
> Architecture over promise. Logic over possession. Deterministic isolated certainty.

**Proposed New Copy:**
> Data Architecture & Privacy.
> Enterprise-grade data stewardship. Engineered by default. Verifiable by design.

### Section 01: Philosophical Purity -> Enterprise Data Stewardship
> **Current:** "Law is Reason, free from Passion." — At D-TUL, we hold that privacy is not an emotional right but an engineered inevitability...
> **Proposed:** At D-TUL, we hold that data privacy is an engineered reality, not a marketing promise. We believe true operational trust comes from verifiable data isolation, ensuring you retain sovereign custody over your business intelligence.

### Section 02: Architectural Sovereignty -> Data Minimization Protocol
> **Current:** The Zero-Server Mandate. "If a server receives your diagnostic profile, it has already been surrendered to discovery."
> **Proposed:** The Minimization Mandate. "Maximum insight. Minimal ingestion."
> The platform operates on a strict data minimization principle. We do not ingest the raw operational data required to answer your assessments; our diagnostic engine is designed to operate seamlessly without it.

### Section 03: Deterministic Privacy -> Privacy by Default
> **Current:** D-TUL replaces "Best-Effort Policies" with Deterministic Constraints. We CANNOT look at your data. 
> **Proposed:** We replace best-effort policies with architectural constraints. By minimizing the required data exchange natively within our application design, we achieve a baseline of security that removes centralized structural risk.

### Section 04: PII Isolation Protocol -> Identity Segregation
> **Current:** D-TUL operates as a Blind Instrument ... Zero User Registration. No Organization ID. No Identity Mapping.
> **Proposed:** D-TUL purposefully segregates identity from analysis. Our architecture ensures that diagnostic insights are never forcefully coupled with Personally Identifiable Information (PII) or internal corporate structure mappings.

### Remaining Sections (05-10) Theme
We will replace aggressive terms like "Zero-Leakage Ecosystem," "The Discovery Shield," and "Zero-Persistence" with standard architectural terms: "Compliance Mapping," "Third-Party Integrations," "Audit Protocol," and "Data Retention Constraints," focusing strictly on how the D-TUL software minimizes risk for the client.

## Open Questions

1. **Journals**: Are we deleting the `/journal` link from the header/footer completely, redirecting it to `/insights`, or just leaving the link but changing the copy on the journal landing page?
2. **Resources Pricing**: Since low-cost playbooks ($49) reduce credibility, I recommend changing the text to imply higher-end "Enterprise Tier" toolkits or removing the price tags altogether for a "Contact Sales" flow. What is your preference for the wording on the `/resources` page?

## Verification Plan

### Automated Tests
- N/A

### Manual Verification
- We will deploy the React changes to the development server and verify the typography, spacing, and animations still work seamlessly with the new lengths of text.

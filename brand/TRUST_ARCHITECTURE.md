# D-TUL — Trust Architecture

> Last updated: 2026-04-05
> Status: FINAL — Ready for implementation

---

## 1. The Core Problem

D-Tul sells law-adjacent compliance intelligence. Users will immediately ask:
- "Who are you? Why are you qualified?"
- "What if the AI output is wrong and I get fined?"
- "If I enter my company data, who sees it?"
- "Can I rely on this for business decisions?"

---

## 2. The 7-Layer Trust System

### Layer 1: Methodology Page (`/methodology`)

A dedicated transparency page. Structure:

**§01 How Our Instruments Work**
- Step-by-step assessment flowchart (visual diagram)
- "All scoring logic runs in your browser. Zero data transmitted."
- Link to scoring logic documentation

**§02 Our Sources**
- Every regulation we reference → direct link to official legislative text
- Table format with regulation name, jurisdiction, citation, official URL

**§03 What We Are (And What We're Not)**
- "We are a compliance screening system."
- "We are NOT a law firm. We do NOT provide legal advice."
- "Our instruments identify potential exposure areas."
- "Always consult qualified legal counsel for binding decisions."

**§04 Our Update Protocol**
- "Legislative changes are tracked and reflected within 48 hours."
- Last updated: [actual timestamp]

---

### Layer 2: Direct Legislative Citations

Every violation flag in instrument output links to the specific legislative text:

```
"⚠ HIGH RISK: Your cancellation flow requires more steps than signup."
  └─ Source: FTC 16 CFR Part 425, §425.4(a)(1) — Negative Option Rule
     └─ [View regulation text →](https://ecfr.gov/...)
```

---

### Layer 3: Confidence Scoring

Each instrument result shows:

| Element | Purpose |
|---|---|
| Risk Score (e.g., 72/100) | The headline number |
| Confidence Level (High/Medium/Low) | Based on question completion |
| Citation Count | "Based on 3 regulatory provisions" |
| Assessment Basis | "Evaluates responses against 16 CFR Part 425, §425.2(a), §425.4(a)(1), §425.7(c)" |

Key message: "This isn't AI guessing. This is deterministic logic applied to published law."

---

### Layer 4: Honest Limitations Disclosure

On every instrument page, above the form:

> **What this instrument does**: Screens your self-reported practices against published regulatory requirements.
>
> **What this instrument does NOT do**: Replace legal advice, audit your actual implementation, or guarantee compliance.
>
> **Our recommendation**: Use this as a starting point. If your score indicates exposure, consult a compliance specialist.

---

### Layer 5: Client-Side Computation Proof

- `/methodology` page: architecture diagram (Browser → Logic → Result. No server.)
- In instrument UI: badge `🔒 Running locally in your browser`
- Footer: "Zero-server computation. Your data never leaves your device."

---

### Layer 6: Content Quality Signals

| Signal | How |
|---|---|
| Zero typos | Every copy line is scrutinized |
| Specific numbers | "$51,744 per violation, per day — 16 CFR Part 425" |
| Professional tone | Clinical, factual, no marketing fluff |
| Structured output | Report-style results, not text walls |

---

### Layer 7: 3-Level Disclaimer System

1. **Global (footer)**: "D-Tul provides automated compliance screening. This is not legal advice."
2. **Per-instrument (above form)**: Specific scope & limitations
3. **Per-result (in output)**: "Based on self-reported responses. Verify with qualified counsel."

---

## 3. Verified Legislative Citations

| Instrument | Regulation | Citation | Official URL | Status |
|---|---|---|---|---|
| Cancel-Score | FTC Click-to-Cancel | 16 CFR Part 425 (Negative Option Rule) | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-425 | ✅ VERIFIED |
| ReviewGuard | UK DMCCA (reviews) | Digital Markets, Competition and Consumers Act 2024 c.13, Schedule 20 | https://www.legislation.gov.uk/ukpga/2024/13 | ✅ VERIFIED |
| GreenClaim | EU Greenwashing | Directive (EU) 2024/825 | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0825 | ✅ VERIFIED |
| SubTrap | UK DMCCA (subscriptions) | DMCCA 2024 c.13, Part 4 Chapter 2 | https://www.legislation.gov.uk/ukpga/2024/13 | ✅ VERIFIED |
| Director-Check | UK CH IDV | Economic Crime and Corporate Transparency Act 2023 | https://www.legislation.gov.uk/ukpga/2023/56 | ✅ VERIFIED |

**Key dates**:
- EU 2024/825: Applied from 27 September 2026
- DMCCA: Royal Assent 24 May 2024
- FTC Part 425: Enforced by Bureau of Consumer Protection
- UK CH IDV: Mandatory from 18 November 2025

---

## 4. Backup Trust Alternatives

| Backup | When to Deploy | Estimated Cost |
|---|---|---|
| Open-source scoring logic (GitHub) | If users question accuracy | $0 |
| Regulation update log (public changelog) | When regulations change | $0 |
| Expert review badge | When budget allows | ~$200-500 |
| User-reported accuracy tracker | Post-launch, after collecting feedback | $0 |
| Case study format | After any real user success | $0 |

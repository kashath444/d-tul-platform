# D-TUL — Standard Operating Procedures (SOP) & Mental Model

> Last updated: 2026-04-05
> Status: ACTIVE — Core operating protocol for the D-Tul VANTAGE build

---

## 1. The D-Tul Mental Model

When executing tasks or creating content for D-Tul, internalize this mental model:

### Authority Through Specificity, Not Volume
We do not build trust by claiming to be the best, using "cutting-edge" AI, or decorating the site with generic trust badges. We build trust through extreme, verifiable precision. 
*   **The Rule:** If a claim cannot be verified via a direct citation, it is excluded.
*   **The Test:** "Does this sound like an AI wrote it, or a sharp compliance attorney?"

### Transparency as the Product
Users are skeptical of "black-box" compliance tools.
*   **The Rule:** We show our work. Scoring logic must be explainable. Client-side execution must be provable. Limitations must be front-and-center. 
*   **The Test:** "If someone opens DevTools or reads our methodology, will they respect our architecture?"

### Build for Scale
We are building for 50+ instruments across multiple industries, not just 5 compliance tools.
*   **The Rule:** No hardcoded arrays that break UI navigation. Use typed data registries. Group by category and jurisdiction. 
*   **The Test:** "If I add a Fintech scanner right now, does the navigation and URL routing handle it smoothly?"

---

## 2. Standard Operating Procedures (SOPs)

### SOP: Legal & Regulatory Citations
1. **Never Assume:** Do not rely on AI memory for specific clause numbers.
2. **Verify Official Sources:** Always cross-reference against `ecfr.gov`, `legislation.gov.uk`, or `eur-lex.europa.eu`.
3. **Format Consistently:** Cite the exact Part, Section, or Schedule (e.g., *16 CFR Part 425*).
4. **Include Links:** Every citation in a UI component or journal post must carry a live link to the source.

### SOP: Copywriting & Vocabulary Enforcement
1. **The Banned List:** Run a check against the banned vocabulary before any deployment (`free`, `unlock`, `seamless`, `game-changing`, `cutting-edge`, `revolutionary`, `platform`, `leverage`, `powerful`, `easy`, `trust us`, `AI-powered`).
2. **The Signature Lexicon:** Enforce D-Tul specific terms: *Instrument* (tool), *Kit* (resource), *Journal* (blog), *Assessment* (scan), *Exposure* (risk), *Mandate* (regulation), *Protocol* (methodology).
3. **Active & Precise:** Use active voice. Break long sentences. Delete filler words.

### SOP: Architecture & Navigation
1. **Data Registry Flow:** Any new instrument or kit is added exclusively to `src/data/registry.ts`.
2. **Routing:** Use flat slugs (`/tools/[slug]`) and rely on query parameters (`?category=xyz`) for filtering.
3. **Navigation Updates:** Nav should auto-read from the registry. Do not map dropdown lists manually. 

### SOP: Design & Asset Implementation
1. **Color Compliance:** Strictly adhere to the Amber/Navy surface palette defined in `BRAND_KIT.md`. No pure black (`#000000`).
2. **Typography Verification:** Ensure `Outfit` (headings), `Inter` (body), and `JetBrains Mono` (data/codes) are applied correctly.
3. **Responsive Rule:** All components must be built mobile-first, ensuring 44x44px touch targets. 

---

## 3. Logs & Catch Ledger (Failures & Corrected Mistakes)

This log is used to ensure we do not repeat past architectural, stylistic, or factual mistakes.

### 🔴 Incorrect FTC Citation (Critical Priority Error)
*   **Mistake:** Replicating the FTC Click-to-Cancel rule as "16 CFR §649" across initial plans and codebase.
*   **Correction:** Verified the correct citation is **16 CFR Part 425 (Negative Option Rule)**. 
*   **Takeaway:** Never blindly trust legacy citations without a manual cross-check on `.gov` databases.

### 🔴 Generic AI Vocabulary Pattern
*   **Mistake:** Using words like "free", "unlock", and "seamless" in initial copy generation. 
*   **Correction:** Mapped out an exclusive D-Tul Lexicon. Standardized on words like "open-access", "instruments", and "assessments". 
*   **Takeaway:** Ban list must be enforced strictly to protect the "clinical/authoritative" brand identity. 

### 🔴 Fake Trust Signals
*   **Mistake:** Designing footers with SOC 2, ISO, and GDPR certification placeholders.
*   **Correction:** Removed to prevent deceptive claims. Replaced with genuine trust signals (citation links, methodology architecture diagrams).
*   **Takeaway:** False trust signals violate the exact consumer protection mandates D-Tul operates within.

### 🔴 Hardcoded Constants Architecture
*   **Mistake:** Leveraging a flat `constants.ts` file for product/tool data logic.
*   **Correction:** Shifted to a relational `registry.ts` paired with `types.ts` and `categories.ts` scalable to 50+ instruments. 
*   **Takeaway:** Anticipate multi-niche expansion from Day 1.

### 🔴 Feature-Driven Headlines
*   **Mistake:** Drafting headers based on fear/risk ("Avoid $50k fines").
*   **Correction:** Shifted to Power Statements ("Certainty at scale.") that position D-Tul as an identity-driven authority, making the brand timeless regardless of vertical.

---

## 4. Ideas & Future Prospects Repository

*   **Custom Framework Generation:** Instead of static kits, eventually generate dynamic, customized compliance checklists based on the exact responses received during the assessment.
*   **Regulation "Radar" Alerts:** Automatically notify users when a mandate they have previously been assessed against undergoes legislative updates.
*   **Command Palette Integration:** Once instruments exceed 15-20 count, implement a `Cmd+K` palette bridging the Journal, Kits, and Instruments for power users.
*   **Stripe / Direct MoR Architecture:** While third parties like Whop act as a marketplace, moving to a fully integrated Stripe payment module will ultimately secure total internal control and maximum profit margins.

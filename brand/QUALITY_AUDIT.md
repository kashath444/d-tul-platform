# D-TUL — Quality Audit & Standards Manual

> Last updated: 2026-04-05
> Status: ACTIVE — Execute before every deployment

---

## Quality Standards

D-Tul operates in law-adjacent compliance intelligence. Every output carries implicit authority. A single inaccurate citation, a misquoted penalty figure, or a broken link to legislation erodes the entire trust proposition. There is zero tolerance for approximation.

**The Standard**: Every element a user encounters — from a headline to a citation URL to a scanner score — must be verifiable, precise, and current. If it cannot be verified, it does not ship.

---

## AUDIT A: Instrument Logic (5 Instruments)

Each instrument must pass every check below. One failure = instrument is pulled from production until resolved.

### A1: Cancel-Score (FTC 16 CFR Part 425)

| # | Check | Method | Pass? |
|---|---|---|---|
| A1.1 | Correct regulation cited in UI | Visual: verify "16 CFR Part 425" appears, NOT "§649" or "Part 465" | ☐ |
| A1.2 | Citation URL resolves | Click: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-425 → page loads | ☐ |
| A1.3 | All 7 questions map to actual regulatory provisions | Cross-reference each question against Part 425 text — document which subsection | ☐ |
| A1.4 | Score calculation is deterministic | Same inputs → same output, every time. Test 3× with identical answers | ☐ |
| A1.5 | Maximum risk score reflects realistic worst case | Verify the highest possible score description matches actual penalty range | ☐ |
| A1.6 | Penalty figure is accurate and sourced | Verify "$51,744 per violation" against official FTC enforcement data | ☐ |
| A1.7 | "Running locally" claim is true | Open browser DevTools → Network tab → submit form → confirm zero network requests | ☐ |
| A1.8 | Limitations disclaimer is present above form | Visual: disclaimer text exists, reads accurately | ☐ |
| A1.9 | Results include citation with link | Submit assessment → verify result shows regulation name + clickable URL | ☐ |
| A1.10 | Formspree lead capture fires | Submit assessment → check Formspree dashboard → verify lead received | ☐ |
| A1.11 | Edge case: all "best" answers | Score should be low/compliant. Verify result text is appropriate | ☐ |
| A1.12 | Edge case: all "worst" answers | Score should be high risk. Verify result text is appropriate | ☐ |
| A1.13 | Edge case: partial completion | If user skips questions, confidence level should reflect incomplete data | ☐ |
| A1.14 | Mobile: form is usable at 375px | All inputs visible, tappable, no horizontal scroll | ☐ |
| A1.15 | Accessibility: screen reader compatible | Form labels, ARIA attributes, logical tab order | ☐ |

### A2: ReviewGuard (DMCCA 2024 c.13, Schedule 20)

| # | Check | Method | Pass? |
|---|---|---|---|
| A2.1 | Correct regulation cited | "Digital Markets, Competition and Consumers Act 2024 c.13" | ☐ |
| A2.2 | Citation URL resolves | Click: https://www.legislation.gov.uk/ukpga/2024/13 → page loads | ☐ |
| A2.3 | Schedule 20 reference is accurate | Verify fake review provisions are in Schedule 20, not another schedule | ☐ |
| A2.4 | Penalty figure: "up to 10% of global annual turnover" | Cross-reference against DMCCA Section 86 | ☐ |
| A2.5 | Questions map to actual DMCCA provisions | Document which section each question references | ☐ |
| A2.6 | Deterministic scoring | Same inputs = same output, 3× test | ☐ |
| A2.7 | Zero network requests on submission | DevTools verification | ☐ |
| A2.8 | Disclaimer present | Above form, accurate scope description | ☐ |
| A2.9 | Results include citation + link | Clickable URL to legislation.gov.uk | ☐ |
| A2.10 | Formspree fires | Lead captured | ☐ |
| A2.11 | All-best edge case | Compliant result, appropriate language | ☐ |
| A2.12 | All-worst edge case | High risk result, appropriate language | ☐ |
| A2.13 | Mobile usable at 375px | No layout breaks | ☐ |

### A3: GreenClaim (EU Directive 2024/825)

| # | Check | Method | Pass? |
|---|---|---|---|
| A3.1 | Correct directive cited | "Directive (EU) 2024/825" | ☐ |
| A3.2 | Citation URL resolves | Click: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0825 | ☐ |
| A3.3 | Application date accurate | "Applied from 27 September 2026" — verify against EUR-Lex | ☐ |
| A3.4 | Distinction maintained: this is NOT the Green Claims Directive | Verify UI does not confuse 2024/825 (EMPCO amendment) with separate GCD proposal | ☐ |
| A3.5 | Questions map to 2024/825 provisions | Document which article each question references | ☐ |
| A3.6 | Deterministic scoring | 3× test | ☐ |
| A3.7 | Zero network requests | DevTools | ☐ |
| A3.8 | Disclaimer present | ☐ |
| A3.9 | Results include citation + link | ☐ |
| A3.10 | Formspree fires | ☐ |
| A3.11 | Edge cases (best/worst) | ☐ |
| A3.12 | Mobile 375px | ☐ |

### A4: SubTrap (DMCCA 2024 c.13, Part 4 Chapter 2)

| # | Check | Method | Pass? |
|---|---|---|---|
| A4.1 | Correct regulation cited | "DMCCA 2024 c.13, Part 4 Chapter 2" | ☐ |
| A4.2 | Citation URL resolves | legislation.gov.uk link | ☐ |
| A4.3 | Subscription trap provisions verified | Part 4 Chapter 2 contains subscription-related provisions | ☐ |
| A4.4 | Penalty figure accurate | Cross-reference DMCCA Section 86 | ☐ |
| A4.5 | Questions map to actual provisions | ☐ |
| A4.6 | Deterministic scoring | ☐ |
| A4.7 | Zero network requests | ☐ |
| A4.8 | Disclaimer present | ☐ |
| A4.9 | Results include citation + link | ☐ |
| A4.10 | Formspree fires | ☐ |
| A4.11 | Edge cases | ☐ |
| A4.12 | Mobile 375px | ☐ |

### A5: Director-Check (ECCTA 2023)

| # | Check | Method | Pass? |
|---|---|---|---|
| A5.1 | Correct regulation cited | "Economic Crime and Corporate Transparency Act 2023" | ☐ |
| A5.2 | Citation URL resolves | https://www.legislation.gov.uk/ukpga/2023/56 | ☐ |
| A5.3 | Mandatory date accurate | "Mandatory from 18 November 2025" — verify | ☐ |
| A5.4 | Transition period accurate | "12-month transition for existing directors" — verify | ☐ |
| A5.5 | Criminal offence claim accurate | Verify ECCTA states acting without IDV is a criminal offence | ☐ |
| A5.6 | Questions map to actual provisions | ☐ |
| A5.7 | Deterministic scoring | ☐ |
| A5.8 | Zero network requests | ☐ |
| A5.9 | Disclaimer present | ☐ |
| A5.10 | Results include citation + link | ☐ |
| A5.11 | Formspree fires | ☐ |
| A5.12 | Edge cases | ☐ |
| A5.13 | Mobile 375px | ☐ |

---

## AUDIT B: Content Products (10 Kits)

Each kit must pass every check. Products with unverified claims are pulled.

### B-Global Checks (apply to ALL 10 products)

| # | Check | Method | Pass? |
|---|---|---|---|
| B0.1 | Product description is factually accurate | Read description → verify every claim against source regulation | ☐ |
| B0.2 | No unsubstantiated legal claims | Scan for phrases like "guarantees compliance" or "legally binding" — must not appear | ☐ |
| B0.3 | Price is displayed correctly | Matches what's in registry and checkout | ☐ |
| B0.4 | Features list is accurate | Every feature listed is actually included in the product | ☐ |
| B0.5 | "Last updated" date is real | The product was actually reviewed on that date | ☐ |
| B0.6 | Related instruments link correctly | Click → correct instrument page loads | ☐ |
| B0.7 | Checkout link works | Click → checkout page loads (or placeholder is clearly marked) | ☐ |
| B0.8 | Product type badge is correct | "Playbook" / "Template" / "Database" matches actual product | ☐ |
| B0.9 | No vocabulary violations | No "free", "unlock", "seamless", "game-changing", etc. | ☐ |
| B0.10 | SEO metadata is unique and descriptive | Title tag and description are not duplicated from another product | ☐ |

### B-Specific Checks (per product)

For each of the 10 products, verify:

| # | Check | Pass? |
|---|---|---|
| B1 | Regulation references within product content are correct | ☐ |
| B2 | Cited section numbers match current law | ☐ |
| B3 | Penalty/fine figures match enforcement data | ☐ |
| B4 | Checklists/templates contain actionable, accurate steps | ☐ |
| B5 | Database entries (CSV) contain verified, current data | ☐ |
| B6 | No placeholder text remaining ("Lorem ipsum", "TBD", "TODO") | ☐ |
| B7 | Formatting is professional (headers, spacing, readability) | ☐ |
| B8 | No AI hallucination artifacts (fabricated case names, dates, links) | ☐ |

---

## AUDIT C: Website Copy & Brand Consistency

| # | Check | Method | Pass? |
|---|---|---|---|
| C1 | Zero typos on any visible page | Manual read-through, page by page | ☐ |
| C2 | Vocabulary compliance | Search entire codebase for banned words: "free", "unlock", "seamless", "game-changing", "cutting-edge", "revolutionary", "platform", "leverage", "powerful", "easy", "trust us", "AI-powered" | ☐ |
| C3 | "Instruments" used consistently (not "scanners", "engines", "tools" in UI) | Global search | ☐ |
| C4 | "Kits" used consistently (not "resources", "products" in UI-facing copy) | Global search | ☐ |
| C5 | "Journal" used consistently (not "blog") | Global search | ☐ |
| C6 | "Assessment" used consistently (not "scan", "audit" in CTA text) | Global search | ☐ |
| C7 | Brand colors match BRAND_KIT.md exactly | Inspect CSS variables → compare to spec | ☐ |
| C8 | Fonts loaded correctly | Inspect → verify Outfit, Inter, JetBrains Mono rendering | ☐ |
| C9 | Font weights match spec | Display: 600-700, Body: 400-500, Mono: 500-600 | ☐ |
| C10 | No fake certifications (SOC 2, ISO 27001, GDPR badges) | Visual scan of footer, trust sections | ☐ |
| C11 | No inflated social proof ("10,000+ companies trust us") | Visual scan | ☐ |
| C12 | All CTAs use action-first format (verb + object) | Manual scan | ☐ |
| C13 | Tone is clinical/precise throughout (not salesy, not casual) | Read-through | ☐ |
| C14 | No ALL CAPS except "D-TUL" brand name | Visual scan | ☐ |
| C15 | Specific numbers used over vague claims everywhere | Manual scan | ☐ |

---

## AUDIT D: Technical & SEO

| # | Check | Method | Pass? |
|---|---|---|---|
| D1 | `npm run build` — zero errors | Terminal | ☐ |
| D2 | `npm run type-check` — clean TypeScript | Terminal (if available) | ☐ |
| D3 | `npm run lint` — no ESLint violations | Terminal | ☐ |
| D4 | Lighthouse Performance ≥ 90 | Chrome DevTools → Lighthouse | ☐ |
| D5 | Lighthouse SEO ≥ 95 | Chrome DevTools → Lighthouse | ☐ |
| D6 | Lighthouse Accessibility ≥ 90 | Chrome DevTools → Lighthouse | ☐ |
| D7 | LCP ≤ 2.5s | PageSpeed Insights | ☐ |
| D8 | INP ≤ 200ms | PageSpeed Insights | ☐ |
| D9 | CLS < 0.1 | PageSpeed Insights | ☐ |
| D10 | JS bundle < 200KB | Build output analysis | ☐ |
| D11 | sitemap.xml generated correctly | Visit /sitemap.xml → all pages present | ☐ |
| D12 | robots.txt correct | Visit /robots.txt → allows crawling, references sitemap | ☐ |
| D13 | Every page has unique `<title>` tag | Manual or crawl tool | ☐ |
| D14 | Every page has unique `<meta description>` | Manual or crawl tool | ☐ |
| D15 | Single `<h1>` per page | Inspect DOM per page | ☐ |
| D16 | Heading hierarchy (H1→H2→H3, no skips) | Inspect DOM per page | ☐ |
| D17 | Semantic HTML (main, section, article, nav, footer) | Inspect DOM | ☐ |
| D18 | All icons have aria-label | Inspect DOM | ☐ |
| D19 | Canonical URLs set on every page | Inspect `<head>` | ☐ |
| D20 | JSON-LD Organization schema on layout | Inspect `<script type="application/ld+json">` | ☐ |
| D21 | JSON-LD SoftwareApplication on each instrument page | Inspect | ☐ |
| D22 | JSON-LD Product schema on each kit page | Inspect | ☐ |
| D23 | OG tags (title, description, image) on every page | Inspect `<head>` | ☐ |

---

## AUDIT E: Links & Navigation

| # | Check | Method | Pass? |
|---|---|---|---|
| E1 | All internal links resolve (zero 404s) | Crawl with tool or manual click-through | ☐ |
| E2 | All external links resolve (government sites reachable) | Click each citation URL | ☐ |
| E3 | Header nav → every link correct | Click each nav item | ☐ |
| E4 | Footer nav → every link correct | Click each footer link | ☐ |
| E5 | Regulation Radar panel → all instruments link correctly | Click each instrument in panel | ☐ |
| E6 | Kit cards → checkout links work | Click each | ☐ |
| E7 | Cross-links: instrument → related kits | Each instrument page has working links to related kits | ☐ |
| E8 | Cross-links: kit → related instruments | Each kit page has working links to related instruments | ☐ |
| E9 | Journal posts → related instruments/kits | Each post links to correct pages | ☐ |
| E10 | Methodology page → all citation table URLs work | Click each | ☐ |

---

## AUDIT F: Mobile & Cross-Browser

| # | Check | Method | Pass? |
|---|---|---|---|
| F1 | 375px (iPhone SE) — no horizontal scroll | Browser emulation | ☐ |
| F2 | 390px (iPhone 14) — layout correct | Browser emulation | ☐ |
| F3 | 640px (small tablet) — 2-col grids work | Browser emulation | ☐ |
| F4 | 768px (iPad) — layout correct | Browser emulation | ☐ |
| F5 | 1024px (laptop) — 3-col grids work | Browser | ☐ |
| F6 | 1440px (desktop) — max-width container centered | Browser | ☐ |
| F7 | 1920px+ (wide) — no stretching, container stays 1400px | Browser | ☐ |
| F8 | Touch targets ≥ 44×44px on mobile | Inspect elements | ☐ |
| F9 | Mobile nav overlay opens/closes correctly | Manual test | ☐ |
| F10 | Mobile nav accordion expands/collapses | Manual test | ☐ |
| F11 | Chrome — works correctly | Manual test | ☐ |
| F12 | Firefox — works correctly | Manual test | ☐ |
| F13 | Safari — works correctly | Manual test (or BrowserStack) | ☐ |
| F14 | Edge — works correctly | Manual test | ☐ |

---

## AUDIT G: Security

| # | Check | Method | Pass? |
|---|---|---|---|
| G1 | No secrets in client-side bundle | Search build output for API keys, tokens | ☐ |
| G2 | Formspree endpoint doesn't expose data | Verify Formspree is configured correctly | ☐ |
| G3 | XSS prevention — all user input sanitized | Attempt script injection in instrument forms | ☐ |
| G4 | CSP headers configured | Check response headers | ☐ |
| G5 | HTTPS enforced on production | Visit http:// → should redirect to https:// | ☐ |
| G6 | No sensitive data in localStorage/sessionStorage | Inspect browser storage | ☐ |
| G7 | Cookie consent if required by jurisdiction | Verify or confirm not needed | ☐ |

---

## Audit Execution Schedule

| When | Which Audits |
|---|---|
| After Phase 3 (Pages built) | A (instruments), B (products), C (copy) |
| After Phase 4 (Content validated) | D (technical), E (links) |
| After Phase 5 (Pre-launch) | F (mobile/browser), G (security) |
| Before every deployment | Quick pass: A1-A5 (per instrument), E1-E2
 (links), D1-D3 (build) |

---

## Quality Standard (Include on /methodology page)

> **Our quality protocol**: Every assessment instrument on D-Tul undergoes manual verification before publication. Scoring logic is cross-referenced against official legislative text. Citation URLs are verified against government source databases. Penalty figures are confirmed against published enforcement data. This verification is repeated whenever the underlying mandate is amended.

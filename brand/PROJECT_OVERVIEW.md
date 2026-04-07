# D-TUL — Project Overview

> The complete picture. What it is, why it exists, where it stands, where it's going.

---

## The Idea

D-Tul is a compliance intelligence system. It exists because new regulations are arriving faster than businesses can track them — and the penalties for non-compliance are no longer theoretical.

The FTC rewrote subscription cancellation rules. The UK passed sweeping consumer protection law. The EU banned unsubstantiated environmental claims. Companies House now requires identity verification for every director. These mandates carry real enforcement: fines of up to 10% of global turnover, criminal liability, operational shutdowns.

Most businesses discover they're exposed after a regulator finds them. D-Tul exists so they discover it before.

---

## The Philosophy

**Precision over persuasion.** D-Tul doesn't sell fear or promise magic. It maps specific regulatory mandates to specific business practices and quantifies the exposure gap. Every output traces back to a published law. Every claim is verifiable.

**Transparency as the product.** In a space full of opaque "AI compliance tools," D-Tul shows its work. Scoring logic is deterministic, not probabilistic. Data never leaves the user's browser. Limitations are disclosed upfront. The methodology page exists because trust isn't claimed — it's demonstrated.

**Built to scale, not to impress.** The architecture is designed for D-Tul to expand into any regulatory domain — fintech, healthcare, employment law, environmental — without rebuilding the core system. New mandates, new industries, same infrastructure.

---

## What Exists Today

### Instruments (5)
Regulatory assessment tools that run entirely in the user's browser:

| Instrument | Mandate | Jurisdiction |
|---|---|---|
| Cancel-Score | FTC 16 CFR Part 425 (Negative Option Rule) | US |
| ReviewGuard | DMCCA 2024 c.13, Schedule 20 (Fake reviews) | UK |
| GreenClaim | EU Directive 2024/825 (Greenwashing) | EU |
| SubTrap | DMCCA 2024 c.13, Part 4 Ch.2 (Subscription traps) | UK |
| Director-Check | ECCTA 2023 (Identity verification) | UK |

### Kits (10)
Structured compliance resources:

| Type | Count | Examples |
|---|---|---|
| Playbooks | 4 | FTC Same-Ease, CMA Review Defense, EU AI Act Docs, UK SubTrap Legal |
| Templates | 4 | CMA Reasonable Steps, FTC DIY Audit, UK ADM Checklist, n8n Automation |
| Databases | 2 | EU Greenwashing Banned Terms, FTC Dark Pattern 200 SaaS |

### Technical Stack
- **Framework**: Next.js (React 19, TypeScript)
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **Validation**: Zod
- **Lead capture**: Formspree
- **Hosting**: Vercel (planned)
- **Payment**: Decision pending (Stripe vs Whop)

---

## Current Structure

```
a:\D-tul Reimagined\
├── brand\                           ← Brand system & build docs
│   ├── BRAND_KIT.md                 ← Colors, type, vocabulary, logo specs
│   ├── ARCHITECTURE.md              ← Data model, routing, nav, payment
│   ├── TRUST_ARCHITECTURE.md        ← 7-layer trust system, verified citations
│   ├── JOURNAL_STRATEGY.md          ← Blog pillars, 8 launch posts
│   ├── PHASED_IMPLEMENTATION.md     ← 20-step build plan
│   ├── QUALITY_AUDIT.md             ← 100+ manual quality checks
│   ├── NEXT_SESSION_PROMPT.md       ← Handoff for next build session
│   └── PROJECT_OVERVIEW.md          ← This file
│
├── logo\                            ← Existing logo assets (14 files)
│   ├── Final D.png                  ← Layered-arc monogram (base reference)
│   ├── full logo.jpg                ← Bracket-framed wordmark (base reference)
│   └── logoD.af                     ← Vector source (Affinity Designer)
│
└── [site build will live here or link to products/compliance-site/]

products/compliance-site/            ← The Next.js application
├── src/
│   ├── app/
│   │   ├── tools/                   ← 5 instrument pages
│   │   ├── globals.css              ← Design tokens (to be overhauled)
│   │   ├── layout.tsx               ← Root layout (to be updated)
│   │   └── page.tsx                 ← Homepage (to be rebuilt)
│   ├── components/ui/               ← Reusable components
│   ├── lib/
│   │   ├── constants.ts             ← Legacy data (to be replaced by src/data/)
│   │   ├── scoring/                 ← Instrument scoring logic
│   │   └── validations/             ← Input validation (Zod)
│   └── data/                        ← NEW: registry, types, categories
└── products/content-products/       ← 10 raw product files (MD/CSV)
```

---

## Where It's Going

### Near Term (Next Build Cycle)
- Complete brand overhaul (design tokens, typography, components)
- Implement trust architecture (methodology page, citations in output, disclaimers)
- Build scalable data registry (replaces hardcoded constants)
- Launch journal with 8 initial posts
- Full quality audit before deployment
- Mobile + performance optimization
- SEO implementation

### Medium Term (Post-Launch)
- Expand instrument count (fintech, employment, environmental mandates)
- Add new jurisdictions (Australia, Canada, Singapore)
- Convert raw product files (MD/CSV) to styled PDFs with brand watermarks
- Implement payment processing (Stripe or Whop)
- Social presence (X + LinkedIn)
- First revenue milestone

### Long Term (6-12 Months)
- Category expansion beyond compliance (fintech, HR, healthtech)
- Command palette navigation (Cmd+K) for 15+ instruments
- Automated regulation tracking (alert when mandates change)
- API access for enterprise integration
- Partner/affiliate program
- Recurring assessment subscriptions

---

## The Brand

**Name**: D-TUL

**Voice**: Clinical precision. The sharpest presence that doesn't waste words.

**Accent**: Amber (#F59E0B) — urgency, authority, distinct from every SaaS competitor.

**Terminology**:
- Tools → **Instruments**
- Resources → **Kits**
- Blog → **Journal**
- Scan → **Assessment**
- Risk → **Exposure**
- Regulation → **Mandate**

**Working tagline**: "Certainty at scale."

---

## The Differentiator

What makes D-Tul different from "compliance tools" that already exist:

1. **No AI black box.** Scoring is deterministic logic mapped to published law. Users can trace every flag to a specific regulation section.

2. **No data collection.** Instruments run client-side. Zero data leaves the browser. This is provable, not just claimed.

3. **No inflated authority.** We say what we are (compliance screening) and what we're not (legal advice). The methodology page exists before the marketing page.

4. **No feature bloat.** Each instrument does one thing — assess against one specific mandate. Precision over breadth.

5. **No dependency on brand authority.** Trust comes from verifiable citations and transparent methodology, not from logos or testimonials we haven't earned.

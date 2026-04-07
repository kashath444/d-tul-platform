# D-TUL — Journal (Blog) Strategy

> Last updated: 2026-04-05
> Status: FINAL — Ready for implementation

---

## 1. Purpose

The Journal serves three functions:
1. **Trust** — "Why we built" posts reveal methodology
2. **SEO** — Long-tail regulatory queries drive organic traffic
3. **Authority** — Regulation explainers position D-Tul as a knowledge source

---

## 2. Content Pillars

### Pillar A: Origin Posts
**Format**: Concise, factual account of why an instrument exists
**Tone**: Precise, informational. Not storytelling — structured disclosure of the regulatory gap the instrument addresses, the specific mandate it maps to, and the scoring methodology.
**Length**: 800–1200 words
**Structure**:
1. The mandate (what changed in the law)
2. The gap (what businesses lack)
3. The instrument (what it assesses, how)
4. The citations (direct links to legislative text)

### Pillar B: Regulation Explainers
**Format**: Plain-language breakdown of a specific law or mandate
**Tone**: Informational, accessible. Translate legal jargon into clear language. Always cite the exact section.
**Length**: 1000–1500 words
**Structure**:
1. What the mandate requires
2. Who it affects
3. Key dates and deadlines
4. Penalties for non-compliance (specific numbers)
5. Direct links to official legislative text

### Pillar C: Scoring Logic Breakdowns
**Format**: Technical transparency about how an instrument calculates risk
**Tone**: Precise, methodical. Show the formula, not just the result.
**Length**: 600–800 words
**Structure**:
1. What questions the instrument asks (and why each matters)
2. How each response maps to a regulatory provision
3. The scoring formula (weighted factors)
4. What a high/medium/low score indicates

### Pillar D: Legislative Source Guides
**Format**: Curated directory of official legal texts for a specific regulation
**Tone**: Reference material. Minimal commentary, maximum utility.
**Length**: 500–800 words
**Structure**:
1. Regulation name and full citation
2. Official source URL (government website)
3. Key sections relevant to businesses
4. Related instruments and kits on D-Tul

---

## 3. Launch Posts (8 Articles)

| # | Title | Pillar | Related Instrument |
|---|---|---|---|
| 1 | "Why We Built Cancel-Score" | Origin | cancel-score |
| 2 | "Why We Built ReviewGuard" | Origin | review-guard |
| 3 | "Why We Built GreenClaim" | Origin | greenclaim |
| 4 | "Why We Built SubTrap" | Origin | subtrap |
| 5 | "Why We Built Director-Check" | Origin | director-check |
| 6 | "FTC 16 CFR Part 425 — Complete Source Guide" | Source Guide | cancel-score |
| 7 | "What DMCCA 2024 Means for UK Online Reviews" | Regulation | review-guard |
| 8 | "EU Directive 2024/825 — Greenwashing Requirements" | Regulation | greenclaim |

---

## 4. Technical Implementation

### 4.1 Content Storage
- MDX files in `src/content/journal/`
- Frontmatter contains metadata (pillar, related tools, citations, dates)
- Rendered via Next.js dynamic route `/journal/[slug]`

### 4.2 SEO Per Post
- JSON-LD `Article` schema
- `datePublished` and `dateModified` in structured data
- Canonical URL
- Internal links to related instruments and kits
- External links to official legislative sources (.gov, .europa.eu)

### 4.3 Cross-Linking Strategy
- Each post links to its related instrument page
- Each post links to related kits
- Each instrument page links to its origin post
- Regulation explainers link to all instruments that assess that mandate

---

## 5. Future Content Roadmap

| Month | Content |
|---|---|
| Launch | 8 posts (5 origin + 2 regulation + 1 source guide) |
| Month 2 | 3 scoring logic breakdowns |
| Month 3 | 2 regulation explainers for new mandates |
| Month 4+ | New origin posts for any new instruments added |

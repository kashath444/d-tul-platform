# D-TUL — Phased Implementation Plan

> Last updated: 2026-04-05
> Status: FINAL — Execution sequence locked

---

## Phase Overview

```
PHASE 1: Brand Foundation          (Steps 1-3)    ← No code, design only
PHASE 2: Core Infrastructure       (Steps 4-7)    ← Code foundation
PHASE 3: Pages & Components        (Steps 8-12)   ← UI build
PHASE 4: Content & Quality         (Steps 13-15)  ← Validation
PHASE 5: Launch Preparation        (Steps 16-20)  ← Deployment & hardening
```

---

## PHASE 1: Brand Foundation

### Step 1 — Brand Design Kit
**Input**: This planning deliverable
**Output**: Finalized BRAND_KIT.md + generated/instructed logo assets
**Tasks**:
- [ ] Finalize power statement selection (15 options ready)
- [ ] Generate logo monogram variations (amber, white, navy)
- [ ] Produce OG image template
- [ ] Produce watermark asset
- [ ] Verify all color tokens render well together (generate preview)

### Step 2 — Data Architecture
**Input**: ARCHITECTURE.md specification
**Output**: `src/data/` directory with types, registry, categories
**Tasks**:
- [ ] Create `src/data/types.ts` with all interfaces
- [ ] Create `src/data/categories.ts` with compliance category
- [ ] Migrate existing constants.ts data into `src/data/registry.ts`
- [ ] Add verified citations to each tool entry
- [ ] Add SEO metadata to each tool and product
- [ ] Create utility functions (getBySlug, getByCategory, etc.)
- [ ] Delete or deprecate old `src/lib/constants.ts`

### Step 3 — Trust Content
**Input**: TRUST_ARCHITECTURE.md
**Output**: Content for `/methodology` page (markdown/copy ready)
**Tasks**:
- [ ] Write all 4 sections of methodology page content
- [ ] Prepare architecture diagram (browser → logic → result)
- [ ] Draft per-instrument limitations disclosures
- [ ] Draft global and per-result disclaimers
- [ ] Verify all 5 citation URLs are live and correct

---

## PHASE 2: Core Infrastructure

### Step 4 — Design Tokens (globals.css)
**Input**: BRAND_KIT.md color/typography system
**Output**: Complete CSS custom properties file
**Tasks**:
- [ ] Replace all existing CSS variables with new brand tokens
- [ ] Add amber system (primary, warm, deep, ember, glow levels)
- [ ] Add surface palette (deep, base, raised, highlight)
- [ ] Add text hierarchy (primary, secondary, muted, dim)
- [ ] Add status colors (danger, warning, safe, info)
- [ ] Add border tokens (subtle, default, hover, accent)
- [ ] Add typography scale using clamp() for fluid sizing
- [ ] Add spotlight card CSS (cursor-tracked radial gradient)
- [ ] Add glassmorphic surface utility class
- [ ] Add noise texture overlay utility
- [ ] Add animated gradient mesh keyframes
- [ ] Remove Lenis smooth scroll styles
- [ ] Mobile-first breakpoints: 640px, 768px, 1024px, 1440px

### Step 5 — Root Layout (layout.tsx)
**Input**: Design tokens, font selections
**Output**: Updated root layout with fonts, SEO base, JSON-LD
**Tasks**:
- [ ] Add Outfit font (Google Fonts via next/font)
- [ ] Add JetBrains Mono font (Google Fonts via next/font)
- [ ] Keep/update Inter font
- [ ] Update body classes to use new design tokens
- [ ] Add Organization JSON-LD schema
- [ ] Add WebSite JSON-LD schema
- [ ] Update global metadata (title, description, OG)
- [ ] Remove SmoothScroll (Lenis) wrapper
- [ ] Set `scroll-behavior: smooth` in CSS

### Step 6 — SEO Files
**Input**: Data architecture (registry)
**Output**: sitemap.ts, robots.ts
**Tasks**:
- [ ] Create `src/app/sitemap.ts` — dynamic XML sitemap from registry
- [ ] Create `src/app/robots.ts` — crawler directives + sitemap URL
- [ ] Verify sitemap includes all tool, resource, and journal pages

### Step 7 — Global Shell (Header + Footer)
**Input**: Design tokens, nav architecture
**Output**: Header.tsx + Footer.tsx
**Tasks**:
- [ ] Header: D-TUL wordmark (Outfit font, no icon dependency)
- [ ] Header: Regulation Radar panel (jurisdiction-grouped instruments)
- [ ] Header: Panel animations (slide-down desktop, slide-up mobile)
- [ ] Header: Glass effect on scroll (backdrop-blur)
- [ ] Header: "Run Assessment" CTA in amber
- [ ] Header: Mobile full-screen overlay with accordion sections
- [ ] Footer: 3-column grid (Brand | Nav | Newsletter)
- [ ] Footer: Formspree newsletter integration
- [ ] Footer: Legal disclaimer (honest, no false claims)
- [ ] Footer: Social links (X + LinkedIn — inactive until created)
- [ ] Remove fake certification badges (SOC 2, ISO, GDPR)

---

## PHASE 3: Pages & Components

### Step 8 — Homepage (page.tsx)
**Input**: All Phase 2 work
**Output**: 5-section homepage
**Tasks**:
- [ ] §01 Hero: Power statement, subheadline, 2 CTAs, gradient mesh bg
- [ ] §02 Instruments grid: 3-col, spotlight cursor cards, staggered reveal
- [ ] §03 Trust Manifest: 3 trust cards, animated stats counter
- [ ] §04 Compliance Kits: 2 featured products, checkout links
- [ ] §05 Final CTA: Email capture + assessment button
- [ ] Noise texture overlay on hero
- [ ] Animated gradient mesh CSS (navy → slate + amber glow)
- [ ] Section numbering (§01, §02, etc.)

### Step 9 — Component Library
**Output**: Reusable UI components
**Tasks**:
- [ ] SpotlightCard.tsx — cursor-following amber glow wrapper
- [ ] AnimatedCounter.tsx — count-up stats component
- [ ] GradientMesh.tsx — hero background component
- [ ] SectionLabel.tsx — "§01 INSTRUMENTS" caption component
- [ ] Badge.tsx — regulation citation pill
- [ ] Update ToolCard.tsx — spotlight effect, color-coded border, citation badge
- [ ] Update ProductCard.tsx — spotlight effect, type badge, price display

### Step 10 — Methodology Page
**Output**: `/methodology` route
**Tasks**:
- [ ] Render all 4 sections from Step 3 content
- [ ] Architecture diagram (visual)
- [ ] Citation table with live links
- [ ] "What we are / aren't" section
- [ ] Update protocol with actual timestamp

### Step 11 — Instrument Pages Update
**Output**: Enhanced `/tools/*` pages
**Tasks**:
- [ ] Add limitations disclosure above each instrument form
- [ ] Add "Running locally" badge
- [ ] Add verified citations to all instrument output
- [ ] Add link to methodology page
- [ ] Add per-instrument SEO metadata
- [ ] Add SoftwareApplication JSON-LD schema

### Step 12 — Resources Page
**Output**: `/resources` route with filtering
**Tasks**:
- [ ] Filterable product catalog (type filter, search)
- [ ] 3-col / 2-col / 1-col responsive grid
- [ ] Product cards with type badge, price, features
- [ ] Checkout links (placeholder until payment decision)
- [ ] Per-product SEO metadata

---

## PHASE 4: Content & Quality

### Step 13 — Content Validation
**Tasks**:
- [ ] Verify all 5 instrument scoring logics produce accurate results
- [ ] Cross-check all citation URLs are live
- [ ] Proofread all copy (zero typos tolerance)
- [ ] Verify all product descriptions are accurate
- [ ] Test all internal links resolve correctly
- [ ] Test all external links (government sites) are reachable

### Step 14 — SEO Finalization
**Tasks**:
- [ ] Per-page title tags (verified unique, descriptive)
- [ ] Per-page meta descriptions (compelling, accurate)
- [ ] Per-page H1 verification (single per page)
- [ ] Alt text on all icons and images
- [ ] Canonical URLs on every page
- [ ] Heading hierarchy audit (H1 → H2 → H3 cascade)
- [ ] JSON-LD per tool (SoftwareApplication) and per product (Product schema)
- [ ] Internal linking audit (every tool links to related kits, vice versa)

### Step 15 — Mobile & Performance QA
**Tasks**:
- [ ] Test all viewports: 375px, 640px, 768px, 1024px, 1440px
- [ ] Touch target audit (44×44px minimum)
- [ ] No horizontal scroll on any viewport
- [ ] Lighthouse audit: Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90
- [ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS < 0.1
- [ ] JS bundle size < 200KB
- [ ] Screenshot artifacts for each viewport

---

## PHASE 5: Launch Preparation

### Step 16 — Journal Setup
**Tasks**:
- [ ] Set up MDX rendering pipeline
- [ ] Create `/journal` and `/journal/[slug]` routes
- [ ] Write 8 launch posts
- [ ] Add Article JSON-LD to each post
- [ ] Add journal to navigation and sitemap

### Step 17 — Deployment (Vercel)
**Tasks**:
- [ ] `npm run build` — zero errors
- [ ] `npm run type-check` — clean TypeScript
- [ ] `npm run lint` — no ESLint violations
- [ ] Deploy to Vercel
- [ ] Configure custom domain (when ready)
- [ ] Verify production build matches dev

### Step 18 — Stress & Load Testing
**Tasks**:
- [ ] All 5 instruments: 100 submissions each, varying inputs
- [ ] Edge cases: empty inputs, max length, special characters, XSS attempts
- [ ] Link audit: crawl entire site, verify zero 404s
- [ ] Browser testing: Chrome, Firefox, Safari, Edge

### Step 19 — Security Audit
**Tasks**:
- [ ] Content Security Policy headers
- [ ] XSS prevention (input sanitization)
- [ ] HTTPS enforcement
- [ ] No secrets in client bundle
- [ ] Cookie/storage audit
- [ ] Formspree endpoint protection

### Step 20 — Payment Integration (LAST)
**Tasks**:
- [ ] Finalize payment provider decision (Stripe vs Whop vs other)
- [ ] Set up seller account
- [ ] Create product listings
- [ ] Wire checkout links/embeds into product cards
- [ ] Test purchase flow end-to-end
- [ ] Configure email delivery (auto-deliver on purchase)

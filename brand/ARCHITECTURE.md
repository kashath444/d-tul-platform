# D-TUL — Scalable Architecture Specification

> Last updated: 2026-04-05
> Status: FINAL — Ready for implementation

---

## 1. Problem Statement

Current architecture uses a hardcoded `constants.ts` with static arrays for tools and products. This breaks when:
- Product count exceeds 15
- A new industry/niche is added (e.g., fintech, HR)
- Navigation needs category grouping
- Resources page needs filtering or search
- URLs need to support multiple taxonomies

---

## 2. Data Model

### 2.1 TypeScript Interfaces

```typescript
// src/data/types.ts

export interface Category {
  slug: string;            // "compliance", "fintech", "hr"
  name: string;            // "Compliance & Regulation"
  description: string;
  icon: string;            // Lucide icon name
  color: string;           // Category accent color (HEX)
}

export interface Citation {
  regulation: string;      // "FTC 16 CFR Part 425"
  section: string;         // "§425.4(a)(1)"
  url: string;             // "https://ecfr.gov/..."
  description: string;     // Plain-language summary
}

export interface Tool {
  slug: string;            // "cancel-score"
  category: string;        // → Category.slug
  name: string;            // "Cancel-Score"
  displayName: string;     // "FTC Cancel-Score Instrument"
  badge: string;           // "16 CFR Part 425"
  jurisdiction: string;    // "US" | "UK" | "EU"
  headline: string;        // Card headline
  riskStat: string;        // "$51,744 per violation"
  description: string;     // Full description
  citations: Citation[];   // Verified law references
  relatedProducts: string[]; // → Product.slug[]
  metadata: {
    title: string;         // SEO title
    description: string;   // SEO description
    keywords: string[];
  };
}

export interface Product {
  slug: string;
  category: string;        // → Category.slug
  type: "playbook" | "template" | "database" | "toolkit" | "course";
  name: string;
  price: number;
  currency: string;        // "USD"
  description: string;
  features: string[];
  jurisdiction: string;
  checkoutUrl: string;     // Whop/Stripe link (wired last)
  lastUpdated: string;     // ISO date (shown to user)
  relatedTools: string[];  // → Tool.slug[]
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  pillar: "origin" | "regulation" | "scoring" | "source-guide";
  relatedTools: string[];
  relatedProducts: string[];
  jurisdiction: string;
  publishedAt: string;     // ISO date
  updatedAt: string;       // ISO date
  excerpt: string;
  content: string;         // MDX file path or inline
  citations: Citation[];
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
}
```

### 2.2 Category Definitions

```typescript
// src/data/categories.ts

export const CATEGORIES: Category[] = [
  {
    slug: "compliance",
    name: "Compliance & Regulation",
    description: "Regulatory assessment instruments for consumer protection mandates",
    icon: "Shield",
    color: "#F59E0B"  // Amber (brand primary)
  },
  // FUTURE: uncomment when expanding
  // {
  //   slug: "fintech",
  //   name: "Fintech & Banking",
  //   description: "Payment and financial services compliance",
  //   icon: "Landmark",
  //   color: "#3B82F6"
  // },
];
```

### 2.3 Registry

```typescript
// src/data/registry.ts

import { Tool, Product, BlogPost } from './types';

export const TOOLS: Tool[] = [
  {
    slug: "cancel-score",
    category: "compliance",
    name: "Cancel-Score",
    displayName: "FTC Cancel-Score Instrument",
    badge: "16 CFR Part 425",
    jurisdiction: "US",
    // ... rest of tool data
  },
  // ... all other tools
];

export const PRODUCTS: Product[] = [
  // ... all product data
];

export const BLOG_POSTS: BlogPost[] = [
  // ... all blog post data
];

// Utility functions
export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS.find(t => t.slug === slug);
}

export function getToolsByCategory(category: string): Tool[] {
  return TOOLS.filter(t => t.category === category);
}

export function getToolsByJurisdiction(jurisdiction: string): Tool[] {
  return TOOLS.filter(t => t.jurisdiction === jurisdiction);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function getProductsByType(type: string): Product[] {
  return PRODUCTS.filter(p => p.type === type);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter(p => p.category === category);
}

export function getRelatedProducts(tool: Tool): Product[] {
  return tool.relatedProducts
    .map(slug => getProductBySlug(slug))
    .filter(Boolean) as Product[];
}

export function getRelatedTools(product: Product): Tool[] {
  return product.relatedTools
    .map(slug => getToolBySlug(slug))
    .filter(Boolean) as Tool[];
}

export function getAllJurisdictions(): string[] {
  return [...new Set(TOOLS.map(t => t.jurisdiction))];
}

export function getAllCategories(): Category[] {
  return CATEGORIES;
}
```

---

## 3. URL Architecture

### 3.1 Routes (Current + New)

| Route | Type | Source |
|---|---|---|
| `/` | Static | Homepage |
| `/tools` | Dynamic | All instruments, filterable |
| `/tools/[slug]` | Dynamic | Individual instrument page |
| `/resources` | Dynamic | All kits, filterable |
| `/resources/[slug]` | Dynamic | Individual kit detail page |
| `/methodology` | Static | Trust/transparency page |
| `/journal` | Dynamic | All blog posts |
| `/journal/[slug]` | Dynamic | Individual blog post |
| `/privacy` | Static | Privacy policy |
| `/terms` | Static | Terms of use |

### 3.2 Query Parameter Filtering

```
/tools?category=compliance       Filter by category
/tools?jurisdiction=uk           Filter by jurisdiction
/resources?type=playbook         Filter by product type
/resources?category=compliance   Filter by category
/journal?pillar=origin           Filter by content pillar
```

### 3.3 Adding a New Industry (Expansion Workflow)

1. Add category to `categories.ts`
2. Add tools/products to `registry.ts`
3. **Nothing else changes** — nav auto-updates, routes auto-work, sitemap auto-includes

---

## 4. Navigation Architecture

### 4.1 Header Structure

```
Desktop:
[D-TUL wordmark]    [Instruments ▾]  [Kits]  [Methodology]  [Journal]    [Run Assessment →]
```

### 4.2 Instruments Panel (Regulation Radar)

When "Instruments ▾" is activated, a panel slides down with:
- Left column: jurisdictions (US Federal, UK Consumer, UK Corporate, EU Consumer)
- Right column: instruments within selected jurisdiction
- Each instrument shows its regulation citation badge
- Footer: "X instruments across Y jurisdictions"

**Animation (desktop)**:
- Panel height transitions via CSS `max-height` + `opacity` (60ms ease-out)
- Instrument cards fade-in with 30ms stagger delay
- Jurisdiction pills have subtle hover scale (1.02)

**Animation (mobile)**:
- Full-screen overlay slides up from bottom (200ms ease-out)
- Jurisdictions as accordion sections
- Smooth accordion expand/collapse (150ms)
- Close: swipe down or X button

### 4.3 Auto-Population Logic

```typescript
// Navigation reads directly from registry
const jurisdictions = getAllJurisdictions();
const toolsByJurisdiction = jurisdictions.map(j => ({
  jurisdiction: j,
  tools: getToolsByJurisdiction(j),
}));
```

New tools added to registry → appear in nav automatically.

---

## 5. Resources Page

### 5.1 Filterable Catalog

Client-side filtering (React state). No backend.

```
Filter bar: [All] [Playbooks] [Templates] [Databases] [Toolkits]
Search:     [🔍 Search kits...]
Grid:       3-col desktop / 2-col tablet / 1-col mobile
```

### 5.2 Scaling Plan

| Product Count | Approach |
|---|---|
| 1–15 | Client-side filter, static data |
| 15–50 | Client-side filter, lazy-loaded data |
| 50–100 | Server-side search, indexed |
| 100+ | Database-backed, API routes, pagination |

---

## 6. Payment Architecture (Deferred — Final Priority)

### 6.1 Options Analysis

| Option | Fee | Control | Tax Handling | Trust Signal | Complexity |
|---|---|---|---|---|---|
| **Whop** | ~5-8% | Low (their checkout) | They handle | Whop brand association | Very low |
| **Stripe Checkout** | 2.9% + $0.30 | High (your branded checkout) | YOU handle | YOUR brand only | Medium |
| **Stripe + Tax** | 2.9% + 0.5% tax fee | High | They calculate, you file | YOUR brand only | Medium |
| **LemonSqueezy** | ~5% | Medium | They handle (MoR) | YOUR brand only | Low |
| **Self-hosted (Medusa.js)** | Stripe fees only | Total | YOU handle everything | Total authority | Very high |

### 6.2 Recommendation

For **full authority + full profit + simplest path**:

**Phase 1 (Launch)**: Stripe Checkout
- You own the entire checkout experience
- Your brand on every page — no "Powered by Whop" branding
- 2.9% + $0.30 per transaction (lowest fees)
- Stripe handles PCI compliance
- Custom checkout page at your domain
- Instant payouts to your bank

**Phase 2 (Scale)**: Stripe + Stripe Tax
- Add Stripe Tax when selling internationally
- Automates VAT/GST calculation
- +0.5% per transaction for tax automation

**Note**: Whop remains viable if you prefer zero tax handling complexity. The decision is: lower fees + full brand authority (Stripe) vs. convenience + marketplace exposure (Whop). This decision is deferred until all prior steps are complete.

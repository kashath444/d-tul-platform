import { Tool, Product, BlogPost, Category } from "./types";
import { CATEGORIES } from "./categories";

export const TOOLS: Tool[] = [
  {
    slug: "cancel-score",
    category: "compliance",
    name: "Cancel-Score",
    displayName: "FTC Cancel-Score Instrument",
    badge: "16 CFR Part 425",
    jurisdiction: "US",
    headline: "Negative Option Rule Scanner",
    riskStat: "$51,744 per violation",
    description: "DIAGNOSTIC: Instantly identify if your subscription cancellation flow violates 16 CFR Part 425. High-precision mapping of forced retention hurdles and consent failures.",
    citations: [
      {
        regulation: "Negative Option Rule",
        section: "16 CFR Part 425",
        url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-425",
        description: "Regulates cancellation mechanics, consent gathering, and auto-renewal disclosures."
      }
    ],
    relatedProducts: ["ftc-same-ease"],
    metadata: {
      title: "Cancel-Score | FTC Compliance Instrument",
      description: "Assess your subscription cancellation flow strictly against 16 CFR Part 425.",
      keywords: ["ftc", "click to cancel", "16 CFR Part 425", "compliance", "instrument"]
    }
  },
  {
    slug: "review-guard",
    category: "compliance",
    name: "ReviewGuard",
    displayName: "UK DMCCA Review Instrument",
    badge: "DMCCA c.13, Sch 20",
    jurisdiction: "UK",
    headline: "DMCCA Review Authenticity Audit",
    riskStat: "Up to 10% global turnover",
    description: "DIAGNOSTIC: Audit your review collection systems against the UK DMCCA 2024. Detect suppressed negative reviews and unverified endorsement risks before CMA enforcement.",
    citations: [
      {
        regulation: "DMCCA 2024",
        section: "Schedule 20",
        url: "https://www.legislation.gov.uk/ukpga/2024/13/schedule/20",
        description: "Bans fake reviews, suppressed negative reviews, and unverified endorsements."
      }
    ],
    relatedProducts: ["dmcca-review-defense"],
    metadata: {
      title: "ReviewGuard | DMCCA Compliance",
      description: "Pre-empt CMA enforcement by assessing your review collection systems.",
      keywords: ["dmcca", "fake reviews", "cma", "uk compliance"]
    }
  },
  {
    slug: "greenclaim",
    category: "compliance",
    name: "GreenClaim",
    displayName: "EU Greenwashing Instrument",
    badge: "Directive (EU) 2024/825",
    jurisdiction: "EU",
    headline: "Environmental Claim Substantiation",
    riskStat: "Ban on unverifiable claims",
    description: "DIAGNOSTIC: Screen your environmental assertions against EU Directive 2024/825. Identify 'greenwashing' terms that lack official substantiation in 27 member states.",
    citations: [
      {
        regulation: "Directive (EU) 2024/825",
        section: "Empowering Consumers",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32024L0825",
        description: "Bans generic environmental impact claims such as 'green', 'eco-friendly', unless officially recognized."
      }
    ],
    relatedProducts: ["eu-greenwashing-terms"],
    metadata: {
      title: "GreenClaim | EU Greenwashing Directive Screen",
      description: "Screen your marketing copy against the EU's 2024/825 directive.",
      keywords: ["eu greenwashing", "directive 2024/825", "sustainability claims"]
    }
  },
  {
    slug: "subtrap",
    category: "compliance",
    name: "SubTrap",
    displayName: "UK DMCCA Subscription Instrument",
    badge: "DMCCA c.13, Pt 4 Ch 2",
    jurisdiction: "UK",
    headline: "Subscription Contract Audit",
    riskStat: "Direct right to cancel + refunds",
    description: "DIAGNOSTIC: Measure your billing and renewal notice protocol against new UK cooled-off period mandates. Lock down your compliance architecture for recurring revenue.",
    citations: [
      {
        regulation: "DMCCA 2024",
        section: "Part 4 Chapter 2",
        url: "https://www.legislation.gov.uk/ukpga/2024/13/part/4/chapter/2",
        description: "Mandates clear initial information, cooling-off periods, and explicit renewal notices."
      }
    ],
    relatedProducts: ["uk-subtrap-legal"],
    metadata: {
      title: "SubTrap | DMCCA Subscription Check",
      description: "Verify your recurring billing and renewal notice protocol.",
      keywords: ["dmcca subscriptions", "cma", "cooling off period", "uk subscriptions"]
    }
  },
  {
    slug: "director-check",
    category: "compliance",
    name: "Director-Check",
    displayName: "UK ECCTA IDV Instrument",
    badge: "ECCTA 2023",
    jurisdiction: "UK",
    headline: "Companies House ID Verification",
    riskStat: "Criminal prosecution",
    description: "Evaluates readiness for the mandated identity verification procedures for UK company directors.",
    citations: [
      {
        regulation: "ECCTA 2023",
        section: "Identity verification",
        url: "https://www.legislation.gov.uk/ukpga/2023/56",
        description: "Requires all new and existing directors to verify their identity with Companies House."
      }
    ],
    relatedProducts: [],
    metadata: {
      title: "Director-Check | ECCTA Readiness",
      description: "Assess corporate preparedness for the IDV mandates.",
      keywords: ["eccta 2023", "companies house identity verification", "uk directors"]
    }
  }
];

export const PRODUCTS: Product[] = [
  {
    slug: "ftc-same-ease",
    category: "compliance",
    type: "playbook",
    name: "FTC Same-Ease Implementation Playbook",
    headline: "Deterministic Click-to-Cancel Blueprint",
    price: 49,
    currency: "USD",
    description: "A high-fidelity technical manual for resolving 16 CFR Part 425 failures. This playbook translates global 'Same-Ease' mandates into binary engineering requirements, eliminating the structural risk of forced-retention dark patterns. Stop guessing and start executing with mathematical certainty.",
    features: ["Drop-in Cancellation Logic", "Dark Pattern UI Audit", "Consent Logging Protocol"],
    jurisdiction: "US",
    checkoutUrl: "#",
    lastUpdated: "2026-03-01",
    relatedTools: ["cancel-score"],
    metadata: {
      title: "FTC Same-Ease Playbook | D-TUL",
      description: "Technical instructions for compliant subscription mechanics.",
      keywords: []
    }
  },
  {
    slug: "dmcca-review-defense",
    category: "compliance",
    type: "playbook",
    name: "CMA Review Defense Kit",
    headline: "Review Authenticity System-Hardening Kit",
    price: 89,
    currency: "USD",
    description: "Strategic implementation guide for the UK DMCCA 2024. Provides technical specifications for review verification, disclosure hierarchies, and suppression-prevention logic to ensure your platform meets CMA standards for trust and authenticity.",
    features: ["Review Verification Logic", "Statutory Disclosure Templates", "Audit Log Schema"],
    jurisdiction: "UK",
    checkoutUrl: "#",
    lastUpdated: "2026-03-15",
    relatedTools: ["review-guard"],
    metadata: {
      title: "CMA Review Defense Kit | D-TUL",
      description: "System-hardening for review authenticity and DMCCA compliance.",
      keywords: []
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "the-deterministic-shift",
    title: "The Deterministic Shift: Beyond Probabilistic Compliance",
    pillar: "origin",
    relatedTools: ["cancel-score"],
    relatedProducts: ["ftc-same-ease"],
    jurisdiction: "GLOBAL",
    publishedAt: "2026-04-06",
    updatedAt: "2026-04-06",
    excerpt: "Probabilistic AI models possess an inherent 'Hallucination Gap' when applied to regulatory compliance. Why Certainty at Scale requires logic, not probability.",
    image: "/blog_hallucination_gap.png",
    citations: [
      { regulation: "D-TUL Standards", section: "V5-Aristotle", url: "#", description: "The foundational mandate for logic-first regulatory engineering." }
    ],
    metadata: { title: "Deterministic Compliance vs AI Hallucination | D-TUL", description: "Why probabilistic AI fails at regulatory compliance and how D-TUL solves it.", keywords: ["deterministic compliance", "ai hallucination", "legal tech", "aristotle pivot"] }
  },
  {
    slug: "clinical-precision-16-cfr-425",
    title: "Clinical Precision: Mapping 16 CFR §425 Logic Gates",
    pillar: "regulation",
    relatedTools: ["cancel-score"],
    relatedProducts: ["ftc-same-ease"],
    jurisdiction: "US",
    publishedAt: "2026-03-24",
    updatedAt: "2026-03-24",
    excerpt: "The FTC's 'Click-to-Cancel' mandate is a technical specification masquerading as law. Here is how we map it into binary certainty.",
    image: "/blog_logic_gates.png",
    citations: [
      { regulation: "Negative Option Rule", section: "16 CFR Part 425", url: "#", description: "Bans forced retention flows without prior explicit consent." }
    ],
    metadata: { title: "Click-to-Cancel Compliance (16 CFR 425) | D-TUL", description: "Technical deconstruction of the FTC Negative Option Rule into deterministic logic gates.", keywords: ["ftc", "click to cancel", "16 cfr 425", "negative option rule"] }
  },
  {
    slug: "zero-server-sovereignty",
    title: "Zero-Server Sovereignty: The Privacy Manifesto",
    pillar: "origin",
    relatedTools: [],
    relatedProducts: [],
    jurisdiction: "GLOBAL",
    publishedAt: "2026-04-06",
    updatedAt: "2026-04-06",
    excerpt: "Transmitting self-assessment data to a third-party server creates a discoverable record of known vulnerabilities. Why D-TUL runs entirely natively.",
    image: "/blog_zero_server.png",
    citations: [
      { regulation: "D-TUL Standards", section: "V5-Aristotle", url: "#", description: "The foundational mandate for logic-first regulatory engineering." }
    ],
    metadata: { title: "Zero-Server Compliance Architecture | D-TUL", description: "Protect your data sovereignty with native, private diagnostic instruments.", keywords: ["private compliance", "data sovereignty", "zero-server", "security"] }
  },
  {
    slug: "statutory-lineage-to-code",
    title: "Statutory Lineage: From Legislation to Boolean Gates",
    pillar: "source-guide",
    relatedTools: ["review-guard", "subtrap"],
    relatedProducts: ["dmcca-review-defense"],
    jurisdiction: "GLOBAL",
    publishedAt: "2026-04-06",
    updatedAt: "2026-04-06",
    excerpt: "Every risk exposure flagged by D-TUL is accompanied by its direct statutory lineage. Eliminating the need for primary source research through deterministic mapping.",
    image: "/blog_statutory_lineage.png",
    citations: [
      { regulation: "DMCCA 2024", section: "Schedule 20", url: "#", description: "Prohibited commercial practices regarding reviews." },
      { regulation: "GDPR", section: "Article 25", url: "#", description: "Data protection by design and by default." }
    ],
    metadata: { title: "Statutory Lineage to Code Mapping | D-TUL", description: "How D-TUL maps raw legislation directly into executable logic gates.", keywords: ["statutory lineage", "legal engineering", "dmcca", "gdpr"] }
  },
  {
    slug: "regulatory-drift-monitoring",
    title: "Regulatory Drift: Managing Entropy in Production",
    pillar: "scoring",
    relatedTools: ["cancel-score", "review-guard"],
    relatedProducts: ["ftc-same-ease", "dmcca-review-defense"],
    jurisdiction: "GLOBAL",
    publishedAt: "2026-04-06",
    updatedAt: "2026-04-06",
    excerpt: "Real-time compliance intelligence and drift neutralization.",
    image: "/blog_regulatory_drift.png",
    citations: [
      { regulation: "D-TUL V5 Protocol", section: "Monitoring Mandate", url: "#", description: "Requirement for real-time deterministic verification of all statutory gates." }
    ],
    metadata: { title: "Regulatory Drift Monitoring | D-TUL", description: "Real-time compliance intelligence and drift neutralization.", keywords: ["regulatory drift", "compliance as code", "ci/cd", "monitoring"] }
  }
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

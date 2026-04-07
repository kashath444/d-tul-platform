export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Citation {
  regulation: string;
  section: string;
  url: string;
  description: string;
}

export interface Tool {
  slug: string;
  category: string;
  name: string;
  displayName: string;
  badge: string;
  jurisdiction: string;
  headline: string;
  riskStat: string;
  description: string;
  citations: Citation[];
  relatedProducts: string[];
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Product {
  slug: string;
  category: string;
  type: "playbook" | "template" | "database" | "toolkit" | "course";
  name: string;
  headline: string;
  price: number;
  currency: string;
  description: string;
  features: string[];
  jurisdiction: string;
  checkoutUrl: string;
  lastUpdated: string;
  relatedTools: string[];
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
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  content?: string;
  image?: string;
  citations: Citation[];
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
}

"use client";

import { use } from "react";
import { PRODUCTS } from "@/data/registry";
import { KitRegistryCard } from "@/components/KitRegistryCard";
import { FolderGit2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function KitsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = use(props.searchParams);
  const selectedType = typeof searchParams.type === 'string' ? searchParams.type : undefined;
  
  const displayProducts = selectedType 
    ? PRODUCTS.filter(p => p.type === selectedType)
    : PRODUCTS;
    
  const types = Array.from(new Set(PRODUCTS.map(p => p.type)));

  return (
    <div className="bg-[#0f1115] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="mb-24 border-b border-white/5 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block border border-brand-crimson/30 text-brand-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] mb-8">
              Asset Inventory
            </div>
            <h1 className="text-4xl md:text-6xl text-white font-light tracking-[0.2em] uppercase mb-8 leading-tight">
              Resource <br /><span className="text-brand-crimson font-normal">Registry.</span>
            </h1>
            <p className="text-text-secondary text-xl md:text-2xl font-light leading-relaxed max-w-3xl">
              High-fidelity blueprints, statutory databases, and legal modules engineered for deterministic compliance. We translate regulatory <span className="text-white font-medium">&quot;Opinion&quot;</span> into deployable <span className="text-brand-crimson font-medium">&quot;Infrastructure.&quot;</span>
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Panel: Type Filter */}
          <div 
            data-track-view="asset-classifier"
            className="w-full lg:w-1/4 lg:sticky lg:top-32 border border-border-default bg-surface-raised p-6"
          >
            <h3 className="font-mono text-sm tracking-widest text-text-muted mb-6 uppercase flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-brand-crimson" />
              Asset Classifier
            </h3>
            
            <div className="space-y-2">
              <Link
                href="/resources"
                className={`block py-2 px-3 text-sm transition-colors border-l-2 ${!selectedType ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
              >
                Whole Registry
              </Link>
              {types.map(t => (
                <Link
                  key={t}
                  href={`/resources?type=${t.toLowerCase()}`}
                  className={`block py-2 px-3 text-sm transition-colors border-l-2 uppercase ${selectedType === t.toLowerCase() ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
                >
                  {t}s
                </Link>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-border-subtle">
              <p className="text-xs text-text-muted font-mono">
                {displayProducts.length} ASSETS LOGGED
              </p>
            </div>
          </div>

          {/* Right Panel: Kit Cards */}
          <div 
            data-track-view="kit-registry"
            className="w-full lg:w-3/4"
          >
            {displayProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayProducts.map((kit) => (
                  <KitRegistryCard key={kit.slug} kit={kit} />
                ))}
              </div>
            ) : (
              <div className="p-12 text-center border dashed border-border-subtle">
                <p className="text-text-muted">No kits currently available in this repository wing.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

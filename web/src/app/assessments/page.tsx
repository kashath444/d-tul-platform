"use client";

import { use } from "react";
import { TOOLS, getAllJurisdictions } from "@/data/registry";
import { InstrumentStrip } from "@/components/InstrumentStrip";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function InstrumentsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = use(props.searchParams);
  const selectedJurisdiction = typeof searchParams.jurisdiction === 'string' ? searchParams.jurisdiction : undefined;
  
  const displayTools = selectedJurisdiction 
    ? TOOLS.filter(t => t.jurisdiction.toLowerCase() === selectedJurisdiction.toLowerCase())
    : TOOLS;
    
  const jurisdictions = getAllJurisdictions();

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
              Diagnostic Radar
            </div>
            <h1 className="text-4xl md:text-6xl text-white font-light tracking-[0.2em] uppercase mb-8 leading-tight">
              Compliance <br /><span className="text-brand-crimson font-normal">Diagnostics.</span>
            </h1>
            <p className="text-text-secondary text-xl md:text-2xl font-light leading-relaxed max-w-3xl">
              Every business begins with an audit. Use our <span className="text-white font-medium">Diagnostic Assessments</span> to identify regulatory friction within your technical stack. If risks are detected, acquire the corresponding <span className="text-brand-crimson font-semibold">Premium Resource</span> to resolve them.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Panel: Jurisdiction Filter */}
          <div className="w-full lg:w-1/4 lg:sticky lg:top-32 border border-border-default bg-surface-raised p-6">
            <h3 className="font-mono text-sm tracking-widest text-text-muted mb-6 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-crimson" />
              Jurisdiction Radar
            </h3>
            
            <div className="space-y-2">
              <Link
                href="/assessments"
                className={`block py-2 px-3 text-sm transition-colors border-l-2 ${!selectedJurisdiction ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
              >
                Global (All)
              </Link>
              {jurisdictions.map(j => (
                <Link
                  key={j}
                  href={`/assessments?jurisdiction=${j.toLowerCase()}`}
                  className={`block py-2 px-3 text-sm transition-colors border-l-2 ${selectedJurisdiction === j.toLowerCase() ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
                >
                  {j}
                </Link>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-border-subtle">
              <p className="text-xs text-text-muted font-mono uppercase tracking-[0.2em]">
                {displayTools.length} MODULES FOUND
              </p>
            </div>
          </div>

          {/* Right Panel: Instrument Strips */}
          <div className="w-full lg:w-3/4">
            {displayTools.length > 0 ? (
              <div className="space-y-4">
                {displayTools.map((tool, index) => (
                  <InstrumentStrip key={tool.slug} tool={tool} index={index} />
                ))}
              </div>
            ) : (
              <div className="p-12 text-center border dashed border-border-subtle">
                <p className="text-text-muted text-sm font-mono uppercase tracking-widest">No assessments currently active for this query.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

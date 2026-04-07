"use client";

import React from "react";
import { Tool } from "@/data/types";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function InstrumentStrip({ tool, index }: { tool: Tool; index: number }) {
  const idStr = `INST-${String(index + 1).padStart(3, '0')}`;

  return (
    <Link 
      href={`/assessments/${tool.slug}`} 
      data-track={`instrument:${tool.slug}`}
      className="block relative group overflow-hidden bg-[#16181D]/80 border border-white/5 mb-4 hover:border-white/20 transition-all duration-300"
    >
      
      {/* 2px active left border */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-transparent group-hover:bg-brand-crimson transition-colors" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between p-8">
        {/* Left: ID */}
        <div className="w-full md:w-1/6 font-mono font-medium text-xs tracking-widest text-brand-crimson mb-2 md:mb-0">
          {idStr}
        </div>
        
        {/* Center: Details */}
        <div className="w-full md:w-3/6 pr-4">
          <h3 className="font-display font-medium uppercase tracking-tighter text-2xl lg:text-3xl text-white mb-2 group-hover:text-brand-crimson transition-colors leading-[0.95]">
            {tool.name}
          </h3>
          <p className="text-[11px] font-mono text-brand-crimson uppercase tracking-[0.2em] mb-4 font-medium opacity-80">
            {tool.headline} · {tool.jurisdiction}
          </p>
          <p className="text-sm text-white/40 font-normal leading-relaxed line-clamp-2 italic border-l border-white/10 pl-6 group-hover:border-brand-crimson/30 transition-colors">
            {tool.description}
          </p>
        </div>

        {/* Right: Status & Action */}
        <div className="w-full md:w-2/6 flex items-center justify-between md:justify-end mt-6 md:mt-0 gap-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-crimson opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-crimson"></span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">Scanning</span>
          </div>
          <ArrowRight className="text-text-muted group-hover:text-white transition-colors h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}

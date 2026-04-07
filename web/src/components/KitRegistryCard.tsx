"use client";

import React from "react";
import { Product } from "@/data/types";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export function KitRegistryCard({ kit }: { kit: Product }) {
  return (
    <div 
      data-track={`kit:${kit.slug}`}
      className="bg-[#16181D]/80 border border-white/5 p-6 hover:bg-[#1A1C23] hover:border-white/20 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute top-6 right-6 w-1 h-1 rounded-full bg-brand-crimson/50 group-hover:bg-brand-crimson transition-all" />
      
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-crimson">
            {kit.type}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-dim opacity-40">
            {kit.slug.toUpperCase()}
          </span>
        </div>
        
        <h3 className="font-display font-light text-white text-3xl lg:text-4xl uppercase tracking-tighter mb-2 group-hover:text-brand-crimson transition-colors leading-[0.95]">
          {kit.name}
        </h3>
        <p className="text-brand-crimson font-mono text-[11px] uppercase tracking-[0.2em] mb-8 font-medium">
          {kit.headline}
        </p>

        <p className="text-sm text-white/40 leading-relaxed font-normal mb-10 line-clamp-4 italic border-l border-white/10 pl-6 group-hover:border-brand-crimson/30 transition-colors">
          {kit.description}
        </p>

        <div className="space-y-4 mb-12 pt-8 border-t border-white/5">
          {kit.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-crimson/60" />
              <span className="text-xs font-mono text-white/80 uppercase tracking-widest">{feature}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10 text-[10px] font-mono text-text-muted">
          <div className="bg-white/5 p-4 border border-white/5 relative overflow-hidden group/box">
            <div className="absolute top-0 left-0 w-[1px] h-full bg-brand-crimson opacity-0 group-hover/box:opacity-100 transition-opacity" />
            <span className="block uppercase tracking-widest opacity-40 mb-2">Jurisdiction</span>
            <span className="text-white uppercase tracking-[0.2em] font-medium">{kit.jurisdiction}</span>
          </div>
          <div className="bg-white/5 p-4 border border-white/5 relative overflow-hidden group/box">
            <div className="absolute top-0 left-0 w-[1px] h-full bg-brand-crimson opacity-0 group-hover/box:opacity-100 transition-opacity" />
            <span className="block uppercase tracking-widest opacity-40 mb-2">Audit Sync</span>
            <span className="text-white uppercase tracking-[0.2em] font-medium">{kit.lastUpdated}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="text-xl font-mono text-white">
          ${kit.price}
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 bg-transparent border border-white/20 text-white font-mono text-[10px] uppercase tracking-widest py-3 px-6 hover:border-brand-crimson hover:bg-brand-crimson/10 transition-all"
        >
          <Lock className="w-3 h-3 text-brand-crimson" />
          <span>Acquire</span>
        </motion.button>
      </div>
    </div>
  );
}

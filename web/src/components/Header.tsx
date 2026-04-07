"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, User, LogOut } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useSession, signIn, signOut } from "next-auth/react";

export function Header() {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-[#0f1115]/80 backdrop-blur-md border-b border-white/[0.03]">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-12 h-20 flex items-center justify-between">
          
          <Link href="/" className="font-display font-light text-xl tracking-[0.2em] text-white flex items-center gap-3">
            <span className="text-brand-crimson font-mono font-bold text-lg leading-none">/</span>
            D-TUL
          </Link>

          <nav className="hidden md:flex items-center gap-12">
            <div className="relative group h-20 flex items-center">
              <Link href="/assessments" className="flex items-center gap-1 text-[10px] font-mono tracking-[0.25em] uppercase text-text-muted group-hover:text-white transition-colors">
                ASSESSMENTS
              </Link>
              
              <div className="absolute top-20 left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 w-64 z-50">
                <div className="bg-[#16181D]/95 backdrop-blur-xl border border-white/5 p-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-brand-crimson/50 to-transparent" />
                  <div className="space-y-4">
                    <Link href="/assessments" className="block text-xs font-mono uppercase tracking-widest text-white hover:text-brand-crimson transition-colors pb-4 border-b border-white/5">
                      View All Modules
                    </Link>
                    {CATEGORIES.map(c => (
                      <Link key={c.slug} href={`/assessments?category=${c.slug}`} className="block text-[11px] font-mono uppercase tracking-widest text-text-muted hover:text-white transition-colors">
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <Link href="/resources" className="h-20 flex items-center text-[10px] font-mono tracking-[0.25em] uppercase text-text-muted hover:text-white transition-colors">
              RESOURCES
            </Link>
            <Link href="/trust" className="h-20 flex items-center text-[10px] font-mono tracking-[0.25em] uppercase text-text-muted hover:text-white transition-colors">
              TRUST
            </Link>
            <Link href="/journal" className="h-20 flex items-center text-[10px] font-mono tracking-[0.25em] uppercase text-text-muted hover:text-white transition-colors">
              JOURNAL
            </Link>
            <Link href="/agents" className="h-20 flex items-center text-[10px] font-mono tracking-[0.25em] uppercase text-text-muted hover:text-brand-crimson transition-colors">
              AGENTS
            </Link>
          </nav>

          <div className="hidden md:flex items-center h-20 gap-6">
            {status === "authenticated" ? (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 group cursor-default">
                  <User className="w-3.5 h-3.5 text-text-muted group-hover:text-brand-crimson transition-colors" />
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-text-muted group-hover:text-white transition-colors">
                    {session.user?.name || "Verified ID"}
                  </span>
                </div>
                <button 
                  onClick={() => signOut()}
                  className="flex items-center gap-2 text-text-muted hover:text-brand-crimson transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-mono tracking-[0.2em] uppercase">Exit</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn()}
                className="flex items-center gap-3 group px-6 py-2 border border-white/5 hover:border-brand-crimson/50 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-crimson/40 animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/70 group-hover:text-brand-crimson transition-colors">Client Login</span>
              </button>
            )}
            
            <Link href="/assessments" className="flex items-center gap-3 group px-6 py-2 bg-brand-crimson/10 border border-brand-crimson/30 hover:bg-brand-crimson/20 transition-all duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-crimson group-hover:scale-125 transition-transform" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white">Engage Protocol</span>
            </Link>
          </div>

          <button 
            className="md:hidden text-text-muted hover:text-white p-2 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0f1115] flex flex-col pointer-events-auto">
          <div className="flex justify-between items-center p-8 border-b border-white/5">
            <Link href="/" className="font-display font-light text-xl tracking-[0.2em] text-white flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
              <span className="text-brand-crimson font-mono font-bold text-lg leading-none">/</span>
              D-TUL
            </Link>
            <button onClick={() => setMobileMenuOpen(false)} className="text-text-muted hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-8 flex flex-col gap-10 mt-8">
            <Link href="/assessments" onClick={() => setMobileMenuOpen(false)} className="text-xl font-mono uppercase tracking-[0.2em] text-white">Assessments</Link>
            <Link href="/resources" onClick={() => setMobileMenuOpen(false)} className="text-xl font-mono uppercase tracking-[0.2em] text-white">Resources</Link>
            <Link href="/trust" onClick={() => setMobileMenuOpen(false)} className="text-xl font-mono uppercase tracking-[0.2em] text-white">Trust</Link>
            <Link href="/journal" onClick={() => setMobileMenuOpen(false)} className="text-xl font-mono uppercase tracking-[0.2em] text-white">Journal</Link>
            <Link href="/agents" onClick={() => setMobileMenuOpen(false)} className="text-xl font-mono uppercase tracking-[0.2em] text-brand-crimson">Agents</Link>
            
            <div className="mt-12 pt-12 border-t border-white/5">
              <Link href="/assessments" onClick={() => setMobileMenuOpen(false)} className="inline-flex items-center gap-3 px-8 py-4 border border-brand-crimson/30 hover:border-brand-crimson transition-colors">
                <span className="w-2 h-2 rounded-full bg-brand-crimson animate-pulse" />
                <span className="font-mono text-xs text-white uppercase tracking-[0.2em]">Run Assessment</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

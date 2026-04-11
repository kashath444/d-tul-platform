"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Scale, Binary, Zap } from "lucide-react";
import { useState } from "react";
import { analytics } from "@/lib/analytics/tracker";

export default function Home() {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (waitlistEmail) {
      analytics.track("form", { type: "waitlist_entry" }, "home_waitlist");
      setWaitlistSubmitted(true);
      setWaitlistEmail("");
    }
  };

  return (
    <main className="bg-[#0f1115] min-h-screen relative overflow-x-hidden flex flex-col justify-center">
      
      {/* Orbital Background — Refined & Stabilized */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Primary orbit — large, extremely slow rotation */}
        <motion.div 
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[5%] w-[1500px] h-[1500px] rounded-full border border-white/[0.05]"
        />
        {/* Secondary orbit — counter-rotate, very subtle pulse */}
        <motion.div 
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[-10%] w-[1200px] h-[1200px] rounded-full border border-brand-crimson/[0.04]"
        />
        {/* Horizontal scan line — subtle sweep */}
        <motion.div
          animate={{ y: ["-10%", "110%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
        />
      </div>

      {/* --- HERO SECTION --- */}
      <div className="min-h-[90vh] flex flex-col justify-center max-w-[1400px] mx-auto w-full px-8 lg:px-12 relative z-10 text-center">
        
        <div className="flex flex-col items-center">
          
          <h1 className="flex flex-col tracking-[0.1em] font-light leading-[1.3] mb-12">
            <span className="text-white text-4xl md:text-5xl lg:text-7xl tracking-[0.2em] font-display uppercase italic">
              &quot;LAW IS REASON, 
            </span>
            <span className="text-brand-crimson text-4xl md:text-5xl lg:text-7xl tracking-[0.15em] font-normal mt-4 uppercase italic">
              FREE FROM PASSION.&quot;
            </span>
          </h1>

          <div className="font-mono text-[10px] text-text-muted space-y-4 mb-16 tracking-[0.3em] uppercase flex flex-col items-center max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-brand-crimson animate-pulse" />
              CERTAINTY AT SCALE.
            </div>
            <p className="text-text-secondary normal-case tracking-widest leading-loose font-light md:text-sm">
              Stop sacrificing business velocity for compliance. We map regulatory complexity into streamlined, deterministic workflows, accelerating your core operations while mitigating structural risks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/assessments" 
              data-track="hero_run_assessment"
              className="group relative inline-flex items-center justify-center px-12 py-5 bg-transparent border border-white/10 hover:border-brand-crimson transition-all duration-300"
            >
              <div className="absolute inset-0 bg-brand-crimson/0 group-hover:bg-brand-crimson/5 transition-colors" />
              <span className="font-mono text-xs text-white uppercase tracking-[0.2em] relative z-10 flex items-center gap-3">
                Run Assessment 
                <ArrowRight className="w-4 h-4 text-white group-hover:text-brand-crimson transition-colors" />
              </span>
            </Link>
            
            <Link 
              href="/trust" 
              data-track="hero_trust_model"
              className="group inline-flex items-center justify-center px-12 py-5 bg-transparent border border-white/5 hover:border-white/20 transition-all duration-300"
            >
              <span className="font-mono text-xs text-text-muted group-hover:text-white uppercase tracking-[0.2em] transition-colors">
                The Trust Model
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* --- WHAT WE DO: BUSINESS MODEL CLARITY --- */}
      <section className="py-32 relative z-10 border-t border-white/5 bg-gradient-to-b from-[#0B0C0E] to-[#0f1115]">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          
          <div className="text-center mb-24">
            <h2 className="text-white text-3xl md:text-4xl font-display uppercase tracking-[0.2em] font-light mb-8">
              The Architecture of <span className="text-brand-crimson">Certainty.</span>
            </h2>
            <p className="text-text-secondary text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto">
              D-TUL is an engineering-first compliance platform. We provide the diagnostic tools to identify exposure and the standard operating procedures to resolve it securely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Diagnostic Assessment */}
            <div className="bg-[#16181D]/40 p-10 border border-white/5 hover:border-brand-crimson/30 transition-all group">
              <div className="flex items-center gap-4 mb-6">
                <Binary className="w-6 h-6 text-brand-crimson" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">Phase 01: Diagnostic</span>
              </div>
              <h3 className="text-white text-2xl font-display uppercase tracking-widest mb-4">Assessments</h3>
              <p className="text-text-secondary font-light leading-loose mb-8">
                Identify risk across your operational footprint instantly. Our diagnostic engine evaluates your workflows against current mandates, delivering actionable exposure reports.
              </p>
              <Link href="/assessments" data-track="card_run_assessment" className="text-brand-crimson font-mono text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                Run Assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Implementation Resources */}
            <div className="bg-[#16181D]/40 p-10 border border-white/5 hover:border-white/20 transition-all group">
              <div className="flex items-center gap-4 mb-6">
                <ShieldCheck className="w-6 h-6 text-white" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">Phase 02: Implementation</span>
              </div>
              <h3 className="text-white text-2xl font-display uppercase tracking-widest mb-4">Standardized Frameworks</h3>
              <p className="text-text-secondary font-light leading-loose mb-8">
                Deploy operational fixes. From technical configurations to policy frameworks, access professional-grade assets designed to securely resolve identified vulnerabilities.
              </p>
              <Link href="/resources" data-track="card_browse_resources" className="text-white font-mono text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                Browse Resources <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* --- AGENT WAITLIST SECTION (After Premium Resources) --- */}
          <div className="mb-32 bg-gradient-to-br from-[#16181D]/60 to-[#1a1015]/40 p-10 md:p-16 border border-brand-crimson/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-crimson/40 to-transparent" />
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-brand-crimson/[0.03] blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-left">
                <div className="inline-block border border-brand-crimson/30 text-brand-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] mb-6">
                  <Zap className="w-3 h-3 inline mr-2" />
                  Phase 03: Autonomous
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-display uppercase tracking-widest mb-4">
                  Automated<br />
                  <span className="text-brand-crimson">Compliance Agents.</span>
                </h3>
                <p className="text-text-secondary font-light leading-relaxed max-w-lg">
                  Beyond static monitoring. We are engineering intelligent agents designed to securely integrate with your infrastructure to detect regulatory drift in real-time. Join the waitlist for priority access.
                </p>
                <p className="mt-4 text-[10px] font-mono text-text-muted uppercase tracking-[0.2em]">
                  Priority Access: Q3 2026 Batch
                </p>
              </div>
              
              <div className="w-full lg:w-auto shrink-0">
                {waitlistSubmitted ? (
                  <div className="text-center py-8 px-12 border border-brand-crimson/20 bg-brand-crimson/5">
                    <p className="text-brand-crimson font-mono text-sm uppercase tracking-widest">Registered.</p>
                    <p className="text-text-muted text-xs mt-2">You will be notified.</p>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="email" 
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="Enter email" 
                      required
                      className="bg-[#0f1115] border border-white/10 px-6 py-4 w-full sm:w-72 text-white font-mono text-xs placeholder:text-text-dim focus:outline-none focus:border-brand-crimson transition-colors"
                    />
                    <button 
                      type="submit"
                      className="bg-white text-black px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-brand-crimson hover:text-white transition-all w-full sm:w-auto overflow-hidden relative group"
                    >
                      <span className="relative z-10">Join Waitlist</span>
                      <div className="absolute inset-0 bg-brand-crimson translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left border-t border-white/5 pt-24 pb-12">
            <div className="flex flex-col gap-4">
              <Binary className="w-8 h-8 text-brand-crimson mb-2" />
              <h4 className="text-white font-mono uppercase tracking-[0.15em] text-sm">Deterministic Workflows</h4>
              <p className="text-text-muted text-sm leading-relaxed">Every assessment maps to specific statutory requirements. No estimates, no black-box AI algorithms—just clear, logic-based regulatory mapping.</p>
            </div>
            <div className="flex flex-col gap-4">
              <ShieldCheck className="w-8 h-8 text-brand-crimson mb-2" />
              <h4 className="text-white font-mono uppercase tracking-[0.15em] text-sm">Verifiable Citations</h4>
              <p className="text-text-muted text-sm leading-relaxed">Every identified risk traces back directly to published legislation, allowing your engineering and operational teams to verify exposure independently.</p>
            </div>
            <div className="flex flex-col gap-4">
              <Scale className="w-8 h-8 text-brand-crimson mb-2" />
              <h4 className="text-white font-mono uppercase tracking-[0.15em] text-sm">Operational Precision</h4>
              <p className="text-text-muted text-sm leading-relaxed">Streamlined diagnostic outputs provide exact structural awareness, allowing you to prioritize workflows and deploy remedies efficiently.</p>
            </div>
          </div>

          <div className="mt-20">
            <p className="font-mono text-sm text-text-muted uppercase tracking-[0.15em] mb-8">Ready to test the framework?</p>
            <Link 
              href="/assessments" 
              data-track="bottom_explore_assessments"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-mono text-sm uppercase tracking-[0.2em] hover:bg-brand-crimson hover:text-white transition-all duration-300"
            >
              Explore Assessments
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

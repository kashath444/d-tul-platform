"use client";

import { Shield, Target, Activity, Binary, Brain, Scale, BookOpen, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function MethodologyPage() {
  return (
    <main className="bg-[#0f1115] min-h-screen relative overflow-hidden">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(var(--brand-crimson) 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}></div>

      <div className="max-w-5xl mx-auto px-8 lg:px-12 py-32 relative z-10">
        
        <header className="mb-32 border-b border-white/5 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block border border-brand-crimson/30 text-brand-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] mb-8">
              The Standard of Proof
            </div>
            <h1 className="text-4xl md:text-6xl text-white font-light tracking-[0.2em] uppercase mb-8 leading-tight">
              Clinical <br /><span className="text-brand-crimson font-normal">Certainty.</span>
            </h1>
            <p className="text-text-secondary text-xl md:text-2xl font-light leading-relaxed max-w-3xl">
              Compliance is not a suggestion. It is a mathematical boundary. D-TUL replaces probabilistic guesswork with a 7-layer architecture of deterministic precision.
            </p>
          </motion.div>
        </header>

        <div className="space-y-40">
          
          {/* Layer 1: Deterministic Reality */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">01</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Binary className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Deterministic Mapping</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Beyond the &quot;Hallucination Gap&quot;</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Generic AI models are probabilistic. If you ask a standard LLM to audit your cancellation flow, it makes a statistical guess based on word patterns. This creates a <strong className="text-white font-medium">Hallucination Gap</strong> where critical legal requirements are missed.
                </p>
                <div className="bg-surface-raised p-8 border-l-2 border-brand-crimson my-8">
                  <p className="text-sm font-mono text-brand-crimson uppercase tracking-widest mb-4">Case Study: FTC 16 CFR §425</p>
                  <p className="text-white">
                    A standard AI might suggest your flow is &quot;clear and conspicuous.&quot; D-TUL ignores opinions. It checks for the existence of specific material terms within the immediate visual proximity of the consent mechanism—triggering a high-risk flag only when the statutory threshold is not mathematically met.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Layer 2: Clinical Questioning */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">02</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Brain className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Objective Inputs</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Eradicating Subjectivity</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Most compliance audits fail because the input is subjective. Questions like &quot;Is the price easy to find?&quot; produce useless data. D-TUL utilizes clinical questioning limits.
                </p>
                <p>
                  We force objective factuals: <em className="text-white italic">&quot;Is the total monthly cost displayed in a font size at least 50% of the largest heading on the page?&quot;</em> This methodology ensures that the assessment results are defensible in a court of law, not just a boardroom.
                </p>
              </div>
            </div>
          </section>

          {/* Layer 3: Statutory Lineage */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">03</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <BookOpen className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Pure Citation Traceability</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">The Source of Truth</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Every risk exposure flagged by D-TUL is accompanied by its direct statutory lineage. We don&apos;t provide &quot;expert opinions&quot;—we provide the specific paragraph and subsection of the legislative act that creates the liability.
                </p>
                <p>
                  When your legal team receives a D-TUL report, they aren&apos;t looking at a software output; they are looking at a <strong className="text-white font-medium">Regulatory Map</strong>. This reduces legal review time from weeks to hours by eliminating the need for primary source research.
                </p>
              </div>
            </div>
          </section>

          {/* Layer 4: Execution Velocity */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">04</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Zap className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Operational Acceleration</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Scaling Without Friction</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Traditional compliance is a bottleneck. D-TUL turns compliance into an <strong className="text-white font-medium">Accelerant</strong>. By automating the diagnostic phase, companies can deploy new products into high-risk markets (like UK/EU Fintech) with full structural awareness within minutes, not months.
                </p>
              </div>
            </div>
          </section>

          {/* Layer 5: Data Sovereignty */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">05</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Shield className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Immune to Discovery</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Local Logic Execution</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Transmitting vulnerability data to a server creates a discoverable trail of structural risk. D-TUL eliminates this liability. Our engine executes entirely within your browser. 
                </p>
                <p>
                  The logic is shipped to you; your data never leaves. This creates a <strong className="text-white font-medium">Discovery Barrier</strong> that prevents your compliance diagnostic from being turned against you in the event of an audit.
                </p>
              </div>
            </div>
          </section>

          {/* Layer 6: Penalty Quantification */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">06</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Scale className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Risk Valuation</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Calculated Exposure</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  We don&apos;t just say you have a &quot;risk.&quot; We quantify the exposure. Every D-TUL Assessment correlates identified vulnerabilities to the published penalty caps for that jurisdiction.
                </p>
                <p>
                  Whether it&apos;s $51,744 per violation (FTC) or 4% of global turnover (GDPR), D-TUL provides the <strong className="text-white font-medium">Financial Magnitude</strong> of the risk, allowing for rational prioritization of implementation resources.
                </p>
              </div>
            </div>
          </section>

          {/* Layer 7: Continuous Integrity */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative">
            <div className="md:col-span-1 text-6xl font-display text-white/5 select-none sticky top-32">07</div>
            <div className="md:col-span-11">
              <div className="flex items-center gap-4 mb-8">
                <Target className="w-6 h-6 text-brand-crimson" />
                <h3 className="text-white font-mono uppercase tracking-[0.3em] text-xs">Immutable Assessment State</h3>
              </div>
              <h2 className="text-3xl text-white font-light tracking-wide mb-8 uppercase">Systematic Integrity</h2>
              <div className="space-y-6 text-text-muted font-light text-lg leading-relaxed">
                <p>
                  Our system architecture isolates logic from presentation. This ensures that the aesthetic design of the platform never influences the scoring outcomes. The engine processes booleans in an isolated state-machine, ensuring that &quot;Certainty at Scale&quot; is a verifiable reality.
                </p>
              </div>
            </div>
          </section>
          
        </div>

        {/* Final CTA */}
        <section className="mt-60 py-24 border-t border-white/5 text-center">
          <h2 className="text-4xl text-white font-light tracking-widest uppercase mb-12 italic">
            Experience the <span className="text-brand-crimson">Logic.</span>
          </h2>
          <div className="flex justify-center">
            <a href="/assessments" className="group relative inline-flex items-center justify-center px-12 py-5 bg-white text-black hover:bg-brand-crimson hover:text-white transition-all duration-300">
              <span className="font-mono text-xs uppercase tracking-[0.2em] relative z-10">Run Assessment</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

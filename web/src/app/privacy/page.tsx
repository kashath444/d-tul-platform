"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const SECTIONS = [
  { id: "preamble", label: "01. Philosophical Purity" },
  { id: "sovereignty", label: "02. Architectural Sovereignty" },
  { id: "deterministic", label: "03. Deterministic Privacy" },
  { id: "isolation", label: "04. PII Isolation Protocol" },
  { id: "registry", label: "05. Statutory Registry" },
  { id: "immunity", label: "06. Third-Party Immunity" },
  { id: "shield", label: "07. The Discovery Shield" },
  { id: "audit", label: "08. Clinical Audit Protocol" },
  { id: "retention", label: "09. Zero-Persistence" },
  { id: "accountability", label: "10. Institutional Duty" },
];

export default function PrivacyPage() {
  const [activeSection, setActiveSection] = useState("preamble");
  const navRef = useRef<HTMLDivElement>(null);
  const isScrollingToRef = useRef<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry that has the highest intersection ratio
        const visibleEntry = entries.find(e => e.isIntersecting && e.intersectionRatio > 0.2);
        
        if (visibleEntry && !isScrollingToRef.current) {
          setActiveSection(visibleEntry.target.id);
          
          if (window.innerWidth < 1024 && navRef.current) {
            const activeBtn = navRef.current.querySelector(`[data-id="${visibleEntry.target.id}"]`);
            if (activeBtn) {
              activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
          }
        }
      },
      { 
        threshold: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
        rootMargin: "-20% 0px -40% 0px"
      }
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    isScrollingToRef.current = id;
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const offset = window.innerWidth < 1024 ? 140 : 180;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      
      // Clear the "isScrollingTo" flag after the animation (rough estimate)
      setTimeout(() => {
        isScrollingToRef.current = null;
      }, 800);
    }
  };

  return (
    <div className="bg-[#0f1115] min-h-screen text-text-secondary relative">
      {/* Classification Header - Anchored just below the global header */}
      <div className="border-b border-white/5 bg-[#0f1115]/95 backdrop-blur-md sticky top-20 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-white font-mono text-[10px] uppercase tracking-[0.3em] opacity-40">Classification</span>
            <span className="text-brand-amber font-mono text-[10px] uppercase tracking-[0.3em]">Restricted / Active</span>
          </div>
          <div className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
            Protocol Aristotle-V5
          </div>
        </div>
      </div>

      {/* Mobile Sticky Navigation Layer */}
      <div className="lg:hidden sticky top-[calc(5rem+4rem)] z-40 bg-[#0f1115]/98 backdrop-blur-sm border-b border-white/5">
        <div 
          ref={navRef}
          className="flex overflow-x-auto whitespace-nowrap px-6 h-14 items-center gap-8 no-scrollbar scroll-smooth"
        >
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              data-id={section.id}
              onClick={() => scrollTo(section.id)}
              className={`font-mono text-[9px] uppercase tracking-widest transition-all duration-300 flex-shrink-0 h-full border-b-2 ${
                activeSection === section.id 
                  ? "text-brand-amber border-brand-amber" 
                  : "text-white/30 border-transparent"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24 flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Persistent Desktop Sidebar */}
        <aside className="hidden lg:block lg:w-64 flex-shrink-0 relative">
          <div className="sticky top-44 space-y-12">
            <div>
              <h3 className="text-white font-mono text-[10px] uppercase tracking-[0.3em] mb-8 opacity-40">Manifesto Architecture</h3>
              <nav className="space-y-6">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className={`block w-full text-left font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${
                      activeSection === section.id 
                        ? "text-brand-amber translate-x-1" 
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    <span className={`inline-block w-4 h-px mr-4 transition-all ${activeSection === section.id ? "bg-brand-amber" : "bg-white/5"}`}></span>
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-white/5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-white font-mono text-[8px] uppercase tracking-widest opacity-30">Integrity Check</span>
                <span className="text-brand-amber font-mono text-[9px] uppercase tracking-[0.2em]">Deterministic Sourced</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-white font-mono text-[8px] uppercase tracking-widest opacity-30">Statutory Shield</span>
                <span className="text-white/60 font-mono text-[9px] uppercase tracking-[0.2em]">Active</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Clinical Content Engine */}
        <div className="flex-1 max-w-3xl">
          <header className="mb-24 lg:mb-40">
            <h1 className="text-5xl lg:text-7xl font-display font-light text-white tracking-tighter leading-tight mb-12">
              Privacy <br />
              <span className="text-brand-amber italic">Manifesto.</span>
            </h1>
            <p className="text-xl lg:text-2xl font-normal text-white/40 leading-relaxed max-w-2xl border-l border-brand-amber/30 pl-8 ml-1 italic">
              Architecture over promise. <br />
              Logic over possession. <br />
              Deterministic isolated certainty.
            </p>
          </header>

          <div className="space-y-40 lg:space-y-72">
            {/* 01. Philosophical Purity */}
            <section id="preamble" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">01. Philosophical Purity</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-2xl lg:text-4xl font-light text-white leading-relaxed mb-16">
                  "Law is Reason, free from Passion." — At D-TUL, we hold that privacy is not an emotional right but an <strong className="text-brand-amber">engineered inevitability.</strong>
                </p>
                <div className="space-y-8 text-lg lg:text-xl font-light leading-relaxed text-white/50">
                  <p>
                    The modern surveillance economy operates on the "Passions" of convenience, prediction, and centralization. It relies on the surrender of data to central authorities under the guise of "Service." This centralization is a structural vulnerability—a violation of the clinical reason required for true institutional trust.
                  </p>
                  <p>
                    D-TUL rejects the concept of "Trusted Third Parties." We believe that the only data you can truly protect is the data you do not possess. Our Privacy Manifesto is a declaration of clinical isolation. We provide the instruments of reason, but you retain the sovereign custody of the facts.
                  </p>
                </div>
              </div>
            </section>

            {/* 02. Architectural Sovereignty */}
            <section id="sovereignty" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">02. Architectural Sovereignty</h2>
              <div className="prose prose-invert max-w-none">
                <div className="bg-white/[0.02] border border-white/5 p-12 lg:p-20 mb-20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[120px] leading-none pointer-events-none group-hover:opacity-20 transition-opacity">02</div>
                  <h3 className="text-white font-mono text-[10px] uppercase tracking-widest mb-8 text-brand-amber">The Zero-Server Mandate</h3>
                  <p className="text-2xl lg:text-3xl font-light text-white/80 leading-relaxed italic z-10 relative">
                    "If a server receives your diagnostic profile, it has already been surrendered to discovery."
                  </p>
                </div>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    The D-TUL platform is engineered on a rigid <strong className="text-white">Zero-Server Operation</strong> principle. Traditional SaaS compliance tools operate as data sinks—they ingest your marketing flows, terms of service, and internal risk scores to provide a cloud-side analysis. This model is a liability.
                  </p>
                  <p>
                    D-TUL ships the logic to the edge. When you execute an Assessment Kit, the diagnostic reasoning engine is downloaded as a static payload and executed entirely within your local browser's memory sandbox. Your specific diagnostic inputs—the "facts" of your case—never cross the network boundary.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 my-24 overflow-hidden">
                    <div className="bg-[#0f1115] p-10">
                      <h4 className="text-white font-mono text-[10px] uppercase tracking-widest mb-6 opacity-40">Logic Flow</h4>
                      <p className="text-sm leading-relaxed opacity-60 italic">"Intelligence is delivered from D-TUL to the Client. Unidirectional, static, and immutable."</p>
                    </div>
                    <div className="bg-[#0f1115] p-10">
                      <h4 className="text-brand-amber font-mono text-[10px] uppercase tracking-widest mb-6 opacity-40">Data Flow</h4>
                      <p className="text-sm leading-relaxed opacity-60 italic">"Raw data remains within the Client Sandbox. Zero transmittal paths exist to D-TUL."</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 03. Deterministic Privacy */}
            <section id="deterministic" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">03. Deterministic Privacy</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl lg:text-2xl font-light text-white/80 leading-relaxed mb-16">
                  D-TUL replaces "Best-Effort Policies" with <strong className="text-white">Deterministic Constraints.</strong> We are aligned with GDPR Article 25 (Privacy by Design) not as a checkbox, but as a technical impossibility of failure.
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    Most privacy manifestos promise that "We will not look at your data." This is a promise of passion, prone to human error, subpoena, or breach. D-TUL provides a promise of Reason: <strong className="text-white">We CANNOT look at your data.</strong> 
                  </p>
                  <p>
                    By architecting our instrumentation for local-only execution, we eliminate the very possibility of data surrendered in transit. This is "Privacy by Default" in its purest form. There are no opt-in toggles for data sharing, because the infrastructure for data sharing does not exist within the diagnostic toolkit.
                  </p>
                  <div className="bg-brand-amber/[0.03] border border-brand-amber/10 p-12 rounded-sm my-16">
                    <h4 className="text-brand-amber font-mono text-[10px] uppercase tracking-widest mb-6">ISO 31700 / GDPR Mapping</h4>
                    <p className="text-sm italic opacity-70 mb-6">
                      "The controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk..."
                    </p>
                    <p className="text-sm opacity-60 leading-relaxed font-light">
                      D-TUL's isolation architecture is the ultimate "Technical Measure," providing the highest possible security state by removing the server from the risk calculation entirely.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 04. PII Isolation Protocol */}
            <section id="isolation" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">04. PII Isolation Protocol</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16">
                  D-TUL operates as a <strong className="text-white">Blind Instrument.</strong> We do not require, nor do we ingest, Personally Identifiable Information (PII) to execute diagnostic logic.
                </p>
                <div className="space-y-12 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    Traditional compliance platforms rely on "Identity Mapping"—linking risk scores to specific users, companies, and departments. This creates a high-value target for exfiltration. D-TUL's protocol enforces absolute isolation between the **Instrument** and the **Identity**.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-[9px] uppercase tracking-[0.2em]">
                    <div className="border border-white/10 p-6 flex items-center justify-center text-center opacity-40">Zero User Registration</div>
                    <div className="border border-white/10 p-6 flex items-center justify-center text-center opacity-40">No Organization ID</div>
                    <div className="border border-white/10 p-6 flex items-center justify-center text-center opacity-40">No Identity Mapping</div>
                  </div>
                  <p className="mt-8">
                    By removing Identity from the diagnostic workflow, we ensure that if our static delivery network were ever compromised, the attacker would find only the "Rules" (our code), but zero "Records" (your facts).
                  </p>
                </div>
              </div>
            </section>

            {/* 05. Statutory Registry */}
            <section id="registry" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">05. Statutory Registry</h2>
              <div className="prose prose-invert max-w-none">
                <div className="overflow-x-auto no-scrollbar border border-white/5">
                  <table className="w-full border-collapse font-mono text-[9px] uppercase tracking-widest min-w-[600px]">
                    <thead className="bg-white/[0.03]">
                      <tr>
                        <th className="border-b border-white/10 p-6 text-left font-normal text-white/40">Statute Reference</th>
                        <th className="border-b border-white/10 p-6 text-left font-normal text-white/40">Mandate Application</th>
                        <th className="border-b border-white/10 p-6 text-left font-normal text-white/40">D-TUL Compliance Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      <tr className="hover:bg-white/[0.01] transition-colors">
                        <td className="p-6 text-brand-amber">GDPR Art. 25 & 32</td>
                        <td className="p-6 opacity-60">Privacy by Design / Data Default</td>
                        <td className="p-6 text-white font-medium">Deterministic Mastery</td>
                      </tr>
                      <tr className="hover:bg-white/[0.01] transition-colors">
                        <td className="p-6 text-brand-amber">CCPA / CPRA 2024</td>
                        <td className="p-6 opacity-60">Consumer Data Limit & Deletion</td>
                        <td className="p-6 text-white font-medium">Automatic Purge</td>
                      </tr>
                      <tr className="hover:bg-white/[0.01] transition-colors">
                        <td className="p-6 text-brand-amber">UK DMCCA 2024</td>
                        <td className="p-6 opacity-60">Protection of Statutory Triggers</td>
                        <td className="p-6 text-white font-medium">Blind Calculation</td>
                      </tr>
                      <tr className="hover:bg-white/[0.01] transition-colors">
                        <td className="p-6 text-brand-amber">EU AI Act (Proposed)</td>
                        <td className="p-6 opacity-60">Transparency & Human Autonomy</td>
                        <td className="p-6 text-white font-medium">Logic Transparency</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 06. Third-Party Immunity */}
            <section id="immunity" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">06. Third-Party Immunity</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16">
                  D-TUL maintains a <strong className="text-white">Zero-Leakage Ecosystem.</strong> We do not share metadata, diagnostic scores, or session patterns with third-party LLM vendors or AdTech networks.
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    The greatest threat to contemporary privacy is the "Shadow Leakage" of enterprise data into LLM training sets (OpenAI, Google, Meta). By conducting all diagnostic logic locally, we ensure that your structural vulnerabilities are never used to train the very models that might later be used by regulators or competitors to identify them.
                  </p>
                  <div className="bg-brand-crimson/[0.03] border border-brand-crimson/10 p-12 rounded-sm my-16">
                    <h4 className="text-brand-crimson font-mono text-[10px] uppercase tracking-widest mb-6 border-b border-brand-crimson/20 pb-4">Centralized AI Risk Alert</h4>
                    <p className="text-sm opacity-70 leading-relaxed">
                      Any compliance tool that utilizes "Cloud AI" for diagnostic assessment is essentially surrendering your vulnerability ledger to a third-party's weights. D-TUL is a deterministic alternative that operates in total isolation from the global AI training cycle.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 07. The Discovery Shield */}
            <section id="shield" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">07. The Discovery Shield</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16 underline decoration-brand-amber/20 underline-offset-8 italic">
                  Privacy is the ultimate <strong className="text-white font-normal underline-none">Legal Defense.</strong>
                </p>
                <div className="space-y-12 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    In the event of a regulatory inquiry or third-party litigation, a centralized compliance database is a liability. It represents a discoverable trail of "Prior Knowledge" regarding technical vulnerabilities. If a regulator subpoenas a traditional SaaS provider, your entire risk history is rendered transparent to the prosecution.
                  </p>
                  <p>
                    D-TUL eliminates this vector. Because we never possess your diagnostic data, we cannot be used as a conduit for discovery. Your use of our clinical instruments remains a private, internal engineering workflow.
                  </p>
                </div>
              </div>
            </section>

            {/* 08. Clinical Audit Protocol */}
            <section id="audit" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">08. Clinical Audit Protocol</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16">
                  Certainty must be <strong className="text-white">Verifiable.</strong> D-TUL encourages clinical audits of our local execution environment to prove our zero-transmittal claims.
                </p>
                <div className="space-y-12 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    Transparency is not a marketing promise; it is a technical reality. Any security or legal team can verify D-TUL's isolation by monitoring the "Network" tab of their browser's developer tools during an active assessment session.
                  </p>
                  <div className="bg-zinc-900 border border-white/5 p-10 lg:p-16 rounded-sm my-16 shadow-2xl">
                    <div className="flex items-center gap-2 mb-10 opacity-40">
                      <div className="w-2 h-2 rounded-full bg-brand-amber"></div>
                      <h4 className="text-brand-amber font-mono text-[10px] uppercase tracking-[0.3em]">Protocol Verification Steps</h4>
                    </div>
                    <ol className="list-decimal list-inside space-y-6 font-mono text-[11px] uppercase tracking-widest text-white/60">
                      <li>Initialize D-TUL Assessment Kit (Local Runtime).</li>
                      <li>Open Browser Developer Console (F12).</li>
                      <li>Activate 'Network' Traffic Monitor Layer.</li>
                      <li>Execute a complete diagnostic lifecycle.</li>
                      <li>Result: Zero (0) outbound requests to D-TUL servers.</li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>

            {/* 09. Zero-Persistence */}
            <section id="retention" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">09. Zero-Persistence</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16">
                  D-TUL maintains a clinical <strong className="text-white">Zero-Persistence Policy.</strong> Every diagnostic session is ephemeral by design, leaving no residue on our infrastructure.
                </p>
                <div className="space-y-12 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    When a user closes a D-TUL diagnostic environment, the internal state stored in the browser's volatile memory (RAM) is instantly purged. We do not utilize persistent `localStorage` or server-side caching to re-identify results across sessions.
                  </p>
                  <p>
                    This "Clean-State" architecture ensures that each assessment is a fresh execution of logic, unburdened by historical context that might create a trail for external discovery. You are the sole custodian of your results.
                  </p>
                </div>
              </div>
            </section>

            {/* 10. Institutional Duty */}
            <section id="accountability" className="scroll-mt-60 pb-40 lg:pb-64">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12 flex items-center gap-6">
                <span className="w-12 h-px bg-brand-amber/30"></span>
                10. Institutional Duty
              </h2>
              <div className="prose prose-invert max-w-none translate-y-4">
                <p className="text-2xl lg:text-4xl font-light text-white leading-relaxed mb-32 italic opacity-90">
                  "The instrument of reason requires a sovereign hand to wield it."
                </p>
                <div className="pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="max-w-xs font-mono text-[9px] uppercase tracking-widest leading-loose opacity-30">
                    This document serves as a clinical declaration of technical constraints and statutory positioning. It represents the V5 Aristotle-Pivot operational standard. All protocols active.
                  </div>
                  <div className="text-right font-display text-3xl lg:text-5xl italic text-white flex flex-col gap-2 group">
                    <span className="group-hover:text-brand-amber transition-colors duration-700">Law is Reason.</span>
                    <span className="opacity-40 group-hover:opacity-100 transition-all duration-700 delay-300">Engineering is Truth.</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

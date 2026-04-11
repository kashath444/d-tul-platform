"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const SECTIONS = [
  { id: "preamble", label: "01. Enterprise Data Stewardship" },
  { id: "sovereignty", label: "02. Data Minimization Protocol" },
  { id: "deterministic", label: "03. Privacy by Default" },
  { id: "isolation", label: "04. Identity Segregation" },
  { id: "registry", label: "05. Compliance Mapping" },
  { id: "immunity", label: "06. External Integrations" },
  { id: "shield", label: "07. Subpoena Defense" },
  { id: "audit", label: "08. Audit Protocol" },
  { id: "retention", label: "09. Retention Constraints" },
  { id: "accountability", label: "10. Operational Transparency" },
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
              Data Architecture <br />
              <span className="text-brand-amber italic">& Privacy.</span>
            </h1>
            <p className="text-xl lg:text-2xl font-normal text-white/40 leading-relaxed max-w-2xl border-l border-brand-amber/30 pl-8 ml-1 italic">
              Enterprise-grade data stewardship. <br />
              Engineered by default. <br />
              Verifiable by design.
            </p>
          </header>

          <div className="space-y-40 lg:space-y-72">
            {/* 01. Enterprise Data Stewardship */}
            <section id="preamble" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">01. Enterprise Data Stewardship</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-2xl lg:text-4xl font-light text-white leading-relaxed mb-16">
                  "Law is Reason, free from Passion." — At D-TUL, we hold that data privacy is an <strong className="text-brand-amber">engineered reality,</strong> not a marketing promise.
                </p>
                <div className="space-y-8 text-lg lg:text-xl font-light leading-relaxed text-white/50">
                  <p>
                    We believe that true operational trust comes from verifiable data isolation, ensuring you retain sovereign custody over your business intelligence without compromising on powerful tooling.
                  </p>
                </div>
              </div>
            </section>

            {/* 02. Data Minimization Protocol */}
            <section id="sovereignty" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">02. Data Minimization Protocol</h2>
              <div className="prose prose-invert max-w-none">
                <div className="bg-white/[0.02] border border-white/5 p-12 lg:p-20 mb-20 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[120px] leading-none pointer-events-none group-hover:opacity-20 transition-opacity">02</div>
                  <h3 className="text-white font-mono text-[10px] uppercase tracking-widest mb-8 text-brand-amber">The Minimization Mandate</h3>
                  <p className="text-2xl lg:text-3xl font-light text-white/80 leading-relaxed italic z-10 relative">
                    "Maximum insight. Minimal ingestion."
                  </p>
                </div>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    The platform operates on a strict data minimization principle. We do not ingest the raw operational data required to answer your assessments; our diagnostic engine is designed to operate seamlessly without it.
                  </p>
                  <p>
                    When you run an assessment, all logic is executed directly within your active session state, eliminating the need to transmit your private business workflows back to our central servers.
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

            {/* 03. Privacy by Default */}
            <section id="deterministic" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">03. Privacy by Default</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl lg:text-2xl font-light text-white/80 leading-relaxed mb-16">
                  We replace "Best-Effort Policies" with <strong className="text-white">Architectural Constraints.</strong>
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    By minimizing the required data exchange natively within our application design, we achieve a baseline of security that removes centralized structural risk.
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

            {/* 04. Identity Segregation */}
            <section id="isolation" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">04. Identity Segregation</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-16">
                  D-TUL purposefully segregates <strong className="text-white">identity from analysis.</strong>
                </p>
                <div className="space-y-12 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    Our architecture ensures that diagnostic insights are never forcefully coupled with Personally Identifiable Information (PII) or internal corporate structure mappings.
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

            {/* 05. Compliance Mapping */}
            <section id="registry" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">05. Compliance Mapping</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-8">
                  While diagnostic analysis minimizes data transfer, any required <strong className="text-white">Compliance Reporting</strong> is explicitly recorded.
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    When a user opts to request access or receive a report, we capture a minimal transactional receipt containing only:
                  </p>
                  <ul className="list-none space-y-4 pl-0 py-8 border-y border-white/10 font-mono text-sm">
                    <li className="flex items-start gap-4">
                      <span className="text-brand-amber">01</span>
                      <span className="text-white/80">Corporate Contact Information</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-brand-amber">02</span>
                      <span className="text-white/80">Requested Assessment Scope</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="text-brand-amber">03</span>
                      <span className="text-white/80">Standard Timestamp</span>
                    </li>
                  </ul>
                  <p>
                    We restrict analytical scores, risk categorizations, and narrative inputs from being attached to these preliminary registry entries. 
                  </p>
                </div>
              </div>
            </section>

            {/* 06. External Integrations */}
            <section id="immunity" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">06. External Integrations</h2>
              <div className="prose prose-invert max-w-none">
                <div className="bg-brand-amber/[0.02] border border-brand-amber/20 p-10 mb-16">
                  <p className="text-brand-amber font-mono text-sm mb-4">DATA POLICY:</p>
                  <p className="text-xl font-light text-white/90">D-TUL restricts unnecessary third-party behavioral telemetry.</p>
                </div>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    Our infrastructure minimizes the use of third-party observation networks. We focus purely on necessary application monitoring, avoiding invasive user journey tracking mechanisms.
                  </p>
                </div>
              </div>
            </section>

            {/* 07. Subpoena Defense */}
            <section id="shield" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">07. Subpoena Defense</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-2xl font-light text-white leading-relaxed mb-12 italic">
                  Robust architecture is the best defense against overbroad discovery.
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50">
                  <p>
                    In the event of a regulatory inquiry, our data minimization practices ensure that we only possess what is strictly necessary to run the service. There is no centralized shadow database of your proprietary operational risk.
                  </p>
                  <p>
                    We provide the analytical toolkit; you retain control of the resulting insights.
                  </p>
                </div>
              </div>
            </section>

            {/* 08. Audit Protocol */}
            <section id="audit" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">08. Audit Protocol</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-xl font-light text-white/80 leading-relaxed mb-12">
                  To ensure adherence to our minimization mandate, D-TUL enforces strict engineering standards.
                </p>
                <div className="bg-[#0f1115] border border-white/5 p-8 font-mono text-sm text-white/60 space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="text-brand-amber shrink-0">&gt;</span>
                    <p><strong className="text-white">Dependency Management:</strong> All libraries are audited to prevent supply-chain data leaks and telemetry injection.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-brand-amber shrink-0">&gt;</span>
                    <p><strong className="text-white">Data Lifecycle Review:</strong> Regular internal audits verify that persistent storage only contains explicitly authorized records.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 09. Retention Constraints */}
            <section id="retention" className="scroll-mt-60">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12">09. Retention Constraints</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-lg font-light leading-relaxed text-white/50 mb-12">
                  We reject indefinite data retention. Operational analytics are bounded strictly to the active session wherever possible. Where persistence is required for account function or delivery, structural lifecycle bounds are applied automatically to ensure stale data is purged.
                </p>
              </div>
            </section>

            {/* 10. Operational Transparency */}
            <section id="accountability" className="scroll-mt-60 pb-40 lg:pb-64">
              <h2 className="text-brand-amber font-mono text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.4em] mb-8 lg:mb-12 flex items-center gap-6">
                <span className="w-12 h-px bg-brand-amber/30"></span>
                10. Operational Transparency
              </h2>
              <div className="prose prose-invert max-w-none translate-y-4">
                <p className="text-2xl lg:text-4xl font-light text-white leading-relaxed mb-16 italic opacity-90">
                  <strong className="text-brand-amber">Sovereign Accountability.</strong>
                </p>
                <div className="space-y-8 text-lg font-light leading-relaxed text-white/50 mb-32">
                  <p>
                    By engaging with D-TUL, you command your own data flow. Our role is to provide powerful, scalable insights. Your role is to apply those insights securely within your environment. 
                  </p>
                  <p>
                    We provide the engineering; you retain control. This is the foundation of modern enterprise trust.
                  </p>
                </div>
                <div className="pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="max-w-xs font-mono text-[9px] uppercase tracking-widest leading-loose opacity-30">
                    This document serves as a standard declaration of technical constraints and positioning. It represents the Professional-Pivot operational standard. All protocols active.
                  </div>
                  <div className="text-right font-display text-3xl lg:text-5xl italic text-white flex flex-col gap-2 group">
                    <span className="group-hover:text-brand-amber transition-colors duration-700">Enterprise Scale.</span>
                    <span className="opacity-40 group-hover:opacity-100 transition-all duration-700 delay-300">Engineered Trust.</span>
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

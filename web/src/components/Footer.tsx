"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { hasConsent, setConsent } from "@/lib/analytics/consent";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-border-subtle pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-display font-bold text-2xl tracking-tighter text-white flex items-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-brand-crimson" />
              D-TUL
            </Link>
            <p className="text-text-muted text-sm max-w-sm mb-6">
              Business intelligence assessments mapped to published regulatory mandates. Identify exposure before it finds you.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-text-dim">
              <span>CERTAINTY AT SCALE</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-mono text-[10px] uppercase tracking-[0.3em] mb-8">Infrastructure</h4>
            <ul className="space-y-4">
              <li><Link href="/assessments" className="text-text-muted hover:text-brand-crimson text-[11px] font-mono tracking-widest uppercase transition-colors">Assessments</Link></li>
              <li><Link href="/resources" className="text-text-muted hover:text-brand-crimson text-[11px] font-mono tracking-widest uppercase transition-colors">Resources</Link></li>
              <li><Link href="/trust" className="text-text-muted hover:text-brand-crimson text-[11px] font-mono tracking-widest uppercase transition-colors">Trust</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-mono text-[10px] uppercase tracking-[0.3em] mb-8">Intelligence</h4>
            <ul className="space-y-4">
              <li><Link href="/journal" className="text-text-muted hover:text-brand-crimson text-[11px] font-mono tracking-widest uppercase transition-colors">Journal</Link></li>
              <li><Link href="/privacy" className="text-text-muted hover:text-white text-[11px] font-mono tracking-widest uppercase transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-subtle pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-text-dim text-xs max-w-2xl">
            D-TUL provides automated compliance screening. This is not legal advice. Assessments are based on self-reported data and published regulatory guidelines. Always consult qualified legal counsel before making business decisions.
          </p>
          <p className="text-text-dim text-xs whitespace-nowrap">
            &copy; {new Date().getFullYear()} D-TUL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only show if no consent is recorded
    if (localStorage.getItem("dtul_consent_seen") !== "true") {
      setShow(true);
    }
  }, []);

  const handleConsent = (allowed: boolean) => {
    setConsent(allowed);
    localStorage.setItem("dtul_consent_seen", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] p-4 md:p-6 pointer-events-none">
      <div className="max-w-4xl mx-auto bg-surface-raised border border-border-default shadow-2xl p-6 pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white font-medium mb-2">Usage Analytics</h3>
          <p className="text-sm text-text-secondary">
            We collect anonymous usage data (scroll depth, clicks) to improve our assessments. We do not collect the answers you provide within the assessment instruments. 
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button 
            onClick={() => handleConsent(false)}
            className="flex-1 md:flex-none px-4 py-2 text-sm text-text-muted hover:text-white border border-border-subtle cursor-pointer"
          >
            Necessary Only
          </button>
          <button 
            onClick={() => handleConsent(true)}
            className="flex-1 md:flex-none px-4 py-2 text-sm text-white bg-brand-crimson hover:bg-brand-crimson-hover cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

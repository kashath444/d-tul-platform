"use client";

import { useState } from "react";

export default function AgentsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // TODO: Connect to backend lead capture system
  };
  return (
    <main className="bg-[#0f1115] min-h-screen py-32 px-8 lg:px-12 flex items-center justify-center">
      <div className="max-w-2xl text-center">
        <div className="inline-block border border-brand-crimson/30 text-brand-crimson px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] mb-8">
          Upcoming Deployment
        </div>
        
        <h1 className="text-5xl font-display font-light text-white tracking-widest uppercase mb-8">
          Automated <br />
          <span className="text-brand-crimson font-normal">Compliance Agents.</span>
        </h1>
        
        <p className="text-text-secondary text-xl font-light leading-relaxed mb-16">
          Beyond static assessments. We are building the next generation of autonomous monitors that sit inside your stack and flag regulatory drift in real-time. 
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <input 
              type="email" 
              required
              placeholder="ENTER YOUR WORK EMAIL" 
              className="bg-[#16181D] border border-white/10 px-6 py-4 w-full sm:w-80 text-white font-mono text-xs focus:outline-none focus:border-brand-crimson transition-colors"
            />
            <button type="submit" className="bg-white text-black px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-brand-crimson hover:text-white transition-all w-full sm:w-auto overflow-hidden relative group">
              <span className="relative z-10">Join Waitlist</span>
              <div className="absolute inset-0 bg-brand-crimson translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </form>
        ) : (
          <div className="p-4 border border-brand-crimson/30 bg-brand-crimson/10 text-white font-mono text-xs tracking-widest uppercase">
            Placement Confirmed. We will notify you prior to Q3 deployment.
          </div>
        )}

        <p className="mt-8 text-[10px] font-mono text-text-muted uppercase tracking-[0.2em]">
          Priority Access: Q3 2026 Batch
        </p>
      </div>
    </main>
  );
}

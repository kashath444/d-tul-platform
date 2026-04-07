import { getToolBySlug } from "@/data/registry";
import { notFound } from "next/navigation";
import { ShieldAlert, BookOpen } from "lucide-react";
import Link from "next/link";
import { InstrumentEngine } from "./InstrumentEngine";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) return { title: "Instrument Not Found | D-TUL" };

  return {
    title: tool.metadata.title,
    description: tool.metadata.description,
    keywords: tool.metadata.keywords,
    openGraph: {
      title: tool.metadata.title,
      description: tool.metadata.description,
      type: "website",
    }
  };
}

export default async function InstrumentPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const tool = getToolBySlug(resolvedParams.slug);

  if (!tool) {
    notFound();
  }

  return (
    <div className="bg-surface-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": tool.displayName,
            "operatingSystem": "Web",
            "applicationCategory": "BusinessApplication",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "description": tool.description,
            "featureList": tool.headline,
            "softwareVersion": "5.0"
          })
        }}
      />
      <div className="absolute top-20 left-0 w-full h-[500px] bg-gradient-to-b from-brand-crimson/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 py-24 relative z-10">
        
        <Breadcrumbs />

        {/* Instrument Identification */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-mono bg-border-subtle text-white px-2 py-1 uppercase">{tool.jurisdiction}</span>
            <span className="text-xs font-mono text-brand-crimson uppercase tracking-widest">{tool.badge}</span>
          </div>
          <h1 className="text-5xl font-display font-bold text-white tracking-tight mb-4">{tool.displayName}</h1>
          <p className="text-text-secondary text-lg mb-8">{tool.description}</p>
          
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-status-warning bg-status-warning/10 px-3 py-1 border border-status-warning/20">
              <ShieldAlert className="w-4 h-4" /> PENALTY CAP: {tool.riskStat}
            </div>
            <div className="flex items-center gap-2 text-text-muted px-3 py-1 border border-border-default bg-surface-raised">
              🔒 RUNNING LOCALLY IN BROWSER
            </div>
            <Link href="/protocol" className="flex items-center gap-2 text-text-muted hover:text-white px-3 py-1 transition-colors">
              <BookOpen className="w-4 h-4" /> VIEW METHODOLOGY
            </Link>
          </div>
        </header>

        {/* Level 4 Trust Architecture: Honest Limitations */}
        <div className="bg-[#111111] border-l-2 border-brand-crimson p-6 mb-12 text-sm">
          <p className="text-white font-medium mb-2">Scope & Limitations Disclosure</p>
          <div className="text-text-secondary space-y-2">
            <p><strong>What this instrument does:</strong> Screens your self-reported practices against {tool.badge} regulatory requirements.</p>
            <p><strong>What this instrument does NOT do:</strong> Replace legal advice, audit your actual implementation, or guarantee compliance.</p>
            <p><strong>Our recommendation:</strong> Use this as a starting point. If your score indicates exposure, consult a compliance specialist.</p>
          </div>
        </div>

        {/* Local Assessment Form Engine */}
        <main className="bg-surface-raised border border-border-default shadow-2xl p-6 md:p-10 mb-12">
          <InstrumentEngine tool={tool} />
        </main>

        {/* Lead Magnet -> Premium Upsell */}
        <div className="bg-gradient-to-r from-brand-crimson/10 to-transparent border border-brand-crimson/20 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h4 className="text-white font-display text-xl uppercase tracking-widest mb-2">Resolve Identified Vulnerabilities</h4>
            <p className="text-text-secondary text-sm font-light">
              Don't leave risk unmanaged. If your diagnostic score is high, implement the exact technical protocols required for safety today.
            </p>
          </div>
          <Link href="/resources" className="bg-white text-black px-8 py-3 font-mono text-xs uppercase tracking-[0.2em] hover:bg-brand-crimson hover:text-white transition-all shrink-0">
            Get Resolution Playbook
          </Link>
        </div>
        
      </div>
    </div>
  );
}

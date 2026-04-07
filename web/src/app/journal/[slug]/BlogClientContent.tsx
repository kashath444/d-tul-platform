"use client";

import { BlogPost, Tool } from "@/data/types";
import { ArrowLeft, Clock, Calendar, ShieldCheck, ChevronRight, Share2, Printer } from "lucide-react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

interface BlogClientContentProps {
  post: BlogPost;
  relatedTools: (Tool | undefined)[];
  mdxContent?: string;
}

export default function BlogClientContent({ post, relatedTools, mdxContent }: BlogClientContentProps) {
  const content = mdxContent || post.content || "";
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const isScrollingToRef = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Extract sections from markdown content (## Heading)
  const sections = content.split("\n")
    .filter(line => line.startsWith("## "))
    .map(line => {
      const label = line.replace("## ", "").trim().replace(/\*/g, "");
      const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return { id, label };
    });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find(e => e.isIntersecting && e.intersectionRatio > 0.1);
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
      { threshold: [0, 0.1, 0.5, 1.0], rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    isScrollingToRef.current = id;
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Reset scroll tracking after animation
      setTimeout(() => {
        isScrollingToRef.current = null;
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] selection:bg-brand-amber/30 selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand-amber z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Header / Nav Area */}
      <div className="pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs />
          <Link 
            href="/journal"
            className="inline-flex items-center gap-2 text-text-muted hover:text-brand-amber font-mono text-[10px] uppercase tracking-widest transition-colors mb-12 group"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            Back to Journal Registry
          </Link>
        </div>
      </div>

      <main className="px-6 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
          
          {/* Article Content */}
          <article className="relative">
            <div className="relative z-10">
              <header className="mb-12">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-brand-amber/10 border border-brand-amber/20 text-brand-amber text-[10px] uppercase tracking-widest font-mono">
                    {post.pillar}
                  </span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-light text-white leading-tight uppercase tracking-tight mb-8">
                  {post.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-text-muted font-mono text-[10px] uppercase tracking-widest opacity-60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-brand-amber" />
                    <span>Published: {post.publishedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-brand-amber" />
                    <span>Updated: {post.updatedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3 text-brand-amber" />
                    <span>Jurisdiction: {post.jurisdiction}</span>
                  </div>
                </div>
              </header>

              <div className="prose prose-invert prose-amber max-w-none 
                prose-headings:font-display prose-headings:font-light prose-headings:uppercase prose-headings:tracking-widest
                prose-h2:text-2xl prose-h2:border-b prose-h2:border-white/5 prose-h2:pb-4 prose-h2:mt-16
                prose-p:text-text-muted prose-p:leading-relaxed prose-p:font-light prose-p:text-lg
                prose-strong:text-brand-amber prose-strong:font-normal
                prose-ul:list-none prose-ul:pl-0
                prose-li:border-l prose-li:border-brand-amber/30 prose-li:pl-6 prose-li:py-4 prose-li:my-4 prose-li:bg-brand-amber/5
              ">
                {content.split("\n\n").map((block, idx) => {
                  if (block.startsWith("## ")) {
                    const label = block.replace("## ", "").split("\n")[0].trim().replace(/\*/g, "");
                    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                    return (
                      <h2 key={idx} id={id} className="scroll-mt-32">
                        {label}
                      </h2>
                    );
                  }
                  
                  if (block.startsWith("- ")) {
                    return (
                      <ul key={idx}>
                        {block.split("\n").map((li, liIdx) => (
                          <li key={liIdx}>{li.replace("- ", "")}</li>
                        ))}
                      </ul>
                    );
                  }

                  return <p key={idx}>{block}</p>;
                })}
              </div>

              {/* Citations / Footer */}
              <footer className="mt-24 pt-12 border-t border-white/5">
                <h3 className="text-white font-display uppercase tracking-widest text-sm mb-8 opacity-40">Statutory Citations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {post.citations.map((cite, idx) => (
                    <div key={idx} className="p-6 bg-white/[0.02] border border-white/5 group hover:border-brand-amber/30 transition-colors">
                      <div className="text-brand-amber font-mono text-[10px] uppercase tracking-widest mb-2">{cite.regulation}</div>
                      <div className="text-white font-display uppercase tracking-wider text-sm mb-3">{cite.section}</div>
                      <p className="text-text-muted text-xs leading-relaxed font-light opacity-60 mb-4">{cite.description}</p>
                      <Link href={cite.url} className="text-brand-amber hover:text-white font-mono text-[9px] uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2">
                        Source Reference <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </footer>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="relative">
            <div className="sticky top-32 space-y-12">
              
              {/* Internal Navigation */}
              {sections.length > 0 && (
                <nav className="space-y-6">
                  <h3 className="text-white font-display uppercase tracking-widest text-xs opacity-40">Protocol Index</h3>
                  <div 
                    ref={navRef}
                    className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 pb-4 lg:pb-0"
                  >
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        data-id={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`whitespace-nowrap text-left px-4 py-3 font-mono text-[10px] uppercase tracking-widest transition-all border ${
                          activeSection === section.id 
                            ? "bg-brand-amber/10 border-brand-amber/30 text-brand-amber" 
                            : "bg-transparent border-white/5 text-text-muted hover:border-white/10"
                        }`}
                      >
                        {section.label}
                      </button>
                    ))}
                  </div>
                </nav>
              )}

              {/* Related Tools */}
              {relatedTools.length > 0 && (
                <div className="space-y-6">
                  <h3 className="text-white font-display uppercase tracking-widest text-xs opacity-40">Related Instruments</h3>
                  <div className="space-y-3">
                    {relatedTools.map((tool, idx) => (
                      tool && (
                        <Link 
                          key={idx}
                          href={`/assessments/${tool.slug}`}
                          className="block p-4 bg-white/[0.02] border border-white/5 hover:border-brand-amber/30 transition-all group"
                        >
                          <div className="text-brand-amber font-mono text-[9px] uppercase tracking-widest mb-1">{tool.badge}</div>
                          <div className="text-white font-display uppercase tracking-wider text-xs mb-2 group-hover:text-brand-amber transition-colors">{tool.displayName}</div>
                          <div className="flex items-center text-brand-amber font-mono text-[8px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                            Run Assessment <ChevronRight className="w-2 h-2 ml-1" />
                          </div>
                        </Link>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Utilities */}
              <div className="pt-8 border-t border-white/5 space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 text-text-muted hover:text-white transition-colors group">
                  <span className="font-mono text-[10px] uppercase tracking-widest">Share Protocol</span>
                  <Share2 className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                </button>
                <button 
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 text-text-muted hover:text-white transition-colors group"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest">Print Clinical Data</span>
                  <Printer className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

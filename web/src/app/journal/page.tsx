import { Metadata } from "next";
import { BLOG_POSTS } from "@/data/registry";

export const metadata: Metadata = {
  title: "Regulatory Intelligence Registry | D-TUL",
  description: "A centralized repository of clinical analyses, origin stories, and technical deconstructions of global regulatory shifts.",
};
import { BookOpen } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default async function BlogPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const selectedPillar = typeof searchParams.pillar === 'string' ? searchParams.pillar : undefined;
  
  const displayPosts = selectedPillar 
    ? BLOG_POSTS.filter(p => p.pillar === selectedPillar)
    : BLOG_POSTS;
    
  const pillars = ["origin", "regulation", "scoring", "source-guide"];

  return (
    <div className="bg-surface-base min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <Breadcrumbs />
        {/* Header */}
        <div className="mb-16 border-b border-border-subtle pb-8">
          <h1 className="text-fluid-section text-white mb-4">The Compliance Journal</h1>
          <p className="text-text-secondary max-w-2xl text-lg">
            Origin stories, methodology deep-dives, and technical overviews of regulatory shifts that command our focus.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Panel: Pillar Filter */}
          <div className="w-full lg:w-1/4 sticky top-32 border border-border-default bg-surface-raised p-6">
            <h3 className="font-mono text-sm tracking-widest text-text-muted mb-6 uppercase flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-crimson" />
              Content Pillar
            </h3>
            
            <div className="space-y-2">
              <Link
                href="/journal"
                className={`block py-2 px-3 text-sm transition-colors border-l-2 ${!selectedPillar ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
              >
                All Entries
              </Link>
              {pillars.map(p => (
                <Link
                  key={p}
                  href={`/journal?pillar=${p}`}
                  className={`block py-2 px-3 text-sm transition-colors border-l-2 uppercase ${selectedPillar === p ? 'bg-surface-highlight border-brand-crimson text-white' : 'border-transparent text-text-secondary hover:text-white hover:bg-surface-highlight/50'}`}
                >
                  {p.replace('-', ' ')}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Panel: Posts */}
          <div className="w-full lg:w-3/4">
            {displayPosts.length > 0 ? (
              <div className="space-y-8">
                {displayPosts.map((post) => (
                  <Link key={post.slug} href={`/journal/${post.slug}`} className="block border border-border-default bg-surface-raised hover:border-brand-crimson transition-colors group">
                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-mono text-text-muted uppercase tracking-widest">{post.publishedAt}</span>
                        <span className="text-[10px] font-mono text-brand-crimson bg-brand-crimson/10 px-2 py-0.5 border border-brand-crimson/20 uppercase tracking-wider">{post.pillar}</span>
                      </div>
                      <h3 className="text-2xl font-display font-semibold text-white mb-4 group-hover:text-brand-crimson transition-colors">{post.title}</h3>
                      <p className="text-text-secondary">{post.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center border dashed border-border-subtle">
                <p className="text-text-muted">No journal entries currently available for this pillar.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

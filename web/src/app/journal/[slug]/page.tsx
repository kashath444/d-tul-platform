import { Metadata } from "next";
import { BLOG_POSTS, getToolBySlug } from "@/data/registry";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import BlogClientContent from "./BlogClientContent";
import { getPostContent } from "@/lib/journal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return { title: "Not Found | D-TUL Registry" };

  return {
    title: `${post.title} | D-TUL Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image || "/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image || "/og-image.png"],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0f1115] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-white text-4xl font-display uppercase tracking-widest mb-4 font-light">Entry Not Found</h1>
        <p className="text-text-muted mb-8 font-light italic opacity-60"> The requested compliance record does not exist in the current registry.</p>
        <Link href="/journal" className="text-brand-crimson font-mono text-sm uppercase tracking-widest flex items-center gap-2 border border-brand-crimson/20 px-6 py-3 hover:bg-brand-crimson/5 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Registry
        </Link>
      </div>
    );
  }

  const mdxContent = await getPostContent(slug);

  const relatedTools = post.relatedTools
    .map((s) => getToolBySlug(s))
    .filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "description": post.excerpt,
            "image": [post.image || "https://d-tul.com/og-image.png"],
            "datePublished": post.publishedAt,
            "dateModified": post.updatedAt,
            "author": [{
              "@type": "Organization",
              "name": "D-TUL Intelligence Unit",
              "url": "https://d-tul.com"
            }]
          })
        }}
      />
      <BlogClientContent post={post} relatedTools={relatedTools} mdxContent={mdxContent} />
    </>
  );
}

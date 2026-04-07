import { Metadata } from "next";
import { PRODUCTS } from "@/data/registry";

export const metadata: Metadata = {
  title: "Resource Registry | D-TUL Technical Assets",
  description: "High-fidelity blueprints, statutory databases, and legal modules engineered for deterministic compliance.",
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "D-TUL Resource Registry",
            "description": "Compliance playbooks and regulatory databases.",
            "itemListElement": PRODUCTS.map((product, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": `https://d-tul.com/resources#${product.slug}`,
              "name": product.name
            }))
          })
        }}
      />
      {children}
    </>
  );
}

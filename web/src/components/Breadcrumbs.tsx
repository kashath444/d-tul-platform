"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter((v) => v.length > 0);

  if (pathname === "/") return null;

  return (
    <nav className="flex items-center space-x-2 text-[10px] font-mono text-text-muted uppercase tracking-widest mb-8">
      <Link href="/" className="hover:text-brand-crimson transition-colors flex items-center gap-1">
        <Home className="w-3 h-3" />
        Base
      </Link>
      
      {pathSegments.map((segment, index) => {
        const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
        const isLast = index === pathSegments.length - 1;
        const label = segment.replace(/-/g, " ");

        return (
          <div key={href} className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 opacity-30" />
            {isLast ? (
              <span className="text-white font-medium">{label}</span>
            ) : (
              <Link href={href} className="hover:text-brand-crimson transition-colors">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

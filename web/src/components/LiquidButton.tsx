"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}

export function LiquidButton({ children, className, variant = "primary", ...props }: LiquidButtonProps) {
  return (
    <button
      className={cn(
        "group relative overflow-hidden rounded-sm px-6 py-3 font-display font-semibold transition-colors duration-300",
        variant === "primary" ? "text-white" : "text-white",
        className
      )}
      style={{
        border: "1px solid var(--border-default)",
      }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <motion.div
        className={cn(
          "absolute left-0 top-full h-full w-full",
          variant === "primary" ? "bg-brand-crimson" : "bg-surface-highlight"
        )}
        initial={{ top: "100%" }}
        whileHover={{ top: "0%" }}
        transition={{ type: "tween", ease: [0.19, 1, 0.22, 1], duration: 0.6 }}
      />
    </button>
  );
}

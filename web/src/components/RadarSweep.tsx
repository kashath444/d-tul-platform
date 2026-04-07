"use client";

import React from "react";

export function RadarSweep() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-surface-base pointer-events-none">
      {/* Background Noise */}
      <div className="bg-noise" />

      {/* Center Origin Point */}
      <div className="absolute bottom-[-100px] left-1/2 h-[200px] w-[200px] -translate-x-1/2 rounded-full bg-brand-crimson-subtle blur-[100px]" />

      {/* Concentric Radar Rings */}
      <div className="absolute bottom-[-500px] left-1/2 h-[1000px] w-[1000px] -translate-x-1/2">
        <div className="absolute inset-0 rounded-full border border-border-subtle" />
        <div className="absolute inset-[15%] rounded-full border border-border-subtle" />
        <div className="absolute inset-[30%] rounded-full border border-border-subtle" />
        <div className="absolute inset-[45%] rounded-full border border-border-subtle" />
        <div className="absolute inset-[60%] rounded-full border border-border-subtle" />
        <div className="absolute inset-[75%] rounded-full border border-border-subtle" />
      </div>

      {/* The Sweep */}
      <div 
        className="absolute bottom-0 left-1/2 w-0 h-0"
        style={{
          borderLeft: '5px solid transparent',
          borderRight: '500px solid transparent',
          borderBottom: '1000px solid rgba(153, 27, 27, 0.1)',
          transformOrigin: 'bottom left',
          animation: 'sweep 8s linear infinite',
          mixBlendMode: 'color-dodge',
          filter: 'blur(8px)',
        }}
      />
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { transform: rotate(-90deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: rotate(90deg); opacity: 0; }
        }
      `}} />
    </div>
  );
}

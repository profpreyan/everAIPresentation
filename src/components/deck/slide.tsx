"use client";

import { ReactNode } from "react";

interface SlideProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "red-tint" | "charcoal";
}

export function Slide({ children, className = "", variant = "default" }: SlideProps) {
  const bg =
    variant === "red-tint"
      ? "bg-[radial-gradient(ellipse_at_center,_rgba(139,10,20,0.18)_0%,_#050505_70%)]"
      : variant === "charcoal"
      ? "bg-[radial-gradient(ellipse_at_top,_#0d0d0d_0%,_#050505_60%)]"
      : "bg-[#050505]";

  return (
    <section
      className={`relative w-full h-screen overflow-hidden ${bg} ${className}`}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.7) 100%)",
        }}
      />
      {/* Consistent safe content frame — top/bottom/side gutters so nothing touches viewport edges */}
      <div className="relative z-10 w-full h-full flex items-center justify-center
                      px-6 py-16
                      sm:px-10 sm:py-16
                      md:px-14 md:py-20
                      lg:px-16 lg:py-20">
        <div className="w-full max-w-[1200px] mx-auto h-full flex items-center">
          {children}
        </div>
      </div>
    </section>
  );
}

export function SlideTag({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="w-8 h-[1px] bg-[#e11d2a]" />
      <span className="text-[10px] uppercase tracking-[0.4em] text-[#e11d2a] font-mono">
        {children}
      </span>
    </div>
  );
}

export function SlideTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[0.95] text-white ${className}`}
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </h2>
  );
}


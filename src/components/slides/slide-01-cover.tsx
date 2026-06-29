"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { Film } from "lucide-react";

export function Slide01Cover() {
  return (
    <Slide variant="red-tint">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left — title block */}
        <div className="lg:col-span-7 space-y-6">
          <div className="animate-fade-up flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#e11d2a] animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#e11d2a] font-mono">
              Confidential Application · AI Video R&amp;D
            </span>
          </div>

          <div
            className="animate-fade-up delay-100 text-[14px] md:text-[16px] uppercase tracking-[0.35em] text-white/50 font-mono"
          >
            AI Filmmaker · Workflow Reel 2026
          </div>

          <h1
            className="animate-fade-up delay-200 font-display text-6xl md:text-7xl lg:text-8xl leading-[0.85] text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block">CINEMA,</span>
            <span className="block red-gradient-text text-glow-red">REGENERATED.</span>
          </h1>

          <div className="animate-fade-up delay-400 h-[1px] w-24 bg-gradient-to-r from-[#e11d2a] to-transparent" />

          <p className="animate-fade-up delay-500 text-white/60 text-sm md:text-base max-w-xl leading-relaxed">
            An end-to-end AI video pipeline — from script to final grade.
            Built for fast-moving R&amp;D environments. Showcased through two original projects:{" "}
            <span className="text-white font-semibold">Anvi</span> and{" "}
            <span className="text-white font-semibold">Radhi</span>.
          </p>

          <div className="animate-fade-up delay-600 flex items-center gap-4 pt-2">
            <div className="glass-red px-4 py-2 rounded-full flex items-center gap-2">
              <Film className="w-3.5 h-3.5 text-[#e11d2a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                For CandyAI · EverAI
              </span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
              Remote Worldwide · B2B
            </div>
          </div>
        </div>

        {/* Right — visual element */}
        <div className="lg:col-span-5 relative">
          <div className="animate-fade-scale delay-300 relative aspect-[3/4] max-w-xs mx-auto">
            {/* Layered glass panels */}
            <div className="absolute inset-0 glass rounded-2xl rotate-3" />
            <div className="absolute inset-0 glass-red rounded-2xl -rotate-2 flex flex-col items-center justify-center p-8">
              <div className="w-20 h-20 rounded-full border-2 border-[#e11d2a]/50 flex items-center justify-center mb-6 animate-pulse-red">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#e11d2a] to-[#8b0a14] flex items-center justify-center">
                  <Film className="w-6 h-6 text-white" />
                </div>
              </div>
              <div
                className="font-display text-5xl text-white text-glow-red tracking-wider"
                style={{ fontFamily: "var(--font-display)" }}
              >
                AI
              </div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
                Filmmaker
              </div>
              <div className="mt-8 w-full space-y-2">
                {["Script", "Generation", "Edit", "Grade"].map((s, i) => (
                  <div
                    key={s}
                    className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider"
                  >
                    <span className="text-white/50">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-white/80">{s}</span>
                    <span className="w-8 h-[1px] bg-[#e11d2a]/40" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>


    </Slide>
  );
}

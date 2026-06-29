"use client";

import { Slide } from "../deck/slide";
import { Mail, Globe, Film, ArrowUpRight } from "lucide-react";

export function Slide14Close() {
  return (
    <Slide variant="red-tint">
      <div className="w-full max-w-5xl mx-auto text-center">
        {/* Marker */}
        <div className="animate-fade-up flex items-center justify-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-[#e11d2a]" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#e11d2a] font-mono">
            End reel · Let&apos;s talk
          </span>
          <span className="w-8 h-[1px] bg-[#e11d2a]" />
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-100 font-display text-6xl md:text-8xl lg:text-9xl text-white leading-[0.9] mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block">LET&apos;S MAKE</span>
          <span className="block red-gradient-text text-glow-red">SOMETHING REAL.</span>
        </h1>

        <p className="animate-fade-up delay-300 text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12">
          The pipeline is proven. The projects are shipped. The 18+ territory is comfortable. The
          only thing left is to point this workflow at Candy.ai&apos;s next vertical and build.
        </p>

        {/* Contact card */}
        <div className="animate-fade-up delay-500 glass-red rounded-2xl p-8 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="md:border-r border-white/10 md:pr-6">
              <div className="flex items-center gap-2 mb-2">
                <Film className="w-3.5 h-3.5 text-[#e11d2a]" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono">
                  Role
                </span>
              </div>
              <div className="text-white font-medium">AI Video R&amp;D Specialist</div>
              <div className="text-white/40 text-xs mt-1">AI Cinematic Video Editor</div>
            </div>

            <div className="md:border-r border-white/10 md:pr-6">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-3.5 h-3.5 text-[#e11d2a]" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono">
                  Portfolio
                </span>
              </div>
              <div className="text-white font-medium">[portfolio-url.com]</div>
              <div className="text-white/40 text-xs mt-1">Anvi · Radhi · more</div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-3.5 h-3.5 text-[#e11d2a]" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono">
                  Contact
                </span>
              </div>
              <div className="text-white font-medium">[your@email.com]</div>
              <div className="text-white/40 text-xs mt-1">B2B · Remote worldwide</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
              [Your Name] · AI Filmmaker
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono">
              <span>Open to CandyAI · EverAI</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Footer credit */}
        <div className="animate-fade-up delay-700 mt-12 text-[10px] uppercase tracking-[0.4em] text-white/25 font-mono">
          Built end-to-end · ComfyUI → Resolve · 2026
        </div>
      </div>
    </Slide>
  );
}

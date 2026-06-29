"use client";

import { Slide } from "../deck/slide";
import { Mail, Globe, Film, ArrowUpRight, Phone, Linkedin } from "lucide-react";

export function SlideClose() {
  return (
    <Slide variant="red-tint">
      <div className="w-full max-w-4xl mx-auto text-center">
        {/* Marker */}
        <div className="animate-fade-up flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-[1px] bg-[#e11d2a]" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#e11d2a] font-mono">
            End reel · Let&apos;s talk
          </span>
          <span className="w-8 h-[1px] bg-[#e11d2a]" />
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-100 font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] mb-5"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block">LET&apos;S MAKE</span>
          <span className="block red-gradient-text text-glow-red">SOMETHING REAL.</span>
        </h1>

        <p className="animate-fade-up delay-300 text-white/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10">
          The pipeline is proven. The projects are shipped. The 18+ territory is comfortable.
          The only thing left is to point this workflow at Candy.ai&apos;s next vertical and build.
        </p>

        {/* Contact card */}
        <div className="animate-fade-up delay-500 glass-red rounded-2xl p-6 md:p-8 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left mb-5">
            <div className="md:border-r border-white/10 md:pr-5">
              <div className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono mb-1">
                The Filmmaker
              </div>
              <div
                className="font-display text-3xl text-white tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                PREYAN MEHTA
              </div>
              <div className="text-white/55 text-xs mt-1.5">
                Creative Director · AI Film Director · Architect
              </div>
              <div className="text-white/40 text-[10px] mt-0.5">
                10+ years · 500+ projects · 15M+ views
              </div>
            </div>

            <div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono mb-2">
                Direct channels
              </div>
              <div className="space-y-2">
                <a
                  href="mailto:preyanmehta.ds@gmail.com"
                  className="flex items-center gap-2.5 text-white hover:text-[#ff2a3a] transition-colors group"
                >
                  <Mail className="w-3.5 h-3.5 text-[#e11d2a] flex-shrink-0" />
                  <span className="text-sm">preyanmehta.ds@gmail.com</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="https://www.creative.preyanmehta.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white hover:text-[#ff2a3a] transition-colors group"
                >
                  <Globe className="w-3.5 h-3.5 text-[#e11d2a] flex-shrink-0" />
                  <span className="text-sm">creative.preyanmehta.com</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="https://linkedin.com/in/preyanmehta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white hover:text-[#ff2a3a] transition-colors group"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#e11d2a] flex-shrink-0" />
                  <span className="text-sm">linkedin.com/in/preyanmehta</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="tel:+919638144398"
                  className="flex items-center gap-2.5 text-white hover:text-[#ff2a3a] transition-colors group"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e11d2a] flex-shrink-0" />
                  <span className="text-sm">+91 96381 44398</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/55 font-mono">
              <Film className="w-3 h-3 text-[#e11d2a]" />
              <span>For: AI Video R&amp;D Specialist · CandyAI · EverAI</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono">
              <span>Remote worldwide · B2B</span>
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Footer credit */}
        <div className="animate-fade-up delay-700 mt-10 text-[10px] uppercase tracking-[0.4em] text-white/25 font-mono">
          Built end-to-end · ComfyUI → Resolve · 2026
        </div>
      </div>
    </Slide>
  );
}

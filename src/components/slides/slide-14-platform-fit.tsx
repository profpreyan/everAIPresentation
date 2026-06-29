"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { Gamepad2, Sparkles, Boxes, Cpu, CheckCircle2 } from "lucide-react";

const capabilities = [
  "Help establish Unreal Engine based pipelines, especially for live anime interactive videos",
  "Create micro-stories at production speed, which matches a direction EverAI is already exploring",
  "Build interactive and non-linear stories, which aligns with work they have already started doing",
  "Bring newer features through vibe coding and video design, using both creative and systems thinking",
];

export function Slide14PlatformFit() {
  return (
    <Slide variant="red-tint">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 08 · Platform Contribution</SlideTag>
          <SlideTitle className="mb-2">
            Where I can <span className="red-gradient-text">push the product forward.</span>
          </SlideTitle>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/55">
            Given my background, I can contribute beyond asset generation alone: pipeline design,
            interactive story architecture, rapid feature prototyping, and video-design thinking
            for the product itself.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass glow-border rounded-2xl p-6 animate-slide-left">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e11d2a]/30 bg-[#e11d2a]/10">
                <Gamepad2 className="h-5 w-5 text-[#e11d2a]" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono">
                  Practical contribution
                </div>
                <h3
                  className="font-display text-2xl tracking-wide text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Unreal + interaction + feature R&amp;D
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {capabilities.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-white/6 bg-white/[0.02] p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#e11d2a]" />
                  <p className="text-sm leading-relaxed text-white/75">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 animate-slide-right">
            <div className="glass rounded-2xl p-5">
              <div className="mb-2 flex items-center gap-2">
                <Boxes className="h-4 w-4 text-[#e11d2a]" />
                <div className="text-xs uppercase tracking-[0.25em] text-white/45 font-mono">
                  Pipeline design
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/65">
                Unreal-based live anime pipelines need story logic, visual systems, and delivery
                discipline to work together. That is a workflow problem as much as a tooling one.
              </p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#e11d2a]" />
                <div className="text-xs uppercase tracking-[0.25em] text-white/45 font-mono">
                  Micro-story production
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/65">
                I already think in beats, payoff, and branchable narrative units, which is the
                right granularity for short-form interactive character content.
              </p>
            </div>

            <div className="glass rounded-2xl p-5">
              <div className="mb-2 flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#e11d2a]" />
                <div className="text-xs uppercase tracking-[0.25em] text-white/45 font-mono">
                  Product feature building
                </div>
              </div>
              <p className="text-sm leading-relaxed text-white/65">
                Vibe coding plus video-design instincts means I can help prototype and shape newer
                features, not just supply content into an existing pipeline.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { Check } from "lucide-react";

export function Slide03WhyMe() {
  const roleRequirements = [
    "AI-generated video portfolio",
    "Hands-on ComfyUI / SD / Runway / Kling / Pika / Seedance",
    "Cinematic eye, storytelling, post-production",
    "Independent work in fast R&D environment",
    "Comfortable with mature 18+ content",
    "Remote worldwide · multiple seniority levels",
  ];

  const myAlignment = [
    "Shipped original AI show (Anvi) + AI influencer property (Radhi)",
    "Daily ComfyUI + SDXL pipeline; Runway/Kling/Pika for video synthesis",
    "Cinematographer-grade framing; full Resolve/Premiere post chain",
    "Operate solo end-to-end — research, prompt, iterate, deliver",
    "Radhi is built for suggestive 18+ storytelling aligned with Candy.ai",
    "Remote-first; flexible B2B engagement across time zones",
  ];

  return (
    <Slide>
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 02 · Positioning</SlideTag>
          <SlideTitle className="mb-2">
            The role, <span className="red-gradient-text">the mirror.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-base leading-relaxed mt-4">
            Every requirement in the brief maps directly to a habit I&apos;ve already shipped. This
            isn&apos;t a pivot — it&apos;s a confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
          {/* Left — Job asks */}
          <div className="neumorphic p-7 rounded-2xl animate-slide-left">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                <span className="text-xs font-mono text-white/60">01</span>
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/50 font-mono">
                What the role demands
              </div>
            </div>
            <ul className="space-y-3">
              {roleRequirements.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — My alignment */}
          <div className="neumorphic-red p-7 rounded-2xl animate-slide-right">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-[#e11d2a]/10 border border-[#e11d2a]/30 flex items-center justify-center">
                <Check className="w-4 h-4 text-[#e11d2a]" />
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#e11d2a] font-mono">
                What I already ship
              </div>
            </div>
            <ul className="space-y-3">
              {myAlignment.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/90">
                  <Check className="mt-0.5 w-3.5 h-3.5 text-[#e11d2a] flex-shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quote pull */}
        <div className="mt-10 max-w-4xl mx-auto text-center animate-fade-up delay-500">
          <p className="text-white/40 text-xs uppercase tracking-[0.4em] font-mono mb-3">
            Why this fits
          </p>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light italic">
            &ldquo;I don&apos;t edit videos — I orchestrate them. Prompt, generate, composite, grade,
            ship. Every step is mine, every frame is intentional.&rdquo;
          </p>
        </div>
      </div>
    </Slide>
  );
}

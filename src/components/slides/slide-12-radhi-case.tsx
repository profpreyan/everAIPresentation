"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { PlaceholderFrame } from "../deck/placeholder-frame";

export function Slide12RadhiCase() {
  const beats = [
    {
      phase: "Character & Identity",
      items: [
        "Radhi — locked character sheet with 16-angle identity plate",
        "IP-Adapter + InstantID for face consistency across all posts",
        "Wardrobe & location canon — never breaks character between stories",
        "Voice & persona doc — tonal rules for every caption and beat",
      ],
    },
    {
      phase: "Story Engine",
      items: [
        "Episodic micro-narratives: hook → tension → suggestive payoff",
        "LLM stack writes alt-takes; human picks the canon beat",
        "Art direction tuned per story arc — soft key light, warm grade",
        "Prompts templated per scene type for repeatability at scale",
      ],
    },
    {
      phase: "Generate & Finish",
      items: [
        "GPT2, Nano Banana, and Grok Imagine used for batch ideation and hero-frame generation",
        "Kling + Runway for motion; lip-sync via Seedance for talking beats",
        "DaVinci polish: grade, sound design, subtle VFX",
        "Delivery in platform-native aspect ratios (portrait + square + cinematic)",
      ],
    },
  ];

  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up flex items-end justify-between flex-wrap gap-4">
          <div>
            <SlideTag>Radhi · Case Study</SlideTag>
            <SlideTitle className="mb-0">
              A character, <span className="red-gradient-text">a canon.</span>
            </SlideTitle>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
              AI Influencer · 18+ Suggestive
            </div>
            <div
              className="font-display text-3xl red-gradient-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              RADHI
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
          {/* Left — frame gallery */}
          <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
            <div className="animate-slide-left delay-200">
              <PlaceholderFrame
                label="STORY 04"
                subtitle="Hero frame · suggestive beat"
                aspect="cinema"
                variant="red"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="animate-slide-left delay-300">
                <PlaceholderFrame
                  label="A"
                  subtitle="Portrait cut"
                  aspect="square"
                  variant="noir"
                />
              </div>
              <div className="animate-slide-left delay-400">
                <PlaceholderFrame
                  label="B"
                  subtitle="Environment"
                  aspect="square"
                  variant="white"
                />
              </div>
            </div>
            <div className="animate-fade-up delay-500 glass-red rounded-xl p-4">
              <div className="text-[9px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono mb-2">
                Why it fits Candy.ai
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Radhi demonstrates the exact content vertical Candy.ai dominates — story-driven,
                character-consistent, suggestive 18+. The pipeline ships this at platform scale.
              </p>
            </div>
          </div>

          {/* Right — phase breakdown */}
          <div className="lg:col-span-7 space-y-3 order-1 lg:order-2">
            {beats.map((b, i) => (
              <div
                key={b.phase}
                className={`glass rounded-xl p-5 animate-slide-right`}
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="step-badge w-7 h-7 rounded-md flex items-center justify-center font-display text-sm text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {i + 1}
                  </span>
                  <h3
                    className="font-display text-xl text-white tracking-wide"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {b.phase}
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-white/65">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#e11d2a] flex-shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}

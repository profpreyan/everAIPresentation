"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { PlaceholderFrame } from "../deck/placeholder-frame";

export function Slide10AnviCase() {
  const beats = [
    {
      phase: "Pre-Production",
      items: [
        "Wrote 6-episode arc with beat sheet per episode",
        "Character sheet for Anvi — 12-angle turnaround, locked identity tokens",
        "Art direction doc: muted palette, anamorphic lens language, low-key lighting",
        "LLM-enhanced script across 5 models for tonal consistency",
      ],
    },
    {
      phase: "Generation",
      items: [
        "GPT2, Nano Banana, and Grok Imagine for ideation, frame generation, and consistency passes",
        "Reference-led generation with locked character sheets and style-control discipline",
        "Batch generation: 24 variants per shot, scored against art direction",
        "Runway + Kling for motion; Seedance for multi-shot continuity",
      ],
    },
    {
      phase: "Post",
      items: [
        "DaVinci Resolve assembly cut to radio edit first",
        "Composited AI layers, fixed generation artifacts per shot",
        "Sound design: foley + score mix in Pro Tools",
        "Color grade with custom node tree, HDR + SDR delivery",
      ],
    },
  ];

  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up flex items-end justify-between flex-wrap gap-4">
          <div>
            <SlideTag>Anvi · Case Study</SlideTag>
            <SlideTitle className="mb-0">
              The pipeline, <span className="red-gradient-text">applied.</span>
            </SlideTitle>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
              Original AI Series
            </div>
            <div
              className="font-display text-3xl red-gradient-text"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ANVI
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
          {/* Left — phase breakdown */}
          <div className="lg:col-span-7 space-y-3">
            {beats.map((b, i) => (
              <div
                key={b.phase}
                className={`glass rounded-xl p-5 animate-slide-left`}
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

          {/* Right — frame gallery */}
          <div className="lg:col-span-5 space-y-3">
            <div className="animate-slide-right delay-200">
              <PlaceholderFrame
                label="EP 01"
                subtitle="Opening shot · anamorphic"
                aspect="cinema"
                variant="red"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="animate-slide-right delay-300">
                <PlaceholderFrame
                  label="02"
                  subtitle="Character beat"
                  aspect="square"
                  variant="noir"
                />
              </div>
              <div className="animate-slide-right delay-400">
                <PlaceholderFrame
                  label="03"
                  subtitle="Environment"
                  aspect="square"
                  variant="white"
                />
              </div>
            </div>
            <div className="animate-fade-up delay-500 glass-red rounded-xl p-4">
              <div className="text-[9px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono mb-2">
                Outcome
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Long-form narrative sustained across multiple episodes with locked character
                consistency. Proves the pipeline scales beyond spots and shorts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

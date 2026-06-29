"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { PlaceholderFrame } from "../deck/placeholder-frame";
import { Film, Sparkles } from "lucide-react";

export function Slide09AnviIntro() {
  const meta = [
    { label: "Format", value: "Original AI Series" },
    { label: "Genre", value: "Psychological Drama" },
    { label: "Pipeline", value: "Full 10-step" },
    { label: "Status", value: "In Production" },
  ];

  return (
    <Slide variant="red-tint">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left — text */}
        <div className="lg:col-span-7 space-y-6">
          <div className="animate-fade-up">
            <SlideTag>Chapter 05 · Project 01</SlideTag>
            <div
              className="font-display text-7xl md:text-8xl text-white text-glow-red tracking-wider mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ANVI
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
              An original AI show · Created, written, directed, generated, edited
            </div>
          </div>

          <p className="animate-fade-up delay-200 text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
            Anvi is my own original IP — a psychological drama series built entirely through the
            AI pipeline. Every frame is generated, every cut is intentional, and every character
            stays on-model across episodes. This is the project that proves the workflow can
            sustain long-form narrative, not just spots.
          </p>

          <div className="animate-fade-up delay-300 grid grid-cols-2 gap-3 max-w-lg">
            {meta.map((m) => (
              <div key={m.label} className="neumorphic-inset px-4 py-3 rounded-lg">
                <div className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono">
                  {m.label}
                </div>
                <div className="text-sm text-white font-medium mt-1">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="animate-fade-up delay-500 flex items-center gap-3 pt-2">
            <div className="glass-red px-4 py-2 rounded-full flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#e11d2a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                Original IP · End-to-end ownership
              </span>
            </div>
          </div>
        </div>

        {/* Right — visual */}
        <div className="lg:col-span-5">
          <div className="animate-fade-scale delay-300 space-y-3">
            <PlaceholderFrame
              label="ANVI"
              subtitle="Keyframe · Episode 01"
              aspect="cinema"
              variant="red"
            />
            <div className="grid grid-cols-2 gap-3">
              <PlaceholderFrame
                label="A"
                subtitle="Character plate"
                aspect="portrait"
                variant="noir"
              />
              <PlaceholderFrame
                label="B"
                subtitle="Location plate"
                aspect="portrait"
                variant="white"
              />
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

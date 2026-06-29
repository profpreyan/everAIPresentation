"use client";

import { Slide, SlideTag } from "../deck/slide";
import { Play, ExternalLink, Sparkles } from "lucide-react";

export function SlideAnviIntro() {
  const meta = [
    { label: "Format", value: "Original AI Series" },
    { label: "Genre", value: "Psychological Drama" },
    { label: "Pipeline", value: "Full 10-step" },
    { label: "Status", value: "In Production" },
  ];

  return (
    <Slide variant="red-tint">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left — text */}
        <div className="lg:col-span-5 space-y-5">
          <div className="animate-fade-up">
            <SlideTag>Project 01 · Original IP</SlideTag>
            <div
              className="font-display text-6xl md:text-7xl text-white text-glow-red tracking-wider mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ANVI
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
              An original AI show · Created · Written · Directed · Generated · Edited
            </div>
          </div>

          <p className="animate-fade-up delay-200 text-white/70 text-sm md:text-base leading-relaxed">
            Anvi is my own original IP — a psychological drama series built entirely through the
            AI pipeline. Every frame is generated, every cut is intentional, and every character
            stays on-model across episodes. This is the project that proves the workflow can
            sustain long-form narrative, not just spots.
          </p>

          <div className="animate-fade-up delay-300 grid grid-cols-2 gap-2.5">
            {meta.map((m) => (
              <div key={m.label} className="neumorphic-inset px-3 py-2.5 rounded-lg">
                <div className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-mono">
                  {m.label}
                </div>
                <div className="text-sm text-white font-medium mt-1">{m.value}</div>
              </div>
            ))}
          </div>

          <a
            href="https://youtu.be/dZEevbcDYHA"
            target="_blank"
            rel="noopener noreferrer"
            className="animate-fade-up delay-500 glass-red glow-border rounded-full px-4 py-2.5 inline-flex items-center gap-2.5 group"
          >
            <Play className="w-3.5 h-3.5 text-[#e11d2a] fill-[#e11d2a]" />
            <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
              Watch on YouTube
            </span>
            <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-[#e11d2a] transition-colors" />
          </a>
        </div>

        {/* Right — embedded YouTube */}
        <div className="lg:col-span-7">
          <div className="animate-fade-scale delay-300">
            <div
              className="relative w-full rounded-xl overflow-hidden cinema-frame"
              style={{ aspectRatio: "16 / 9" }}
            >
              {/* Corner markers */}
              <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-[#e11d2a]/70 z-10 pointer-events-none" />

              <iframe
                src="https://www.youtube.com/embed/dZEevbcDYHA?rel=0&modestbranding=1"
                title="Anvi — Original AI Show"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em] text-white/35 font-mono">
              <span className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#e11d2a]" />
                Live embedded preview · Click to play
              </span>
              <span>youtu.be/dZEevbcDYHA</span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

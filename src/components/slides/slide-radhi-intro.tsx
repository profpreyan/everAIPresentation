"use client";

import { Slide, SlideTag } from "../deck/slide";
import { Play, ExternalLink, Heart, Instagram } from "lucide-react";
import { Alert18 } from "./icons";

export function SlideRadhiIntro() {
  const meta = [
    { label: "Format", value: "AI Influencer Property" },
    { label: "Content", value: "Suggestive Story · 18+" },
    { label: "Pipeline", value: "Full 10-step" },
    { label: "Alignment", value: "Built for Candy.ai" },
  ];

  return (
    <Slide variant="red-tint">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left — embedded Instagram reel */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="animate-fade-scale delay-300">
            <div
              className="relative w-full mx-auto rounded-xl overflow-hidden cinema-frame bg-black"
              style={{ aspectRatio: "9 / 16", maxWidth: "320px" }}
            >
              {/* Corner markers */}
              <div className="absolute top-3 left-3 w-3 h-3 border-l-2 border-t-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute top-3 right-3 w-3 h-3 border-r-2 border-t-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-l-2 border-b-2 border-[#e11d2a]/70 z-10 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-r-2 border-b-2 border-[#e11d2a]/70 z-10 pointer-events-none" />

              <iframe
                src="https://www.instagram.com/reel/DYC3iEBMrMl/embed"
                title="Radhi — AI Influencer Reel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                scrolling="no"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
              />
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/35 font-mono">
              <Instagram className="w-3 h-3 text-[#e11d2a]" />
              <span>instagram.com/reel/DYC3iEBMrMl</span>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
          <div className="animate-fade-up">
            <SlideTag>Project 02 · AI Influencer</SlideTag>
            <div
              className="font-display text-6xl md:text-7xl text-white text-glow-red tracking-wider mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              RADHI
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
              AI influencer · Suggestive story-based 18+ content
            </div>
          </div>

          <p className="animate-fade-up delay-200 text-white/70 text-sm md:text-base leading-relaxed">
            Radhi is an AI influencer property built for suggestive, story-based 18+ content. Each
            post is a micro-narrative — character, tension, payoff — generated through the full
            pipeline and finished to a releasable standard. The format and tone are directly
            aligned with Candy.ai&apos;s flagship content vertical.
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

          <div className="animate-fade-up delay-500 flex items-center gap-3 pt-1 flex-wrap">
            <a
              href="https://www.instagram.com/reel/DYC3iEBMrMl/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-red glow-border rounded-full px-4 py-2.5 inline-flex items-center gap-2.5 group"
            >
              <Play className="w-3.5 h-3.5 text-[#e11d2a] fill-[#e11d2a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                Watch on Instagram
              </span>
              <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-[#e11d2a] transition-colors" />
            </a>
            <div className="glass px-3 py-2 rounded-full flex items-center gap-2">
              <Alert18 className="w-3.5 h-3.5 text-[#ff2a3a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">18+</span>
            </div>
            <div className="glass px-3 py-2 rounded-full flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-[#e11d2a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                Candy.ai aligned
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

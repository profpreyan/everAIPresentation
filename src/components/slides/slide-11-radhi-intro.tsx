"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { PlaceholderFrame } from "../deck/placeholder-frame";
import { Heart, Alert18 } from "./icons";

export function Slide11RadhiIntro() {
  const meta = [
    { label: "Format", value: "AI Influencer Property" },
    { label: "Content", value: "Suggestive Story · 18+" },
    { label: "Pipeline", value: "Full 10-step" },
    { label: "Alignment", value: "Built for Candy.ai" },
  ];

  return (
    <Slide variant="red-tint">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left — visual */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="animate-fade-scale delay-300 space-y-3">
            <PlaceholderFrame
              label="RADHI"
              subtitle="Hero portrait · locked identity"
              aspect="portrait"
              variant="red"
            />
            <div className="grid grid-cols-2 gap-3">
              <PlaceholderFrame
                label="01"
                subtitle="Story beat"
                aspect="square"
                variant="noir"
              />
              <PlaceholderFrame
                label="02"
                subtitle="Story beat"
                aspect="square"
                variant="white"
              />
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          <div className="animate-fade-up">
            <SlideTag>Chapter 06 · Project 02</SlideTag>
            <div
              className="font-display text-7xl md:text-8xl text-white text-glow-red tracking-wider mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              RADHI
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
              AI influencer · Suggestive story-based 18+ content
            </div>
          </div>

          <p className="animate-fade-up delay-200 text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
            Radhi is an AI influencer property built for suggestive, story-based 18+ content. Each
            post is a micro-narrative — character, tension, payoff — generated through the full
            pipeline and finished to a releasable standard. The format and tone are directly
            aligned with Candy.ai&apos;s flagship content vertical.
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

          <div className="animate-fade-up delay-500 flex items-center gap-3 pt-2 flex-wrap">
            <div className="glass-red px-4 py-2 rounded-full flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-[#e11d2a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                Candy.ai content aligned
              </span>
            </div>
            <div className="glass px-4 py-2 rounded-full flex items-center gap-2">
              <Alert18 className="w-3.5 h-3.5 text-[#ff2a3a]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white font-mono">
                18+ · Suggestive
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

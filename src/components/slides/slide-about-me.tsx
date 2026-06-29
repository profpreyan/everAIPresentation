"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { Building2, Clapperboard, Sparkles, MapPin } from "lucide-react";

export function SlideAboutMe() {
  const identity = [
    { icon: Building2, label: "Architect turned Creative Director", value: "B.Arch, HNGU Patan" },
    { icon: Clapperboard, label: "AI Film Director", value: "Since Jan 2026 · Preyan Mehta Labs" },
    { icon: Sparkles, label: "10+ years跨disciplinary", value: "Design · Education · Architecture · AI" },
    { icon: MapPin, label: "Based", value: "Gandhinagar, India · Remote worldwide" },
  ];

  const stack = [
    "Adobe / Affinity / DaVinci",
    "3ds Max · Maya · Blender",
    "ComfyUI · Flux · SDXL",
    "Runway · Kling 3 · Pika · Seedance 2 · Veo · LTX 2.3 · Higgsfield",
    "Midjourney · Nano Banana · GPT2 · Leonardo · Magnific",
    "Meshy3D · Rodin · Tripo3D",
    "ChatGPT · Claude · Grok · Gemini",
    "ElevenLabs · Suno · Riffusion · HeyGen",
    "Topaz · A.I. MCP Integration · Google NotebookLM",
    "Lovart · Replit · AI Studio",
  ];

  return (
    <Slide variant="charcoal">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left — name + intro */}
        <div className="lg:col-span-7 space-y-5">
          <div className="animate-fade-up">
            <SlideTag>About the Filmmaker</SlideTag>
            <div
              className="font-display text-5xl md:text-6xl lg:text-7xl text-white text-glow-red tracking-wider mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              PREYAN MEHTA
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40 font-mono mt-2">
              Creative Director · AI Film Director · Architect
            </div>
          </div>

          <p className="animate-fade-up delay-200 text-white/70 text-sm md:text-base leading-relaxed">
            I&apos;m an Architect turned Creative Director with 10+ years leading interdisciplinary
            teams across design, education, architecture, research, and emerging technologies. Since
            January 2026 I lead <span className="text-white font-semibold">Preyan Mehta Labs&apos; AI Media Studio</span> —
            directing AI-generated cinematic sequences and micro-dramas that have collectively
            crossed 1M+ views, at up to 80% lower production cost than conventional workflows.
          </p>

          <p className="animate-fade-up delay-300 text-white/60 text-sm leading-relaxed">
            My specialization is AI-powered storytelling, generative content workflows, visual
            communication systems, and digital product experiences — built on a foundation of
            art direction, brand strategy, and design systems thinking.
          </p>

          {/* Identity grid */}
          <div className="animate-fade-up delay-400 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {identity.map((it) => {
              const Icon = it.icon;
              return (
                <div key={it.label} className="glass rounded-lg p-3 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#e11d2a]/10 border border-[#e11d2a]/30 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-[#e11d2a]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-mono">
                      {it.label}
                    </div>
                    <div className="text-xs text-white/85 mt-0.5 leading-snug">{it.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — operating philosophy + stack */}
        <div className="lg:col-span-5 space-y-4">
          <div className="animate-fade-up delay-300 glass-red rounded-2xl p-5">
            <div className="text-[9px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono mb-2">
              How I operate
            </div>
            <div
              className="font-display text-2xl text-white tracking-wide mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              EXPERIMENT · LEARN · EDUCATE · CREATE · RESEARCH · REPEAT
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono">
              Systems · Modularity · Programmatic thinking
            </div>
          </div>

          <div className="animate-fade-up delay-500 neumorphic rounded-2xl p-5">
            <div className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-mono mb-3">
              Tool surface area · 200+ self-taught
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-[180px] overflow-y-auto pr-1">
              {stack.map((t) => (
                <span
                  key={t}
                  className="text-[9px] uppercase tracking-[0.15em] text-white/70 font-mono px-2 py-1 rounded-md bg-white/[0.04] border border-white/8 leading-tight"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

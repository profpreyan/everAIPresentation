"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { FileText, PenLine, Sparkles, Users, Palette, Wand2, Film, RefreshCw, Scissors, Clapperboard } from "lucide-react";

interface Step {
  num: number;
  title: string;
  desc: string;
  tools: string;
  icon: React.ComponentType<{ className?: string }>;
}

const steps: Step[] = [
  {
    num: 1,
    title: "Understand the Brief",
    desc: "Read the script or commercial brief end-to-end. Map tone, pacing, target audience, and the emotional beat that every frame must serve.",
    tools: "Script · Brief · Mood board",
    icon: FileText,
  },
  {
    num: 2,
    title: "First Draft",
    desc: "Write a human first pass — scene beats, shot list, character arcs, color intent. No AI yet. The director's intent must live on the page before it lives in pixels.",
    tools: "Markdown · Notion",
    icon: PenLine,
  },
  {
    num: 3,
    title: "LLM Enhancement",
    desc: "Feed the draft to ChatGPT / Grok / Gemini / Z / Claude for tonal sharpening, alt angles, dialogue passes, and structural critique. Iterate until the script is tighter than I could write alone.",
    tools: "ChatGPT · Grok · Gemini · Z · Claude",
    icon: Sparkles,
  },
  {
    num: 4,
    title: "Character & World Sheets",
    desc: "Generate characters, environment HDRIs, prop sheets, location sheets, and the visual language using GP2 / Nano Banana / Midjourney. Lock character consistency reference plates.",
    tools: "GP2 · Nano Banana · Midjourney",
    icon: Users,
  },
  {
    num: 5,
    title: "Art Direction",
    desc: "Write the art direction doc for the story/commercial/video — color theory, lens language, lighting grammar, costume, blocking. The cinematic spine everything hangs from.",
    tools: "Notion · Figma · PDF",
    icon: Palette,
  },
  {
    num: 6,
    title: "Art Direction Polish",
    desc: "Run the art direction through LLMs of choice to stress-test coherence, surface contradictions, and tighten the visual grammar before a single frame is generated.",
    tools: "Claude · Z · Gemini",
    icon: Wand2,
  },
  {
    num: 7,
    title: "Prompt Engineering",
    desc: "Convert art direction into structured prompts via instruction-tuned LLMs. Build reusable prompt templates with locked seeds, character refs, and style tokens for consistency.",
    tools: "Fine-tuned LLMs · ComfyUI prompts",
    icon: FileText,
  },
  {
    num: 8,
    title: "Generate · Review · Iterate",
    desc: "Generate frames and clips, A/B against the art direction, iterate on prompts, regenerate. Character consistency is enforced via ref images and ControlNet conditioning.",
    tools: "ComfyUI · SDXL · Flux · Runway · Kling · Pika · Seedance",
    icon: RefreshCw,
  },
  {
    num: 9,
    title: "Editor Hand-off",
    desc: "Bring selects into DaVinci Resolve / Premiere Pro. Organize bins, sync audio, build the assembly cut, lock narrative pacing before any VFX or grade work begins.",
    tools: "DaVinci Resolve · Premiere Pro",
    icon: Scissors,
  },
  {
    num: 10,
    title: "Composite · Edit · Polish",
    desc: "Full post: compositing, VFX, SFX, sound design, color grade, final delivery. The last 20% of the work that makes AI footage feel like a finished film.",
    tools: "Resolve · After Effects · Pro Tools",
    icon: Clapperboard,
  },
];

export function Slide04WorkflowOverview() {
  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 03 · The Pipeline</SlideTag>
          <SlideTitle className="mb-2">
            Ten steps. <span className="red-gradient-text">One signature.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-base leading-relaxed mt-4">
            Every project I ship passes through this exact pipeline. Nothing is skipped. The next
            four slides break it down phase by phase.
          </p>
        </div>

        {/* The 10-step grid */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className={`neumorphic glow-border p-3 rounded-lg animate-fade-up`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="step-badge w-7 h-7 rounded-md flex items-center justify-center font-display text-base text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-[#e11d2a]/70" />
                </div>
                <div className="text-[11px] font-semibold text-white/90 mb-0.5 leading-tight">
                  {s.title}
                </div>
                <div className="text-[8px] uppercase tracking-[0.1em] text-white/30 font-mono leading-tight">
                  {s.tools}
                </div>
              </div>
            );
          })}
        </div>

        {/* Phase legend */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-700">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e11d2a]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono">
              Steps 1-3 · Pre-Production
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff2a3a]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono">
              Steps 4-8 · Generation
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white/60" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono">
              Steps 9-10 · Post-Production
            </span>
          </div>
        </div>
      </div>
    </Slide>
  );
}

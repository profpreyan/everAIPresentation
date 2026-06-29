"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { FileText, PenLine, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  {
    num: 1,
    title: "Understand the Brief",
    icon: FileText,
    body: "Read the script or commercial brief end-to-end. Map tone, pacing, target audience, and the emotional beat every frame must serve. I keep a one-page beat sheet that becomes the north star for the rest of the pipeline.",
    bullets: [
      "Decode the emotional arc and the single feeling the audience should leave with",
      "Identify hard constraints — runtime, aspect ratio, brand voice, content rating",
      "Lock reference films, photography, and color references before touching a tool",
    ],
    tools: ["Script", "Brief", "Mood board", "Reference film library"],
  },
  {
    num: 2,
    title: "First Draft",
    icon: PenLine,
    body: "Write a human first pass — scene beats, shot list, character arcs, color intent. No AI yet. The director's intent must live on the page before it lives in pixels; otherwise every downstream step is just guessing.",
    bullets: [
      "Scene-by-scene beat sheet with intended camera language per beat",
      "Character introductions with explicit visual hooks",
      "Color and sound palette written as prose, not yet as prompts",
    ],
    tools: ["Markdown", "Notion", "Beat sheet templates"],
  },
  {
    num: 3,
    title: "LLM Enhancement",
    icon: Sparkles,
    body: "Feed the draft to ChatGPT, Grok, Gemini, Z, and Claude — different LLMs surface different weaknesses. I cross-pollinate the best revisions back into a master script. Iterate until the script is tighter than I could write alone.",
    bullets: [
      "Tonality pass — sharpen voice, kill filler, lock register",
      "Alt-angle pass — request 3 different structural takes, cherry-pick",
      "Dialogue pass — line-by-line compression for spoken-word rhythm",
    ],
    tools: ["ChatGPT", "Grok", "Gemini", "Z", "Claude"],
  },
];

export function Slide05PreProduction() {
  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Phase A · Pre-Production</SlideTag>
          <SlideTitle className="mb-2">
            Before <span className="red-gradient-text">a single pixel.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-base leading-relaxed mt-4">
            Steps 1–3. The cheapest place to fix a film is on the page. I over-invest here.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className={`glass glow-border rounded-2xl p-6 animate-fade-up delay-${(i + 1) * 100} relative`}
              >
                <div className="absolute -top-3 -left-3">
                  <span
                    className="step-badge w-10 h-10 rounded-xl flex items-center justify-center font-display text-xl text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-4 mt-2">
                  <Icon className="w-5 h-5 text-[#e11d2a]" />
                  <h3
                    className="font-display text-2xl text-white tracking-wide"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.title}
                  </h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{s.body}</p>
                <ul className="space-y-2 mb-5">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-white/70">
                      <ArrowRight className="w-3 h-3 text-[#e11d2a]/70 mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {s.tools.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-mono px-2 py-1 rounded-md bg-white/[0.03] border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

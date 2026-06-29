"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { Users, Palette, Wand2, FileText, ArrowRight } from "lucide-react";

const steps = [
  {
    num: 4,
    title: "Character & World Sheets",
    icon: Users,
    body: "Generate characters, environment HDRIs, prop sheets, location sheets, and the visual language using image generators. Lock character consistency reference plates that every downstream generation will condition against.",
    bullets: [
      "Character sheets — multi-angle turnarounds with locked identity tokens",
      "Environment HDRIs for relighting in post and consistent world building",
      "Prop & location sheets so objects stay on-model across shots",
      "Visual language doc — palette, lens choice, lighting grammar",
    ],
    tools: ["GP2", "Nano Banana", "Midjourney"],
  },
  {
    num: 5,
    title: "Art Direction",
    icon: Palette,
    body: "Write the art direction document for the story, commercial, or video. This is the cinematic spine — color theory, lens language, lighting grammar, costume, blocking. Every choice is justified against the script's emotional intent.",
    bullets: [
      "Color theory — primary, secondary, accent palettes per scene",
      "Lens language — focal length, depth of field, camera movement intent",
      "Lighting grammar — key/fill/rim ratios, time-of-day logic",
      "Costume & blocking — character silhouette and staging rules",
    ],
    tools: ["Notion", "Figma", "PDF spec doc"],
  },
  {
    num: 6,
    title: "Art Direction Polish",
    icon: Wand2,
    body: "Run the art direction doc through LLMs of choice to stress-test coherence, surface contradictions, and tighten the visual grammar. The LLM is a critic here, not a creator — it interrogates my direction before generation begins.",
    bullets: [
      "Coherence audit — flag palette or lens choices that fight the script",
      "Contradiction sweep — ensure blocking matches stated camera language",
      "Reference alignment — verify direction maps to chosen reference films",
    ],
    tools: ["Claude", "Z", "Gemini"],
  },
  {
    num: 7,
    title: "Prompt Engineering",
    icon: FileText,
    body: "Convert the polished art direction into structured prompts via instruction-tuned LLMs. Build reusable prompt templates with locked seeds, character reference images, and style tokens for character consistency across every shot.",
    bullets: [
      "Template library — per-scene prompt scaffolds with parameter slots",
      "Locked seeds & character ref image conditioning",
      "Style tokens (lens, light, palette) encoded as reusable variables",
      "Negative prompt discipline — explicit exclusion grammar",
    ],
    tools: ["Fine-tuned LLMs", "ComfyUI prompt nodes"],
  },
];

export function Slide06Generation() {
  return (
    <Slide variant="red-tint">
      <div className="flex h-full w-full flex-col justify-center">
        <div className="animate-fade-up">
          <SlideTag>Phase B · Generation Setup</SlideTag>
          <SlideTitle className="mb-2 text-3xl md:text-[2.6rem] lg:text-[3.2rem]">
            Build the <span className="red-gradient-text">cinematic spine.</span>
          </SlideTitle>
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-white/50">
            Steps 4–7. Where characters, worlds, and art direction are locked before a single
            generative frame is rendered. This phase is what separates consistent cinema from
            random pretty images.
          </p>
        </div>

        <div className="mt-4 grid flex-1 grid-cols-1 gap-3 md:grid-cols-2">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className={`neumorphic glow-border flex gap-3 rounded-2xl p-4 animate-fade-up delay-${(i + 1) * 100}`}
              >
                <div className="flex-shrink-0 flex flex-col items-center">
                  <span
                    className="step-badge mb-2 flex h-9 w-9 items-center justify-center rounded-xl font-display text-lg text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                  <div className="w-[1px] flex-1 bg-gradient-to-b from-[#e11d2a]/40 to-transparent" />
                </div>
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[#e11d2a]" />
                    <h3
                      className="font-display text-lg text-white tracking-wide"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {s.title}
                    </h3>
                  </div>
                  <p className="mb-2 text-[12px] leading-relaxed text-white/60">{s.body}</p>
                  <ul className="mb-2 space-y-1">
                    {s.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-white/70">
                        <ArrowRight className="mt-0.5 h-3 w-3 flex-shrink-0 text-[#e11d2a]/70" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] uppercase tracking-[0.2em] text-[#e11d2a] font-mono px-2 py-1 rounded-md bg-[#e11d2a]/8 border border-[#e11d2a]/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

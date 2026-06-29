"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { RefreshCw, Scissors, Clapperboard, ArrowRight } from "lucide-react";

const steps = [
  {
    num: 8,
    title: "Generate · Review · Iterate",
    icon: RefreshCw,
    body: "Generate frames and clips, A/B test against the art direction, iterate on prompts, regenerate. Character consistency is enforced via reference image conditioning, ControlNet pose guidance, and locked seeds. This loop runs dozens of times per shot.",
    bullets: [
      "Batch generation — 12–24 variants per shot, scored against art direction",
      "Character consistency via IP-Adapter, InstantID, and locked reference plates",
      "ControlNet for pose, depth, and edge conditioning — director-level blocking control",
      "Selective upscale — only the winning variant gets the expensive 4K pass",
    ],
    tools: ["ComfyUI", "SDXL", "Flux", "Runway", "Kling", "Pika", "Seedance"],
  },
  {
    num: 9,
    title: "Editor Hand-off",
    icon: Scissors,
    body: "Bring selects into DaVinci Resolve or Premiere Pro. Organize bins, sync audio, build the assembly cut, and lock narrative pacing before any VFX or grade work begins. The story has to breathe before it gets beautiful.",
    bullets: [
      "Bin structure — character, scene, B-roll, audio, VFX plates — every clip findable",
      "Assembly cut built to radio edit (audio-first) before any visual polish",
      "Pacing lock — frame-accurate cut points approved before color or VFX",
      "Dialogue & SFX spotting list prepared for sound design hand-off",
    ],
    tools: ["DaVinci Resolve", "Premiere Pro"],
  },
  {
    num: 10,
    title: "Composite · Edit · Polish",
    icon: Clapperboard,
    body: "Full post-production: compositing, VFX, SFX, sound design, color grade, and final delivery. This is the last 20% of the work that makes AI footage feel like a finished film — the difference between a demo reel and a release.",
    bullets: [
      "Compositing — blend AI layers, fix generation artifacts, integrate live plates",
      "VFX & SFX — particle, light wraps, atmospheric FX, screen replacements",
      "Sound design — foley, ambience, score mix, dialogue cleanup, final master",
      "Color grade — DaVinci Resolve node tree, LUT pipeline, delivery in HDR + SDR",
    ],
    tools: ["Resolve", "After Effects", "Pro Tools"],
  },
];

export function Slide07PostProduction() {
  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Phase C · Generate &amp; Finish</SlideTag>
          <SlideTitle className="mb-2">
            The loop, then <span className="red-gradient-text">the last 20%.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-base leading-relaxed mt-4">
            Steps 8–10. Where the generative loop runs hot, then post-production turns AI footage
            into a releasable film.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const isWide = i === 0;
            return (
              <div
                key={s.num}
                className={`${isWide ? "lg:col-span-1" : ""} glass glow-border rounded-2xl p-6 animate-fade-up delay-${(i + 1) * 100} relative`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="step-badge w-10 h-10 rounded-xl flex items-center justify-center font-display text-xl text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                  <Icon className="w-5 h-5 text-[#e11d2a]" />
                </div>
                <h3
                  className="font-display text-2xl text-white tracking-wide mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </h3>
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
                      className="text-[9px] uppercase tracking-[0.2em] text-[#e11d2a] font-mono px-2 py-1 rounded-md bg-[#e11d2a]/8 border border-[#e11d2a]/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Output banner */}
        <div className="mt-8 glass-red rounded-2xl p-5 flex items-center justify-center gap-4 animate-fade-up delay-500">
          <Clapperboard className="w-5 h-5 text-[#e11d2a]" />
          <span className="text-sm text-white/90 tracking-wide">
            Final delivery: <span className="text-white font-semibold">4K HDR master</span> + SDR
            broadcast version + social cutdowns, all from the same Resolve timeline.
          </span>
        </div>
      </div>
    </Slide>
  );
}

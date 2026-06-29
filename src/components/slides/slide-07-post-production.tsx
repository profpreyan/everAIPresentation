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
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-white/50">
            Steps 8–10. Where the generative loop runs hot, then post-production turns AI footage
            into a releasable film.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const isWide = i === 0;
            return (
              <div
                key={s.num}
                className={`${isWide ? "lg:col-span-1" : ""} glass glow-border relative rounded-2xl p-4 animate-fade-up delay-${(i + 1) * 100}`}
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <span
                    className="step-badge flex h-8 w-8 items-center justify-center rounded-lg font-display text-base text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.num}
                  </span>
                  <Icon className="h-3.5 w-3.5 text-[#e11d2a]" />
                </div>
                <h3
                  className="mb-2 font-display text-lg text-white tracking-wide"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </h3>
                <p className="mb-2 text-[12px] leading-relaxed text-white/60">{s.body}</p>
                <ul className="mb-3 space-y-1">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-white/70">
                      <ArrowRight className="mt-0.5 h-3 w-3 flex-shrink-0 text-[#e11d2a]/70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-3">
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
        <div className="glass-red mt-4 flex items-center justify-center gap-2.5 rounded-2xl p-3 animate-fade-up delay-500">
          <Clapperboard className="h-4 w-4 flex-shrink-0 text-[#e11d2a]" />
          <span className="text-[11px] tracking-wide text-white/90 sm:text-xs">
            Final delivery: <span className="text-white font-semibold">4K HDR master</span> + SDR
            broadcast version + social cutdowns, all from the same Resolve timeline.
          </span>
        </div>
      </div>
    </Slide>
  );
}

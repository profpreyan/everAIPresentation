"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";

interface Tool {
  name: string;
  category: string;
  role: string;
}

const tools: Tool[] = [
  { name: "ComfyUI", category: "Generation Core", role: "Node-based pipeline orchestration · ControlNet · IP-Adapter · custom workflows" },
  { name: "Stable Diffusion XL", category: "Image Synthesis", role: "Base image model · LoRA fine-tunes · character consistency plates" },
  { name: "Flux", category: "Image Synthesis", role: "High-fidelity prompt adherence · photoreal hero frames" },
  { name: "Runway", category: "AI Video", role: "Gen-3/Gen-4 motion · style transfer · motion brush" },
  { name: "Kling", category: "AI Video", role: "Long-take cinematic motion · character consistency" },
  { name: "Pika", category: "AI Video", role: "Fast motion sketching · Pikaffects · rapid ideation" },
  { name: "Seedance", category: "AI Video", role: "Multi-shot narrative generation · lip-sync" },
  { name: "Midjourney", category: "Image Direction", role: "Art direction boards · color & mood exploration" },
  { name: "Nano Banana", category: "Image Direction", role: "Character & prop sheet generation" },
  { name: "GP2", category: "Image Direction", role: "Stylized keyframe generation" },
  { name: "ChatGPT", category: "LLM Stack", role: "Script enhancement · prompt engineering · critique" },
  { name: "Claude", category: "LLM Stack", role: "Long-context art direction audit · coherence sweep" },
  { name: "Gemini", category: "LLM Stack", role: "Multimodal reference analysis · alt-angle passes" },
  { name: "Grok", category: "LLM Stack", role: "Tone sharpening · dialogue rhythm" },
  { name: "Z", category: "LLM Stack", role: "Structured prompt templates · batch generation" },
  { name: "DaVinci Resolve", category: "Post", role: "Edit · color grade · audio mix · delivery" },
  { name: "Premiere Pro", category: "Post", role: "Assembly cut · multi-cam · proxy workflow" },
  { name: "After Effects", category: "Post", role: "Compositing · VFX · motion graphics" },
  { name: "Pro Tools", category: "Post", role: "Sound design · foley · final mix master" },
];

const categories = ["Generation Core", "Image Synthesis", "AI Video", "Image Direction", "LLM Stack", "Post"];
const categoryColors: Record<string, string> = {
  "Generation Core": "bg-[#e11d2a]/15 border-[#e11d2a]/40 text-[#ff2a3a]",
  "Image Synthesis": "bg-[#8b0a14]/15 border-[#8b0a14]/40 text-[#e11d2a]",
  "AI Video": "bg-[#e11d2a]/15 border-[#e11d2a]/40 text-[#ff2a3a]",
  "Image Direction": "bg-white/[0.04] border-white/15 text-white/80",
  "LLM Stack": "bg-white/[0.04] border-white/15 text-white/80",
  Post: "bg-white/[0.04] border-white/15 text-white/80",
};

export function Slide08ToolStack() {
  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 04 · The Stack</SlideTag>
          <SlideTitle className="mb-2">
            Tools I <span className="red-gradient-text">actually use.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-sm leading-relaxed mt-3">
            Every tool in this stack has shipped real footage. The brief asked for hands-on
            ComfyUI / Runway / Kling / Pika / Seedance — that&apos;s the floor, not the ceiling.
          </p>
        </div>

        {/* Category filter chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 animate-fade-up delay-200">
          {categories.map((c) => (
            <span
              key={c}
              className={`text-[9px] uppercase tracking-[0.2em] font-mono px-2.5 py-1 rounded-full border ${categoryColors[c]}`}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Tool grid */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[52vh] overflow-y-auto pr-1.5">
          {tools.map((t, i) => (
            <div
              key={t.name}
              className="neumorphic glow-border rounded-lg p-3 animate-fade-up"
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <h3
                  className="font-display text-lg text-white tracking-wide"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {t.name}
                </h3>
                <span
                  className={`text-[7px] uppercase tracking-[0.15em] font-mono px-1.5 py-0.5 rounded border ${categoryColors[t.category]}`}
                >
                  {t.category}
                </span>
              </div>
              <p className="text-[11px] text-white/55 leading-snug">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

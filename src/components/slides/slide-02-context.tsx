"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";

export function Slide02Context() {
  const stats = [
    { value: "50M+", label: "Global Users" },
    { value: "2", label: "Flagship Brands" },
    { value: "1", label: "Proprietary Guard" },
    { value: "∞", label: "Niches to Dominate" },
  ];

  const brands = [
    {
      name: "Candy.ai",
      role: "World's largest AI companionship platform",
      desc: "Redefining companionship for millions — the flagship product line this application serves.",
      tag: "Flagship",
    },
    {
      name: "YumeAI",
      role: "Stylized & anime aesthetic expansion",
      desc: "Newest product push — catering to stylized niches, pushing the boundaries of visual creativity.",
      tag: "Expansion",
    },
    {
      name: "EverGuard",
      role: "Proprietary moderation system",
      desc: "Internal AI governing every build — ensuring safety, ethics, and human-first design across the portfolio.",
      tag: "Governance",
    },
  ];

  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 01 · The Brief</SlideTag>
          <SlideTitle className="mb-2">
            The company I&apos;m <span className="red-gradient-text">building for.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-sm leading-relaxed mt-3">
            EverAI is shaping what it means to connect with AI — not just shipping products, but
            creating entirely new categories. Understanding the brand stack shapes every shot I
            generate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-6">
          {brands.map((b, i) => (
            <div
              key={b.name}
              className={`glass glow-border rounded-xl p-4 animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="font-display text-2xl text-white tracking-wider"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {b.name}
                </div>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#e11d2a] font-mono px-2 py-0.5 border border-[#e11d2a]/30 rounded-full">
                  {b.tag}
                </span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono mb-2">
                {b.role}
              </div>
              <p className="text-white/65 text-xs leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2.5 animate-fade-up delay-500">
          {stats.map((s) => (
            <div
              key={s.label}
              className="neumorphic p-3 text-center rounded-lg"
            >
              <div
                className="font-display text-3xl red-gradient-text tracking-wider leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.value}
              </div>
              <div className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-mono mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

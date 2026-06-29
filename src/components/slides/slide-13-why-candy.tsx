"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { ShieldCheck, Sparkles, Globe2, Layers, Zap, Lock } from "lucide-react";

const pillars = [
  {
    icon: Sparkles,
    title: "Multi-Brand Mastery",
    body: "Candy.ai and YumeAI demand distinct visual languages. My art-direction-first pipeline is built to switch registers — photoreal for Candy, stylized anime for Yume — without retooling the core generation stack.",
  },
  {
    icon: ShieldCheck,
    title: "EverGuard-Aligned",
    body: "Every generation step in my pipeline includes a local guardrail pass. I build safety in before the upload, not after. EverGuard isn't a constraint — it's a delivery spec I already design against.",
  },
  {
    icon: Lock,
    title: "18+ Comfort, Proven",
    body: "Radhi is shipped 18+ suggestive content with character consistency and story discipline. I work with mature themes professionally — no hesitation, no quality compromise, full canon control.",
  },
  {
    icon: Zap,
    title: "R&D Velocity",
    body: "I run the full 10-step pipeline solo. No handoff friction, no waiting on departments. When Candy needs a new vertical tested, I can have a pilot cut in days, not weeks.",
  },
  {
    icon: Globe2,
    title: "Remote-Native",
    body: "Built for distributed teams. Async-first communication, version-controlled prompt libraries, and delivery pipelines that survive time-zone gaps. B2B engagement model already in place.",
  },
  {
    icon: Layers,
    title: "Seniority-Flexible",
    body: "Multiple seniority levels are considered — my pipeline scales with the role. Hands-on IC at one end, pipeline architect at the other. Same workflow, different altitude.",
  },
];

export function Slide13WhyCandyAI() {
  return (
    <Slide variant="red-tint">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 07 · Fit</SlideTag>
          <SlideTitle className="mb-2">
            Why <span className="red-gradient-text">CandyAI.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-base leading-relaxed mt-4">
            Six reasons this isn&apos;t a generic application. Each one maps to a stated priority in
            the brief and to a project I&apos;ve already shipped.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="glass glow-border rounded-2xl p-6 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#e11d2a]/10 border border-[#e11d2a]/30 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#e11d2a]" />
                  </div>
                  <h3
                    className="font-display text-xl text-white tracking-wide"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p className="text-white/65 text-sm leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <div className="mt-8 glass-red rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-up delay-600">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#e11d2a] font-mono mb-1">
              The short version
            </div>
            <p className="text-white/90 text-lg leading-snug max-w-2xl">
              I already do the work. CandyAI is the brand I want to do it for.
            </p>
          </div>
          <div
            className="font-display text-3xl red-gradient-text tracking-wider whitespace-nowrap"
            style={{ fontFamily: "var(--font-display)" }}
          >
            READY TO SHIP
          </div>
        </div>
      </div>
    </Slide>
  );
}

"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { GitBranch, MousePointerClick, Split, Workflow } from "lucide-react";

const pillars = [
  {
    icon: Split,
    title: "Non-Linear Storytelling",
    body: "I have worked on branching narratives where scenes are not fixed in one sequence. Story state, pacing, and character beats are designed to hold together even when the viewer takes different paths.",
  },
  {
    icon: MousePointerClick,
    title: "Interactive Storytelling",
    body: "I build story structures where the user's choice changes what happens next. The interaction is not cosmetic - it changes the branch, the emotional payoff, and the next content node.",
  },
  {
    icon: Workflow,
    title: "Choice-Aware Design",
    body: "The work is a mix of writing logic, visual continuity, and production planning: what changes, what stays canon, and how to keep the experience coherent across multiple branches.",
  },
  {
    icon: GitBranch,
    title: "Fit For AI Products",
    body: "That maps directly to products that want conversational characters, branching intimacy, adaptive scenes, and story arcs that respond to what the user does instead of replaying the same sequence every time.",
  },
];

export function Slide13InteractiveStorytelling() {
  return (
    <Slide variant="charcoal">
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Chapter 07 · Story Systems</SlideTag>
          <SlideTitle className="mb-2">
            Beyond linear video: <span className="red-gradient-text">interactive narrative.</span>
          </SlideTitle>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/55">
            I have worked on non-linear and interactive storytelling systems where the user&apos;s
            choice changes the path of the story. That is useful for AI characters, adaptive
            scenes, and story experiences built around response rather than passive viewing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="glass glow-border rounded-2xl p-6 animate-fade-up"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e11d2a]/30 bg-[#e11d2a]/10">
                    <Icon className="h-4 w-4 text-[#e11d2a]" />
                  </div>
                  <h3
                    className="font-display text-xl tracking-wide text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-white/65">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

"use client";

import { Slide, SlideTag, SlideTitle } from "../deck/slide";
import { TrendingUp, Users, Eye, Wrench, Globe2, BookOpen } from "lucide-react";

export function SlideExperience() {
  const metrics = [
    { icon: Wrench, value: "500+", label: "Multidisciplinary projects directed" },
    { icon: Eye, value: "15M+", label: "Cumulative views across campaigns" },
    { icon: Users, value: "5,000+", label: "Learners mentored across 3+ continents" },
    { icon: TrendingUp, value: "80%", label: "Production cost reduction via AI pipelines" },
    { icon: BookOpen, value: "6+", label: "Research papers · 1 authored book" },
    { icon: Globe2, value: "50+", label: "Workshops at universities worldwide" },
  ];

  const roles = [
    {
      period: "Jan 2026 — Present",
      role: "AI Film Director",
      org: "Preyan Mehta Labs · AI Media Studio",
      duration: "06 months",
      bullets: [
        "Directed 5+ AI-generated cinematic sequences & micro-dramas — 1M+ views",
        "End-to-end AI film projects at up to 80% lower production cost",
        "Built reusable AI production frameworks — concept-to-screen from weeks to days",
      ],
    },
    {
      period: "May 2013 — Present",
      role: "Creative Director",
      org: "Preyan Mehta Labs · Creative Consultancy Studio",
      duration: "10+ years",
      bullets: [
        "Directed 500+ multidisciplinary projects — branding, education, AI, digital media",
        "AI-augmented workflows cut design production time by up to 50%",
        "Cross-functional teams across designers, devs, educators, researchers, creators",
      ],
    },
    {
      period: "Jun 2024 — Jun 2025",
      role: "Design Consultant",
      org: "Synthetix Elements",
      duration: "01 year",
      bullets: [
        "Evaluated AI image & video GenAI workflows against brand & marketing KPIs",
        "Refined AI outputs via typography, composition, color theory & feedback frameworks",
        "Improved visual consistency & approval rates across OTT-focused creators",
      ],
    },
  ];

  return (
    <Slide>
      <div className="w-full">
        <div className="animate-fade-up">
          <SlideTag>Track Record</SlideTag>
          <SlideTitle className="mb-2">
            A decade of <span className="red-gradient-text">directed work.</span>
          </SlideTitle>
          <p className="text-white/50 max-w-2xl text-sm md:text-base leading-relaxed mt-3">
            Numbers from the CV — every metric below is shipped work, not aspirations. The AI
            film pipeline since Jan 2026 is built on top of 10+ years of creative direction.
          </p>
        </div>

        {/* Metrics row */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="neumorphic rounded-xl p-3 text-center animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <Icon className="w-4 h-4 text-[#e11d2a] mx-auto mb-2" />
                <div
                  className="font-display text-2xl red-gradient-text tracking-wider leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {m.value}
                </div>
                <div className="text-[9px] uppercase tracking-[0.15em] text-white/45 font-mono mt-1.5 leading-tight">
                  {m.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Roles timeline */}
        <div className="mt-6 space-y-2.5">
          {roles.map((r, i) => (
            <div
              key={r.role}
              className="glass rounded-xl p-4 animate-fade-up"
              style={{ animationDelay: `${(i + 4) * 100}ms` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-3">
                  <div className="text-[9px] uppercase tracking-[0.25em] text-[#e11d2a] font-mono">
                    {r.period}
                  </div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-mono mt-1">
                    {r.duration}
                  </div>
                </div>
                <div className="lg:col-span-3">
                  <div
                    className="font-display text-xl text-white tracking-wide leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {r.role}
                  </div>
                  <div className="text-xs text-white/55 mt-0.5">{r.org}</div>
                </div>
                <div className="lg:col-span-6">
                  <ul className="space-y-1">
                    {r.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-white/70">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#e11d2a] flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

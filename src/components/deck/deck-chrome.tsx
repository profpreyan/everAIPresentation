"use client";

import { useDeck } from "./deck-context";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function DeckChrome() {
  const { current, total, go, next, prev } = useDeck();
  const progress = ((current + 1) / total) * 100;

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#8b0a14] via-[#e11d2a] to-[#ff2a3a] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Top brand strip */}
      <div className="fixed top-3 left-6 right-6 z-40 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-[#e11d2a] animate-pulse" />
          REC · CANDY AI APPLICATION
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
          {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3">
        <button
          onClick={prev}
          disabled={current === 0}
          className="glass w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:border-[#e11d2a]/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 px-2">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="group relative py-2 px-1"
              aria-label={`Go to slide ${i + 1}`}
            >
              <span
                className={`block transition-all duration-300 ${
                  i === current
                    ? "w-8 h-1.5 bg-[#e11d2a] shadow-[0_0_12px_rgba(225,29,42,0.6)]"
                    : "w-1.5 h-1.5 bg-white/30 group-hover:bg-white/60 rounded-full"
                }`}
                style={{ borderRadius: i === current ? "2px" : "9999px" }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={next}
          disabled={current === total - 1}
          className="glass w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:border-[#e11d2a]/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Keyboard hint (only first slide) */}
      {current === 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 text-[10px] uppercase tracking-[0.3em] text-white/30 font-mono animate-pulse">
          Use ← → or scroll · Click dots to navigate
        </div>
      )}
    </>
  );
}

"use client";

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";

interface DeckContextValue {
  current: number;
  total: number;
  go: (i: number) => void;
  next: () => void;
  prev: () => void;
  isAnimating: boolean;
}

const DeckContext = createContext<DeckContextValue | null>(null);

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error("useDeck must be used inside <Deck>");
  return ctx;
}

interface DeckProps {
  total: number;
  children: ReactNode;
}

export function Deck({ total, children }: DeckProps) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const go = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(total - 1, i));
      if (next === current) return;
      setIsAnimating(true);
      setCurrent(next);
      window.setTimeout(() => setIsAnimating(false), 600);
    },
    [total, current]
  );

  const next = useCallback(() => go(current + 1), [go, current]);
  const prev = useCallback(() => go(current - 1), [go, current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        e.preventDefault();
        go(0);
      } else if (e.key === "End") {
        e.preventDefault();
        go(total - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, go, total]);

  // Wheel navigation (debounced)
  useEffect(() => {
    let lastWheel = 0;
    const handler = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheel < 800) return;
      if (Math.abs(e.deltaY) < 30) return;
      lastWheel = now;
      if (e.deltaY > 0) next();
      else prev();
    };
    window.addEventListener("wheel", handler, { passive: true });
    return () => window.removeEventListener("wheel", handler);
  }, [next, prev]);

  return (
    <DeckContext.Provider value={{ current, total, go, next, prev, isAnimating }}>
      {children}
    </DeckContext.Provider>
  );
}

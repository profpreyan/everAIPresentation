"use client";

interface PlaceholderFrameProps {
  label: string;
  subtitle?: string;
  aspect?: "cinema" | "square" | "portrait";
  variant?: "red" | "noir" | "white";
  className?: string;
}

export function PlaceholderFrame({
  label,
  subtitle,
  aspect = "cinema",
  variant = "red",
  className = "",
}: PlaceholderFrameProps) {
  const aspectClass =
    aspect === "cinema" ? "aspect-[2.39/1]" : aspect === "square" ? "aspect-square" : "aspect-[3/4]";

  const gradient =
    variant === "red"
      ? "from-[#1a0507] via-[#0d0304] to-[#050505]"
      : variant === "white"
      ? "from-[#1a1a1a] via-[#0d0d0d] to-[#050505]"
      : "from-[#0d0d0d] via-[#080808] to-[#050505]";

  return (
    <div
      className={`relative ${aspectClass} w-full bg-gradient-to-br ${gradient} rounded-xl overflow-hidden cinema-frame ${className}`}
    >
      {/* Corner markers */}
      <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-[#e11d2a]/60" />
      <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-[#e11d2a]/60" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-[#e11d2a]/60" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-[#e11d2a]/60" />

      {/* Scan line */}
      <div className="absolute inset-0 scan-line" />

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6">
        <div className="w-12 h-12 rounded-full border border-[#e11d2a]/40 flex items-center justify-center animate-pulse-red">
          <span className="w-3 h-3 rounded-full bg-[#e11d2a]" />
        </div>
        <div
          className="font-display text-3xl md:text-4xl text-white text-glow-red tracking-wider"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {label}
        </div>
        {subtitle && (
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
            {subtitle}
          </div>
        )}
      </div>

      {/* Film strip borders */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#0d0d0d] flex">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="flex-1 border-r border-[#1a1a1a]" />
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0d0d0d] flex">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="flex-1 border-r border-[#1a1a1a]" />
        ))}
      </div>
    </div>
  );
}

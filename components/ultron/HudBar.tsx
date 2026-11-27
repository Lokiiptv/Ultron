import React from "react";

interface HudBarProps {
  current: number;
  total?: number;
  label?: string;
  className?: string;
}

export function HudBar({ current, total = 8, label, className = "" }: HudBarProps) {
  const currentFormatted = String(current).padStart(2, "0");
  const totalFormatted = String(total).padStart(2, "0");
  const textLabel = label || `ULTRON · ${currentFormatted} / ${totalFormatted}`;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Segmented Thin Bars */}
      <div className="flex items-center gap-1.5 flex-1">
        {Array.from({ length: total }).map((_, i) => {
          const isFilled = i < current;
          return (
            <div
              key={i}
              className="h-1.5 flex-1 rounded-sm transition-all duration-300"
              style={{
                background: isFilled
                  ? "linear-gradient(90deg, #FF7A1A, #3CC8FF)"
                  : "rgba(255, 255, 255, 0.12)",
                boxShadow: isFilled ? "0 0 6px rgba(255, 122, 26, 0.5)" : "none",
              }}
            />
          );
        })}
      </div>

      {/* Mono Label */}
      <span className="font-mono-hud text-[11px] text-[#9FB0D6] tracking-widest whitespace-nowrap">
        {textLabel}
      </span>
    </div>
  );
}

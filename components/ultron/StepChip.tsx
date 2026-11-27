import React from "react";

interface StepChipProps {
  label: string;
  variant?: "orange" | "cyan" | "live" | "demo";
  className?: string;
}

export function StepChip({ label, variant = "orange", className = "" }: StepChipProps) {
  let styleClasses = "bg-[#FF7A1A] text-[#0E1424]";

  if (variant === "cyan") {
    styleClasses = "bg-[#3CC8FF] text-[#0E1424]";
  } else if (variant === "live") {
    styleClasses = "bg-[#22C55E] text-white";
  } else if (variant === "demo") {
    styleClasses = "bg-[#FF7A1A]/20 text-[#FF7A1A] border border-[#FF7A1A]/40";
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono-hud font-bold tracking-wider uppercase select-none ${styleClasses} ${className}`}
    >
      {label}
    </span>
  );
}

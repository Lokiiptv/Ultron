import React from "react";

interface ScreenCardProps {
  url?: string;
  badge?: string;
  badgeType?: "DEMO" | "LIVE" | "STEP" | "ACTIVE";
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export function ScreenCard({
  url = "ultron.system/command",
  badge,
  badgeType = "DEMO",
  children,
  className = "",
  action,
}: ScreenCardProps) {
  return (
    <div
      className={`screen-card bg-[#F7F8FC] text-[#0E1424] border border-[#E3E6EF] rounded-[28px] overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Top Browser Bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E3E6EF] bg-white/80 select-none">
        {/* Traffic Light Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
        </div>

        {/* URL Pill Field */}
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-[#EDF0F7] border border-[#DCE1EE] text-xs font-mono-hud text-[#4A5568] max-w-[340px] truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2E6BFF]" />
          <span className="truncate">{url}</span>
        </div>

        {/* Right Badge or Actions */}
        <div className="flex items-center gap-2">
          {badge && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono-hud font-bold tracking-widest ${
                badgeType === "LIVE"
                  ? "bg-[#22C55E]/20 text-[#16A34A] border border-[#22C55E]/40"
                  : badgeType === "STEP"
                  ? "bg-[#FF7A1A] text-white"
                  : "bg-[#FF7A1A]/15 text-[#FF7A1A] border border-[#FF7A1A]/40"
              }`}
            >
              {badge}
            </span>
          )}
          {action}
        </div>
      </div>

      {/* Card Inner Content */}
      <div className="p-6">{children}</div>
    </div>
  );
}

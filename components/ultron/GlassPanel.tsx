import React from "react";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function GlassPanel({ children, className = "", onClick }: GlassPanelProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-[rgba(14,20,36,0.72)] border-[1.5px] border-[rgba(255,255,255,0.14)] rounded-[22px] backdrop-blur-[16px] shadow-2xl transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}

"use client";

import React, { useMemo } from "react";

interface CaptionProps {
  speaker?: "user" | "ultron";
  text: string;
  isStreaming?: boolean;
  className?: string;
}

export function Caption({
  speaker = "ultron",
  text,
  isStreaming = false,
  className = "",
}: CaptionProps) {
  // Highlight keywords in orange (#FF8A2E) and secondary ones in cyan (#5CD3FF)
  const highlightedTokens = useMemo(() => {
    if (!text) return null;

    const orangeKeywords = new Set([
      "ultron",
      "briefing",
      "boat",
      "youtube",
      "reliance",
      "subscribers",
      "approval",
      "scheduled",
      "aaj",
      "views",
      "monetization",
      "hours",
      "46k",
      "video",
      "draft",
    ]);

    const cyanKeywords = new Set([
      "online",
      "nominal",
      "meet",
      "sync",
      "ai",
      "gemini",
      "elevenlabs",
      "dma",
      "rsi",
      "agent",
      "swarms",
      "saas",
      "task",
      "ready",
      "ist",
      "3:30",
      "6:00",
    ]);

    const words = text.split(" ");
    return words.map((word, idx) => {
      const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, "");
      let colorClass = "text-white/90";

      if (orangeKeywords.has(cleanWord)) {
        colorClass = "text-[#FF8A2E] font-bold drop-shadow-[0_0_8px_rgba(255,138,46,0.4)]";
      } else if (cyanKeywords.has(cleanWord)) {
        colorClass = "text-[#5CD3FF] font-semibold drop-shadow-[0_0_8px_rgba(92,211,255,0.4)]";
      }

      return (
        <span key={idx} className={`${colorClass} transition-colors duration-200 mr-1.5 inline-block`}>
          {word}
        </span>
      );
    });
  }, [text]);

  if (!text) return null;

  return (
    <div
      className={`relative inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#0E1424]/85 border border-white/15 backdrop-blur-xl shadow-2xl max-w-2xl text-center select-none ${className}`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${
            speaker === "ultron"
              ? "bg-[#FF7A1A] animate-ping"
              : "bg-[#3CC8FF] animate-pulse"
          }`}
        />
        <span className="font-mono-hud text-[10px] text-[#9FB0D6] uppercase tracking-widest">
          {speaker === "ultron" ? "ULTRON" : "YOU"}
        </span>
      </div>

      <div className="font-space text-sm sm:text-base font-bold text-left leading-relaxed">
        {highlightedTokens}
        {isStreaming && (
          <span className="inline-block w-2 h-4 bg-[#FF7A1A] animate-pulse ml-1 align-middle" />
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useMemo } from "react";
import { CoreState } from "../../lib/types";

interface UltronCoreProps {
  state?: CoreState;
  size?: number;
  audioLevel?: number; // 0 to 1 (from mic or Web Audio AnalyserNode)
  onClick?: () => void;
  className?: string;
}

export function UltronCore({
  state = "idle",
  size = 320,
  audioLevel = 0,
  onClick,
  className = "",
}: UltronCoreProps) {
  // Pre-calculate 72 tick marks for Ring 3
  const ticks = useMemo(() => {
    return Array.from({ length: 72 }).map((_, i) => {
      const angle = (i * 360) / 72;
      const isMajor = i % 6 === 0;
      const rInner = isMajor ? 116 : 121;
      const rOuter = 127;
      const rad = (angle * Math.PI) / 180;
      const x1 = 150 + rInner * Math.cos(rad);
      const y1 = 150 + rInner * Math.sin(rad);
      const x2 = 150 + rOuter * Math.cos(rad);
      const y2 = 150 + rOuter * Math.sin(rad);
      return {
        id: i,
        x1,
        y1,
        x2,
        y2,
        isMajor,
        color: isMajor ? "#FF7A1A" : "#3CC8FF",
        strokeWidth: isMajor ? 2.5 : 1.2,
        opacity: isMajor ? 0.95 : 0.6,
      };
    });
  }, []);

  // Compute dynamic scale and animations based on state and audio level
  const dynamicScale = useMemo(() => {
    if (state === "listening") {
      return 1 + audioLevel * 0.28;
    }
    if (state === "speaking") {
      return 1 + audioLevel * 0.35;
    }
    if (state === "thinking") {
      return 1.04;
    }
    return 1;
  }, [state, audioLevel]);

  // Ring speed classes based on state
  const ring1Class =
    state === "listening"
      ? "animate-spin-cw-medium"
      : state === "thinking"
      ? "animate-spin-cw-slow"
      : state === "speaking"
      ? "animate-spin-cw-medium"
      : "animate-spin-cw-slow";

  const ring2Class =
    state === "listening"
      ? "animate-spin-ccw-faster"
      : state === "thinking"
      ? "animate-spin-ccw-fast"
      : state === "speaking"
      ? "animate-spin-ccw-faster"
      : "animate-spin-ccw-fast";

  const ring4Class =
    state === "listening" || state === "speaking"
      ? "animate-spin-cw-medium"
      : "animate-spin-cw-slow";

  // Shockwave trigger on loud syllables
  const isLoud = (state === "speaking" || state === "listening") && audioLevel > 0.45;

  return (
    <div
      onClick={onClick}
      className={`relative flex items-center justify-center select-none cursor-pointer transition-transform duration-300 ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      {/* Outer Soft Blue & Cyan Glow */}
      <div
        className="absolute inset-0 rounded-full blur-[45px] transition-all duration-500 pointer-events-none"
        style={{
          background:
            state === "listening"
              ? "radial-gradient(circle, rgba(60,200,255,0.6) 0%, rgba(46,107,255,0.3) 60%, transparent 80%)"
              : state === "thinking"
              ? "radial-gradient(circle, rgba(255,122,26,0.6) 0%, rgba(255,176,103,0.3) 60%, transparent 80%)"
              : state === "speaking"
              ? "radial-gradient(circle, rgba(46,107,255,0.55) 0%, rgba(255,122,26,0.3) 70%, transparent 85%)"
              : "radial-gradient(circle, rgba(46,107,255,0.4) 0%, rgba(60,200,255,0.18) 60%, transparent 80%)",
          transform: `scale(${dynamicScale})`,
        }}
      />

      {/* Shockwave Rings on Loud Audio */}
      {isLoud && (
        <>
          <div
            className="absolute rounded-full border border-[#FF7A1A]/70 animate-shockwave pointer-events-none"
            style={{ width: `${size * 0.8}px`, height: `${size * 0.8}px` }}
          />
          <div
            className="absolute rounded-full border border-[#3CC8FF]/80 animate-shockwave pointer-events-none"
            style={{
              width: `${size * 0.95}px`,
              height: `${size * 0.95}px`,
              animationDelay: "0.4s",
            }}
          />
        </>
      )}

      {/* SVG Orb Layer */}
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full relative z-10"
        style={{ transformOrigin: "center center" }}
      >
        <defs>
          {/* Core Radial Gradient: White center -> Peach #FFE0C2 -> Orange -> Transparent */}
          <radialGradient id="ultronCoreGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="28%" stopColor="#FFE0C2" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FF7A1A" stopOpacity="0.8" />
            <stop offset="90%" stopColor="#FF7A1A" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0" />
          </radialGradient>

          {/* Ring 3 Gradient: Orange to Cyan */}
          <linearGradient id="ring3Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A1A" />
            <stop offset="50%" stopColor="#FFB067" />
            <stop offset="100%" stopColor="#3CC8FF" />
          </linearGradient>

          {/* Filter for subtle glow */}
          <filter id="coreGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ring 1: Thin orange dashed circle (dash pattern 46/18/8/18) rotating CW slowly */}
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="none"
          stroke="#FF7A1A"
          strokeWidth="1.6"
          strokeDasharray="46 18 8 18"
          strokeLinecap="round"
          className={ring1Class}
          opacity={state === "thinking" ? 0.95 : 0.75}
        />

        {/* Ring 2: Thick cyan segmented ring (130/70 dashes) rotating CCW faster */}
        <circle
          cx="150"
          cy="150"
          r="133"
          fill="none"
          stroke="#3CC8FF"
          strokeWidth="3.4"
          strokeDasharray="130 70"
          strokeLinecap="round"
          className={ring2Class}
          opacity={state === "listening" ? 1 : 0.85}
        />

        {/* Ring 3: Thin ring with orange->cyan gradient + 72 tick marks */}
        <circle
          cx="150"
          cy="150"
          r="127"
          fill="none"
          stroke="url(#ring3Gradient)"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <g className={ring1Class}>
          {ticks.map((t) => (
            <line
              key={t.id}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.color}
              strokeWidth={t.strokeWidth}
              strokeLinecap="round"
              opacity={t.opacity}
            />
          ))}
        </g>

        {/* Ring 4: Dotted white ring rotating fast */}
        <circle
          cx="150"
          cy="150"
          r="108"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeDasharray="3 8"
          className={ring4Class}
          opacity={state === "thinking" ? 0.9 : 0.65}
        />

        {/* Ring 5: Inner guide track */}
        <circle
          cx="150"
          cy="150"
          r="86"
          fill="none"
          stroke="rgba(60, 200, 255, 0.4)"
          strokeWidth="1"
          strokeDasharray="12 6"
        />

        {/* Core Breathing Orb with dynamic scale */}
        <g
          style={{
            transform: `scale(${dynamicScale})`,
            transformOrigin: "150px 150px",
            transition: "transform 0.08s ease-out",
          }}
          className={state === "idle" ? "animate-core-breathe" : ""}
        >
          {/* Main Core Radial Gradient Body */}
          <circle
            cx="150"
            cy="150"
            r="64"
            fill="url(#ultronCoreGradient)"
            filter="url(#coreGlow)"
          />

          {/* White Center Eye: Ring + Central Dot */}
          <circle
            cx="150"
            cy="150"
            r="16"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            opacity="0.95"
          />
          <circle
            cx="150"
            cy="150"
            r="6"
            fill="#FFFFFF"
            opacity="1"
            filter="drop-shadow(0 0 4px #FFFFFF)"
          />
          {/* Eye pupil accent */}
          <circle
            cx="150"
            cy="150"
            r="2"
            fill="#FF7A1A"
          />
        </g>
      </svg>

      {/* Floating State Badge Label below or over orb */}
      <div className="absolute -bottom-7 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1424]/90 border border-white/10 text-[10px] font-mono-hud text-white/80 shadow-lg backdrop-blur-md">
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{
            backgroundColor:
              state === "listening"
                ? "#3CC8FF"
                : state === "thinking"
                ? "#FF7A1A"
                : state === "speaking"
                ? "#22C55E"
                : "#2E6BFF",
          }}
        />
        <span>{state.toUpperCase()}</span>
      </div>
    </div>
  );
}

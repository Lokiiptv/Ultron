"use client";

import React, { useMemo } from "react";

export function BackgroundLayers() {
  // Pre-generate random particle positions once for stable rendering
  const particles = useMemo(() => {
    return Array.from({ length: 42 }).map((_, i) => ({
      id: i,
      left: `${(i * 2.38 + 3) % 94}%`,
      delay: `${(i * 0.43) % 12}s`,
      duration: `${10 + ((i * 1.7) % 14)}s`,
      size: i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
      color: i % 2 === 0 ? "#FF7A1A" : "#3CC8FF",
      opacity: 0.25 + ((i * 0.1) % 0.55),
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Layer 1: Solid Background */}
      <div className="absolute inset-0 bg-[#060912]" />

      {/* Layer 2: Drifting Radial Glows */}
      {/* Orange Glow - Top Right */}
      <div
        className="absolute -top-32 -right-32 w-[650px] h-[650px] rounded-full blur-[140px] opacity-30 glow-orange-drift pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FF7A1A 0%, rgba(255, 122, 26, 0.4) 45%, transparent 70%)",
        }}
      />
      {/* Blue Glow - Bottom Left */}
      <div
        className="absolute -bottom-32 -left-32 w-[700px] h-[700px] rounded-full blur-[150px] opacity-30 glow-blue-drift pointer-events-none"
        style={{
          background: "radial-gradient(circle, #2E6BFF 0%, rgba(60, 200, 255, 0.35) 50%, transparent 70%)",
        }}
      />

      {/* Layer 3: Perspective Grid Floor (Bottom 40%) */}
      <div className="perspective-grid-floor" />

      {/* Layer 4: Floating Particles Upward */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              opacity: p.opacity,
              animation: `particle-float ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Layer 5: Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, transparent 40%, rgba(6, 9, 18, 0.82) 100%)",
        }}
      />
    </div>
  );
}

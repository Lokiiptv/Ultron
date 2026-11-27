"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  Calendar,
  PhoneCall,
  TrendingUp,
  Brain,
  CheckSquare,
  Settings,
} from "lucide-react";
import { YoutubeIcon } from "./Icons";

export const navigationItems = [
  { name: "Core", href: "/", icon: Sparkles },
  { name: "YouTube", href: "/youtube", icon: YoutubeIcon },
  { name: "Meetings", href: "/meetings", icon: Calendar },
  { name: "Calls", href: "/calls", icon: PhoneCall },
  { name: "Stocks", href: "/stocks", icon: TrendingUp },
  { name: "Memory", href: "/memory", icon: Brain },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Left Slim Icon Rail */}
      <aside className="hidden md:flex flex-col items-center justify-between w-20 py-6 border-r border-white/10 bg-[#060912]/90 backdrop-blur-xl z-20 shrink-0">
        <div className="flex flex-col items-center gap-5 w-full">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative group flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300"
              >
                {/* Active Indicator Bar on Left */}
                {isActive && (
                  <span className="absolute left-0 top-3 bottom-3 w-1 bg-gradient-sig rounded-r-full shadow-[0_0_8px_#FF7A1A]" />
                )}

                <div
                  className={`flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-sig text-[#060912] shadow-lg shadow-[#FF7A1A]/30 scale-105"
                      : "text-[#9FB0D6] hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Tooltip on hover */}
                <div className="absolute left-16 px-2.5 py-1 rounded-lg bg-[#0E1424] border border-white/15 text-white text-xs font-mono-hud whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50">
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Rail Indicator */}
        <div className="flex flex-col items-center gap-1.5 select-none">
          <span className="w-2 h-2 rounded-full bg-[#3CC8FF] animate-pulse" />
          <span className="text-[9px] font-mono-hud text-[#9FB0D6]/70 uppercase tracking-widest">
            HUD
          </span>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#060912]/95 border-t border-white/10 backdrop-blur-2xl px-2 py-1.5 flex items-center justify-around">
        {navigationItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                isActive ? "text-[#FF7A1A]" : "text-[#9FB0D6]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-mono-hud">{item.name}</span>
            </Link>
          );
        })}

        {/* Central Core Orb Button on Mobile */}
        <Link
          href="/"
          className="-mt-6 flex items-center justify-center w-13 h-13 rounded-full bg-gradient-sig text-[#060912] shadow-lg shadow-[#FF7A1A]/40 active:scale-95 transition-transform border-2 border-[#060912]"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
        </Link>

        {navigationItems.slice(4).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                isActive ? "text-[#FF7A1A]" : "text-[#9FB0D6]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-mono-hud">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

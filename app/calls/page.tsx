"use client";

import React, { useState, useEffect } from "react";
import {
  PhoneCall,
  PhoneForwarded,
  Clock,
  Shield,
  Bot,
  Settings,
  Activity,
  User,
  Radio,
} from "lucide-react";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { mockCalls, mockReceptionistSettings } from "../../lib/integrations/mocks/mockCalls";
import { CallLogItem } from "../../lib/types";

export default function CallsScreen() {
  const { showToast } = useUltron();

  const [calls, setCalls] = useState<CallLogItem[]>(mockCalls);
  const [settings, setSettings] = useState(mockReceptionistSettings);
  const [isLiveCallActive, setIsLiveCallActive] = useState(true);
  const [greetingText, setGreetingText] = useState(settings.greetingText);

  // Simulated waveform levels
  const [waveHeights, setWaveHeights] = useState([20, 45, 75, 90, 60, 30, 80, 50, 65, 35, 70, 40]);

  useEffect(() => {
    if (!isLiveCallActive) return;
    const interval = setInterval(() => {
      setWaveHeights((prev) =>
        prev.map(() => 15 + Math.floor(Math.random() * 85))
      );
    }, 180);
    return () => clearInterval(interval);
  }, [isLiveCallActive]);

  const handleCallBack = async (caller: string) => {
    showToast(`📞 Initiating outbound callback to ${caller} via Vapi Telephony.`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings((prev) => ({ ...prev, greetingText }));
    showToast("✓ AI Receptionist greeting & business rules updated.");
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={7} total={8} label="MODULE · CALLS & RECEPTIONIST" />
        <div className="flex items-center gap-3">
          <StepChip label="VAPI AGENT CONNECTED" variant="cyan" />
          <span className="font-mono-hud text-xs text-[#9FB0D6]">
            NUMBER: +91 80004 92810
          </span>
        </div>
      </div>

      {/* Live Call In Progress Card (When Active) */}
      {isLiveCallActive && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0E1424] to-[#16213E] border-2 border-[#3CC8FF]/50 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-[#3CC8FF]/15 border border-[#3CC8FF]/40 text-[#3CC8FF]">
                <Radio className="w-7 h-7 animate-pulse" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#22C55E] animate-ping" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-hud text-[10px] bg-[#3CC8FF] text-[#060912] font-black px-2 py-0.5 rounded-full">
                    LIVE CALL IN PROGRESS
                  </span>
                  <span className="font-mono-hud text-xs text-[#9FB0D6]">02:14</span>
                </div>
                <h4 className="font-space font-bold text-white text-lg mt-0.5">
                  Incoming from: Rohan Sharma (boAt Audio Lead)
                </h4>
                <p className="text-xs text-[#9FB0D6]">
                  Ultron AI Receptionist handling. Greeting played, collecting campaign brief.
                </p>
              </div>
            </div>

            {/* Animated Audio Waveform */}
            <div className="flex items-center gap-1.5 h-12 px-4 py-2 rounded-2xl bg-[#060912]/80 border border-white/10 shrink-0">
              {waveHeights.map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-full transition-all duration-150"
                  style={{
                    height: `${h}%`,
                    background:
                      i % 2 === 0
                        ? "linear-gradient(to top, #2E6BFF, #3CC8FF)"
                        : "linear-gradient(to top, #FF7A1A, #FFB067)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Call Logs (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <span className="font-mono-hud text-xs text-[#9FB0D6] block">
            RECENT CALL LOGS & AI SUMMARIES
          </span>

          <div className="space-y-3">
            {calls.map((call) => {
              let badgeColor = "bg-[#2E6BFF]/15 text-[#2E6BFF]";
              if (call.intent === "Brand deal") badgeColor = "bg-[#FF7A1A]/15 text-[#FF7A1A]";
              if (call.intent === "Spam") badgeColor = "bg-[#DC2626]/15 text-[#DC2626]";

              return (
                <div
                  key={call.id}
                  className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 hover:border-white/20 transition-all space-y-3 shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white/5 text-[#9FB0D6]">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-space font-bold text-white text-base">
                            {call.caller}
                          </h4>
                          <span className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] font-bold ${badgeColor}`}>
                            {call.intent.toUpperCase()}
                          </span>
                        </div>
                        <span className="font-mono-hud text-xs text-[#64748B]">
                          {call.phone} · {call.startedAt} ({call.durationSeconds}s)
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCallBack(call.caller)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono-hud text-xs font-bold transition-all"
                    >
                      <PhoneForwarded className="w-3.5 h-3.5 text-[#3CC8FF]" />
                      Call Back
                    </button>
                  </div>

                  <p className="text-xs text-[#CBD5E1] leading-relaxed bg-[#060912]/60 p-3 rounded-xl border border-white/5 font-sans">
                    {call.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Receptionist Settings Card */}
        <ScreenCard
          url="vapi.ai/receptionist"
          badge="AI AGENT CONFIG"
          className="shadow-2xl h-fit"
        >
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-hud text-[#2E6BFF] font-bold mb-1">
                <Settings className="w-4 h-4" />
                <span>AI RECEPTIONIST CONFIG</span>
              </div>
              <h4 className="font-space font-bold text-base text-[#0E1424]">
                Automated Phone Agent
              </h4>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  SPOKEN GREETING (MANDATORY AI IDENTITY)
                </label>
                <textarea
                  rows={4}
                  value={greetingText}
                  onChange={(e) => setGreetingText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E6EF] text-xs text-[#0E1424] leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#FF7A1A]"
                />
              </div>

              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  BUSINESS HOURS
                </label>
                <input
                  type="text"
                  readOnly
                  value={settings.businessHours}
                  className="w-full px-3 py-2 rounded-xl border border-[#E3E6EF] text-xs text-[#64748B] bg-[#EDF0F7]"
                />
              </div>

              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  INFORMATION FIELDS COLLECTED
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {settings.collectFields.map((field, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-[#EDF0F7] text-xs font-mono text-[#0E1424]"
                    >
                      ✓ {field}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  FORWARDING RULES
                </label>
                <p className="text-xs text-[#64748B] bg-[#F7F8FC] p-2.5 rounded-xl border border-[#E3E6EF]">
                  {settings.forwardRules}
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
              >
                Save Receptionist Settings
              </button>
            </form>
          </div>
        </ScreenCard>
      </div>
    </div>
  );
}

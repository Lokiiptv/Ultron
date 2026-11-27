"use client";

import React, { useState } from "react";
import {
  Settings,
  ShieldAlert,
  Radio,
  Volume2,
  Upload,
  Pause,
  Play,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  History,
  Activity,
  Key,
} from "lucide-react";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { IntegrationStatus, ActionLogItem } from "../../lib/types";

export default function SettingsScreen() {
  const {
    isPaused,
    setIsPaused,
    autoSpeak,
    setAutoSpeak,
    allowUploads,
    setAllowUploads,
    wakeWordActive,
    setWakeWordActive,
    showToast,
  } = useUltron();

  const [integrations, setIntegrations] = useState<IntegrationStatus[]>([
    {
      name: "Google Gemini AI",
      service: "gemini",
      status: "DEMO",
      description: "Reasoning engine with function calling & streaming. Model: gemini-2.5-flash.",
      details: "Set GEMINI_API_KEY in .env.local to activate live inference.",
    },
    {
      name: "ElevenLabs Voice TTS",
      service: "elevenlabs",
      status: "DEMO",
      description: "Low-latency streaming Hindi + English voice synthesis. Model: eleven_multilingual_v2.",
      details: "Set ELEVENLABS_API_KEY & ELEVENLABS_VOICE_ID.",
    },
    {
      name: "Google YouTube & Calendar",
      service: "google",
      status: "DEMO",
      description: "Channel stats, analytics v2, comments, uploads, and calendar events.",
      details: "Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET & AUTH_SECRET.",
    },
    {
      name: "Supabase Memory & Logs",
      service: "supabase",
      status: "DEMO",
      description: "Postgres vector tables with RLS for long-term creator context.",
      details: "Set SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY.",
    },
    {
      name: "Recall.ai Meeting Bot",
      service: "recall",
      status: "DEMO",
      description: "Autonomous bot joining Meet links as 'Ultron (AI Note-Taker)'.",
      details: "Set RECALL_API_KEY & RECALL_REGION.",
    },
    {
      name: "Calls / Receptionist",
      service: "calls",
      status: "DEMO",
      description: "Vapi / ElevenLabs telephony agent with Twilio routing.",
      details: "Set VAPI_API_KEY & CALLS_WEBHOOK_SECRET.",
    },
    {
      name: "Market Data Engine",
      service: "market",
      status: "DEMO",
      description: "Technical indicators (RSI 14, SMA 50/200) calculated in code for NSE & US tickers.",
      details: "Set MARKET_API_KEY (AlphaVantage / Yahoo).",
    },
  ]);

  const [testingService, setTestingService] = useState<string | null>(null);

  const [actionLogs, setActionLogs] = useState<ActionLogItem[]>([
    {
      id: "act-1",
      tool: "get_channel_stats",
      timestamp: "18:20:10 IST",
      inputs: {},
      result: { subscribers: 46250, totalViews: 3840200 },
      ok: true,
      needsApproval: false,
    },
    {
      id: "act-2",
      tool: "get_stock_snapshot",
      timestamp: "18:22:45 IST",
      inputs: { ticker: "RELIANCE" },
      result: { price: 2984.50, rsi14: 58.4, sma50: 2942.10 },
      ok: true,
      needsApproval: false,
    },
    {
      id: "act-3",
      tool: "post_comment_reply",
      timestamp: "18:24:12 IST",
      inputs: { commentId: "c1", author: "Kunal Verma" },
      result: { status: "Awaiting creator approval" },
      ok: true,
      needsApproval: true,
    },
  ]);

  const handleTestConnection = async (service: string) => {
    setTestingService(service);
    try {
      const res = await fetch(`/api/health/${service}`);
      const data = await res.json();
      setIntegrations((prev) =>
        prev.map((item) =>
          item.service === service
            ? {
                ...item,
                status: data.status,
                details: `${data.message} (${data.latencyMs}ms)`,
              }
            : item
        )
      );
      showToast(`✓ Health check for ${service.toUpperCase()} completed: ${data.status}`);
    } catch (e: any) {
      showToast(`Health check error: ${e.message}`, "error");
    } finally {
      setTestingService(null);
    }
  };

  const handleTestVoice = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance("Testing Ultron voice output. Audio pipeline calibrated and operational.");
      u.lang = "en-IN";
      window.speechSynthesis.speak(u);
      showToast("🔊 Test voice phrase played.");
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-16">
      {/* HUD Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={8} total={8} label="MODULE · SYSTEM CONFIGURATION" />
        <div className="flex items-center gap-3">
          <StepChip label="DIAGNOSTICS READY" variant="cyan" />
        </div>
      </div>

      {/* MASTER SAFETY CONTROLS: PAUSE ULTRON SWITCH */}
      <div
        className={`p-6 rounded-3xl border-2 transition-all ${
          isPaused
            ? "bg-[#DC2626]/15 border-[#DC2626] shadow-2xl shadow-[#DC2626]/20"
            : "bg-[#0E1424] border-white/10"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`p-3.5 rounded-2xl ${
                isPaused
                  ? "bg-[#DC2626] text-white animate-pulse"
                  : "bg-white/5 text-[#9FB0D6]"
              }`}
            >
              {isPaused ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-space font-bold text-lg text-white">
                  Master Safety Circuit: &quot;Pause Ultron&quot;
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] font-bold ${
                    isPaused
                      ? "bg-[#DC2626] text-white"
                      : "bg-[#22C55E]/20 text-[#22C55E]"
                  }`}
                >
                  {isPaused ? "CURRENTLY PAUSED" : "ACTIVE & ARMED"}
                </span>
              </div>
              <p className="text-xs text-[#9FB0D6] leading-relaxed">
                When paused, Ultron immediately terminates all autonomous tool calling and blocks any write requests across YouTube, Calendar, and Telephony.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              const next = !isPaused;
              setIsPaused(next);
              showToast(next ? "🛑 ULTRON PAUSED. All tools blocked." : "🟢 ULTRON RESUMED. Tools armed.");
            }}
            className={`px-6 py-3 rounded-2xl font-mono-hud text-xs font-black transition-all shadow-xl ${
              isPaused
                ? "bg-white text-[#0E1424] hover:bg-slate-100"
                : "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
            }`}
          >
            {isPaused ? "RESUME ALL ACTIONS" : "PAUSE ULTRON NOW"}
          </button>
        </div>
      </div>

      {/* SYSTEM TOGGLES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Toggle 1: Allow Uploads */}
        <div className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-space font-bold text-sm text-white block">
              Allow Video Uploads
            </span>
            <span className="text-xs text-[#9FB0D6] block">
              Requires youtube.upload scope
            </span>
          </div>

          <button
            onClick={() => {
              const next = !allowUploads;
              setAllowUploads(next);
              showToast(next ? "Allow uploads turned ON." : "Allow uploads turned OFF.");
            }}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              allowUploads ? "bg-[#FF7A1A]" : "bg-white/20"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                allowUploads ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Toggle 2: Auto-speak replies */}
        <div className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-space font-bold text-sm text-white block">
              Auto-Speak Replies
            </span>
            <span className="text-xs text-[#9FB0D6] block">
              TTS reads responses aloud
            </span>
          </div>

          <button
            onClick={() => {
              const next = !autoSpeak;
              setAutoSpeak(next);
              showToast(next ? "Auto-speak replies ON." : "Auto-speak replies OFF.");
            }}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              autoSpeak ? "bg-[#FF7A1A]" : "bg-white/20"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                autoSpeak ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Toggle 3: Wake Word */}
        <div className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="font-space font-bold text-sm text-white block">
              Wake Word Detection
            </span>
            <span className="text-xs text-[#9FB0D6] block">
              Listens for &quot;Hey Ultron&quot;
            </span>
          </div>

          <button
            onClick={() => {
              const next = !wakeWordActive;
              setWakeWordActive(next);
              showToast(next ? "Wake word active." : "Wake word off.");
            }}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
              wakeWordActive ? "bg-[#3CC8FF]" : "bg-white/20"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                wakeWordActive ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* VOICE SETTINGS CARD */}
      <ScreenCard
        url="elevenlabs.io/voice-settings"
        badge="VOICE PROFILE"
        className="shadow-2xl"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-space font-bold text-base text-[#0E1424]">
                ElevenLabs Voice Engine Configuration
              </h4>
              <p className="text-xs text-[#64748B]">
                Optimized for natural Hinglish blending with sub-300ms latency.
              </p>
            </div>

            <button
              onClick={handleTestVoice}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E1424] text-white hover:bg-[#1E293B] font-mono-hud text-xs font-bold transition-all shadow-md"
            >
              <Volume2 className="w-4 h-4" />
              Test Voice Output
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
              <span className="font-mono-hud text-[10px] text-[#64748B]">VOICE ID (READ-ONLY)</span>
              <span className="font-mono text-xs font-bold text-[#0E1424] block truncate">
                21m00Tcm4TlvDq8ikWAM
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
              <span className="font-mono-hud text-[10px] text-[#64748B]">MODEL ID</span>
              <span className="font-mono text-xs font-bold text-[#0E1424] block truncate">
                eleven_multilingual_v2
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
              <span className="font-mono-hud text-[10px] text-[#64748B]">DEFAULT SPEED / RATE</span>
              <span className="font-mono text-xs font-bold text-[#16A34A] block">
                1.05x (Optimal for Creator Retention)
              </span>
            </div>
          </div>
        </div>
      </ScreenCard>

      {/* INTEGRATIONS GRID */}
      <div className="space-y-4">
        <div>
          <h3 className="font-space font-bold text-lg text-white">
            Connected Services & Adapters ({integrations.length})
          </h3>
          <p className="text-xs text-[#9FB0D6]">
            Every service runs behind an adapter in /lib/integrations/ with full mock and live parity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {integrations.map((item) => (
            <div
              key={item.service}
              className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-space font-bold text-white text-base">
                    {item.name}
                  </h4>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] font-bold ${
                      item.status === "LIVE"
                        ? "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40"
                        : "bg-[#FF7A1A]/15 text-[#FF7A1A] border border-[#FF7A1A]/40"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-[#9FB0D6] leading-relaxed font-sans">
                  {item.description}
                </p>

                {item.details && (
                  <p className="text-[11px] font-mono text-[#3CC8FF] bg-[#060912] p-2.5 rounded-xl border border-white/5 break-all">
                    {item.details}
                  </p>
                )}
              </div>

              <button
                onClick={() => handleTestConnection(item.service)}
                disabled={testingService === item.service}
                className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono-hud text-xs font-bold transition-all border border-white/10 flex items-center justify-center gap-2"
              >
                <Activity className="w-3.5 h-3.5 text-[#3CC8FF]" />
                {testingService === item.service ? "Pinging..." : "Test Connection"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ACTION LOG (SECURITY AUDIT) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-space font-bold text-lg text-white">
              Action Audit Log
            </h3>
            <p className="text-xs text-[#9FB0D6]">
              Every tool invocation with inputs (secrets masked) and verified execution results.
            </p>
          </div>
          <span className="font-mono-hud text-xs text-[#9FB0D6]">
            IMMUTABLE LOG
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0E1424] border border-white/10 space-y-3">
          {actionLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 rounded-xl bg-[#060912] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[#FF7A1A] font-bold">
                    {log.tool}()
                  </span>
                  <span className="font-mono-hud text-[10px] text-[#64748B]">
                    {log.timestamp}
                  </span>
                  {log.needsApproval && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] font-mono-hud text-[9px] font-bold">
                      GATE TRIGGERED
                    </span>
                  )}
                </div>
                <div className="font-mono text-[#9FB0D6] text-[11px] truncate max-w-lg">
                  Inputs: {JSON.stringify(log.inputs)}
                </div>
              </div>

              <span className="font-mono text-[#22C55E] text-right shrink-0">
                ✓ {JSON.stringify(log.result)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

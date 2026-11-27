"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Radio,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Calendar,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import { YoutubeIcon } from "../components/ultron/Icons";
import { UltronCore } from "../components/ultron/UltronCore";
import { Caption } from "../components/ultron/Caption";
import { ScreenCard } from "../components/ultron/ScreenCard";
import { StepChip } from "../components/ultron/StepChip";
import { HudBar } from "../components/ultron/HudBar";
import { useUltron } from "../lib/context/UltronContext";

export default function CorePage() {
  const {
    coreState,
    setCoreState,
    audioLevel,
    setAudioLevel,
    transcript,
    setTranscript,
    assistantResponse,
    setAssistantResponse,
    isMuted,
    setIsMuted,
    wakeWordActive,
    setWakeWordActive,
    isPaused,
    pendingApprovalsCount,
    showToast,
  } = useUltron();

  const [inputText, setInputText] = useState("");
  const [isTypingStream, setIsTypingStream] = useState(false);
  const [displayedSpeech, setDisplayedSpeech] = useState(assistantResponse);

  // Web Speech Recognition reference
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Quick Action Chips
  const quickActions = [
    { label: "Aaj ka briefing", prompt: "Aaj ka briefing do" },
    { label: "Channel analytics", prompt: "Show me my channel analytics and subscriber growth" },
    { label: "Next meeting", prompt: "What is my next meeting and schedule for today?" },
    { label: "Watchlist update", prompt: "Give me an update on Reliance and NVDA stock technicals" },
    { label: "Video idea do", prompt: "Generate high retention video ideas for this Friday" },
  ];

  // Typing effect when assistantResponse changes
  useEffect(() => {
    let index = 0;
    setIsTypingStream(true);
    setDisplayedSpeech("");

    const words = assistantResponse.split(" ");
    const interval = setInterval(() => {
      if (index < words.length) {
        setDisplayedSpeech((prev) => (prev ? prev + " " + words[index] : words[index]));
        index++;
      } else {
        clearInterval(interval);
        setIsTypingStream(false);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [assistantResponse]);

  // Speech Synthesis (Audio out)
  const speakText = (text: string) => {
    if (isMuted) return;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 1.05;

      utterance.onstart = () => {
        setCoreState("speaking");
        // Simulate speech audio pulse
        const pulseInterval = setInterval(() => {
          if (typeof window !== "undefined" && (!window.speechSynthesis.speaking || window.speechSynthesis.paused)) {
            clearInterval(pulseInterval);
            setAudioLevel(0);
            return;
          }
          setAudioLevel(0.3 + Math.random() * 0.55);
        }, 120);
      };

      utterance.onend = () => {
        setCoreState("idle");
        setAudioLevel(0);
      };

      utterance.onerror = () => {
        setCoreState("idle");
        setAudioLevel(0);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  // Initialize Web Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-IN"; // en-IN with Hindi phrases allowed

        recognition.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }

          setTranscript(currentTranscript);

          // Wake word detection: "hey ultron"
          const lower = currentTranscript.toLowerCase();
          if (wakeWordActive && (lower.includes("hey ultron") || lower.includes("ultron"))) {
            showToast("🎙️ Ultron awakened by wake phrase!");
            setCoreState("listening");
          }

          if (event.results[event.results.length - 1].isFinal) {
            const finalQuery = currentTranscript.trim();
            if (finalQuery.length > 2) {
              handleSendMessage(finalQuery);
            }
          }
        };

        recognition.onerror = (e: any) => {
          if (e.error !== "no-speech") {
            console.warn("Speech recognition notice:", e.error);
          }
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [wakeWordActive]);

  // Mic level capture using Web Audio AnalyserNode
  const startAudioMeter = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        micStreamRef.current = stream;
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioContextRef.current = audioCtx;
        const analyser = audioCtx.createAnalyser();
        analyserRef.current = analyser;
        analyser.fftSize = 256;
        const source = audioCtx.createMediaStreamSource(stream);
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const updateMeter = () => {
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          const normalized = Math.min(avg / 128, 1);
          setAudioLevel(normalized);
          animFrameRef.current = requestAnimationFrame(updateMeter);
        };
        updateMeter();
      }
    } catch (err) {
      console.warn("Audio meter setup skipped or denied:", err);
    }
  };

  const stopAudioMeter = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {}
    }
    setAudioLevel(0);
  };

  const toggleMic = () => {
    if (coreState === "listening") {
      setCoreState("idle");
      stopAudioMeter();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    } else {
      setCoreState("listening");
      startAudioMeter();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {}
      }
    }
  };

  // Toggle Continuous Wake Word Listening
  const toggleWakeWord = () => {
    const nextState = !wakeWordActive;
    setWakeWordActive(nextState);
    if (nextState) {
      showToast("🟢 'Hey Ultron' Wake Word active in this tab.");
      try {
        recognitionRef.current?.start();
      } catch (e) {}
    } else {
      showToast("⚪ Wake Word paused.");
      try {
        recognitionRef.current?.stop();
      } catch (e) {}
    }
  };

  // Send message to /api/chat
  const handleSendMessage = async (queryText?: string) => {
    const query = (queryText || inputText).trim();
    if (!query) return;

    setInputText("");
    setTranscript(query);
    setCoreState("thinking");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: query }],
          isPaused,
        }),
      });

      const data = await res.json();
      if (data.text) {
        setAssistantResponse(data.text);
        speakText(data.text);
      }
    } catch (err: any) {
      setAssistantResponse("Command processed via offline circuit. Systems operational.");
    } finally {
      setCoreState("idle");
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-12">
      {/* HUD Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={4} total={8} label="CORE · STAGE 01" />

        <div className="flex items-center gap-3">
          {/* Wake Word Switch */}
          <button
            onClick={toggleWakeWord}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono-hud transition-all ${
              wakeWordActive
                ? "bg-[#3CC8FF]/15 border-[#3CC8FF] text-[#3CC8FF] shadow-[0_0_12px_rgba(60,200,255,0.3)]"
                : "bg-white/5 border-white/10 text-[#9FB0D6] hover:bg-white/10"
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${wakeWordActive ? "animate-pulse" : ""}`} />
            <span>&quot;HEY ULTRON&quot; WAKE: {wakeWordActive ? "ON" : "OFF"}</span>
          </button>

          {/* Step Chip */}
          <StepChip label="DEMO MODE" variant="demo" />
        </div>
      </div>

      {/* Main Command Orb Centerpiece */}
      <div className="flex flex-col items-center justify-center py-6 sm:py-10 space-y-8 text-center relative">
        {/* Core Orb with Web Audio amplitude response */}
        <div className="relative group">
          <UltronCore
            state={coreState}
            size={320}
            audioLevel={audioLevel}
            onClick={toggleMic}
          />
        </div>

        {/* Live Transcript / Assistant Speech Caption */}
        <div className="min-h-[72px] flex items-center justify-center w-full px-4">
          <Caption
            speaker={transcript && coreState === "listening" ? "user" : "ultron"}
            text={
              transcript && coreState === "listening"
                ? transcript
                : displayedSpeech
            }
            isStreaming={isTypingStream}
          />
        </div>

        {/* Mic Button & Audio Feedback */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleMic}
            className={`p-5 rounded-full transition-all duration-300 shadow-xl active:scale-95 ${
              coreState === "listening"
                ? "bg-[#3CC8FF] text-[#060912] shadow-[#3CC8FF]/40 ring-4 ring-[#3CC8FF]/30 scale-110"
                : "bg-gradient-sig text-[#060912] hover:opacity-95 shadow-[#FF7A1A]/30"
            }`}
            title={coreState === "listening" ? "Stop Listening" : "Start Voice Input"}
          >
            {coreState === "listening" ? (
              <Mic className="w-7 h-7 animate-pulse" />
            ) : (
              <MicOff className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Command Input Bar */}
        <div className="w-full max-w-2xl px-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 p-1.5 rounded-full bg-[#0E1424]/90 border border-white/20 backdrop-blur-xl shadow-2xl focus-within:border-[#FF7A1A] transition-all"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask Ultron... (e.g. 'Aaj ka briefing', 'Analyze Reliance', 'Ideas for Friday')"
              className="flex-1 bg-transparent px-5 py-3 text-sm sm:text-base text-white placeholder-white/40 focus:outline-none font-sans"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-3 rounded-full bg-gradient-sig text-[#060912] disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 active:scale-95 transition-all shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Quick-Action Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 select-none">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleSendMessage(action.prompt)}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#FF7A1A]/60 hover:bg-white/10 text-xs font-mono-hud text-[#9FB0D6] hover:text-white transition-all active:scale-95"
              >
                + {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* "Today" Strip of Light Cards */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FF7A1A]" />
            <h3 className="font-space text-lg font-bold text-white tracking-tight">
              Today at a Glance
            </h3>
          </div>
          <span className="font-mono-hud text-[11px] text-[#9FB0D6]">
            REAL-TIME CREATOR FEEDS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Card 1: Next Meeting */}
          <ScreenCard
            url="calendar.google.com/meet"
            badge="TODAY"
            className="hover:scale-[1.02] transition-transform"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#2E6BFF]">
                <Calendar className="w-4 h-4" />
                <span className="font-mono-hud text-[10px] font-bold">3:30 PM IST</span>
              </div>
              <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                boAt Audio Q3 Launch
              </h5>
              <p className="text-xs text-[#64748B] line-clamp-2">
                60s sponsorship segment sync with brand lead Rohan.
              </p>
              <Link
                href="/meetings"
                className="inline-flex items-center gap-1 text-xs font-mono-hud text-[#2E6BFF] hover:underline pt-1 font-bold"
              >
                Join Meet <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </ScreenCard>

          {/* Card 2: Scheduled Video */}
          <ScreenCard
            url="youtube.com/studio"
            badge="SCHEDULED"
            className="hover:scale-[1.02] transition-transform"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#DC2626]">
                <YoutubeIcon className="w-4 h-4" />
                <span className="font-mono-hud text-[10px] font-bold">TOMORROW 7 PM</span>
              </div>
              <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                The Death of SaaS: Agent Swarms
              </h5>
              <p className="text-xs text-[#64748B] line-clamp-2">
                4K HDR file ready in Script Lab with thumbnail candidates.
              </p>
              <Link
                href="/youtube"
                className="inline-flex items-center gap-1 text-xs font-mono-hud text-[#DC2626] hover:underline pt-1 font-bold"
              >
                View Lab <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </ScreenCard>

          {/* Card 3: Missed Calls */}
          <ScreenCard
            url="vapi.telephony/calls"
            badge="AI SUMMARY"
            className="hover:scale-[1.02] transition-transform"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#FF7A1A]">
                <PhoneCall className="w-4 h-4" />
                <span className="font-mono-hud text-[10px] font-bold">1:15 PM</span>
              </div>
              <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                Rohan Sharma (boAt)
              </h5>
              <p className="text-xs text-[#64748B] line-clamp-2">
                Brand deal confirmed. Receptionist took message.
              </p>
              <Link
                href="/calls"
                className="inline-flex items-center gap-1 text-xs font-mono-hud text-[#FF7A1A] hover:underline pt-1 font-bold"
              >
                Call Log <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </ScreenCard>

          {/* Card 4: Top Stock Move */}
          <ScreenCard
            url="nse.india/market"
            badge="+1.11%"
            badgeType="LIVE"
            className="hover:scale-[1.02] transition-transform"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#16A34A]">
                <TrendingUp className="w-4 h-4" />
                <span className="font-mono-hud text-[10px] font-bold">RELIANCE · NSE</span>
              </div>
              <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                ₹2,984.50
              </h5>
              <p className="text-xs text-[#64748B] line-clamp-2">
                RSI 58.4 · Trading comfortably above 50-DMA (₹2,942).
              </p>
              <Link
                href="/stocks"
                className="inline-flex items-center gap-1 text-xs font-mono-hud text-[#16A34A] hover:underline pt-1 font-bold"
              >
                Research <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </ScreenCard>

          {/* Card 5: Pending Approvals */}
          <ScreenCard
            url="ultron.system/gates"
            badge={`${pendingApprovalsCount} PENDING`}
            className="hover:scale-[1.02] transition-transform"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#FF7A1A]">
                <ShieldAlert className="w-4 h-4" />
                <span className="font-mono-hud text-[10px] font-bold">SAFETY GATE</span>
              </div>
              <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                Action Sign-Off
              </h5>
              <p className="text-xs text-[#64748B] line-clamp-2">
                Comment reply & video schedule upload awaiting review.
              </p>
              <Link
                href="/settings"
                className="inline-flex items-center gap-1 text-xs font-mono-hud text-[#FF7A1A] hover:underline pt-1 font-bold"
              >
                Review All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </ScreenCard>
        </div>
      </div>
    </div>
  );
}

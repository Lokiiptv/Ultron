"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Eye,
  Clock,
  Users,
  Award,
  Sparkles,
  FileText,
  MessageSquare,
  Calendar,
  Check,
  Upload,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { YoutubeIcon } from "../../components/ultron/Icons";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import {
  mockChannelData,
  mockKpis,
  mockMonetization,
  mockRecentVideos,
  mockIdeas,
  mockScriptLab,
  mockComments,
  mockViewsAndSubsHistory,
} from "../../lib/integrations/mocks/mockYoutube";

export default function YoutubeScreen() {
  const { showToast, allowUploads } = useUltron();

  const [range, setRange] = useState<"28" | "60" | "90">("28");
  const [activeTab, setActiveTab] = useState<"videos" | "ideas" | "script" | "comments" | "schedule">("videos");
  const [subCount, setSubCount] = useState(40000);
  const [trendInput, setTrendInput] = useState("");
  const [ideas, setIdeas] = useState(mockIdeas);
  const [comments, setComments] = useState(mockComments);
  const [uploadTitle, setUploadTitle] = useState("Why Silicon Valley is Moving from Python to Mojo");
  const [uploadFile, setUploadFile] = useState("render_final_4k_hdr.mp4");
  const [uploadTime, setUploadTime] = useState("Tomorrow · 7:00 PM IST");

  // Animated count-up for subscribers
  useEffect(() => {
    const target = mockChannelData.subscribers;
    const duration = 1200;
    const steps = 30;
    const stepVal = (target - 40000) / steps;
    let current = 40000;

    const timer = setInterval(() => {
      current += stepVal;
      if (current >= target) {
        setSubCount(target);
        clearInterval(timer);
      } else {
        setSubCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const currentKpis =
    range === "28"
      ? mockKpis.last28Days
      : range === "60"
      ? mockKpis.last60Days
      : mockKpis.last90Days;

  const handleGenerateCustomIdea = async () => {
    if (!trendInput.trim()) return;
    showToast("✨ Generating AI ideas based on trend: " + trendInput);
    try {
      const res = await fetch("/api/youtube", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate_ideas",
          payload: { topic: trendInput },
        }),
      });
      const data = await res.json();
      if (data.data) {
        setIdeas(data.data);
        showToast("✓ New viral ideas generated in Script Lab!");
      }
    } catch (e) {
      showToast("Idea generated via local template", "info");
    }
    setTrendInput("");
  };

  const handleApproveReply = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, status: "approved" } : c))
    );
    showToast("✓ Reply approved and queued for YouTube Data API broadcast!");
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allowUploads) {
      showToast("⚠️ 'Allow uploads' toggle is disabled in Settings. Turn it on first.", "warning");
      return;
    }
    showToast(`✓ Scheduled upload for '${uploadTitle}' queued for 7:00 PM IST.`);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={5} total={8} label="MODULE · YOUTUBE STUDIO" />
        <div className="flex items-center gap-3">
          <StepChip label="DEMO: BEYOND THE UNKNOWN" variant="demo" />
          <span className="font-mono-hud text-xs text-[#9FB0D6]">
            CACHE: 10 MINS
          </span>
        </div>
      </div>

      {/* Main Screen Card Container */}
      <ScreenCard
        url={`youtube.com/${mockChannelData.handle}`}
        badge="STUDIO LAB"
        className="shadow-2xl"
      >
        {/* Channel Header Banner & Profile */}
        <div className="relative rounded-2xl overflow-hidden mb-8 border border-[#E3E6EF]">
          <div className="h-32 sm:h-44 w-full relative">
            <Image
              src={mockChannelData.banner}
              alt="Channel Banner"
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </div>

          <div className="relative -mt-12 px-6 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <Image
                  src={mockChannelData.avatar}
                  alt={mockChannelData.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-space font-black text-xl sm:text-2xl text-[#0E1424]">
                    {mockChannelData.name}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#DC2626]/10 text-[#DC2626] font-mono-hud text-[10px] font-bold">
                    VERIFIED
                  </span>
                </div>
                <p className="font-mono-hud text-xs text-[#64748B]">
                  {mockChannelData.handle} · {mockChannelData.videoCount} Uploads
                </p>
              </div>
            </div>

            {/* Live Count-Up Subscribers Box */}
            <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-[#E3E6EF] shadow-sm">
              <div className="text-right">
                <span className="font-mono-hud text-[10px] text-[#64748B] uppercase tracking-wider block">
                  LIVE SUBSCRIBERS
                </span>
                <span className="font-space font-black text-2xl text-[#0E1424]">
                  {subCount.toLocaleString()}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#22C55E]/15 text-[#16A34A]">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Range Selector & KPI Tiles */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between">
            <h3 className="font-space font-bold text-lg text-[#0E1424]">
              Performance Dashboard
            </h3>

            {/* 28 / 60 / 90 Days Pill Selector */}
            <div className="flex items-center bg-[#EDF0F7] p-1 rounded-xl border border-[#DCE1EE] text-xs font-mono-hud">
              {(["28", "60", "90"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    range === r
                      ? "bg-white text-[#0E1424] shadow-sm"
                      : "text-[#64748B] hover:text-[#0E1424]"
                  }`}
                >
                  Last {r} Days
                </button>
              ))}
            </div>
          </div>

          {/* 4 KPI Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="font-mono-hud text-xs">VIEWS</span>
                <Eye className="w-4 h-4 text-[#FF7A1A]" />
              </div>
              <div className="font-space font-bold text-2xl text-[#0E1424]">
                {currentKpis.views.value.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-mono-hud text-[#16A34A] font-bold">
                <span>{currentKpis.views.change}</span>
                <span className="text-[#64748B] font-normal">vs prev period</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="font-mono-hud text-xs">WATCH HOURS</span>
                <Clock className="w-4 h-4 text-[#2E6BFF]" />
              </div>
              <div className="font-space font-bold text-2xl text-[#0E1424]">
                {currentKpis.watchHours.value.toLocaleString()} hrs
              </div>
              <div className="flex items-center gap-1 text-xs font-mono-hud text-[#16A34A] font-bold">
                <span>{currentKpis.watchHours.change}</span>
                <span className="text-[#64748B] font-normal">vs prev period</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="font-mono-hud text-xs">SUBS GAINED</span>
                <Users className="w-4 h-4 text-[#22C55E]" />
              </div>
              <div className="font-space font-bold text-2xl text-[#0E1424]">
                +{currentKpis.subscribersGained.value.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-xs font-mono-hud text-[#16A34A] font-bold">
                <span>{currentKpis.subscribersGained.change}</span>
                <span className="text-[#64748B] font-normal">vs prev period</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-1">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="font-mono-hud text-xs">AVG DURATION</span>
                <Award className="w-4 h-4 text-[#3CC8FF]" />
              </div>
              <div className="font-space font-bold text-2xl text-[#0E1424]">
                {currentKpis.avgViewDuration.value}
              </div>
              <div className="flex items-center gap-1 text-xs font-mono-hud text-[#16A34A] font-bold">
                <span>{currentKpis.avgViewDuration.change}</span>
                <span className="text-[#64748B] font-normal">retention peak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts & Monetization Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Area Chart: Views (Orange) + Subs (Blue) */}
          <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-space font-bold text-base text-[#0E1424]">
                  Views & Growth Trajectory
                </h4>
                <p className="text-xs text-[#64748B] font-mono-hud">
                  ORANGE: DAILY VIEWS · BLUE: NET SUBSCRIBERS
                </p>
              </div>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockViewsAndSubsHistory}>
                  <defs>
                    <linearGradient id="viewGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF7A1A" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#FF7A1A" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="subGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2E6BFF" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#2E6BFF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0E1424",
                      borderColor: "rgba(255,255,255,0.15)",
                      borderRadius: "12px",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#FF7A1A"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#viewGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="subs"
                    stroke="#2E6BFF"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#subGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monetization Progress Card: 1,000 subs + 4,000 watch hours */}
          <div className="bg-white p-5 rounded-2xl border border-[#E3E6EF] shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono-hud text-[11px] text-[#64748B]">YOUTUBE PARTNER PROGRAM</span>
                <span className="px-2 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] font-mono-hud text-[10px] font-bold">
                  96% READY
                </span>
              </div>
              <h4 className="font-space font-bold text-base text-[#0E1424]">
                Monetization Tracker
              </h4>
            </div>

            <div className="space-y-4">
              {/* Subs Goal */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono-hud font-bold">
                  <span className="text-[#0E1424]">1,000 Subscribers Goal</span>
                  <span className="text-[#16A34A]">✓ 46,250 (Achieved)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#EDF0F7] overflow-hidden">
                  <div className="h-full bg-[#22C55E] rounded-full w-full" />
                </div>
              </div>

              {/* Watch Hours Goal */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono-hud font-bold">
                  <span className="text-[#0E1424]">4,000 Watch Hours Goal</span>
                  <span className="text-[#FF7A1A]">3,840 / 4,000 (96%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#EDF0F7] overflow-hidden">
                  <div
                    className="h-full bg-gradient-sig rounded-full transition-all duration-500"
                    style={{ width: `${mockMonetization.percentageHours}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-[#64748B] leading-relaxed">
                Just 160 watch hours remaining to unlock revenue sharing, Super Chats, and channel memberships!
              </p>
            </div>

            <button
              onClick={() => showToast("✨ Monetization review checklist queued in Tasks.")}
              className="w-full py-2.5 rounded-xl bg-[#0E1424] text-white font-mono-hud text-xs font-bold hover:bg-[#1E293B] transition-colors"
            >
              Verify Eligibility
            </button>
          </div>
        </div>

        {/* 5 Creator Suite Tabs */}
        <div className="space-y-6">
          {/* Tab Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E3E6EF] pb-3">
            {[
              { id: "videos", label: "Videos & Stats", icon: YoutubeIcon },
              { id: "ideas", label: "Gemini Ideas", icon: Sparkles },
              { id: "script", label: "Script Lab", icon: FileText },
              { id: "comments", label: "AI Comments", icon: MessageSquare },
              { id: "schedule", label: "Upload & Schedule", icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-space font-bold text-xs transition-all ${
                    isActive
                      ? "bg-[#0E1424] text-white shadow-md"
                      : "text-[#64748B] hover:text-[#0E1424] hover:bg-[#EDF0F7]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: VIDEOS */}
          {activeTab === "videos" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockRecentVideos.map((video) => (
                <div
                  key={video.id}
                  className="bg-white p-4 rounded-2xl border border-[#E3E6EF] shadow-sm flex gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-36 h-24 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                      {video.duration}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between flex-1">
                    <h5 className="font-space font-bold text-xs sm:text-sm text-[#0E1424] line-clamp-2 leading-snug">
                      {video.title}
                    </h5>

                    <div className="flex items-center gap-3 text-xs font-mono-hud text-[#64748B] pt-2">
                      <span>{video.views.toLocaleString()} views</span>
                      <span>·</span>
                      <span>{video.likes.toLocaleString()} likes</span>
                    </div>

                    <span className="text-[10px] font-mono-hud text-[#94A3B8]">
                      Published {video.publishedAt}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: IDEAS */}
          {activeTab === "ideas" && (
            <div className="space-y-4">
              {/* Trend Input Bar */}
              <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-[#E3E6EF] shadow-sm">
                <input
                  type="text"
                  value={trendInput}
                  onChange={(e) => setTrendInput(e.target.value)}
                  placeholder="Enter a trending topic (e.g. 'Quantum Computing', 'Claude Code', 'Rust vs Go')..."
                  className="flex-1 px-3 py-2 text-sm text-[#0E1424] placeholder-[#94A3B8] focus:outline-none"
                />
                <button
                  onClick={handleGenerateCustomIdea}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Ideas
                </button>
              </div>

              {/* Ideas Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ideas.map((idea) => (
                  <div
                    key={idea.id}
                    className="bg-white p-5 rounded-2xl border border-[#E3E6EF] shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] font-mono-hud text-[10px] font-bold">
                        EST. {idea.predictedViews}
                      </span>
                      <h5 className="font-space font-bold text-sm text-[#0E1424] leading-snug">
                        {idea.title}
                      </h5>
                      <p className="text-xs text-[#64748B] italic bg-[#F7F8FC] p-2 rounded-xl border border-[#E3E6EF]">
                        &quot;{idea.hook}&quot;
                      </p>
                    </div>

                    <div className="space-y-1 text-xs text-[#64748B]">
                      <p>
                        <strong className="text-[#0E1424]">Audience:</strong> {idea.targetAudience}
                      </p>
                      <p>
                        <strong className="text-[#0E1424]">Angle:</strong> {idea.angle}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab("script");
                        showToast(`Loaded blueprint for: ${idea.title}`);
                      }}
                      className="w-full py-2 rounded-xl bg-[#EDF0F7] hover:bg-[#0E1424] hover:text-white text-[#0E1424] font-mono-hud text-xs font-bold transition-all"
                    >
                      Open in Script Lab →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SCRIPT LAB */}
          {activeTab === "script" && (
            <div className="bg-white p-6 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-6">
              {/* Hook Card */}
              <div className="p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/30 space-y-1.5">
                <span className="font-mono-hud text-xs text-[#FF7A1A] font-bold">
                  VERIFIED HOOK (FIRST 15 SECONDS)
                </span>
                <p className="font-space font-bold text-base text-[#0E1424]">
                  &quot;{mockScriptLab.hook}&quot;
                </p>
              </div>

              {/* Title Candidates */}
              <div className="space-y-2">
                <span className="font-mono-hud text-xs text-[#64748B]">VIRAL TITLE OPTIONS (A/B TESTING)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mockScriptLab.titleOptions.map((title, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E3E6EF] text-xs font-space font-semibold text-[#0E1424] flex items-center justify-between"
                    >
                      <span>{title}</span>
                      <button
                        onClick={() => showToast("✓ Title copied to clipboard")}
                        className="text-[10px] font-mono-hud text-[#2E6BFF] hover:underline"
                      >
                        COPY
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Script Blueprint with Timestamps */}
              <div className="space-y-2">
                <span className="font-mono-hud text-xs text-[#64748B]">STRUCTURED PRODUCTION SCRIPT</span>
                <div className="p-4 rounded-xl bg-[#060912] text-[#3CC8FF] font-mono text-xs leading-relaxed max-h-60 overflow-y-auto whitespace-pre-line border border-white/10">
                  {mockScriptLab.script}
                </div>
              </div>

              {/* Thumbnail Text Chips & Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <span className="font-mono-hud text-xs text-[#64748B]">THUMBNAIL TEXT CHIPS</span>
                  <div className="flex flex-wrap gap-2">
                    {mockScriptLab.thumbnailText.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-[#FF7A1A] text-[#060912] font-mono-hud text-xs font-black shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-mono-hud text-xs text-[#64748B]">TAGS & KEYWORDS</span>
                  <div className="flex flex-wrap gap-1.5">
                    {mockScriptLab.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-[#EDF0F7] text-[#475569] font-mono text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COMMENTS */}
          {activeTab === "comments" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-hud text-xs text-[#64748B]">
                  LATEST VIEWER COMMENTS & AI DRAFTS (APPROVAL REQUIRED TO POST)
                </span>
              </div>

              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-white p-5 rounded-2xl border border-[#E3E6EF] shadow-sm space-y-4"
                  >
                    {/* Comment Author Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-200">
                          <Image
                            src={comment.avatar}
                            alt={comment.author}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-space font-bold text-sm text-[#0E1424]">
                              {comment.author}
                            </span>
                            <span className="font-mono-hud text-[10px] text-[#94A3B8]">
                              {comment.publishedAt}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#64748B]">
                            on &quot;{comment.videoTitle}&quot;
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono-hud text-[10px] font-bold ${
                          comment.status === "approved" || comment.status === "posted"
                            ? "bg-[#22C55E]/15 text-[#16A34A]"
                            : "bg-[#FF7A1A]/15 text-[#FF7A1A]"
                        }`}
                      >
                        {comment.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Viewer text */}
                    <p className="text-sm text-[#0E1424] font-sans pl-13">
                      {comment.text}
                    </p>

                    {/* AI Draft Reply Box */}
                    <div className="ml-13 p-3.5 rounded-xl bg-[#F7F8FC] border border-[#E3E6EF] space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono-hud text-[#FF7A1A] font-bold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>ULTRON DRAFT REPLY</span>
                      </div>
                      <p className="text-xs text-[#334155] leading-relaxed">
                        {comment.aiDraftReply}
                      </p>

                      {comment.status === "pending" && (
                        <div className="flex items-center justify-end gap-2 pt-2">
                          <button
                            onClick={() => handleApproveReply(comment.id)}
                            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Approve & Post Reply
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SCHEDULE & UPLOAD */}
          {activeTab === "schedule" && (
            <div className="bg-white p-6 rounded-2xl border border-[#E3E6EF] shadow-sm max-w-2xl mx-auto space-y-6">
              <div className="space-y-1">
                <h4 className="font-space font-bold text-lg text-[#0E1424]">
                  Schedule Video Release
                </h4>
                <p className="text-xs text-[#64748B]">
                  Pre-configured metadata will be pushed to YouTube Studio API. Requires explicit creator approval before going public.
                </p>
              </div>

              {!allowUploads && (
                <div className="p-4 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-xs text-[#DC2626] font-space flex items-center gap-2">
                  <span>⚠️ Uploads are currently locked. Enable &apos;Allow uploads&apos; in Settings to grant upload scope.</span>
                </div>
              )}

              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="font-mono-hud text-xs text-[#64748B]">VIDEO TITLE</label>
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E6EF] text-sm text-[#0E1424] focus:outline-none focus:ring-1 focus:ring-[#FF7A1A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono-hud text-xs text-[#64748B]">VIDEO RENDER FILE</label>
                  <input
                    type="text"
                    value={uploadFile}
                    onChange={(e) => setUploadFile(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E6EF] text-sm text-[#0E1424] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono-hud text-xs text-[#64748B]">SCHEDULED PUBLISH TIME</label>
                  <input
                    type="text"
                    value={uploadTime}
                    onChange={(e) => setUploadTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E6EF] text-sm text-[#0E1424] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!allowUploads}
                  className="w-full py-3 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-lg hover:opacity-95 disabled:opacity-40 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Submit for Approval & Schedule
                </button>
              </form>
            </div>
          )}
        </div>
      </ScreenCard>
    </div>
  );
}

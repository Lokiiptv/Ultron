"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, ShieldAlert, Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useUltron } from "../../lib/context/UltronContext";
import { ApprovalCard } from "./ApprovalCard";

export function Navbar() {
  const {
    istTime,
    pendingApprovalsCount,
    approvals,
    handleApprove,
    handleReject,
    handleEdit,
    isPaused,
    setIsPaused,
    isMuted,
    setIsMuted,
  } = useUltron();

  const [showApprovalsModal, setShowApprovalsModal] = useState(false);

  return (
    <>
      <header className="relative z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 border-b border-white/10 bg-[#060912]/80 backdrop-blur-xl">
        {/* Left: ULTRON Wordmark + Tagline */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-sig flex items-center justify-center p-1.5 shadow-md shadow-[#FF7A1A]/20">
              <div className="w-full h-full rounded-lg bg-[#060912] flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#FF7A1A] animate-pulse" />
              </div>
            </div>
            <div>
              <span className="font-wordmark text-xl sm:text-2xl text-gradient-sig tracking-tighter">
                ULTRON
              </span>
              <span className="hidden md:inline-block ml-2 text-[10px] font-mono-hud text-[#9FB0D6] border-l border-white/15 pl-2">
                COMMAND CENTER · v2.5
              </span>
            </div>
          </Link>
        </div>

        {/* Center: System Status & IST Live Clock */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Status Chip */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E1424] border border-white/15 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
            <span className="w-2 h-2 rounded-full bg-[#22C55E] -ml-4" />
            <span className="font-mono-hud text-[11px] text-[#22C55E] font-bold">
              ONLINE
            </span>
            <span className="text-white/20">|</span>
            <span className="font-mono-hud text-[10px] text-[#FF7A1A] font-bold">
              DEMO MODE
            </span>
          </div>

          {/* Time in IST */}
          <div className="hidden sm:flex items-center px-3 py-1 rounded-full bg-[#0E1424] border border-white/15 font-mono-hud text-xs text-[#9FB0D6]">
            {istTime || "18:30:00 IST"}
          </div>
        </div>

        {/* Right: Quick Controls & Approvals Bell */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mute toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            title={isMuted ? "Unmute Voice" : "Mute Voice"}
            className={`p-2 rounded-xl border transition-all ${
              isMuted
                ? "bg-[#DC2626]/20 border-[#DC2626]/40 text-[#DC2626]"
                : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10"
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Pause Ultron Switch */}
          <button
            onClick={() => setIsPaused(!isPaused)}
            title={isPaused ? "Resume Ultron Actions" : "Pause Ultron Tools"}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono-hud font-bold border transition-all ${
              isPaused
                ? "bg-[#DC2626] text-white border-[#DC2626] animate-pulse"
                : "bg-white/5 border-white/10 text-[#9FB0D6] hover:bg-white/10"
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isPaused ? "PAUSED" : "ACTIVE"}</span>
          </button>

          {/* Approvals Bell with Count Badge */}
          <button
            onClick={() => setShowApprovalsModal(!showApprovalsModal)}
            className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all text-white"
          >
            <Bell className="w-4 h-4 text-[#FF7A1A]" />
            {pendingApprovalsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#FF7A1A] text-[#060912] font-mono-hud text-[10px] font-black shadow-lg">
                {pendingApprovalsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Approvals Drawer / Modal Popover */}
      {showApprovalsModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-[#060912] border border-[#FF7A1A]/40 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#FF7A1A]" />
                <h3 className="font-space text-lg font-bold text-white">
                  Action Approvals ({pendingApprovalsCount})
                </h3>
              </div>
              <button
                onClick={() => setShowApprovalsModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/70"
              >
                ✕
              </button>
            </div>

            {approvals.length === 0 ? (
              <p className="text-sm text-[#9FB0D6] py-8 text-center font-space">
                No actions currently pending approval.
              </p>
            ) : (
              <div className="space-y-4">
                {approvals.map((appr) => (
                  <ApprovalCard
                    key={appr.id}
                    request={appr}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onEdit={handleEdit}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

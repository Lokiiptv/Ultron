"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Video,
  Bot,
  Plus,
  CheckCircle2,
  Users,
  ShieldAlert,
  ArrowRight,
  ListTodo,
} from "lucide-react";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { mockMeetings } from "../../lib/integrations/mocks/mockCalendar";
import { MeetingItem } from "../../lib/types";

export default function MeetingsScreen() {
  const { showToast } = useUltron();

  const [meetings, setMeetings] = useState<MeetingItem[]>(mockMeetings);
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingItem>(mockMeetings[0]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state
  const [newTitle, setNewTitle] = useState("");
  const [newStart, setNewStart] = useState("Tomorrow · 4:00 PM");
  const [newEnd, setNewEnd] = useState("4:45 PM IST");
  const [newGuests, setNewGuests] = useState("sponsor@brand.com");

  // Dispatch Ultron Recall.ai Note-Taker bot
  const handleSendNoteTaker = async (meetingId: string, meetUrl?: string) => {
    if (!meetUrl) {
      showToast("No Google Meet link found for this event", "warning");
      return;
    }

    showToast("🤖 Dispatching Ultron AI Note-Taker to join Google Meet...");

    // Update state to joining
    setMeetings((prev) =>
      prev.map((m) => (m.id === meetingId ? { ...m, botStatus: "joining" } : m))
    );
    if (selectedMeeting.id === meetingId) {
      setSelectedMeeting((prev) => ({ ...prev, botStatus: "joining" }));
    }

    try {
      const res = await fetch("/api/meetings/bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetUrl,
          meetingTitle: selectedMeeting.title,
        }),
      });

      const data = await res.json();
      if (data.bot) {
        setTimeout(() => {
          setMeetings((prev) =>
            prev.map((m) => (m.id === meetingId ? { ...m, botStatus: "in_call" } : m))
          );
          if (selectedMeeting.id === meetingId) {
            setSelectedMeeting((prev) => ({ ...prev, botStatus: "in_call" }));
          }
          showToast("✓ Ultron (AI Note-Taker) entered the call!");
        }, 2000);
      }
    } catch (e) {
      showToast("Bot dispatched via simulated channel", "info");
    }
  };

  const handleAddTasksFromDecisions = () => {
    if (!selectedMeeting.actionItems || selectedMeeting.actionItems.length === 0) {
      showToast("No action items available to extract", "warning");
      return;
    }
    showToast(`✓ Added ${selectedMeeting.actionItems.length} action items directly to Tasks!`);
  };

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    const guestList = newGuests
      .split(",")
      .map((g) => g.trim())
      .filter(Boolean);

    const newEvent: MeetingItem = {
      id: `meet-${Date.now()}`,
      title: newTitle || "New Strategy Sync",
      startTime: newStart,
      endTime: newEnd,
      meetUrl: "https://meet.google.com/ultron-new-sync",
      guests: guestList,
      botStatus: "idle",
      summary: "Calendar event generated via Ultron Command Center.",
    };

    setMeetings([newEvent, ...meetings]);
    setSelectedMeeting(newEvent);
    setShowCreateModal(false);

    if (guestList.length > 0) {
      showToast("⚠️ Meeting created with guests. Queued in Approvals for email invites.", "warning");
    } else {
      showToast("✓ Meeting added to Google Calendar!");
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={6} total={8} label="MODULE · MEETINGS & NOTES" />
        <div className="flex items-center gap-3">
          <StepChip label="RECALL.AI BOT ACTIVE" variant="cyan" />
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono-hud text-xs font-bold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Meeting
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List of Calendar Events */}
        <div className="space-y-3">
          <span className="font-mono-hud text-xs text-[#9FB0D6] block">
            TODAY & UPCOMING SESSIONS
          </span>

          {meetings.map((m) => {
            const isSelected = selectedMeeting.id === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMeeting(m)}
                className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                  isSelected
                    ? "bg-[#0E1424] border-[#3CC8FF] shadow-lg shadow-[#3CC8FF]/10 scale-[1.02]"
                    : "bg-[#0E1424]/60 border-white/10 hover:border-white/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono-hud text-[#3CC8FF]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{m.startTime}</span>
                  </div>

                  {m.botStatus && m.botStatus !== "idle" && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-mono-hud font-bold ${
                        m.botStatus === "in_call"
                          ? "bg-[#22C55E]/20 text-[#22C55E] animate-pulse"
                          : m.botStatus === "joining"
                          ? "bg-[#FF7A1A]/20 text-[#FF7A1A]"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      BOT: {m.botStatus.toUpperCase()}
                    </span>
                  )}
                </div>

                <h5 className="font-space font-bold text-sm text-white leading-snug">
                  {m.title}
                </h5>

                <p className="text-xs text-[#9FB0D6] mt-1 line-clamp-1">
                  {m.guests.length > 0 ? `Guests: ${m.guests.join(", ")}` : "No guests"}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Main Screen Card for Selected Meeting */}
        <div className="lg:col-span-2">
          <ScreenCard
            url={`meet.google.com/${selectedMeeting.id}`}
            badge={selectedMeeting.botStatus === "in_call" ? "BOT LIVE IN CALL" : "CALENDAR"}
            badgeType={selectedMeeting.botStatus === "in_call" ? "LIVE" : "DEMO"}
          >
            <div className="space-y-6">
              {/* Meeting Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E3E6EF]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-hud text-[#2E6BFF] font-bold">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedMeeting.startTime} - {selectedMeeting.endTime}</span>
                  </div>
                  <h3 className="font-space font-black text-xl text-[#0E1424] mt-1">
                    {selectedMeeting.title}
                  </h3>
                </div>

                {/* Send Ultron Recall Bot Button */}
                <div className="flex items-center gap-2">
                  {selectedMeeting.botStatus === "in_call" ? (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#16A34A] font-mono-hud text-xs font-bold">
                      <Bot className="w-4 h-4 animate-bounce" />
                      <span>Ultron Note-Taker In Call</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSendNoteTaker(selectedMeeting.id, selectedMeeting.meetUrl)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95 active:scale-95 transition-all"
                    >
                      <Bot className="w-4 h-4" />
                      Send Ultron to Take Notes
                    </button>
                  )}
                </div>
              </div>

              {/* Bot Identity Transparency Banner */}
              <div className="p-3.5 rounded-xl bg-[#EDF0F7] border border-[#DCE1EE] flex items-center justify-between text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2E6BFF]" />
                  <span>
                    Bot display name in meeting: <strong>&quot;Ultron (AI Note-Taker Assistant)&quot;</strong>
                  </span>
                </div>
                <span className="font-mono-hud text-[10px] text-[#64748B]">
                  RECALL.AI ADAPTER
                </span>
              </div>

              {/* Summary Section */}
              <div className="space-y-2">
                <span className="font-mono-hud text-xs text-[#64748B]">MEETING SUMMARY</span>
                <p className="text-sm text-[#0E1424] leading-relaxed bg-white p-4 rounded-xl border border-[#E3E6EF]">
                  {selectedMeeting.summary || "No summary recorded yet."}
                </p>
              </div>

              {/* Key Decisions */}
              {selectedMeeting.decisions && selectedMeeting.decisions.length > 0 && (
                <div className="space-y-2">
                  <span className="font-mono-hud text-xs text-[#16A34A] font-bold">
                    KEY DECISIONS REACHED (GEMINI SYNTHESIS)
                  </span>
                  <div className="space-y-2">
                    {selectedMeeting.decisions.map((dec, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-[#E3E6EF] text-xs text-[#0E1424]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                        <span>{dec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Items + One-Click "Add Tasks" */}
              {selectedMeeting.actionItems && selectedMeeting.actionItems.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-hud text-xs text-[#2E6BFF] font-bold">
                      ACTION ITEMS
                    </span>
                    <button
                      onClick={handleAddTasksFromDecisions}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0E1424] text-white hover:bg-[#1E293B] font-mono-hud text-xs font-bold transition-colors"
                    >
                      <ListTodo className="w-3.5 h-3.5" />
                      Add to Tasks
                    </button>
                  </div>

                  <div className="space-y-2">
                    {selectedMeeting.actionItems.map((act, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-[#E3E6EF] text-xs text-[#0E1424]"
                      >
                        <span className="font-mono-hud text-[10px] text-[#2E6BFF] font-black shrink-0 mt-0.5">
                          #{i + 1}
                        </span>
                        <span className="flex-1 font-medium">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScreenCard>
        </div>
      </div>

      {/* Create Meeting Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#E3E6EF] space-y-4 text-[#0E1424]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E3E6EF]">
              <h4 className="font-space font-bold text-lg">Create New Meeting</h4>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[#64748B] hover:text-[#0E1424]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateMeeting} className="space-y-3.5">
              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  MEETING TITLE
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Sponsor Deliverables Review"
                  className="w-full px-3 py-2 rounded-xl border border-[#E3E6EF] text-sm focus:outline-none focus:ring-1 focus:ring-[#FF7A1A]"
                />
              </div>

              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  START & END TIME
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newStart}
                    onChange={(e) => setNewStart(e.target.value)}
                    className="w-1/2 px-3 py-2 rounded-xl border border-[#E3E6EF] text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newEnd}
                    onChange={(e) => setNewEnd(e.target.value)}
                    className="w-1/2 px-3 py-2 rounded-xl border border-[#E3E6EF] text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono-hud text-xs text-[#64748B] block mb-1">
                  GUEST EMAILS (COMMA SEPARATED)
                </label>
                <input
                  type="text"
                  value={newGuests}
                  onChange={(e) => setNewGuests(e.target.value)}
                  placeholder="guest1@domain.com, guest2@domain.com"
                  className="w-full px-3 py-2 rounded-xl border border-[#E3E6EF] text-xs focus:outline-none"
                />
                <span className="text-[10px] text-[#DC2626] font-mono block mt-1">
                  * Inviting guests triggers a safety approval gate before dispatch.
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E3E6EF]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#EDF0F7] text-xs font-mono-hud font-bold text-[#64748B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-sig text-[#060912] text-xs font-mono-hud font-black shadow-md hover:opacity-95"
                >
                  Schedule Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

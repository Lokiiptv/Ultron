"use client";

import React, { useState } from "react";
import {
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  Volume2,
  Clock,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { initialTasks } from "../../lib/integrations/mocks/mockMemory";
import { TaskItem } from "../../lib/types";

export default function TasksScreen() {
  const { showToast, setAssistantResponse, setCoreState } = useUltron();

  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [newTitle, setNewTitle] = useState("");
  const [newDue, setNewDue] = useState("Today · 6:00 PM");
  const [briefingText, setBriefingText] = useState("");
  const [isGeneratingBriefing, setIsGeneratingBriefing] = useState(false);

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: newTitle.trim(),
      dueAt: newDue || "Today · End of Day",
      done: false,
      source: "Manual Hub",
      priority: "medium",
    };

    setTasks([newTask, ...tasks]);
    setNewTitle("");
    showToast(`✓ Added task: ${newTask.title}`);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast("Task removed.", "info");
  };

  // Generate synthesized Daily Briefing
  const handleGenerateBriefing = () => {
    setIsGeneratingBriefing(true);
    showToast("✨ Synthesizing daily briefing across Calendar, YouTube, Calls, and Market...");

    setTimeout(() => {
      const summary = `Namaste Shivang! Ultron daily briefing compiled:
1. Calendar: boAt Audio sponsor sync at 3:30 PM today, followed by Video Edit Review with Vikram at 6:00 PM.
2. YouTube Studio: 'Beyond The Unknown' is at 46,250 subscribers. Watch hours stand at 3,840—only 160 hours left to complete full YouTube Partner monetization.
3. Market Snapshot: RELIANCE is up 1.11% at ₹2,984.50, holding above the 50-DMA with RSI at 58.4. NVDA gained 3.16% at $138.65.
4. Telephony & Receptionist: Rohan Sharma confirmed sponsor contract timeline; automated spam filtered.
5. Action Items: You have ${tasks.filter((t) => !t.done).length} pending tasks for today, including finalizing the script hook for 'The Death of SaaS'.`;

      setBriefingText(summary);
      setAssistantResponse(summary);
      setIsGeneratingBriefing(false);
      showToast("✓ Spoken Daily Briefing ready!");
    }, 1200);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={7} total={8} label="MODULE · TASKS & BRIEFING" />
        <div className="flex items-center gap-3">
          <StepChip label="AUTOMATED AGGREGATOR" variant="cyan" />
          <button
            onClick={handleGenerateBriefing}
            disabled={isGeneratingBriefing}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isGeneratingBriefing ? "Synthesizing..." : "Generate Aaj Ka Briefing"}
          </button>
        </div>
      </div>

      {/* Spoken Daily Briefing Banner if generated */}
      {briefingText && (
        <div className="p-6 rounded-3xl bg-[#0E1424] border-2 border-[#FF7A1A]/40 shadow-2xl backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2 text-[#FF7A1A]">
              <Sparkles className="w-5 h-5" />
              <h4 className="font-space font-bold text-white text-base">
                Ultron Audio Synthesis Briefing
              </h4>
            </div>
            <span className="font-mono-hud text-xs text-[#9FB0D6]">
              READY FOR PLAYBACK
            </span>
          </div>

          <p className="text-sm text-[#CBD5E1] whitespace-pre-line leading-relaxed font-sans">
            {briefingText}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Task List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-space font-bold text-lg text-white">
              Creator Action Items ({tasks.filter((t) => !t.done).length} Open)
            </h3>
          </div>

          {/* New Task Input Bar */}
          <form
            onSubmit={handleAddTask}
            className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-[#0E1424] border border-white/10"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add an action item (e.g. 'Record B-roll for Ultron demo')..."
              className="flex-1 px-4 py-2 text-sm text-white bg-transparent placeholder-white/40 focus:outline-none"
            />
            <input
              type="text"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              placeholder="Due time (e.g. Today 6 PM)"
              className="w-full sm:w-44 px-3 py-2 text-xs font-mono text-[#9FB0D6] bg-[#060912] rounded-xl border border-white/5 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {/* Task Items */}
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  task.done
                    ? "bg-[#0E1424]/40 border-white/5 opacity-60"
                    : "bg-[#0E1424] border-white/10 hover:border-white/20 shadow-md"
                }`}
              >
                <div className="flex items-center gap-3.5 flex-1">
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className="p-1 rounded-lg text-[#FF7A1A] hover:bg-white/5 transition-colors"
                  >
                    {task.done ? (
                      <CheckSquare className="w-5 h-5 text-[#22C55E]" />
                    ) : (
                      <Square className="w-5 h-5 text-[#9FB0D6]" />
                    )}
                  </button>

                  <div className="space-y-0.5">
                    <span
                      className={`font-space font-medium text-sm block ${
                        task.done ? "line-through text-[#64748B]" : "text-white"
                      }`}
                    >
                      {task.title}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono-hud text-[#64748B]">
                      <span>{task.dueAt}</span>
                      <span>·</span>
                      <span className="text-[#3CC8FF]">Source: {task.source}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="p-2 rounded-lg text-[#64748B] hover:text-[#DC2626] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Daily Synthesis Breakdown */}
        <ScreenCard
          url="ultron.system/synthesis"
          badge="DAILY INTELLIGENCE"
          className="shadow-2xl h-fit"
        >
          <div className="space-y-4">
            <h4 className="font-space font-bold text-base text-[#0E1424]">
              Multi-Source Synthesis
            </h4>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
                <span className="font-mono-hud text-[10px] text-[#DC2626] font-bold">
                  YOUTUBE STATUS
                </span>
                <p className="text-[#334155]">
                  46.2K subscribers · 3,840 watch hours (96% to partner milestone).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
                <span className="font-mono-hud text-[10px] text-[#2E6BFF] font-bold">
                  UPCOMING MEETINGS
                </span>
                <p className="text-[#334155]">
                  boAt Audio Q3 Sync (3:30 PM), Video Edit Review (6:00 PM).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
                <span className="font-mono-hud text-[10px] text-[#16A34A] font-bold">
                  MARKET SUMMARY
                </span>
                <p className="text-[#334155]">
                  RELIANCE: ₹2,984.50 (+1.11%), NVDA: $138.65 (+3.16%).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E3E6EF] space-y-1">
                <span className="font-mono-hud text-[10px] text-[#FF7A1A] font-bold">
                  RECEPTIONIST & CALLS
                </span>
                <p className="text-[#334155]">
                  1 brand inquiry confirmed; automated telemarketing blocked.
                </p>
              </div>
            </div>
          </div>
        </ScreenCard>
      </div>
    </div>
  );
}

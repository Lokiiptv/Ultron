"use client";

import React, { useState } from "react";
import {
  Brain,
  Plus,
  Trash2,
  Sparkles,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Edit2,
  Check,
} from "lucide-react";
import { ScreenCard } from "../../components/ultron/ScreenCard";
import { StepChip } from "../../components/ultron/StepChip";
import { HudBar } from "../../components/ultron/HudBar";
import { useUltron } from "../../lib/context/UltronContext";
import { initialMemories } from "../../lib/integrations/mocks/mockMemory";
import { MemoryItem } from "../../lib/types";

export default function MemoryScreen() {
  const { showToast } = useUltron();

  const [memoryActive, setMemoryActive] = useState(true);
  const [memories, setMemories] = useState<MemoryItem[]>(initialMemories);
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Suggested memories from recent chats
  const [suggestions, setSuggestions] = useState([
    {
      key: "Preferred Video Length",
      value: "Creator prefers keeping tech breakdowns strictly between 10 to 14 minutes for 70%+ retention.",
    },
    {
      key: "B-Roll Aesthetic",
      value: "Prefers cyberpunk neon orange and cyan grading with subtle CRT scanline transitions.",
    },
  ]);

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || !newValue.trim()) return;

    const newMem: MemoryItem = {
      id: `mem-${Date.now()}`,
      key: newKey.trim(),
      value: newValue.trim(),
      createdAt: new Date().toISOString().split("T")[0],
      category: "Creator Rule",
    };

    setMemories([newMem, ...memories]);
    setNewKey("");
    setNewValue("");
    setShowAddForm(false);
    showToast(`✓ Stored permanent memory: ${newMem.key}`);
  };

  const handleDeleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
    showToast("Memory deleted from active vector context.", "info");
  };

  const handleAcceptSuggestion = (s: { key: string; value: string }, idx: number) => {
    const newMem: MemoryItem = {
      id: `mem-${Date.now()}`,
      key: s.key,
      value: s.value,
      createdAt: new Date().toISOString().split("T")[0],
      category: "Auto-Captured",
    };
    setMemories([newMem, ...memories]);
    setSuggestions((prev) => prev.filter((_, i) => i !== idx));
    showToast(`✓ Auto-captured fact saved: ${s.key}`);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-white/10">
        <HudBar current={6} total={8} label="MODULE · NEURAL MEMORY CORE" />
        <div className="flex items-center gap-3">
          <StepChip label="RAG VECTOR CACHE" variant="cyan" />
          <button
            onClick={() => {
              const next = !memoryActive;
              setMemoryActive(next);
              showToast(`Long-term memory is now ${next ? "ENABLED" : "PAUSED"}.`);
            }}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono-hud text-xs transition-colors"
          >
            {memoryActive ? (
              <>
                <ToggleRight className="w-5 h-5 text-[#FF7A1A]" />
                <span>MEMORY: ON</span>
              </>
            ) : (
              <>
                <ToggleLeft className="w-5 h-5 text-[#9FB0D6]" />
                <span>MEMORY: OFF</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Memory Chips (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-space font-bold text-lg text-white">
                Stored Long-Term Memories ({memories.length})
              </h3>
              <p className="text-xs text-[#9FB0D6]">
                These verified facts are automatically injected into Ultron&apos;s system prompt.
              </p>
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-sig text-[#060912] font-mono-hud text-xs font-black shadow-md hover:opacity-95"
            >
              <Plus className="w-4 h-4" />
              Add Fact
            </button>
          </div>

          {/* Add Memory Form */}
          {showAddForm && (
            <form
              onSubmit={handleAddMemory}
              className="p-5 rounded-2xl bg-[#0E1424] border border-[#FF7A1A]/40 space-y-3"
            >
              <h4 className="font-space font-bold text-sm text-white">
                Save New Creator Rule or Preference
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  placeholder="Key (e.g. 'Preferred Camera', 'Upload Day')"
                  className="px-3.5 py-2 rounded-xl bg-[#060912] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FF7A1A]"
                />
                <input
                  type="text"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="Value / Detail description..."
                  className="px-3.5 py-2 rounded-xl bg-[#060912] border border-white/10 text-xs text-white focus:outline-none focus:border-[#FF7A1A]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono-hud text-[#9FB0D6] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#FF7A1A] text-[#060912] font-mono-hud text-xs font-bold hover:bg-[#FFB067]"
                >
                  Save Fact
                </button>
              </div>
            </form>
          )}

          {/* Chips Grid */}
          <div className="space-y-3">
            {memories.map((mem) => (
              <div
                key={mem.id}
                className="p-4 rounded-2xl bg-[#0E1424] border border-white/10 hover:border-white/20 transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-space font-bold text-white text-sm">
                      {mem.key}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#FF7A1A] font-mono-hud text-[10px] font-bold">
                      {mem.category || "General"}
                    </span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans">
                    {mem.value}
                  </p>
                  <span className="text-[10px] font-mono-hud text-[#64748B] block pt-1">
                    Captured: {mem.createdAt}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteMemory(mem.id)}
                  className="p-2 rounded-lg text-[#64748B] hover:text-[#DC2626] hover:bg-white/5 transition-colors"
                  title="Forget Memory"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: AI Auto-Suggestions */}
        <ScreenCard
          url="ultron.memory/suggestions"
          badge="AI SUGGESTIONS"
          className="shadow-2xl h-fit"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-hud text-[#FF7A1A] font-bold">
              <Sparkles className="w-4 h-4" />
              <span>DETECTED IN RECENT CHATS</span>
            </div>

            <p className="text-xs text-[#64748B] leading-relaxed">
              Ultron identified these implicit preferences in your recent interactions. Add them to permanent memory?
            </p>

            {suggestions.length === 0 ? (
              <p className="text-xs text-[#94A3B8] italic py-4 text-center">
                No new pending memory suggestions.
              </p>
            ) : (
              <div className="space-y-3">
                {suggestions.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white border border-[#E3E6EF] space-y-2"
                  >
                    <span className="font-space font-bold text-xs text-[#0E1424] block">
                      {s.key}
                    </span>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {s.value}
                    </p>

                    <button
                      onClick={() => handleAcceptSuggestion(s, idx)}
                      className="w-full py-1.5 rounded-lg bg-gradient-sig text-[#060912] font-mono-hud text-[11px] font-black shadow-sm flex items-center justify-center gap-1.5 hover:opacity-95"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save to Memory
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScreenCard>
      </div>
    </div>
  );
}

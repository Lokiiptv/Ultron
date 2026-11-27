"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CoreState, ApprovalRequest, TaskItem, MemoryItem } from "../types";

export interface ToastMessage {
  id: string;
  text: string;
  type?: "success" | "info" | "warning" | "error";
}

interface UltronContextType {
  coreState: CoreState;
  setCoreState: (state: CoreState) => void;
  audioLevel: number;
  setAudioLevel: (level: number) => void;
  transcript: string;
  setTranscript: (text: string) => void;
  assistantResponse: string;
  setAssistantResponse: (text: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  wakeWordActive: boolean;
  setWakeWordActive: (active: boolean) => void;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
  autoSpeak: boolean;
  setAutoSpeak: (speak: boolean) => void;
  allowUploads: boolean;
  setAllowUploads: (allow: boolean) => void;
  approvals: ApprovalRequest[];
  setApprovals: React.Dispatch<React.SetStateAction<ApprovalRequest[]>>;
  pendingApprovalsCount: number;
  handleApprove: (id: string) => Promise<void>;
  handleReject: (id: string) => Promise<void>;
  handleEdit: (id: string, newPayload: any) => Promise<void>;
  toasts: ToastMessage[];
  showToast: (text: string, type?: "success" | "info" | "warning" | "error") => void;
  istTime: string;
}

const UltronContext = createContext<UltronContextType | undefined>(undefined);

export function UltronProvider({ children }: { children: React.ReactNode }) {
  const [coreState, setCoreState] = useState<CoreState>("idle");
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [transcript, setTranscript] = useState<string>("");
  const [assistantResponse, setAssistantResponse] = useState<string>(
    "Ultron online. Systems nominal. Ready for commands in voice or text."
  );
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [wakeWordActive, setWakeWordActive] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [allowUploads, setAllowUploads] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [istTime, setIstTime] = useState<string>("");

  const [approvals, setApprovals] = useState<ApprovalRequest[]>([
    {
      id: "appr-1",
      tool: "post_comment_reply",
      title: "YouTube Comment Reply to Kunal Verma",
      summary: "Reply on 'Google Antigravity 2.0 In-Depth': Confirms multi-modal video upload pipeline with human approval gates.",
      payload: {
        commentId: "c1",
        author: "Kunal Verma",
        reply: "Hey Kunal! Yes, Ultron uses the YouTube Data API v3 with the youtube.upload scope. It always asks for your 1-click Approval before publishing anything live!",
      },
      status: "pending",
      createdAt: "Today · 1:40 PM",
    },
    {
      id: "appr-2",
      tool: "schedule_upload",
      title: "Schedule YouTube Upload: 'The Death of Traditional SAAS'",
      summary: "Upload 'render_final_4k_hdr.mp4' scheduled for tomorrow at 7:00 PM IST with Public visibility.",
      payload: {
        title: "The Death of Traditional SAAS: AI Agent Swarms Explained",
        fileName: "render_final_4k_hdr.mp4",
        scheduledTime: "Tomorrow · 7:00 PM IST",
        privacy: "public",
      },
      status: "pending",
      createdAt: "Today · 2:15 PM",
    },
  ]);

  // IST Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setIstTime(`${formatted} IST`);
      } catch (e) {
        setIstTime(new Date().toLocaleTimeString() + " IST");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (text: string, type: "success" | "info" | "warning" | "error" = "success") => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleApprove = async (id: string) => {
    setApprovals((prev) =>
      prev.map((appr) => (appr.id === id ? { ...appr, status: "approved" } : appr))
    );
    showToast("✓ Action approved and executed successfully.");
  };

  const handleReject = async (id: string) => {
    setApprovals((prev) =>
      prev.map((appr) => (appr.id === id ? { ...appr, status: "rejected" } : appr))
    );
    showToast("✕ Action cancelled by creator.", "error");
  };

  const handleEdit = async (id: string, newPayload: any) => {
    setApprovals((prev) =>
      prev.map((appr) => (appr.id === id ? { ...appr, payload: newPayload, status: "edited" } : appr))
    );
    showToast("✓ Action parameters updated and queued for sign-off.");
  };

  const pendingApprovalsCount = approvals.filter((a) => a.status === "pending").length;

  return (
    <UltronContext.Provider
      value={{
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
        setIsPaused,
        autoSpeak,
        setAutoSpeak,
        allowUploads,
        setAllowUploads,
        approvals,
        setApprovals,
        pendingApprovalsCount,
        handleApprove,
        handleReject,
        handleEdit,
        toasts,
        showToast,
        istTime,
      }}
    >
      {children}
    </UltronContext.Provider>
  );
}

export function useUltron() {
  const context = useContext(UltronContext);
  if (!context) {
    throw new Error("useUltron must be used within an UltronProvider");
  }
  return context;
}

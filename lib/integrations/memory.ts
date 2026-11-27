import { initialMemories, initialTasks } from "./mocks/mockMemory";
import { MemoryItem, TaskItem, ApprovalRequest, ActionLogItem } from "../types";

export class MemoryAdapter {
  private supabaseUrl: string | undefined;
  private memories: MemoryItem[] = [...initialMemories];
  private tasks: TaskItem[] = [...initialTasks];
  private approvals: ApprovalRequest[] = [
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
  ];
  private actionLog: ActionLogItem[] = [
    {
      id: "act-1",
      tool: "get_channel_stats",
      timestamp: "13:45:10 IST",
      inputs: {},
      result: { subscribers: 46250, totalViews: 3840200 },
      ok: true,
      needsApproval: false,
    },
    {
      id: "act-2",
      tool: "get_stock_snapshot",
      timestamp: "13:46:22 IST",
      inputs: { ticker: "RELIANCE" },
      result: { price: 2984.50, rsi14: 58.4, sma50: 2942.10 },
      ok: true,
      needsApproval: false,
    },
    {
      id: "act-3",
      tool: "post_comment_reply",
      timestamp: "13:50:04 IST",
      inputs: { commentId: "c1", author: "Kunal Verma" },
      result: { status: "Awaiting creator approval" },
      ok: true,
      needsApproval: true,
    },
  ];

  constructor() {
    this.supabaseUrl = process.env.SUPABASE_URL;
  }

  isLive(): boolean {
    return Boolean(this.supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY);
  }

  // Memories
  async getMemories(): Promise<{ data: MemoryItem[]; isDemo: boolean }> {
    return { data: this.memories, isDemo: !this.isLive() };
  }

  async remember(fact: string, key?: string): Promise<{ success: boolean; memory: MemoryItem; isDemo: boolean }> {
    const newMemory: MemoryItem = {
      id: `mem-${Date.now()}`,
      key: key || "Custom Memory",
      value: fact,
      createdAt: new Date().toISOString().split("T")[0],
      category: "Personal",
    };
    this.memories.unshift(newMemory);
    return { success: true, memory: newMemory, isDemo: !this.isLive() };
  }

  async forget(id: string): Promise<{ success: boolean; isDemo: boolean }> {
    this.memories = this.memories.filter((m) => m.id !== id);
    return { success: true, isDemo: !this.isLive() };
  }

  getMemoriesContextString(): string {
    return this.memories.map((m) => `- ${m.key}: ${m.value}`).join("\n");
  }

  // Tasks
  async getTasks(): Promise<{ data: TaskItem[]; isDemo: boolean }> {
    return { data: this.tasks, isDemo: !this.isLive() };
  }

  async addTask(title: string, dueAt?: string, source: string = "Manual"): Promise<{ success: boolean; task: TaskItem; isDemo: boolean }> {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title,
      dueAt: dueAt || "Today · End of Day",
      done: false,
      source,
      priority: "medium",
    };
    this.tasks.unshift(newTask);
    return { success: true, task: newTask, isDemo: !this.isLive() };
  }

  async toggleTask(id: string): Promise<{ success: boolean; isDemo: boolean }> {
    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    return { success: true, isDemo: !this.isLive() };
  }

  async deleteTask(id: string): Promise<{ success: boolean; isDemo: boolean }> {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    return { success: true, isDemo: !this.isLive() };
  }

  // Approvals
  async getApprovals(): Promise<{ data: ApprovalRequest[]; isDemo: boolean }> {
    return { data: this.approvals, isDemo: !this.isLive() };
  }

  async decideApproval(id: string, decision: "approved" | "rejected" | "edited", editedPayload?: any): Promise<{ success: boolean; isDemo: boolean }> {
    this.approvals = this.approvals.map((appr) => {
      if (appr.id === id) {
        return {
          ...appr,
          status: decision,
          payload: editedPayload || appr.payload,
          decidedAt: new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }),
        };
      }
      return appr;
    });

    // Record decision in action log
    const target = this.approvals.find((a) => a.id === id);
    if (target) {
      this.actionLog.unshift({
        id: `act-${Date.now()}`,
        tool: target.tool,
        timestamp: new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
        inputs: target.payload,
        result: { decision },
        ok: decision === "approved",
        needsApproval: true,
      });
    }

    return { success: true, isDemo: !this.isLive() };
  }

  // Action Log
  async getActionLog(): Promise<{ data: ActionLogItem[]; isDemo: boolean }> {
    return { data: this.actionLog, isDemo: !this.isLive() };
  }

  async logAction(action: Omit<ActionLogItem, "id">): Promise<void> {
    this.actionLog.unshift({
      ...action,
      id: `act-${Date.now()}`,
    });
  }

  // Daily Briefing Data Aggregator
  async getDailyBriefingData() {
    return {
      channel: {
        name: "Beyond The Unknown",
        subs: "46.2K",
        watchHours: 3840,
        monetizationPercent: "96%",
      },
      todayMeetings: [
        "boAt Audio Q3 Launch (3:30 PM)",
        "Video Edit Review (6:00 PM)",
      ],
      recentCalls: [
        "Rohan Sharma (boAt) - Confirmed sponsor timeline",
        "Simran Kaur - Bengaluru AI Creators Summit inquiry",
      ],
      stockHighlight: "RELIANCE: ₹2,984.50 (+1.11%), NVDA: $138.65 (+3.16%)",
      pendingTasksCount: this.tasks.filter((t) => !t.done).length,
      pendingApprovalsCount: this.approvals.filter((a) => a.status === "pending").length,
    };
  }
}

export const memoryAdapter = new MemoryAdapter();

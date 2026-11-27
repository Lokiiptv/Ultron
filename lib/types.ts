export type CoreState = "idle" | "listening" | "thinking" | "speaking";

export interface ApprovalRequest {
  id: string;
  tool: string;
  title: string;
  summary: string;
  payload: Record<string, any>;
  status: "pending" | "approved" | "rejected" | "edited";
  createdAt: string;
  decidedAt?: string;
}

export interface ActionLogItem {
  id: string;
  tool: string;
  timestamp: string;
  inputs: Record<string, any>;
  result?: any;
  ok: boolean;
  needsApproval?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  dueAt: string;
  done: boolean;
  source: string;
  priority?: "high" | "medium" | "low";
}

export interface MemoryItem {
  id: string;
  key: string;
  value: string;
  createdAt: string;
  category?: string;
}

export interface CallLogItem {
  id: string;
  caller: string;
  startedAt: string;
  durationSeconds: number;
  summary: string;
  intent: "Brand deal" | "Personal" | "Spam" | "Collab" | "Agency";
  raw?: Record<string, any>;
  phone?: string;
}

export interface MeetingItem {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  meetUrl?: string;
  guests: string[];
  botStatus?: "idle" | "joining" | "in_call" | "done";
  summary?: string;
  decisions?: string[];
  actionItems?: string[];
  transcript?: string;
}

export interface StockQuote {
  ticker: string;
  name: string;
  exchange: "NSE" | "BSE" | "NASDAQ" | "NYSE";
  price: number;
  change: number;
  changePercent: number;
  sma50: number;
  sma200: number;
  rsi14: number;
  volume: string;
  candles: { time: string; open: number; high: number; low: number; close: number; volume: number }[];
  news: { title: string; source: string; time: string; url?: string }[];
  researchNote?: {
    trend: string;
    keyLevels: { support: number; resistance: number };
    risks: string[];
    whatToWatch: string[];
    summary: string;
  };
}

export interface IntegrationStatus {
  name: string;
  service: "gemini" | "elevenlabs" | "google" | "supabase" | "recall" | "calls" | "market";
  status: "LIVE" | "DEMO" | "ERROR";
  description: string;
  details?: string;
  lastTested?: string;
}

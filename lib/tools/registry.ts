import { z } from "zod";

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: z.ZodObject<any>;
  needsApproval: boolean;
  category: "youtube" | "calendar" | "meetings" | "calls" | "market" | "memory" | "system";
  handler: (args: any, context?: any) => Promise<any>;
}

export const toolsRegistry: Record<string, ToolDefinition> = {
  get_channel_stats: {
    name: "get_channel_stats",
    description: "Fetch YouTube channel stats including subscriber count, total views, video count and handle.",
    parameters: z.object({}),
    needsApproval: false,
    category: "youtube",
    handler: async () => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.getChannelStats();
    },
  },

  get_analytics: {
    name: "get_analytics",
    description: "Fetch channel analytics metrics (views, watch hours, subscribers gained, avg view duration) for a given time range (28, 60, or 90 days).",
    parameters: z.object({
      rangeDays: z.enum(["28", "60", "90"]).default("28").describe("Range in days: 28, 60, or 90"),
    }),
    needsApproval: false,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.getAnalytics(args.rangeDays || "28");
    },
  },

  list_recent_videos: {
    name: "list_recent_videos",
    description: "Get recent uploads on the channel with views, likes, comment counts, and publish dates.",
    parameters: z.object({
      limit: z.number().optional().default(5).describe("Max videos to return"),
    }),
    needsApproval: false,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.listRecentVideos(args.limit || 5);
    },
  },

  generate_video_ideas: {
    name: "generate_video_ideas",
    description: "Generate viral content ideas, hooks, angles, and view projections based on top performing videos or a topic.",
    parameters: z.object({
      topic: z.string().optional().describe("Optional topic or trend to focus on"),
    }),
    needsApproval: false,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.generateVideoIdeas(args.topic);
    },
  },

  write_script: {
    name: "write_script",
    description: "Generate a complete YouTube script blueprint with hook, timestamps, title options, description, and thumbnail text.",
    parameters: z.object({
      idea: z.string().describe("The core topic or title of the video"),
      lengthMinutes: z.number().optional().default(10).describe("Target video length in minutes"),
    }),
    needsApproval: false,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.writeScript(args.idea, args.lengthMinutes || 10);
    },
  },

  draft_comment_replies: {
    name: "draft_comment_replies",
    description: "Fetch recent comments on videos and generate contextual AI response drafts.",
    parameters: z.object({
      videoId: z.string().optional().describe("Specific video ID, or omit for latest"),
    }),
    needsApproval: false,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.draftCommentReplies(args.videoId);
    },
  },

  post_comment_reply: {
    name: "post_comment_reply",
    description: "Publish a reply to a YouTube viewer's comment. RISKY: Requires creator approval first.",
    parameters: z.object({
      commentId: z.string().describe("ID of the comment to reply to"),
      replyText: z.string().describe("The text content of the reply"),
      authorName: z.string().optional().describe("Name of the comment author"),
    }),
    needsApproval: true,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.postCommentReply(args.commentId, args.replyText);
    },
  },

  schedule_upload: {
    name: "schedule_upload",
    description: "Schedule a video file upload and set its publishing time on YouTube. RISKY: Requires creator approval first.",
    parameters: z.object({
      title: z.string().describe("Video title"),
      fileName: z.string().describe("Name of the video file to upload"),
      scheduledTime: z.string().describe("Date and time in IST for release"),
      privacy: z.enum(["private", "unlisted", "public"]).default("public"),
    }),
    needsApproval: true,
    category: "youtube",
    handler: async (args) => {
      const { youtubeAdapter } = await import("../integrations/youtube");
      return await youtubeAdapter.scheduleUpload(args);
    },
  },

  list_events: {
    name: "list_events",
    description: "List upcoming calendar events and meetings from Google Calendar.",
    parameters: z.object({
      daysAhead: z.number().optional().default(3).describe("Number of days ahead to look"),
    }),
    needsApproval: false,
    category: "calendar",
    handler: async (args) => {
      const { calendarAdapter } = await import("../integrations/calendar");
      return await calendarAdapter.listEvents(args.daysAhead || 3);
    },
  },

  create_event: {
    name: "create_event",
    description: "Create a calendar event. RISKY IF GUESTS INCLUDED: Requires creator approval if guests are invited.",
    parameters: z.object({
      title: z.string().describe("Meeting title"),
      startTime: z.string().describe("Start time (e.g. 2026-11-28 15:00)"),
      endTime: z.string().describe("End time"),
      guests: z.array(z.string()).optional().default([]).describe("Guest email addresses"),
    }),
    needsApproval: true, // evaluated dynamically or confirmed when guests present
    category: "calendar",
    handler: async (args) => {
      const { calendarAdapter } = await import("../integrations/calendar");
      return await calendarAdapter.createEvent(args);
    },
  },

  send_notetaker: {
    name: "send_notetaker",
    description: "Dispatch Ultron AI Note-Taker bot (Recall.ai) to join a Google Meet or Zoom link. RISKY: Requires creator approval.",
    parameters: z.object({
      meetUrl: z.string().describe("Google Meet or meeting URL to join"),
      meetingTitle: z.string().optional().describe("Title of the meeting"),
    }),
    needsApproval: true,
    category: "meetings",
    handler: async (args) => {
      const { recallAdapter } = await import("../integrations/recall");
      return await recallAdapter.sendNoteTaker(args.meetUrl, args.meetingTitle);
    },
  },

  get_call_log: {
    name: "get_call_log",
    description: "Retrieve recent incoming calls, AI receptionist summaries, and intent tags.",
    parameters: z.object({
      limit: z.number().optional().default(5),
    }),
    needsApproval: false,
    category: "calls",
    handler: async (args) => {
      const { callsAdapter } = await import("../integrations/calls");
      return await callsAdapter.getCallLogs(args.limit || 5);
    },
  },

  get_stock_snapshot: {
    name: "get_stock_snapshot",
    description: "Fetch live price, RSI(14), 50-DMA, 200-DMA, volume and recent news for an NSE or US ticker. Research only.",
    parameters: z.object({
      ticker: z.string().describe("Ticker symbol, e.g. RELIANCE, TCS, INFY, NVDA, AAPL"),
    }),
    needsApproval: false,
    category: "market",
    handler: async (args) => {
      const { marketAdapter } = await import("../integrations/market");
      return await marketAdapter.getSnapshot(args.ticker);
    },
  },

  analyse_stock: {
    name: "analyse_stock",
    description: "Generate a neutral AI technical and fundamental research note for a stock. Research only, never financial advice.",
    parameters: z.object({
      ticker: z.string().describe("Ticker symbol to analyze"),
    }),
    needsApproval: false,
    category: "market",
    handler: async (args) => {
      const { marketAdapter } = await import("../integrations/market");
      return await marketAdapter.analyseStock(args.ticker);
    },
  },

  remember: {
    name: "remember",
    description: "Store a permanent fact, preference, or creator rule in Ultron's long-term memory.",
    parameters: z.object({
      fact: z.string().describe("The fact or preference to remember"),
      key: z.string().optional().describe("A short identifier or category name"),
    }),
    needsApproval: false,
    category: "memory",
    handler: async (args) => {
      const { memoryAdapter } = await import("../integrations/memory");
      return await memoryAdapter.remember(args.fact, args.key);
    },
  },

  forget: {
    name: "forget",
    description: "Remove a memory item by ID from long-term memory.",
    parameters: z.object({
      id: z.string().describe("ID of the memory to remove"),
    }),
    needsApproval: false,
    category: "memory",
    handler: async (args) => {
      const { memoryAdapter } = await import("../integrations/memory");
      return await memoryAdapter.forget(args.id);
    },
  },

  add_task: {
    name: "add_task",
    description: "Add an action item or todo to Ultron's task list.",
    parameters: z.object({
      title: z.string().describe("Task description"),
      dueAt: z.string().optional().describe("When it is due (e.g. 'Today 6 PM')"),
      source: z.string().optional().default("Chat Command"),
    }),
    needsApproval: false,
    category: "system",
    handler: async (args) => {
      const { memoryAdapter } = await import("../integrations/memory");
      return await memoryAdapter.addTask(args.title, args.dueAt, args.source);
    },
  },

  daily_briefing: {
    name: "daily_briefing",
    description: "Generate a comprehensive daily briefing synthesizing YouTube stats, upcoming meetings, missed calls, stock moves, and pending tasks.",
    parameters: z.object({}),
    needsApproval: false,
    category: "system",
    handler: async () => {
      const { memoryAdapter } = await import("../integrations/memory");
      return await memoryAdapter.getDailyBriefingData();
    },
  },
};

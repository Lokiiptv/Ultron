export interface VideoItem {
  id: string;
  title: string;
  views: number;
  likes: number;
  commentsCount: number;
  publishedAt: string;
  thumbnail: string;
  duration: string;
}

export interface VideoIdea {
  id: string;
  title: string;
  hook: string;
  predictedViews: string;
  targetAudience: string;
  angle: string;
}

export interface ScriptLabData {
  hook: string;
  script: string;
  titleOptions: string[];
  description: string;
  tags: string[];
  thumbnailText: string[];
}

export interface CommentItem {
  id: string;
  author: string;
  avatar: string;
  text: string;
  publishedAt: string;
  videoTitle: string;
  videoId: string;
  aiDraftReply: string;
  status: "pending" | "approved" | "posted";
}

export interface ScheduledUpload {
  id: string;
  title: string;
  fileName: string;
  scheduledTime: string;
  status: "scheduled" | "processing" | "uploaded";
  privacy: "private" | "unlisted" | "public";
}

export const mockChannelData = {
  id: "UC_beyond_the_unknown",
  name: "Beyond The Unknown",
  handle: "@beyondtheunknown",
  avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
  banner: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&auto=format&fit=crop&q=80",
  subscribers: 46250,
  subscribersFormatted: "46.2K",
  totalViews: 3840200,
  videoCount: 142,
  isLive: false,
};

export const mockKpis = {
  last28Days: {
    views: { value: 382400, change: "+18.4%", trend: "up" },
    watchHours: { value: 14850, change: "+22.1%", trend: "up" },
    subscribersGained: { value: 2450, change: "+15.2%", trend: "up" },
    avgViewDuration: { value: "4m 12s", change: "+8.3%", trend: "up" },
  },
  last60Days: {
    views: { value: 724000, change: "+14.1%", trend: "up" },
    watchHours: { value: 27900, change: "+19.0%", trend: "up" },
    subscribersGained: { value: 4890, change: "+12.7%", trend: "up" },
    avgViewDuration: { value: "4m 05s", change: "+5.1%", trend: "up" },
  },
  last90Days: {
    views: { value: 1045000, change: "+24.8%", trend: "up" },
    watchHours: { value: 41200, change: "+26.5%", trend: "up" },
    subscribersGained: { value: 7120, change: "+19.4%", trend: "up" },
    avgViewDuration: { value: "4m 10s", change: "+6.8%", trend: "up" },
  },
};

export const mockMonetization = {
  subscriberGoal: 1000,
  currentSubscribers: 46250,
  watchHoursGoal: 4000,
  currentWatchHours: 3840,
  percentageHours: 96,
  eligible: false, // 3840 / 4000
};

export const mockViewsAndSubsHistory = [
  { date: "Day 1", views: 9800, subs: 65 },
  { date: "Day 4", views: 11200, subs: 78 },
  { date: "Day 8", views: 14500, subs: 92 },
  { date: "Day 12", views: 13100, subs: 84 },
  { date: "Day 16", views: 18400, subs: 125 },
  { date: "Day 20", views: 16800, subs: 110 },
  { date: "Day 24", views: 22400, subs: 154 },
  { date: "Day 28", views: 24900, subs: 172 },
];

export const mockRecentVideos: VideoItem[] = [
  {
    id: "v1",
    title: "How Autonomous AI Agents Will Replace Middle Management by 2027",
    views: 74200,
    likes: 5410,
    commentsCount: 384,
    publishedAt: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80",
    duration: "11:42",
  },
  {
    id: "v2",
    title: "Google Antigravity 2.0 In-Depth: Architecture Deep Dive",
    views: 112000,
    likes: 8900,
    commentsCount: 612,
    publishedAt: "10 days ago",
    thumbnail: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=500&auto=format&fit=crop&q=80",
    duration: "14:18",
  },
  {
    id: "v3",
    title: "I Built a Full Voice AI Assistant in 48 Hours with Gemini & ElevenLabs",
    views: 89300,
    likes: 6720,
    commentsCount: 429,
    publishedAt: "2 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&auto=format&fit=crop&q=80",
    duration: "09:55",
  },
  {
    id: "v4",
    title: "Why Silicon Valley is Moving from Python to Mojo and Rust for AI",
    views: 64100,
    likes: 4890,
    commentsCount: 310,
    publishedAt: "3 weeks ago",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format&fit=crop&q=80",
    duration: "12:08",
  },
];

export const mockIdeas: VideoIdea[] = [
  {
    id: "idea1",
    title: "The Death of Traditional SAAS: AI Agent Swarms Explained",
    hook: "In exactly 18 months, 60% of B2B micro-SaaS companies will be replaced by a single prompt.",
    predictedViews: "85K - 120K",
    targetAudience: "Developers, founders & tech enthusiasts",
    angle: "Contrarian breakdown with live demo of autonomous agent pipelines.",
  },
  {
    id: "idea2",
    title: "We Let Ultron Run My YouTube Channel for 7 Days (Shocking Results)",
    hook: "What happens when an AI writes, schedules, replies to comments, and edits metadata without human help?",
    predictedViews: "140K - 210K",
    targetAudience: "Content creators & general tech audience",
    angle: "High retention storytelling experiment with raw analytics reveals.",
  },
  {
    id: "idea3",
    title: "Top 5 AI Hardware Devices Coming in 2026 That Might Actually Succeed",
    hook: "After the Humane AI Pin and Rabbit R1 failures, here are the real devices you'll actually use.",
    predictedViews: "95K - 130K",
    targetAudience: "Gadget lovers & early adopters",
    angle: "Honest hardware review focusing on smart glasses and localized neural engines.",
  },
];

export const mockScriptLab: ScriptLabData = {
  hook: "Stop building apps for humans. The next billion users on the internet aren't people—they are autonomous AI agents.",
  script: `[00:00 - 00:30] Hook & Shock Statistic
Visual: Fast montage of server farms, API request visualizer, and agent loops.
Audio: "In 2024, 70% of web traffic was human. By 2027, automated AI agents will account for over 85% of all digital transactions. If you're building software today, you're designing for the wrong customer."

[00:30 - 02:15] The Paradigm Shift
Explain why traditional GUI (buttons, forms, cards) is becoming legacy. Agents don't need buttons—they need JSON schemas and webhook endpoints.

[02:15 - 05:00] Live Breakdown: The 3 Pillars of Agentic Architecture
1. Local Memory & Persistent RAG
2. Granular Tool Registries with Human Approval Gates
3. Real-time Voice Latency under 300ms

[05:00 - 07:30] Case Study: How Ultron Operates
Walk through Ultron's architecture: Gemini reasoning layer + ElevenLabs audio pipeline + YouTube API connectors.

[07:30 - End] The Takeaway & Call to Action
Summary of actions developers must take this week. Subscribe and join the Discord community.`,
  titleOptions: [
    "The Internet is No Longer Built for Humans",
    "Why 80% of Apps Will Disappear by 2027 (Agent Revolution)",
    "How to Build for AI Agents Before Everyone Else Does",
    "The Death of Traditional Apps: Why Everything is Changing",
  ],
  description: `The way software is built is fundamentally breaking. In this video, we explore how autonomous AI agent swarms and voice-first interfaces are dismantling traditional SaaS.

Timestamps:
00:00 - The New Internet Architecture
02:15 - Why GUIs are Dying
05:00 - The 3 Pillars of AI Systems
07:30 - Building Ultron Live
09:45 - Key Action Steps

Connect with me:
Twitter / X: @shivang_decodes
GitHub: shivang-codes
`,
  tags: ["ai agents", "artificial intelligence", "tech future", "gemini", "ultron", "autonomous agents", "programming 2026"],
  thumbnailText: ["DEATH OF SAAS", "AGENTS ONLY", "DON'T BUILD APPS", "FUTURE OF CODE"],
};

export const mockComments: CommentItem[] = [
  {
    id: "c1",
    author: "Kunal Verma",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    text: "Bhai, can Ultron actually manage multi-modal video uploads directly to YouTube or does it require studio verification?",
    publishedAt: "2 hours ago",
    videoTitle: "Google Antigravity 2.0 In-Depth: Architecture Deep Dive",
    videoId: "v2",
    aiDraftReply: "Hey Kunal! Yes, Ultron uses the YouTube Data API v3 with the `youtube.upload` scope enabled in settings. It pre-validates metadata, sets the thumbnail, and always asks for your explicit 1-click Approval before publishing anything live!",
    status: "pending",
  },
  {
    id: "c2",
    author: "Priya Nair",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    text: "The audio latency in the ElevenLabs demo was insane! Which model are you using for the multilingual Hindi/English mixing?",
    publishedAt: "5 hours ago",
    videoTitle: "I Built a Full Voice AI Assistant in 48 Hours",
    videoId: "v3",
    aiDraftReply: "Thanks Priya! We're using ElevenLabs Multilingual v2 with a custom tuned voice profile. Combined with sentence streaming from Gemini Flash, first-byte audio starts under 450ms!",
    status: "pending",
  },
  {
    id: "c3",
    author: "Arjun TechLab",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
    text: "Great breakdown of the perspective grid floor and orb shaders. Looking forward to the source code repo!",
    publishedAt: "1 day ago",
    videoTitle: "Google Antigravity 2.0 In-Depth: Architecture Deep Dive",
    videoId: "v2",
    aiDraftReply: "Appreciate it Arjun! The repo has full demo mode ready out of the box with zero keys needed. Link is in the description!",
    status: "posted",
  },
];

export const mockScheduledUploads: ScheduledUpload[] = [
  {
    id: "sched1",
    title: "Why Silicon Valley is Moving from Python to Mojo and Rust",
    fileName: "render_final_4k_hdr.mp4",
    scheduledTime: "Tomorrow · 7:00 PM IST",
    status: "scheduled",
    privacy: "public",
  },
];
